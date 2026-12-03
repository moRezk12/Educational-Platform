import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GradeCode, SubjectTrack } from '../../../../core/models';
import { CourseService } from '../../../../core/services';
import { CourseCardComponent } from '../../../../shared/components/course-card/course-card.component';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-courses',
  imports: [FormsModule, TranslatePipe, CourseCardComponent],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css',
})
export class CoursesComponent {
  private readonly courseService = inject(CourseService);

  readonly searchQuery = signal('');
  readonly selectedGrade = signal<GradeCode | 'all'>('all');
  readonly selectedTrack = signal<SubjectTrack | 'all'>('all');

  readonly filteredCourses = computed(() =>
    this.courseService.getFilteredCourses({
      search: this.searchQuery(),
      gradeCode: this.selectedGrade(),
      subjectTrack: this.selectedTrack(),
    }),
  );

  setGrade(grade: GradeCode | 'all'): void {
    this.selectedGrade.set(grade);
  }

  setTrack(track: SubjectTrack | 'all'): void {
    this.selectedTrack.set(track);
  }
}
