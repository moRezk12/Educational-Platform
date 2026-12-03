export const STORAGE_KEYS = {
  THEME: 'edu_platform_theme',
  LANG: 'edu_platform_lang',
  CURRENT_USER: 'edu_platform_user',
  ENROLLMENTS: 'edu_platform_enrollments',
  SUBSCRIPTION: 'edu_platform_subscription',
  TRANSACTIONS: 'edu_platform_transactions',
  QUIZ_ATTEMPTS: 'edu_platform_quiz_attempts',
  CUSTOM_QUIZZES: 'edu_platform_custom_quizzes',
  CUSTOM_COURSES: 'edu_platform_custom_courses',
  ANNOUNCEMENTS: 'edu_platform_announcements',
  SUPPORT_TICKETS: 'edu_platform_support_tickets',
} as const;

export const DEMO_ACCOUNTS = {
  STUDENT: {
    email: 'omar.tarek@student.edu',
    password: 'password123',
  },
  TEACHER: {
    email: 'ahmed.mansour@academy.edu',
    password: 'password123',
  },
} as const;
