import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  AssessmentKind,
  Course,
  GradeCode,
  Lesson,
  SubjectTrack,
} from '../../../../core/models';
import { AssessmentService, CourseService } from '../../../../core/services';
import { LocalizePipe } from '../../../../shared/pipes/localize.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

interface DraftQuestion {
  promptAr: string;
  promptEn: string;
  optionsAr: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctOptionIndex: number;
  explanationAr: string;
  explanationEn: string;
}

@Component({
  selector: 'app-admin-courses',
  imports: [FormsModule, TranslatePipe, LocalizePipe],
  templateUrl: './admin-courses.component.html',
  styleUrl: './admin-courses.component.css',
})
export class AdminCoursesComponent {
  private readonly courseService = inject(CourseService);
  readonly assessmentService = inject(AssessmentService);
  readonly courses = this.courseService.courses;

  // Course modal
  readonly showModal = signal(false);
  readonly titleAr = signal('');
  readonly titleEn = signal('');
  readonly subtitleAr = signal('');
  readonly subtitleEn = signal('');
  readonly gradeCode = signal<GradeCode>('grade-12');
  readonly subjectTrack = signal<SubjectTrack>('physics');
  readonly priceEgp = signal(250);

  // Selected course for lesson content management
  readonly managingCourseId = signal<string | null>(null);
  readonly managingCourse = computed<Course | null>(() => {
    const id = this.managingCourseId();
    return id ? (this.courseService.getCourseById(id) ?? null) : null;
  });

  // Lesson editor modal
  readonly showLessonModal = signal(false);
  readonly editingModuleId = signal('');
  readonly editingLessonId = signal<string | undefined>(undefined);
  readonly lessonTitleAr = signal('');
  readonly lessonTitleEn = signal('');
  readonly lessonDuration = signal(40);
  readonly lessonFreePreview = signal(false);
  readonly lessonNotesAr = signal('');
  readonly lessonNotesEn = signal('');
  readonly lessonVideoUrl = signal('');
  readonly lessonVideoName = signal('');
  readonly lessonBookletName = signal('');
  readonly lessonBookletUrl = signal('');
  readonly lessonBookletSizeKb = signal<number | undefined>(undefined);

  // Timed Discount modal
  readonly showDiscountModal = signal(false);
  readonly discountTargetCourse = signal<Course | null>(null);
  readonly discountPercent = signal(20);
  readonly discountEndsAt = signal(this.defaultFutureDate());
  readonly discountLabelAr = signal('عرض لفترة محدودة');
  readonly discountLabelEn = signal('Limited-Time Offer');

  readonly previewDiscountedPrice = computed(() => {
    const c = this.discountTargetCourse();
    if (!c) return 0;
    const pct = Math.min(90, Math.max(0, this.discountPercent()));
    return Math.max(0, Math.round(c.priceEgp * (1 - pct / 100)));
  });

  // Quiz/Exam builder modal for a lesson
  readonly showQuizModal = signal(false);
  readonly quizTargetLesson = signal<Lesson | null>(null);
  readonly quizKind = signal<AssessmentKind>('quiz');
  readonly quizTitleAr = signal('');
  readonly quizTitleEn = signal('');
  readonly quizDuration = signal(15);
  readonly quizPassScore = signal(60);
  readonly draftQuestions = signal<DraftQuestion[]>([this.createEmptyQuestion()]);

  openModal(): void {
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
  }

  createCourse(): void {
    if (!this.titleAr().trim() || !this.titleEn().trim()) return;
    this.courseService
      .createCourse({
        titleAr: this.titleAr(),
        titleEn: this.titleEn(),
        subtitleAr: this.subtitleAr() || this.titleAr(),
        subtitleEn: this.subtitleEn() || this.titleEn(),
        gradeCode: this.gradeCode(),
        subjectTrack: this.subjectTrack(),
        priceEgp: this.priceEgp(),
      })
      .subscribe(() => {
        this.titleAr.set('');
        this.titleEn.set('');
        this.subtitleAr.set('');
        this.subtitleEn.set('');
        this.closeModal();
      });
  }

