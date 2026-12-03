import {
  AdminStudentSummary,
  Announcement,
  Course,
  CourseEnrollment,
  MonthlyMetric,
  PaymentTransaction,
  Quiz,
  QuizAttempt,
  StudentProfile,
  StudentSubscription,
  SubscriptionPlan,
  SupportTicket,
  TeacherProfile,
  Testimonial,
  WeeklyStudyMetric,
} from '../models';

export const MOCK_TEACHER: TeacherProfile = {
  id: 'teacher-1',
  fullName: 'أ. أحمد المنصور',
  email: 'ahmed.mansour@academy.edu',
  role: 'teacher',
  avatarUrl: '',
  phone: '+20 100 555 0199',
  status: 'active',
  createdAt: '2024-09-01T08:00:00Z',
  title: {
    ar: 'كبير معلمي الفيزياء والرياضيات التطبيقية',
    en: 'Senior Physics & Applied Mathematics Educator',
  },
  bio: {
    ar: 'معلم أول وخبير مناهج الفيزياء والرياضيات التطبيقية للمرحلة الثانوية بخبرة تمتد لأكثر من 15 عاماً في إعداد أوائل الجمهورية وتبسيط المسائل المعقدة بأسلوب تفاعلي.',
    en: 'Lead Physics and Applied Mathematics instructor for high school grades with 15+ years of experience mentoring top-ranking students through structured conceptual clarity.',
  },
  yearsOfExperience: 15,
  studentsCount: 3420,
  successRate: 98.4,
  qualifications: [
    {
      ar: 'ماجستير في الفيزياء النظرية — جامعة القاهرة',
      en: 'M.Sc. in Theoretical Physics — Cairo University',
    },
    {
      ar: 'مدرب معتمد لاستراتيجيات التعليم التفاعلي وبنوك الأسئلة الحديثة',
      en: 'Certified Modern Assessment & Interactive Curriculum Specialist',
    },
    {
      ar: 'مؤلف سلسلة المنصور التفصيلية في الفيزياء والميكانيكا',
      en: 'Author of the Al-Mansour Mastery Series in Physics & Mechanics',
    },
  ],
};

export const MOCK_DEMO_STUDENT: StudentProfile = {
  id: 'student-1',
  fullName: 'عمر طارق محمود',
  email: 'omar.tarek@student.edu',
  role: 'student',
  avatarUrl: '',
  phone: '+20 101 234 5678',
  status: 'active',
  createdAt: '2026-09-05T10:00:00Z',
  gradeLevel: {
    ar: 'الصف الثالث الثانوي',
    en: 'Grade 12 (Senior High)',
  },
  gradeCode: 'grade-12',
  parentPhone: '+20 100 987 6543',
  city: 'القاهرة / Cairo',
  schoolName: 'مدرسة المتفوقين الثانوية',
  bio: 'أهدف للحصول على الدرجة النهائية في الفيزياء والرياضيات التطبيقية والالتحاق بكلية الهندسة.',
  studyStreakDays: 14,
  totalWatchHours: 42.5,
  certificatesCount: 2,
};

