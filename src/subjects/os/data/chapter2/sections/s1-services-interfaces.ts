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
  tldr: t('OS services split cleanly into **6 user-helpful** services (UI, execution, I/O, files, comms, error detection) and **3 system-efficiency** services (resource allocation, accounting, protection & security). The **command interpreter (CLI)** gets and executes the next user command; the **GUI** stands out for being ==intuitive and user-friendly==.', 'خدمات الـ OS مجموعتين: **6 بتساعد المستخدم** (UI، تنفيذ البرامج، I/O، files، communications، error detection) و**3 لكفاءة النظام** (resource allocation و accounting و protection & security). الـ **command interpreter** بياخد الـ command اللي بعده وينفّذه، والـ **GUI** ميزتها إنها ==سهلة وواضحة للمستخدم (intuitive and user-friendly)==.'),
  summary: t('Nine operating-system services organized into two families, plus how users interact with the OS through command lines, batch files, GUIs, and touchscreens.', '9 خدمات لنظام التشغيل في مجموعتين، وطرق المستخدم في التعامل معاه: CLI و batch و GUI و touchscreen.'),
  estimatedMinutes: 14,
  quizId: 'quiz-c2-services-interfaces',
  blocks: [
    part(
      t('Operating-system services', 'خدمات نظام التشغيل'),
      t('Without an OS, every program would need its own code to load itself, talk to the disk, find errors and share the machine. The OS does this work once for everybody: it provides **an environment for execution of programs and services to programs and users**. To classify a service, ask who benefits: the **person or program** using the computer, or the **system** that is shared by many.', 'من غير OS، كل برنامج كان هيحتاج code خاص بيه عشان يتحمّل ويكلّم الـ disk ويكتشف الأخطاء ويشارك الجهاز مع غيره. الـ OS بيعمل ده مرة واحدة للكل: بيوفّر **بيئة لتنفيذ البرامج، وخدمات للبرامج والمستخدمين**. وعشان تصنّف أي خدمة اسأل: مين المستفيد؟ **الشخص أو البرنامج** اللي بيستخدم الجهاز، ولا **النظام** نفسه اللي ناس كتير بتشاركه؟'),
    ),
    {
      kind: 'visual',
      id: 'os-services-map',
      title: t('A view of operating-system services', 'شكل خدمات نظام التشغيل كلها'),
      caption: t('User programs enter the operating system through a user interface (GUI, batch, or command line), cross the system-call layer into OS services, and rely on the OS to drive the hardware.', 'برامج المستخدم بتدخل عن طريق الـ user interface (GUI أو batch أو command line)، وتعدّي على الـ system calls، وتوصل لخدمات الـ OS اللي بتدير الـ hardware.'),
    },
    {
      kind: 'cards',
      title: t('Six services that help the user', '6 خدمات بتساعد المستخدم'),
      columns: 3,
      items: [
        {
          icon: 'monitor',
          tag: 'U',
          title: 'User interface (UI)',
          body: t('Almost every OS provides one, varying between **Command-Line Interface (CLI)**, **Batch**, and **Graphics User Interface (GUI)**.', 'تقريبًا كل OS فيه user interface: **CLI** أو **Batch** أو **GUI**.'),
          chips: ['CLI', 'Batch', 'GUI'],
          tone: 'cyan',
        },
        {
          icon: 'play',
          tag: 'P',
          title: 'Program execution',
          body: t('Load a program into memory, run it, and end execution — **normally or abnormally** (indicating error).', 'يحمّل البرنامج في الـ memory، ويشغّله، وينهيه **عادي (normally)** أو **بسبب خطأ (abnormally)**.'),
          tone: 'teal',
        },
        {
          icon: 'printer',
          tag: 'I',
          title: 'I/O operations',
          body: t('A running program may require I/O, which may involve **a file or an I/O device**.', 'البرنامج وهو شغّال ممكن يحتاج I/O، سواء **file** أو **I/O device**.'),
          tone: 'violet',
        },
        {
          icon: 'folder',
          tag: 'F',
          title: 'File-system manipulation',
          body: t('Read/write, create/delete, and search files and directories; list file information; **manage permissions**.', 'قراءة وكتابة، إنشاء ومسح، وبحث في الـ files والـ directories، وعرض معلوماتها، و**إدارة الـ permissions**.'),
          tone: 'amber',
        },
        {
          icon: 'send',
          tag: 'C',
          title: 'Communications',
          body: t('Processes exchange information on the same computer or over a network — via **shared memory** or **message passing** (packets moved by the OS).', 'الـ processes بتتبادل معلومات على نفس الجهاز أو على network بالـ **shared memory** أو الـ **message passing** (packets الـ OS بينقلها).'),
          tone: 'rose',
        },
        {
          icon: 'alert',
          tag: 'E',
          title: 'Error detection',
          body: t('Constant awareness of errors in **CPU/memory hardware, I/O devices, or user programs**, taking appropriate action for correct, consistent computing. **Debugging facilities** enhance user and programmer efficiency.', 'دايمًا بيراقب الأخطاء في **الـ CPU والـ memory والـ I/O devices وبرامج المستخدم** ويتصرف صح. والـ **debugging tools** بتساعد المستخدم والمبرمج.'),
          tone: 'lime',
        },
      ],
    },
    {
      kind: 'cards',
      title: t('Three services that keep the system efficient', '3 خدمات عشان النظام نفسه يشتغل بكفاءة'),
      intro: t('A second set of functions ensures **the efficient operation of the system itself via resource sharing**.', 'المجموعة التانية هدفها **كفاءة النظام نفسه عن طريق الـ resource sharing**.'),
      columns: 3,
      items: [
        {
          icon: 'scale',
          tag: 'R',
          title: 'Resource allocation',
          body: t('When multiple users or jobs run concurrently, resources must be allocated to each. CPU cycles, main memory, and file storage may have **special allocation code**; I/O devices may have **general request and release code**.', 'لما كذا user أو job يشتغلوا مع بعض، الموارد بتتوزع عليهم. الـ CPU والـ main memory والـ file storage ممكن يبقى ليهم **code توزيع خاص**، والـ I/O devices ليها **request/release code عام**.'),
          tone: 'cyan',
        },
        {
          icon: 'list',
          tag: 'A',
          title: 'Accounting',
          body: t('Keep track of **which users use how much and what kinds** of computer resources.', 'بيسجّل **أنهي user استخدم قد إيه** ومن أنهي نوع موارد.'),
          tone: 'amber',
        },
        {
          icon: 'shield',
          tag: 'P',
          title: 'Protection & security',
          body: t('Owners control use of their information; concurrent processes must not interfere. **Protection** controls all access to system resources. **Security** from outsiders requires **user authentication** and defends external I/O devices from invalid access — precautions must be instituted **throughout the entire system**.', 'صاحب المعلومات بيتحكم فيها، والـ processes اللي شغّالة مع بعض متبوّظش على بعض. الـ **protection**: كل وصول للموارد تحت السيطرة. والـ **security**: لازم **user authentication** وحماية الـ I/O devices من أي وصول مش مسموح. والاحتياطات دي لازم تبقى **في النظام كله**.'),
          tone: 'rose',
        },
      ],
      trap: t('==Resource allocation==, ==Accounting==, and ==Protection & security== belong strictly to **system efficiency** — never to user-helpful services. Always classify every service in a combined list individually.', 'الـ ==resource allocation== والـ ==accounting== والـ ==protection & security== بتاعة **كفاءة النظام**، مش من الخدمات اللي بتساعد المستخدم.'),
    },
    {
      kind: 'hook',
      title: t('Nine services, two families', '9 خدمات في مجموعتين'),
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
      body: t('Keep the 6 user-helpful services strictly separated from the 3 system-efficiency services.', 'افصل دايمًا بين الـ 6 بتوع المستخدم والـ 3 بتوع كفاءة النظام.'),
    },

    part(
      t('The command-line interface (CLI)', 'الـ command-line interface (CLI)'),
      t('You need a way to tell the OS what to do. The oldest way is typing a command such as `ls` and pressing Enter. The program that reads your command and runs it is the **command interpreter**, also called a **shell**, and this text interface is the **CLI**. A **built-in** command has its code inside the shell; an external one is a separate program file on the disk.', 'محتاج طريقة تقول بيها للـ OS يعمل إيه. أقدم طريقة إنك تكتب command زي `ls` وتدوس Enter. البرنامج اللي بيقرا الـ command وينفّذه اسمه **command interpreter** أو **shell**، والواجهة النصية دي هي الـ **CLI**. لو الـ command **built-in** يبقى الـ code بتاعه جوه الـ shell نفسه، ولو external يبقى برنامج لوحده في file على الـ disk.'),
    ),
    {
      kind: 'flow',
      title: t('Main loop of the command interpreter', 'الـ command interpreter بيلف إزاي'),
      steps: [
        {
          icon: 'terminal',
          label: 'Show prompt',
          detail: t('Displays a prompt such as `PBG-Mac-Pro:~ pbg$`.', 'بيعرض prompt زي `PBG-Mac-Pro:~ pbg$`.'),
          tone: 'cyan',
        },
        {
          icon: 'keyboard',
          label: 'Get command',
          detail: t('==Obtains the next user-specified command==.', '==بياخد الـ command اللي بعده== من المستخدم.'),
          tone: 'violet',
        },
        {
          icon: 'search',
          label: 'Resolve it',
          detail: t('Matches either built-in shell code or an external program name.', 'بيشوف هو built-in جوه الـ shell ولا اسم برنامج بره.'),
          tone: 'amber',
        },
        {
          icon: 'play',
          label: 'Execute it',
          detail: t('==Executes the command== and displays its output.', '==بينفّذ الـ command== ويعرض النتيجة.'),
          tone: 'teal',
        },
      ],
      caption: t('Some operating systems include the command interpreter in the **kernel**; others treat it as a **special systems program** running when a job is initiated or a user logs on. Multiple flavors are known as **shells** (e.g., Bourne shell).', 'فيه أنظمة حاطة الـ command interpreter جوه الـ **kernel**، وأنظمة تانية بتعامله كـ **برنامج خاص** بيشتغل لما job تبدأ أو user يعمل log on. ولو فيه كذا نوع، بنسميهم **shells** (زي Bourne shell).'),
      trap: t('The command interpreter’s primary job is to ==get and execute the next user-specified command== — it is NOT the interface between an API and application programs (that is the API layer) and NOT a file manager.', 'الوظيفة الأساسية للـ command interpreter: ==ياخد الـ command اللي بعده من المستخدم وينفّذه==. هو مش واجهة بين الـ API والـ applications ولا file manager.'),
    },
    {
      kind: 'versus',
      title: t('Two ways a shell executes commands', 'الـ shell بينفّذ الـ commands بطريقتين'),
      left: {
        title: 'Built-in shell code',
        icon: 'code',
        tone: 'amber',
        tagline: t('Interpreter contains command code', 'الـ code بتاع كل command جوه الـ shell'),
      },
      right: {
        title: 'External program names',
        icon: 'package',
        tone: 'teal',
        tagline: t('Commands are names of programs', 'الـ commands مجرد أسامي برامج'),
      },
      rows: [
        {
          aspect: t('How it runs', 'بيشتغل إزاي'),
          left: t('The shell jumps directly to its own internal code for that command', 'الـ shell بيروح على طول للـ code اللي جواه'),
          right: t('The shell treats the command as the **name of a program** to load and execute', 'الـ shell بيعتبر الـ command **اسم برنامج**، يدوّر عليه ويشغّله'),
        },
        {
          aspect: t('Adding new features', 'لو عايز تضيف command'),
          left: t('Requires **modifying and rebuilding the shell** itself', 'لازم **تعدّل الـ shell** وتعمله build تاني'),
          right: t('==Does NOT require shell modification== — just install a new program', '==مش محتاج تعدّل الـ shell==، ضيف البرنامج الجديد وخلاص'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'shell-demo',
      title: t('Bourne shell command interpreter', 'مثال: الـ Bourne shell'),
      caption: t('Try external programs (`w`, `iostat 5`, `ls`, `ping`), the built-in `pwd`, and installing a brand-new `hello` program without modifying the shell.', 'جرّب برامج external (`w` و `iostat 5` و `ls` و `ping`) والـ built-in `pwd`. وبعدين نزّل برنامج `hello` وشوف الـ shell بيشغّله من غير أي تعديل.'),
    },

    part(
      t('Batch, GUI & touchscreen interfaces', 'الـ Batch والـ GUI والـ touchscreen'),
      t('There are other ways to give commands. **Batch** means writing the commands in a file and running them together. A **GUI** uses windows, icons and a mouse. A **touchscreen** uses finger movements. They all ask the same OS for the same services; only the way you ask is different, and real systems usually offer more than one.', 'فيه طرق تانية تدّي بيها أوامر. الـ **batch** يعني تكتب الأوامر في file وتشغّلهم مرة واحدة. الـ **GUI** فيها windows و icons وماوس. والـ **touchscreen** بحركة الصوابع. كلهم بيطلبوا نفس الخدمات من نفس الـ OS، الفرق بس في طريقة الطلب، والأنظمة الحقيقية غالبًا فيها أكتر من طريقة.'),
    ),
    {
      kind: 'table',
      caption: t('CLI vs Batch vs GUI vs Touchscreen', 'مقارنة: CLI و Batch و GUI و Touchscreen'),
      headers: [
        t('Interface', 'الواجهة'),
        t('Interaction & devices', 'بتتعامل معاها إزاي'),
        t('Key characteristics', 'أهم الصفات'),
        t('Main strength', 'أهم ميزة'),
      ],
      rows: [
        [
          t('CLI', 'CLI'),
          t('Text commands typed via **keyboard**', 'أوامر مكتوبة بالـ **keyboard**'),
          t('Run by a command interpreter (**shell**); user enters exact command names', 'بيشغّلها command interpreter (**shell**)، ولازم تكون عارف الأوامر'),
          t('Precise, scriptable, fast for experts', 'دقيقة وسريعة للخبير، وينفع تعمل بيها scripts'),
        ],
        [
          t('Batch', 'Batch'),
          t('Commands and control directives placed in **files** and executed together', 'الأوامر وتعليمات التحكم بتتكتب في **files** وبتتنفّذ مرة واحدة'),
          t('No prompt-by-prompt interaction; the OS executes the file as a job', 'مفيش تفاعل أمر بأمر، النظام بينفّذ الـ file كله كـ job واحدة'),
          t('Automates repetitive unattended jobs', 'كويسة للشغل المتكرر اللي مش محتاج حد قاعد'),
        ],
        [
          t('GUI', 'GUI'),
          t('**Mouse, keyboard, monitor** — point and click', '**Mouse و keyboard و monitor**، تشاور وتدوس'),
          t('**Desktop metaphor** invented at **Xerox PARC (1970s)**; **icons** represent files, programs, and actions; mouse buttons show info/options, execute functions, or open **folders**', '**Desktop metaphor** (من **Xerox PARC** في السبعينات). الـ **icons** بتمثّل files وبرامج و actions. وزراير الماوس بتعرض معلومات أو options، أو تنفّذ function، أو تفتح **folder**'),
          t('==Intuitive and user-friendly==', '==سهلة وواضحة للمستخدم (intuitive and user-friendly)=='),
        ],
        [
          t('Touchscreen', 'Touchscreen'),
          t('**No mouse** (not possible or not desired); **virtual keyboard** for text', '**من غير ماوس**، ومعاها **virtual keyboard** للكتابة'),
          t('Actions and selection are based on **motions (gestures)** directly on icons', 'الاختيار والتنفيذ بـ **حركات الصوابع (gestures)**'),
          t('Built for phones & tablets', 'معمولة للموبايل والتابلت'),
        ],
      ],
      trap: t('The defining advantage of a GUI over a CLI is being ==more intuitive and user-friendly== — not raw execution speed, portability, or scripting power.', 'أهم ميزة للـ GUI عن الـ CLI إنها ==أسهل وأوضح للمستخدم==، مش إنها أسرع أو portable أكتر أو أقوى في الـ scripting.'),
    },
    {
      kind: 'table',
      caption: t('How real systems combine CLI and GUI', 'الأنظمة الحقيقية بتجمع CLI و GUI إزاي'),
      headers: [
        t('Operating system', 'نظام التشغيل'),
        t('Primary interface & CLI/GUI mix', 'الواجهة الأساسية والتانية'),
      ],
      rows: [
        [
          t('Microsoft Windows'),
          t('Primary **GUI** paired with a CLI `"command"` shell', '**GUI** أساسية ومعاها CLI shell اسمه `"command"`'),
        ],
        [
          t('Apple Mac OS X'),
          t('**“Aqua” GUI** over a **UNIX kernel** underneath, with UNIX shells available', '**Aqua GUI** فوق **UNIX kernel** ومعاه shells'),
        ],
        [
          t('UNIX & Linux'),
          t('Primary **CLI** with optional GUI interfaces: **CDE, KDE, GNOME**', '**CLI** أساسية ومعاها GUI اختيارية: **CDE و KDE و GNOME**'),
        ],
      ],
    },
    {
      kind: 'recap',
      items: [
        t('OS = execution environment for programs + services to programs and users.', 'الـ OS = بيئة لتنفيذ البرامج + خدمات للبرامج والمستخدمين.'),
        t('**6 user-helpful**: UI (CLI/Batch/GUI), program execution, I/O, file systems, communications, error detection.', '**6 للمستخدم**: UI وتنفيذ البرامج و I/O و files و communications و error detection.'),
        t('**3 system-efficiency**: resource allocation, accounting, protection & security (precautions instituted throughout the system).', '**3 لكفاءة النظام**: resource allocation و accounting و protection & security (في النظام كله).'),
        t('**Command interpreter**: gets and executes the next user command; lives in the kernel or as a special program; external program names avoid modifying the shell.', 'الـ **command interpreter** بياخد الـ command اللي بعده وينفّذه، وممكن يبقى في الـ kernel أو برنامج خاص. ولو الـ commands أسامي برامج، مش محتاج تعدّل الـ shell.'),
        t('**GUI** (Xerox PARC, 1970s) wins on being **intuitive and user-friendly**; **Touchscreen** replaces the mouse with gestures and a virtual keyboard.', 'الـ **GUI** (من Xerox PARC) أسهل وأوضح، والـ **touchscreen** بالـ gestures والـ virtual keyboard.'),
      ],
    },
  ],
  keyTerms: [
    {
      term: 'Command interpreter',
      definition: t('CLI service (shell) included in the kernel or run as a special program that obtains and executes the next user command.', 'خدمة CLI (shell) في الـ kernel أو برنامج خاص، بتاخد الـ command اللي بعده وتنفّذه.'),
    },
    {
      term: 'Batch interface',
      definition: t('UI where commands and control directives are entered into files and executed together.', 'بتكتب الأوامر في files وبتتنفّذ مرة واحدة.'),
    },
    {
      term: 'Shell',
      definition: t('One of multiple flavors of command interpreter (e.g., Bourne shell).', 'نوع من أنواع الـ command interpreter (زي Bourne shell).'),
    },
    {
      term: 'GUI',
      definition: t('User-friendly desktop-metaphor interface using icons, folders, and a mouse (Xerox PARC, 1970s).', 'desktop metaphor سهل، فيه icons و folders وماوس (من Xerox PARC في السبعينات).'),
    },
    {
      term: 'Resource allocation',
      definition: t('System-efficiency service allocating CPU, memory, files, and I/O devices among concurrent users/jobs.', 'خدمة لكفاءة النظام بتوزّع الـ CPU والـ memory والـ files والـ I/O على الـ users والـ jobs.'),
    },
    {
      term: 'Protection vs Security',
      definition: t('Protection controls internal access to resources; security defends against outsiders via user authentication and I/O defense.', 'الـ protection بتتحكم في الوصول للموارد، والـ security بتحمي بالـ user authentication وحماية الـ I/O devices.'),
    },
  ],
}
