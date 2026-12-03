import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PaymentTransaction } from '../../../../core/models';
import {
  AssessmentService,
  AuthService,
  CourseService,
  SubscriptionService,
} from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-course-detail',
  imports: [FormsModule, RouterLink, TranslatePipe, LocalizePipe],
  templateUrl: './course-detail.component.html',
  styleUrl: './course-detail.component.css',
})
export class CourseDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courseService = inject(CourseService);
  private readonly subscriptionService = inject(SubscriptionService);
  private readonly assessmentService = inject(AssessmentService);
  readonly authService = inject(AuthService);

  private readonly courseId = signal(this.route.snapshot.paramMap.get('id') ?? 'course-1');
  readonly showCheckoutModal = signal(false);
  readonly enrollSubmitted = signal(false);

  readonly paymentMethod = signal<PaymentTransaction['paymentMethod']>('Vodafone Cash');
  readonly cardHolderName = signal('');
  readonly senderPhone = signal('');
  readonly transferReference = signal('');
  readonly receiptImageUrl = signal('');
  readonly receiptFileName = signal('');
  readonly receiptError = signal(false);

  readonly course = computed(
    () => this.courseService.getCourseById(this.courseId()) ?? this.courseService.courses()[0],
  );
  readonly pricing = computed(() => this.courseService.getEffectivePrice(this.course()));
  readonly hasAccess = computed(() => {
    const c = this.course();
    return c ? this.subscriptionService.hasCourseAccess(c.id) : false;
  });
  readonly enrollmentStatus = computed(() => {
    const c = this.course();
    return c ? this.courseService.getEnrollmentStatus(c.id) : null;
  });
  readonly enrollment = computed(() => {
    const c = this.course();
    return c ? this.courseService.getEnrollment(c.id) : undefined;
  });

  constructor() {
    const shouldEnroll = this.route.snapshot.queryParamMap.get('enroll') === '1';
    if (shouldEnroll && this.authService.isAuthenticated() && !this.hasAccess() && this.enrollmentStatus() !== 'pending_review') {
      this.openEnrollCheckout();
    }
  }

  openEnrollCheckout(): void {
    const c = this.course();
    if (!this.authService.isAuthenticated()) {
      void this.router.navigate(['/auth/login'], {
        queryParams: { returnUrl: `/courses/${c?.id ?? this.courseId()}`, enroll: '1' },
      });
      return;
    }
    this.cardHolderName.set(this.authService.currentUser()?.fullName ?? '');
    this.senderPhone.set(this.authService.currentUser()?.phone ?? '');
    this.transferReference.set('');
    this.receiptImageUrl.set('');
    this.receiptFileName.set('');
    this.receiptError.set(false);
    this.showCheckoutModal.set(true);
  }

  closeCheckout(): void {
    this.showCheckoutModal.set(false);
  }

  onReceiptSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.receiptFileName.set(file.name);
    this.receiptError.set(false);
    if (typeof FileReader !== 'undefined') {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          this.receiptImageUrl.set(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  }

  submitCourseEnrollment(): void {
    const c = this.course();
    if (!c) return;
    if (!this.receiptImageUrl()) {
      this.receiptError.set(true);
      return;
    }

    this.subscriptionService
      .subscribe({
        courseId: c.id,
        paymentMethod: this.paymentMethod(),
        cardHolderName: this.cardHolderName(),
        senderPhone: this.senderPhone(),
        transferReference: this.transferReference(),
        receiptImageUrl: this.receiptImageUrl(),
        receiptFileName: this.receiptFileName() || 'course-receipt.png',
      })
      .subscribe(() => {
        this.showCheckoutModal.set(false);
        this.enrollSubmitted.set(true);
      });
  }

  isLessonCompleted(lessonId: string): boolean {
    return this.enrollment()?.completedLessonIds.includes(lessonId) ?? false;
  }

  canWatchLesson(isFreePreview: boolean): boolean {
    return isFreePreview || this.hasAccess();
  }

  hasQuizOrExam(lessonId: string): boolean {
    return this.assessmentService.getQuizzesForLesson(lessonId).length > 0;
  }
}
