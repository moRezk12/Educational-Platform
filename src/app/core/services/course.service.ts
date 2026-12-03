import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { STORAGE_KEYS } from '../config/app.config.constants';
import { MOCK_COURSES, MOCK_INITIAL_ENROLLMENTS } from '../data/mock-data';
import { LocalizedText } from '../i18n/translations.types';
import {
  ApiResponse,
  Course,
  CourseDiscount,
  CourseEnrollment,
  CourseFilter,
  CreateCourseRequest,
  CreateOrUpdateLessonRequest,
  GradeCode,
  Lesson,
  SetCourseDiscountRequest,
  SubjectTrack,
} from '../models';
import { AuthService } from './auth.service';

const GRADE_LABELS: Record<GradeCode, LocalizedText> = {
  'grade-10': { ar: 'الأول الثانوي', en: 'Grade 10' },
  'grade-11': { ar: 'الثاني الثانوي', en: 'Grade 11' },
  'grade-12': { ar: 'الثالث الثانوي', en: 'Grade 12' },
};

const SUBJECT_LABELS: Record<SubjectTrack, LocalizedText> = {
  physics: { ar: 'الفيزياء', en: 'Physics' },
  'applied-math': { ar: 'الرياضيات التطبيقية', en: 'Applied Math' },
  mechanics: { ar: 'الميكانيكا', en: 'Mechanics' },
  revision: { ar: 'مراجعة نهائية', en: 'Final Revision' },
};

/**
 * Backend-ready Courses, Lessons & Enrollments Service.
 * Ready to connect to API_ENDPOINTS.COURSES via HttpClient.
 */
