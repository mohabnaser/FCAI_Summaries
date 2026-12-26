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
      ar: 'الـ kernel هو النواة الشغّالة طول الوقت.',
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
      ar: 'صح. في نموذج المكونات الأربعة (المستخدمون ← التطبيقات ← نظام التشغيل ← العتاد)، نظام التشغيل بيقف كوسيط مباشر بين الـ hardware والتطبيقات.',
    },
    optionNotes: {
      true: { en: 'Correct: the OS provides the interface between hardware and user applications.', ar: 'صح: ده الدور الأساسي لنظام التشغيل كوسيط.' },
      false: { en: 'Incorrect: acting as an intermediary between hardware and applications/users is the defining function of an OS.', ar: 'غلط: الوساطة بين الـ hardware والتطبيقات هي الوظيفة الأساسية للـ OS.' },
    },
    takeaway: {
      en: 'OS = intermediary between users/applications and computer hardware.',
      ar: 'نظام التشغيل = وسيط بين المستخدم والتطبيقات وبين الـ hardware.',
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
      ar: 'غلط. نظام التشغيل هو وسيط بين مستخدم الكمبيوتر وبين الـ computer hardware — مش الـ middleware.',
    },
    optionNotes: {
      true: { en: 'Incorrect: the statement swaps “hardware” for “middleware”.', ar: 'غلط: الجملة استبدلت كلمة hardware بكلمة middleware.' },
      false: { en: 'Correct: the OS sits between the user and computer hardware.', ar: 'صح: الوساطة بين المستخدم والـ hardware مش الـ middleware.' },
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
      ar: 'صح. ضمن تصنيف الـ User View، الأجهزة المحمولة (handheld) مواردها محدودة ومُحسّنة أساسًا لسهولة الاستخدام (usability) وعمر البطارية (battery life).',
    },
    optionNotes: {
      true: { en: 'Correct: matches the exact User View description of handheld devices.', ar: 'صح: مطابق تمامًا لوصف الـ handheld في الـ User View.' },
      false: { en: 'Incorrect: handheld devices prioritize usability and battery life because of limited resources.', ar: 'غلط: الأجهزة المحمولة بتركّز فعلًا على الراحة والبطارية.' },
    },
    takeaway: {
      en: 'Handhelds = resource poor · optimized for usability & battery life.',
      ar: 'الـ handhelds = موارد محدودة + أولوية لسهولة الاستخدام وعمر البطارية.',
    },
  },
]
