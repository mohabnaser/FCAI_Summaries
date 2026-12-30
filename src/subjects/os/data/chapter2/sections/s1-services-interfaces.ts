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
    'OS services split into **6 user-helpful** services (`U-P-I-F-C-E`) and **3 system-efficiency** services (`R-A-P`: resource allocation, accounting, protection & security). The **command interpreter (CLI)** gets and executes the next user command; the **GUI** stands out for being ==intuitive and user-friendly==.',
    'خدمات الـ OS مجموعتين: **6 بتساعد المستخدم** (`U-P-I-F-C-E`) و**3 لكفاءة النظام** (`R-A-P`: resource allocation و accounting و protection & security). الـ **command interpreter** وظيفته ياخد الأمر التالي وينفّذه، والـ **GUI** ميزتها إنها ==سهلة وواضحة للمستخدم (intuitive and user-friendly)==.',
  ),
  summary: t(
    'How to classify any OS service instantly using the 1-user test, what a command interpreter (shell) actually does when you type a command, and how CLI, Batch, GUI, and Touchscreens compare.',
    'إزاي تصنّف أي خدمة للـ OS في ثانية باختبار المستخدم الواحد، والـ command interpreter (الـ shell) بيعمل إيه بالظبط لما تكتب أمر، والفرق بين CLI و Batch و GUI و Touchscreen.',
  ),
  estimatedMinutes: 11,
  quizId: 'quiz-c2-services-interfaces',
  blocks: [
    part(
      t('Operating-system services: the 1-user test', 'خدمات نظام التشغيل: اختبار المستخدم الواحد'),
      t(
        'Suppose Mona types `cp notes.txt copy.txt` on a computer with **only ONE user and ONE program**. Does she still need a way to type commands, load `cp`, read and write files, and see if the disk is full? **YES** — those are the **6 user-helpful services**. Now ask: does a 1-user, 1-program machine need someone dividing CPU time between users, logging who used how much, or stopping Omar from reading Mona’s notes? **NO!** Those **3 system-efficiency services** exist strictly because multiple users and programs **share** one machine.',
        'تخيّل Mona بتكتب `cp notes.txt copy.txt` على كمبيوتر عليه **مستخدم واحد وبرنامج واحد بس**. هل لسه محتاجة تكتب الأمر، وتشغّل `cp`، وتفتح وتكتب ملفات، وتعرف لو الـ disk اتملى؟ **أيوه!** — ودول الـ **6 خدمات اللي بتساعد المستخدم**. طب هل جهاز عليه شخص واحد وبرنامج واحد محتاج حد يقسّم الـ CPU بين الناس، أو يحسب كل واحد استهلك قد إيه، أو يمنع Omar يقرا ملفات Mona؟ **لأ!** — الـ **3 خدمات بتوع كفاءة النظام** موجودين بس عشان الناس والبرامج **بتشارك** نفس الجهاز.',
      ),
    ),
    {
      kind: 'visual',
      id: 'os-services-map',
      title: t('A view of operating-system services', 'خريطة خدمات نظام التشغيل'),
      caption: t(
        'Follow Mona’s command from the user interface (CLI/GUI/Batch), down through system calls into OS services, and finally to the hardware.',
        'تابع أمر Mona من الـ user interface، نازل عبر الـ system calls لخدمات الـ OS، ولحد الـ hardware تحت.',
      ),
    },
    {
      kind: 'cards',
      title: t('Group 1 · Six services helpful to the user (U-P-I-F-C-E)', 'المجموعة 1 · 6 خدمات بتساعد المستخدم (U-P-I-F-C-E)'),
      columns: 2,
      items: [
        {
          icon: 'monitor',
          tag: 'U · Interface',
          title: 'User interface (UI)',
          body: t(
            'Almost every OS offers a UI — **Command-Line Interface (CLI)**, **Batch**, or **Graphics User Interface (GUI)**.',
            'تقريبًا كل OS بيوفّر واجهة مستخدم: **CLI** أو **Batch** أو **GUI**.',
          ),
          chips: ['CLI', 'Batch', 'GUI'],
          tone: 'cyan',
        },
        {
          icon: 'play',
          tag: 'P · Execution',
          title: 'Program execution',
          body: t(
            'Load a program (like `cp`) into RAM, run it, and end it — **normally or abnormally** (on error).',
            'يحمّل البرنامج (زي `cp`) في الـ RAM ويشغّله وينهيه **عادي (normally)** أو **بسبب خطأ (abnormally)**.',
          ),
          tone: 'teal',
        },
        {
          icon: 'printer',
          tag: 'I · I/O',
          title: 'I/O operations',
          body: t(
            'A running program may need I/O involving **a file or an I/O device** (users cannot drive devices directly).',
            'البرنامج الشغّال ممكن يحتاج I/O على **ملف أو جهاز** (المستخدم ممنوع يتحكم في الأجهزة مباشرة).',
          ),
          tone: 'violet',
        },
        {
          icon: 'folder',
          tag: 'F · Files',
          title: 'File-system manipulation',
          body: t(
            'Read, write, create, delete, search files and directories, list info, and **manage permissions**.',
            'قراءة وكتابة وإنشاء ومسح وبحث في الـ files والـ directories، وعرض معلوماتها، و**إدارة الـ permissions**.',
          ),
          tone: 'amber',
        },
        {
          icon: 'send',
          tag: 'C · Comms',
          title: 'Communications',
          body: t(
            'Processes exchange data on one machine or over a network via **shared memory** or **message passing** (packets moved by the OS).',
            'الـ processes بتتبادل بيانات على نفس الجهاز أو عبر شبكة بـ **shared memory** أو **message passing** (الـ OS ينقل الـ packets).',
          ),
          tone: 'rose',
        },
        {
          icon: 'alert',
          tag: 'E · Errors',
          title: 'Error detection',
          body: t(
            'Constantly detects errors in **CPU/memory hardware, I/O devices, or user programs** and acts to keep computing consistent (plus debugging tools).',
            'بيراقب الأخطاء في **الـ CPU والـ memory والـ I/O وبرامج المستخدم** ويتصرف صح (ومعاه أدوات debugging).',
          ),
          tone: 'lime',
        },
      ],
    },
    {
      kind: 'steps',
      title: t('Group 2 · Three services for system efficiency via resource sharing (R-A-P)', 'المجموعة 2 · 3 خدمات لكفاءة النظام نفسه عبر مشاركة الموارد (R-A-P)'),
      steps: [
        {
          title: t('R · Resource allocation', 'R · توزيع الموارد (Resource allocation)'),
          body: t(
            'When multiple users or jobs run concurrently, allocates **CPU cycles, main memory, file storage** (special allocation code) and **I/O devices** (general request/release code).',
            'لما كذا مستخدم أو job يشتغلوا مع بعض، بيوزّع **وقت الـ CPU والـ RAM والتخزين** (بكود توزيع خاص) و**أجهزة الـ I/O** (بكود طلب وتحرير عام).',
          ),
        },
        {
          title: t('A · Accounting', 'A · المحاسبة والتسجيل (Accounting)'),
          body: t(
            'Keeps track of **which users use how much and what kinds** of computer resources (for billing or usage stats).',
            'بيسجّل **مين استخدم قد إيه** ومن أنهي نوع من موارد الجهاز (للمحاسبة أو الإحصائيات).',
          ),
        },
        {
          title: t('P · Protection & security', 'P · الحماية والأمن (Protection & security)'),
          body: t(
            '**Protection** controls all access to system resources so concurrent processes never interfere; **security** defends against outsiders via **user authentication** and I/O checks — precautions must span **the entire system**.',
            'الـ **protection** بيتحكم في كل وصول للموارد عشان العمليات متبوّظش على بعض؛ والـ **security** بيحمي من برّه بـ **user authentication** وحماية الـ I/O — ولازم تتطبق في **النظام كله**.',
          ),
        },
      ],
      trap: t(
        'Watch combined lists carefully! ==Resource allocation==, ==Accounting==, and ==Protection & security== are strictly **system-efficiency** services — **never** user-helpful services. Check EVERY service in a sentence individually!',
        'خد بالك من الجُمل اللي بتجمع خدمتين مع بعض! الـ ==resource allocation== والـ ==accounting== والـ ==protection & security== بتوع **كفاءة النظام** — **مش** بتوع مساعدة المستخدم. راجع كل خدمة في الجملة لوحدها!',
      ),
    },
    {
      kind: 'trace',
      title: t('Worked check: classifying real university-server events', 'مثال عملي: صنّف أحداث حقيقية على سيرفر الجامعة'),
      headers: [
        t('Real Event', 'الحدث الحقيقي'),
        t('Service', 'الخدمة'),
        t('Group (1-User Test)', 'المجموعة (باختبار المستخدم الواحد)'),
      ],
      rows: [
        {
          cells: [
            t('Mona copies `notes.txt` and sees “Disk full”', 'Mona بتنسخ `notes.txt` وظهرلها “Disk full”'),
            t('File manipulation + Error detection', 'File manipulation + Error detection'),
            t('**User-helpful** (needed even with 1 user)', '**تساعد المستخدم** (محتاجها حتى لو مستخدم واحد)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('Server limits each student to 2 GB RAM and logs monthly CPU hours', 'السيرفر يحدد 2 GB لكل طالب ويسجّل ساعات الـ CPU شهريًا'),
            t('**Resource allocation** + **Accounting**', '**Resource allocation** + **Accounting**'),
            t('**System-efficiency** (pointless with 1 user!)', '**كفاءة النظام** (ملهاش لازمة لمستخدم واحد!)'),
          ],
        },
        {
          cells: [
            t('Server blocks Omar from opening Mona’s folder', 'السيرفر يمنع Omar يفتح فولدر Mona'),
            t('**Protection & security**', '**Protection & security**'),
            t('**System-efficiency** (exists because the machine is shared)', '**كفاءة النظام** (موجودة لأن الجهاز مشترك)'),
          ],
        },
      ],
    },
    {
      kind: 'hook',
      title: t('Nine services, two clean groups', '9 خدمات في مجموعتين'),
      phrase: 'U-P-I-F-C-E helps you; R-A-P runs the shared house.',
    },

    part(
      t('The Command Interpreter (CLI / Shell)', 'الـ Command Interpreter (CLI / Shell)'),
      t(
        'When Mona types `cp notes.txt copy.txt`, the **shell** does **NOT** copy the file itself — it reads her text line, looks up the program named `cp`, and launches it! That program reading and running commands is the **command interpreter** (multiple flavors are called **shells**, like the Bourne shell). Depending on the OS, it lives **inside the kernel** OR runs as a **special systems program** started when a job starts or a user logs on.',
        'لما Mona تكتب `cp notes.txt copy.txt`، الـ **shell** مش هو اللي بينسخ الملف بنفسه — هو بس بيقرا السطر اللي كتبته، يدوّر على برنامج اسمه `cp`، ويشغّله! البرنامج ده اسمه **command interpreter** (ولما يكون فيه كذا نسخة منه بنسميهم **shells** زي Bourne shell). وفي بعض الأنظمة بيكون جوه **الـ kernel**، وفي أنظمة تانية بيشتغل كـ **special systems program** أول ما الـ job تبدأ أو المستخدم يعمل log on.',
      ),
    ),
    {
      kind: 'flow',
      title: t('Main loop of the command interpreter', 'الـ command interpreter شغّال إزاي'),
      steps: [
        { icon: 'terminal', label: '1 · Show prompt', detail: t('Displays prompt (e.g., `pbg$`) and waits.', 'يعرض الـ prompt (زي `pbg$`) ويستنى.'), tone: 'cyan' },
        { icon: 'keyboard', label: '2 · Get command', detail: t('==Gets the next user-specified command==.', '==ياخد الأمر التالي== اللي المستخدم كتبه.'), tone: 'violet' },
        { icon: 'search', label: '3 · Resolve it', detail: t('Runs built-in shell code OR finds an external program file.', 'يشوف هو built-in جوه الـ shell ولا اسم برنامج خارجي.'), tone: 'amber' },
        { icon: 'play', label: '4 · Execute it', detail: t('==Executes the command== and prints output.', '==ينفّذ الأمر== ويعرض النتيجة.'), tone: 'teal' },
      ],
      trap: t(
        'The command interpreter’s main function is to ==get and execute the next user-specified command== — it is **NOT** the interface between an API and application programs (that is the API layer) and **NOT** a file manager!',
        'الوظيفة الأساسية للـ command interpreter هي ==ياخد الأمر التالي من المستخدم وينفّذه== — هو **مش** واجهة بين الـ API والتطبيقات و**مش** مدير ملفات!',
      ),
    },
    {
      kind: 'versus',
      title: t('Built-in shell commands vs External program names', 'أوامر جوه الـ shell مقابل أسماء برامج خارجية'),
      left: { title: 'Built-in shell code', icon: 'code', tone: 'amber', tagline: t('Command code lives inside the shell', 'كود الأمر جوه الـ shell نفسه') },
      right: { title: 'External program names', icon: 'package', tone: 'teal', tagline: t('Command = name of a program file', 'الأمر مجرد اسم برنامج على الـ disk') },
      rows: [
        {
          aspect: t('Adding a new command', 'إضافة أمر جديد'),
          left: t('Must **modify and rebuild the shell** itself', 'لازم **تعدّل الـ shell** وتبنيه من جديد'),
          right: t('==Zero shell changes needed== — just drop in a new executable (e.g., `hello`)', '==من غير أي تعديل في الـ shell== — حط البرنامج الجديد بس (زي `hello`)'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'shell-demo',
      title: t('Interactive Bourne shell demo', 'جرّب الـ Bourne shell بنفسك'),
      caption: t(
        'Try external commands (`w`, `ls`, `ping`), built-in `pwd`, and install a brand-new `hello` command without touching the shell code.',
        'جرّب الأوامر الخارجية (`w` و `ls` و `ping`) والداخلي `pwd`، وبعدين نزّل أمر `hello` جديد وشوف الـ shell بيشغّله من غير أي تعديل.',
      ),
    },

    part(
      t('CLI vs Batch vs GUI vs Touchscreen', 'مقارنة واجهات المستخدم: CLI و Batch و GUI و Touchscreen'),
      t(
        'Every interface asks the same OS for the same services — only *how* you ask changes. **Batch** puts commands in a file to run unattended; a **GUI** (desktop metaphor from **Xerox PARC, 1970s**) uses windows, icons, folders, and a mouse; a **touchscreen** replaces the mouse with finger gestures and a virtual keyboard.',
        'كل الواجهات بتطلب نفس الخدمات من نفس الـ OS — الفرق بس في طريقة الطلب. الـ **batch** يحط الأوامر في ملف تتنفذ مرة واحدة؛ الـ **GUI** (فكرة الـ desktop metaphor من **Xerox PARC** في السبعينات) بالماوس والأيقونات والفولدرات؛ والـ **touchscreen** بحركات الصوابع (gestures) وكيبورد وهمي.',
      ),
    ),
    {
      kind: 'table',
      caption: t('Four user interfaces — focus on the exact GUI vs CLI trade-off.', 'الواجهات الأربع — ركّز جدًا في الميزة الأساسية للـ GUI مقابل الـ CLI.'),
      headers: [
        t('Interface', 'الواجهة'),
        t('How You Interact', 'طريقة التعامل'),
        t('Defining Strength', 'أهم ميزة'),
      ],
      rows: [
        [t('**CLI (Shell)**', '**CLI (Shell)**'), t('Typed text commands via keyboard', 'أوامر نصية بالكيبورد'), t('Precise, scriptable, fast for experts', 'دقيق وقابل للـ scripting وسريع للخبير')],
        [t('**Batch**', '**Batch**'), t('Commands & directives placed in **files**', 'أوامر مكتوبة في **ملفات** وتتنفّذ كـ job'), t('Automates repetitive unattended jobs', 'ممتاز للشغل المتكرر بدون تدخل')],
        [t('**GUI**', '**GUI**'), t('Desktop metaphor: **mouse, icons, folders**', '**Desktop metaphor**: ماوس وأيقونات وفولدرات'), t('==More intuitive and user-friendly==', '==أسهل وأوضح للمستخدم (intuitive and user-friendly)==')],
        [t('**Touchscreen**', '**Touchscreen**'), t('**Gestures** + **virtual keyboard** (no mouse)', '**حركات صوابع (gestures)** + كيبورد وهمي (بلا ماوس)'), t('Natural for phones and tablets', 'معمولة للموبايل والتابلت')],
      ],
      trap: t(
        'The defining advantage of a **GUI** over a **CLI** is being ==more intuitive and user-friendly== — **NOT** faster, more portable, or more flexible than a CLI!',
        'الميزة الأساسية للـ **GUI** عن الـ **CLI** إنها ==أسهل وأوضح للمستخدم (intuitive and user-friendly)== — **مش** أسرع ولا portable أكتر ولا أقوى في الـ scripting!',
      ),
    },
    {
      kind: 'details',
      badge: 'Optional reference',
      title: t('How desktop OSs combine CLI and GUI (Windows, Mac OS X, Linux)', 'مرجع إضافي: إزاي الأنظمة الحقيقية بتجمع بين CLI و GUI'),
      blocks: [
        {
          kind: 'table',
          headers: [t('Operating System', 'نظام التشغيل'), t('CLI / GUI Mix', 'الجمع بين CLI و GUI')],
          rows: [
            [t('**Microsoft Windows**'), t('Primary **GUI** paired with a CLI `"command"` shell', '**GUI** أساسية ومعاها CLI shell اسمه `"command"`')],
            [t('**Apple Mac OS X**'), t('**“Aqua” GUI** over a **UNIX kernel** with UNIX shells', '**Aqua GUI** فوق **UNIX kernel** ومعاه shells')],
            [t('**UNIX & Linux**'), t('Primary **CLI** with optional GUIs: **CDE, KDE, GNOME**', '**CLI** أساسية ومعاها GUIs اختيارية: **CDE و KDE و GNOME**')],
          ],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**6 user-helpful services** (`U-P-I-F-C-E`): UI, program execution, I/O, file systems, communications, error detection.', '**6 خدمات للمستخدم** (`U-P-I-F-C-E`): UI، تنفيذ البرامج، I/O، الملفات، التواصل، اكتشاف الأخطاء.'),
        t('**3 system-efficiency services** (`R-A-P`): **resource allocation**, **accounting**, **protection & security** — check every service in a combined statement separately!', '**3 خدمات لكفاءة النظام** (`R-A-P`): **resource allocation**، **accounting**، **protection & security** — راجع كل خدمة لوحدها!'),
        t('**Command interpreter (CLI / shell)**: lives in the kernel OR as a special systems program; main job = **get and execute the next user-specified command**.', 'الـ **command interpreter (CLI / shell)**: جوه الـ kernel أو كبرنامج خاص؛ وظيفته الأساسية **ياخد الأمر التالي وينفّذه**.'),
        t('**GUI** beats CLI on being ==intuitive and user-friendly== (not speed, portability, or scripting).', 'الـ **GUI** تتفوق على الـ CLI في إنها ==سهلة وواضحة للمستخدم== (مش في السرعة أو الـ scripting).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Command interpreter', definition: t('CLI service (shell) in the kernel or as a special program that gets and executes the next user command.', 'خدمة CLI (shell) في الـ kernel أو برنامج خاص، تاخد الأمر التالي وتنفّذه.') },
    { term: 'GUI', definition: t('Intuitive, user-friendly desktop-metaphor interface using icons, folders, and a mouse (Xerox PARC).', 'واجهة رسومية سهلة ومفهومة بالأيقونات والفولدرات والماوس.') },
    { term: 'Batch interface', definition: t('UI where commands and control directives are placed in files and executed together.', 'واجهة تُكتب فيها الأوامر في ملفات وتُنفّذ دفعة واحدة.') },
    { term: 'Resource allocation', definition: t('System-efficiency service dividing CPU, memory, files, and I/O among concurrent users/jobs.', 'خدمة لكفاءة النظام بتوزّع الـ CPU والـ memory والملفات والـ I/O بين المستخدمين.') },
    { term: 'Accounting', definition: t('System-efficiency service tracking which users use how much and what kinds of resources.', 'خدمة لكفاءة النظام بتسجّل كل مستخدم استهلك قد إيه ومن أنهي موارد.') },
  ],
}
