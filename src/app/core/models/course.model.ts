import { LocalizedText } from '../i18n/translations.types';

export type GradeCode = 'grade-10' | 'grade-11' | 'grade-12';
export type SubjectTrack = 'physics' | 'applied-math' | 'mechanics' | 'revision';

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: LocalizedText;
  durationMinutes: number;
  videoPreviewUrl: string;
  videoFileName?: string;
  summaryPdfName: string;
  summaryPdfUrl?: string;
  summaryPdfSizeKb?: number;
  quizId?: string;
  examId?: string;
  isFreePreview: boolean;
  notes: LocalizedText;
}

export interface CourseModule {
  id: string;
  order: number;
  title: LocalizedText;
  lessons: Lesson[];
}

export interface CourseDiscount {
  discountPercent: number;
  discountedPriceEgp: number;
  startsAt: string;
  endsAt: string;
  label?: LocalizedText;
  isActive: boolean;
}

export interface Course {
  id: string;
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  gradeCode: GradeCode;
  gradeLabel: LocalizedText;
  subjectTrack: SubjectTrack;
  subjectLabel: LocalizedText;
  priceEgp: number;
  originalPriceEgp?: number;
  discount?: CourseDiscount;
  thumbnailGradient: string;
  badgeText?: LocalizedText;
  rating: number;
  enrolledCount: number;
  totalDurationHours: number;
  lessonsCount: number;
  isPublished: boolean;
  learningOutcomes: LocalizedText[];
  modules: CourseModule[];
  updatedAt: string;
}

export interface CourseEnrollment {
  id: string;
  studentId: string;
  courseId: string;
  status: 'active' | 'pending_review' | 'rejected';
  enrolledAt: string;
  completedLessonIds: string[];
  lastLessonId?: string;
  progressPercent: number;
}

export interface CourseFilter {
  search?: string;
  gradeCode?: GradeCode | 'all';
  subjectTrack?: SubjectTrack | 'all';
}

export interface CreateCourseRequest {
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  gradeCode: GradeCode;
  subjectTrack: SubjectTrack;
  priceEgp: number;
}

export interface SetCourseDiscountRequest {
  courseId: string;
  discountPercent: number;
  endsAt: string;
  labelAr?: string;
  labelEn?: string;
}

export interface CreateOrUpdateLessonRequest {
  courseId: string;
  moduleId: string;
  lessonId?: string;
  titleAr: string;
  titleEn: string;
  durationMinutes: number;
  isFreePreview: boolean;
  notesAr: string;
  notesEn: string;
  videoPreviewUrl?: string;
  videoFileName?: string;
  summaryPdfName?: string;
  summaryPdfUrl?: string;
  summaryPdfSizeKb?: number;
  quizId?: string;
  examId?: string;
}
