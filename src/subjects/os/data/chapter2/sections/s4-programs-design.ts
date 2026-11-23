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
  examWeight: 'core',
  tldr: t(
    '**System programs** provide a convenient environment for program development and execution — some are thin wrappers over system calls, others are far more complex. In OS design, separating ==Policy (WHAT)== from ==Mechanism (HOW)== yields ==maximum flexibility== when policy decisions change later.',
    'الـ **system programs** بتوفّر بيئة مريحة لتطوير وتنفيذ البرامج — بعضها مجرد واجهات بسيطة للـ system calls وبعضها أعقد بكتير. وفي تصميم الـ OS، فصل ==Policy (إيه اللي هيتعمل)== عن ==Mechanism (إزاي يتعمل)== بيدّيك ==أقصى مرونة (maximum flexibility)== لما قرارات الـ policy تتغير بعدين.',
  ),
  summary: t(
    'The system-program utilities that shape most users’ view of the OS, the split between user and system design goals, the policy-vs-mechanism principle, and the multi-language mix used to build real kernels.',
    'برامج النظام (system programs) اللي بتشكّل نظرة أغلب المستخدمين للـ OS، مع أهداف التصميم للمستخدم والنظام، ومبدأ فصل الـ policy عن الـ mechanism، وخليط لغات البرمجة المستخدمة في تنفيذ أنظمة التشغيل.',
  ),
  estimatedMinutes: 13,
  quizId: 'quiz-c2-programs-design',
  blocks: [
    part(
      t('System programs', 'برامج النظام (System programs)'),
      t(
        'System programs ==provide a convenient environment for program development and execution==.',
        'الـ system programs بتوفّر ==بيئة مريحة لتطوير وتنفيذ البرامج==.',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'layers',
          title: 'Simple wrappers to complex tools',
          body: t(
            '==Some are simply user interfaces to system calls; others are considerably more complex.==',
            '==بعضها مجرد واجهات بسيطة للـ system calls؛ وبعضها أعقد بكتير== (زي الـ compilers والـ linkage editors).',
          ),
          tone: 'cyan',
        },
        {
          icon: 'eye',
          title: 'What users actually see',
          body: t(
            '**Most users’ view of the operating system is defined by system programs**, not the actual system calls underneath.',
            '**نظرة أغلب المستخدمين لنظام التشغيل بتتحدد بالـ system programs**، ومش بالـ system calls الحقيقية اللي تحتها.',
          ),
          tone: 'violet',
        },
      ],
    },
    {
      kind: 'cards',
      title: t('Six core utility & development categories', 'ست فئات أساسية لبرامج النظام والتطوير'),
      columns: 3,
      items: [
        {
          icon: 'folder',
          tag: '1 · File management',
          title: 'File management',
          body: t(
            'Create, delete, copy, rename, print, dump, list, and generally manipulate files and directories.',
            'إنشاء وحذف ونسخ وتغيير أسماء وطباعة وعرض (list/dump) وإدارة الملفات والمجلدات.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'gauge',
          tag: '2 · Status',
          title: 'Status information',
          body: t(
            'Reports date, time, available memory, disk space, and user count — plus detailed performance, logging, and debugging info formatted to output. Some systems keep a **registry** to store and retrieve configuration info.',
            'بتعرض التاريخ والوقت والذاكرة المتاحة ومساحة الـ disk وعدد المستخدمين، مع بيانات مفصلة للأداء والـ logging والـ debugging. وبعض الأنظمة فيها **registry** لتخزين واسترجاع إعدادات النظام.',
          ),
          tone: 'teal',
        },
        {
          icon: 'file',
          tag: '3 · Modification',
          title: 'File modification',
          body: t(
            '**Text editors** to create and modify files, plus special commands to search file contents or transform text.',
            '**محررات النصوص (text editors)** لإنشاء وتعديل الملفات، مع أوامر خاصة للبحث داخل محتوى الملفات أو تحويل النصوص.',
          ),
          tone: 'violet',
        },
        {
          icon: 'code',
          tag: '4 · Languages',
          title: 'Programming-language support',
          body: t(
            '**Compilers, assemblers, debuggers, and interpreters** are sometimes provided with the OS.',
            '**المترجمات (compilers)** والـ **assemblers** والـ **debuggers** والـ **interpreters** بتتوفّر أحيانًا مع النظام.',
          ),
          tone: 'amber',
        },
        {
          icon: 'package',
          tag: '5 · Loading',
          title: 'Program loading & execution',
          body: t(
            '**Loaders** (absolute, relocatable, overlay — place programs into memory to run), **linkage editors** (combine compiled object modules and libraries into one executable), and high-level/machine-language debuggers.',
            '**الـ loaders** (absolute و relocatable و overlay — بتحمّل البرنامج في الـ memory للتشغيل)، **والـ linkage editors** (بتربط ملفات الكود المترجمة والمكتبات في ملف تنفيذي واحد)، وأنظمة الـ debugging.',
          ),
          tone: 'rose',
        },
        {
          icon: 'network',
          tag: '6 · Comms',
          title: 'Communications',
          body: t(
            'Provide mechanisms for creating **virtual connections** among processes, users, and computer systems.',
            'توفير آليات لإنشاء **اتصالات افتراضية (virtual connections)** بين الـ processes والمستخدمين وأجهزة الكمبيوتر.',
          ),
          tone: 'lime',
        },
      ],
    },
    {
      kind: 'versus',
      title: t('Background services vs application programs', 'الخدمات الخلفية (Background services) مقابل التطبيقات (Application programs)'),
      left: {
        title: 'Background services',
        icon: 'settings',
        tone: 'teal',
        tagline: t('Known as services, subsystems, daemons', 'تُعرف باسم services أو subsystems أو daemons'),
      },
      right: {
        title: 'Application programs',
        icon: 'app',
        tone: 'amber',
        tagline: t('Don’t pertain to the system; not typically part of the OS', 'لا تخص النظام نفسه؛ ولا تُعتبر عادةً جزءًا من الـ OS'),
      },
      rows: [
        {
          aspect: t('How launched', 'طريقة التشغيل'),
          left: t('**Launch at boot time** automatically', '**تشتغل تلقائيًا وقت الـ boot**'),
          right: t('Launched by users via command line, mouse click, or **finger poke**', 'يشغّلها المستخدم عبر سطر الأوامر أو ضغطة ماوس أو **لمسة إصبع**'),
        },
        {
          aspect: t('Lifetime', 'مدة العمل'),
          left: t('Some handle startup tasks then terminate; others run **from boot to shutdown**', 'بعضها ينفّذ مهام البدء وينتهي؛ وبعضها يفضل شغال **من الـ boot لحد الـ shutdown**'),
          right: t('Run as long as the user keeps them active', 'تشتغل طالما المستخدم مشغّلها'),
        },
        {
          aspect: t('Examples', 'أمثلة'),
          left: t('Disk checking, process scheduling, error logging, printing', 'فحص الـ disk، جدولة الـ processes، تسجيل الأخطاء، والطباعة'),
          right: t('Web browsers, games, word processors', 'المتصفحات، الألعاب، ومحررات المستندات'),
        },
        {
          aspect: t('Execution context', 'سياق التشغيل'),
          left: t('Run in ==user context, NOT kernel context==', 'بتشتغل في ==الـ user context ومش في الـ kernel context=='),
          right: t('Run in user context', 'بتشتغل في الـ user context'),
        },
      ],
      trap: t(
        'Even though **daemons / background services** launch at boot and support OS facilities, they run in ==user context, NOT kernel context==.',
        'على الرغم من إن الـ **daemons (background services)** بتشتغل مع الـ boot وبتقدّم خدمات مساعدة، إلا إنها بتشتغل في ==user context ومش في الـ kernel context==.',
      ),
    },

    part(
      t('OS design goals & policy vs mechanism', 'أهداف تصميم الـ OS ومبدأ الـ Policy مقابل الـ Mechanism'),
      t(
        'OS design is **not “solvable”**, though proven approaches exist. Start with goals and specifications shaped by hardware and system type.',
        'تصميم وتنفيذ الـ OS **ملوش حل واحد ثابت**، لكن فيه مناهج أثبتت نجاحها. البداية دايمًا بتحديد الأهداف والمواصفات حسب الـ hardware ونوع النظام.',
      ),
    ),
    {
      kind: 'versus',
      title: t('User goals vs system goals', 'أهداف المستخدم مقابل أهداف النظام'),
      left: { title: 'User goals', icon: 'user', tone: 'amber', tagline: t('How the OS feels to use', 'تجربة المستخدم مع الـ OS') },
      right: { title: 'System goals', icon: 'settings', tone: 'cyan', tagline: t('How the OS is engineered', 'متطلبات بناء وصيانة الـ OS') },
      rows: [
        {
          aspect: t('Usability & engineering', 'الاستخدام والبناء'),
          left: t('**Convenient to use**, **easy to learn**', '**مريح في الاستخدام**، **وسهل التعلم**'),
          right: t('**Easy to design**, **implement**, and **maintain**', '**سهل في التصميم والتنفيذ والصيانة**'),
        },
        {
          aspect: t('Quality attributes', 'صفات الجودة'),
          left: t('**Reliable**, **safe**, **fast**', '**موثوق (reliable)**، **آمن (safe)**، **وسريع (fast)**'),
          right: t('**Flexible**, **reliable**, **error-free**, **efficient**', '**مرن (flexible)**، **موثوق (reliable)**، **خالٍ من الأخطاء**، **وكفء (efficient)**'),
        },
      ],
      verdict: t('**Reliable** is the one goal shared by both lists.', 'صفة **الموثوقية (Reliable)** هي الهدف المشترك الوحيد في القائمتين.'),
    },
    {
      kind: 'versus',
      title: t('Policy vs mechanism', 'الـ Policy مقابل الـ Mechanism'),
      left: { title: 'Policy', icon: 'target', tone: 'violet', tagline: t('==WHAT== will be done?', '==إيه== اللي هيتعمل؟') },
      right: { title: 'Mechanism', icon: 'settings', tone: 'teal', tagline: t('==HOW== to do it?', '==إزاي== هيتعمل؟') },
      rows: [
        {
          aspect: t('Question', 'السؤال'),
          left: t('Policies decide ==what will be done==', 'الـ policies بتقرر ==إيه اللي هيتعمل (WHAT)=='),
          right: t('Mechanisms determine ==how to do something==', 'الـ mechanisms بتحدد ==إزاي الحاجة تتعمل (HOW)=='),
        },
        {
          aspect: t('How often it changes', 'معدل التغيير'),
          left: t('Changes often — across sites and over time', 'بتتغير كتير من مكان للتاني ومع الوقت'),
          right: t('Rarely changes; built once and reused', 'نادرًا ما تتغير؛ بتتبني مرة وتتستخدم كتير'),
        },
        {
          aspect: t('Classic example', 'مثال توضيحي'),
          left: t('Choosing how long each process’s time slice should be', 'تحديد طول الـ time slice لكل process'),
          right: t('The hardware timer mechanism that enforces the slice', 'الـ timer اللي بيطبّق الـ time slice فعليًا'),
        },
      ],
      verdict: t(
        'Separating policy from mechanism ==allows maximum flexibility if policy decisions are to be changed later==. Specifying and designing an OS is a highly creative task of software engineering.',
        'فصل الـ policy عن الـ mechanism ==بيدّيك أقصى مرونة (maximum flexibility) لو قرارات الـ policy اتغيرت بعدين==. وتحديد وتصميم الـ OS مهمة إبداعية جدًا في هندسة البرمجيات.',
      ),
      trap: t(
        'Two exam favorites: (1) ==Policy = WHAT==, ==Mechanism = HOW==. (2) The primary benefit of separating them is ==maximum flexibility== when policies change — NOT speed, simpler code, or fewer system calls!',
        'نقطتان مهمتان للفاينل: (1) ==Policy = WHAT== و ==Mechanism = HOW==. (2) الفايدة الأساسية من فصلهم هي ==أقصى مرونة (maximum flexibility)== لما قرارات الـ policy تتغير — ومش السرعة ولا تبسيط الكود ولا تقليل الـ system calls!',
      ),
    },

    part(
      t('Implementation languages', 'لغات تنفيذ أنظمة التشغيل'),
      t(
        'OS implementation evolved from **assembly** → system languages (**Algol, PL/1**) → **C and C++**; real systems use a layered mix.',
        'تنفيذ أنظمة التشغيل تطور من الـ **assembly** إلى لغات البرمجة النظامية (**Algol و PL/1**) ثم **C و C++**؛ والأنظمة الفعلية بتستخدم خليطًا متدرجًا من اللغات.',
      ),
    ),
    {
      kind: 'layers',
      title: t('Language mix inside a modern OS', 'خليط اللغات داخل نظام التشغيل الحديث'),
      layers: [
        {
          label: 'Systems programs',
          icon: 'app',
          tone: 'violet',
          detail: t('Written in C, C++, and scripting languages.', 'مكتوبة بـ C و C++ ولغات الـ scripting.'),
          chips: ['C / C++', 'PERL', 'Python', 'shell scripts'],
        },
        {
          label: 'Main OS body',
          icon: 'code',
          tone: 'teal',
          detail: t('Written mainly in C.', 'الجزء الرئيسي مكتوب بلغة C.'),
          chips: ['C'],
        },
        {
          label: 'Lowest hardware levels',
          icon: 'chip',
          tone: 'rose',
          detail: t('Written in assembly for direct hardware control.', 'المستويات الدنيا مكتوبة بـ assembly للتحكم المباشر في الـ hardware.'),
          chips: ['assembly'],
        },
      ],
    },
    {
      kind: 'versus',
      title: t('High-level languages vs assembly', 'اللغات عالية المستوى مقابل الـ Assembly'),
      left: { title: 'More high-level language', icon: 'code', tone: 'teal', tagline: t('C, C++', 'لغات مثل C و C++') },
      right: { title: 'Assembly', icon: 'chip', tone: 'rose', tagline: t('Hardware-specific', 'مرتبطة بالمعالج') },
      rows: [
        {
          aspect: t('Portability', 'قابلية النقل (Portability)'),
          left: t('**Easier to port** to other hardware architectures', '**أسهل في النقل (port)** لأجهزة ومعالجات أخرى'),
          right: t('Must be rewritten for each CPU architecture', 'لازم يتعاد كتابته لكل معالج مختلف'),
        },
        {
          aspect: t('Speed', 'السرعة'),
          left: t('**Slower** than hand-tuned assembly', '**أبطأ نسبيًا** من الـ assembly'),
          right: t('Fastest direct hardware execution', 'الأسرع في التنفيذ المباشر'),
        },
      ],
      verdict: t(
        '**Emulation** can also allow an OS to run on non-native hardware.',
        'كمان تقنية الـ **emulation** بتسمح لنظام التشغيل إنه يشتغل على hardware غير المصمم له أصلًا.',
      ),
    },
    {
      kind: 'exam',
      title: t('Final exam radar', 'رادار الفاينل'),
      body: t(
        'Two final questions belong directly here: a T/F item on the complexity range of **system programs**, and an MCQ on the primary benefit of **separating policy from mechanism**. Remember that the purpose of system programs is also tested in the Lesson 02 three-part essay.',
        'سؤالان في الفاينل مرتبطان بالدرس ده مباشرة: جملة T/F عن تفاوت تعقيد الـ **system programs**، وسؤال MCQ عن الفايدة الأساسية من **فصل الـ policy عن الـ mechanism**. وكمان هدف الـ system programs مطلوب في سؤال المقال الثلاثي بتاع الدرس التاني.',
      ),
      refs: ['c2-system-programs-tf', 'c2-policy-mechanism-benefit'],
    },
    {
      kind: 'recap',
      items: [
        t('System programs = convenient environment for program development & execution (from thin syscall wrappers to complex tools).', 'الـ system programs = بيئة مريحة لتطوير وتنفيذ البرامج (من واجهات بسيطة لأدوات معقدة).'),
        t('Most users see the OS via system programs; **daemons** launch at boot but run in **user context**.', 'أغلب المستخدمين بيشوفوا الـ OS عبر الـ system programs؛ والـ **daemons** بتشتغل مع الـ boot لكن في الـ **user context**.'),
        t('User goals (convenient, easy to learn, reliable, safe, fast) vs System goals (easy to design/implement/maintain, flexible, reliable, error-free, efficient).', 'أهداف المستخدم (مريح، سهل التعلم، موثوق، آمن، سريع) مقابل أهداف النظام (سهل التصميم والتنفيذ والصيانة، مرن، موثوق، خالٍ من الأخطاء، كفء).'),
        t('**Policy = WHAT**, **Mechanism = HOW**; separating them yields **maximum flexibility** when policies change.', '**الـ Policy = WHAT**، **والـ Mechanism = HOW**؛ وفصلهم بيدّي **أقصى مرونة** لما الـ policy تتغير.'),
        t('OS language stack: lowest levels in assembly, main body in C, system programs in C/C++/scripting; high-level = portable but slower; **emulation** runs an OS on non-native hardware.', 'خليط اللغات: الأدنى بـ assembly، الأساسي بـ C، وبرامج النظام بـ C/C++/scripting؛ اللغات عالية المستوى أسهل في النقل لكنها أبطأ؛ والـ **emulation** بتشغّل الـ OS على hardware مختلف.'),
      ],
    },
  ],
  examFocus: [
    t('Some system programs are simply user interfaces to system calls; others are considerably more complex.', 'بعض الـ system programs مجرد واجهات بسيطة للـ system calls، وبعضها الآخر أعقد بكتير.'),
    t('Separating policy (WHAT) from mechanism (HOW) allows maximum flexibility if policy decisions change later.', 'فصل الـ policy (ماذا) عن الـ mechanism (كيف) بيسمح بأقصى مرونة لو قرارات الـ policy اتغيرت لاحقًا.'),
    t('Background services (services, subsystems, daemons) launch at boot and run in user context, not kernel context.', 'الـ background services (أو الـ daemons) بتشتغل وقت الـ boot لكنها بتعمل في user context مش kernel context.'),
  ],
  keyTerms: [
    {
      term: 'System programs',
      definition: t('Software providing a convenient environment for program development and execution.', 'برامج بتوفّر بيئة مريحة لتطوير وتنفيذ البرامج.'),
    },
    {
      term: 'Daemon',
      definition: t('Background service (subsystem) launched at boot time that runs in user context.', 'خدمة خلفية بتشتغل وقت الـ boot وتعمل داخل الـ user context.'),
    },
    {
      term: 'Registry',
      definition: t('System store used to save and retrieve configuration information.', 'مخزن في بعض الأنظمة لحفظ واسترجاع معلومات الإعدادات.'),
    },
    {
      term: 'Policy',
      definition: t('Design decision specifying WHAT will be done (likely to change over time/places).', 'قرار تصميمي يحدد إيه اللي هيتعمل (WHAT)، وغالبًا بيتغير مع الوقت والمكان.'),
    },
    {
      term: 'Mechanism',
      definition: t('Implementation specifying HOW to do something (reusable across policy changes).', 'آلية تنفيذ تحدد إزاي الحاجة تتعمل (HOW)، وتُعاد استخدامها مع تغيّر الـ policies.'),
    },
  ],
}
