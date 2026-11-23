import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 1: operating-system services and user interfaces (CLI, batch, GUI, touchscreen). */
export const servicesInterfaces: Section = {
  id: 'c2-services-interfaces',
  chapterId: 'chapter-2',
  order: 1,
  kicker: 'Lesson 01',
  title: 'OS Services & User Interfaces',
  shortTitle: 'Services & Interfaces',
  examWeight: 'high',
  tldr: t(
    'OS services split into **6 user-helpful** services (UI, execution, I/O, files, comms, error detection) and **3 system-efficiency** services (resource allocation, accounting, protection & security). The **command interpreter** gets and executes the next user command; the **GUI** stands out for being ==intuitive and user-friendly==.',
    'خدمات الـ OS بتتقسم لعيلتين: **6 لمساعدة المستخدم** (الواجهة، تنفيذ البرامج، الـ I/O، الملفات، التواصل، اكتشاف الأخطاء) و**3 لكفاءة النظام** (توزيع الموارد، المحاسبة، الحماية والأمان). والـ **command interpreter** مهمته يستقبل الأمر الجاي وينفّذه، أما الـ **GUI** فميزتها إنها ==بديهية وسهلة الاستخدام==.',
  ),
  summary: t(
    'Nine operating-system services organized into two families, plus how users talk to the OS through command lines, batch interfaces, GUIs, and touchscreens.',
    'تسع خدمات للـ operating system متقسمين في عيلتين، مع طرق تفاعل المستخدم مع النظام عن طريق الـ CLI، والـ batch، والـ GUI، وشاشات اللمس.',
  ),
  estimatedMinutes: 14,
  quizId: 'quiz-c2-services-interfaces',
  blocks: [
    part(
      t('Operating-system services', 'خدمات الـ operating system'),
      t(
        'An operating system provides **an environment for execution of programs and services to programs and users**.',
        'الـ operating system بيوفّر **بيئة لتنفيذ البرامج، وخدمات للبرامج والمستخدمين**.',
      ),
    ),
    {
      kind: 'visual',
      id: 'os-services-map',
      title: t('A view of operating-system services', 'نظرة شاملة على خدمات الـ operating system'),
      caption: t(
        'Every request from a GUI, a batch job, or the command line crosses the system-call layer before it reaches an OS service.',
        'أي طلب جاي من واجهة GUI أو ملف batch أو الـ command line لازم يعدّي على طبقة الـ system calls قبل ما يوصل لأي خدمة.',
      ),
    },
    {
      kind: 'cards',
      title: t('Six services that help the user', 'ست خدمات لمساعدة المستخدم'),
      columns: 3,
      items: [
        {
          icon: 'monitor',
          tag: 'U',
          title: 'User interface',
          body: t(
            'Almost every OS has one. It varies between **CLI**, **batch**, and **GUI**.',
            'تقريبًا كل OS عنده واجهة مستخدم، وبتتنوع بين **الـ CLI**، **والـ batch**، **والـ GUI**.',
          ),
          chips: ['CLI', 'Batch', 'GUI'],
          tone: 'cyan',
        },
        {
          icon: 'play',
          tag: 'P',
          title: 'Program execution',
          body: t(
            'Load a program into memory, run it, and end execution — **normally or abnormally** (indicating error).',
            'تحميل البرنامج في الـ memory، وتشغيله، وإنهاء تنفيذه سواء **بشكل طبيعي (normally)** أو **غير طبيعي (abnormally)** في حالة وجود خطأ.',
          ),
          tone: 'teal',
        },
        {
          icon: 'printer',
          tag: 'I',
          title: 'I/O operations',
          body: t(
            'A running program may require I/O, which may involve **a file or an I/O device**.',
            'البرنامج الشغال ممكن يحتاج عمليات I/O، وده بيشمل التعامل مع **ملف (file)** أو **جهاز I/O**.',
          ),
          tone: 'violet',
        },
        {
          icon: 'folder',
          tag: 'F',
          title: 'File-system manipulation',
          body: t(
            'Read/write, create/delete, and search files and directories; list file information; **manage permissions**.',
            'قراءة وكتابة وإنشاء وحذف والبحث في الملفات والمجلدات، وعرض بياناتها، مع **إدارة الصلاحيات (permissions)**.',
          ),
          tone: 'amber',
        },
        {
          icon: 'send',
          tag: 'C',
          title: 'Communications',
          body: t(
            'Processes exchange information on the same computer or over a network — via **shared memory** or **message passing** (packets moved by the OS).',
            'الـ processes بتتبادل البيانات على نفس الجهاز أو عبر الشبكة، عن طريق **shared memory** أو **message passing** (حزم بيانات بينقلها الـ OS).',
          ),
          tone: 'rose',
        },
        {
          icon: 'alert',
          tag: 'E',
          title: 'Error detection',
          body: t(
            'Constant awareness of errors in **CPU/memory hardware, I/O devices, or user programs**, taking appropriate action for correct, consistent computing. **Debugging facilities** enhance user and programmer efficiency.',
            'مراقبة مستمرة لأي أخطاء في **الـ CPU والـ memory، أو أجهزة الـ I/O، أو برامج المستخدم** مع اتخاذ الإجراء المناسب. كمان **أدوات الـ debugging** بترفع كفاءة المستخدم والمبرمج.',
          ),
          tone: 'lime',
        },
      ],
    },
    {
      kind: 'cards',
      title: t('Three services that keep the system efficient', 'ثلاث خدمات لضمان كفاءة النظام نفسه'),
      intro: t(
        'A second set of functions ensures **the efficient operation of the system itself via resource sharing**.',
        'مجموعة تانية من الوظايف هدفها ضمان **كفاءة تشغيل النظام نفسه عن طريق مشاركة الموارد (resource sharing)**.',
      ),
      columns: 3,
      items: [
        {
          icon: 'scale',
          tag: 'R',
          title: 'Resource allocation',
          body: t(
            'When multiple users or jobs run concurrently, resources must be allocated to each. CPU cycles, main memory, and file storage may have **special allocation code**; I/O devices may have **general request and release code**.',
            'لما أكتر من مستخدم أو job يشتغلوا مع بعض، لازم الموارد تتوزع عليهم. الـ CPU cycles والـ main memory والـ file storage ممكن يكون ليهم **كود توزيع خاص**، أما أجهزة الـ I/O فممكن يكون ليها **كود request و release عام**.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'list',
          tag: 'A',
          title: 'Accounting',
          body: t(
            'Keep track of **which users use how much and what kinds** of computer resources.',
            'متابعة وتسجيل **مين من المستخدمين بيستخدم قد إيه ونوع إيه** من موارد الكمبيوتر.',
          ),
          tone: 'amber',
        },
        {
          icon: 'shield',
          tag: 'P',
          title: 'Protection & security',
          body: t(
            'Owners control use of their information; concurrent processes must not interfere. **Protection** = all access to system resources is controlled. **Security** from outsiders requires **user authentication** and defends external I/O devices from invalid access.',
            'أصحاب البيانات بيتحكموا في استخدامها، والـ processes المتزامنة ممنوع تتداخل مع بعض. **الحماية (Protection)** معناها التحكم في كل وصول لموارد النظام، أما **الأمان (Security)** ضد الغرباء فيتطلب **التحقق من الهوية (user authentication)** وحماية أجهزة الـ I/O الخارجية من أي وصول غير مصرح به.',
          ),
          tone: 'rose',
        },
      ],
      trap: t(
        '==Resource allocation==, ==Accounting==, and ==Protection & security== are **system-efficiency** services — NOT user-helpful. Final T/F items mix one user service (e.g. program execution) with resource allocation and call both user-helpful: always check EVERY service in the sentence!',
        'خدمات ==Resource allocation== و ==Accounting== و ==Protection & security== تابعة لمجموعة **كفاءة النظام**، ومش ضمن الخدمات اللي بتساعد المستخدم. أسئلة الـ T/F في الفاينل بتجمع خدمة مستخدم (زي program execution) مع resource allocation وتقول الاتنين لمساعدة المستخدم — راجع كل خدمة في الجملة قبل ما تجاوب!',
      ),
    },
    {
      kind: 'hook',
      title: t('Nine services, two families', 'تسع خدمات في عيلتين'),
      phrase: 'U-P-I-F-C-E helps you; R-A-P runs the house.',
      letters: [
        { letter: 'U', word: 'User interface' },
        { letter: 'P', word: 'Program execution' },
        { letter: 'I', word: 'I/O operations' },
        { letter: 'F', word: 'File systems' },
        { letter: 'C', word: 'Communications' },
        { letter: 'E', word: 'Error detection' },
        { letter: 'R', word: 'Resource allocation' },
        { letter: 'A', word: 'Accounting' },
        { letter: 'P', word: 'Protection & security' },
      ],
      body: t(
        'Sort every service into its family before judging any combined exam statement.',
        'صنّف كل خدمة لعيلتها الأول قبل ما تحكم على أي جملة مدمجة في الامتحان.',
      ),
    },

    part(
      t('The command-line interface (CLI)', 'واجهة سطر الأوامر (CLI)'),
      t(
        'The **CLI (command interpreter)** lets users enter text commands directly for the OS to perform.',
        'واجهة **الـ CLI (أو الـ command interpreter)** بتسمح للمستخدم يكتب أوامر نصية والـ OS ينفّذها مباشرة.',
      ),
    ),
    {
      kind: 'flow',
      title: t('Main loop of the command interpreter', 'دورة عمل الـ command interpreter'),
      steps: [
        {
          icon: 'terminal',
          label: 'Show prompt',
          detail: t('Displays a prompt such as `PBG-Mac-Pro:~ pbg$`.', 'يعرض مؤشر إدخال زي `PBG-Mac-Pro:~ pbg$`.'),
          tone: 'cyan',
        },
        {
          icon: 'keyboard',
          label: 'Get command',
          detail: t('==Obtains the next user-specified command==.', '==يستقبل الأمر الجاي (command)== اللي المستخدم كتبه.'),
          tone: 'violet',
        },
        {
          icon: 'search',
          label: 'Resolve it',
          detail: t('Either built-in shell code or an external program name.', 'إما كود مدمج جوه الـ shell، أو اسم برنامج خارجي.'),
          tone: 'amber',
        },
        {
          icon: 'play',
          label: 'Execute it',
          detail: t('==Executes the command== and displays its output.', '==ينفّذ الأمر== ويعرض النتيجة على الشاشة.'),
          tone: 'teal',
        },
      ],
      caption: t(
        'Sometimes implemented in the **kernel**, sometimes as a **systems program**. Multiple flavors are called **shells** (e.g. Bourne shell).',
        'الـ command interpreter ممكن يكون مدمج في الـ **kernel** أو معمول كـ **systems program**، وتعدد أنواعه بيتسمى **shells** (زي الـ Bourne shell).',
      ),
      trap: t(
        'The command interpreter’s main function is to ==get and execute the next user-specified command== — NOT to provide an interface between the API and application programs (that is the API layer) and NOT to manage OS files.',
        'الوظيفة الأساسية للـ command interpreter هي ==استقبال وتنفيذ الأمر الجاي من المستخدم== — وليست توفير واجهة بين الـ API والبرامج (ده دور الـ API)، ولا التعامل مع ملفات النظام.',
      ),
    },
    {
      kind: 'versus',
      title: t('Two ways a shell executes commands', 'طريقتان لتنفيذ الأوامر داخل الـ shell'),
      left: {
        title: 'Built-in shell code',
        icon: 'code',
        tone: 'amber',
        tagline: t('Interpreter contains command code', 'الـ shell جواه كود كل أمر'),
      },
      right: {
        title: 'External program names',
        icon: 'package',
        tone: 'teal',
        tagline: t('Commands are just program names', 'الأوامر مجرد أسامي برامج'),
      },
      rows: [
        {
          aspect: t('How it runs', 'طريقة التنفيذ'),
          left: t('The shell jumps directly to its own internal code for that command', 'الـ shell بينفّذ الكود المكتوب جواه مباشرة للأمر ده'),
          right: t('The shell treats the command as the **name of a program** to load and execute', 'الـ shell بيتعامل مع الأمر على إنه **اسم برنامج** يبحث عنه ويشغّله'),
        },
        {
          aspect: t('Adding new features', 'إضافة ميزات جديدة'),
          left: t('Requires **modifying and rebuilding the shell** itself', 'يحتاج **تعديل وإعادة بناء الـ shell** نفسه'),
          right: t('==Does NOT require shell modification== — just add a new program', '==لا يحتاج أي تعديل في الـ shell== — فقط أضف برنامجًا جديدًا'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'shell-demo',
      title: t('Bourne shell command interpreter', 'تطبيق عملي: Bourne shell command interpreter'),
      caption: t(
        'Click each command (`w`, `iostat 5`, `ls`, `pwd`, `ping`): every one is just the name of a program the shell finds and runs.',
        'اضغط على كل أمر (`w`، `iostat 5`، `ls`، `pwd`، `ping`): كل أمر فيهم مجرد اسم برنامج الـ shell بيلاقيه ويشغّله.',
      ),
    },

    part(
      t('Batch, GUI & touchscreen interfaces', 'واجهات الـ Batch والـ GUI واللمس'),
      t(
        'Comparing all four user interfaces and how real operating systems combine CLI and GUI.',
        'مقارنة سريعة بين الأربع واجهات للمستخدم، وإزاي أنظمة التشغيل الحقيقية بتجمع بين الـ CLI والـ GUI.',
      ),
    ),
    {
      kind: 'table',
      caption: t('CLI vs Batch vs GUI vs Touchscreen', 'مقارنة شاملة: CLI مقابل Batch مقابل GUI مقابل Touchscreen'),
      headers: [
        t('Interface', 'الواجهة'),
        t('Interaction & devices', 'التفاعل والأجهزة'),
        t('Key lecture facts', 'أهم تفاصيل المحاضرة'),
        t('Main strength', 'الميزة الأساسية'),
      ],
      rows: [
        [
          t('CLI', 'سطر الأوامر (CLI)'),
          t('Text commands typed via **keyboard**', 'أوامر نصية مكتوبة عبر **الكيبورد**'),
          t('Run by a command interpreter (**shell**); user must know command names', 'يديرها الـ command interpreter (**shell**)؛ تحتاج معرفة أسامي الأوامر'),
          t('Precise, scriptable, fast for experts', 'دقيق وقابل للأتمتة (scripting) وسريع للخبير'),
        ],
        [
          t('Batch', 'واجهة الدُفعات (Batch)'),
          t('Commands and directives entered into **files** and executed together', 'كتابة الأوامر وتعليمات التحكم داخل **ملفات** وتنفيذها دُفعة واحدة'),
          t('No live prompt-by-prompt interaction; the OS runs the command file as a job', 'بدون تفاعل لحظي لكل أمر؛ الـ OS بينفّذ ملف الأوامر كـ job متكاملة'),
          t('Automates repetitive unattended jobs', 'مناسبة لتشغيل المهام المتكررة تلقائيًا'),
        ],
        [
          t('GUI', 'الواجهة الرسومية (GUI)'),
          t('**Mouse, keyboard, monitor** — point and click', '**ماوس، كيبورد، وشاشة** — الإشارة والضغط'),
          t('**Desktop metaphor** invented at **Xerox PARC (1970s)**; **icons** represent files, programs, and actions; mouse buttons give info/options, execute functions, or open directories (**folders**)', '**تشبيه سطح المكتب (desktop metaphor)** اخترعته **Xerox PARC في السبعينات**؛ **الأيقونات** بتمثل الملفات والبرامج والأوامر؛ وأزرار الماوس تعرض معلومات/خيارات أو تنفّذ وظيفة أو تفتح **مجلد (folder)**'),
          t('==Intuitive and user-friendly==', '==بديهية وسهلة الاستخدام (user-friendly)=='),
        ],
        [
          t('Touchscreen', 'شاشات اللمس (Touchscreen)'),
          t('**No mouse** (not possible or not desired); **virtual keyboard** for text', '**بدون ماوس** (غير ممكن أو غير مرغوب)؛ **كيبورد افتراضي** للكتابة'),
          t('Actions and selection are based on **motions (gestures)** directly on icons', 'تنفيذ الأوامر والاختيار يعتمدان على **حركات وإيماءات (motions/gestures)** مباشرة على الأيقونات'),
          t('Built for mobile phones & tablets', 'مصممة للموبايلات والتابلت'),
        ],
      ],
      trap: t(
        'In MCQs asking for the advantage of a GUI over a CLI, pick ==more intuitive and user-friendly== — NOT faster, more portable, or more powerful than a CLI.',
        'في أسئلة الـ MCQ اللي بتسأل عن ميزة الـ GUI على الـ CLI، اختار إنها ==أكثر بديهية وسهولة للمستخدم (intuitive & user-friendly)== — ومش أسرع ولا أكثر مرونة أو قابلية للنقل.',
      ),
    },
    {
      kind: 'table',
      caption: t('How real systems combine CLI and GUI', 'إزاي الأنظمة الحقيقية بتجمع بين الـ CLI والـ GUI'),
      headers: [
        t('Operating system', 'نظام التشغيل'),
        t('Primary interface & CLI/GUI mix', 'الواجهة الأساسية والدمج بين CLI و GUI'),
      ],
      rows: [
        [
          t('Microsoft Windows'),
          t('Primary **GUI** paired with a CLI `"command"` shell', '**واجهة GUI أساسية** ومعاها CLI shell باسم `"command"`'),
        ],
        [
          t('Apple Mac OS X'),
          t('**“Aqua” GUI** over a **UNIX kernel** underneath, with UNIX shells available', '**واجهة "Aqua" الرسومية** فوق **UNIX kernel** تحتي، مع توافر الـ shells'),
        ],
        [
          t('UNIX & Linux'),
          t('Primary **CLI** with optional GUI interfaces: **CDE, KDE, GNOME**', '**واجهة CLI أساسية** مع واجهات GUI اختيارية: **CDE و KDE و GNOME**'),
        ],
      ],
    },
    {
      kind: 'exam',
      title: t('Final exam radar', 'رادار الفاينل'),
      body: t(
        'Five final questions target this lesson: two T/F items mixing user-helpful and system-efficiency services, two MCQs on the **main function of the command interpreter** (watch reordered option letters!), and one MCQ on the **advantage of a GUI over a CLI**.',
        'خمس أسئلة فاينل بتركّز على الدرس ده: جملتين T/F بيخلطوا بين خدمات المستخدم وخدمات كفاءة النظام، وسؤالين MCQ عن **الوظيفة الأساسية للـ command interpreter** (خلي بالك من تغيّر ترتيب الحروف!)، وسؤال MCQ عن **ميزة الـ GUI مقارنة بالـ CLI**.',
      ),
      refs: [
        'c2-services-user-tf',
        'c2-services-user-2020-tf',
        'c2-command-interpreter-2024',
        'c2-command-interpreter-2020',
        'c2-gui-vs-cli',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('OS = execution environment for programs + services to programs and users.', 'الـ OS = بيئة لتنفيذ البرامج + خدمات للبرامج والمستخدمين.'),
        t('**6 user-helpful**: UI, program execution, I/O, file systems, communications, error detection.', '**6 خدمات للمستخدم**: الواجهة (UI)، تنفيذ البرامج، الـ I/O، الملفات، التواصل، اكتشاف الأخطاء.'),
        t('**3 system-efficiency**: resource allocation, accounting, protection & security.', '**3 خدمات لكفاءة النظام**: توزيع الموارد، المحاسبة، الحماية والأمان.'),
        t('**Command interpreter**: gets and executes the next user command; external program names avoid modifying the shell.', '**الـ command interpreter**: يستقبل الأمر الجاي وينفّذه؛ واعتبار الأوامر أسامي برامج بيمنع تعديل الـ shell.'),
        t('**Batch** runs command files without live prompts; **GUI** (Xerox PARC, 1970s) is user-friendly; **Touchscreen** uses gestures and a virtual keyboard.', '**الـ Batch** بتشغّل ملفات أوامر بدون تفاعل لحظي؛ والـ **GUI** (Xerox PARC، السبعينات) سهلة وبديهية؛ والـ **Touchscreen** بتعتمد على الإيماءات والكيبورد الافتراضي.'),
      ],
    },
  ],
  examFocus: [
    t('Verify every item in a T/F list: Resource allocation, Accounting, and Protection & security are system-efficiency, never user-helpful.', 'راجع كل خدمة في أسئلة الـ T/F: الـ Resource allocation والـ Accounting والـ Protection & security لكفاءة النظام مش لمساعدة المستخدم.'),
    t('Command interpreter = get and execute the next user-specified command; it can live in the kernel or a systems program.', 'الـ command interpreter مهمته استقبال وتنفيذ الأمر الجاي من المستخدم، وممكن يعيش جوه الـ kernel أو كـ systems program.'),
    t('GUI wins on being intuitive and user-friendly; Windows, Mac OS X (Aqua), and Linux (CDE/KDE/GNOME) all offer CLI + GUI.', 'ميزة الـ GUI هي السهولة والبديهية؛ وأنظمة Windows و Mac OS X (Aqua) و Linux (CDE/KDE/GNOME) كلها بتدعم الـ CLI مع الـ GUI.'),
  ],
  keyTerms: [
    {
      term: 'Command interpreter',
      definition: t('CLI program (shell) that obtains the next user-specified command and executes it.', 'برنامج الـ CLI (أو الـ shell) اللي بيستقبل الأمر الجاي من المستخدم وينفّذه.'),
    },
    {
      term: 'Batch interface',
      definition: t('UI where commands and control directives are entered into files and executed together.', 'واجهة بتتكتب فيها الأوامر وتعليمات التحكم جوه ملفات وتتنفّذ دُفعة واحدة.'),
    },
    {
      term: 'Shell',
      definition: t('One of multiple flavors of command interpreter (e.g. Bourne shell).', 'نوع من أنواع الـ command interpreter المتعددة (زي الـ Bourne shell).'),
    },
    {
      term: 'GUI',
      definition: t('User-friendly desktop-metaphor interface using icons, folders, and a mouse (Xerox PARC, 1970s).', 'واجهة desktop metaphor سهلة بتعتمد على الأيقونات والمجلدات والماوس (اخترعتها Xerox PARC في السبعينات).'),
    },
    {
      term: 'Resource allocation',
      definition: t('System-efficiency service that allocates CPU, memory, files, and I/O devices to concurrent users/jobs.', 'خدمة لكفاءة النظام بتوزّع الـ CPU والـ memory والملفات والأجهزة على المستخدمين والـ jobs المتزامنة.'),
    },
    {
      term: 'Protection vs Security',
      definition: t('Protection controls internal access to resources; security defends against outsiders via user authentication.', 'الـ Protection بتتحكم في الوصول الداخلي للموارد، أما الـ Security فبتحمي من الغرباء عن طريق user authentication.'),
    },
  ],
}
