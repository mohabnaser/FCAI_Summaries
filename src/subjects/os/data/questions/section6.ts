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
      ar: 'الـ process هي برنامج قيد التنفيذ (program in execution)؛ البرنامج كيان ساكن (passive) أما الـ process فكيان نشط (active).',
    },
    takeaway: {
      en: 'Program = passive; process = active program in execution.',
      ar: 'البرنامج ساكن (passive)، والـ process برنامج قيد التنفيذ (active).',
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
      ar: 'غلط. الـ single-threaded process ليها PC واحد، أما الـ multi-threaded process فليها program counter مستقل لكل thread — مش PC واحد مشترك.',
    },
    optionNotes: {
      true: { en: 'Incorrect: threads execute independently and each needs its own PC.', ar: 'غلط: كل thread بينفّذ مساره ومحتاج PC خاص بيه.' },
      false: { en: 'Correct: a multi-threaded process has one program counter per thread.', ar: 'صح: لكل thread الـ PC الخاص بيه.' },
    },
    takeaway: {
      en: 'Multi-threaded process = one program counter per thread (NOT a common PC).',
      ar: 'في الـ multi-threaded process لكل thread الـ PC الخاص بيه مش مشترك.',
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
      ar: 'صح. إنشاء وحذف كلٍ من الـ user processes والـ system processes من المهام الأساسية لنظام التشغيل في إدارة العمليات.',
    },
    optionNotes: {
      true: { en: 'Correct: the OS manages both user and system processes.', ar: 'صح: الـ OS مسؤول عن الـ user والـ system processes معًا.' },
      false: { en: 'Incorrect: process creation and deletion for both user and system processes are core OS duties.', ar: 'غلط: دي من المهام الأساسية للـ OS.' },
    },
    takeaway: {
      en: 'OS process management creates & deletes both user and system processes.',
      ar: 'نظام التشغيل ينشئ ويحذف الـ user والـ system processes معًا.',
    },
  },
]