export const MOCK_COURSES: Course[] = [
  {
    id: 'course-1',
    slug: 'grade-12-modern-electricity-physics',
    title: {
      ar: 'الفيزياء الكهربية والمغناطيسية — الصف الثالث الثانوي',
      en: 'Electricity & Electromagnetism — Grade 12 Physics',
    },
    subtitle: {
      ar: 'شرح شامل للتيار الكهربي، قوانين كيرشوف، والحث الكهرومغناطيسي مع 450 مسألة محلولة',
      en: 'Complete mastery of DC circuits, Kirchhoff laws, and electromagnetic induction with 450+ solved problems',
    },
    description: {
      ar: 'يغطي هذا الكورس الفصول الأربعة الأولى من منهج الفيزياء للثانوية العامة بأسلوب متدرج يبدأ من الأساسيات الرياضية وحتى مسائل المستويات العليا.',
      en: 'Covers the core electricity and magnetism units for Grade 12, moving systematically from foundational principles to advanced exam-level problems.',
    },
    gradeCode: 'grade-12',
    gradeLabel: { ar: 'الثالث الثانوي', en: 'Grade 12' },
    subjectTrack: 'physics',
    subjectLabel: { ar: 'الفيزياء', en: 'Physics' },
    priceEgp: 350,
    originalPriceEgp: 480,
    discount: {
      discountPercent: 20,
      discountedPriceEgp: 280,
      startsAt: '2026-12-01T00:00:00Z',
      endsAt: '2027-01-15T23:59:00Z',
      label: { ar: 'عرض الشتاء لفترة محدودة', en: 'Winter Flash Sale' },
      isActive: true,
    },
    thumbnailGradient: 'from-indigo-600 via-blue-600 to-cyan-500',
    badgeText: { ar: 'الأكثر طلباً', en: 'Best Seller' },
    rating: 4.9,
    enrolledCount: 1240,
    totalDurationHours: 24,
    lessonsCount: 12,
    isPublished: true,
    learningOutcomes: [
      {
        ar: 'إتقان حساب المقاومة المكافئة وتطبيق قوانين أوم وكيرشوف بدقة',
        en: 'Master equivalent resistance and Kirchhoff circuit analysis effortlessly',
      },
      {
        ar: 'فهم عميق للفيض المغناطيسي وأجهزة القياس الكهربي والحث الذاتي والمتبادل',
        en: 'Deep understanding of magnetic flux, measuring devices, and Faraday induction',
      },
      {
        ar: 'حل أسئلة الاختيار من متعدد والنظام الجديد في أقل وقت ممكن',
        en: 'Solve multi-concept exam MCQs rapidly using structured shortcuts',
      },
    ],
    modules: [
      {
        id: 'mod-1-1',
        order: 1,
        title: {
          ar: 'الوحدة الأولى: التيار الكهربي وقانون أوم',
          en: 'Module 1: Electric Current & Ohm’s Law',
        },
        lessons: [
          {
            id: 'les-1-1-1',
            moduleId: 'mod-1-1',
            order: 1,
            title: {
              ar: 'مفهوم شدة التيار وفرق الجهد والمقاومة النوعية',
              en: 'Current Intensity, Potential Difference & Resistivity',
            },
            durationMinutes: 42,
            videoPreviewUrl: 'https://example.com/videos/les-1-1-1',
            videoFileName: 'Lesson-1-Ohms-Law-HD.mp4',
            summaryPdfName: 'Ohm-Law-Summary-Ch1.pdf',
            summaryPdfSizeKb: 1450,
            quizId: 'quiz-1',
            isFreePreview: true,
            notes: {
              ar: 'تأكد من مراجعة جدول التحويلات بين الميكرو والميللي قبل حل الواجب الأول.',
              en: 'Review the SI unit prefix table before attempting the first problem set.',
            },
          },
          {
            id: 'les-1-1-2',
            moduleId: 'mod-1-1',
            order: 2,
            title: {
              ar: 'توصيل المقاومات على التوالي والتوازي وإلغاء المقاومة',
              en: 'Series, Parallel Resistors & Wheatstone Symmetry',
            },
            durationMinutes: 55,
            videoPreviewUrl: 'https://example.com/videos/les-1-1-2',
            summaryPdfName: 'Resistors-Networks.pdf',
            isFreePreview: false,
            notes: {
              ar: 'ركز على طريقة النقاط لتبسيط الدوائر المعقدة بسرعة.',
              en: 'Apply the node-labeling method to simplify tricky resistor networks.',
            },
          },
          {
            id: 'les-1-1-3',
            moduleId: 'mod-1-1',
            order: 3,
            title: {
              ar: 'قانون أوم للدائرة المغلقة وقوانين كيرشوف',
              en: 'Closed-Circuit Ohm’s Law & Kirchhoff’s Rules',
            },
            durationMinutes: 64,
            videoPreviewUrl: 'https://example.com/videos/les-1-1-3',
            videoFileName: 'Kirchhoff-Masterclass.mp4',
            summaryPdfName: 'Kirchhoff-Workbook.pdf',
            summaryPdfSizeKb: 2280,
            examId: 'exam-1',
            isFreePreview: false,
            notes: {
              ar: 'حل 15 مسألة تطبيقية من الملزمة المرفقة بعد مشاهدة الجزء الثاني.',
              en: 'Complete the 15 Kirchhoff loop problems attached in the workbook.',
            },
          },
        ],
      },
      {
        id: 'mod-1-2',
        order: 2,
        title: {
          ar: 'الوحدة الثانية: التأثير المغناطيسي للتيار وأجهزة القياس',
          en: 'Module 2: Magnetic Effects & Measuring Instruments',
        },
        lessons: [
          {
            id: 'les-1-2-1',
            moduleId: 'mod-1-2',
            order: 1,
            title: {
              ar: 'كثافة الفيض المغناطيسي للسلك المستقيم والملف الدائري',
              en: 'Magnetic Flux Density of Straight Wires & Circular Coils',
            },
            durationMinutes: 48,
            videoPreviewUrl: 'https://example.com/videos/les-1-2-1',
            summaryPdfName: 'Magnetic-Fields-Notes.pdf',
            isFreePreview: true,
            notes: {
              ar: 'تطبيق قاعدة اليد اليمنى لأمبير في جميع الاتجاهات الثلاثية.',
              en: 'Practice right-hand rule orientation across 3D plane configurations.',
            },
          },
          {
            id: 'les-1-2-2',
            moduleId: 'mod-1-2',
            order: 2,
            title: {
              ar: 'الجلفانومتر والأميتر والفولتميتر والأوميتر',
              en: 'Galvanometer, Ammeter, Voltmeter & Ohmmeter Design',
            },
            durationMinutes: 58,
            videoPreviewUrl: 'https://example.com/videos/les-1-2-2',
            summaryPdfName: 'Measuring-Devices.pdf',
            isFreePreview: false,
            notes: {
              ar: 'مقارنة شاملة بين الحساسية والدقة ومضاعف الجهد ومجزئ التيار.',
              en: 'Compare shunt vs multiplier resistor equations and sensitivity trade-offs.',
            },
          },
        ],
      },
    ],
    updatedAt: '2026-11-28T14:00:00Z',
  },
  {
    id: 'course-2',
    slug: 'grade-12-applied-math-dynamics',
    title: {
      ar: 'الديناميكا والاستاتيكا — الرياضيات التطبيقية للثالث الثانوي',
      en: 'Statics & Dynamics — Grade 12 Applied Mathematics',
    },
    subtitle: {
      ar: 'قوانين نيوتن، الاحتكاك، العزوم، الدفع والتصادم برسوم بيانية واضحة',
      en: 'Newtonian mechanics, friction, moments, impulse, and momentum with visual graphs',
    },
    description: {
      ar: 'دورة متكاملة تجمع بين الاستاتيكا والديناميكا باستخدام التفاضل والتكامل المتجهي مع مراجعات أسبوعية على مسائل الامتحانات.',
      en: 'Comprehensive Applied Math track unifying Statics and Dynamics with calculus-based kinematics and weekly exam drills.',
    },
    gradeCode: 'grade-12',
    gradeLabel: { ar: 'الثالث الثانوي', en: 'Grade 12' },
    subjectTrack: 'applied-math',
    subjectLabel: { ar: 'الرياضيات التطبيقية', en: 'Applied Math' },
    priceEgp: 320,
    originalPriceEgp: 420,
    thumbnailGradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    badgeText: { ar: 'محدث 2027', en: '2027 Edition' },
    rating: 4.8,
    enrolledCount: 890,
    totalDurationHours: 20,
    lessonsCount: 10,
    isPublished: true,
    learningOutcomes: [
      {
        ar: 'تحليل القوى على المستويات المائلة وحساب معامل الاحتكاك السكوني',
        en: 'Analyze inclined-plane equilibrium and static friction thresholds',
      },
      {
        ar: 'ربط منحنيات السرعة والعجلة بالتكامل المحدد في مسائل الحركة',
        en: 'Connect velocity-time and acceleration graphs using definite integration',
      },
    ],
    modules: [
      {
        id: 'mod-2-1',
        order: 1,
        title: {
          ar: 'الوحدة الأولى: الاحتكاك والعزوم',
          en: 'Module 1: Friction & Moments',
        },
        lessons: [
          {
            id: 'les-2-1-1',
            moduleId: 'mod-2-1',
            order: 1,
            title: {
              ar: 'اتزان جسم على مستوى أفقي ومائل خشن',
              en: 'Equilibrium on Rough Horizontal & Inclined Planes',
            },
            durationMinutes: 46,
            videoPreviewUrl: 'https://example.com/videos/les-2-1-1',
            summaryPdfName: 'Friction-Basics.pdf',
            isFreePreview: true,
            notes: {
              ar: 'احفظ شروط الاتزان الحرج وزاوية الاحتكاك قبل الانتقال للدرس الثاني.',
              en: 'Master limiting friction angle relations before Lesson 2.',
            },
          },
          {
            id: 'les-2-1-2',
            moduleId: 'mod-2-1',
            order: 2,
            title: {
              ar: 'عزم قوة بالنسبة لنقطة في النظام الثنائي والثلاثي',
              en: '2D & 3D Torque and Force Couple Systems',
            },
            durationMinutes: 52,
            videoPreviewUrl: 'https://example.com/videos/les-2-1-2',
            summaryPdfName: 'Moments-3D.pdf',
            isFreePreview: false,
            notes: {
              ar: 'استخدم المحددات لحساب حاصل الضرب الاتجاهي بدون أخطاء إشارات.',
              en: 'Use determinant expansion carefully to avoid cross-product sign errors.',
            },
          },
        ],
      },
    ],
    updatedAt: '2026-11-25T09:30:00Z',
  },
  {
    id: 'course-3',
    slug: 'grade-11-waves-fluids-physics',
    title: {
      ar: 'خواص الموائع والموجات والضوء — الصف الثاني الثانوي',
      en: 'Waves, Optics & Fluid Mechanics — Grade 11 Physics',
    },
    subtitle: {
      ar: 'تأسيس قوي في الحركة الاهتزازية، انعكاس وانكسار الضوء، والضغط والكثافة',
      en: 'Strong foundation in harmonic motion, wave optics, and fluid statics & dynamics',
    },
    description: {
      ar: 'كورس تأسيسي مصمم لطلبة الصف الثاني الثانوي يربط التجارب العملية بالرسوم البيانية لتجهيزك مبكراً للثانوية العامة.',
      en: 'Built for Grade 11 students to connect real-world wave and fluid phenomena with rigorous analytical problem solving.',
    },
    gradeCode: 'grade-11',
    gradeLabel: { ar: 'الثاني الثانوي', en: 'Grade 11' },
    subjectTrack: 'physics',
    subjectLabel: { ar: 'الفيزياء', en: 'Physics' },
    priceEgp: 260,
    originalPriceEgp: 340,
    thumbnailGradient: 'from-violet-600 via-purple-600 to-fuchsia-500',
    rating: 4.9,
    enrolledCount: 675,
    totalDurationHours: 16,
    lessonsCount: 8,
    isPublished: true,
    learningOutcomes: [
      {
        ar: 'تحليل الحركة الموجية وحساب الطول الموجي والتردد والسرعة',
        en: 'Analyze wave propagation, wavelength, frequency, and phase difference',
      },
      {
        ar: 'تطبيق قاعدة باسكال ومعادلة الاستمرارية والانحراف في المنشور الثلاثي',
        en: 'Apply Pascal’s principle, continuity equation, and prism refraction laws',
      },
    ],
    modules: [
      {
        id: 'mod-3-1',
        order: 1,
        title: {
          ar: 'الوحدة الأولى: الحركة الاهتزازية والموجية',
          en: 'Module 1: Oscillatory & Wave Motion',
        },
        lessons: [
          {
            id: 'les-3-1-1',
            moduleId: 'mod-3-1',
            order: 1,
            title: {
              ar: 'البندول البسيط وتحولات الطاقة الميكانيكية',
              en: 'Simple Pendulum & Mechanical Energy Transformations',
            },
            durationMinutes: 38,
            videoPreviewUrl: 'https://example.com/videos/les-3-1-1',
            summaryPdfName: 'Oscillations-Ch1.pdf',
            isFreePreview: true,
            notes: {
              ar: 'لاحظ العلاقة بين موضع السكون وأقصى إزاحة في رسم الطاقة.',
              en: 'Observe kinetic vs potential energy extrema across a full oscillation.',
            },
          },
        ],
      },
    ],
    updatedAt: '2026-11-20T12:00:00Z',
  },
  {
    id: 'course-4',
    slug: 'grade-10-motion-forces-physics',
    title: {
      ar: 'مبادئ الفيزياء والكميات القياسية والمتجهة — الصف الأول الثانوي',
      en: 'Foundations of Motion, Vectors & Forces — Grade 10',
    },
    subtitle: {
      ar: 'بداية ذكية للنظام الثانوي: القياس الفيزيائي، صيغة الأبعاد، ومعادلات الحركة',
      en: 'Smart high-school start: dimensional analysis, vectors, and kinematics equations',
    },
    description: {
      ar: 'يزيل هذا الكورس رهبة الفيزياء في الصف الأول الثانوي عبر أمثلة بصرية ومختبرات محاكاة وتمارين تدرج من السهل للمتقدم.',
      en: 'Demystifies Grade 10 physics with visual analogies, vector geometry drills, and step-by-step kinematics coaching.',
    },
    gradeCode: 'grade-10',
    gradeLabel: { ar: 'الأول الثانوي', en: 'Grade 10' },
    subjectTrack: 'physics',
    subjectLabel: { ar: 'الفيزياء', en: 'Physics' },
    priceEgp: 220,
    thumbnailGradient: 'from-amber-500 via-orange-500 to-rose-500',
    badgeText: { ar: 'تأسيسي', en: 'Foundation' },
    rating: 4.8,
    enrolledCount: 530,
    totalDurationHours: 14,
    lessonsCount: 7,
    isPublished: true,
    learningOutcomes: [
      {
        ar: 'استنتاج صيغ الأبعاد والتحقق من صحة القوانين الفيزيائية',
        en: 'Derive dimensional formulas and verify physical equation consistency',
      },
      {
        ar: 'حل مسائل المقذوفات بزاوية والسقوط الحر بثقة تامة',
        en: 'Solve projectile motion and free-fall problems confidently',
      },
    ],
    modules: [
      {
        id: 'mod-4-1',
        order: 1,
        title: {
          ar: 'الوحدة الأولى: القياس الفيزيائي والمتجهات',
          en: 'Module 1: Physical Measurement & Vectors',
        },
        lessons: [
          {
            id: 'les-4-1-1',
            moduleId: 'mod-4-1',
            order: 1,
            title: {
              ar: 'أخطاء القياس المباشر وغير المباشر وصيغة الأبعاد',
              en: 'Measurement Errors & Dimensional Analysis',
            },
            durationMinutes: 40,
            videoPreviewUrl: 'https://example.com/videos/les-4-1-1',
            summaryPdfName: 'Measurement-G10.pdf',
            isFreePreview: true,
            notes: {
              ar: 'في الجمع والطرح نجمع الأخطاء المطلقة دائماً، بينما في الضرب والقسمة نجمع الأخطاء النسبية.',
              en: 'Always add absolute errors for +/- and relative errors for multiplication/division.',
            },
          },
        ],
      },
    ],
    updatedAt: '2026-11-18T16:15:00Z',
  },
  {
    id: 'course-5',
    slug: 'grade-12-modern-physics-revision',
    title: {
      ar: 'الفيزياء الحديثة ومعسكر المراجعة النهائية — الثالث الثانوي',
      en: 'Modern Physics & Final Exam Bootcamp — Grade 12',
    },
    subtitle: {
      ar: 'ازدواجية الموجة والجسيم، الأطياف الذرية، الليزر، والإلكترونيات الحديثة + 10 نماذج شاملة',
      en: 'Quantum dualism, atomic spectra, lasers, semiconductors + 10 full mock exams',
    },
    description: {
      ar: 'معسكر مكثف يجمع الفيزياء الحديثة كاملة مع حل 10 امتحانات تجريبية مطابقة لمواصفات الورقة الامتحانية.',
      en: 'Intensive bootcamp covering all Modern Physics chapters alongside 10 full-length timed mock exams.',
    },
    gradeCode: 'grade-12',
    gradeLabel: { ar: 'الثالث الثانوي', en: 'Grade 12' },
    subjectTrack: 'revision',
    subjectLabel: { ar: 'مراجعة نهائية', en: 'Final Revision' },
    priceEgp: 290,
    originalPriceEgp: 390,
    thumbnailGradient: 'from-sky-600 via-indigo-600 to-purple-700',
    badgeText: { ar: 'معسكر مراجعة', en: 'Bootcamp' },
    rating: 5.0,
    enrolledCount: 980,
    totalDurationHours: 18,
    lessonsCount: 9,
    isPublished: true,
    learningOutcomes: [
      {
        ar: 'فهم الظاهرة الكهروضوئية وظاهرة كومتون ومنحنى بلانك',
        en: 'Master photoelectric effect, Compton scattering, and Planck blackbody curves',
      },
      {
        ar: 'إتقان البوابات المنطقية والترانزستور والدايود في الدوائر الرقمية',
        en: 'Solve logic gates, diodes, and transistor switching circuit questions',
      },
    ],
    modules: [
      {
        id: 'mod-5-1',
        order: 1,
        title: {
          ar: 'الفصل الخامس: ازدواجية الموجة والجسيم',
          en: 'Chapter 5: Wave-Particle Duality',
        },
        lessons: [
          {
            id: 'les-5-1-1',
            moduleId: 'mod-5-1',
            order: 1,
            title: {
              ar: 'إشعاع الجسم الأسود وتفسير أينشتاين للتأثير الكهروضوئي',
              en: 'Blackbody Radiation & Einstein Photoelectric Equation',
            },
            durationMinutes: 50,
            videoPreviewUrl: 'https://example.com/videos/les-5-1-1',
            summaryPdfName: 'Modern-Physics-Ch5.pdf',
            isFreePreview: true,
            notes: {
              ar: 'ركز على العلاقة بين التردد الحرج ودالة الشغل والميل الثابت لبلانك.',
              en: 'Focus on the threshold frequency intercept and constant Planck slope on K.E-frequency plots.',
            },
          },
        ],
      },
    ],
    updatedAt: '2026-12-01T11:00:00Z',
  },
  {
    id: 'course-6',
    slug: 'grade-11-mechanics-statics',
    title: {
      ar: 'ميكانيكا الصف الثاني الثانوي — الاستاتيكا والهندسة الفراغية',
      en: 'Grade 11 Mechanics — Statics & Solid Geometry',
    },
    subtitle: {
      ar: 'محصلة قوتين، اتزان القوى المتلاقية في نقطة، والمخروط والهرم بأبسط شرح',
      en: 'Resultant forces, concurrent equilibrium, pyramids & cones explained clearly',
    },
    description: {
      ar: 'كورس متخصص لطلاب الشعبة العلمية لتأسيس مهارات التحليل الهندسي والميكانيكي المطلوبة للعام القادم.',
      en: 'Designed for science-track Grade 11 students to build geometric and force-resolution fluency.',
    },
    gradeCode: 'grade-11',
    gradeLabel: { ar: 'الثاني الثانوي', en: 'Grade 11' },
    subjectTrack: 'mechanics',
    subjectLabel: { ar: 'الميكانيكا', en: 'Mechanics' },
    priceEgp: 240,
    thumbnailGradient: 'from-rose-600 via-pink-600 to-purple-600',
    rating: 4.7,
    enrolledCount: 410,
    totalDurationHours: 12,
    lessonsCount: 6,
    isPublished: true,
    learningOutcomes: [
      {
        ar: 'تطبيق قاعدة لامي ومثلث القوى لحل مسائل الاتزان السريعة',
        en: 'Apply Lami’s theorem and force triangles for rapid equilibrium solutions',
      },
    ],
    modules: [
      {
        id: 'mod-6-1',
        order: 1,
        title: {
          ar: 'الوحدة الأولى: محصلة القوى المتلاقية',
          en: 'Module 1: Concurrent Forces Resultant',
        },
        lessons: [
          {
            id: 'les-6-1-1',
            moduleId: 'mod-6-1',
            order: 1,
            title: {
              ar: 'محصلة قوتين والحالات الخاصة للزاوية بينهما',
              en: 'Resultant of Two Forces & Special Angle Cases',
            },
            durationMinutes: 44,
            videoPreviewUrl: 'https://example.com/videos/les-6-1-1',
            summaryPdfName: 'Concurrent-Forces.pdf',
            isFreePreview: true,
            notes: {
              ar: 'تذكر أن المحصلة تكون قيمة عظمى عندما تكون الزاوية صفراً وقيمة صغرى عند 180 درجة.',
              en: 'Remember maximum resultant occurs at 0° and minimum at 180°.',
            },
          },
        ],
      },
    ],
    updatedAt: '2026-11-15T10:00:00Z',
  },
];

