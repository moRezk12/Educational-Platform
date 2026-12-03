import { Injectable, computed, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DEMO_ACCOUNTS, STORAGE_KEYS } from '../config/app.config.constants';
import { MOCK_DEMO_STUDENT, MOCK_TEACHER } from '../data/mock-data';
import { LocalizedText } from '../i18n/translations.types';
import {
  ApiResponse,
  AuthSession,
  GradeCode,
  LoginRequest,
  RegisterRequest,
  StudentProfile,
  TeacherProfile,
  UpdateProfileRequest,
  User,
} from '../models';

const GRADE_LABELS: Record<GradeCode, LocalizedText> = {
  'grade-10': { ar: 'الصف الأول الثانوي', en: 'Grade 10' },
  'grade-11': { ar: 'الصف الثاني الثانوي', en: 'Grade 11' },
  'grade-12': { ar: 'الصف الثالث الثانوي', en: 'Grade 12' },
};

/**
 * Backend-ready Authentication & Profile Service.
 * Currently backed by static mock profiles and localStorage.
 * To connect a backend, inject HttpClient and call API_ENDPOINTS.AUTH.*.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly currentUserSignal = signal<User | StudentProfile | TeacherProfile | null>(
    this.restoreUser(),
  );

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUserSignal() !== null);
  readonly isStudent = computed(() => this.currentUserSignal()?.role === 'student');
  readonly isTeacher = computed(() => this.currentUserSignal()?.role === 'teacher');

  readonly studentProfile = computed<StudentProfile | null>(() => {
    const user = this.currentUserSignal();
    return user?.role === 'student' ? (user as StudentProfile) : null;
  });

  readonly teacherProfile = computed<TeacherProfile>(() => MOCK_TEACHER);

  login(payload: LoginRequest): Observable<ApiResponse<AuthSession>> {
    // TODO: Replace with `return this.http.post<ApiResponse<AuthSession>>(`${API_CONFIG.BASE_URL}${API_ENDPOINTS.AUTH.LOGIN}`, payload)`
    const normalizedEmail = payload.email.trim().toLowerCase();

    let user: User | StudentProfile | TeacherProfile;
    if (normalizedEmail === DEMO_ACCOUNTS.TEACHER.email.toLowerCase()) {
      user = { ...MOCK_TEACHER };
    } else if (normalizedEmail === DEMO_ACCOUNTS.STUDENT.email.toLowerCase()) {
      user = { ...MOCK_DEMO_STUDENT };
    } else {
      const displayName = normalizedEmail.split('@')[0]?.replace(/[._-]/g, ' ') || 'طالب جديد';
      user = {
        ...MOCK_DEMO_STUDENT,
        id: `student-${Date.now()}`,
        fullName: displayName,
        email: normalizedEmail,
        studyStreakDays: 1,
        totalWatchHours: 2.5,
        certificatesCount: 0,
      };
    }

    this.setCurrentUser(user);

    return of({
      success: true,
      data: {
        user,
        accessToken: 'mock-jwt-token',
        expiresAt: new Date(Date.now() + 86400_000).toISOString(),
      },
      timestamp: new Date().toISOString(),
    });
  }

  loginAsDemoStudent(): void {
    this.setCurrentUser({ ...MOCK_DEMO_STUDENT });
  }

  loginAsDemoTeacher(): void {
    this.setCurrentUser({ ...MOCK_TEACHER });
  }

  register(payload: RegisterRequest): Observable<ApiResponse<AuthSession>> {
    // TODO: Replace with `return this.http.post<ApiResponse<AuthSession>>(`${API_CONFIG.BASE_URL}${API_ENDPOINTS.AUTH.REGISTER}`, payload)`
    const newStudent: StudentProfile = {
      id: `student-${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: payload.email.trim().toLowerCase(),
      role: 'student',
      avatarUrl: '',
      phone: payload.phone.trim(),
      parentPhone: payload.parentPhone.trim(),
      gradeCode: payload.gradeCode,
      gradeLevel: GRADE_LABELS[payload.gradeCode],
      city: 'القاهرة / Cairo',
      schoolName: 'المدرسة الثانوية',
      bio: '',
      status: 'active',
      createdAt: new Date().toISOString(),
      studyStreakDays: 1,
      totalWatchHours: 0,
      certificatesCount: 0,
    };

    this.setCurrentUser(newStudent);

    return of({
      success: true,
      data: {
        user: newStudent,
        accessToken: 'mock-jwt-token',
        expiresAt: new Date(Date.now() + 86400_000).toISOString(),
      },
      timestamp: new Date().toISOString(),
    });
  }

  updateStudentProfile(payload: UpdateProfileRequest): Observable<ApiResponse<StudentProfile>> {
    // TODO: Replace with `return this.http.patch<ApiResponse<StudentProfile>>(`${API_CONFIG.BASE_URL}${API_ENDPOINTS.AUTH.UPDATE_PROFILE}`, payload)`
    const current = this.studentProfile() ?? { ...MOCK_DEMO_STUDENT };
    const nextGrade = payload.gradeCode ?? current.gradeCode;
    const updated: StudentProfile = {
      ...current,
      fullName: payload.fullName.trim() || current.fullName,
      phone: payload.phone.trim() || current.phone,
      parentPhone: payload.parentPhone?.trim() ?? current.parentPhone,
      city: payload.city?.trim() ?? current.city,
      schoolName: payload.schoolName?.trim() ?? current.schoolName,
      bio: payload.bio?.trim() ?? current.bio,
      gradeCode: nextGrade,
      gradeLevel: GRADE_LABELS[nextGrade],
    };

    this.setCurrentUser(updated);

    return of({
      success: true,
      data: updated,
      timestamp: new Date().toISOString(),
    });
  }

  logout(): void {
    this.currentUserSignal.set(null);
    try {
      globalThis.localStorage?.removeItem(STORAGE_KEYS.CURRENT_USER);
    } catch {
      // Ignore storage errors
    }
  }

  private setCurrentUser(user: User | StudentProfile | TeacherProfile): void {
    this.currentUserSignal.set(user);
    try {
      globalThis.localStorage?.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
  }

  private restoreUser(): User | StudentProfile | TeacherProfile | null {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEYS.CURRENT_USER);
      if (raw) {
        return JSON.parse(raw) as User | StudentProfile | TeacherProfile;
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  }
}
