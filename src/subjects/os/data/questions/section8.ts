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
      en: 'True. The OS gives a uniform logical view of storage by abstracting physical media into files. It manages the mass-storage media and their device controllers, maps files onto secondary storage, and supports operations such as create, delete, read, and write.',
      ar: 'صح. الـ OS بيوفّر رؤية منطقية موحّدة للتخزين عن طريق تجريد وسائط التخزين الفعلية في صورة ملفات (files). بيدير الـ mass storage والـ device controllers بتوعها، وبيربط الملفات بالـ secondary storage، ويدعم عمليات زي الإنشاء والحذف والقراءة والكتابة.',
    },
    optionNotes: {
      true: { en: 'Correct: the file abstraction is implemented on top of managed storage devices.', ar: 'صح: تجريد الـ file مبني فوق إدارة أجهزة التخزين.' },
      false: { en: 'Incorrect: this is exactly what file-system management does.', ar: 'غلط: ده بالظبط دور الـ file-system management.' },
    },
    takeaway: {
      en: 'File = logical unit; the OS hides disk/tape details behind it.',
      ar: 'الـ file وحدة منطقية (logical unit)، والـ OS بيخفي تفاصيل الـ disk والـ tape وراها.',
    },
  },
]
