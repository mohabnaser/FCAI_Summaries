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
      en: 'False. Basic dual-mode hardware has two modes: user mode and kernel mode. “System mode” is simply a synonym for kernel mode, not a third distinct mode.',
      ar: 'غلط. التصميم الأساسي فيه وضعين فقط: user mode وkernel mode؛ وكلمة system mode مجرد مرادف لـ kernel mode مش وضع تالت.',
    },
    optionNotes: {
      true: { en: 'Incorrect: user and kernel are the two basic modes.', ar: 'غلط: الوضعان الأساسيان هما user وkernel فقط.' },
      false: { en: 'Correct: “system mode” is a synonym for kernel mode, not a third mode.', ar: 'صح: system mode مرادف لـ kernel mode.' },
    },
    takeaway: {
      en: 'Dual mode = 2 modes (user + kernel). “System mode” is a synonym.',
      ar: 'الـ dual mode = وضعان فقط (user وkernel)، وsystem mode مرادف.',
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
      en: 'False. Hardware allows privileged instructions to be executed only in kernel mode. Any user-mode attempt triggers a trap to the OS.',
      ar: 'غلط. الـ privileged instructions بتتنفّذ في الـ kernel mode فقط، وأي محاولة في user mode بتعمل trap للـ OS.',
    },
    optionNotes: {
      true: { en: 'Incorrect: reverses the protection rule.', ar: 'غلط: بيعكس قاعدة الحماية.' },
      false: { en: 'Correct: privileged instructions run strictly in kernel mode.', ar: 'صح: تتنفّذ في kernel mode فقط.' },
    },
    takeaway: {
      en: 'Privileged instructions execute strictly in kernel mode (mode bit = 0).',
      ar: 'الـ privileged instructions في kernel mode فقط (mode bit = 0).',
    },
  },
  {
    id: 'c1-mode-bit-interrupted-tf',
    sectionId: 'dual-mode',
    topic: 'Operating-system operations',
    concept: 'Purpose of the mode bit',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'A mode bit added to computer hardware to indicate if the current process has been interrupted.',
    correct: false,
    sourceRefs: [
      { examId: 'final_2015', question: 'Q1.6' },
      { examId: 'final_2019_spring', question: 'Q1.6' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'False. The hardware mode bit indicates the current execution mode — whether the CPU is running user code (1) or kernel code (0) — NOT whether the current process has been interrupted.',
      ar: 'غلط. الـ mode bit يوضح وضع التنفيذ الحالي (كود مستخدم 1 أم كود kernel 0) — مش هل العملية اتقطعت ولا لأ.',
    },
    optionNotes: {
      true: { en: 'Incorrect: the mode bit distinguishes user mode (1) from kernel mode (0).', ar: 'غلط: وظيفته التمييز بين user mode وkernel mode.' },
      false: { en: 'Correct: indicates user vs kernel execution, not interruption.', ar: 'صح: يحدد الوضع الحالي مش حالة المقاطعة.' },
    },
    takeaway: {
      en: 'Mode bit = distinguishes user code (1) from kernel code (0).',
      ar: 'الـ mode bit = يميّز بين كود المستخدم (1) وكود الـ kernel (0).',
    },
  },
  {
    id: 'c1-privileged-both-modes-tf',
    sectionId: 'dual-mode',
    topic: 'Operating-system operations',
    concept: 'Privileged instructions',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'The hardware allows privileged instructions to be executed in kernel and user modes.',
    correct: false,
    sourceRefs: [{ examId: 'final_2019_fall', question: 'Q1.2' }],
    answerStatus: 'official-key',
    explanation: {
      en: 'False. Privileged instructions are executable strictly in kernel mode (mode bit = 0), never in user mode.',
      ar: 'غلط. الـ privileged instructions مسموحة في الـ kernel mode فقط وممنوعة تمامًا في الـ user mode.',
    },
    optionNotes: {
      true: { en: 'Incorrect: user mode is barred from running privileged instructions.', ar: 'غلط: الـ user mode ممنوع من تنفيذها.' },
      false: { en: 'Correct: kernel mode only.', ar: 'صح: في kernel mode فقط.' },
    },
    takeaway: {
      en: 'Privileged instructions run ONLY in kernel mode — never in both.',
      ar: 'الـ privileged instructions في kernel mode فقط — مش في الاتنين.',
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
    parts: [
      {
        id: 'what',
        label: { en: 'What is dual-mode operation?', ar: 'ما هو الـ dual-mode operation؟' },
        placeholder: 'Two hardware modes (user mode = 1, kernel mode = 0) using a mode bit...',
      },
      {
        id: 'why-how',
        label: { en: 'Why & how is it used?', ar: 'لماذا وكيف يُستخدم؟' },
        placeholder: 'Why: protect OS & processes. How: system call/trap switches to kernel (0), return resets to user (1)...',
      },
      {
        id: 'privileged',
        label: { en: 'What are privileged instructions?', ar: 'ما هي الـ privileged instructions؟' },
        placeholder: 'Harmful instructions executable ONLY in kernel mode (user attempts trap to OS)...',
      },
      {
        id: 'examples',
        label: { en: 'Give 2–3 examples of privileged instructions', ar: 'أذكر مثالين أو تلاتة عليها' },
        placeholder: 'e.g., I/O control, setting the timer, disabling interrupts, switching modes, halting CPU...',
      },
    ],
    modelAnswer:
      '- **Dual mode:** Hardware splits execution into **user mode (`1`)** and **kernel mode (`0`)** using a **mode bit**.\n- **Why:** Protects the OS and other processes from buggy or malicious user programs.\n- **How:** A **system call / trap / interrupt** switches the mode bit to `0` (kernel) to run protected work, then returns to `1` (user).\n- **Privileged instructions:** Potentially harmful instructions executable **only in kernel mode** (user attempts trap to the OS).\n- **Examples:** Direct **I/O control**, **setting the timer**, **enabling/disabling interrupts**, **switching modes**, **clearing memory**, or **halting the CPU**.',
    rubric: [
      {
        id: 'two-modes',
        partId: 'what',
        required: true,
        label: { en: 'Defines both User mode and Kernel/System/Supervisor mode', ar: 'يذكر وضع المستخدم (user) ووضع النواة (kernel)' },
        allOf: [
          ['user', 'user mode'],
          ['kernel', 'system mode', 'supervisor', 'monitor'],
        ],
      },
      {
        id: 'mode-bit',
        partId: 'what',
        label: { en: 'Mentions the hardware mode bit (0/1)', ar: 'يذكر وجود الـ mode bit في الـ hardware' },
        anyOf: ['mode bit', 'bit', 'hardware'],
      },
      {
        id: 'why-protect',
        partId: 'why-how',
        required: true,
        label: { en: 'Why: protects OS / hardware / other processes from harm', ar: 'السبب: حماية النظام والعمليات من الضرر أو التداخل' },
        anyOf: ['protect*', 'prevent*', 'harm*', 'misuse', 'interfer*', 'isolat*', 'secur*', 'malicious', 'bug*'],
      },
      {
        id: 'how-transition',
        partId: 'why-how',
        required: true,
        label: { en: 'How: system call / trap / interrupt switches to kernel and returns', ar: 'الكيفية: system call أو trap أو interrupt يدخل الـ kernel ثم يرجع' },
        anyOf: ['system call*', 'syscall*', 'trap*', 'interrupt*', 'exception*', 'switch*'],
      },
      {
        id: 'priv-kernel-only',
        partId: 'privileged',
        required: true,
        label: { en: 'Privileged instructions run ONLY in kernel mode', ar: 'الـ privileged instructions تتنفّذ في kernel mode فقط' },
        allOf: [
          ['kernel', 'supervisor', 'system mode', 'monitor'],
          ['only', 'cannot', 'not', 'forbidden', 'restrict*', 'harm*', 'trap*', 'privileged'],
        ],
        forbid: ['only in user mode', 'both modes'],
      },
      {
        id: 'priv-examples',
        partId: 'examples',
        required: true,
        label: { en: 'Gives valid privileged instruction examples (I/O, timer, interrupts, halt, mode switch, clear memory)', ar: 'يذكر أمثلة صحيحة (I/O، timer، interrupts، halt، تغيير الـ mode، مسح الذاكرة)' },
        anyOf: ['i o', 'io', 'input output', 'timer', 'interrupt*', 'halt*', 'mode bit', 'switch* mode*', 'clear* memory', 'memory protection', 'base', 'limit', 'disk', 'device'],
      },
    ],
    keywordGroups: [
      { label: 'user & kernel modes', patterns: ['user', 'kernel'] },
      { label: 'mode bit', patterns: ['mode bit', 'bit'] },
      { label: 'protection', patterns: ['protect', 'prevent', 'harm'] },
      { label: 'system call / trap', patterns: ['system call', 'trap'] },
      { label: 'privileged in kernel only', patterns: ['privileged', 'kernel'] },
      { label: 'examples', patterns: ['timer', 'io', 'i o', 'interrupt', 'halt'] },
    ],
    passRatio: 0.8,
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q2' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Structure your exam answer into 4 crisp bullets matching the 4 sub-questions: (1) two modes + mode bit, (2) why (protection) & how (system call/trap → kernel → return), (3) privileged = kernel-mode-only instructions, (4) 2–3 concrete examples like I/O, setting the timer, or disabling interrupts.',
      ar: 'قسّم إجابتك في الامتحان على 4 نقط قصيرة ومباشرة حسب أجزاء السؤال: (1) الوضعين والـ mode bit، (2) ليه (الحماية) وإزاي (system call/trap يدخل الـ kernel ويرجع)، (3) تعريف الـ privileged instructions إنها في kernel mode فقط، (4) مثالين أو تلاتة زي الـ I/O وضبط الـ timer وتعطيل الـ interrupts.',
    },
    takeaway: {
      en: '4 crisp bullets earn full marks: 2 modes + bit · protect via trap/syscall · kernel-only privileged · 2–3 examples.',
      ar: '4 نقط مركّزة تضمن الدرجة الكاملة: الوضعين والـ bit · الحماية عبر trap/syscall · privileged في kernel فقط · أمثلة.',
    },
  },
  {
    id: 'c1-dual-mode-protection-essay',
    sectionId: 'dual-mode',
    topic: 'Operating-system operations',
    concept: 'Dual-mode as rudimentary protection',
    difficulty: 'core',
    type: 'short',
    origin: 'historical',
    prompt:
      'How does the distinction between kernel mode and user mode function as a rudimentary form of protection system?',
    modelAnswer:
      '- **Separation of privileges:** Hardware restricts potentially harmful (**privileged**) instructions (such as I/O, timer, and interrupt control) to **kernel mode (`0`)** only.\n- **User-mode restriction:** User programs run in **user mode (`1`)**; any direct attempt to execute a privileged instruction is blocked by hardware and **traps to the OS**.\n- **Controlled access:** To use protected resources, user code must issue a **system call**, letting the OS verify permissions and perform the operation safely before returning to user mode.',
    rubric: [
      {
        id: 'restrict-priv',
        required: true,
        label: { en: 'Privileged/harmful instructions are restricted to kernel mode only', ar: 'الأوامر الحساسة (privileged) مقصورة على kernel mode فقط' },
        allOf: [
          ['privileged', 'harmful', 'i o', 'io', 'timer', 'critical', 'protected', 'hardware'],
          ['kernel', 'supervisor', 'system mode', 'monitor'],
        ],
      },
      {
        id: 'user-blocked',
        required: true,
        label: { en: 'User programs run in user mode and cannot run them directly (hardware blocks/traps)', ar: 'برامج المستخدم في user mode وممنوعة من تنفيذها مباشرة (الـ hardware يعمل trap)' },
        anyOf: ['user mode', 'user program*', 'user code', 'trap*', 'illegal', 'block*', 'prevent*', 'cannot', 'prohibit*'],
      },
      {
        id: 'controlled-os',
        required: true,
        label: { en: 'Access happens safely through the OS / system calls (protecting OS and processes)', ar: 'الوصول للموارد يتم بأمان عبر الـ OS / system calls لحماية النظام' },
        anyOf: ['system call*', 'syscall*', 'protect*', 'os', 'operating system', 'safe*', 'control*', 'verify', 'check*'],
      },
    ],
    keywordGroups: [
      { label: 'privileged in kernel', patterns: ['privileged', 'kernel'] },
      { label: 'user restricted / trap', patterns: ['user', 'trap', 'prevent'] },
      { label: 'system call / OS protection', patterns: ['system call', 'protect', 'os'] },
    ],
    passRatio: 1.0,
    sourceRefs: [{ examId: 'final_2015', question: 'Q2' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'This classic Silberschatz question (5 marks) needs just 3 clear points: (1) sensitive/privileged operations are allowed only in kernel mode; (2) user code runs in user mode so illegal attempts trap to the OS; (3) protected resources can only be reached via OS system calls.',
      ar: 'السؤال الكلاسيكي ده (5 درجات) إجابته الكاملة في 3 نقط واضحة: (1) العمليات الحساسة (privileged) مسموحة في kernel mode فقط؛ (2) برامج المستخدم شغّالة في user mode وأي محاولة مخالفة بتعمل trap للـ OS؛ (3) الوصول للموارد المحمية بيتم بأمان عن طريق الـ OS (system calls).',
    },
    takeaway: {
      en: 'Restrict harmful instructions to kernel mode + trap illegal user attempts + mediate via system calls.',
      ar: 'قصر الأوامر الحساسة على kernel mode + منع محاولات المستخدم بـ trap + الوساطة عبر system calls.',
    },
  },
]
