import type { Question } from '../../types'

/**
 * Chapter 2 historical question bank (owned final-exam implementations).
 *
 * Rules (same as Chapter 1):
 * - Stems and options are preserved from the printed papers, including their grammar.
 * - One printed source item → exactly one implementation. Papers that reprint an item
 *   verbatim add a second sourceRef; items whose printed wording or option order differs
 *   get their own implementation.
 * - Items already implemented by Chapter 1 (the boot and kernel questions) are NOT
 *   re-implemented here. Chapter 2 sections list them in `crossRefQuestionIds`, so the
 *   Chapter 2 ledger maps those occurrences to the Chapter 1 implementation.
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
      en: 'False — the statement mixes the lecture’s two service groups. Program execution is one of the services “helpful to the user”, but resource allocation belongs to the second set: functions that ensure “the efficient operation of the system itself via resource sharing”, together with accounting and protection and security.',
      ar: 'غلط — الجملة بتخلط بين مجموعتين الخدمات في المحاضرة. الـ program execution فعلًا من الخدمات اللي بتساعد المستخدم، لكن الـ resource allocation من المجموعة التانية اللي بتضمن كفاءة تشغيل النظام نفسه عن طريق مشاركة الموارد، ومعاها الـ accounting والـ protection & security.',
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
      en: 'False, for the same reason as the 2023 version (the 2020 grammar is preserved). Program execution is user-helpful; resource allocation is listed with the services that keep the system efficient when multiple users or jobs run concurrently.',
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
      { examId: 'final_2023', question: 'Q2.40', note: 'Printed with the typo “(GU” in the stem.' },
      { examId: 'final_nodate', question: 'Q2.40' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The lecture defines the GUI as a “user-friendly desktop metaphor interface”: icons stand for files, programs and actions, and mouse buttons over objects give information, options, execute functions or open folders. That is option (c). Portability, raw speed and power/flexibility are not the GUI’s defining advantage — an experienced CLI user is often faster and the CLI is easier to script.',
      ar: 'المحاضرة بتعرّف الـ GUI إنها واجهة رسومية سهلة الاستخدام (desktop metaphor): الأيقونات بتمثّل الملفات والبرامج والأوامر، وأزرار الماوس على العناصر بتعرض معلومات أو خيارات أو تنفّذ وظيفة أو تفتح مجلد. ده الاختيار (c). أما الـ portability والسرعة والمرونة فمش الميزة الأساسية للـ GUI — مستخدم الـ CLI الخبير غالبًا أسرع والـ CLI أسهل في الـ scripting.',
    },
    optionNotes: {
      a: {
        en: 'Not generally true; GUI portability depends on the desktop toolkit.',
        ar: 'مش صح عمومًا؛ قابلية النقل (portability) في الـ GUI بتعتمد على الـ toolkit.',
      },
      b: {
        en: 'Not its advantage — CLIs are usually faster for experts and lighter.',
        ar: 'مش ميزتها — الـ CLI غالبًا أسرع للخبير وأخف على الموارد.',
      },
      c: {
        en: 'Correct: the desktop metaphor makes the system intuitive and user-friendly.',
        ar: 'صح: الـ desktop metaphor بتخلي النظام بديهي وسهل الاستخدام.',
      },
      d: {
        en: 'Not generally true; the CLI exposes more precise, scriptable control.',
        ar: 'مش صح عمومًا؛ الـ CLI بيدي تحكم أدق وقابل للـ scripting.',
      },
    },
    takeaway: {
      en: 'GUI = intuitive, user-friendly. CLI = precise, scriptable, fast for experts.',
      ar: 'الـ GUI = بديهية وسهلة الاستخدام. الـ CLI = دقيق وقابل للـ scripting وسريع للخبير.',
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
      en: 'The command interpreter (shell) “primarily obtains a command from the user and executes it”. Sometimes it contains the code for each command; otherwise commands are just names of programs, so new features need no shell change. Option (a) describes the API layer, and (c) is a file-system service, not the interpreter’s main job.',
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
      en: 'Word for word from the lecture: system calls are “mostly accessed by programs via a high-level Application Programming Interface (API) rather than direct system call use”. The three common APIs are Win32 (Windows), POSIX (UNIX, Linux, Mac OS X) and the Java API (JVM).',
      ar: 'البرامج غالبًا بتوصل للـ system calls عن طريق واجهة برمجة عالية المستوى (API) بدل ما تنادي الـ system call مباشرة. وأشهر 3 واجهات API في المحاضرة هما Win32 (لـ Windows)، و POSIX (لـ UNIX و Linux و Mac OS X)، والـ Java API (لـ JVM).',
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
    modelAnswer:
      'System calls provide the programming interface to the services provided by the operating system; programs use them, usually through an API, to request work from the kernel. System programs provide a convenient environment for program development and execution; some are simply user interfaces to system calls and others are considerably more complex. Parameters are passed to the OS in three ways: (1) in registers — the simplest method, but there may be more parameters than registers; (2) in a block or table in memory, with the address of the block passed in a register — used by Linux and Solaris; (3) on the stack — pushed by the program and popped off by the operating system. The block and stack methods do not limit the number or length of parameters.',
    keywordGroups: [
      { label: 'system calls: interface to OS services', patterns: ['interface', 'service', 'kernel'] },
      { label: 'system programs: convenient environment', patterns: ['convenient', 'environment', 'development'] },
      { label: 'registers', patterns: ['register'] },
      { label: 'block / table in memory', patterns: ['table', 'block'] },
      { label: 'stack (push / pop)', patterns: ['stack', 'push', 'pop'] },
    ],
    passRatio: 0.6,
    sourceRefs: [
      { examId: 'final_2023', question: 'Q4' },
      {
        examId: 'final_nodate',
        question: 'Q4',
        note: 'Same question; the scan carries a student’s handwritten answer naming the three methods.',
      },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Answer in three labelled parts. (1) System calls: the programming interface to OS services. (2) System programs: “provide a convenient environment for program development and execution”. (3) Parameter passing: registers; a memory block/table whose address goes in a register (Linux, Solaris); the stack, pushed by the program and popped by the OS. Finish with the key point: block and stack do not limit the number or length of parameters.',
      ar: 'قسّم إجابتك لـ 3 أجزاء واضحة: (1) الـ system calls: هي الواجهة البرمجية (programming interface) لخدمات الـ OS. (2) الـ system programs: بتوفّر بيئة مريحة لتطوير وتشغيل البرامج. (3) طرق تمرير الـ parameters: أولًا عبر الـ registers (الأبسط لكنها محدودة بعدد الـ registers)؛ ثانيًا في block أو table في الـ memory وبنبعت عنوانه في register (زي Linux و Solaris)؛ ثالثًا على الـ stack (البرنامج بيعمل push والـ OS بيعمل pop). واختم إن الـ block والـ stack مالهمش حد لعدد أو طول الـ parameters.',
    },
    takeaway: {
      en: 'Three questions → three labelled answers. Name all three parameter methods and the Linux/Solaris detail.',
      ar: '3 أسئلة يعني 3 أجزاء مترتّبة في الإجابة: اذكر التلات طرق لتمرير الـ parameters ومثال Linux و Solaris.',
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
      en: 'The lecture’s process-control row: Windows CreateProcess() ↔ UNIX fork(). fork() creates a new process (a copy of the caller). “new” and “create” are not UNIX system calls for process creation. (Chapter 3 covers what the child inherits.)',
      ar: 'في جدول أوامر الـ process control بالمحاضرة، المقابل لـ `CreateProcess()` في Windows هو `fork()` في UNIX. دالة `fork()` بتنشئ process جديدة (نسخة من اللي نادتها)، أما `new` و `create` فمش system calls لإنشاء الـ processes في UNIX.',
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
      ar: 'دالة `fork()` مسؤولة عن الإنشاء — ركّز في الكلمة مش في حرف الاختيار بين الامتحانات.',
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
      { examId: 'final_nodate', question: 'Q2.37', note: 'Option a is printed “creat() and terminate()”; otherwise identical.' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'UNIX process control is fork(), exit(), wait(). fork() creates and exit() terminates. exec() loads a new program into a process and wait() waits for a child — neither creates nor terminates. spawn()/kill() are not the pair in the table.',
      ar: 'أوامر الـ process control في UNIX هي `fork()` و `exit()` و `wait()`. دالة `fork()` بتنشئ process جديدة، و `exit()` بتنهيها. أما `exec()` فبتبدّل البرنامج جوه الـ process، و `wait()` بتستنى الـ child — ولا واحدة فيهم بتنشئ أو بتنهي. و `spawn()` / `kill()` مش الزوج المذكور في جدول المحاضرة.',
    },
    optionNotes: {
      a: { en: 'Not the UNIX process calls in the lecture table.', ar: 'مش أوامر UNIX اللي في جدول المحاضرة.' },
      b: { en: 'Correct: fork() creates, exit() terminates.', ar: 'صح: `fork()` بتنشئ و `exit()` بتنهي.' },
      c: { en: 'Not the textbook pair; kill() sends a signal.', ar: 'مش زوج الكتاب؛ و `kill()` بتبعت signal.' },
      d: { en: 'exec() replaces the program; wait() waits.', ar: '`exec()` بتبدّل البرنامج و `wait()` بتنتظر الابن.' },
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
      en: 'Chapter 2 names both models twice: as the communications service (“via shared memory or through message passing”) and as the communications system calls (“message passing model” and “shared-memory model”). Pipes and message queues are implementations; semaphores and mutexes are synchronization tools; signals and sockets are mechanisms, not the two models. (Chapter 3 studies IPC in depth.)',
      ar: 'Chapter 2 بيذكر الموديلين الأساسيين مرتين: في خدمات التواصل (communications) وفي أوامر الـ communications system calls، وهما **الـ shared memory** و **الـ message passing**. أما الـ pipes والـ message queues فدي طرق تنفيذ، والـ semaphores والـ mutexes أدوات تزامن (synchronization)، والـ signals والـ sockets آليات تواصل مش الموديلين الأساسيين.',
    },
    optionNotes: {
      a: { en: 'Correct: the two models.', ar: 'صح: دول الموديلين الأساسيين للـ IPC.' },
      b: { en: 'Specific mechanisms, not the models.', ar: 'آليات تنفيذ محددة، مش الموديلين.' },
      c: { en: 'Synchronization tools.', ar: 'أدوات synchronization.' },
      d: { en: 'Mechanisms, not the two models.', ar: 'آليات تواصل، مش الموديلين.' },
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
      en: 'The missing model is shared memory. In the shared-memory model processes “create and gain access to memory regions”; in message passing they “send, receive messages” and the OS moves the packets.',
      ar: 'الموديل الناقص هو الـ shared memory. في موديل الـ shared memory الـ processes بتنشئ وتوصل لمناطق ذاكرة مشتركة، أما في الـ message passing فبتتبادل الرسايل عن طريق `send` و `receive` والـ OS هو اللي بينقلها.',
    },
    takeaway: {
      en: 'Shared memory = a common region; message passing = the OS moves messages.',
      ar: 'الـ shared memory = منطقة ذاكرة مشتركة؛ والـ message passing = الـ OS بينقل الرسايل.',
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
      en: 'The lecture’s communications calls: in the message-passing model processes “send, receive messages to host name or process name”. The two operations are send and receive. “Write” and “read” are file/device operations, not the message-passing pair. (Chapter 3 develops the IPC facility further.)',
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
    sourceRefs: [{ examId: 'final_2020', question: 'Q1.8' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True — this is the lecture nearly word for word. A file-listing command is little more than a front end to a system call, while a compiler or a linkage editor is a large, complex program.',
      ar: 'صح — دي جملة المحاضرة تقريبًا بالحرف. أمر عرض الملفات مثلًا مجرد واجهة بسيطة فوق system call، بينما الـ compiler أو الـ linkage editor برنامج ضخم ومعقد.',
    },
    optionNotes: {
      true: { en: 'Correct: the lecture states this directly.', ar: 'صح: المحاضرة بتذكرها صراحة.' },
      false: { en: 'Contradicts the lecture.', ar: 'عكس المذكور في المحاضرة.' },
    },
    takeaway: {
      en: 'System programs: a convenient environment for development and execution — from thin wrappers to complex tools.',
      ar: 'الـ system programs: بيئة مريحة للتطوير والتنفيذ، بتتراوح من واجهات بسيطة لـ system calls لأدوات معقدة جدًا.',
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
      en: 'The separation “allows maximum flexibility if policy decisions are to be changed later”. Changing a policy then needs no change to the mechanism. Simplicity, fewer system calls and speed are not the stated benefit.',
      ar: 'فصل الـ policy (ماذا يُفعل) عن الـ mechanism (كيف يُفعل) بيدّي أقصى مرونة (maximum flexibility) لو قرارات الـ policy احتاجت تتغير بعدين من غير ما نعدّل الـ mechanism نفسها. التبسيط وتقليل الـ system calls وتحسين السرعة مش هما الفايدة الأساسية المذكورة.',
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

  // ───────────────────────── Section 5 · OS structures ─────────────────────────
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
      en: '“The bottom layer (layer 0) is the hardware; the highest (layer N) is the user interface.” Each layer uses functions and services of only lower-level layers. The other options swap the ends or misnumber the bottom.',
      ar: 'في الـ layered approach، الطبقة السفلى (layer 0) هي الـ hardware، وأعلى طبقة (layer N) هي الـ user interface، وكل طبقة بتستخدم دوال وخدمات الطبقات اللي تحتها بس. باقي الاختيارات بتبدّل الطرفين أو بتغلط في رقم الطبقة السفلى.',
    },
    optionNotes: {
      a: { en: 'Layer 0 is the hardware.', ar: 'طبقة layer 0 هي الـ hardware.' },
      b: { en: 'Correct.', ar: 'صح.' },
      c: { en: 'The bottom is layer 0, not N.', ar: 'الطبقة السفلى هي layer 0 مش N.' },
      d: { en: 'The top is the user interface.', ar: 'أعلى طبقة هي الـ user interface.' },
    },
    takeaway: {
      en: 'Layer 0 = hardware (bottom). Layer N = user interface (top).',
      ar: 'طبقة `Layer 0` هي الـ hardware (تحت)، و `Layer N` هي الـ user interface (فوق).',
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
      ar: 'نفس معلومة نسخة 2024: أعلى طبقة (layer N) هي الـ user interface، والطبقة السفلى (layer 0) هي الـ hardware.',
    },
    optionNotes: {
      a: { en: 'Layer 0 is the hardware.', ar: 'طبقة layer 0 هي الـ hardware.' },
      b: { en: 'Correct.', ar: 'صح.' },
      c: { en: 'The bottom is layer 0.', ar: 'الطبقة السفلى هي layer 0.' },
      d: { en: 'The highest layer is the user interface.', ar: 'أعلى طبقة هي الـ user interface.' },
    },
    takeaway: {
      en: 'Hardware sits at the centre/bottom; the user interface is the outermost/top layer.',
      ar: 'الـ hardware في المركز (تحت)، والـ user interface هي الطبقة الخارجية (فوق).',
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
      en: 'The lecture lists all three as hybrids: Linux (and Solaris) are monolithic plus modular; Windows is mostly monolithic plus a microkernel for subsystem personalities; Mac OS X is hybrid and layered (Aqua + Cocoa over Mach, BSD, I/O kit and kernel extensions). So “all of the above”.',
      ar: 'المحاضرة بتصنّف التلاتة كأنظمة hybrid: Linux (مع Solaris) بيجمع بين الـ monolithic والـ modular؛ و Windows أغلبه monolithic مع microkernel لـ subsystem personalities؛ و Mac OS X بيجمع بين الـ hybrid والـ layered (Aqua و Cocoa فوق Mach و BSD و I/O kit والـ kernel extensions). يبقى الإجابة “All of the above”.',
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
]
