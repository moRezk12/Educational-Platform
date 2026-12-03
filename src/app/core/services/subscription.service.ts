import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { STORAGE_KEYS } from '../config/app.config.constants';
import {
  MOCK_INITIAL_SUBSCRIPTION,
  MOCK_SUBSCRIPTION_PLANS,
  MOCK_TRANSACTIONS,
} from '../data/mock-data';
import {
  ApiResponse,
  PaymentTransaction,
  StudentSubscription,
  SubscribeRequest,
  SubscriptionPlan,
} from '../models';
import { AuthService } from './auth.service';
import { CourseService } from './course.service';

/**
 * Backend-ready Subscriptions, Receipt Verification & Access Control Service.
 */
@Injectable({
  providedIn: 'root',
})
export class SubscriptionService {
  private readonly authService = inject(AuthService);
  private readonly courseService = inject(CourseService);

  private readonly plansSignal = signal<SubscriptionPlan[]>(MOCK_SUBSCRIPTION_PLANS);
  private readonly subscriptionsSignal = signal<StudentSubscription[]>(this.restoreSubscriptions());
  private readonly transactionsSignal = signal<PaymentTransaction[]>(this.restoreTransactions());

  readonly plans = this.plansSignal.asReadonly();
  readonly transactions = this.transactionsSignal.asReadonly();

  readonly pendingTransactionsCount = computed(
    () => this.transactionsSignal().filter((t) => t.status === 'pending_review').length,
  );

  readonly currentStudentSubscription = computed<StudentSubscription | null>(() => {
    const user = this.authService.currentUser();
    if (!user) return null;
    const found = this.subscriptionsSignal().find(
      (s) => s.studentId === user.id || (user.id === 'student-1' && s.studentId === 'student-1'),
    );
    return found ?? null;
  });

  readonly hasActiveSubscription = computed(
    () => this.currentStudentSubscription()?.status === 'active',
  );

  readonly studentTransactions = computed(() => {
    const user = this.authService.currentUser();
    if (!user) return [];
    return this.transactionsSignal().filter(
      (t) => t.studentId === user.id || (user.id === 'student-1' && t.studentId === 'student-1'),
    );
  });

  /**
   * Checks whether the current user can access paid content of a specific course.
   */
  hasCourseAccess(courseId: string): boolean {
    if (this.authService.isTeacher()) return true;
    if (this.hasActiveSubscription()) return true;
    return this.courseService.isEnrolled(courseId);
  }

