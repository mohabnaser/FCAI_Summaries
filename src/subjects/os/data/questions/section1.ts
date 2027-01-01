import type { Question } from '../../types'

export const section1Questions: Question[] = [
  {
    id: 's1-kernel-fill',
    sectionId: 'os-intro',
    topic: 'Operating system definition',
    concept: 'The kernel',
    difficulty: 'core',
    type: 'fill',
    origin: 'historical',
    prompt: 'The one program running at all times on a computer is called a {{1}}.',
    blanks: [
      {
        id: 'b1',
        label: 'Blank 1',
        accepted: ['kernel', 'the kernel', 'operating system kernel', 'os kernel'],
      },
    ],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q1.1' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The kernel is the one program running at all times on the computer. Everything else is either a system program shipped with the OS or an application program.',
      ar: 'الـ kernel هو البرنامج الوحيد الشغّال طول الوقت على الكمبيوتر، وأي برنامج تاني بيكون إما system program جاي مع الـ OS أو application program.',
    },
    takeaway: {
      en: 'Kernel = the always-running core of the operating system.',
      ar: 'الـ kernel هو البرنامج اللي شغّال طول الوقت.',
    },
  },
  {
    id: 'c1-os-interface-tf',
    sectionId: 'os-intro',
    topic: 'Operating system definition',
    concept: 'OS as intermediary',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'The main function of the operating system is to provide an interface between hardware and application programs used by users.',
    correct: true,
    sourceRefs: [
      { examId: 'final_2015', question: 'Q1.1' },
      { examId: 'final_2019_spring', question: 'Q1.1' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'True. In the four-component computer model (Users → Application programs → Operating system → Hardware), the OS sits directly between the hardware and user application programs as an intermediary.',
      ar: 'صح. النظام 4 أجزاء (users ← applications ← OS ← hardware)، والـ OS واقف في النص بين الـ hardware والـ applications.',
    },
    optionNotes: {
      true: { en: 'Correct: the OS provides the interface between hardware and user applications.', ar: 'صح: ده الدور الأساسي للـ OS.' },
      false: { en: 'Incorrect: acting as an intermediary between hardware and applications/users is the defining function of an OS.', ar: 'غلط: دي هي الوظيفة الأساسية للـ OS.' },
    },
    takeaway: {
      en: 'OS = intermediary between users/applications and computer hardware.',
      ar: 'الـ OS = وسيط بين المستخدم والـ applications وبين الـ hardware.',
    },
  },
  {
    id: 'c1-os-middleware-tf',
    sectionId: 'os-intro',
    topic: 'Operating system definition',
    concept: 'OS vs hardware',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'An operating system is a program that acts as an intermediary between a user of a computer and the computer middleware.',
    correct: false,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.1' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. An operating system acts as an intermediary between a user of a computer and the computer hardware — not “computer middleware”.',
      ar: 'غلط. الـ OS وسيط بين المستخدم وبين الـ computer hardware، مش الـ middleware.',
    },
    optionNotes: {
      true: { en: 'Incorrect: the statement swaps “hardware” for “middleware”.', ar: 'غلط: الجملة حطت middleware مكان hardware.' },
      false: { en: 'Correct: the OS sits between the user and computer hardware.', ar: 'صح: الـ OS وسيط مع الـ hardware مش الـ middleware.' },
    },
    takeaway: {
      en: 'Read the final word carefully: intermediary between user and computer hardware.',
      ar: 'ركّز في الكلمة الأخيرة: وسيط بين المستخدم والـ hardware.',
    },
  },
  {
    id: 'c1-handheld-tf',
    sectionId: 'os-intro',
    topic: 'User view',
    concept: 'Handheld computers',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Handheld computers are resource poor, optimized for usability and battery life.',
    correct: true,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.3' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. Under the User View classification, handheld computers (smartphones and tablets) are resource-poor devices designed for individual users and optimized primarily for usability and battery life.',
      ar: 'صح. في الـ User View، الأجهزة الـ handheld مواردها قليلة، ومعمولة عشان تبقى سهلة الاستخدام (usability) والبطارية تعيش (battery life).',
    },
    optionNotes: {
      true: { en: 'Correct: matches the exact User View description of handheld devices.', ar: 'صح: ده وصف الـ handheld في الـ User View.' },
      false: { en: 'Incorrect: handheld devices prioritize usability and battery life because of limited resources.', ar: 'غلط: الأجهزة الـ handheld فعلًا بتركّز على السهولة والبطارية.' },
    },
    takeaway: {
      en: 'Handhelds = resource poor · optimized for usability & battery life.',
      ar: 'الـ handhelds = موارد قليلة + الأهم سهولة الاستخدام والبطارية.',
    },
  },

  // ───────────────────── Final 2025 ─────────────────────
  {
    id: 'c1-os-two-functions-tf',
    sectionId: 'os-intro',
    topic: 'Operating-system definition',
    concept: 'OS roles: resource allocator and control program',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'An OS performs two main functions: resource allocation and application development.',
    correct: false,
    sourceRefs: [{ examId: 'final_2025', question: 'Q1.11' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. The two roles in the system view are **resource allocator** and **control program** (it controls the execution of programs to prevent errors and improper use). Developing applications is the work of programmers, not of the OS.',
      ar: 'غلط. الدورين في الـ system view هما **resource allocator** و **control program** (بيتحكم في تشغيل البرامج عشان يمنع الأخطاء والاستخدام الغلط). أما الـ application development فده شغل المبرمجين مش الـ OS.',
    },
    optionNotes: {
      true: { en: 'Application development is not an OS function.', ar: 'الـ application development مش من وظايف الـ OS.' },
      false: { en: 'Correct.', ar: 'صح.' },
    },
    takeaway: { en: 'OS = resource allocator + control program.', ar: 'الـ OS = resource allocator + control program.' },
  },
]
