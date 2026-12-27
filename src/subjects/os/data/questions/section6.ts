import type { Question } from '../../types'

export const section6Questions: Question[] = [
  {
    id: 's6-process-fill',
    sectionId: 'resource-management',
    topic: 'Process management',
    concept: 'Definition of a process',
    difficulty: 'core',
    type: 'fill',
    origin: 'historical',
    prompt: 'A {{1}} is a program in execution.',
    blanks: [{ id: 'b1', label: 'Blank 1', accepted: ['process'] }],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q1.5' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'A process is a program in execution. A program is a passive entity stored on disk; a process is an active entity with a program counter, registers, and allocated resources.',
      ar: 'الـ process هي برنامج شغّال (program in execution). الـ program نفسه passive (ملف)، أما الـ process فـ active.',
    },
    takeaway: {
      en: 'Program = passive; process = active program in execution.',
      ar: 'الـ program = passive، والـ process = program شغّال (active).',
    },
  },
  {
    id: 'c1-multithread-pc-tf',
    sectionId: 'resource-management',
    topic: 'Process management',
    concept: 'Multi-threaded program counters',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'Each multi-threaded process has a common program counter to specify location of next instruction to execute.',
    correct: false,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.7' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. A single-threaded process has one program counter (PC), whereas a multi-threaded process has ONE program counter PER THREAD — never a single common PC shared by all threads.',
      ar: 'غلط. الـ single-threaded process عندها PC واحد، أما الـ multi-threaded process فكل thread فيها ليه program counter لوحده، مش واحد مشترك.',
    },
    optionNotes: {
      true: { en: 'Incorrect: threads execute independently and each needs its own PC.', ar: 'غلط: كل thread ماشي في طريقه ومحتاج PC خاص بيه.' },
      false: { en: 'Correct: a multi-threaded process has one program counter per thread.', ar: 'صح: لكل thread الـ PC الخاص بيه.' },
    },
    takeaway: {
      en: 'Multi-threaded process = one program counter per thread (NOT a common PC).',
      ar: 'في الـ multi-threaded process كل thread ليه PC خاص بيه.',
    },
  },
  {
    id: 'c1-create-delete-proc-tf',
    sectionId: 'resource-management',
    topic: 'Process management',
    concept: 'Process management activities',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'The operating system is responsible for creating and deleting both user and system processes.',
    correct: true,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.8' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. Creating and deleting both user and system processes is the first listed OS responsibility in process management.',
      ar: 'صح. إن الـ OS يعمل ويمسح الـ user processes والـ system processes ده من شغله الأساسي في الـ process management.',
    },
    optionNotes: {
      true: { en: 'Correct: the OS manages both user and system processes.', ar: 'صح: الـ OS مسؤول عن الـ user والـ system processes معًا.' },
      false: { en: 'Incorrect: process creation and deletion for both user and system processes are core OS duties.', ar: 'غلط: ده من الشغل الأساسي للـ OS.' },
    },
    takeaway: {
      en: 'OS process management creates & deletes both user and system processes.',
      ar: 'الـ OS بيعمل ويمسح الـ user والـ system processes.',
    },
  },
]
