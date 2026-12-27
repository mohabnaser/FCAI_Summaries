import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 4: system programs, OS design goals, policy vs mechanism, implementation languages. */
export const programsDesign: Section = {
  id: 'c2-programs-design',
  chapterId: 'chapter-2',
  order: 4,
  kicker: 'Lesson 04',
  title: 'System Programs, Design & Implementation',
  shortTitle: 'Programs & Design',
  tldr: t('**System programs** bundle useful system calls into a convenient environment for program development and execution — defining **most users’ view of the OS**. In OS design, separating ==Policy (WHAT)== from ==Mechanism (HOW)== yields ==maximum flexibility== when policy decisions change later.', 'الـ **system programs** بتجمع system calls مفيدة وبتعمل بيئة مريحة لتطوير البرامج وتشغيلها، وهي **اللي معظم المستخدمين شايفينه من الـ OS**. وفي التصميم، فصل ==الـ policy (هنعمل إيه)== عن ==الـ mechanism (هنعمله إزاي)== بيدّي ==أقصى مرونة (maximum flexibility)== لو القرار اتغير بعدين.'),
  summary: t('The system-program utilities that shape most users’ view of the OS, the contrast between user and system design goals, the policy-vs-mechanism separation principle, and the multi-language mix used to build operating systems.', 'الـ system programs اللي معظم الناس شايفاها على إنها الـ OS، وأهداف التصميم للمستخدم والنظام، وفصل الـ policy عن الـ mechanism، واللغات اللي الـ OS بيتكتب بيها.'),
  estimatedMinutes: 14,
  quizId: 'quiz-c2-programs-design',
  blocks: [
    part(
      t('System programs', 'الـ system programs'),
      t('When you delete a file by dragging it to the trash, you do not call the kernel; you use a ready program that does it for you. Such programs are **system programs**. They come with the OS but are not the kernel, and they ==provide a convenient environment for program development and execution==. The lecture also lists **application programs** and **background services** next to these categories, although applications are not typically considered part of the OS.', 'لما بتمسح file بإنك ترميه في الـ trash، إنت مبتناديش الـ kernel، إنت بتستخدم برنامج جاهز بيعمل ده بدالك. البرامج دي اسمها **system programs**: بتيجي مع الـ OS بس مش هي الـ kernel، و==بتوفّر بيئة مريحة لتطوير البرامج وتشغيلها==. والمحاضرة بتذكر معاهم **application programs** و **background services**، مع إن الـ applications في العادي مش جزء من الـ OS.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'layers',
          title: 'Simple wrappers to complex tools',
          body: t('==Some are simply user interfaces to system calls; others are considerably more complex.==', '==بعضها مجرد واجهة بسيطة للـ system calls، وبعضها أصعب بكتير== (زي الـ compilers والـ linkage editors).'),
          tone: 'cyan',
        },
        {
          icon: 'eye',
          title: 'What users actually see',
          body: t('==Most users’ view of the operating system is defined by system programs==, not the actual system calls underneath.', '==معظم المستخدمين شايفين الـ OS من خلال الـ system programs==، مش الـ system calls اللي تحتها.'),
          tone: 'violet',
        },
      ],
    },
    {
      kind: 'cards',
      title: t('Six core utility & development categories', '6 أنواع أساسية من الـ system programs'),
      columns: 3,
      items: [
        {
          icon: 'folder',
          tag: '1 · File management',
          title: 'File management',
          body: t('Create, delete, copy, rename, print, dump, list, and generally manipulate files and directories.', 'إنشاء ومسح ونسخ وتغيير اسم وطباعة وعرض وإدارة الـ files والـ directories.'),
          tone: 'cyan',
        },
        {
          icon: 'gauge',
          tag: '2 · Status',
          title: 'Status information',
          body: t('Reports date, time, available memory, disk space, and user count — plus detailed performance, logging, and debugging info formatted to output. Some systems keep a **registry** to store and retrieve configuration info.', 'بتعرض التاريخ والوقت والـ memory والـ disk المتاحين وعدد الـ users ومعلومات performance و logging و debugging. وفيه أنظمة عندها **registry** تحفظ فيه الـ configuration.'),
          tone: 'teal',
        },
        {
          icon: 'file',
          tag: '3 · Modification',
          title: 'File modification',
          body: t('**Text editors** to create and modify files, plus special commands to search file contents or transform text.', '**Text editors** عشان تنشئ وتعدّل files، وأوامر تدوّر جوه الـ files أو تغيّر النص.'),
          tone: 'violet',
        },
        {
          icon: 'code',
          tag: '4 · Languages',
          title: 'Programming-language support',
          body: t('**Compilers, assemblers, debuggers, and interpreters** are sometimes provided with the OS.', '**Compilers و assemblers و debuggers و interpreters** ممكن تيجي مع النظام.'),
          tone: 'amber',
        },
        {
          icon: 'package',
          tag: '5 · Loading',
          title: 'Program loading & execution',
          body: t('**Loaders** (absolute, relocatable, overlay — place programs into memory), **linkage editors** (combine object modules and libraries into an executable), and high-level/machine-language debuggers.', '**Loaders** (absolute و relocatable و overlay) بتحمّل البرامج في الـ memory، و **linkage editors** بتوصّل الـ object files بالـ libraries، ومعاهم debugging systems.'),
          tone: 'rose',
        },
        {
          icon: 'network',
          tag: '6 · Comms',
          title: 'Communications',
          body: t('Provide mechanisms for creating **virtual connections** among processes, users, and computer systems.', 'بتعمل **virtual connections** بين processes و users وأجهزة.'),
          tone: 'lime',
        },
      ],
    },
    {
      kind: 'versus',
      title: t('Background services vs application programs', 'الـ background services والـ application programs'),
      left: {
        title: 'Background services',
        icon: 'settings',
        tone: 'teal',
        tagline: t('Known as services, subsystems, daemons', 'اسمهم services أو subsystems أو daemons'),
      },
      right: {
        title: 'Application programs',
        icon: 'app',
        tone: 'amber',
        tagline: t('Don’t pertain to the system; not typically part of the OS', 'مش بتوع النظام نفسه، وفي العادي مش جزء من الـ OS'),
      },
      rows: [
        {
          aspect: t('How launched', 'بتشتغل إزاي'),
          left: t('**Launch at boot time** automatically', '**لوحدها وقت الـ boot**'),
          right: t('Launched by users via command line, mouse click, or **finger poke**', 'المستخدم بيشغّلها بـ command أو ماوس أو **لمسة**'),
        },
        {
          aspect: t('Lifetime', 'بتفضل قد إيه'),
          left: t('Some handle startup tasks then terminate; others run **from boot to shutdown**', 'بعضها بيعمل شغل البداية ويخلص، وبعضها شغّال **من الـ boot لحد ما تقفل الجهاز**'),
          right: t('Run as long as the user keeps them active', 'طول ما المستخدم مشغّلها'),
        },
        {
          aspect: t('Examples', 'أمثلة'),
          left: t('Disk checking, process scheduling, error logging, printing', 'Disk checking و process scheduling و error logging و printing'),
          right: t('Web browsers, games, word processors', 'Web browsers و games و word processors'),
        },
        {
          aspect: t('Execution context', 'بتشتغل في أنهي context'),
          left: t('Run in ==user context, NOT kernel context==', 'في الـ ==user context، مش الـ kernel context=='),
          right: t('Run in user context', 'في الـ user context'),
        },
      ],
      trap: t('Even though **daemons / background services** start at boot to support OS facilities, they execute in ==user context, NOT kernel context==.', 'الـ **daemons (background services)** بتبدأ وقت الـ boot، بس برضه بتشتغل في الـ ==user context مش الـ kernel context==.'),
    },

    part(
      t('OS design goals & policy vs mechanism', 'أهداف تصميم الـ OS، والـ policy والـ mechanism'),
      t('There is no single best OS: a phone and a bank server need different things. So OS design is **not “solvable”**, and **internal structures vary widely**. Design starts with goals and specifications, which depend on the hardware and the type of system. One idea helps everywhere: separate the **decision** (policy) from the **tool** that carries it out (mechanism). “The meeting lasts one hour” is a decision; the clock is the tool.', 'مفيش OS واحد هو الأحسن: الموبايل وسيرفر البنك محتاجين حاجات مختلفة. عشان كده تصميم الـ OS **ملوش حل واحد (not solvable)**، و**التركيب الداخلي بيختلف جدًا** من نظام للتاني. بنبدأ بالأهداف والمواصفات، ودي بتعتمد على الـ hardware ونوع النظام. وفيه فكرة بتنفع في كل حتة: افصل **القرار** (policy) عن **الأداة** اللي بتنفّذه (mechanism). «الاجتماع ساعة واحدة» ده قرار، والساعة اللي على الحيطة هي الأداة.'),
    ),
    {
      kind: 'versus',
      title: t('User goals vs system goals', 'الـ user goals والـ system goals'),
      left: { title: 'User goals', icon: 'user', tone: 'amber', tagline: t('How the OS feels to use', 'الـ OS مريح في الاستخدام ولا لأ') },
      right: { title: 'System goals', icon: 'settings', tone: 'cyan', tagline: t('How the OS is engineered', 'الـ OS معمول كويس ولا لأ') },
      rows: [
        {
          aspect: t('Usability & engineering', 'الاستخدام والبناء'),
          left: t('**Convenient to use**, **easy to learn**', '**مريح** و**سهل تتعلمه**'),
          right: t('**Easy to design**, **implement**, and **maintain**', '**سهل في التصميم والتنفيذ والصيانة**'),
        },
        {
          aspect: t('Quality attributes', 'صفات الجودة'),
          left: t('**Reliable**, **safe**, **fast**', '**Reliable** و **safe** و **fast**'),
          right: t('**Flexible**, **reliable**, **error-free**, **efficient**', '**Flexible** و **reliable** و **error-free** و **efficient**'),
        },
      ],
      verdict: t('**Reliable** is the one goal shared by both lists.', 'الـ **reliable** هي الصفة الوحيدة الموجودة في القايمتين.'),
    },
    {
      kind: 'versus',
      title: t('Policy vs mechanism', 'الـ policy والـ mechanism'),
      left: { title: 'Policy', icon: 'target', tone: 'violet', tagline: t('==WHAT== will be done?', 'هنعمل ==إيه (WHAT)==؟') },
      right: { title: 'Mechanism', icon: 'settings', tone: 'teal', tagline: t('==HOW== to do it?', 'هنعمله ==إزاي (HOW)==؟') },
      rows: [
        {
          aspect: t('Core role', 'دوره'),
          left: t('Policies decide ==what will be done==', 'الـ policy بتقرر ==هنعمل إيه=='),
          right: t('Mechanisms determine ==how to do something==', 'الـ mechanism بيحدد ==هنعمله إزاي=='),
        },
        {
          aspect: t('How often it changes', 'بيتغير قد إيه'),
          left: t('Changes often — across sites and over time', 'كتير، من مكان لمكان ومن وقت لوقت'),
          right: t('Rarely changes; built once and reused', 'نادرًا، بنبنيه مرة ونستخدمه على طول'),
        },
        {
          aspect: t('Classic example', 'المثال المشهور'),
          left: t('Deciding **how long** to set the timer for a particular user/process', 'هنظبط الـ timer على **قد إيه** لـ user معيّن'),
          right: t('The **timer construct** that enforces CPU protection', '**الـ timer نفسه** اللي بيحمي الـ CPU'),
        },
      ],
      verdict: t('Separating policy from mechanism ==allows maximum flexibility if policy decisions are to be changed later==. Specifying and designing an OS is a highly creative task of software engineering.', 'فصل الـ policy عن الـ mechanism ==بيدّي أقصى مرونة (maximum flexibility) لو عايزين نغيّر الـ policy بعدين==. وتصميم الـ OS شغل إبداعي في الـ software engineering.'),
      trap: t('Never swap the definitions: ==Policy = WHAT== will be done, ==Mechanism = HOW== to do it. Separating them achieves ==maximum flexibility== — not raw speed, simpler code, or fewer system calls.', 'متعكسش التعريفين: ==Policy = WHAT== و==Mechanism = HOW==. وفايدة الفصل هي ==أقصى مرونة (maximum flexibility)==، مش السرعة ولا تقليل الـ system calls.'),
    },
    {
      kind: 'visual',
      id: 'policy-mechanism-lab',
      title: t('Policy vs Mechanism separation lab', 'جرّب فصل الـ policy عن الـ mechanism'),
      caption: t('Swap policies across Timer, Scheduling, and Access Control while watching the underlying kernel mechanism remain completely unchanged.', 'غيّر الـ policy في الـ timer والـ scheduling والـ access control، وشوف الـ mechanism في الـ kernel مبيتغيرش.'),
    },

    part(
      t('Implementation languages', 'الـ OS بيتكتب بأنهي لغات'),
      t('**Assembly** is written for one type of CPU: it is fast and gives full control, but it must be rewritten for another CPU. A **high-level language** such as C can be compiled for many CPUs, which makes the system **portable**. OS implementation evolved from **assembly** → system languages (**Algol, PL/1**) → **C and C++**, and real systems use a mix.', 'الـ **assembly** بيتكتب لنوع CPU واحد: سريع وبيدّيك تحكم كامل، بس لازم يتكتب من جديد لأي CPU تاني. الـ **high-level language** زي C ينفع تتعمل compile لكذا CPU، وده بيخلّي النظام **portable**. كتابة أنظمة التشغيل اتطورت من **assembly** لـ (**Algol و PL/1**) لـ **C و C++**، والأنظمة الحقيقية بتستخدم خليط.'),
    ),
    {
      kind: 'layers',
      title: t('Language mix inside a modern OS', 'خليط اللغات جوه OS حديث'),
      layers: [
        {
          label: 'Systems programs',
          icon: 'app',
          tone: 'violet',
          detail: t('Written in C, C++, and scripting languages.', 'مكتوبة بـ C و C++ و scripting languages.'),
          chips: ['C / C++', 'PERL', 'Python', 'shell scripts'],
        },
        {
          label: 'Main OS body',
          icon: 'code',
          tone: 'teal',
          detail: t('Written mainly in C.', 'معظمه مكتوب بـ C.'),
          chips: ['C'],
        },
        {
          label: 'Lowest hardware levels',
          icon: 'chip',
          tone: 'rose',
          detail: t('Written in assembly for direct hardware control.', 'أوطى مستوى مكتوب بـ assembly عشان يتحكم في الـ hardware مباشرة.'),
          chips: ['assembly'],
        },
      ],
    },
    {
      kind: 'versus',
      title: t('High-level languages vs assembly', 'الـ high-level languages والـ assembly'),
      left: { title: 'More high-level language', icon: 'code', tone: 'teal', tagline: t('C, C++', 'زي C و C++') },
      right: { title: 'Assembly', icon: 'chip', tone: 'rose', tagline: t('Hardware-specific', 'خاصة بنوع CPU واحد') },
      rows: [
        {
          aspect: t('Portability', 'الـ portability'),
          left: t('**Easier to port** to other hardware architectures', '**أسهل تنقلها (port)** لـ hardware تاني'),
          right: t('Must be rewritten for each CPU architecture', 'لازم تتكتب من جديد لكل CPU'),
        },
        {
          aspect: t('Speed', 'السرعة'),
          left: t('**Slower** than hand-tuned assembly', '**أبطأ** من assembly مكتوبة كويس'),
          right: t('Fastest direct hardware execution', 'أسرع تنفيذ مباشر على الـ hardware'),
        },
      ],
      verdict: t('**Emulation** can also allow an OS to run on non-native hardware.', 'والـ **emulation** ممكن تشغّل الـ OS على hardware مش بتاعه.'),
    },
    {
      kind: 'recap',
      items: [
        t('System programs = convenient environment for program development & execution (from thin syscall wrappers to complex tools); they define most users’ view of the OS.', 'الـ system programs = بيئة مريحة لتطوير البرامج وتشغيلها، من واجهات بسيطة لأدوات صعبة، وهي اللي معظم الناس شايفاها من الـ OS.'),
        t('Background services (**daemons**) launch at boot but run in **user context**, not kernel context; application programs are not part of the OS.', 'الـ background services (**daemons**) بتبدأ وقت الـ boot بس في الـ **user context**، والـ applications مش جزء من الـ OS.'),
        t('User goals vs System goals share **reliable**; **Policy = WHAT**, **Mechanism = HOW**; separating them yields **maximum flexibility**.', 'الـ user goals والـ system goals مشتركين في **reliable**. و **Policy = WHAT** و **Mechanism = HOW**، وفصلهم بيدّي **أقصى مرونة**.'),
        t('OS language mix: lowest levels in assembly, main body in C, system programs in C/C++/scripting; high-level = portable but slower; **emulation** runs an OS on non-native hardware.', 'اللغات: تحت خالص assembly، والأساسي C، والـ system programs بـ C/C++/scripting. الـ high-level أسهل في النقل بس أبطأ، والـ **emulation** بتشغّل الـ OS على hardware مش بتاعه.'),
      ],
    },
  ],
  keyTerms: [
    {
      term: 'System programs',
      definition: t('Software providing a convenient environment for program development and execution.', 'برامج بتوفّر بيئة مريحة لتطوير البرامج وتشغيلها.'),
    },
    {
      term: 'Daemon',
      definition: t('Background service (subsystem) launched at boot time that runs in user context.', 'background service بيبدأ وقت الـ boot وبيشتغل في الـ user context.'),
    },
    {
      term: 'Registry',
      definition: t('System store used to save and retrieve configuration information.', 'مكان في بعض الأنظمة بيتحفظ فيه الـ configuration.'),
    },
    {
      term: 'Policy',
      definition: t('Design decision specifying WHAT will be done (likely to change over time and sites).', 'قرار: هنعمل إيه (WHAT)، وبيتغير حسب المكان والوقت.'),
    },
    {
      term: 'Mechanism',
      definition: t('Implementation specifying HOW to do something (reusable across policy changes).', 'الأداة: هنعمله إزاي (HOW)، ومبيتغيرش لما الـ policy تتغير.'),
    },
  ],
}
