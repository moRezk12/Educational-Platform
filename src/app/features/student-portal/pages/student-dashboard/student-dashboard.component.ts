import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AssessmentService,
  AuthService,
  CourseService,
  DashboardService,
  SubscriptionService,
} from '../../../../core/services';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-student-dashboard',
  imports: [RouterLink, TranslatePipe, LocalizePipe, StatCardComponent],
  templateUrl: './student-dashboard.component.html',
  styleUrl: './student-dashboard.component.css',
})
export class StudentDashboardComponent {
  readonly authService = inject(AuthService);
  private readonly dashboardService = inject(DashboardService);
  private readonly courseService = inject(CourseService);
  private readonly assessmentService = inject(AssessmentService);
  private readonly subscriptionService = inject(SubscriptionService);

  readonly stats = this.dashboardService.studentStats;
  readonly subscription = this.subscriptionService.currentStudentSubscription;
  readonly recentAttempts = computed(() => this.assessmentService.myAttempts().slice(0, 4));

  readonly enrolledCourseItems = computed(() => {
    const courses = this.courseService.courses();
    return this.courseService
      .myEnrollments()
      .map((enr) => ({
        enrollment: enr,
        course: courses.find((c) => c.id === enr.courseId),
      }))
      .filter((item) => item.course !== undefined);
  });

  barHeightPercent(hours: number): number {
    return Math.min(100, Math.round((hours / 5) * 100));
  }
}
