import type { Question } from '../../types'

/**
 * Chapter 2 historical question bank (owned final-exam implementations, 2015–2024).
 *
 * Rules (same as Chapter 1):
 * - Finals-only: zero midterm questions and zero invented items.
 * - Stems and options are preserved from the printed papers, including their grammar.
 * - One printed source item → exactly one implementation. Papers that reprint an item
 *   verbatim add a second sourceRef; items whose printed wording or option order differs
 *   get their own implementation.
 * - Items already implemented by Chapter 1 (the five boot questions) are NOT
 *   re-implemented here. Chapter 2 Lesson 6 lists them in `crossRefQuestionIds`, so the
 *   Chapter 2 ledger maps those occurrences to the Chapter 1 implementations cleanly.
 */
export const chapter2Questions: Question[] = [
  // ───────────────────────── Section 1 · Services & interfaces ─────────────────────────
  {
    id: 'c2-services-user-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-services-interfaces',
    topic: 'Operating-system services',
    concept: 'User-helpful versus system-efficiency services',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'Program execution and resource allocation are examples of operating-system services that provide functions that are helpful to the user.',
    correct: false,
    sourceRefs: [
      { examId: 'final_2023', question: 'Q1.29' },
      { examId: 'final_nodate', question: 'Q1.29' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False — the statement mixes the two service groups. Program execution is one of the six services helpful to the user, but resource allocation belongs to the three system-efficiency services (along with accounting and protection & security).',
      ar: 'غلط — الجملة بتخلط بين مجموعتين الخدمات. الـ program execution فعلًا من الخدمات اللي بتساعد المستخدم، لكن الـ resource allocation من المجموعة التانية اللي بتضمن كفاءة تشغيل النظام نفسه عن طريق مشاركة الموارد، ومعاها الـ accounting والـ protection & security.',
    },
    optionNotes: {
      true: {
        en: 'Only half of the statement is right: resource allocation is not in the user-helpful group.',
        ar: 'نص الجملة بس صح: الـ resource allocation مش من مجموعة الخدمات اللي بتساعد المستخدم.',
      },
      false: {
        en: 'Correct. Program execution helps the user; resource allocation keeps the system efficient.',
        ar: 'صح. الـ program execution بتساعد المستخدم، والـ resource allocation بتحافظ على كفاءة النظام.',
      },
    },
    takeaway: {
      en: 'User-helpful: UI, program execution, I/O, file systems, communications, error detection. System-efficiency: resource allocation, accounting, protection & security.',
      ar: 'خدمات للمستخدم: الـ UI والـ program execution والـ I/O والـ file systems والـ communications والـ error detection. خدمات لكفاءة النظام: الـ resource allocation والـ accounting والـ protection & security.',
    },
    hint: {
      en: 'Which of the two services exists to share resources among many users or jobs?',
      ar: 'أنهي خدمة من الاتنين موجودة عشان توزّع الموارد على أكتر من مستخدم أو job؟',
    },
  },
  {
    id: 'c2-services-user-2020-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-services-interfaces',
    topic: 'Operating-system services',
    concept: 'Misclassifying resource allocation as user-helpful (2020 wording)',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'Program execution and resource allocation are example of operating-system services provides functions that are helpful to the user.',
    correct: false,
    sourceRefs: [
      {
        examId: 'final_2020',
        question: 'Q1.7',
        note: 'Same idea as Final 2023 Q1.29 but printed with different grammar, so it keeps its own implementation.',
      },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False, for the same reason as the 2023 version (the 2020 grammar is preserved). Program execution is user-helpful; resource allocation is one of the services that ensure efficient system operation when multiple users or jobs run concurrently.',
      ar: 'غلط، لنفس سبب نسخة 2023 (وسيبنا صياغة ورقة 2020 زي ما هي). الـ program execution بتساعد المستخدم، أما الـ resource allocation فمن الخدمات اللي بتحافظ على كفاءة النظام لما أكتر من مستخدم أو job يشتغلوا مع بعض.',
    },
    optionNotes: {
      true: {
        en: 'A statement that is half right is still false.',
        ar: 'الجملة اللي نصها صح بس تفضل غلط.',
      },
      false: {
        en: 'Correct. The two services come from different groups.',
        ar: 'صح. الخدمتين من مجموعتين مختلفتين.',
      },
    },
    takeaway: {
      en: 'Check every item in a list-style T/F statement against its group.',
      ar: 'في جمل الـ T/F اللي فيها قايمة، راجع كل عنصر هو تبع أنهي مجموعة.',
    },
  },
  {
    id: 'c2-cli-os-service-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-services-interfaces',
    topic: 'Operating-system services',
    concept: 'Command-line interpreter as a user-facing OS service',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Command line interpreter is one of the OS services applied to system users.',
    correct: true,
    sourceRefs: [
      { examId: 'final_2015', question: 'Q1.4' },
      { examId: 'final_2019_spring', question: 'Q1.4' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'True. User Interface (UI) is the first operating-system service helpful to users, and it can take the form of a Command-Line Interface (CLI / command interpreter), Batch interface, or Graphics User Interface (GUI).',
      ar: 'صح. الـ user interface (UI) هي أول service الـ OS بيقدمها للمستخدم، وبتيجي في صورة Command-Line Interface (الـ command interpreter / shell) أو Batch أو GUI.',
    },
    optionNotes: {
      true: {
        en: 'Correct: CLI (command-line interpreter) is one of the forms of the User Interface OS service.',
        ar: 'صح: الـ CLI نوع من أنواع الـ User Interface.',
      },
      false: {
        en: 'Incorrect: User Interface (CLI, Batch, GUI) is explicitly listed among OS services for users.',
        ar: 'غلط: الـ user interface (ومنها الـ CLI) من الـ services الأساسية للمستخدم.',
      },
    },
    takeaway: {
      en: 'User Interface (CLI, Batch, GUI) is an OS service helpful to users.',
      ar: 'الـ user interface (CLI و Batch و GUI) من الـ services اللي الـ OS بيقدمها للمستخدم.',
    },
  },
  {
    id: 'c2-cli-kernel-or-program-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-services-interfaces',
    topic: 'Command interpreter',
    concept: 'Command interpreter implementation (in kernel vs special program)',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'Some operating systems include the command interpreter in the kernel and others treat it as a special program that is running when a job is initiated.',
    correct: true,
    sourceRefs: [{ examId: 'final_2017', question: 'Q1.2' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. A command interpreter (shell) is sometimes implemented inside the kernel and sometimes as a special systems program started when a job is initiated or a user logs on (and systems with multiple interpreters let users choose their shell).',
      ar: 'صح. الـ command interpreter (الـ shell) أحيانًا بيكون جوه الـ kernel، وأحيانًا بيكون system program بيشتغل لما job تبدأ أو المستخدم يعمل login.',
    },
    optionNotes: {
      true: {
        en: 'Correct: both placements (inside the kernel or as a special systems program) are used by real operating systems.',
        ar: 'صح: الطريقتين موجودين، جوه الـ kernel أو كبرنامج لوحده.',
      },
      false: {
        en: 'Incorrect: operating systems are not restricted to only one placement for the shell.',
        ar: 'غلط: أنظمة التشغيل بتستخدم الطريقتين.',
      },
    },
    takeaway: {
      en: 'CLI / shell placement: sometimes in the kernel, sometimes a special systems program.',
      ar: 'مكان الـ shell: ساعات جوه الـ kernel وساعات system program لوحده.',
    },
  },
  {
    id: 'c2-gui-vs-cli',
    chapterId: 'chapter-2',
    sectionId: 'c2-services-interfaces',
    topic: 'User interface',
    concept: 'Advantage of a GUI over a CLI',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt:
      'Which of the following is an advantage of using a graphical user interface (GUI) over a command-line interface (CLI)?',
    options: [
      { id: 'a', text: 'A GUI is more portable and compatible than a CLI.' },
      { id: 'b', text: 'A GUI is more efficient and faster than a CLI.' },
      { id: 'c', text: 'A GUI is more intuitive and user-friendly than a CLI.' },
      { id: 'd', text: 'A GUI is more powerful and flexible than a CLI.' },
    ],
    correct: 'c',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.40' },
      { examId: 'final_nodate', question: 'Q2.40' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'A GUI is a user-friendly desktop metaphor interface: icons stand for files, programs, and actions, and mouse clicks over objects show information, open folders, or run commands — making it intuitive and user-friendly (option c). Portability, raw speed, and scriptable flexibility are not the GUI’s defining advantage.',
      ar: 'الـ GUI واجهة رسومية سهلة الاستخدام (desktop metaphor): الأيقونات بتمثّل الملفات والبرامج والأوامر، وأزرار الماوس على العناصر بتعرض معلومات أو خيارات أو تنفّذ وظيفة أو تفتح مجلد. ده الاختيار (c). أما الـ portability والسرعة والمرونة فمش الميزة الأساسية للـ GUI — مستخدم الـ CLI الخبير غالبًا أسرع والـ CLI أسهل في الـ scripting.',
    },
    optionNotes: {
      a: {
        en: 'Not generally true; GUI portability depends on the desktop toolkit.',
        ar: 'مش صح على طول، الـ portability في الـ GUI بتعتمد على الـ toolkit.',
      },
      b: {
        en: 'Not its advantage — CLIs are usually faster for experts and lighter.',
        ar: 'مش ميزتها — الـ CLI غالبًا أسرع للخبير وأخف على الموارد.',
      },
      c: {
        en: 'Correct: the desktop metaphor makes the system intuitive and user-friendly.',
        ar: 'صح: الـ desktop metaphor بيخلّي النظام سهل ومفهوم.',
      },
      d: {
        en: 'Not generally true; the CLI exposes more precise, scriptable control.',
        ar: 'مش صح عمومًا؛ الـ CLI بيدي تحكم أدق وقابل للـ scripting.',
      },
    },
    takeaway: {
      en: 'GUI = intuitive, user-friendly. CLI = precise, scriptable, fast for experts.',
      ar: 'الـ GUI = سهلة ومفهومة. الـ CLI = دقيق وينفع للـ scripting وسريع للخبير.',
    },
  },
  {
    id: 'c2-command-interpreter-2024',
    chapterId: 'chapter-2',
    sectionId: 'c2-services-interfaces',
    topic: 'Command interpreter',
    concept: 'Main function of the command interpreter',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is the main function of the command interpreter?',
    options: [
      { id: 'a', text: 'to provide the interface between the API and application program' },
      { id: 'b', text: 'to get and execute the next user-specified command' },
      { id: 'c', text: 'to handle the files in the operating system' },
      { id: 'd', text: 'none of the mentioned' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.40' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The command interpreter (shell) primarily obtains a command from the user and executes it. Sometimes it contains the code for each command; otherwise commands are just names of programs, so new features need no shell change. Option (a) describes the API layer, and (c) is a file-system service, not the interpreter’s main job.',
      ar: 'الـ command interpreter (الـ shell) وظيفته الأساسية إنه يستلم الأمر التالي من المستخدم وينفّذه. أحيانًا بيكون جواه كود كل أمر، وأحيانًا الأوامر بتكون مجرد أسماء برامج خارجية فإضافة أوامر جديدة مش بتحتاج تعديل في الـ shell. الاختيار (a) بيوصف طبقة الـ API، و (c) خدمة file system، مش الوظيفة الأساسية للـ shell.',
    },
    optionNotes: {
      a: { en: 'That is the API’s role, not the shell’s.', ar: 'ده دور الـ API مش الـ shell.' },
      b: { en: 'Correct: get the next command and execute it.', ar: 'صح: ياخد الأمر التالي من المستخدم وينفّذه.' },
      c: { en: 'File handling is a separate OS service.', ar: 'التعامل مع الملفات خدمة تانية منفصلة في الـ OS.' },
      d: { en: 'Incorrect, because (b) is the definition.', ar: 'غلط، لأن (b) هي التعريف بالظبط.' },
    },
    takeaway: {
      en: 'Command interpreter = read the next user command, then execute it.',
      ar: 'الـ command interpreter = يستلم الأمر التالي من المستخدم وينفّذه.',
    },
  },
  {
    id: 'c2-command-interpreter-2020',
    chapterId: 'chapter-2',
    sectionId: 'c2-services-interfaces',
    topic: 'Command interpreter',
    concept: 'Main function of the command interpreter (2020 option order)',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is the main function of the command interpreter?',
    options: [
      { id: 'a', text: 'to get and execute the next user-specified command' },
      { id: 'b', text: 'to provide the interface between the API and application program' },
      { id: 'c', text: 'to handle the files in operating system' },
      { id: 'd', text: 'none of the mentioned' },
    ],
    correct: 'a',
    sourceRefs: [
      {
        examId: 'final_2020',
        question: 'Q2.21',
        note: 'Same stem as Final 2024 Q1.40 with the options in a different order.',
      },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Same concept as the 2024 paper, but the options are reordered, so the answer is (a). The command interpreter obtains the next user-specified command and executes it.',
      ar: 'نفس فكرة ورقة 2024 بس ترتيب الاختيارات مختلف، فالإجابة هنا (a). الـ command interpreter بياخد الأمر التالي اللي حدده المستخدم وينفّذه.',
    },
    optionNotes: {
      a: { en: 'Correct in this ordering.', ar: 'صح بالترتيب ده.' },
      b: { en: 'Describes the API layer.', ar: 'ده وصف طبقة الـ API.' },
      c: { en: 'A file-system service, not the interpreter’s main job.', ar: 'خدمة file system، مش الوظيفة الأساسية للـ shell.' },
      d: { en: 'Incorrect, because (a) is the definition.', ar: 'غلط، لأن (a) هي التعريف.' },
    },
    takeaway: {
      en: 'Memorise the function, not the option letter.',
      ar: 'احفظ الوظيفة نفسها، مش حرف الاختيار.',
    },
  },

  // ───────────────────────── Section 2 · System calls & API ─────────────────────────
  {
    id: 'c2-syscall-caller-know-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-system-calls',
    topic: 'System-call implementation',
    concept: 'Information hiding via API and system-call interface',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'The caller need know everything about how the system call is implemented.',
    correct: false,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.12' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False — the exact opposite is true. The caller need know NOTHING about how the system call is implemented; it only needs to obey the API and understand what the OS will do as a result. Most OS interface details are hidden by the API.',
      ar: 'غلط، والعكس هو الصح. الـ caller مش محتاج يعرف أي حاجة (need know nothing) عن الـ system call اتعمل إزاي جوه الـ kernel. كفاية يمشي على الـ API ويفهم هيرجعله إيه، لأن الـ API بيخبّي معظم التفاصيل.',
    },
    optionNotes: {
      true: {
        en: 'Incorrect: the API hides internal kernel implementation details from the caller.',
        ar: 'غلط: الـ API بيخبّي تفاصيل التنفيذ عن المبرمج.',
      },
      false: {
        en: 'Correct: the caller need know nothing about how the system call is implemented.',
        ar: 'صح: الـ caller مش محتاج يعرف الـ system call اتعمل إزاي.',
      },
    },
    takeaway: {
      en: 'Caller need know NOTHING about system-call implementation — just follow the API.',
      ar: 'الـ caller مش محتاج يعرف التفاصيل اللي جوه، يمشي على الـ API وبس.',
    },
  },
  {
    id: 'c2-param-passing-three-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-system-calls',
    topic: 'System-call parameter passing',
    concept: 'Three general parameter-passing methods',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'There are three general methods to pass parameters to the operating system.',
    correct: true,
    sourceRefs: [{ examId: 'final_2019_fall', question: 'Q1.5' }],
    answerStatus: 'official-key',
    explanation: {
      en: 'True. The three general methods used to pass parameters to the OS are: (1) in registers, (2) in a block or table in memory with its address passed in a register (Linux, Solaris), and (3) pushed onto the stack by the program and popped off by the OS.',
      ar: 'صح. فيه 3 طرق نبعت بيها الـ parameters للـ OS: (1) في الـ registers، (2) في block أو table في الـ memory ونبعت عنوانه في register (Linux و Solaris)، (3) على الـ stack (البرنامج يعمل push والـ OS يعمل pop).',
    },
    optionNotes: {
      true: {
        en: 'Correct: registers, memory block/table (address in register), and stack.',
        ar: 'صح: الـ registers، والـ memory block/table، والـ stack.',
      },
      false: {
        en: 'Incorrect: exactly three general parameter-passing methods are defined.',
        ar: 'غلط: هما فعلًا 3 طرق مذكورين في الشرح.',
      },
    },
    takeaway: {
      en: 'Three parameter-passing methods: Registers · Memory block/table · Stack.',
      ar: '3 طرق للـ parameters: Registers و Memory block/table و Stack.',
    },
  },
  {
    id: 'c2-api-fill',
    chapterId: 'chapter-2',
    sectionId: 'c2-system-calls',
    topic: 'System calls',
    concept: 'Programs reach system calls through an API',
    difficulty: 'core',
    type: 'fill',
    origin: 'historical',
    prompt: 'System calls are mostly accessed by programs via {{1}} rather than direct system call use.',
    blanks: [
      {
        id: 'b1',
        label: 'Blank 1',
        accepted: [
          'API',
          'APIs',
          'an API',
          'the API',
          'application programming interface',
          'an application programming interface',
          'a high-level application programming interface',
          'high-level API',
        ],
      },
    ],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q1.6' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'System calls are mostly accessed by programs via a high-level Application Programming Interface (API) rather than direct system call use. The three most common APIs are Win32 (Windows), POSIX (UNIX, Linux, Mac OS X), and the Java API (JVM).',
      ar: 'البرامج غالبًا بتوصل للـ system calls عن طريق API بدل ما تناديها مباشرة. وأشهر 3 APIs هما Win32 (لـ Windows)، و POSIX (لـ UNIX و Linux و Mac OS X)، والـ Java API (لـ JVM).',
    },
    takeaway: {
      en: 'Program → API (Win32 / POSIX / Java) → system-call interface → kernel.',
      ar: 'المسار الكامل: `Program → API (Win32 / POSIX / Java) → system-call interface → kernel`.',
    },
    hint: {
      en: 'Win32 and POSIX are examples of this three-letter interface.',
      ar: 'Win32 و POSIX أمثلة على الواجهة دي اللي اختصارها 3 حروف.',
    },
  },
  {
    id: 'c2-system-calls-essay',
    chapterId: 'chapter-2',
    sectionId: 'c2-system-calls',
    topic: 'System calls and system programs',
    concept: 'Purpose of system calls and system programs; three parameter-passing methods',
    difficulty: 'stretch',
    type: 'short',
    origin: 'historical',
    prompt:
      'What is the purpose of system calls? What is the purpose of system programs? Describe the three methods for passing parameters needed by system calls.',
    parts: [
      {
        id: 'syscalls',
        label: { en: 'Purpose of system calls', ar: 'الـ system calls بتعمل إيه' },
      },
      {
        id: 'sysprograms',
        label: { en: 'Purpose of system programs', ar: 'الـ system programs بتعمل إيه' },
      },
      {
        id: 'params',
        label: { en: 'Three methods for passing parameters', ar: 'التلات طرق لتمرير الـ parameters' },
      },
    ],
    modelAnswer:
      '1. **System calls:** Provide the programming interface to OS services (mostly accessed via an API) so user programs can request work from the kernel.\n2. **System programs:** Provide a convenient environment for program development and execution (ranging from simple syscall interfaces to complex tools like compilers).\n3. **Three parameter-passing methods:**\n- **Registers:** Simplest method, but parameters may outnumber available registers.\n- **Block / table in memory:** Stored in memory and its address is passed in a register (used by Linux and Solaris).\n- **Stack:** Program pushes parameters onto the stack and the OS pops them off.\n- *(Block and stack do not limit the number or length of parameters.)*',
    rubric: [
      {
        id: 'syscalls-purpose',
        partId: 'syscalls',
        required: true,
        label: { en: 'System calls: programming interface to request OS services', ar: 'الـ system calls: الـ programming interface لخدمات الـ OS' },
        anyOf: ['interface', 'service*', 'kernel', 'request*'],
      },
      {
        id: 'sysprograms-purpose',
        partId: 'sysprograms',
        required: true,
        label: { en: 'System programs: convenient environment for development & execution', ar: 'الـ system programs: بيئة سهلة نكتب ونشغّل فيها البرامج' },
        anyOf: ['convenient', 'environment', 'development', 'execution', 'bundle*', 'basic functionalit*'],
      },
      {
        id: 'param-registers',
        partId: 'params',
        required: true,
        label: { en: 'Method 1: passing parameters in registers', ar: 'الطريقة 1: في الـ registers' },
        anyOf: ['register*'],
      },
      {
        id: 'param-block',
        partId: 'params',
        required: true,
        label: { en: 'Method 2: block or table in memory (address in register)', ar: 'الطريقة 2: block أو table في الـ memory وعنوانه في register' },
        anyOf: ['block*', 'table*', 'address'],
      },
      {
        id: 'param-stack',
        partId: 'params',
        required: true,
        label: { en: 'Method 3: stack (program pushes, OS pops)', ar: 'الطريقة 3: الـ stack (البرنامج push والـ OS pop)' },
        anyOf: ['stack', 'push*', 'pop*'],
      },
      {
        id: 'param-no-limit',
        partId: 'params',
        label: { en: 'Key detail: block & stack have no limit (or Linux/Solaris example)', ar: 'تفصيلة مهمة: الـ block والـ stack مفيش حد لعدد أو طول الـ parameters (أو مثال Linux/Solaris)' },
        anyOf: ['limit*', 'unlimited', 'linux', 'solaris'],
      },
    ],
    keywordGroups: [
      { label: 'system calls: interface to OS services', patterns: ['interface', 'service', 'kernel'] },
      { label: 'system programs: convenient environment', patterns: ['convenient', 'environment', 'development'] },
      { label: 'registers', patterns: ['register'] },
      { label: 'block / table in memory', patterns: ['table', 'block'] },
      { label: 'stack (push / pop)', patterns: ['stack', 'push', 'pop'] },
    ],
    passRatio: 0.8,
    sourceRefs: [
      { examId: 'final_2023', question: 'Q4' },
      {
        examId: 'final_nodate',
        question: 'Q4',
        note: 'Same question; the scan carries a student’s handwritten answer naming the three methods.',
      },
      {
        examId: 'final_2017',
        question: 'Q2',
        note: 'Identical stem to Final 2023 Q4 and Undated A Q4.',
      },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Answer in three short labelled bullets: (1) System calls = programming interface to OS services; (2) System programs = convenient environment for program development and execution; (3) Parameter passing = registers (limited), memory block/table with address in a register (Linux, Solaris), and stack push/pop — noting that block and stack do not limit parameter count or length.',
      ar: 'قسّم إجابتك لـ 3 نقط: (1) الـ system calls: الـ programming interface لخدمات الـ OS. (2) الـ system programs: بيئة سهلة نكتب ونشغّل فيها البرامج. (3) طرق الـ parameters: أولًا الـ registers (الأبسط بس عددها محدود)، ثانيًا block أو table في الـ memory وعنوانه في register (Linux و Solaris)، ثالثًا الـ stack (البرنامج يعمل push والـ OS يعمل pop). واختم بإن الـ block والـ stack مفيش فيهم حد لعدد أو طول الـ parameters.',
    },
    takeaway: {
      en: 'Three parts → three clean bullets: Syscalls (interface), Sysprograms (convenient environment), 3 Param methods (registers, block/table, stack).',
      ar: '3 أسئلة يعني 3 نقط: Syscalls (interface) · Sysprograms (بيئة سهلة) · 3 طرق للـ parameters (registers، block/table، stack).',
    },
  },

  // ───────────────────────── Section 3 · Types of system calls ─────────────────────────
  {
    id: 'c2-fork-create',
    chapterId: 'chapter-2',
    sectionId: 'c2-syscall-types',
    topic: 'Process-control system calls',
    concept: 'fork() creates a process in UNIX',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'In Unix, which system call creates the new process?',
    options: [
      { id: 'a', text: 'new' },
      { id: 'b', text: 'fork' },
      { id: 'c', text: 'create' },
      { id: 'd', text: 'none of the mentioned' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.39' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'In the process-control table, Windows CreateProcess() pairs with UNIX fork(). fork() creates a new process (a copy of the caller). “new” and “create” are not UNIX process-creation system calls. (Chapter 3 covers what the child inherits.)',
      ar: 'في جدول أوامر الـ process control، المقابل لـ `CreateProcess()` في Windows هو `fork()` في UNIX. دالة `fork()` بتنشئ process جديدة (نسخة من اللي نادتها)، أما `new` و `create` فمش system calls لإنشاء الـ processes في UNIX.',
    },
    optionNotes: {
      a: { en: 'Not a UNIX system call.', ar: 'مش system call في UNIX.' },
      b: { en: 'Correct: fork() creates a process.', ar: 'صح: `fork()` هي اللي بتنشئ process جديدة.' },
      c: { en: 'Not the UNIX name; Windows uses CreateProcess().', ar: 'مش الاسم في UNIX؛ Windows بيستخدم `CreateProcess()`.' },
      d: { en: 'Incorrect, fork is listed.', ar: 'غلط، لأن `fork` موجودة في الاختيارات.' },
    },
    takeaway: {
      en: 'UNIX process control: fork() · exit() · wait(). Windows: CreateProcess() · ExitProcess() · WaitForSingleObject().',
      ar: 'أوامر الـ process control في UNIX: `fork()` · `exit()` · `wait()`، وفي Windows: `CreateProcess()` · `ExitProcess()` · `WaitForSingleObject()`.',
    },
  },
  {
    id: 'c2-fork-create-2020',
    chapterId: 'chapter-2',
    sectionId: 'c2-syscall-types',
    topic: 'Process-control system calls',
    concept: 'fork() creates a process in UNIX (2020 option order)',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'In Unix, which system call creates the new process?',
    options: [
      { id: 'a', text: 'new' },
      { id: 'b', text: 'create' },
      { id: 'c', text: 'fork' },
      { id: 'd', text: 'none of the mentioned' },
    ],
    correct: 'c',
    sourceRefs: [
      {
        examId: 'final_2020',
        question: 'Q2.23',
        note: 'Same stem as Final 2024 Q1.39 with “create” and “fork” in swapped positions.',
      },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Same fact as the 2024 paper with the options reordered: fork() is the UNIX system call that creates a new process, so the answer here is (c).',
      ar: 'نفس معلومة ورقة 2024 لكن بترتيب اختيارات مختلف: `fork()` هي الـ system call في UNIX اللي بتنشئ process جديدة، فالإجابة هنا (c).',
    },
    optionNotes: {
      a: { en: 'Not a UNIX system call.', ar: 'مش system call في UNIX.' },
      b: { en: 'Not the UNIX name.', ar: 'مش الاسم في UNIX.' },
      c: { en: 'Correct in this ordering.', ar: 'صح بالترتيب ده.' },
      d: { en: 'Incorrect, fork is listed.', ar: 'غلط، لأن `fork` موجودة.' },
    },
    takeaway: {
      en: 'fork → create. Watch the option letters across papers.',
      ar: 'دالة `fork()` مسؤولة عن الإنشاء — ركّز في الكلمة مش في حرف الاختيار بين الأوراق.',
    },
  },
  {
    id: 'c2-fork-exit',
    chapterId: 'chapter-2',
    sectionId: 'c2-syscall-types',
    topic: 'Process-control system calls',
    concept: 'UNIX calls that create and terminate a process',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What are the system calls used to create and terminate a process in UNIX?',
    options: [
      { id: 'a', text: 'create() and terminate ()' },
      { id: 'b', text: 'fork() and exit()' },
      { id: 'c', text: 'spawn() and kill()' },
      { id: 'd', text: 'exec() and wait()' },
    ],
    correct: 'b',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.37' },
      { examId: 'final_nodate', question: 'Q2.37' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'UNIX process control is fork(), exit(), wait(). fork() creates and exit() terminates. exec() loads a new program into an existing process and wait() waits for a child — neither creates nor terminates. spawn()/kill() are not the pair in the table.',
      ar: 'أوامر الـ process control في UNIX هي `fork()` و `exit()` و `wait()`. دالة `fork()` بتنشئ process جديدة، و `exit()` بتنهيها. أما `exec()` فبتبدّل البرنامج جوه الـ process، و `wait()` بتستنى الـ child — ولا واحدة فيهم بتنشئ أو بتنهي. و `spawn()` / `kill()` مش الزوج المذكور في الجدول.',
    },
    optionNotes: {
      a: { en: 'Not the UNIX process calls in the Windows/UNIX table.', ar: 'مش أوامر UNIX اللي في جدول المقارنة.' },
      b: { en: 'Correct: fork() creates, exit() terminates.', ar: 'صح: `fork()` بتنشئ و `exit()` بتنهي.' },
      c: { en: 'Not the textbook pair; kill() sends a signal.', ar: 'مش زوج الكتاب؛ و `kill()` بتبعت signal.' },
      d: { en: 'exec() replaces the program; wait() waits.', ar: 'الـ `exec()` بتبدّل البرنامج، والـ `wait()` بتستنى الـ child.' },
    },
    takeaway: {
      en: 'fork → create, exit → terminate, wait → wait for a child.',
      ar: '`fork()` للإنشاء، و `exit()` للإنهاء، و `wait()` لانتظار الـ child.',
    },
  },
  {
    id: 'c2-ipc-models-mcq',
    chapterId: 'chapter-2',
    sectionId: 'c2-syscall-types',
    topic: 'Communications system calls',
    concept: 'The two models of interprocess communication',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What are the two models of Interprocess communication (IPC)?',
    options: [
      { id: 'a', text: 'Shared memory and message passing' },
      { id: 'b', text: 'Message queue and pipe' },
      { id: 'c', text: 'Semaphore and mutex' },
      { id: 'd', text: 'Signal and socket' },
    ],
    correct: 'a',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.38' },
      { examId: 'final_nodate', question: 'Q2.38' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Both models appear in OS services (communications) and communications system calls: shared memory and message passing. Pipes and message queues are implementations; semaphores and mutexes are synchronization tools; signals and sockets are mechanisms, not the two fundamental models. (Chapter 3 studies IPC in depth.)',
      ar: 'الموديلين الأساسيين للـ IPC هما **الـ shared memory** و **الـ message passing**. أما الـ pipes والـ message queues فدي طرق تنفيذ، والـ semaphores والـ mutexes أدوات synchronization، والـ signals والـ sockets طرق تواصل بس مش الموديلين الأساسيين.',
    },
    optionNotes: {
      a: { en: 'Correct: the two fundamental models.', ar: 'صح: دول الموديلين الأساسيين للـ IPC.' },
      b: { en: 'Specific mechanisms, not the two models.', ar: 'دي طرق تنفيذ، مش الموديلين.' },
      c: { en: 'Synchronization tools.', ar: 'أدوات synchronization.' },
      d: { en: 'Mechanisms, not the two models.', ar: 'دي طرق تواصل، مش الموديلين.' },
    },
    takeaway: {
      en: 'IPC models: shared memory · message passing.',
      ar: 'موديلات الـ IPC الأساسية: shared memory و message passing.',
    },
  },
  {
    id: 'c2-ipc-models-fill',
    chapterId: 'chapter-2',
    sectionId: 'c2-syscall-types',
    topic: 'Communications system calls',
    concept: 'Shared memory as one of the two IPC models',
    difficulty: 'core',
    type: 'fill',
    origin: 'historical',
    prompt: '{{1}} and message passing are two basic models for inter-process communication (IPC).',
    blanks: [
      {
        id: 'b1',
        label: 'Blank 1',
        accepted: ['shared memory', 'shared-memory', 'the shared memory', 'shared memory model', 'shared-memory model'],
      },
    ],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q1.8' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The missing model is shared memory. In the shared-memory model processes create and gain access to shared memory regions; in message passing they send and receive messages moved by the OS.',
      ar: 'الموديل الناقص هو الـ shared memory. فيه الـ processes بتعمل منطقة memory مشتركة وتوصلها على طول، أما في الـ message passing فبتبعت لبعض رسايل بـ `send` و `receive` والـ OS هو اللي بينقلها.',
    },
    takeaway: {
      en: 'Shared memory = a common region; message passing = the OS moves messages.',
      ar: 'الـ shared memory = منطقة memory مشتركة، والـ message passing = الـ OS بينقل الرسايل.',
    },
  },
  {
    id: 'c2-ipc-operations-2024',
    chapterId: 'chapter-2',
    sectionId: 'c2-syscall-types',
    topic: 'Communications system calls',
    concept: 'The two message-passing operations',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'Which of the following two operations are provided by the IPC facility?',
    options: [
      { id: 'a', text: 'write & send a message' },
      { id: 'b', text: 'send & receive a message' },
      { id: 'c', text: 'send & read a message' },
      { id: 'd', text: 'receive & read a message' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.49' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'In the message-passing model, processes send and receive messages to a host name or process name. The two operations are send and receive. “Write” and “read” are file/device operations, not the message-passing pair. (Chapter 3 develops the IPC facility further.)',
      ar: 'في أوامر الـ communications بموديل الـ message passing، الـ processes بتبعت وتستقبل رسايل باستخدام اسم الجهاز (host name) أو اسم الـ process. العمليتين الأساسيتين هما `send` و `receive`. أما `write` و `read` فدي عمليات ملفات وأجهزة، مش زوج الـ message passing.',
    },
    optionNotes: {
      a: { en: 'write is a file/device operation.', ar: '`write` عملية ملفات أو أجهزة.' },
      b: { en: 'Correct: send and receive.', ar: 'صح: `send` و `receive`.' },
      c: { en: 'read is a file/device operation.', ar: '`read` عملية ملفات أو أجهزة.' },
      d: { en: 'read is a file/device operation.', ar: '`read` عملية ملفات أو أجهزة.' },
    },
    takeaway: {
      en: 'Message passing = send() + receive().',
      ar: 'الـ message passing قايم على عمليتين: `send()` و `receive()`.',
    },
  },
  {
    id: 'c2-ipc-operations-2020',
    chapterId: 'chapter-2',
    sectionId: 'c2-syscall-types',
    topic: 'Communications system calls',
    concept: 'The two message-passing operations (2020 options)',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'Which of the following two operations are provided by the IPC facility?',
    options: [
      { id: 'a', text: 'write & delete message' },
      { id: 'b', text: 'delete & receive message' },
      { id: 'c', text: 'send & delete message' },
      { id: 'd', text: 'receive & send message' },
    ],
    correct: 'd',
    sourceRefs: [
      {
        examId: 'final_2020',
        question: 'Q2.33',
        note: 'Same stem as Final 2024 Q1.49 but with a different option set.',
      },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The only option that pairs the two message-passing operations is (d), receive & send. “Delete” and “write” are not message-passing operations.',
      ar: 'الاختيار الوحيد اللي بيجمع عمليتين الـ message passing هو (d): `receive & send`. أما `delete` و `write` فمش من عمليات الـ message passing.',
    },
    optionNotes: {
      a: { en: 'Neither is a message-passing operation.', ar: 'ولا واحدة فيهم عملية message passing.' },
      b: { en: 'delete is not a message-passing operation.', ar: '`delete` مش عملية message passing.' },
      c: { en: 'delete is not a message-passing operation.', ar: '`delete` مش عملية message passing.' },
      d: { en: 'Correct: receive and send.', ar: 'صح: `receive` و `send`.' },
    },
    takeaway: {
      en: 'Look for the send/receive pair whatever order it is printed in.',
      ar: 'دوّر على زوج `send` و `receive` أيًا كان ترتيبه في الاختيارات.',
    },
  },

  // ─────────────────── Section 4 · System programs, design & implementation ───────────────────
  {
    id: 'c2-system-programs-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-programs-design',
    topic: 'System programs',
    concept: 'System programs range from thin interfaces to complex tools',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Some system programs are simply user interfaces to system calls; others are considerably more complex.',
    correct: true,
    sourceRefs: [
      { examId: 'final_2020', question: 'Q1.8' },
      {
        examId: 'final_2017',
        question: 'Q1.3',
        note: 'Printed as “Some of system programs…”; otherwise verbatim match with Final 2020 Q1.8.',
      },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. A simple utility like copying or listing files is little more than a user interface over a system call, whereas compilers, assemblers, debuggers, and linkers are considerably more complex system programs.',
      ar: 'صح. فيه system programs مجرد واجهة بسيطة لـ system calls (زي أوامر نسخ وعرض الملفات)، وفيه حاجات كبيرة ومعقدة زي الـ compilers والـ debuggers والـ linkers.',
    },
    optionNotes: {
      true: { en: 'Correct: system programs span thin wrappers to complex tools.', ar: 'صح: من حاجات بسيطة لحد حاجات معقدة.' },
      false: { en: 'Incorrect: contradicts the textbook definition of system programs.', ar: 'غلط: عكس تعريف الـ system programs.' },
    },
    takeaway: {
      en: 'System programs: a convenient environment for development and execution — from thin wrappers to complex tools.',
      ar: 'الـ system programs: بيئة سهلة نكتب ونشغّل فيها البرامج، من واجهات بسيطة لـ system calls لحد أدوات معقدة جدًا.',
    },
  },
  {
    id: 'c2-sysprograms-user-view-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-programs-design',
    topic: 'System programs',
    concept: 'Most users’ view of the OS is defined by system programs',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'The view most users see of the operating system is defined by system programs rather than system calls.',
    correct: true,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.11' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. Everyday users interact with file utilities, shells, text editors, browsers, and status tools — so most users’ view of the OS is defined by system programs, not by the underlying system calls.',
      ar: 'صح. أغلب المستخدمين بيتعاملوا مع أدوات الملفات والـ shells والـ editors والـ browsers، فشكل الـ OS عندهم هو الـ system programs، مش الـ system calls نفسها.',
    },
    optionNotes: {
      true: { en: 'Correct: users see system programs rather than raw system calls.', ar: 'صح: المستخدم بيشوف الـ OS من خلال الـ system programs.' },
      false: { en: 'Incorrect: raw system calls are hidden beneath system programs and APIs.', ar: 'غلط: المستخدم العادي مابيشوفش الـ system calls.' },
    },
    takeaway: {
      en: 'Most users’ view of the OS = system programs (not actual system calls).',
      ar: 'شكل الـ OS عند أغلب المستخدمين = الـ system programs، مش الـ system calls.',
    },
  },
  {
    id: 'c2-policy-mechanism-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-programs-design',
    topic: 'OS design and implementation',
    concept: 'Policy (what) vs Mechanism (how)',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Policies determine how to do something, but mechanisms decide what will be done.',
    correct: false,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.13' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False — the two terms are swapped! Mechanisms determine HOW to do something, whereas policies decide WHAT will be done (e.g., the timer is a mechanism; deciding how long to set it is a policy).',
      ar: 'غلط، الاتنين متبدّلين! الـ mechanism بيقول إزاي (HOW) نعمل الحاجة، والـ policy بتقول إيه (WHAT) اللي هيتعمل (زي الـ timer كـ mechanism، ومدته كـ policy).',
    },
    optionNotes: {
      true: { en: 'Incorrect: it swaps Policy and Mechanism.', ar: 'غلط: الجملة بدّلت الـ policy مع الـ mechanism.' },
      false: { en: 'Correct: Policy = WHAT, Mechanism = HOW.', ar: 'صح: الـ Policy = إيه (WHAT)، والـ Mechanism = إزاي (HOW).' },
    },
    takeaway: {
      en: 'Policy = WHAT will be done · Mechanism = HOW to do it.',
      ar: 'الـ Policy = هنعمل إيه · الـ Mechanism = هنعمله إزاي.',
    },
  },
  {
    id: 'c2-policy-mechanism-benefit',
    chapterId: 'chapter-2',
    sectionId: 'c2-programs-design',
    topic: 'OS design and implementation',
    concept: 'Benefit of separating policy from mechanism',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt:
      'In the context of operating system design, what is the primary benefit of separating policy from mechanism?',
    options: [
      { id: 'a', text: 'It simplifies the implementation of the operating system.' },
      { id: 'b', text: 'It allows for maximum flexibility if policy decisions need to be changed later.' },
      { id: 'c', text: 'It reduces the need for system calls.' },
      { id: 'd', text: 'It improves the performance of the operating system.' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.55' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Separating policy from mechanism allows maximum flexibility if policy decisions are to be changed later, because changing a policy requires no change to the underlying mechanism. Simplicity, fewer system calls, and raw speed are not the stated primary benefit.',
      ar: 'لما نفصل الـ policy (هنعمل إيه) عن الـ mechanism (هنعمله إزاي) بناخد أقصى مرونة (maximum flexibility): لو قرارات الـ policy اتغيرت بعدين مش هنحتاج نغيّر الـ mechanism. أما التبسيط وتقليل الـ system calls والسرعة فمش هما الفايدة الأساسية المذكورة.',
    },
    optionNotes: {
      a: { en: 'Not the stated benefit.', ar: 'مش الفايدة الأساسية المذكورة.' },
      b: { en: 'Correct: flexibility when policies change.', ar: 'صح: أقصى مرونة لما الـ policies تتغير.' },
      c: { en: 'Unrelated to system calls.', ar: 'مالهاش علاقة بالـ system calls.' },
      d: { en: 'Not the stated benefit.', ar: 'مش الفايدة الأساسية المذكورة.' },
    },
    takeaway: {
      en: 'Separation of policy and mechanism buys maximum flexibility.',
      ar: 'فصل الـ policy عن الـ mechanism بيدّيك أقصى مرونة (maximum flexibility).',
    },
  },
  {
    id: 'c2-syscalls-vs-sysprograms-essay',
    chapterId: 'chapter-2',
    sectionId: 'c2-programs-design',
    topic: 'System calls vs system programs',
    concept: 'Distinguishing system calls from system programs',
    difficulty: 'core',
    type: 'short',
    origin: 'historical',
    prompt: 'Explain the difference between System calls and System programs.',
    parts: [
      {
        id: 'syscalls',
        label: { en: 'System calls', ar: 'الـ System calls' },
      },
      {
        id: 'sysprograms',
        label: { en: 'System programs', ar: 'الـ System programs' },
      },
    ],
    modelAnswer:
      '- **System calls:** Provide the programming interface allowing user-level processes to request OS services (mostly accessed via a high-level API).\n- **System programs:** Bundles of useful system calls that provide a convenient environment and basic functionality for program development and execution so users do not need to write their own programs for common tasks.',
    rubric: [
      {
        id: 'syscalls-def',
        partId: 'syscalls',
        required: true,
        label: { en: 'System calls: programming interface to request OS services', ar: 'الـ system calls: الـ programming interface اللي بنطلب بيها خدمات الـ OS' },
        anyOf: ['interface', 'request*', 'service*', 'api', 'kernel'],
      },
      {
        id: 'sysprograms-def',
        partId: 'sysprograms',
        required: true,
        label: { en: 'System programs: bundles of syscalls / convenient environment for common tasks', ar: 'الـ system programs: مجموعات جاهزة من الـ system calls / بيئة سهلة نكتب ونشغّل فيها البرامج' },
        anyOf: ['convenient', 'environment', 'bundle*', 'basic functionalit*', 'development', 'execution', 'common problem*', 'common task*', 'user interface*'],
      },
    ],
    keywordGroups: [
      { label: 'system calls: interface to request OS services', patterns: ['interface', 'service', 'request'] },
      { label: 'system programs: convenient environment / bundles of syscalls', patterns: ['convenient', 'environment', 'bundle', 'functionality'] },
    ],
    passRatio: 1,
    sourceRefs: [
      { examId: 'final_2015', question: 'Q3b' },
      { examId: 'final_2019_spring', question: 'Q2b' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'Keep it crisp in two bullets: (1) System calls are the programming interface allowing user-level processes to request OS services; (2) System programs are bundles of useful system calls that provide a convenient environment and basic functionality for program development and execution so users do not write programs for common problems.',
      ar: 'اكتبها في نقطتين للدرجة الكاملة: (1) الـ system calls هي الـ programming interface اللي الـ user processes بتطلب بيها خدمات الـ OS. (2) الـ system programs هي مجموعات جاهزة من الـ system calls، بتدّيك بيئة سهلة وأدوات أساسية تكتب وتشغّل بيها البرامج بدل ما تعملها بنفسك.',
    },
    takeaway: {
      en: 'System calls = programmatic interface to OS services; System programs = ready-made tools/bundles built on top of them.',
      ar: 'الـ system calls = programming interface لخدمات الـ OS، والـ system programs = أدوات جاهزة مبنية فوقها.',
    },
  },
  {
    id: 'c2-policy-vs-mechanism-essay',
    chapterId: 'chapter-2',
    sectionId: 'c2-programs-design',
    topic: 'OS design and implementation',
    concept: 'Design policy vs design mechanism, timer example, and flexibility',
    difficulty: 'core',
    type: 'short',
    origin: 'historical',
    prompt: 'Explain the difference between Design policy and Design mechanism.',
    modelAnswer:
      '- **Policy vs Mechanism:** **Policy** decides **what** will be done; **Mechanism** determines **how** to do it.\n- **Example:** The **timer** construct is a mechanism for CPU protection, while deciding **how long** to set the timer for a user is a policy decision.\n- **Benefit:** Separating them gives **maximum flexibility** if policy decisions need to change later without rewriting the mechanism.',
    rubric: [
      {
        id: 'policy-what',
        required: true,
        label: { en: 'Policy decides WHAT will be done', ar: 'الـ Policy بتقول هنعمل إيه (WHAT)' },
        allOf: [['polic*'], ['what', 'goal*', 'decision*', 'rule*']],
        forbid: [
          'policy how',
          'policy is how',
          'policy determines how',
          'policy decides how',
          'policies how',
          'policies determine how',
          'policies decide how',
        ],
      },
      {
        id: 'mechanism-how',
        required: true,
        label: { en: 'Mechanism determines HOW to do something', ar: 'الـ Mechanism بيقول هنعمله إزاي (HOW)' },
        allOf: [['mechanism*'], ['how', 'implement*', 'way', 'method*']],
        forbid: [
          'mechanism what',
          'mechanism is what',
          'mechanism determines what',
          'mechanism decides what',
          'mechanisms what',
          'mechanisms determine what',
          'mechanisms decide what',
        ],
      },
      {
        id: 'benefit-flex',
        label: { en: 'Separation provides maximum flexibility for later policy changes', ar: 'الفصل بيدّي أقصى مرونة لو الـ policy اتغيرت بعدين' },
        anyOf: ['flexib*', 'change*', 'later', 'independ*'],
      },
      {
        id: 'timer-example',
        label: { en: 'Concrete example (e.g., timer mechanism vs timer length policy)', ar: 'مثال واضح (زي الـ timer كـ mechanism ومدته كـ policy)' },
        anyOf: ['timer', 'how long', 'cpu protection', 'priority', 'schedul*'],
      },
    ],
    keywordGroups: [
      { label: 'policy = what', patterns: ['policy', 'what'] },
      { label: 'mechanism = how', patterns: ['mechanism', 'how'] },
      { label: 'flexibility', patterns: ['flexib'] },
      { label: 'timer example', patterns: ['timer'] },
    ],
    passRatio: 0.75,
    sourceRefs: [
      { examId: 'final_2015', question: 'Q3c' },
      { examId: 'final_2019_spring', question: 'Q2c' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'State three crisp points for full marks: (1) Policy decides WHAT will be done while Mechanism determines HOW to do it; (2) Timer construct = mechanism for CPU protection, how long to set the timer = policy decision; (3) Separating them gives maximum flexibility if policies change later.',
      ar: 'للدرجة الكاملة اكتب 3 نقط: (1) الـ Policy بتقول هنعمل إيه (WHAT) والـ Mechanism بيقول هنعمله إزاي (HOW). (2) مثال: الـ timer نفسه mechanism بيحمي الـ CPU، ومدته لكل مستخدم policy. (3) الفايدة: أقصى مرونة (maximum flexibility) لو قرارات الـ policy اتغيرت بعدين.',
    },
    takeaway: {
      en: 'Policy = WHAT · Mechanism = HOW · Example = timer vs duration · Benefit = maximum flexibility.',
      ar: 'الـ Policy = إيه · الـ Mechanism = إزاي · المثال = الـ timer ومدته · الفايدة = أقصى مرونة.',
    },
  },

  // ───────────────────────── Section 5 · OS structures ─────────────────────────
  {
    id: 'c2-layered-no-interact-tf',
    chapterId: 'chapter-2',
    sectionId: 'c2-structures',
    topic: 'Operating-system structure',
    concept: 'Layers interact downward using lower-layer services',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'In layer structured approach of operating system, it is divided into a number of layers that doesn’t interact with each other.',
    correct: false,
    sourceRefs: [
      { examId: 'final_2015', question: 'Q1.7' },
      { examId: 'final_2019_spring', question: 'Q1.7' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'False. Each layer is built on top of lower layers and explicitly interacts downward — using functions (operations) and services of lower-level layers (from Layer N user interface down to Layer 0 hardware).',
      ar: 'غلط. في الـ layered approach كل layer مبنية فوق اللي تحتها، وبتستخدم الـ functions والـ services بتاعة الـ layers اللي تحتها بس (من Layer N لحد Layer 0).',
    },
    optionNotes: {
      true: { en: 'Incorrect: isolated non-interacting layers could never deliver services from hardware up to the user.', ar: 'غلط: لو الـ layers مش بتكلم بعض النظام مش هيعرف يقدم خدماته.' },
      false: { en: 'Correct: layers interact strictly downward with lower layers.', ar: 'صح: كل layer بتتعامل مع اللي تحتها.' },
    },
    takeaway: {
      en: 'Layered OS layers DO interact — strictly downward with lower-level layers.',
      ar: 'في الـ layered OS كل layer بتستخدم اللي تحتها بس.',
    },
  },
  {
    id: 'c2-layered-2024',
    chapterId: 'chapter-2',
    sectionId: 'c2-structures',
    topic: 'Operating-system structure',
    concept: 'Layered approach: layer 0 hardware, layer N user interface',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'In the layered approach of Operating Systems',
    options: [
      { id: 'a', text: 'Bottom Layer (0) is the User interface' },
      { id: 'b', text: 'Topmost Layer (N) is the User interface' },
      { id: 'c', text: 'Bottom Layer (N) is the hardware' },
      { id: 'd', text: 'Topmost Layer (N) is the hardware' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.54' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The bottom layer (layer 0) is the hardware; the highest (layer N) is the user interface. Each layer uses functions and services of only lower-level layers. The other options swap the ends or misnumber the bottom.',
      ar: 'في الـ layered approach، الـ layer اللي تحت خالص (layer 0) هي الـ hardware، واللي فوق خالص (layer N) هي الـ user interface، وكل layer بتستخدم اللي تحتها بس. باقي الاختيارات بتبدّل الطرفين أو بتغلط في رقم الـ layer اللي تحت.',
    },
    optionNotes: {
      a: { en: 'Layer 0 is the hardware.', ar: 'الـ layer 0 هي الـ hardware.' },
      b: { en: 'Correct.', ar: 'صح.' },
      c: { en: 'The bottom is layer 0, not N.', ar: 'اللي تحت خالص هي layer 0 مش N.' },
      d: { en: 'The top is the user interface.', ar: 'اللي فوق خالص هي الـ user interface.' },
    },
    takeaway: {
      en: 'Layer 0 = hardware (bottom). Layer N = user interface (top).',
      ar: 'الـ `Layer 0` هي الـ hardware (تحت)، والـ `Layer N` هي الـ user interface (فوق).',
    },
  },
  {
    id: 'c2-layered-2020',
    chapterId: 'chapter-2',
    sectionId: 'c2-structures',
    topic: 'Operating-system structure',
    concept: 'Layered approach (2020 wording)',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'In the layered approach of Operating Systems ______',
    options: [
      { id: 'a', text: 'Bottom Layer(0) is the User interface' },
      { id: 'b', text: 'Highest Layer(N) is the User interface' },
      { id: 'c', text: 'Bottom Layer(N) is the hardware' },
      { id: 'd', text: 'Highest Layer(N) is the hardware' },
    ],
    correct: 'b',
    sourceRefs: [
      {
        examId: 'final_2020',
        question: 'Q2.41',
        note: 'Same concept as Final 2024 Q1.54, printed with “Highest” instead of “Topmost”.',
      },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Same fact as the 2024 version: the highest layer (N) is the user interface and layer 0 is the hardware.',
      ar: 'نفس معلومة نسخة 2024: اللي فوق خالص (layer N) هي الـ user interface، واللي تحت خالص (layer 0) هي الـ hardware.',
    },
    optionNotes: {
      a: { en: 'Layer 0 is the hardware.', ar: 'الـ layer 0 هي الـ hardware.' },
      b: { en: 'Correct.', ar: 'صح.' },
      c: { en: 'The bottom is layer 0.', ar: 'اللي تحت خالص هي layer 0.' },
      d: { en: 'The highest layer is the user interface.', ar: 'اللي فوق خالص هي الـ user interface.' },
    },
    takeaway: {
      en: 'Hardware sits at the centre/bottom; the user interface is the outermost/top layer.',
      ar: 'الـ hardware في النص (تحت)، والـ user interface هي الـ layer اللي برّه (فوق).',
    },
  },
  {
    id: 'c2-hybrid',
    chapterId: 'chapter-2',
    sectionId: 'c2-structures',
    topic: 'Hybrid systems',
    concept: 'Modern operating systems combine structures',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt:
      'Which of the following operating systems is an example of a hybrid system that combines multiple approaches to address performance, security, and usability needs?',
    options: [
      { id: 'a', text: 'MAC OS' },
      { id: 'b', text: 'Linux' },
      { id: 'c', text: 'Windows' },
      { id: 'd', text: 'All of the above' },
    ],
    correct: 'd',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.56' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'All three are hybrid systems: Linux (and Solaris) combine monolithic kernels with loadable modules; Windows is mostly monolithic plus a microkernel for subsystem personalities; Mac OS X is hybrid and layered (Aqua + Cocoa over Mach, BSD, I/O Kit, and kernel extensions). So “All of the above”.',
      ar: 'التلاتة أنظمة hybrid: Linux (مع Solaris) بيجمع بين الـ monolithic والـ modular؛ و Windows أغلبه monolithic مع microkernel لـ subsystem personalities؛ و Mac OS X بيجمع بين الـ hybrid والـ layered (Aqua و Cocoa فوق Mach و BSD و I/O Kit والـ kernel extensions). يبقى الإجابة “All of the above”.',
    },
    optionNotes: {
      a: { en: 'True, but not the only one.', ar: 'صح، بس مش الوحيد.' },
      b: { en: 'True, but not the only one.', ar: 'صح، بس مش الوحيد.' },
      c: { en: 'True, but not the only one.', ar: 'صح، بس مش الوحيد.' },
      d: { en: 'Correct: all three are hybrids.', ar: 'صح: التلاتة أنظمة hybrid.' },
    },
    takeaway: {
      en: 'Most modern OSs are not one pure model.',
      ar: 'معظم أنظمة التشغيل الحديثة hybrid ومش بتلتزم بموديل واحد نقي.',
    },
  },
  {
    id: 's1-kernel-not-true',
    chapterId: 'chapter-2',
    sectionId: 'c2-structures',
    topic: 'Loadable kernel modules',
    concept: 'Kernel modularity and dynamic loading',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'Which one of the following is not true?',
    options: [
      { id: 'a', text: 'The kernel is the program that constitutes the central core of the operating system.' },
      { id: 'b', text: 'The kernel is the first part of the operating system to load into memory during booting.' },
      {
        id: 'c',
        text: 'The kernel is made of various modules which cannot be loaded into the running operating system.',
      },
      { id: 'd', text: 'The kernel remains in the memory during the entire computer session.' },
    ],
    correct: 'c',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.31' },
      { examId: 'final_nodate', question: 'Q2.31' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Option (c) is false. Modern kernels (Linux, Solaris) use loadable kernel modules that can be dynamically inserted and removed while the system is running over known interfaces. The other three statements describe the kernel correctly: it is the central core, it is loaded during boot, and it stays resident.',
      ar: 'الجملة الغلط هي (c). الأنظمة الحديثة (زي Linux و Solaris) فيها loadable kernel modules بتتحمّل وتتشال والنظام شغّال. أما باقي الجمل فصح: الـ kernel هو البرنامج الأساسي، بيتحمّل وقت الـ boot، وبيفضل موجود (resident) في الـ memory طول ما الجهاز شغّال.',
    },
    optionNotes: {
      a: { en: 'True. The kernel is the core program that manages the system.', ar: 'صح: الـ kernel هو البرنامج الأساسي اللي بيدير النظام.' },
      b: { en: 'True. The bootstrap loads the kernel early in the boot sequence.', ar: 'صح: الـ bootstrap بيحمّل الـ kernel في بداية عملية الـ boot.' },
      c: {
        en: 'False — this is the exception. Loadable kernel modules can be dynamically loaded into a running kernel.',
        ar: 'غلط: الـ loadable kernel modules بتقدر تتحمّل ديناميكيًا والـ kernel شغّال عادي.',
      },
      d: { en: 'True. The kernel remains memory-resident while the computer is running.', ar: 'صح: الـ kernel بيفضل موجود في الـ memory طول ما الجهاز شغّال.' },
    },
    takeaway: {
      en: 'Loadable kernel modules can be dynamically loaded into a running kernel — statements saying they cannot are false.',
      ar: 'الـ loadable kernel modules بتتحمّل والـ kernel شغّال، وأي جملة بتنفي ده غلط.',
    },
    hint: { en: 'Think about Linux/Solaris loadable kernel modules and device drivers.', ar: 'افتكر الـ loadable kernel modules والـ device drivers في Linux و Solaris.' },
  },
  {
    id: 'c2-os-structures-essay',
    chapterId: 'chapter-2',
    sectionId: 'c2-structures',
    topic: 'Operating-system structures',
    concept: 'Five OS structures: Simple, Layered, Microkernels, Modules, Hybrid',
    difficulty: 'stretch',
    type: 'short',
    origin: 'historical',
    prompt:
      'A common approach to handle the complexity of the modern operating systems is to partition their task into small components, or modules. Explain the different structures of operating systems.',
    modelAnswer:
      '1. **Simple Structure:** No well-defined structure; started small and limited and grew beyond its original scope (e.g., **MS-DOS**).\n2. **Layered Approach:** OS is divided into layers — **Layer 0 = hardware**, **Layer N = user interface**; each layer uses only lower-level layers.\n3. **Microkernels:** Moves nonessential components from the kernel to **user space**, leaving a small kernel with minimal process/memory management and **message passing** communication.\n4. **Modules (Loadable Kernel Modules):** Core kernel plus dynamically loadable modules with defined interfaces — more flexible than layers (any module can call any other) and faster than microkernels (no message-passing overhead).\n5. **Hybrid Systems:** Combines multiple structures to balance **performance, security, and usability** (e.g., Linux, Windows, Mac OS X).',
    rubric: [
      {
        id: 'struct-simple',
        required: true,
        label: { en: 'Simple Structure (no well-defined structure, e.g. MS-DOS)', ar: 'الـ Simple Structure (مش متقسّم كويس، زي MS-DOS)' },
        anyOf: ['simple', 'ms dos', 'msdos', 'monolithic'],
      },
      {
        id: 'struct-layered',
        required: true,
        label: { en: 'Layered Approach (Layer 0 hardware → Layer N user interface)', ar: 'الـ Layered Approach (الـ Layer 0 هي الـ hardware، والـ Layer N هي الـ user interface)' },
        allOf: [['layer*'], ['hardware', 'user interface', 'lower', 'bottom', 'top', '0']],
      },
      {
        id: 'struct-microkernel',
        required: true,
        label: { en: 'Microkernels (nonessential in user space, minimal kernel + IPC)', ar: 'الـ Microkernels (الحاجات غير الأساسية في الـ user space + kernel صغير و message passing)' },
        allOf: [
          ['microkernel*', 'micro kernel*'],
          ['nonessential', 'user space', 'user level', 'small*', 'minimal', 'message passing', 'ipc'],
        ],
      },
      {
        id: 'struct-modules',
        required: true,
        label: { en: 'Modules / LKM (flexible interfaces, no message passing)', ar: 'الـ Modules / LKM (أجزاء بتتحمّل وقت الحاجة، أمرن من الـ layers وأسرع من الـ microkernel)' },
        allOf: [
          ['module*', 'lkm'],
          ['loadable', 'flexible', 'any module', 'no message passing', 'interface*', 'solaris', 'linux', 'dynamic*', 'core'],
        ],
      },
      {
        id: 'struct-hybrid',
        required: true,
        label: { en: 'Hybrid Systems (combines approaches for performance, security, usability)', ar: 'الـ Hybrid Systems (بيجمع أكتر من structure عشان الأداء والأمان وسهولة الاستخدام)' },
        allOf: [
          ['hybrid'],
          ['combin*', 'multiple', 'approach*', 'structure*', 'performance', 'security', 'usability', 'windows', 'mac', 'linux'],
        ],
      },
    ],
    keywordGroups: [
      { label: 'simple structure (MS-DOS)', patterns: ['simple', 'ms-dos', 'dos'] },
      { label: 'layered approach (layer 0 .. N)', patterns: ['layer'] },
      { label: 'microkernels (user space / message passing)', patterns: ['microkernel', 'user space', 'message passing'] },
      { label: 'modules (loadable kernel modules)', patterns: ['module', 'loadable'] },
      { label: 'hybrid systems', patterns: ['hybrid', 'combine'] },
    ],
    passRatio: 1,
    sourceRefs: [
      { examId: 'final_2019_spring', question: 'Q3', note: 'Official typed answer key covers all five structures.' },
      { examId: 'final_2019_fall', question: 'Q3', note: 'Identical prompt and official typed answer key to Final 2019 Spring Q3.' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'Cover all five OS structures cleanly in five short numbered points: (1) Simple (no well-defined structure, e.g., MS-DOS); (2) Layered (Layer 0 = hardware, Layer N = UI); (3) Microkernels (moves nonessential services to user space; minimal kernel + message passing); (4) Modules (loadable kernel modules — flexible like any-to-any calls, efficient without message passing); (5) Hybrid (combines models for performance, security, usability — Linux, Windows, Mac OS X).',
      ar: 'للدرجة الكاملة اكتب الـ 5 structures في 5 نقط: (1) Simple (مش متقسّم كويس، زي MS-DOS). (2) Layered (من Layer 0 الـ hardware لحد Layer N الـ user interface). (3) Microkernels (الحاجات غير الأساسية في الـ user space، و kernel صغير، و message passing). (4) Modules (أجزاء بتتحمّل وقت الحاجة، أمرن من الـ layers وأسرع من الـ microkernel). (5) Hybrid (بيجمع أكتر من structure عشان الأداء والأمان وسهولة الاستخدام، زي Linux و Windows و Mac OS X).',
    },
    takeaway: {
      en: 'Five structures mnemonic: Simple · Layered · Microkernel · Modules · Hybrid.',
      ar: 'الـ 5 structures بالترتيب: Simple · Layered · Microkernel · Modules · Hybrid.',
    },
  },

  // ───────────────────────── Section 6 · Debugging & boot ─────────────────────────
  {
    id: 'c2-sysgen-short',
    chapterId: 'chapter-2',
    sectionId: 'c2-debug-boot',
    topic: 'Operating-system generation',
    concept: 'SYSGEN configures and builds a hardware-specific kernel',
    difficulty: 'core',
    type: 'short',
    origin: 'historical',
    prompt: 'What does the term SYSGEN refer to?',
    modelAnswer:
      '- **SYSGEN** stands for **System Generation** (Operating System Generation).\n- It is a program that gathers the **specific hardware configuration** of a computer site (CPU, memory, devices, options) to build a **system-specific kernel**, generating **more efficient code** than one general-purpose kernel.',
    rubric: [
      {
        id: 'sysgen-name',
        required: true,
        label: { en: 'SYSGEN = System Generation (OS Generation)', ar: 'الـ SYSGEN اختصار System Generation' },
        anyOf: ['system generation', 'operating system generation', 'os generation', 'generat*'],
      },
      {
        id: 'sysgen-hw-config',
        required: true,
        label: { en: 'Reads specific hardware configuration to build/configure a site-specific kernel', ar: 'بيقرا مواصفات الـ hardware بتاع الجهاز ويبني kernel مناسب ليه' },
        anyOf: ['hardware', 'configur*', 'specific', 'site', 'machine*', 'kernel', 'build*', 'compil*'],
      },
      {
        id: 'sysgen-efficiency',
        label: { en: 'Produces more efficient code than one general kernel', ar: 'بيطلّع كود أكفأ من kernel واحد عام لكل الأجهزة' },
        anyOf: ['efficien*', 'tuned', 'general', 'optim*'],
      },
    ],
    keywordGroups: [
      { label: 'system generation', patterns: ['system generation', 'generation'] },
      { label: 'specific hardware configuration / kernel', patterns: ['hardware', 'configur', 'specific', 'kernel'] },
      { label: 'more efficient code', patterns: ['efficient'] },
    ],
    passRatio: 0.65,
    sourceRefs: [
      { examId: 'final_2016', question: 'Q3a', note: 'First part of Q3 (together with Q3b storage-hierarchy ranking).' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'SYSGEN stands for System Generation (Operating System Generation): a program that obtains information about a computer site’s specific hardware configuration (CPU, memory, devices, options) to configure and build a system-specific compiled or tuned kernel — producing more efficient code than one general kernel. Do not confuse it with System Boot (which loads and starts the kernel).',
      ar: 'الـ SYSGEN اختصار System Generation: برنامج بيجمع معلومات عن الـ hardware بتاع الجهاز (الـ CPU والـ memory والأجهزة والـ options) عشان يبني kernel مناسب ليه، فيطلّع كود أكفأ من kernel واحد عام. وماتلخبطهوش مع الـ System Boot (اللي بيحمّل الـ kernel ويشغّله).',
    },
    takeaway: {
      en: 'SYSGEN = System Generation (hardware-specific kernel build) ≠ System Boot (loading & starting the kernel).',
      ar: 'الـ SYSGEN = نبني kernel مناسب للـ hardware، والـ System Boot = نحمّله ونشغّله.',
    },
  },
]
