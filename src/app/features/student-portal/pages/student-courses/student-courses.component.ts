import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../../../core/services';
import { CourseCardComponent } from '../../../../shared/components/course-card/course-card.component';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-student-courses',
  imports: [RouterLink, TranslatePipe, CourseCardComponent],
  templateUrl: './student-courses.component.html',
  styleUrl: './student-courses.component.css',
})
export class StudentCoursesComponent {
  private readonly courseService = inject(CourseService);

  readonly enrolledCourses = computed(() => {
    const enrolledIds = new Set(this.courseService.myEnrollments().map((e) => e.courseId));
    return this.courseService.courses().filter((c) => enrolledIds.has(c.id));
  });
}
