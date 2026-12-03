import { LocalizedText } from '../i18n/translations.types';

export type UserRole = 'student' | 'teacher';
export type AccountStatus = 'active' | 'inactive' | 'suspended';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  phone: string;
  status: AccountStatus;
  createdAt: string;
}

export interface StudentProfile extends User {
  role: 'student';
  gradeLevel: LocalizedText;
  gradeCode: 'grade-10' | 'grade-11' | 'grade-12';
  parentPhone: string;
  city: string;
  schoolName: string;
  bio: string;
  studyStreakDays: number;
  totalWatchHours: number;
  certificatesCount: number;
}

export interface TeacherProfile extends User {
  role: 'teacher';
  title: LocalizedText;
  bio: LocalizedText;
  yearsOfExperience: number;
  studentsCount: number;
  successRate: number;
  qualifications: LocalizedText[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  parentPhone: string;
  gradeCode: 'grade-10' | 'grade-11' | 'grade-12';
}

export interface UpdateProfileRequest {
  fullName: string;
  phone: string;
  parentPhone?: string;
  city?: string;
  schoolName?: string;
  gradeCode?: 'grade-10' | 'grade-11' | 'grade-12';
  bio?: string;
}

export interface AuthSession {
  user: User | StudentProfile | TeacherProfile;
  accessToken: string;
  expiresAt: string;
}
