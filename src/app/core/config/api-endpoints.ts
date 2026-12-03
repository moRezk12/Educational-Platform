/**
 * Centralized API endpoint definitions.
 * When connecting to a real backend, update BASE_URL and uncomment HttpClient calls in core/services.
 */
export const API_CONFIG = {
  BASE_URL: 'https://api.almansour-academy.example.com/api/v1',
  USE_MOCK_DATA: true,
  TIMEOUT_MS: 15000,
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    UPDATE_PROFILE: '/auth/profile',
  },
  COURSES: {
    LIST: '/courses',
    DETAIL: (id: string) => `/courses/${id}`,
    CREATE: '/courses',
    UPDATE: (id: string) => `/courses/${id}`,
    DELETE: (id: string) => `/courses/${id}`,
    DISCOUNT: (id: string) => `/courses/${id}/discount`,
    ADD_LESSON: (courseId: string, moduleId: string) =>
      `/courses/${courseId}/modules/${moduleId}/lessons`,
    UPLOAD_VIDEO: (courseId: string, lessonId: string) =>
      `/courses/${courseId}/lessons/${lessonId}/video`,
    UPLOAD_BOOKLET: (courseId: string, lessonId: string) =>
      `/courses/${courseId}/lessons/${lessonId}/booklet`,
    ENROLL: (id: string) => `/courses/${id}/enroll`,
    COMPLETE_LESSON: (courseId: string, lessonId: string) =>
      `/courses/${courseId}/lessons/${lessonId}/complete`,
    MY_ENROLLMENTS: '/student/enrollments',
  },
  SUBSCRIPTIONS: {
    PLANS: '/subscriptions/plans',
    SUBSCRIBE: '/subscriptions/subscribe',
    CANCEL: (id: string) => `/subscriptions/${id}/cancel`,
    MY_SUBSCRIPTION: '/student/subscription',
    TRANSACTIONS: '/subscriptions/transactions',
    APPROVE_PAYMENT: (trxId: string) => `/admin/subscriptions/transactions/${trxId}/approve`,
    REJECT_PAYMENT: (trxId: string) => `/admin/subscriptions/transactions/${trxId}/reject`,
  },
  ASSESSMENTS: {
    QUIZZES: '/assessments/quizzes',
    CREATE_QUIZ: '/assessments/quizzes',
    QUIZ_DETAIL: (id: string) => `/assessments/quizzes/${id}`,
    SUBMIT_ATTEMPT: (id: string) => `/assessments/quizzes/${id}/submit`,
    MY_ATTEMPTS: '/student/quiz-attempts',
  },
  DASHBOARD: {
    ADMIN_STATS: '/admin/dashboard/stats',
    ADMIN_STUDENTS: '/admin/students',
    UPDATE_STUDENT_STATUS: (id: string) => `/admin/students/${id}/status`,
    STUDENT_STATS: '/student/dashboard/stats',
    ANNOUNCEMENTS: '/announcements',
  },
  SUPPORT: {
    TICKETS: '/support/tickets',
    TICKET_DETAIL: (id: string) => `/support/tickets/${id}`,
    REPLY: (id: string) => `/support/tickets/${id}/messages`,
    UPDATE_STATUS: (id: string) => `/support/tickets/${id}/status`,
  },
} as const;
