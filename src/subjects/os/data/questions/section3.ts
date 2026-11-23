import type { Question } from '../../types'
export const section3Questions: Question[] = [
  {
    id: 's3-multiprocessor-tf',
    sectionId: 'system-architecture',
    topic: 'Computer-system architecture',
    concept: 'Multiprocessor organization',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'Multiprocessor systems have two or more processors in close communication, sharing the computer bus with separate clock, memory, and peripheral devices.',
    correct: false,
    sourceRefs: [{ examId: 'final_2020', question: 'Q1.2' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. Multiprocessors share the computer bus and may also share the clock, memory, and peripheral devices. The statement says “separate clock, memory, and peripheral devices,” which is the opposite of the usual shared-resource organization.',
      ar: 'غلط. الـ multiprocessor systems بتشارك الـ computer bus، وأحيانًا بتشارك كمان الـ clock والـ memory والـ peripheral devices. الجملة قالت “separate” (منفصلة)، وده عكس التنظيم المعتاد القائم على مشاركة الموارد.',
    },
    optionNotes: {
      true: { en: 'Incorrect: the usual design shares the bus and often memory/peripherals.', ar: 'غلط: التصميم المعتاد بيشارك الـ bus وغالبًا الـ memory والـ peripherals.' },
      false: { en: 'Correct: “separate clock, memory, and peripherals” makes the statement false.', ar: 'صح: كلمة separate هي اللي بتخلي الجملة غلط.' },
    },
    takeaway: {
      en: 'Multiprocessors = processors in close communication sharing the bus, and often clock, memory, and peripherals.',
      ar: 'الـ multiprocessors = أكتر من processor في اتصال قريب وبيشاركوا الـ bus وغالبًا الـ clock والـ memory والـ peripherals.',
    },
  },
]
