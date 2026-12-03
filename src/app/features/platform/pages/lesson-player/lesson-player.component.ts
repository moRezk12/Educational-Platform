import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  AssessmentService,
  CourseService,
  SubscriptionService,
} from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-lesson-player',
  imports: [RouterLink, TranslatePipe, LocalizePipe],
  templateUrl: './lesson-player.component.html',
  styleUrl: './lesson-player.component.css',
})
export class LessonPlayerComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly courseService = inject(CourseService);
  private readonly subscriptionService = inject(SubscriptionService);
  private readonly assessmentService = inject(AssessmentService);

  readonly courseId = signal(this.route.snapshot.paramMap.get('courseId') ?? 'course-1');
  readonly lessonId = signal(this.route.snapshot.paramMap.get('lessonId') ?? 'les-1-1-1');
  readonly isPlaying = signal(false);
  readonly pdfNotice = signal(false);

  readonly course = computed(
    () => this.courseService.getCourseById(this.courseId()) ?? this.courseService.courses()[0],
  );
  readonly allLessons = computed(() => {
    const c = this.course();
    return c ? this.courseService.getAllLessons(c) : [];
  });
  readonly currentLesson = computed(
    () => this.allLessons().find((l) => l.id === this.lessonId()) ?? this.allLessons()[0],
  );
  readonly enrollment = computed(() => {
    const c = this.course();
    return c ? this.courseService.getEnrollment(c.id) : undefined;
  });

  readonly canAccessCurrentLesson = computed(() => {
    const c = this.course();
    const l = this.currentLesson();
    if (!c || !l) return false;
    return l.isFreePreview || this.subscriptionService.hasCourseAccess(c.id);
  });

  readonly lessonAssessments = computed(() => {
    const l = this.currentLesson();
    if (!l) return [];
    const byLesson = this.assessmentService.getQuizzesForLesson(l.id);
    const ids = new Set(byLesson.map((q) => q.id));
    if (l.quizId && !ids.has(l.quizId)) {
      const q = this.assessmentService.getQuizById(l.quizId);
      if (q) byLesson.push(q);
    }
    if (l.examId && !ids.has(l.examId)) {
      const ex = this.assessmentService.getQuizById(l.examId);
      if (ex) byLesson.push(ex);
    }
    return byLesson;
  });

  readonly isPlayableHtmlVideo = computed(() => {
    const url = this.currentLesson()?.videoPreviewUrl ?? '';
    return url.startsWith('blob:') || url.startsWith('data:video') || url.endsWith('.mp4') || url.endsWith('.webm');
  });

  readonly isCompleted = computed(() => {
    const lesson = this.currentLesson();
    if (!lesson) return false;
    return this.enrollment()?.completedLessonIds.includes(lesson.id) ?? false;
  });

  readonly currentIndex = computed(() => {
    const lesson = this.currentLesson();
    return lesson ? this.allLessons().findIndex((l) => l.id === lesson.id) : -1;
  });

  readonly prevLesson = computed(() => {
    const idx = this.currentIndex();
    return idx > 0 ? this.allLessons()[idx - 1] : null;
  });

  readonly nextLesson = computed(() => {
    const idx = this.currentIndex();
    const list = this.allLessons();
    return idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
  });

  selectLesson(id: string): void {
    this.lessonId.set(id);
    this.isPlaying.set(false);
  }

  togglePlay(): void {
    this.isPlaying.update((v) => !v);
  }

  toggleComplete(): void {
    const c = this.course();
    const l = this.currentLesson();
    if (!c || !l) return;
    this.courseService.toggleLessonCompleted(c.id, l.id);
  }

  downloadBooklet(): void {
    const l = this.currentLesson();
    if (l?.summaryPdfUrl && typeof document !== 'undefined') {
      const a = document.createElement('a');
      a.href = l.summaryPdfUrl;
      a.download = l.summaryPdfName || 'booklet.pdf';
      a.click();
    }
    this.pdfNotice.set(true);
    setTimeout(() => this.pdfNotice.set(false), 3000);
  }
}
