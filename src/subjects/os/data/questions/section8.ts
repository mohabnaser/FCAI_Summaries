import type { Question } from '../../types'

export const section8Questions: Question[] = [
  {
    id: 's8-file-abstraction-tf',
    sectionId: 'resource-management',
    topic: 'Storage management',
    concept: 'File abstraction',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'The operating system implements the abstract concept of a file by managing mass storage media and the devices that control them.',
    correct: true,
    sourceRefs: [{ examId: 'final_2020', question: 'Q1.4' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. The OS presents a uniform logical view of storage by abstracting physical media into files and managing mass-storage media and their controlling devices.',
      ar: 'صح. الـ OS يقدّم رؤية منطقية موحّدة للتخزين بتجريد الوسائط الفيزيائية لملفات (files) وإدارة وسائط الـ mass storage والأجهزة المتحكمة فيها.',
    },
    optionNotes: {
      true: { en: 'Correct: the file abstraction is built over managed mass-storage media and devices.', ar: 'صح: تجريد الـ file مبني فوق إدارة وسائط وأجهزة التخزين.' },
      false: { en: 'Incorrect: this is the exact role of storage/file-system management.', ar: 'غلط: ده بالظبط دور إدارة التخزين ونظام الملفات.' },
    },
    takeaway: {
      en: 'File = uniform logical unit abstracting physical mass-storage devices.',
      ar: 'الـ file وحدة منطقية تجرّد وسائط التخزين الفيزيائية.',
    },
  },
]
