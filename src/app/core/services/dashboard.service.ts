import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { STORAGE_KEYS } from '../config/app.config.constants';
import {
  MOCK_ADMIN_STUDENTS,
  MOCK_ANNOUNCEMENTS,
  MOCK_MONTHLY_METRICS,
  MOCK_TESTIMONIALS,
  MOCK_WEEKLY_ACTIVITY,
} from '../data/mock-data';
import {
  AdminDashboardStats,
  AdminStudentSummary,
  Announcement,
  ApiResponse,
  CreateAnnouncementRequest,
  StudentDashboardStats,
  Testimonial,
} from '../models';
import { AssessmentService } from './assessment.service';
import { AuthService } from './auth.service';
import { CourseService } from './course.service';
import { SubscriptionService } from './subscription.service';

/**
 * Backend-ready Dashboard & Analytics Service serving both
 * the Student Personal Dashboard and the Separate Teacher Admin Dashboard.
 */
@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly authService = inject(AuthService);
  private readonly courseService = inject(CourseService);
  private readonly assessmentService = inject(AssessmentService);
  private readonly subscriptionService = inject(SubscriptionService);

  private readonly studentsSignal = signal<AdminStudentSummary[]>(MOCK_ADMIN_STUDENTS);
  private readonly announcementsSignal = signal<Announcement[]>(this.restoreAnnouncements());
  private readonly testimonialsSignal = signal<Testimonial[]>(MOCK_TESTIMONIALS);

  readonly students = this.studentsSignal.asReadonly();
  readonly announcements = this.announcementsSignal.asReadonly();
  readonly testimonials = this.testimonialsSignal.asReadonly();

  readonly adminStats = computed<AdminDashboardStats>(() => {
    const students = this.studentsSignal();
    const courses = this.courseService.courses();
    const transactions = this.subscriptionService.transactions();

    const trxRevenue = transactions.reduce((sum, t) => sum + t.amountEgp, 0);
    const activeStudents = students.filter((s) => s.status === 'active').length;
    const avgCompletion =
      students.length > 0
        ? Math.round(students.reduce((sum, s) => sum + s.avgProgressPercent, 0) / students.length)
        : 0;

    return {
      totalRevenueEgp: 753200 + trxRevenue,
      monthlyRevenueEgp: 192600,
      monthlyTargetEgp: 220000,
      activeStudentsCount: 2840 + activeStudents,
      totalStudentsCount: 3420 + students.length,
      publishedCoursesCount: courses.filter((c) => c.isPublished).length,
      avgCompletionRate: avgCompletion,
      revenueTrendPercent: 14.8,
      studentsTrendPercent: 11.2,
      monthlyMetrics: MOCK_MONTHLY_METRICS,
    };
  });

  readonly studentStats = computed<StudentDashboardStats>(() => {
    const profile = this.authService.studentProfile();
    const enrollments = this.courseService.myEnrollments();
    const attempts = this.assessmentService.myAttempts();
    const courses = this.courseService.courses();

    const enrolledCoursesCount = enrollments.length;
    let completedLessonsCount = 0;
    let totalLessonsCount = 0;

    for (const enr of enrollments) {
      completedLessonsCount += enr.completedLessonIds.length;
      const course = courses.find((c) => c.id === enr.courseId);
      if (course) {
        totalLessonsCount += course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
      }
    }

    const avgProgressPercent =
      enrollments.length > 0
        ? Math.round(enrollments.reduce((sum, e) => sum + e.progressPercent, 0) / enrollments.length)
        : 0;

    const avgQuizScore =
      attempts.length > 0
        ? Math.round(attempts.reduce((sum, a) => sum + a.scorePercent, 0) / attempts.length)
        : 0;

    return {
      enrolledCoursesCount,
      completedLessonsCount,
      totalLessonsCount,
      avgProgressPercent,
      watchHours: profile?.totalWatchHours ?? 12.5,
      avgQuizScore,
      studyStreakDays: profile?.studyStreakDays ?? 7,
      weeklyActivity: MOCK_WEEKLY_ACTIVITY,
    };
  });

  toggleStudentStatus(studentId: string): void {
    this.studentsSignal.update((list) =>
      list.map((s) => {
        if (s.id !== studentId) return s;
        const nextStatus = s.status === 'active' ? 'suspended' : 'active';
        return { ...s, status: nextStatus };
      }),
    );
  }

  createAnnouncement(payload: CreateAnnouncementRequest): Observable<ApiResponse<Announcement>> {
    // TODO: Replace with `this.http.post<ApiResponse<Announcement>>(API_ENDPOINTS.DASHBOARD.ANNOUNCEMENTS, payload)`
    const created: Announcement = {
      id: `ann-${Date.now()}`,
      title: { ar: payload.titleAr, en: payload.titleEn },
      content: { ar: payload.contentAr, en: payload.contentEn },
      priority: payload.priority,
      createdAt: new Date().toISOString(),
      authorName: { ar: 'أ. أحمد المنصور', en: 'Mr. Ahmed Al-Mansour' },
    };

    const next = [created, ...this.announcementsSignal()];
    this.announcementsSignal.set(next);
    this.saveAnnouncements(next);

    return of({
      success: true,
      data: created,
      timestamp: new Date().toISOString(),
    });
  }

  deleteAnnouncement(id: string): void {
    const next = this.announcementsSignal().filter((a) => a.id !== id);
    this.announcementsSignal.set(next);
    this.saveAnnouncements(next);
  }

  private restoreAnnouncements(): Announcement[] {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
      if (raw) {
        const parsed = JSON.parse(raw) as Announcement[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return MOCK_ANNOUNCEMENTS;
  }

  private saveAnnouncements(list: Announcement[]): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }
}