export const MOCK_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan-monthly',
    cycle: 'monthly',
    name: {
      ar: 'الباقة الشهرية المرنة',
      en: 'Flexible Monthly Pass',
    },
    description: {
      ar: 'مثالية لتجربة المنصة ومتابعة الدروس والاختبارات شهراً بشهر.',
      en: 'Ideal for trying the platform and following weekly lessons month-by-month.',
    },
    priceEgp: 290,
    durationDays: 30,
    isPopular: false,
    features: [
      { ar: 'الوصول لجميع دروس صفك الدراسي الحالية', en: 'Access all current lessons for your grade' },
      { ar: 'ملخصات PDF وبنوك أسئلة أسبوعية', en: 'Downloadable PDF notes & weekly problem sets' },
      { ar: 'تصحيح فوري لجميع الاختبارات الإلكترونية', en: 'Instant quiz grading & answer explanations' },
      { ar: 'لوحة إحصائيات شخصية لمتابعة التقدم', en: 'Personal student progress dashboard' },
    ],
  },
  {
    id: 'plan-term',
    cycle: 'term',
    name: {
      ar: 'باقة الترم الكامل (4 شهور)',
      en: 'Full Semester Pass (4 Months)',
    },
    description: {
      ar: 'الاختيار المفضل للطلاب: توفير 25% مع حصص المراجعة المباشرة كاملة.',
      en: 'Most popular choice: save 25% plus full access to live revision sessions.',
    },
    priceEgp: 890,
    originalPriceEgp: 1160,
    durationDays: 120,
    isPopular: true,
    features: [
      { ar: 'كل مميزات الباقة الشهرية لمدة 4 أشهر كاملة', en: 'All Monthly Pass features for 4 full months' },
      { ar: 'حضور حصص البث المباشر وحل المسائل الأسبوعية', en: 'Weekly live interactive problem-solving sessions' },
      { ar: 'تقارير أداء دورية ترسل للطالب وولي الأمر', en: 'Periodic progress reports for student & parent' },
      { ar: 'شهادة إتمام معتمدة عند اجتياز التقييمات', en: 'Verified completion certificate per course' },
    ],
  },
  {
    id: 'plan-annual',
    cycle: 'annual',
    name: {
      ar: 'باقة العام الدراسي الشاملة',
      en: 'All-Access Annual Pass',
    },
    description: {
      ar: 'اشتراك واحد يفتح لك المنهج كاملاً + معسكرات المراجعة النهائية طوال السنة.',
      en: 'One pass unlocking every curriculum module plus final exam bootcamps all year.',
    },
    priceEgp: 1750,
    originalPriceEgp: 2600,
    durationDays: 300,
    isPopular: false,
    features: [
      { ar: 'فتح جميع الكورسات ومعسكرات المراجعة النهائية', en: 'Unlocks all courses & final revision bootcamps' },
      { ar: 'أولوية الرد على الأسئلة من أ. أحمد المنصور', en: 'Priority Q&A support directly from Mr. Al-Mansour' },
      { ar: '10 امتحانات محاكاة شاملة بأسلوب الوزارة', en: '10 full-length ministry-style mock exams' },
      { ar: 'خصم خاص على الملازم المطبوعة', en: 'Special discount on printed hardcover workbooks' },
    ],
  },
];

