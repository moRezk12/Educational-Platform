import { Component, computed, inject, input, output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Course } from '../../../core/models';
import { AuthService, CourseService, SubscriptionService } from '../../../core/services';
import { LocalizePipe } from '../../pipes/localize.pipe';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-course-card',
  imports: [RouterLink, TranslatePipe, LocalizePipe],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css',
})
export class CourseCardComponent {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private readonly courseService = inject(CourseService);
  private readonly subscriptionService = inject(SubscriptionService);

  readonly course = input.required<Course>();
  readonly enrollClicked = output<string>();

  readonly isEnrolled = computed(() => this.subscriptionService.hasCourseAccess(this.course().id));
  readonly enrollmentStatus = computed(() =>
    this.courseService.getEnrollmentStatus(this.course().id),
  );
  readonly enrollment = computed(() => this.courseService.getEnrollment(this.course().id));
  readonly pricing = computed(() => this.courseService.getEffectivePrice(this.course()));

  handleEnrollClick(): void {
    const courseId = this.course().id;
    this.enrollClicked.emit(courseId);

    if (!this.authService.isAuthenticated()) {
      void this.router.navigate(['/auth/login'], {
        queryParams: { returnUrl: `/courses/${courseId}`, enroll: '1' },
      });
      return;
    }

    void this.router.navigate(['/courses', courseId], {
      queryParams: { enroll: '1' },
    });
  }
}
