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
  tldr: t(
    'OS services split cleanly into **6 user-helpful** services (UI, execution, I/O, files, comms, error detection) and **3 system-efficiency** services (resource allocation, accounting, protection & security). The **command interpreter (CLI)** gets and executes the next user command; the **GUI** stands out for being ==intuitive and user-friendly==.',
    'خدمات الـ OS تنقسم إلى مجموعتين: **6 لمساعدة المستخدم** (الواجهة، تنفيذ البرامج، الـ I/O، الملفات، التواصل، اكتشاف الأخطاء) و**3 لكفاءة النظام** (توزيع الموارد، المحاسبة، الحماية والأمان). والـ **command interpreter** يستقبل الأمر التالي وينفّذه، بينما تتميّز الـ **GUI** بأنها ==بديهية وسهلة الاستخدام==.',
  ),
  summary: t(
    'Nine operating-system services organized into two families, plus how users interact with the OS through command lines, batch files, GUIs, and touchscreens.',
    'تسع خدمات لنظام التشغيل في مجموعتين، مع طرق تفاعل المستخدم عبر سطر الأوامر (CLI) والـ batch والواجهة الرسومية (GUI) وشاشات اللمس.',
  ),
  estimatedMinutes: 14,
  quizId: 'quiz-c2-services-interfaces',
  blocks: [
    part(
      t('Operating-system services', 'خدمات نظام التشغيل'),
      t(
        'An operating system provides **an environment for execution of programs and services to programs and users**.',
        'نظام التشغيل يوفّر **بيئة لتنفيذ البرامج، وخدمات للبرامج والمستخدمين**.',
      ),
    ),
    {
      kind: 'visual',
      id: 'os-services-map',
      title: t('A view of operating-system services', 'نظرة شاملة على خدمات نظام التشغيل'),
      caption: t(
        'User programs enter the operating system through a user interface (GUI, batch, or command line), cross the system-call layer into OS services, and rely on the OS to drive the hardware.',
        'برامج المستخدم تدخل إلى نظام التشغيل عبر واجهة المستخدم (GUI أو batch أو command line)، وتعبر طبقة الـ system calls للوصول إلى خدمات النظام التي تدير العتاد.',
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
          title: 'User interface (UI)',
          body: t(
            'Almost every OS provides one, varying between **Command-Line Interface (CLI)**, **Batch**, and **Graphics User Interface (GUI)**.',
            'تقريبًا كل نظام تشغيل يقدّم واجهة مستخدم تتنوع بين **سطر الأوامر (CLI)** و**الـ Batch** و**الواجهة الرسومية (GUI)**.',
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
            'تحميل البرنامج في الذاكرة وتشغيله وإنهاء تنفيذه **بشكل طبيعي (normally)** أو **غير طبيعي (abnormally)** عند وجود خطأ.',
          ),
          tone: 'teal',
        },
        {
          icon: 'printer',
          tag: 'I',
          title: 'I/O operations',
          body: t(
            'A running program may require I/O, which may involve **a file or an I/O device**.',
            'البرنامج الشغّال قد يحتاج عمليات I/O تشمل التعامل مع **ملف** أو **جهاز I/O**.',
          ),
          tone: 'violet',
        },
        {
          icon: 'folder',
          tag: 'F',
          title: 'File-system manipulation',
          body: t(
            'Read/write, create/delete, and search files and directories; list file information; **manage permissions**.',
            'قراءة وكتابة وإنشاء وحذف والبحث في الملفات والمجلدات، وعرض بياناتها، مع **إدارة الصلاحيات**.',
          ),
          tone: 'amber',
        },
        {
          icon: 'send',
          tag: 'C',
          title: 'Communications',
          body: t(
            'Processes exchange information on the same computer or over a network — via **shared memory** or **message passing** (packets moved by the OS).',
            'الـ processes تتبادل البيانات على نفس الجهاز أو عبر الشبكة عن طريق **shared memory** أو **message passing** (حزم ينقلها الـ OS).',
          ),
          tone: 'rose',
        },
        {
          icon: 'alert',
          tag: 'E',
          title: 'Error detection',
          body: t(
            'Constant awareness of errors in **CPU/memory hardware, I/O devices, or user programs**, taking appropriate action for correct, consistent computing. **Debugging facilities** enhance user and programmer efficiency.',
            'مراقبة مستمرة لأخطاء **الـ CPU والـ memory وأجهزة الـ I/O وبرامج المستخدم** واتخاذ الإجراء المناسب؛ كما ترفع **أدوات الـ debugging** كفاءة المستخدم والمبرمج.',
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
        'مجموعة ثانية تضمن **كفاءة تشغيل النظام نفسه عن طريق مشاركة الموارد (resource sharing)**.',
      ),
      columns: 3,
      items: [
        {
          icon: 'scale',
          tag: 'R',
          title: 'Resource allocation',
          body: t(
            'When multiple users or jobs run concurrently, resources must be allocated to each. CPU cycles, main memory, and file storage may have **special allocation code**; I/O devices may have **general request and release code**.',
            'عندما يعمل عدة مستخدمين أو jobs معًا، تُوزَّع الموارد بينهم: الـ CPU والـ main memory وتخزين الملفات قد يكون لها **كود توزيع خاص**، أما أجهزة الـ I/O فغالبًا لها **كود request/release عام**.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'list',
          tag: 'A',
          title: 'Accounting',
          body: t(
            'Keep track of **which users use how much and what kinds** of computer resources.',
            'متابعة وتسجيل **أي مستخدم يستخدم كمًا ونوعًا** من موارد الكمبيوتر.',
          ),
          tone: 'amber',
        },
        {
          icon: 'shield',
          tag: 'P',
          title: 'Protection & security',
          body: t(
            'Owners control use of their information; concurrent processes must not interfere. **Protection** controls all access to system resources. **Security** from outsiders requires **user authentication** and defends external I/O devices from invalid access — precautions must be instituted **throughout the entire system**.',
            'أصحاب البيانات يتحكمون فيها ومنع تداخل الـ processes المتزامنة: **Protection** تتحكم في كل وصول للموارد، و**Security** تتطلب **user authentication** وحماية أجهزة الـ I/O من الوصول غير المصرح به — ويجب تطبيق الاحتياطات **على مستوى النظام كله**.',
          ),
          tone: 'rose',
        },
      ],
      trap: t(
        '==Resource allocation==, ==Accounting==, and ==Protection & security== belong strictly to **system efficiency** — never to user-helpful services. Always classify every service in a combined list individually.',
        'خدمات ==Resource allocation== و==Accounting== و==Protection & security== تتبع **كفاءة النظام** وليست من خدمات مساعدة المستخدم — تحقق من تصنيف كل خدمة في أي جملة مدمجة.',
      ),
    },
    {
      kind: 'hook',
      title: t('Nine services, two families', 'تسع خدمات في مجموعتين'),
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
        'Keep the 6 user-helpful services strictly separated from the 3 system-efficiency services.',
        'افصل دائمًا بين الخدمات الست لمساعدة المستخدم والخدمات الثلاث لكفاءة النظام.',
      ),
    },

    part(
      t('The command-line interface (CLI)', 'واجهة سطر الأوامر (CLI)'),
      t(
        'The **CLI (command interpreter)** is a user-facing OS service that lets users enter text commands directly for the OS to perform.',
        'واجهة **الـ CLI (أو الـ command interpreter)** هي إحدى خدمات الـ OS للمستخدمين لإدخال أوامر نصية ينفّذها النظام مباشرة.',
      ),
    ),
    {
      kind: 'flow',
      title: t('Main loop of the command interpreter', 'دورة عمل الـ command interpreter'),
      steps: [
        {
          icon: 'terminal',
          label: 'Show prompt',
          detail: t('Displays a prompt such as `PBG-Mac-Pro:~ pbg$`.', 'يعرض مؤشر إدخال مثل `PBG-Mac-Pro:~ pbg$`.'),
          tone: 'cyan',
        },
        {
          icon: 'keyboard',
          label: 'Get command',
          detail: t('==Obtains the next user-specified command==.', '==يستقبل الأمر التالي== الذي يحدده المستخدم.'),
          tone: 'violet',
        },
        {
          icon: 'search',
          label: 'Resolve it',
          detail: t('Matches either built-in shell code or an external program name.', 'يطابق كودًا مدمجًا داخل الـ shell أو اسم برنامج خارجي.'),
          tone: 'amber',
        },
        {
          icon: 'play',
          label: 'Execute it',
          detail: t('==Executes the command== and displays its output.', '==ينفّذ الأمر== ويعرض نتيجته على الشاشة.'),
          tone: 'teal',
        },
      ],
      caption: t(
        'Some operating systems include the command interpreter in the **kernel**; others treat it as a **special systems program** running when a job is initiated or a user logs on. Multiple flavors are known as **shells** (e.g., Bourne shell).',
        'بعض أنظمة التشغيل تدمج الـ command interpreter داخل الـ **kernel**، بينما تعامله أخرى كـ **برنامج نظام خاص** يعمل عند بدء المهمة أو تسجيل دخول المستخدم؛ وتُسمّى أنواعه المتعددة **shells** (مثل Bourne shell).',
      ),
      trap: t(
        'The command interpreter’s primary job is to ==get and execute the next user-specified command== — it is NOT the interface between an API and application programs (that is the API layer) and NOT a file manager.',
        'الوظيفة الأساسية للـ command interpreter هي ==استقبال وتنفيذ الأمر التالي من المستخدم== — وليس واجهة بين الـ API والتطبيقات ولا مدير ملفات.',
      ),
    },
    {
      kind: 'versus',
      title: t('Two ways a shell executes commands', 'طريقتان لتنفيذ الأوامر داخل الـ shell'),
      left: {
        title: 'Built-in shell code',
        icon: 'code',
        tone: 'amber',
        tagline: t('Interpreter contains command code', 'الـ shell يحتوي كود كل أمر'),
      },
      right: {
        title: 'External program names',
        icon: 'package',
        tone: 'teal',
        tagline: t('Commands are names of programs', 'الأوامر مجرد أسماء برامج'),
      },
      rows: [
        {
          aspect: t('How it runs', 'طريقة التنفيذ'),
          left: t('The shell jumps directly to its own internal code for that command', 'الـ shell ينفّذ الكود المدمج بداخله مباشرة'),
          right: t('The shell treats the command as the **name of a program** to load and execute', 'الـ shell يتعامل مع الأمر كـ **اسم برنامج** يبحث عنه ويشغّله'),
        },
        {
          aspect: t('Adding new features', 'إضافة ميزات جديدة'),
          left: t('Requires **modifying and rebuilding the shell** itself', 'يتطلب **تعديل وإعادة بناء الـ shell** نفسه'),
          right: t('==Does NOT require shell modification== — just install a new program', '==لا يتطلب تعديل الـ shell== — يكفي إضافة برنامج جديد'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'shell-demo',
      title: t('Bourne shell command interpreter', 'تطبيق عملي: Bourne shell command interpreter'),
      caption: t(
        'Try external programs (`w`, `iostat 5`, `ls`, `ping`), the built-in `pwd`, and installing a brand-new `hello` program without modifying the shell.',
        'جرّب البرامج الخارجية (`w` و`iostat 5` و`ls` و`ping`) والأمر المدمج `pwd`، ثم ثبّت برنامج `hello` جديدًا لتشاهد تشغيله دون تعديل الـ shell.',
      ),
    },

    part(
      t('Batch, GUI & touchscreen interfaces', 'واجهات الـ Batch والـ GUI واللمس'),
      t(
        'Comparing all four user interfaces and how real operating systems combine CLI and GUI.',
        'مقارنة بين الواجهات الأربع وكيفية دمج الأنظمة الحقيقية بين الـ CLI والـ GUI.',
      ),
    ),
    {
      kind: 'table',
      caption: t('CLI vs Batch vs GUI vs Touchscreen', 'مقارنة شاملة: CLI مقابل Batch مقابل GUI مقابل Touchscreen'),
      headers: [
        t('Interface', 'الواجهة'),
        t('Interaction & devices', 'التفاعل والأجهزة'),
        t('Key characteristics', 'أهم الخصائص'),
        t('Main strength', 'الميزة الأساسية'),
      ],
      rows: [
        [
          t('CLI', 'سطر الأوامر (CLI)'),
          t('Text commands typed via **keyboard**', 'أوامر نصية عبر **الكيبورد**'),
          t('Run by a command interpreter (**shell**); user enters exact command names', 'يديرها الـ command interpreter (**shell**) وتتطلب معرفة الأوامر'),
          t('Precise, scriptable, fast for experts', 'دقيق وقابل للأتمتة (scripting) وسريع للخبير'),
        ],
        [
          t('Batch', 'واجهة الدُفعات (Batch)'),
          t('Commands and control directives placed in **files** and executed together', 'كتابة الأوامر وتعليمات التحكم في **ملفات** وتنفيذها دُفعة واحدة'),
          t('No prompt-by-prompt interaction; the OS executes the file as a job', 'بدون تفاعل لحظي؛ ينفّذ النظام ملف الأوامر كمهمة متكاملة'),
          t('Automates repetitive unattended jobs', 'مناسبة للمهام المتكررة دون تدخل مباشر'),
        ],
        [
          t('GUI', 'الواجهة الرسومية (GUI)'),
          t('**Mouse, keyboard, monitor** — point and click', '**ماوس وكيبورد وشاشة** — الإشارة والنقر'),
          t('**Desktop metaphor** invented at **Xerox PARC (1970s)**; **icons** represent files, programs, and actions; mouse buttons show info/options, execute functions, or open **folders**', '**تشبيه سطح المكتب** (اخترعته **Xerox PARC** في السبعينات)؛ **الأيقونات** تمثّل الملفات والبرامج والأوامر؛ وأزرار الماوس تعرض معلومات/خيارات أو تنفّذ وظائف أو تفتح **المجلدات**'),
          t('==Intuitive and user-friendly==', '==بديهية وسهلة الاستخدام (user-friendly)=='),
        ],
        [
          t('Touchscreen', 'شاشات اللمس (Touchscreen)'),
          t('**No mouse** (not possible or not desired); **virtual keyboard** for text', '**بدون ماوس**؛ مع **كيبورد افتراضي** لإدخال النصوص'),
          t('Actions and selection are based on **motions (gestures)** directly on icons', 'الاختيار وتنفيذ الأوامر يعتمدان على **الحركات والإيماءات (motions)**'),
          t('Built for phones & tablets', 'مصممة للموبايلات والأجهزة اللوحية'),
        ],
      ],
      trap: t(
        'The defining advantage of a GUI over a CLI is being ==more intuitive and user-friendly== — not raw execution speed, portability, or scripting power.',
        'الميزة الجوهرية للـ GUI مقارنة بالـ CLI هي أنها ==أكثر بديهية وسهولة للمستخدم== — وليست السرعة الخام أو قابلية النقل أو قوة الـ scripting.',
      ),
    },
    {
      kind: 'table',
      caption: t('How real systems combine CLI and GUI', 'كيف تجمع الأنظمة الحقيقية بين الـ CLI والـ GUI'),
      headers: [
        t('Operating system', 'نظام التشغيل'),
        t('Primary interface & CLI/GUI mix', 'الواجهة الأساسية والدمج بين CLI وGUI'),
      ],
      rows: [
        [
          t('Microsoft Windows'),
          t('Primary **GUI** paired with a CLI `"command"` shell', '**واجهة GUI أساسية** مع CLI shell باسم `"command"`'),
        ],
        [
          t('Apple Mac OS X'),
          t('**“Aqua” GUI** over a **UNIX kernel** underneath, with UNIX shells available', '**واجهة Aqua الرسومية** فوق **UNIX kernel** مع توافر الـ shells'),
        ],
        [
          t('UNIX & Linux'),
          t('Primary **CLI** with optional GUI interfaces: **CDE, KDE, GNOME**', '**واجهة CLI أساسية** مع واجهات GUI اختيارية: **CDE وKDE وGNOME**'),
        ],
      ],
    },
    {
      kind: 'recap',
      items: [
        t('OS = execution environment for programs + services to programs and users.', 'الـ OS = بيئة تنفيذ البرامج + خدمات للبرامج والمستخدمين.'),
        t('**6 user-helpful**: UI (CLI/Batch/GUI), program execution, I/O, file systems, communications, error detection.', '**6 خدمات للمستخدم**: الواجهة، تنفيذ البرامج، الـ I/O، الملفات، التواصل، اكتشاف الأخطاء.'),
        t('**3 system-efficiency**: resource allocation, accounting, protection & security (precautions instituted throughout the system).', '**3 خدمات لكفاءة النظام**: توزيع الموارد، المحاسبة، الحماية والأمان (احتياطات على مستوى النظام كله).'),
        t('**Command interpreter**: gets and executes the next user command; lives in the kernel or as a special program; external program names avoid modifying the shell.', '**الـ command interpreter**: يستقبل الأمر التالي وينفّذه، ويعمل في الـ kernel أو كبرنامج نظام خاص، واعتبار الأوامر أسماء برامج يغني عن تعديل الـ shell.'),
        t('**GUI** (Xerox PARC, 1970s) wins on being **intuitive and user-friendly**; **Touchscreen** replaces the mouse with gestures and a virtual keyboard.', '**الـ GUI** (Xerox PARC) تتميز بالسهولة والبديهية، و**Touchscreen** تعتمد على الإيماءات والكيبورد الافتراضي.'),
      ],
    },
  ],
  keyTerms: [
    {
      term: 'Command interpreter',
      definition: t('CLI service (shell) included in the kernel or run as a special program that obtains and executes the next user command.', 'خدمة CLI (shell) داخل الـ kernel أو كبرنامج خاص تستقبل الأمر التالي من المستخدم وتنفّذه.'),
    },
    {
      term: 'Batch interface',
      definition: t('UI where commands and control directives are entered into files and executed together.', 'واجهة تُكتب فيها الأوامر وتعليمات التحكم داخل ملفات وتُنفَّذ دُفعة واحدة.'),
    },
    {
      term: 'Shell',
      definition: t('One of multiple flavors of command interpreter (e.g., Bourne shell).', 'أحد أنواع الـ command interpreter المتعددة (مثل Bourne shell).'),
    },
    {
      term: 'GUI',
      definition: t('User-friendly desktop-metaphor interface using icons, folders, and a mouse (Xerox PARC, 1970s).', 'واجهة desktop metaphor سهلة تعتمد على الأيقونات والمجلدات والماوس (Xerox PARC، السبعينات).'),
    },
    {
      term: 'Resource allocation',
      definition: t('System-efficiency service allocating CPU, memory, files, and I/O devices among concurrent users/jobs.', 'خدمة لكفاءة النظام توزّع الـ CPU والـ memory والملفات وأجهزة الـ I/O بين المستخدمين والـ jobs المتزامنة.'),
    },
    {
      term: 'Protection vs Security',
      definition: t('Protection controls internal access to resources; security defends against outsiders via user authentication and I/O defense.', 'الـ Protection تتحكم في الوصول الداخلي للموارد، والـ Security تحمي من الخارج عبر user authentication وحماية أجهزة الـ I/O.'),
    },
  ],
}