export const MOCK_INITIAL_SUBSCRIPTION: StudentSubscription = {
  id: 'sub-101',
  studentId: 'student-1',
  planId: 'plan-term',
  planName: {
    ar: 'باقة الترم الكامل (4 شهور)',
    en: 'Full Semester Pass (4 Months)',
  },
  cycle: 'term',
  pricePaidEgp: 890,
  status: 'active',
  startDate: '2026-09-15T00:00:00Z',
  endDate: '2027-01-15T00:00:00Z',
  autoRenew: true,
};

export const MOCK_INITIAL_ENROLLMENTS: CourseEnrollment[] = [
  {
    id: 'enr-1',
    studentId: 'student-1',
    courseId: 'course-1',
    status: 'active',
    enrolledAt: '2026-09-16T10:00:00Z',
    completedLessonIds: ['les-1-1-1', 'les-1-1-2', 'les-1-2-1'],
    lastLessonId: 'les-1-1-3',
    progressPercent: 60,
  },
  {
    id: 'enr-2',
    studentId: 'student-1',
    courseId: 'course-2',
    status: 'active',
    enrolledAt: '2026-10-01T14:20:00Z',
    completedLessonIds: ['les-2-1-1'],
    lastLessonId: 'les-2-1-2',
    progressPercent: 50,
  },
  {
    id: 'enr-3',
    studentId: 'student-1',
    courseId: 'course-5',
    status: 'active',
    enrolledAt: '2026-11-10T09:15:00Z',
    completedLessonIds: ['les-5-1-1'],
    lastLessonId: 'les-5-1-1',
    progressPercent: 100,
  },
];