@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private readonly authService = inject(AuthService);

  private readonly coursesSignal = signal<Course[]>(this.restoreCourses());
  private readonly enrollmentsSignal = signal<CourseEnrollment[]>(this.restoreEnrollments());

  readonly courses = this.coursesSignal.asReadonly();
  readonly publishedCourses = computed(() => this.coursesSignal().filter((c) => c.isPublished));
  readonly enrollments = this.enrollmentsSignal.asReadonly();

  readonly myEnrollments = computed(() => {
    const user = this.authService.currentUser();
    if (!user) return [];
    return this.enrollmentsSignal().filter(
      (e) => (e.studentId === user.id || user.id === 'student-1') && e.status === 'active',
    );
  });

  getFilteredCourses(filter: CourseFilter): Course[] {
    const query = (filter.search ?? '').trim().toLowerCase();
    return this.publishedCourses().filter((course) => {
      const matchesGrade =
        !filter.gradeCode || filter.gradeCode === 'all' || course.gradeCode === filter.gradeCode;
      const matchesTrack =
        !filter.subjectTrack ||
        filter.subjectTrack === 'all' ||
        course.subjectTrack === filter.subjectTrack;
      const matchesSearch =
        !query ||
        course.title.ar.toLowerCase().includes(query) ||
        course.title.en.toLowerCase().includes(query) ||
        course.subtitle.ar.toLowerCase().includes(query) ||
        course.subtitle.en.toLowerCase().includes(query);
      return matchesGrade && matchesTrack && matchesSearch;
    });
  }

  getCourseById(id: string): Course | undefined {
    return this.coursesSignal().find((c) => c.id === id);
  }

  getEffectivePrice(course: Course): {
    currentPrice: number;
    originalPrice?: number;
    discountPercent?: number;
    hasActiveDiscount: boolean;
    endsAt?: string;
    label?: LocalizedText;
  } {
    const d = course.discount;
    const isNotExpired = d ? new Date(d.endsAt).getTime() > Date.now() : false;
    if (d && d.isActive && isNotExpired) {
      return {
        currentPrice: d.discountedPriceEgp,
        originalPrice: course.priceEgp,
        discountPercent: d.discountPercent,
        hasActiveDiscount: true,
        endsAt: d.endsAt,
        label: d.label,
      };
    }
    return {
      currentPrice: course.priceEgp,
      originalPrice: course.originalPriceEgp,
      hasActiveDiscount: false,
    };
  }

  setCourseDiscount(payload: SetCourseDiscountRequest): Observable<ApiResponse<CourseDiscount>> {
    // TODO: Replace with `this.http.put<ApiResponse<CourseDiscount>>(API_ENDPOINTS.COURSES.DISCOUNT(payload.courseId), payload)`
    const pct = Math.min(90, Math.max(1, Math.round(payload.discountPercent)));
    let createdDiscount!: CourseDiscount;

    const next = this.coursesSignal().map((course) => {
      if (course.id !== payload.courseId) return course;
      const discountedPriceEgp = Math.max(0, Math.round(course.priceEgp * (1 - pct / 100)));
      createdDiscount = {
        discountPercent: pct,
        discountedPriceEgp,
        startsAt: new Date().toISOString(),
        endsAt: payload.endsAt,
        label: payload.labelAr
          ? { ar: payload.labelAr, en: payload.labelEn || payload.labelAr }
          : { ar: 'خصم لفترة محدودة', en: 'Limited-Time Offer' },
        isActive: true,
      };
      return { ...course, discount: createdDiscount, updatedAt: new Date().toISOString() };
    });

    this.coursesSignal.set(next);
    this.saveCourses(next);

    return of({
      success: true,
      data: createdDiscount,
      timestamp: new Date().toISOString(),
    });
  }

  removeCourseDiscount(courseId: string): void {
    const next = this.coursesSignal().map((c) =>
      c.id === courseId ? { ...c, discount: undefined, updatedAt: new Date().toISOString() } : c,
    );
    this.coursesSignal.set(next);
    this.saveCourses(next);
  }

  getAllLessons(course: Course): Lesson[] {
    return course.modules.flatMap((m) => m.lessons);
  }

  getEnrollment(courseId: string): CourseEnrollment | undefined {
    const user = this.authService.currentUser();
    if (!user) return undefined;
    return this.enrollmentsSignal().find((e) => e.courseId === courseId && e.studentId === user.id);
  }

  isEnrolled(courseId: string): boolean {
    return this.getEnrollment(courseId)?.status === 'active';
  }

  getEnrollmentStatus(courseId: string): CourseEnrollment['status'] | null {
    return this.getEnrollment(courseId)?.status ?? null;
  }

  enrollInCourse(
    courseId: string,
    status: CourseEnrollment['status'] = 'pending_review',
    studentIdOverride?: string,
  ): Observable<ApiResponse<CourseEnrollment>> {
    // TODO: Replace with `this.http.post<ApiResponse<CourseEnrollment>>(API_ENDPOINTS.COURSES.ENROLL(courseId), {})`
    const user = this.authService.currentUser();
    const studentId = studentIdOverride ?? user?.id ?? 'student-1';

    const existing = this.enrollmentsSignal().find(
      (e) => e.courseId === courseId && e.studentId === studentId,
    );
    if (existing) {
      const updated = { ...existing, status };
      const next = this.enrollmentsSignal().map((e) => (e.id === existing.id ? updated : e));
      this.enrollmentsSignal.set(next);
      this.saveEnrollments(next);
      return of({
        success: true,
        data: updated,
        timestamp: new Date().toISOString(),
      });
    }

    const course = this.getCourseById(courseId);
    const firstLessonId = course?.modules[0]?.lessons[0]?.id;

    const newEnrollment: CourseEnrollment = {
      id: `enr-${Date.now()}`,
      studentId,
      courseId,
      status,
      enrolledAt: new Date().toISOString(),
      completedLessonIds: [],
      lastLessonId: firstLessonId,
      progressPercent: 0,
    };

    const next = [...this.enrollmentsSignal(), newEnrollment];
    this.enrollmentsSignal.set(next);
    this.saveEnrollments(next);

    if (status === 'active') {
      this.coursesSignal.update((list) =>
        list.map((c) => (c.id === courseId ? { ...c, enrolledCount: c.enrolledCount + 1 } : c)),
      );
      this.saveCourses(this.coursesSignal());
    }

    return of({
      success: true,
      data: newEnrollment,
      timestamp: new Date().toISOString(),
    });
  }

  setEnrollmentStatus(
    studentId: string,
    courseId: string,
    status: CourseEnrollment['status'],
  ): void {
    const exists = this.enrollmentsSignal().some(
      (e) => e.studentId === studentId && e.courseId === courseId,
    );

    if (!exists && status === 'active') {
      this.enrollInCourse(courseId, 'active', studentId);
      return;
    }

    const next = this.enrollmentsSignal().map((e) =>
      e.studentId === studentId && e.courseId === courseId ? { ...e, status } : e,
    );
    this.enrollmentsSignal.set(next);
    this.saveEnrollments(next);
  }

  toggleLessonCompleted(courseId: string, lessonId: string): void {
    const user = this.authService.currentUser();
    if (!user) return;

    const course = this.getCourseById(courseId);
    if (!course) return;
    const totalLessons = this.getAllLessons(course).length || 1;

    let found = false;
    const updated = this.enrollmentsSignal().map((enrollment) => {
      if (enrollment.courseId === courseId && enrollment.studentId === user.id) {
        found = true;
        const alreadyDone = enrollment.completedLessonIds.includes(lessonId);
        const completedLessonIds = alreadyDone
          ? enrollment.completedLessonIds.filter((id) => id !== lessonId)
          : [...enrollment.completedLessonIds, lessonId];
        const progressPercent = Math.min(
          100,
          Math.round((completedLessonIds.length / totalLessons) * 100),
        );
        return {
          ...enrollment,
          completedLessonIds,
          lastLessonId: lessonId,
          progressPercent,
        };
      }
      return enrollment;
    });

    if (!found) {
      const created: CourseEnrollment = {
        id: `enr-${Date.now()}`,
        studentId: user.id,
        courseId,
        status: 'active',
        enrolledAt: new Date().toISOString(),
        completedLessonIds: [lessonId],
        lastLessonId: lessonId,
        progressPercent: Math.min(100, Math.round((1 / totalLessons) * 100)),
      };
      updated.push(created);
    }

    this.enrollmentsSignal.set(updated);
    this.saveEnrollments(updated);
  }

  saveLesson(payload: CreateOrUpdateLessonRequest): Observable<ApiResponse<Lesson>> {
    // TODO: Replace with multipart/form-data upload to API_ENDPOINTS.COURSES.ADD_LESSON / UPLOAD_VIDEO / UPLOAD_BOOKLET
    let savedLesson!: Lesson;

    const nextCourses = this.coursesSignal().map((course) => {
      if (course.id !== payload.courseId) return course;

      const updatedModules = course.modules.map((mod) => {
        if (mod.id !== payload.moduleId) return mod;

        const existingIndex = payload.lessonId
          ? mod.lessons.findIndex((l) => l.id === payload.lessonId)
          : -1;

        if (existingIndex >= 0) {
          const prev = mod.lessons[existingIndex];
          savedLesson = {
            ...prev,
            title: { ar: payload.titleAr, en: payload.titleEn },
            durationMinutes: payload.durationMinutes,
            isFreePreview: payload.isFreePreview,
            notes: { ar: payload.notesAr, en: payload.notesEn },
            videoPreviewUrl: payload.videoPreviewUrl || prev.videoPreviewUrl,
            videoFileName: payload.videoFileName || prev.videoFileName,
            summaryPdfName: payload.summaryPdfName || prev.summaryPdfName,
            summaryPdfUrl: payload.summaryPdfUrl || prev.summaryPdfUrl,
            summaryPdfSizeKb: payload.summaryPdfSizeKb ?? prev.summaryPdfSizeKb,
            quizId: payload.quizId !== undefined ? payload.quizId || undefined : prev.quizId,
            examId: payload.examId !== undefined ? payload.examId || undefined : prev.examId,
          };
          const nextLessons = [...mod.lessons];
          nextLessons[existingIndex] = savedLesson;
          return { ...mod, lessons: nextLessons };
        }

        savedLesson = {
          id: `les-${Date.now()}`,
          moduleId: mod.id,
          order: mod.lessons.length + 1,
          title: { ar: payload.titleAr, en: payload.titleEn },
          durationMinutes: payload.durationMinutes,
          videoPreviewUrl: payload.videoPreviewUrl || '',
          videoFileName: payload.videoFileName || 'lesson-video.mp4',
          summaryPdfName: payload.summaryPdfName || 'Lesson-Booklet.pdf',
          summaryPdfUrl: payload.summaryPdfUrl,
          summaryPdfSizeKb: payload.summaryPdfSizeKb,
          quizId: payload.quizId || undefined,
          examId: payload.examId || undefined,
          isFreePreview: payload.isFreePreview,
          notes: { ar: payload.notesAr, en: payload.notesEn },
        };

        return { ...mod, lessons: [...mod.lessons, savedLesson] };
      });

      const totalLessons = updatedModules.reduce((acc, m) => acc + m.lessons.length, 0);
      return {
        ...course,
        modules: updatedModules,
        lessonsCount: totalLessons,
        updatedAt: new Date().toISOString(),
      };
    });

    this.coursesSignal.set(nextCourses);
    this.saveCourses(nextCourses);

    return of({
      success: true,
      data: savedLesson,
      timestamp: new Date().toISOString(),
    });
  }

  attachAssessmentToLesson(
    courseId: string,
    lessonId: string,
    kind: 'quiz' | 'exam',
    assessmentId: string,
  ): void {
    const nextCourses = this.coursesSignal().map((course) => {
      if (course.id !== courseId) return course;
      return {
        ...course,
        modules: course.modules.map((mod) => ({
          ...mod,
          lessons: mod.lessons.map((les) => {
            if (les.id !== lessonId) return les;
            return kind === 'quiz'
              ? { ...les, quizId: assessmentId }
              : { ...les, examId: assessmentId };
          }),
        })),
      };
    });
    this.coursesSignal.set(nextCourses);
    this.saveCourses(nextCourses);
  }

  createCourse(payload: CreateCourseRequest): Observable<ApiResponse<Course>> {
    // TODO: Replace with `this.http.post<ApiResponse<Course>>(API_ENDPOINTS.COURSES.CREATE, payload)`
    const id = `course-${Date.now()}`;
    const modId = `mod-${Date.now()}`;
    const newCourse: Course = {
      id,
      slug: payload.titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-') || id,
      title: { ar: payload.titleAr, en: payload.titleEn },
      subtitle: { ar: payload.subtitleAr, en: payload.subtitleEn },
      description: { ar: payload.subtitleAr, en: payload.subtitleEn },
      gradeCode: payload.gradeCode,
      gradeLabel: GRADE_LABELS[payload.gradeCode],
      subjectTrack: payload.subjectTrack,
      subjectLabel: SUBJECT_LABELS[payload.subjectTrack],
      priceEgp: payload.priceEgp,
      thumbnailGradient: 'from-indigo-600 via-purple-600 to-pink-500',
      badgeText: { ar: 'جديد', en: 'New' },
      rating: 5.0,
      enrolledCount: 0,
      totalDurationHours: 8,
      lessonsCount: 1,
      isPublished: true,
      learningOutcomes: [
        {
          ar: 'شرح تفاعلي متدرج مع تطبيقات عملية',
          en: 'Structured interactive explanation with practice drills',
        },
      ],
      modules: [
        {
          id: modId,
          order: 1,
          title: { ar: 'الوحدة الأولى', en: 'Module 1' },
          lessons: [
            {
              id: `les-${Date.now()}`,
              moduleId: modId,
              order: 1,
              title: { ar: 'الدرس الأول: مدخل المنهج', en: 'Lesson 1: Course Introduction' },
              durationMinutes: 35,
              videoPreviewUrl: '',
              summaryPdfName: 'Lesson-1-Notes.pdf',
              isFreePreview: true,
              notes: {
                ar: 'ابدأ بمشاهدة المقدمة وتحميل الملخص.',
                en: 'Watch the intro and download the summary.',
              },
            },
          ],
        },
      ],
      updatedAt: new Date().toISOString(),
    };

    const next = [newCourse, ...this.coursesSignal()];
    this.coursesSignal.set(next);
    this.saveCourses(next);

    return of({
      success: true,
      data: newCourse,
      timestamp: new Date().toISOString(),
    });
  }

  toggleCoursePublish(courseId: string): void {
    const next = this.coursesSignal().map((c) =>
      c.id === courseId ? { ...c, isPublished: !c.isPublished } : c,
    );
    this.coursesSignal.set(next);
    this.saveCourses(next);
  }

  private restoreCourses(): Course[] {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEYS.CUSTOM_COURSES);
      if (raw) {
        const parsed = JSON.parse(raw) as Course[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return MOCK_COURSES;
  }

  private saveCourses(courses: Course[]): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.CUSTOM_COURSES, JSON.stringify(courses));
    } catch {
      // Ignore storage errors
    }
  }

  private restoreEnrollments(): CourseEnrollment[] {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEYS.ENROLLMENTS);
      if (raw) {
        const parsed = JSON.parse(raw) as CourseEnrollment[];
        if (Array.isArray(parsed)) {
          return parsed.map((e) => ({ ...e, status: e.status ?? 'active' }));
        }
      }
    } catch {
      // Ignore storage errors
    }
    return MOCK_INITIAL_ENROLLMENTS;
  }

  private saveEnrollments(enrollments: CourseEnrollment[]): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(enrollments));
    } catch {
      // Ignore storage errors
    }
  }
}
