import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService, CourseService, DashboardService } from '../../../../core/services';
import { CourseCardComponent } from '../../../../shared/components/course-card/course-card.component';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-home',
  imports: [RouterLink, TranslatePipe, LocalizePipe, CourseCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly courseService = inject(CourseService);
  private readonly dashboardService = inject(DashboardService);
  readonly authService = inject(AuthService);

  readonly featuredCourses = computed(() => this.courseService.publishedCourses().slice(0, 6));
  readonly announcements = this.dashboardService.announcements;
  readonly testimonials = this.dashboardService.testimonials;
  readonly teacher = this.authService.teacherProfile;
}