  togglePublish(courseId: string): void {
    this.courseService.toggleCoursePublish(courseId);
  }

  openContentManager(courseId: string): void {
    this.managingCourseId.set(this.managingCourseId() === courseId ? null : courseId);
  }

  openDiscountModal(course: Course): void {
    this.discountTargetCourse.set(course);
    this.discountPercent.set(course.discount?.discountPercent ?? 20);
    this.discountEndsAt.set(
      course.discount?.endsAt ? course.discount.endsAt.slice(0, 10) : this.defaultFutureDate(),
    );
    this.discountLabelAr.set(course.discount?.label?.ar ?? 'عرض لفترة محدودة');
    this.discountLabelEn.set(course.discount?.label?.en ?? 'Limited-Time Offer');
    this.showDiscountModal.set(true);
  }

  closeDiscountModal(): void {
    this.showDiscountModal.set(false);
  }

  applyDiscount(): void {
    const c = this.discountTargetCourse();
    if (!c) return;
    const endDateIso = `${this.discountEndsAt()}T23:59:59Z`;
    this.courseService
      .setCourseDiscount({
        courseId: c.id,
        discountPercent: this.discountPercent(),
        endsAt: endDateIso,
        labelAr: this.discountLabelAr(),
        labelEn: this.discountLabelEn(),
      })
      .subscribe(() => {
        this.showDiscountModal.set(false);
      });
  }

  removeDiscount(courseId: string): void {
    this.courseService.removeCourseDiscount(courseId);
    this.showDiscountModal.set(false);
  }

  getEffectivePrice(course: Course) {
    return this.courseService.getEffectivePrice(course);
  }

  private defaultFutureDate(): string {
    const nextWeek = new Date(Date.now() + 7 * 86400_000);
    return nextWeek.toISOString().slice(0, 10);
  }

  openAddLesson(moduleId: string): void {
    this.editingModuleId.set(moduleId);
    this.editingLessonId.set(undefined);
    this.lessonTitleAr.set('');
    this.lessonTitleEn.set('');
    this.lessonDuration.set(45);
    this.lessonFreePreview.set(false);
    this.lessonNotesAr.set('');
    this.lessonNotesEn.set('');
    this.lessonVideoUrl.set('');
    this.lessonVideoName.set('');
    this.lessonBookletName.set('');
    this.lessonBookletUrl.set('');
    this.lessonBookletSizeKb.set(undefined);
    this.showLessonModal.set(true);
  }

  openEditLesson(moduleId: string, lesson: Lesson): void {
    this.editingModuleId.set(moduleId);
    this.editingLessonId.set(lesson.id);
    this.lessonTitleAr.set(lesson.title.ar);
    this.lessonTitleEn.set(lesson.title.en);
    this.lessonDuration.set(lesson.durationMinutes);
    this.lessonFreePreview.set(lesson.isFreePreview);
    this.lessonNotesAr.set(lesson.notes.ar);
    this.lessonNotesEn.set(lesson.notes.en);
    this.lessonVideoUrl.set(lesson.videoPreviewUrl);
    this.lessonVideoName.set(lesson.videoFileName ?? '');
    this.lessonBookletName.set(lesson.summaryPdfName);
    this.lessonBookletUrl.set(lesson.summaryPdfUrl ?? '');
    this.lessonBookletSizeKb.set(lesson.summaryPdfSizeKb);
    this.showLessonModal.set(true);
  }

  closeLessonModal(): void {
    this.showLessonModal.set(false);
  }

  onVideoFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.lessonVideoName.set(file.name);
    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      this.lessonVideoUrl.set(URL.createObjectURL(file));
    }
  }

  onBookletFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.lessonBookletName.set(file.name);
    this.lessonBookletSizeKb.set(Math.max(1, Math.round(file.size / 1024)));
    if (typeof FileReader !== 'undefined') {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          this.lessonBookletUrl.set(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  }

  saveLesson(): void {
    const course = this.managingCourse();
    if (!course || !this.lessonTitleAr().trim()) return;

    this.courseService
      .saveLesson({
        courseId: course.id,
        moduleId: this.editingModuleId(),
        lessonId: this.editingLessonId(),
        titleAr: this.lessonTitleAr(),
        titleEn: this.lessonTitleEn() || this.lessonTitleAr(),
        durationMinutes: this.lessonDuration(),
        isFreePreview: this.lessonFreePreview(),
        notesAr: this.lessonNotesAr() || this.lessonTitleAr(),
        notesEn: this.lessonNotesEn() || this.lessonTitleEn() || this.lessonTitleAr(),
        videoPreviewUrl: this.lessonVideoUrl(),
        videoFileName: this.lessonVideoName() || 'lesson-video.mp4',
        summaryPdfName: this.lessonBookletName() || 'Lesson-Booklet.pdf',
        summaryPdfUrl: this.lessonBookletUrl(),
        summaryPdfSizeKb: this.lessonBookletSizeKb(),
      })
      .subscribe(() => {
        this.showLessonModal.set(false);
      });
  }

  openQuizBuilder(lesson: Lesson): void {
    this.quizTargetLesson.set(lesson);
    this.quizKind.set('quiz');
    this.quizTitleAr.set(`كويز: ${lesson.title.ar}`);
    this.quizTitleEn.set(`Quiz: ${lesson.title.en}`);
    this.quizDuration.set(15);
    this.quizPassScore.set(60);
    this.draftQuestions.set([this.createEmptyQuestion()]);
    this.showQuizModal.set(true);
  }

  closeQuizModal(): void {
    this.showQuizModal.set(false);
  }

  addQuestion(): void {
    this.draftQuestions.update((list) => [...list, this.createEmptyQuestion()]);
  }

  saveLessonQuiz(): void {
    const course = this.managingCourse();
    const lesson = this.quizTargetLesson();
    if (!course || !lesson || !this.quizTitleAr().trim()) return;

    const validQuestions = this.draftQuestions().filter((q) => q.promptAr.trim());
    if (validQuestions.length === 0) return;

    this.assessmentService
      .createQuiz({
        courseId: course.id,
        lessonId: lesson.id,
        assessmentType: this.quizKind(),
        titleAr: this.quizTitleAr(),
        titleEn: this.quizTitleEn() || this.quizTitleAr(),
        descriptionAr: `تقييم مخصص للدرس: ${lesson.title.ar}`,
        descriptionEn: `Assessment for lesson: ${lesson.title.en}`,
        durationMinutes: this.quizDuration(),
        passScorePercent: this.quizPassScore(),
        questions: validQuestions.map((q) => ({
          promptAr: q.promptAr,
          promptEn: q.promptEn || q.promptAr,
          optionsAr: q.optionsAr.map((o, idx) => o || `خيار ${idx + 1}`),
          optionsEn: q.optionsEn.map((o, idx) => o || q.optionsAr[idx] || `Option ${idx + 1}`),
          correctOptionIndex: q.correctOptionIndex,
          explanationAr: q.explanationAr || 'راجع ملزمة الدرس للشرح التفصيلي.',
          explanationEn: q.explanationEn || q.explanationAr || 'Review the lesson booklet.',
        })),
      })
      .subscribe(() => {
        this.showQuizModal.set(false);
      });
  }

  private createEmptyQuestion(): DraftQuestion {
    return {
      promptAr: '',
      promptEn: '',
      optionsAr: ['', '', '', ''],
      optionsEn: ['', '', '', ''],
      correctOptionIndex: 0,
      explanationAr: '',
      explanationEn: '',
    };
  }
}
