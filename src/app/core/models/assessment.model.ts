import { LocalizedText } from '../i18n/translations.types';
import { GradeCode } from './course.model';

export type AssessmentKind = 'quiz' | 'exam';

export interface QuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctOptionIndex: number;
  explanation: LocalizedText;
}

export interface Quiz {
  id: string;
  courseId: string;
  lessonId?: string;
  assessmentType: AssessmentKind;
  courseTitle: LocalizedText;
  gradeCode: GradeCode;
  title: LocalizedText;
  description: LocalizedText;
  durationMinutes: number;
  passScorePercent: number;
  questions: QuizQuestion[];
}

export interface CreateQuizRequest {
  courseId: string;
  lessonId?: string;
  assessmentType: AssessmentKind;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  durationMinutes: number;
  passScorePercent: number;
  questions: Array<{
    promptAr: string;
    promptEn: string;
    optionsAr: string[];
    optionsEn: string[];
    correctOptionIndex: number;
    explanationAr: string;
    explanationEn: string;
  }>;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: LocalizedText;
  studentId: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  submittedAt: string;
  answers: Record<string, number>;
}
