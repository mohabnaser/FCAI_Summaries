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
  tldr: t(
    '**System programs** bundle useful system calls into a convenient environment for program development and execution — defining **most users’ view of the OS**. In OS design, separating ==Policy (WHAT)== from ==Mechanism (HOW)== yields ==maximum flexibility== when policy decisions change later.',
    'الـ **system programs** تجمع الـ system calls المفيدة لتوفير بيئة مريحة لتطوير وتنفيذ البرامج — وهي التي تشكّل **رؤية أغلب المستخدمين للـ OS**. وفي التصميم، فصل ==Policy (ماذا يُفعل)== عن ==Mechanism (كيف يُفعل)== يوفّر ==أقصى مرونة (maximum flexibility)== عند تغيّر السياسات لاحقًا.',
  ),
  summary: t(
    'The system-program utilities that shape most users’ view of the OS, the contrast between user and system design goals, the policy-vs-mechanism separation principle, and the multi-language mix used to build operating systems.',
    'برامج النظام التي تشكّل نظرة أغلب المستخدمين للـ OS، وأهداف التصميم للمستخدم والنظام، ومبدأ فصل الـ policy عن الـ mechanism، وخليط لغات البرمجة المستخدم في تنفيذ أنظمة التشغيل.',
  ),
  estimatedMinutes: 14,
  quizId: 'quiz-c2-programs-design',
  blocks: [
    part(
      t('System programs', 'برامج النظام (System programs)'),
      t(
        'System programs ==provide a convenient environment for program development and execution== — bundling useful system calls so users do not write low-level programs for common tasks.',
        'الـ system programs توفّر ==بيئة مريحة لتطوير وتنفيذ البرامج== — وتجمع الـ system calls المفيدة بحيث لا يضطر المستخدم لكتابة برامج من الصفر للمهام الشائعة.',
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
            '==بعضها مجرد واجهات بسيطة للـ system calls؛ وبعضها الآخر أكثر تعقيدًا بكثير== (مثل الـ compilers والـ linkage editors).',
          ),
          tone: 'cyan',
        },
        {
          icon: 'eye',
          title: 'What users actually see',
          body: t(
            '==Most users’ view of the operating system is defined by system programs==, not the actual system calls underneath.',
            '==نظرة أغلب المستخدمين لنظام التشغيل تتحدد بالـ system programs== وليست بالـ system calls المباشرة تحتها.',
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
            'إنشاء وحذف ونسخ وتغيير أسماء وطباعة وعرض وإدارة الملفات والمجلدات.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'gauge',
          tag: '2 · Status',
          title: 'Status information',
          body: t(
            'Reports date, time, available memory, disk space, and user count — plus detailed performance, logging, and debugging info formatted to output. Some systems keep a **registry** to store and retrieve configuration info.',
            'تعرض التاريخ والوقت والذاكرة المتاحة ومساحة القرص وعدد المستخدمين وبيانات الأداء والـ logging والـ debugging؛ وبعض الأنظمة تستخدم **registry** لحفظ واسترجاع الإعدادات.',
          ),
          tone: 'teal',
        },
        {
          icon: 'file',
          tag: '3 · Modification',
          title: 'File modification',
          body: t(
            '**Text editors** to create and modify files, plus special commands to search file contents or transform text.',
            '**محررات النصوص** لإنشاء وتعديل الملفات، وأوامر خاصة للبحث داخل النصوص أو تحويلها.',
          ),
          tone: 'violet',
        },
        {
          icon: 'code',
          tag: '4 · Languages',
          title: 'Programming-language support',
          body: t(
            '**Compilers, assemblers, debuggers, and interpreters** are sometimes provided with the OS.',
            '**المترجمات (compilers)** والـ **assemblers** والـ **debuggers** والـ **interpreters** قد تُرفق مع النظام.',
          ),
          tone: 'amber',
        },
        {
          icon: 'package',
          tag: '5 · Loading',
          title: 'Program loading & execution',
          body: t(
            '**Loaders** (absolute, relocatable, overlay — place programs into memory), **linkage editors** (combine object modules and libraries into an executable), and high-level/machine-language debuggers.',
            '**الـ loaders** (absolute وrelocatable وoverlay لتحميل البرامج في الذاكرة)، و**الـ linkage editors** لربط الملفات المترجمة والمكتبات، وأنظمة الـ debugging.',
          ),
          tone: 'rose',
        },
        {
          icon: 'network',
          tag: '6 · Comms',
          title: 'Communications',
          body: t(
            'Provide mechanisms for creating **virtual connections** among processes, users, and computer systems.',
            'آليات لإنشاء **اتصالات افتراضية (virtual connections)** بين العمليات والمستخدمين وأجهزة الكمبيوتر.',
          ),
          tone: 'lime',
        },
      ],
    },
    {
      kind: 'versus',
      title: t('Background services vs application programs', 'الخدمات الخلفية مقابل التطبيقات'),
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
        tagline: t('Don’t pertain to the system; not typically part of the OS', 'لا تخص النظام نفسه وليست عادةً جزءًا من الـ OS'),
      },
      rows: [
        {
          aspect: t('How launched', 'طريقة التشغيل'),
          left: t('**Launch at boot time** automatically', '**تعمل تلقائيًا عند الـ boot**'),
          right: t('Launched by users via command line, mouse click, or **finger poke**', 'يشغّلها المستخدم عبر سطر الأوامر أو نقرة ماوس أو **لمسة إصبع**'),
        },
        {
          aspect: t('Lifetime', 'مدة العمل'),
          left: t('Some handle startup tasks then terminate; others run **from boot to shutdown**', 'بعضها ينتهي بعد مهام البدء وبعضها يستمر **من الـ boot حتى الإغلاق**'),
          right: t('Run as long as the user keeps them active', 'تعمل طالما المستخدم مشغّلها'),
        },
        {
          aspect: t('Examples', 'أمثلة'),
          left: t('Disk checking, process scheduling, error logging, printing', 'فحص القرص، جدولة العمليات، تسجيل الأخطاء، والطباعة'),
          right: t('Web browsers, games, word processors', 'المتصفحات والألعاب ومحررات المستندات'),
        },
        {
          aspect: t('Execution context', 'سياق التشغيل'),
          left: t('Run in ==user context, NOT kernel context==', 'تعمل في ==user context وليس kernel context=='),
          right: t('Run in user context', 'تعمل في user context'),
        },
      ],
      trap: t(
        'Even though **daemons / background services** start at boot to support OS facilities, they execute in ==user context, NOT kernel context==.',
        'رغم أن الـ **daemons (background services)** تبدأ عند الإقلاع لدعم النظام، فإنها تعمل في ==user context وليس kernel context==.',
      ),
    },

    part(
      t('OS design goals & policy vs mechanism', 'أهداف التصميم ومبدأ الـ Policy مقابل الـ Mechanism'),
      t(
        'OS design is **not “solvable”**, and **internal structures vary widely** across operating systems. Design starts with goals and specifications shaped by hardware and system type.',
        'تصميم نظام التشغيل **ليس له حل واحد ثابت**، و**البنية الداخلية تختلف بشكل كبير** بين الأنظمة؛ والبداية دائمًا بتحديد الأهداف والمواصفات حسب العتاد ونوع النظام.',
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
          left: t('**Convenient to use**, **easy to learn**', '**مريح في الاستخدام** و**سهل التعلم**'),
          right: t('**Easy to design**, **implement**, and **maintain**', '**سهل في التصميم والتنفيذ والصيانة**'),
        },
        {
          aspect: t('Quality attributes', 'صفات الجودة'),
          left: t('**Reliable**, **safe**, **fast**', '**موثوق (reliable)**، **آمن (safe)**، و**سريع (fast)**'),
          right: t('**Flexible**, **reliable**, **error-free**, **efficient**', '**مرن (flexible)**، **موثوق (reliable)**، **خالٍ من الأخطاء**، و**كفء (efficient)**'),
        },
      ],
      verdict: t('**Reliable** is the one goal shared by both lists.', 'صفة **الموثوقية (Reliable)** هي الهدف المشترك الوحيد في القائمتين.'),
    },
    {
      kind: 'versus',
      title: t('Policy vs mechanism', 'الـ Policy مقابل الـ Mechanism'),
      left: { title: 'Policy', icon: 'target', tone: 'violet', tagline: t('==WHAT== will be done?', '==ماذا== سيُفعل؟') },
      right: { title: 'Mechanism', icon: 'settings', tone: 'teal', tagline: t('==HOW== to do it?', '==كيف== سيُفعل؟') },
      rows: [
        {
          aspect: t('Core role', 'الدور الأساسي'),
          left: t('Policies decide ==what will be done==', 'الـ policies تقرر ==ماذا سيُفعل (WHAT)=='),
          right: t('Mechanisms determine ==how to do something==', 'الـ mechanisms تحدد ==كيف يُنفَّذ الأمر (HOW)=='),
        },
        {
          aspect: t('How often it changes', 'معدل التغيير'),
          left: t('Changes often — across sites and over time', 'تتغير كثيرًا حسب المكان والوقت'),
          right: t('Rarely changes; built once and reused', 'نادرًا ما تتغير؛ تُبنى مرة ويُعاد استخدامها'),
        },
        {
          aspect: t('Classic example', 'المثال الكلاسيكي'),
          left: t('Deciding **how long** to set the timer for a particular user/process', 'تحديد **مدة** الـ timer لمستخدم أو عملية معيّنة'),
          right: t('The **timer construct** that enforces CPU protection', '**آلية الـ timer** التي تفرض حماية الـ CPU'),
        },
      ],
      verdict: t(
        'Separating policy from mechanism ==allows maximum flexibility if policy decisions are to be changed later==. Specifying and designing an OS is a highly creative task of software engineering.',
        'فصل الـ policy عن الـ mechanism ==يتيح أقصى مرونة (maximum flexibility) إذا احتجنا لتغيير قرارات الـ policy لاحقًا==؛ وتصميم أنظمة التشغيل مهمة إبداعية في هندسة البرمجيات.',
      ),
      trap: t(
        'Never swap the definitions: ==Policy = WHAT== will be done, ==Mechanism = HOW== to do it. Separating them achieves ==maximum flexibility== — not raw speed, simpler code, or fewer system calls.',
        'لا تعكس التعريفين أبدًا: ==Policy = WHAT== و==Mechanism = HOW==؛ والفايدة الأساسية لفصلهما هي ==أقصى مرونة (maximum flexibility)== وليس السرعة الخام أو تقليل الـ system calls.',
      ),
    },
    {
      kind: 'visual',
      id: 'policy-mechanism-lab',
      title: t('Policy vs Mechanism separation lab', 'مختبر فصل الـ Policy عن الـ Mechanism'),
      caption: t(
        'Swap policies across Timer, Scheduling, and Access Control while watching the underlying kernel mechanism remain completely unchanged.',
        'بدّل السياسات عبر المؤقّت والجدولة والصلاحيات وشاهد كيف تبقى الآلية التنفيذية في الـ kernel ثابتة تمامًا.',
      ),
    },

    part(
      t('Implementation languages', 'لغات تنفيذ أنظمة التشغيل'),
      t(
        'OS implementation evolved from **assembly** → system languages (**Algol, PL/1**) → **C and C++**; real systems combine languages by layer.',
        'تطوّر تنفيذ أنظمة التشغيل من **assembly** إلى **Algol وPL/1** ثم **C وC++**؛ وتستخدم الأنظمة الحديثة خليطًا متدرجًا من اللغات.',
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
          detail: t('Written in C, C++, and scripting languages.', 'مكتوبة بـ C وC++ ولغات الـ scripting.'),
          chips: ['C / C++', 'PERL', 'Python', 'shell scripts'],
        },
        {
          label: 'Main OS body',
          icon: 'code',
          tone: 'teal',
          detail: t('Written mainly in C.', 'جسم النظام الرئيسي مكتوب بلغة C.'),
          chips: ['C'],
        },
        {
          label: 'Lowest hardware levels',
          icon: 'chip',
          tone: 'rose',
          detail: t('Written in assembly for direct hardware control.', 'المستويات الدنيا مكتوبة بـ assembly للتحكم المباشر بالعتاد.'),
          chips: ['assembly'],
        },
      ],
    },
    {
      kind: 'versus',
      title: t('High-level languages vs assembly', 'اللغات عالية المستوى مقابل الـ Assembly'),
      left: { title: 'More high-level language', icon: 'code', tone: 'teal', tagline: t('C, C++', 'لغات مثل C وC++') },
      right: { title: 'Assembly', icon: 'chip', tone: 'rose', tagline: t('Hardware-specific', 'مرتبطة بالمعالج') },
      rows: [
        {
          aspect: t('Portability', 'قابلية النقل'),
          left: t('**Easier to port** to other hardware architectures', '**أسهل في النقل (port)** لمعالجات وأجهزة أخرى'),
          right: t('Must be rewritten for each CPU architecture', 'يجب إعادة كتابتها لكل معالج جديد'),
        },
        {
          aspect: t('Speed', 'السرعة'),
          left: t('**Slower** than hand-tuned assembly', '**أبطأ نسبيًا** من الـ assembly'),
          right: t('Fastest direct hardware execution', 'الأسرع في التنفيذ المباشر'),
        },
      ],
      verdict: t(
        '**Emulation** can also allow an OS to run on non-native hardware.',
        'كما تتيح تقنية الـ **emulation** تشغيل نظام التشغيل على hardware غير أصلي.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('System programs = convenient environment for program development & execution (from thin syscall wrappers to complex tools); they define most users’ view of the OS.', 'الـ system programs = بيئة مريحة لتطوير وتنفيذ البرامج (من واجهات بسيطة لأدوات معقدة) وهي التي تشكّل نظرة أغلب المستخدمين للـ OS.'),
        t('Background services (**daemons**) launch at boot but run in **user context**, not kernel context; application programs are not part of the OS.', 'خدمات الخلفية (**daemons**) تبدأ عند الـ boot لكنها تعمل في **user context**، أما التطبيقات فليست جزءًا من الـ OS.'),
        t('User goals vs System goals share **reliable**; **Policy = WHAT**, **Mechanism = HOW**; separating them yields **maximum flexibility**.', 'أهداف المستخدم والنظام تشترك في **reliable**؛ و**Policy = WHAT** مقابل **Mechanism = HOW** وفصلهما يمنح **أقصى مرونة**.'),
        t('OS language mix: lowest levels in assembly, main body in C, system programs in C/C++/scripting; high-level = portable but slower; **emulation** runs an OS on non-native hardware.', 'خليط اللغات: الأدنى assembly والأساسي C وبرامج النظام C/C++/scripting؛ اللغات العالية أسهل نقلًا وأبطأ، والـ **emulation** تشغّل النظام على عتاد غير أصلي.'),
      ],
    },
  ],
  keyTerms: [
    {
      term: 'System programs',
      definition: t('Software providing a convenient environment for program development and execution.', 'برامج توفّر بيئة مريحة لتطوير وتنفيذ البرامج.'),
    },
    {
      term: 'Daemon',
      definition: t('Background service (subsystem) launched at boot time that runs in user context.', 'خدمة خلفية تبدأ عند الإقلاع وتعمل داخل الـ user context.'),
    },
    {
      term: 'Registry',
      definition: t('System store used to save and retrieve configuration information.', 'مخزن في بعض الأنظمة لحفظ واسترجاع معلومات الإعدادات.'),
    },
    {
      term: 'Policy',
      definition: t('Design decision specifying WHAT will be done (likely to change over time and sites).', 'قرار تصميمي يحدد ماذا سيُفعل (WHAT) ويتغير حسب المكان والوقت.'),
    },
    {
      term: 'Mechanism',
      definition: t('Implementation specifying HOW to do something (reusable across policy changes).', 'آلية تنفيذ تحدد كيف يُنفَّذ الأمر (HOW) وتبقى ثابتة عند تغيّر السياسات.'),
    },
  ],
}
