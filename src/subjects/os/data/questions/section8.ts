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
      ar: 'صح. الـ OS بيدّيك شكل واحد بسيط للتخزين: بيحوّل الـ physical media لـ files، وبيدير الـ mass storage والأجهزة اللي بتتحكم فيه.',
    },
    optionNotes: {
      true: { en: 'Correct: the file abstraction is built over managed mass-storage media and devices.', ar: 'صح: الـ file فكرة مبنية فوق إدارة أجهزة التخزين.' },
      false: { en: 'Incorrect: this is the exact role of storage/file-system management.', ar: 'غلط: ده بالظبط دور الـ storage management والـ file system.' },
    },
    takeaway: {
      en: 'File = uniform logical unit abstracting physical mass-storage devices.',
      ar: 'الـ file هو logical unit بيخبّي تفاصيل أجهزة التخزين.',
    },
  },
]
