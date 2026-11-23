import type { Question } from '../../types'
export const section5Questions: Question[] = [
  {
    id: 's5-three-modes-tf',
    sectionId: 'dual-mode',
    topic: 'Operating-system operations',
    concept: 'Dual-mode operation',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'To prevent user programs from interfering with the proper operation of the system, the hardware has three modes: user mode, system mode, and kernel mode.',
    correct: false,
    sourceRefs: [
      { examId: 'final_2023', question: 'Q1.30' },
      { examId: 'final_nodate', question: 'Q1.30' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. The basic dual-mode design has two modes: user mode and kernel mode. “System mode” is commonly used as a synonym for kernel mode, not a third distinct mode. Some CPUs add extra modes (for example, a VMM mode for virtual machines), but that is not the three-mode scheme stated here.',
      ar: 'غلط. التصميم الأساسي (dual-mode) فيه وضعين اتنين بس: user mode والـ kernel mode. كلمة “system mode” مجرد مرادف لـ kernel mode، مش وضع تالت منفصل. بعض الـ CPUs بتضيف وضع إضافي للـ virtualization (زي الـ VMM mode)، لكن ده مش النظام الثلاثي اللي الجملة بتدّعيه.',
    },
    optionNotes: {
      true: { en: 'Incorrect: user and kernel are the two fundamental modes.', ar: 'غلط: الـ user والـ kernel هما الوضعين الأساسيين بس.' },
      false: { en: 'Correct: system mode is not a separate third mode in the basic scheme.', ar: 'صح: الـ system mode مش وضع تالت منفصل في التصميم الأساسي.' },
    },
    takeaway: {
      en: 'Dual-mode = user + kernel. “System mode” is a synonym, not an extra mode.',
      ar: 'الـ dual-mode = user + kernel، وكلمة “system mode” مرادف مش وضع إضافي.',
    },
  },
  {
    id: 's5-privileged-tf',
    sectionId: 'dual-mode',
    topic: 'Operating-system operations',
    concept: 'Privileged instructions',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'The hardware allows privileged instructions to be executed only in user mode.',
    correct: false,
    sourceRefs: [{ examId: 'final_2020', question: 'Q1.3' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. Privileged instructions execute only in kernel mode. The hardware checks the mode bit and traps an attempt to execute a privileged instruction in user mode. This protects the OS and other processes.',
      ar: 'غلط. الـ privileged instructions بتتنفّذ في الـ kernel mode فقط. الـ hardware بيفحص الـ mode bit، ولو برنامج في الـ user mode حاول ينفّذ privileged instruction بيعمل trap فورًا لحماية الـ OS وباقي الـ processes.',
    },
    optionNotes: {
      true: { en: 'Incorrect: this reverses the protection.', ar: 'غلط: ده بيعكس قاعدة الحماية.' },
      false: { en: 'Correct: privileged means kernel-mode-only.', ar: 'صح: كلمة privileged معناها تتنفّذ في الـ kernel mode فقط.' },
    },
    takeaway: {
      en: 'Privileged instruction = can execute only when the mode bit says kernel.',
      ar: 'الـ privileged instruction بتتنفّذ بس لما الـ mode bit يكون kernel (0).',
    },
  },
  {
    id: 's5-dual-mode-short',
    sectionId: 'dual-mode',
    topic: 'Operating-system operations',
    concept: 'Dual-mode operation, privileged instructions, and protection',
    difficulty: 'stretch',
    type: 'short',
    origin: 'historical',
    prompt:
      'Explain the dual mode operation in operating system. Why and how is it used? What are privileged instructions? Give examples.',
    modelAnswer:
      'Dual-mode operation provides hardware support that distinguishes user code from kernel code using a mode bit. User mode is for application code; kernel mode is for the operating system. The OS runs in kernel mode so it can execute privileged instructions and access protected resources. A system call or trap changes the mode to kernel, runs the requested service, and a return-from-call resets the mode to user. Privileged instructions are instructions that can execute only in kernel mode, such as setting the timer, enabling/disabling interrupts, performing I/O, and changing certain control registers. The mode bit and privileged instructions protect the OS and other processes from erroneous or malicious user programs. A timer is also used to prevent a user program from hogging the CPU: the OS sets a counter, and when it reaches zero the hardware raises an interrupt that returns control to the kernel.',
    keywordGroups: [
      { label: 'user mode', patterns: ['user mode'] },
      { label: 'kernel mode', patterns: ['kernel mode', 'system mode', 'supervisor'] },
      { label: 'mode bit', patterns: ['mode bit'] },
      { label: 'privileged instructions', patterns: ['privileged'] },
      { label: 'system call / trap', patterns: ['system call', 'trap', 'interrupt'] },
      { label: 'protection', patterns: ['protect', 'security', 'isolat'] },
      { label: 'examples', patterns: ['timer', 'i/o', 'interrupt', 'register'] },
    ],
    passRatio: 0.6,
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q2' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'A complete answer has four moves: (1) define the two modes and the mode bit; (2) explain why — protection and controlled access to hardware; (3) explain how — system calls/traps enter the kernel and return; (4) define privileged instructions and give examples. Mentioning the timer shows you understand how the OS regains control.',
      ar: 'الإجابة الكاملة فيها 4 نقاط: (1) عرّف الوضعين والـ mode bit؛ (2) اشرح السبب: حماية النظام والتحكم في الوصول للـ hardware؛ (3) اشرح الطريقة: الـ system calls أو الـ traps بتنقل التنفيذ للـ kernel وترجّعه تاني؛ (4) عرّف الـ privileged instructions وادّي أمثلة (زي ضبط الـ timer، الـ I/O، تعطيل الـ interrupts). وذكر الـ timer بيوضح إنك فاهم إزاي الـ OS يستعيد السيطرة.',
    },
    takeaway: {
      en: 'Mode bit + privileged instructions + trap/system call + timer = the complete protection story.',
      ar: 'الـ mode bit + الـ privileged instructions + الـ trap/system call + الـ timer = منظومة الحماية الكاملة.',
    },
  },
]
