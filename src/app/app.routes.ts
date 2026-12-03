import { Routes } from '@angular/router';
import { studentGuard, teacherGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/platform/layout/platform-layout/platform-layout.component').then(
        (m) => m.PlatformLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/platform/pages/home/home.component').then((m) => m.HomeComponent),
      },
      {
        path: 'courses',
        loadComponent: () =>
          import('./features/platform/pages/courses/courses.component').then(
            (m) => m.CoursesComponent,
          ),
      },
      {
        path: 'courses/:id',
        loadComponent: () =>
          import('./features/platform/pages/course-detail/course-detail.component').then(
            (m) => m.CourseDetailComponent,
          ),
      },
      {
        path: 'courses/:courseId/lessons/:lessonId',
        loadComponent: () =>
          import('./features/platform/pages/lesson-player/lesson-player.component').then(
            (m) => m.LessonPlayerComponent,
          ),
      },
      {
        path: 'subscriptions',
        loadComponent: () =>
          import('./features/platform/pages/subscriptions/subscriptions.component').then(
            (m) => m.SubscriptionsComponent,
          ),
      },
      {
        path: 'assessments',
        loadComponent: () =>
          import('./features/platform/pages/assessments/assessments.component').then(
            (m) => m.AssessmentsComponent,
          ),
      },
      {
        path: 'teacher',
        loadComponent: () =>
          import('./features/platform/pages/about-teacher/about-teacher.component').then(
            (m) => m.AboutTeacherComponent,
          ),
      },
    ],
  },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/pages/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/auth/pages/register/register.component').then(
            (m) => m.RegisterComponent,
          ),
      },
    ],
  },
  {
    path: 'student',
    canActivate: [studentGuard],
    loadComponent: () =>
      import('./features/student-portal/layout/student-layout/student-layout.component').then(
        (m) => m.StudentLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/student-portal/pages/student-dashboard/student-dashboard.component').then(
            (m) => m.StudentDashboardComponent,
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/student-portal/pages/student-profile/student-profile.component').then(
            (m) => m.StudentProfileComponent,
          ),
      },
      {
        path: 'courses',
        loadComponent: () =>
          import('./features/student-portal/pages/student-courses/student-courses.component').then(
            (m) => m.StudentCoursesComponent,
          ),
      },
      {
        path: 'results',
        loadComponent: () =>
          import('./features/student-portal/pages/student-results/student-results.component').then(
            (m) => m.StudentResultsComponent,
          ),
      },
      {
        path: 'support',
        loadComponent: () =>
          import('./features/student-portal/pages/student-support/student-support.component').then(
            (m) => m.StudentSupportComponent,
          ),
      },
    ],
  },
  {
    path: 'admin',
    canActivate: [teacherGuard],
    loadComponent: () =>
      import('./features/admin-dashboard/layout/admin-layout/admin-layout.component').then(
        (m) => m.AdminLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/admin-dashboard/pages/admin-overview/admin-overview.component').then(
            (m) => m.AdminOverviewComponent,
          ),
      },
      {
        path: 'students',
        loadComponent: () =>
          import('./features/admin-dashboard/pages/admin-students/admin-students.component').then(
            (m) => m.AdminStudentsComponent,
          ),
      },
      {
        path: 'courses',
        loadComponent: () =>
          import('./features/admin-dashboard/pages/admin-courses/admin-courses.component').then(
            (m) => m.AdminCoursesComponent,
          ),
      },
      {
        path: 'subscriptions',
        loadComponent: () =>
          import('./features/admin-dashboard/pages/admin-subscriptions/admin-subscriptions.component').then(
            (m) => m.AdminSubscriptionsComponent,
          ),
      },
      {
        path: 'announcements',
        loadComponent: () =>
          import('./features/admin-dashboard/pages/admin-announcements/admin-announcements.component').then(
            (m) => m.AdminAnnouncementsComponent,
          ),
      },
      {
        path: 'support',
        loadComponent: () =>
          import('./features/admin-dashboard/pages/admin-support/admin-support.component').then(
            (m) => m.AdminSupportComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