  /**
   * Submits a subscription or single-course payment screenshot for teacher review.
   * Access remains pending until approved in the Teacher Admin Dashboard.
   */
  subscribe(request: SubscribeRequest): Observable<ApiResponse<PaymentTransaction>> {
    // TODO: Replace with multipart/form-data POST to API_ENDPOINTS.SUBSCRIPTIONS.SUBSCRIBE
    const user = this.authService.currentUser();
    const studentId = user?.id ?? 'student-1';
    const now = new Date();

    let itemName = { ar: 'اشتراك بالمنصة', en: 'Platform Subscription' };
    let amountEgp = 0;

    if (request.courseId) {
      const course = this.courseService.getCourseById(request.courseId);
      if (course) {
        itemName = course.title;
        amountEgp = this.courseService.getEffectivePrice(course).currentPrice;
      }
      this.courseService.enrollInCourse(request.courseId, 'pending_review', studentId);
    } else {
      const plan =
        this.plansSignal().find((p) => p.id === request.planId) ?? this.plansSignal()[1];
      itemName = plan.name;
      amountEgp = plan.priceEgp;
      const end = new Date(now.getTime() + plan.durationDays * 86400_000);

      const pendingSub: StudentSubscription = {
        id: `sub-${Date.now()}`,
        studentId,
        planId: plan.id,
        planName: plan.name,
        cycle: plan.cycle,
        pricePaidEgp: plan.priceEgp,
        status: 'pending_review',
        startDate: now.toISOString(),
        endDate: end.toISOString(),
        autoRenew: true,
      };

      const nextSubs = [
        pendingSub,
        ...this.subscriptionsSignal().filter((s) => s.studentId !== studentId),
      ];
      this.subscriptionsSignal.set(nextSubs);
      this.saveSubscriptions(nextSubs);
    }

    const trx: PaymentTransaction = {
      id: `trx-${Date.now()}`,
      studentId,
      studentName: request.cardHolderName || user?.fullName || 'طالب بالمنصة',
      studentEmail: user?.email ?? 'student@academy.edu',
      planId: request.planId,
      courseId: request.courseId,
      planName: itemName,
      amountEgp,
      paymentMethod: request.paymentMethod,
      senderPhone: request.senderPhone,
      transferReference: request.transferReference,
      receiptImageUrl: request.receiptImageUrl,
      receiptFileName: request.receiptFileName,
      status: 'pending_review',
      createdAt: now.toISOString(),
      invoiceCode: `INV-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    };

    const nextTrx = [trx, ...this.transactionsSignal()];
    this.transactionsSignal.set(nextTrx);
    this.saveTransactions(nextTrx);

    return of({
      success: true,
      data: trx,
      timestamp: now.toISOString(),
    });
  }

  /**
   * Teacher confirms payment screenshot and immediately grants student access.
   */
  approveTransaction(transactionId: string, reviewNote?: string): void {
    // TODO: Replace with POST API_ENDPOINTS.SUBSCRIPTIONS.APPROVE_PAYMENT(transactionId)
    const trx = this.transactionsSignal().find((t) => t.id === transactionId);
    if (!trx) return;

    const nowIso = new Date().toISOString();
    const nextTrx = this.transactionsSignal().map((t) =>
      t.id === transactionId
        ? { ...t, status: 'approved' as const, reviewedAt: nowIso, reviewNote }
        : t,
    );
    this.transactionsSignal.set(nextTrx);
    this.saveTransactions(nextTrx);

    if (trx.courseId) {
      this.courseService.setEnrollmentStatus(trx.studentId, trx.courseId, 'active');
    } else {
      const plan =
        this.plansSignal().find((p) => p.id === trx.planId) ?? this.plansSignal()[1];
      const existingSub = this.subscriptionsSignal().find((s) => s.studentId === trx.studentId);

      if (existingSub) {
        const nextSubs = this.subscriptionsSignal().map((s) =>
          s.studentId === trx.studentId
            ? {
                ...s,
                planId: plan.id,
                planName: plan.name,
                cycle: plan.cycle,
                pricePaidEgp: trx.amountEgp,
                status: 'active' as const,
                reviewNote,
              }
            : s,
        );
        this.subscriptionsSignal.set(nextSubs);
        this.saveSubscriptions(nextSubs);
      } else {
        const end = new Date(Date.now() + plan.durationDays * 86400_000);
        const created: StudentSubscription = {
          id: `sub-${Date.now()}`,
          studentId: trx.studentId,
          planId: plan.id,
          planName: plan.name,
          cycle: plan.cycle,
          pricePaidEgp: trx.amountEgp,
          status: 'active',
          startDate: nowIso,
          endDate: end.toISOString(),
          autoRenew: true,
          reviewNote,
        };
        const nextSubs = [created, ...this.subscriptionsSignal()];
        this.subscriptionsSignal.set(nextSubs);
        this.saveSubscriptions(nextSubs);
      }
    }
  }

  /**
   * Teacher rejects an invalid payment screenshot.
   */
  rejectTransaction(transactionId: string, reviewNote?: string): void {
    // TODO: Replace with POST API_ENDPOINTS.SUBSCRIPTIONS.REJECT_PAYMENT(transactionId)
    const trx = this.transactionsSignal().find((t) => t.id === transactionId);
    if (!trx) return;

    const nowIso = new Date().toISOString();
    const nextTrx = this.transactionsSignal().map((t) =>
      t.id === transactionId
        ? { ...t, status: 'rejected' as const, reviewedAt: nowIso, reviewNote }
        : t,
    );
    this.transactionsSignal.set(nextTrx);
    this.saveTransactions(nextTrx);

    if (trx.courseId) {
      this.courseService.setEnrollmentStatus(trx.studentId, trx.courseId, 'rejected');
    } else {
      const nextSubs = this.subscriptionsSignal().map((s) =>
        s.studentId === trx.studentId ? { ...s, status: 'rejected' as const, reviewNote } : s,
      );
      this.subscriptionsSignal.set(nextSubs);
      this.saveSubscriptions(nextSubs);
    }
  }

  cancelSubscription(): void {
    const user = this.authService.currentUser();
    if (!user) return;
    const nextSubs = this.subscriptionsSignal().map((s) =>
      s.studentId === user.id ? { ...s, status: 'cancelled' as const, autoRenew: false } : s,
    );
    this.subscriptionsSignal.set(nextSubs);
    this.saveSubscriptions(nextSubs);
  }

  private restoreSubscriptions(): StudentSubscription[] {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEYS.SUBSCRIPTION);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as StudentSubscription[];
        if (parsed && typeof parsed === 'object') return [parsed as StudentSubscription];
      }
    } catch {
      // Ignore storage errors
    }
    return [MOCK_INITIAL_SUBSCRIPTION];
  }

  private saveSubscriptions(subs: StudentSubscription[]): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.SUBSCRIPTION, JSON.stringify(subs));
    } catch {
      // Ignore storage errors
    }
  }

  private restoreTransactions(): PaymentTransaction[] {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEYS.TRANSACTIONS);
      if (raw) {
        const parsed = JSON.parse(raw) as PaymentTransaction[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return MOCK_TRANSACTIONS;
  }

  private saveTransactions(list: PaymentTransaction[]): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }
}
