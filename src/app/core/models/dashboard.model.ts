import { LocalizedText } from '../i18n/translations.types';
import { AccountStatus } from './user.model';

export interface MonthlyMetric {
  month: LocalizedText;
  revenueEgp: number;
  newStudents: number;
}

export interface WeeklyStudyMetric {
  day: LocalizedText;
  hours: number;
}

export interface Announcement {
  id: string;
  title: LocalizedText;
  content: LocalizedText;
  priority: 'normal' | 'important' | 'urgent';
  createdAt: string;
  authorName: LocalizedText;
}

export interface CreateAnnouncementRequest {
  titleAr: string;
  titleEn: string;
  contentAr: string;
  contentEn: string;
  priority: Announcement['priority'];
}

export interface AdminStudentSummary {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gradeLabel: LocalizedText;
  planName: LocalizedText;
  enrolledCoursesCount: number;
  avgProgressPercent: number;
  avgQuizScore: number;
  status: AccountStatus;
  joinedAt: string;
}

export interface AdminDashboardStats {
  totalRevenueEgp: number;
  monthlyRevenueEgp: number;
  monthlyTargetEgp: number;
  activeStudentsCount: number;
  totalStudentsCount: number;
  publishedCoursesCount: number;
  avgCompletionRate: number;
  revenueTrendPercent: number;
  studentsTrendPercent: number;
  monthlyMetrics: MonthlyMetric[];
}

export interface StudentDashboardStats {
  enrolledCoursesCount: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  avgProgressPercent: number;
  watchHours: number;
  avgQuizScore: number;
  studyStreakDays: number;
  weeklyActivity: WeeklyStudyMetric[];
}

export interface Testimonial {
  id: string;
  studentName: LocalizedText;
  gradeAndScore: LocalizedText;
  quote: LocalizedText;
  initials: string;
}
