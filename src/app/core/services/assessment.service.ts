import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { STORAGE_KEYS } from '../config/app.config.constants';
import { MOCK_INITIAL_QUIZ_ATTEMPTS, MOCK_QUIZZES } from '../data/mock-data';
import { ApiResponse, CreateQuizRequest, Quiz, QuizAttempt } from '../models';
import { AuthService } from './auth.service';
import { CourseService } from './course.service';

/**
 * Backend-ready Quizzes, Exams & Assessments Service.
 */
@Injectable({
  providedIn: 'root',
})
export class AssessmentService {
  private readonly authService = inject(AuthService);
  private readonly courseService = inject(CourseService);

  private readonly quizzesSignal = signal<Quiz[]>(this.restoreQuizzes());
  private readonly attemptsSignal = signal<QuizAttempt[]>(this.restoreAttempts());

  readonly quizzes = this.quizzesSignal.asReadonly();
  readonly allAttempts = this.attemptsSignal.asReadonly();

  readonly myAttempts = computed(() => {
    const user = this.authService.currentUser();
    if (!user) return [];
    return this.attemptsSignal().filter((a) => a.studentId === user.id || user.id === 'student-1');
  });

  getQuizById(id: string): Quiz | undefined {
    return this.quizzesSignal().find((q) => q.id === id);
  }

  getQuizzesForLesson(lessonId: string): Quiz[] {
    return this.quizzesSignal().filter((q) => q.lessonId === lessonId);
  }

  getQuizzesForCourse(courseId: string): Quiz[] {
    return this.quizzesSignal().filter((q) => q.courseId === courseId);
  }

  getBestAttemptForQuiz(quizId: string): QuizAttempt | undefined {
    const attempts = this.myAttempts().filter((a) => a.quizId === quizId);
    if (attempts.length === 0) return undefined;
    return attempts.reduce((best, curr) => (curr.scorePercent > best.scorePercent ? curr : best));
  }

  createQuiz(payload: CreateQuizRequest): Observable<ApiResponse<Quiz>> {
    // TODO: Replace with `this.http.post<ApiResponse<Quiz>>(API_ENDPOINTS.ASSESSMENTS.CREATE_QUIZ, payload)`
    const course = this.courseService.getCourseById(payload.courseId);
    const id = `${payload.assessmentType}-${Date.now()}`;

    const created: Quiz = {
      id,
      courseId: payload.courseId,
      lessonId: payload.lessonId || undefined,
      assessmentType: payload.assessmentType,
      courseTitle: course?.title ?? { ar: 'كورس المنصة', en: 'Platform Course' },
      gradeCode: course?.gradeCode ?? 'grade-12',
      title: { ar: payload.titleAr, en: payload.titleEn },
      description: { ar: payload.descriptionAr, en: payload.descriptionEn },
      durationMinutes: payload.durationMinutes,
      passScorePercent: payload.passScorePercent,
      questions: payload.questions.map((q, idx) => ({
        id: `${id}-q-${idx + 1}`,
        prompt: { ar: q.promptAr, en: q.promptEn },
        options: q.optionsAr.map((arText, optIdx) => ({
          ar: arText,
          en: q.optionsEn[optIdx] || arText,
        })),
        correctOptionIndex: q.correctOptionIndex,
        explanation: { ar: q.explanationAr, en: q.explanationEn },
      })),
    };

    const next = [created, ...this.quizzesSignal()];
    this.quizzesSignal.set(next);
    this.saveQuizzes(next);

    if (payload.lessonId) {
      this.courseService.attachAssessmentToLesson(
        payload.courseId,
        payload.lessonId,
        payload.assessmentType,
        created.id,
      );
    }

    return of({
      success: true,
      data: created,
      timestamp: new Date().toISOString(),
    });
  }

  submitQuiz(quizId: string, answers: Record<string, number>): Observable<ApiResponse<QuizAttempt>> {
    // TODO: Replace with `this.http.post<ApiResponse<QuizAttempt>>(API_ENDPOINTS.ASSESSMENTS.SUBMIT_ATTEMPT(quizId), { answers })`
    const quiz = this.getQuizById(quizId) ?? this.quizzesSignal()[0];
    const user = this.authService.currentUser();
    const studentId = user?.id ?? 'student-1';

    let correctCount = 0;
    for (const q of quiz.questions) {
      if (answers[q.id] === q.correctOptionIndex) {
        correctCount++;
      }
    }

    const totalQuestions = quiz.questions.length || 1;
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);

    const attempt: QuizAttempt = {
      id: `att-${Date.now()}`,
      quizId: quiz.id,
      quizTitle: quiz.title,
      studentId,
      scorePercent,
      correctCount,
      totalQuestions,
      passed: scorePercent >= quiz.passScorePercent,
      submittedAt: new Date().toISOString(),
      answers,
    };

    const next = [attempt, ...this.attemptsSignal()];
    this.attemptsSignal.set(next);
    this.saveAttempts(next);

    return of({
      success: true,
      data: attempt,
      timestamp: new Date().toISOString(),
    });
  }

  private restoreQuizzes(): Quiz[] {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEYS.CUSTOM_QUIZZES);
      if (raw) {
        const parsed = JSON.parse(raw) as Quiz[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return MOCK_QUIZZES;
  }

  private saveQuizzes(list: Quiz[]): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.CUSTOM_QUIZZES, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }

  private restoreAttempts(): QuizAttempt[] {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEYS.QUIZ_ATTEMPTS);
      if (raw) {
        const parsed = JSON.parse(raw) as QuizAttempt[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return MOCK_INITIAL_QUIZ_ATTEMPTS;
  }

  private saveAttempts(attempts: QuizAttempt[]): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.QUIZ_ATTEMPTS, JSON.stringify(attempts));
    } catch {
      // Ignore storage errors
    }
  }
}