export const MOCK_QUIZZES: Quiz[] = [
  {
    id: 'quiz-1',
    courseId: 'course-1',
    lessonId: 'les-1-1-1',
    assessmentType: 'quiz',
    courseTitle: {
      ar: 'الفيزياء الكهربية والمغناطيسية — الثالث الثانوي',
      en: 'Electricity & Electromagnetism — Grade 12',
    },
    gradeCode: 'grade-12',
    title: {
      ar: 'اختبار الفصل الأول: قانون أوم وقوانين كيرشوف',
      en: 'Chapter 1 Quiz: Ohm’s Law & Kirchhoff’s Rules',
    },
    description: {
      ar: 'تقييم تفاعلي على توصيل المقاومات وحساب شدة التيار وفرق الجهد في الدوائر المغلقة.',
      en: 'Interactive assessment covering resistor networks, terminal voltage, and Kirchhoff loop equations.',
    },
    durationMinutes: 15,
    passScorePercent: 60,
    questions: [
      {
        id: 'q1-1',
        prompt: {
          ar: 'إذا زاد طول سلك موصل إلى الضعف وقلت مساحة مقطعه إلى النصف مع ثبوت درجة الحرارة، فإن مقاومته الكهربية:',
          en: 'If the length of a conducting wire is doubled and its cross-sectional area is halved at constant temperature, its electrical resistance:',
        },
        options: [
          { ar: 'تزداد إلى أربعة أمثالها', en: 'Increases 4 times' },
          { ar: 'تزداد إلى الضعف', en: 'Doubles' },
          { ar: 'تقل إلى النصف', en: 'Halves' },
          { ar: 'تظل ثابتة', en: 'Remains constant' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'من العلاقة R = ρL/A، مضاعفة الطول (×2) وتقليل المساحة للنصف (/0.5) يؤدي إلى زيادة المقاومة 4 مرات.',
          en: 'From R = ρL/A, doubling L (×2) and halving A (÷0.5) multiplies resistance by 4.',
        },
      },
      {
        id: 'q1-2',
        prompt: {
          ar: 'ينص قانون كيرشوف الأول (قانون حفظ الشحنة) عند أي عقدة في دائرة كهربية على أن:',
          en: 'Kirchhoff’s First Law (conservation of charge) at any circuit junction states that:',
        },
        options: [
          { ar: 'مجموع القوى الدافعة يساوي مجموع فروق الجهد', en: 'Sum of EMFs equals sum of voltage drops' },
          { ar: 'المجموع الجبري للتيارات عند العقدة يساوي صفراً', en: 'Algebraic sum of currents at a junction equals zero' },
          { ar: 'المقاومة المكافئة أصغر من أصغر مقاومة', en: 'Equivalent resistance is smaller than the smallest branch' },
          { ar: 'شدة التيار تتناسب عكسياً مع فرق الجهد', en: 'Current is inversely proportional to voltage' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'مجموع التيارات الداخلة إلى أي نقطة تفرع يساوي مجموع التيارات الخارجة منها (ΣI = 0).',
          en: 'Total current entering any junction equals total current leaving it (ΣI = 0).',
        },
      },
      {
        id: 'q1-3',
        prompt: {
          ar: 'ثلاث مقاومات متساوية قيمة كل منها 12 Ω وصلت على التوازي، فإن المقاومة المكافئة لها تساوي:',
          en: 'Three identical 12 Ω resistors are connected in parallel. Their equivalent resistance is:',
        },
        options: [
          { ar: '36 Ω', en: '36 Ω' },
          { ar: '6 Ω', en: '6 Ω' },
          { ar: '4 Ω', en: '4 Ω' },
          { ar: '3 Ω', en: '3 Ω' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'عند تساوي المقاومات على التوازي: R_eq = R / N = 12 / 3 = 4 Ω.',
          en: 'For identical parallel resistors: R_eq = R / N = 12 / 3 = 4 Ω.',
        },
      },
      {
        id: 'q1-4',
        prompt: {
          ar: 'بطارية قوتها الدافعة الكهربية 12V ومقاومتها الداخلية 1Ω وصلت بمقاومة خارجية 5Ω، فتكون شدة التيار المار في الدائرة:',
          en: 'A 12V battery with 1Ω internal resistance is connected to a 5Ω external resistor. The circuit current is:',
        },
        options: [
          { ar: '2 A', en: '2 A' },
          { ar: '2.4 A', en: '2.4 A' },
          { ar: '12 A', en: '12 A' },
          { ar: '1.5 A', en: '1.5 A' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'I = V_B / (R + r) = 12 / (5 + 1) = 2 أمبير.',
          en: 'Using I = EMF / (R + r) = 12 / (5 + 1) = 2 A.',
        },
      },
    ],
  },
  {
    id: 'quiz-2',
    courseId: 'course-2',
    lessonId: 'les-2-1-1',
    assessmentType: 'quiz',
    courseTitle: {
      ar: 'الديناميكا والاستاتيكا — الثالث الثانوي',
      en: 'Statics & Dynamics — Grade 12 Applied Math',
    },
    gradeCode: 'grade-12',
    title: {
      ar: 'تقييم الاحتكاك والاتزان على المستوى المائل',
      en: 'Friction & Inclined Equilibrium Assessment',
    },
    description: {
      ar: 'اختبار مركز على معامل الاحتكاك السكوني وزاوية الاحتكاك ورد الفعل المحصل.',
      en: 'Focused quiz on coefficient of static friction, angle of friction, and resultant reaction.',
    },
    durationMinutes: 12,
    passScorePercent: 60,
    questions: [
      {
        id: 'q2-1',
        prompt: {
          ar: 'إذا كان معامل الاحتكاك السكوني بين جسم ومستوى أفقي يساوي 1/√3، فإن قياس زاوية الاحتكاك يساوي:',
          en: 'If the coefficient of static friction between a block and a horizontal plane is 1/√3, the angle of friction is:',
        },
        options: [
          { ar: '30°', en: '30°' },
          { ar: '45°', en: '45°' },
          { ar: '60°', en: '60°' },
          { ar: '15°', en: '15°' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'حيث أن μ_s = tan(λ) = 1/√3، إذن λ = 30°.',
          en: 'Since μ_s = tan(λ) = 1/√3, therefore λ = 30°.',
        },
      },
      {
        id: 'q2-2',
        prompt: {
          ar: 'إذا وضع جسم على مستوى مائل خشن وكان على وشك الانزلاق تحت تأثير وزنه فقط، فإن زاوية ميل المستوى تساوي:',
          en: 'A block placed on a rough inclined plane is about to slide solely under its weight. The inclination angle equals:',
        },
        options: [
          { ar: 'نصف زاوية الاحتكاك', en: 'Half the angle of friction' },
          { ar: 'زاوية الاحتكاك', en: 'The angle of friction' },
          { ar: 'ضعف زاوية الاحتكاك', en: 'Twice the angle of friction' },
          { ar: '90 درجة دائماً', en: 'Always 90°' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'عندما يكون الجسم على وشك الانزلاق تحت تأثير وزنه فقط تتساوى زاوية ميل المستوى θ مع زاوية الاحتكاك λ.',
          en: 'At the point of impending sliding under gravity alone, plane angle θ equals friction angle λ.',
        },
      },
      {
        id: 'q2-3',
        prompt: {
          ar: 'يتناسب رد الفعل المحصل R′ مع رد الفعل العمودي R في حالة الاحتكاك النهائي بالعلاقة:',
          en: 'At limiting equilibrium, the resultant reaction R′ relates to normal reaction R by:',
        },
        options: [
          { ar: 'R′ = R √(1 + μ_s²)', en: 'R′ = R √(1 + μ_s²)' },
          { ar: 'R′ = R (1 + μ_s)', en: 'R′ = R (1 + μ_s)' },
          { ar: 'R′ = μ_s R', en: 'R′ = μ_s R' },
          { ar: 'R′ = R / μ_s', en: 'R′ = R / μ_s' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'لأن رد الفعل المحصل هو محصلة قوتين متعامدتين: R و μ_s R.',
          en: 'Resultant reaction combines perpendicular components R and μ_s R via Pythagoras.',
        },
      },
    ],
  },
  {
    id: 'quiz-3',
    courseId: 'course-5',
    lessonId: 'les-5-1-1',
    assessmentType: 'quiz',
    courseTitle: {
      ar: 'الفيزياء الحديثة ومعسكر المراجعة النهائية',
      en: 'Modern Physics & Final Exam Bootcamp',
    },
    gradeCode: 'grade-12',
    title: {
      ar: 'اختبار سريع: التأثير الكهروضوئي والفوتونات',
      en: 'Quick Check: Photoelectric Effect & Photons',
    },
    description: {
      ar: 'أسئلة نظام حديث على دالة الشغل وطاقة الحركة العظمى للإلكترونات المنبعثة.',
      en: 'Modern exam questions on work function, cutoff frequency, and maximum kinetic energy.',
    },
    durationMinutes: 10,
    passScorePercent: 60,
    questions: [
      {
        id: 'q3-1',
        prompt: {
          ar: 'تتوقف طاقة الحركة العظمى للإلكترونات المنبعثة في الظاهرة الكهروضوئية على:',
          en: 'The maximum kinetic energy of emitted photoelectrons depends primarily on:',
        },
        options: [
          { ar: 'شدة الضوء الساقط فقط', en: 'Incident light intensity only' },
          { ar: 'تردد الضوء الساقط ونوع مادة السطح', en: 'Incident light frequency and surface material' },
          { ar: 'زمن تعرض المعدن للضوء', en: 'Exposure duration' },
          { ar: 'مساحة سطح الكاثود', en: 'Cathode surface area' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'طبقاً لمعادلة أينشتاين K.E_max = hν - E_w، تعتمد على تردد الفوتون الساقط ودالة شغل المعدن.',
          en: 'By Einstein’s equation K.E_max = hν - φ, it depends on frequency ν and metal work function φ.',
        },
      },
      {
        id: 'q3-2',
        prompt: {
          ar: 'إذا سقط ضوء تردده أكبر من التردد الحرج وزادت شدته إلى الضعف مع ثبوت التردد، فإن تيار الإلكترونات الكهروضوئية:',
          en: 'If light above the threshold frequency has its intensity doubled at constant frequency, the photocurrent:',
        },
        options: [
          { ar: 'يزداد إلى الضعف', en: 'Doubles' },
          { ar: 'يقل إلى النصف', en: 'Halves' },
          { ar: 'يظل ثابتاً', en: 'Remains unchanged' },
          { ar: 'ينعدم', en: 'Drops to zero' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'زيادة الشدة تعني زيادة عدد الفوتونات الساقطة وبالتالي زيادة عدد الإلكترونات المتحررة في الثانية.',
          en: 'Higher intensity means more incident photons per second, liberating proportionally more electrons.',
        },
      },
    ],
  },
  {
    id: 'exam-1',
    courseId: 'course-1',
    lessonId: 'les-1-1-3',
    assessmentType: 'exam',
    courseTitle: {
      ar: 'الفيزياء الكهربية والمغناطيسية — الثالث الثانوي',
      en: 'Electricity & Electromagnetism — Grade 12',
    },
    gradeCode: 'grade-12',
    title: {
      ar: 'امتحان شامل على الدوائر المغلقة وقانوني كيرشوف',
      en: 'Comprehensive Exam: Closed Circuits & Kirchhoff’s Laws',
    },
    description: {
      ar: 'امتحان تقييمي شامل لقياس إتقان الدرس الثالث قبل الانتقال للوحدة الثانية.',
      en: 'Comprehensive lesson exam validating mastery of Lesson 3 prior to Module 2.',
    },
    durationMinutes: 25,
    passScorePercent: 70,
    questions: [
      {
        id: 'ex1-1',
        prompt: {
          ar: 'عند زيادة المقاومة المتغيرة في دائرة بطارية لها مقاومة داخلية r، فإن قراءة الفولتميتر المتصل بين قطبي البطارية:',
          en: 'When external resistance increases in a battery circuit with internal resistance r, the terminal voltmeter reading:',
        },
        options: [
          { ar: 'تزداد', en: 'Increases' },
          { ar: 'تقل', en: 'Decreases' },
          { ar: 'لا تتغير', en: 'Remains constant' },
          { ar: 'تصبح صفراً', en: 'Becomes zero' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'بزيادة R تقل شدة التيار I، وبالتالي يقل المقدار Ir فتزداد قراءة الفولتميتر V = V_B - Ir.',
          en: 'Increasing R decreases current I, lowering internal drop Ir so terminal voltage V = V_B - Ir increases.',
        },
      },
      {
        id: 'ex1-2',
        prompt: {
          ar: 'يعتمد قانون كيرشوف الثاني (ΣV_B = ΣIR) في أي مسار مغلق على مبدأ:',
          en: 'Kirchhoff’s Second Law (ΣEMF = ΣIR) around any closed loop expresses conservation of:',
        },
        options: [
          { ar: 'الشحنة الكهربية', en: 'Electric Charge' },
          { ar: 'الطاقة', en: 'Energy' },
          { ar: 'كمية التحرك', en: 'Momentum' },
          { ar: 'الكتلة', en: 'Mass' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'قانون كيرشوف الثاني هو صورة من قانون بقاء الطاقة في الدوائر الكهربية.',
          en: 'Kirchhoff’s loop rule is a direct statement of energy conservation.',
        },
      },
    ],
  },
];

export const MOCK_INITIAL_QUIZ_ATTEMPTS: QuizAttempt[] = [
  {
    id: 'att-1',
    quizId: 'quiz-3',
    quizTitle: {
      ar: 'اختبار سريع: التأثير الكهروضوئي والفوتونات',
      en: 'Quick Check: Photoelectric Effect & Photons',
    },
    studentId: 'student-1',
    scorePercent: 100,
    correctCount: 2,
    totalQuestions: 2,
    passed: true,
    submittedAt: '2026-11-29T18:40:00Z',
    answers: { 'q3-1': 1, 'q3-2': 0 },
  },
  {
    id: 'att-2',
    quizId: 'quiz-2',
    quizTitle: {
      ar: 'تقييم الاحتكاك والاتزان على المستوى المائل',
      en: 'Friction & Inclined Equilibrium Assessment',
    },
    studentId: 'student-1',
    scorePercent: 67,
    correctCount: 2,
    totalQuestions: 3,
    passed: true,
    submittedAt: '2026-11-24T20:15:00Z',
    answers: { 'q2-1': 0, 'q2-2': 1, 'q2-3': 1 },
  },
];

const SAMPLE_RECEIPT_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="260" viewBox="0 0 420 260">
      <rect width="420" height="260" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="0" y="0" width="420" height="54" rx="18" fill="#059669"/>
      <text x="210" y="34" font-family="Arial,sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">VODAFONE CASH TRANSFER RECEIPT</text>
      <text x="30" y="95" font-family="Arial,sans-serif" font-size="14" fill="#334155">Amount: 890.00 EGP</text>
      <text x="30" y="125" font-family="Arial,sans-serif" font-size="14" fill="#334155">Sender: 0109-777-3210</text>
      <text x="30" y="155" font-family="Arial,sans-serif" font-size="14" fill="#334155">To Academy Wallet: 0100-555-0199</text>
      <text x="30" y="185" font-family="Arial,sans-serif" font-size="14" fill="#334155">Ref ID: VF-2026-99214</text>
      <rect x="30" y="205" width="160" height="32" rx="8" fill="#d1fae5"/>
      <text x="110" y="226" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#065f46" text-anchor="middle">SUCCESSFUL TRANSFER</text>
    </svg>`,
  );

export const MOCK_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: 'trx-pending-1',
    studentId: 'student-6',
    studentName: 'نور الهدى إبراهيم',
    studentEmail: 'nour.ibrahim@student.edu',
    planId: 'plan-term',
    planName: { ar: 'باقة الترم الكامل (4 شهور)', en: 'Full Semester Pass (4 Months)' },
    amountEgp: 890,
    paymentMethod: 'Vodafone Cash',
    senderPhone: '01097773210',
    transferReference: 'VF-2026-99214',
    receiptImageUrl: SAMPLE_RECEIPT_SVG,
    receiptFileName: 'vodafone-receipt-nour.png',
    status: 'pending_review',
    createdAt: '2026-12-03T12:15:00Z',
    invoiceCode: 'INV-2026-9210',
  },
  {
    id: 'trx-1',
    studentId: 'student-1',
    studentName: 'عمر طارق محمود',
    studentEmail: 'omar.tarek@student.edu',
    planId: 'plan-term',
    planName: { ar: 'باقة الترم الكامل (4 شهور)', en: 'Full Semester Pass (4 Months)' },
    amountEgp: 890,
    paymentMethod: 'Vodafone Cash',
    senderPhone: '01012345678',
    transferReference: 'VF-2026-88410',
    receiptImageUrl: SAMPLE_RECEIPT_SVG,
    receiptFileName: 'omar-receipt.png',
    status: 'approved',
    createdAt: '2026-09-15T11:30:00Z',
    reviewedAt: '2026-09-15T12:00:00Z',
    invoiceCode: 'INV-2026-8841',
  },
  {
    id: 'trx-2',
    studentId: 'student-2',
    studentName: 'سلمى حسام الدين',
    studentEmail: 'salma.hossam@student.edu',
    planId: 'plan-annual',
    planName: { ar: 'باقة العام الدراسي الشاملة', en: 'All-Access Annual Pass' },
    amountEgp: 1750,
    paymentMethod: 'InstaPay',
    senderPhone: '01028881234',
    transferReference: 'IP-2026-91020',
    receiptImageUrl: SAMPLE_RECEIPT_SVG,
    receiptFileName: 'instapay-salma.jpg',
    status: 'approved',
    createdAt: '2026-11-30T15:20:00Z',
    reviewedAt: '2026-11-30T16:00:00Z',
    invoiceCode: 'INV-2026-9102',
  },
  {
    id: 'trx-3',
    studentId: 'student-3',
    studentName: 'يوسف كريم عادل',
    studentEmail: 'youssef.karim@student.edu',
    planId: 'plan-monthly',
    planName: { ar: 'الباقة الشهرية المرنة', en: 'Flexible Monthly Pass' },
    amountEgp: 290,
    paymentMethod: 'Fawry',
    senderPhone: '01114567890',
    transferReference: 'FW-2026-9145',
    receiptImageUrl: SAMPLE_RECEIPT_SVG,
    receiptFileName: 'fawry-youssef.png',
    status: 'approved',
    createdAt: '2026-12-01T09:45:00Z',
    reviewedAt: '2026-12-01T10:15:00Z',
    invoiceCode: 'INV-2026-9145',
  },
  {
    id: 'trx-4',
    studentId: 'student-4',
    studentName: 'مريم أشرف سعيد',
    studentEmail: 'mariam.ashraf@student.edu',
    planId: 'plan-term',
    planName: { ar: 'باقة الترم الكامل (4 شهور)', en: 'Full Semester Pass (4 Months)' },
    amountEgp: 890,
    paymentMethod: 'Visa / Mastercard',
    senderPhone: '01223334455',
    transferReference: 'VS-2026-9178',
    receiptImageUrl: SAMPLE_RECEIPT_SVG,
    receiptFileName: 'visa-mariam.png',
    status: 'approved',
    createdAt: '2026-12-02T14:10:00Z',
    reviewedAt: '2026-12-02T14:40:00Z',
    invoiceCode: 'INV-2026-9178',
  },
];

export const MOCK_ADMIN_STUDENTS: AdminStudentSummary[] = [
  {
    id: 'student-1',
    fullName: 'عمر طارق محمود',
    email: 'omar.tarek@student.edu',
    phone: '+20 101 234 5678',
    gradeLabel: { ar: 'الثالث الثانوي', en: 'Grade 12' },
    planName: { ar: 'باقة الترم الكامل', en: 'Full Semester' },
    enrolledCoursesCount: 3,
    avgProgressPercent: 70,
    avgQuizScore: 84,
    status: 'active',
    joinedAt: '2026-09-05',
  },
  {
    id: 'student-2',
    fullName: 'سلمى حسام الدين',
    email: 'salma.hossam@student.edu',
    phone: '+20 102 888 1234',
    gradeLabel: { ar: 'الثالث الثانوي', en: 'Grade 12' },
    planName: { ar: 'باقة العام الشاملة', en: 'Annual All-Access' },
    enrolledCoursesCount: 4,
    avgProgressPercent: 92,
    avgQuizScore: 96,
    status: 'active',
    joinedAt: '2026-08-29',
  },
  {
    id: 'student-3',
    fullName: 'يوسف كريم عادل',
    email: 'youssef.karim@student.edu',
    phone: '+20 111 456 7890',
    gradeLabel: { ar: 'الثاني الثانوي', en: 'Grade 11' },
    planName: { ar: 'الباقة الشهرية', en: 'Monthly Pass' },
    enrolledCoursesCount: 2,
    avgProgressPercent: 45,
    avgQuizScore: 76,
    status: 'active',
    joinedAt: '2026-10-12',
  },
  {
    id: 'student-4',
    fullName: 'مريم أشرف سعيد',
    email: 'mariam.ashraf@student.edu',
    phone: '+20 122 333 4455',
    gradeLabel: { ar: 'الأول الثانوي', en: 'Grade 10' },
    planName: { ar: 'باقة الترم الكامل', en: 'Full Semester' },
    enrolledCoursesCount: 1,
    avgProgressPercent: 85,
    avgQuizScore: 91,
    status: 'active',
    joinedAt: '2026-09-18',
  },
  {
    id: 'student-5',
    fullName: 'زياد محمد فتحي',
    email: 'ziad.fathy@student.edu',
    phone: '+20 155 667 8899',
    gradeLabel: { ar: 'الثالث الثانوي', en: 'Grade 12' },
    planName: { ar: 'الباقة الشهرية', en: 'Monthly Pass' },
    enrolledCoursesCount: 2,
    avgProgressPercent: 28,
    avgQuizScore: 58,
    status: 'inactive',
    joinedAt: '2026-10-25',
  },
  {
    id: 'student-6',
    fullName: 'نور الهدى إبراهيم',
    email: 'nour.ibrahim@student.edu',
    phone: '+20 109 777 3210',
    gradeLabel: { ar: 'الثاني الثانوي', en: 'Grade 11' },
    planName: { ar: 'باقة العام الشاملة', en: 'Annual All-Access' },
    enrolledCoursesCount: 3,
    avgProgressPercent: 78,
    avgQuizScore: 88,
    status: 'active',
    joinedAt: '2026-09-02',
  },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: {
      ar: 'بث مباشر: مراجعة وحل 50 مسألة على قوانين كيرشوف',
      en: 'Live Session: Solving 50 Kirchhoff Circuit Problems',
    },
    content: {
      ar: 'موعدنا يوم الجمعة الساعة 7 مساءً بتوقيت القاهرة لحل أصعب أفكار الفصل الأول مباشرة والإجابة عن أسئلتكم.',
      en: 'Join us this Friday at 7:00 PM Cairo time for an interactive live walkthrough of Chapter 1 hardest problems.',
    },
    priority: 'urgent',
    createdAt: '2026-12-02T16:00:00Z',
    authorName: { ar: 'أ. أحمد المنصور', en: 'Mr. Ahmed Al-Mansour' },
  },
  {
    id: 'ann-2',
    title: {
      ar: 'تم رفع ملزمة التلخيص الشاملة للفصل الثاني (المغناطيسية)',
      en: 'Chapter 2 Magnetism Master Summary PDF Uploaded',
    },
    content: {
      ar: 'يمكن لجميع المشتركين الآن تحميل ملف القوانين والخرائط الذهنية من صفحة كورس الفيزياء للثالث الثانوي.',
      en: 'All enrolled students can now download the new Magnetism mind maps and formula sheet directly from the course page.',
    },
    priority: 'important',
    createdAt: '2026-11-30T10:30:00Z',
    authorName: { ar: 'أ. أحمد المنصور', en: 'Mr. Ahmed Al-Mansour' },
  },
  {
    id: 'ann-3',
    title: {
      ar: 'فتح باب الاشتراك في معسكر المراجعة النهائية',
      en: 'Final Exam Bootcamp Enrollment Now Open',
    },
    content: {
      ar: 'سجل الآن في معسكر المراجعة النهائية واحصل على 10 امتحانات محاكاة بنظام البابل شيت.',
      en: 'Enroll in the Final Bootcamp to unlock 10 full mock exams with instant diagnostic feedback.',
    },
    priority: 'normal',
    createdAt: '2026-11-26T09:00:00Z',
    authorName: { ar: 'أ. أحمد المنصور', en: 'Mr. Ahmed Al-Mansour' },
  },
];

export const MOCK_MONTHLY_METRICS: MonthlyMetric[] = [
  { month: { ar: 'يوليو', en: 'Jul' }, revenueEgp: 48500, newStudents: 145 },
  { month: { ar: 'أغسطس', en: 'Aug' }, revenueEgp: 72400, newStudents: 230 },
  { month: { ar: 'سبتمبر', en: 'Sep' }, revenueEgp: 128900, newStudents: 410 },
  { month: { ar: 'أكتوبر', en: 'Oct' }, revenueEgp: 146200, newStudents: 385 },
  { month: { ar: 'نوفمبر', en: 'Nov' }, revenueEgp: 168400, newStudents: 440 },
  { month: { ar: 'ديسمبر', en: 'Dec' }, revenueEgp: 192600, newStudents: 495 },
];

export const MOCK_WEEKLY_ACTIVITY: WeeklyStudyMetric[] = [
  { day: { ar: 'السبت', en: 'Sat' }, hours: 2.5 },
  { day: { ar: 'الأحد', en: 'Sun' }, hours: 1.8 },
  { day: { ar: 'الإثنين', en: 'Mon' }, hours: 3.2 },
  { day: { ar: 'الثلاثاء', en: 'Tue' }, hours: 2.0 },
  { day: { ar: 'الأربعاء', en: 'Wed' }, hours: 3.6 },
  { day: { ar: 'الخميس', en: 'Thu' }, hours: 2.4 },
  { day: { ar: 'الجمعة', en: 'Fri' }, hours: 4.1 },
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    studentName: { ar: 'سلمى حسام الدين', en: 'Salma Hossam' },
    gradeAndScore: { ar: 'الأولى على الإدارة — 59.5 / 60 فيزياء', en: 'District Top Scorer — 59.5 / 60 Physics' },
    quote: {
      ar: 'تنظيم الوحدات في المنصة والاختبارات بعد كل درس خلاني أراجع المنهج بالكامل بتركيز وبدون توتر.',
      en: 'The structured modules and instant quizzes after every lesson kept me confident and completely organized all year.',
    },
    initials: 'س',
  },
  {
    id: 'test-2',
    studentName: { ar: 'يوسف عبد الرحمن', en: 'Youssef Abdelrahman' },
    gradeAndScore: { ar: 'كلية الهندسة جامعة القاهرة — 97.8%', en: 'Cairo Engineering — 97.8% Overall' },
    quote: {
      ar: 'لوحة متابعة الطالب بتوريني بالظبط فاضلي إيه ودرجاتي بتتحسن إزاي، وأسلوب أ. أحمد في المسائل لا يعلى عليه.',
      en: 'The personal student dashboard showed me exactly where to focus, and Mr. Ahmed’s problem-solving methodology is unmatched.',
    },
    initials: 'ي',
  },
  {
    id: 'test-3',
    studentName: { ar: 'مريم طارق', en: 'Mariam Tarek' },
    gradeAndScore: { ar: 'الصف الثالث الثانوي — دفعة 2026', en: 'Grade 12 — Class of 2026' },
    quote: {
      ar: 'الملازم والملخصات مع الفيديوهات خلت مادة الديناميكا من أسهل المواد بالنسبة لي.',
      en: 'Pairing downloadable summaries with concise HD lessons made Applied Math one of my strongest subjects.',
    },
    initials: 'م',
  },
];

export const MOCK_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: 'tkt-1',
    studentId: 'student-1',
    studentName: 'عمر طارق محمود',
    studentEmail: 'omar.tarek@student.edu',
    subject: 'استفسار عن مسألة كيرشوف رقم 7 في ملزمة الدرس الثالث',
    category: 'curriculum',
    status: 'answered',
    createdAt: '2026-12-01T17:10:00Z',
    updatedAt: '2026-12-01T18:05:00Z',
    messages: [
      {
        id: 'msg-1',
        ticketId: 'tkt-1',
        senderId: 'student-1',
        senderName: 'عمر طارق محمود',
        senderRole: 'student',
        text: 'السلام عليكم يا مستر، في المسألة رقم 7 بملزمة كيرشوف هل نفرض اتجاه التيار في المسار الأوسط مع عقارب الساعة أم عكسها؟',
        createdAt: '2026-12-01T17:10:00Z',
      },
      {
        id: 'msg-2',
        ticketId: 'tkt-1',
        senderId: 'teacher-1',
        senderName: 'أ. أحمد المنصور',
        senderRole: 'teacher',
        text: 'وعليكم السلام يا عمر، يمكنك فرض أي اتجاه تفضله للمسار؛ وإذا ظهر الناتج بإشارة سالبة فهذا يعني فقط أن الاتجاه الفعلي عكس الفرض.',
        createdAt: '2026-12-01T18:05:00Z',
      },
    ],
  },
  {
    id: 'tkt-2',
    studentId: 'student-6',
    studentName: 'نور الهدى إبراهيم',
    studentEmail: 'nour.ibrahim@student.edu',
    subject: 'تأكيد إيصال فودافون كاش لباقة الترم',
    category: 'billing',
    status: 'open',
    createdAt: '2026-12-03T12:20:00Z',
    updatedAt: '2026-12-03T12:20:00Z',
    messages: [
      {
        id: 'msg-3',
        ticketId: 'tkt-2',
        senderId: 'student-6',
        senderName: 'نور الهدى إبراهيم',
        senderRole: 'student',
        text: 'تم تحويل مبلغ 890 ج.م على فودافون كاش ورفع الإيصال، برجاء تفعيل الاشتراك لحسابي.',
        createdAt: '2026-12-03T12:20:00Z',
      },
    ],
  },
];

