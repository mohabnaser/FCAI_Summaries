import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 1: What an OS is, four system components, two views, and the kernel. */
export const osIntro: Section = {
  id: 'os-intro',
  order: 1,
  kicker: 'Lesson 01',
  title: 'What an Operating System Is',
  shortTitle: 'What Is an OS?',
  examWeight: 'core',
  summary: t(
    'The mental model the whole course rests on: four components stacked from hardware to users, user vs system views of the OS, and the one program that never stops running — the kernel.',
    'الصورة الذهنية اللي الكورس كله مبني عليها: أربع مكونات فوق بعض من الـ hardware لحد المستخدمين، ووجهتين نظر لدور نظام التشغيل، والبرنامج الوحيد اللي شغال طول الوقت — الـ kernel.',
  ),
  tldr: t(
    'An OS acts as an ==intermediary== between users and hardware to keep computing convenient and efficient; from the system side it is a **resource allocator** and **control program**, with the ==kernel== as the one always-running core.',
    'نظام التشغيل بيقف كـ ==وسيط (intermediary)== بين المستخدم والـ hardware عشان الاستخدام يكون مريح وفعّال؛ ومن ناحية النظام بيشتغل كـ **resource allocator** مع **control program**، والـ ==kernel== هو البرنامج الوحيد الشغّال طول الوقت.',
  ),
  estimatedMinutes: 10,
  quizId: 'quiz-os-intro',
  blocks: [
    part(
      t('The OS in one sentence & its three goals', 'نظام التشغيل في جملة واحدة وأهدافه التلاتة'),
      t(
        'Every program needs shared CPU, memory, storage, and I/O devices — the OS stands in the middle to keep the machine **convenient for the user** and **efficient for the hardware**.',
        'كل برنامج محتاج يشارك الـ CPU والـ memory والـ storage وأجهزة الـ I/O — ونظام التشغيل بيقف في النص عشان يجمع بين **الراحة للمستخدم** **والكفاءة للـ hardware**.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Operating System',
      definition: t(
        'A program that acts as an ==intermediary== between a user of a computer and the computer hardware.',
        'برنامج بيعمل كـ ==وسيط (intermediary)== بين مستخدم الكمبيوتر والـ hardware.',
      ),
    },
    {
      kind: 'cards',
      title: t('Three operating-system goals', 'الأهداف التلاتة لنظام التشغيل'),
      columns: 3,
      items: [
        {
          icon: 'target',
          tag: 'Goal 1',
          title: 'Execute user programs',
          body: t(
            'Run user programs and make **solving user problems easier**.',
            'تشغيل برامج المستخدم وتسهيل **حل مشاكله البرمجية**.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'user',
          tag: 'Goal 2',
          title: 'Convenient',
          body: t(
            'Make the computer system ==convenient== to use.',
            'جعل النظام ==مريح وسهل (convenient)== في الاستخدام.',
          ),
          tone: 'violet',
        },
        {
          icon: 'gauge',
          tag: 'Goal 3',
          title: 'Efficient',
          body: t(
            'Use the computer hardware in an ==efficient== manner.',
            'استغلال الـ hardware بأعلى ==كفاءة (efficient)== ممكنة.',
          ),
          tone: 'teal',
        },
      ],
    },

    part(
      t('Four components of a computer system', 'المكونات الأربعة لنظام الكمبيوتر'),
      t(
        'A computer system divides cleanly into four stacked layers — each layer relies on the one beneath it.',
        'نظام الكمبيوتر بيتقسّم لأربع طبقات فوق بعض — كل طبقة بتعتمد على الطبقة اللي تحتها.',
      ),
    ),
    {
      kind: 'visual',
      id: 'system-layers',
      title: t('The four-layer stack: who uses whom?', 'الـ stack من أربع طبقات: مين بيستخدم مين؟'),
      caption: t(
        'The OS is the only layer whose job is to coordinate the others — sitting between application programs and hardware.',
        'نظام التشغيل هو الطبقة الوحيدة اللي مهمتها التنسيق بين الباقيين — قاعد بين البرامج والـ hardware.',
      ),
    },
    {
      kind: 'cards',
      title: t('What belongs in each layer', 'إيه اللي جوه كل طبقة؟'),
      columns: 2,
      items: [
        {
          icon: 'users',
          tag: 'Top',
          title: 'Users',
          body: t(
            'Not only humans — includes **people, machines, and other computers** interacting with the system.',
            'مش البشر بس — بيشمل **الأشخاص والآلات (machines) والكمبيوترات التانية** اللي بتتعامل مع النظام.',
          ),
          chips: ['people', 'machines', 'other computers'],
          tone: 'amber',
        },
        {
          icon: 'app',
          tag: 'Layer 2',
          title: 'Application programs',
          body: t(
            'Define how system resources solve users’ computing problems: **word processors, compilers, assemblers, text editors, web browsers, database systems, and video games**.',
            'بتحدد إزاي موارد النظام تُستخدم لحل مشاكل المستخدم: **برامج الكتابة، والـ compilers، والـ assemblers، ومحرر النصوص، ومتصفحات الويب (browsers)، وقواعد البيانات (DBs)، والألعاب**.',
          ),
          chips: ['compilers', 'browsers', 'DBs', 'games'],
          tone: 'violet',
        },
        {
          icon: 'layers',
          tag: 'Layer 3',
          title: 'Operating system',
          body: t(
            '**Controls and coordinates** use of the hardware among the various applications and users.',
            '**بيتحكم وينسّق** استخدام الـ hardware بين التطبيقات والمستخدمين المختلفين.',
          ),
          chips: ['controls', 'coordinates'],
          tone: 'cyan',
        },
        {
          icon: 'cpu',
          tag: 'Bottom',
          title: 'Hardware',
          body: t(
            'Provides the basic computing resources: **CPU, memory, and I/O devices**.',
            'بيوفّر موارد الحوسبة الأساسية: **الـ CPU والـ memory وأجهزة الـ I/O**.',
          ),
          chips: ['CPU', 'memory', 'I/O devices'],
          tone: 'teal',
        },
      ],
    },

    part(
      t('What operating systems do: User View vs System View', 'دور نظام التشغيل: وجهة نظر المستخدم مقابل النظام'),
      t(
        'What the OS should optimize **depends on the point of view**.',
        'الهدف اللي نظام التشغيل بيركّز عليه **بيعتمد على وجهة النظر**.',
      ),
    ),
    {
      kind: 'versus',
      left: {
        title: 'User View',
        icon: 'user',
        tone: 'amber',
        tagline: t('What the user in front of the device wants', 'اللي المستخدم قدام الجهاز عايزه'),
      },
      right: {
        title: 'System View',
        icon: 'settings',
        tone: 'cyan',
        tagline: t('How the computer hardware sees the OS', 'النظام نفسه شايف الـ OS إزاي'),
      },
      rows: [
        {
          aspect: t('Priority', 'الأولوية'),
          left: t('Convenience, ease of use, and good performance', 'الراحة وسهولة الاستخدام والأداء السلس'),
          right: t('**Efficient and fair** allocation of shared hardware', 'توزيع **فعّال وعادل** لموارد الـ hardware المشتركة'),
        },
        {
          aspect: t('Utilization', 'استغلال الموارد'),
          left: t('A single PC user does **not** care about resource utilization', 'مستخدم الكمبيوتر الشخصي **مش مهتم** بـ resource utilization'),
          right: t('Maximizing hardware utilization is central', 'تعظيم استغلال الموارد هو الهدف الأساسي'),
        },
        {
          aspect: t('OS Role 1', 'الدور الأول'),
          left: t('A helpful tool that hides hardware complexity', 'أداة مريحة بتخفي تعقيد الـ hardware'),
          right: t(
            '==Resource allocator== — manages CPU time, memory space, file-storage space, and I/O devices; resolves conflicting requests',
            '==موزّع موارد (resource allocator)== — بيدير وقت الـ CPU ومساحة الـ memory وتخزين الملفات وأجهزة الـ I/O، وبيفصل بين الطلبات المتعارضة',
          ),
        },
        {
          aspect: t('OS Role 2', 'الدور الثاني'),
          left: t('Adapts to the device form factor (5 cases below)', 'بيتكيّف مع نوع الجهاز (5 حالات في الجدول تحت)'),
          right: t(
            '==Control program== — controls program execution to **prevent errors and improper use** of the computer',
            '==برنامج تحكم (control program)== — بيراقب تنفيذ البرامج عشان **يمنع الأخطاء وسوء استخدام** الكمبيوتر',
          ),
        },
      ],
      trap: t(
        'Do not assume every user cares about utilization: a single-user PC prioritizes convenience; only **shared systems** must balance utilization across users.',
        'متفترضش إن كل مستخدم مهتم بالـ utilization: مستخدم الجهاز الفردي يهمه الراحة بس، أما الأنظمة **المشتركة** هي اللي لازم توازن الموارد وترضي الجميع.',
      ),
    },
    {
      kind: 'table',
      caption: t(
        'The five User View cases — notice how the OS focus shifts with the machine.',
        'الحالات الخمس للـ User View — لاحظ إزاي أولوية نظام التشغيل بتتغير حسب نوع الجهاز.',
      ),
      headers: [t('Machine Type', 'نوع الجهاز'), t('User View Priority', 'أولوية المستخدم'), t('Key Detail', 'التفصيلة المهمة')],
      rows: [
        [
          t('Single-user PC', 'كمبيوتر شخصي فردي'),
          t('Convenience & ease of use', 'الراحة وسهولة الاستخدام'),
          t('Designed for one user; **does not care** about resource utilization', 'مصمم لمستخدم واحد؛ **ومش فارق معاه** الـ resource utilization'),
        ],
        [
          t('Shared computer (mainframe / minicomputer)', 'جهاز مشترك (mainframe أو minicomputer)'),
          t('Keep **all users happy**', 'إرضاء **كل المستخدمين**'),
          t('Must balance resource utilization so no single user hogs the machine', 'لازم يوازن استغلال الموارد عشان مفيش مستخدم يحتكر الجهاز'),
        ],
        [
          t('Workstation', 'محطة عمل (workstation)'),
          t('Dedicated + shared balance', 'توازن بين الموارد الخاصة والمشتركة'),
          t('Has **dedicated resources**, but frequently uses **shared resources from servers**', 'عنده **موارد خاصة بيه**، بس بيستخدم كتير **موارد مشتركة من servers**'),
        ],
        [
          t('Handheld (smartphone / tablet)', 'الأجهزة المحمولة (handheld)'),
          t('**Usability and battery life**', '**سهولة الاستخدام وعمر البطارية**'),
          t('Resource-poor devices optimized for touch and low power', 'مواردها محدودة، فمتظبطة للراحة وتوفير الطاقة'),
        ],
        [
          t('Embedded (devices / automobiles)', 'الأنظمة المدمجة (embedded)'),
          t('Autonomous operation', 'تشغيل ذاتي بدون تدخل'),
          t('Has **little or no user interface** at all', 'فيها **واجهة مستخدم قليلة جدًا أو مفيش خالص**'),
        ],
      ],
    },

    part(
      t('Defining the OS — and the Kernel', 'تعريف نظام التشغيل — والـ Kernel'),
      t(
        'There is **no universally accepted definition** of what belongs inside an operating system — “everything a vendor ships when you order an OS” is a rough approximation that varies wildly.',
        '**مفيش تعريف واحد متفق عليه عالميًا** لإيه اللي يعتبر جزء من نظام التشغيل — وجملة “كل اللي الشركة بتبعته مع الـ OS” مجرد تقريب بيختلف جدًا من نظام للتاني.',
      ),
    ),
    {
      kind: 'layers',
      title: t('Three categories of software on a machine', 'تصنيف كل البرامج اللي على الجهاز'),
      layers: [
        {
          label: 'Kernel',
          icon: 'chip',
          tone: 'cyan',
          detail: t('==“The one program running at all times on the computer.”==', '==«البرنامج الوحيد اللي شغال طول الوقت على الكمبيوتر.»=='),
          chips: ['always running'],
        },
        {
          label: 'System programs',
          icon: 'settings',
          tone: 'violet',
          detail: t('Ship with the operating system, but are **not** the kernel.', 'بتتثبت مع نظام التشغيل، بس **مش** هي الـ kernel.'),
          chips: ['ships with OS'],
        },
        {
          label: 'Application programs',
          icon: 'app',
          tone: 'amber',
          detail: t('Everything else not associated with the operation of the system.', 'أي برنامج تاني مش مرتبط بتشغيل النظام نفسه.'),
          chips: ['everything else'],
        },
      ],
      trap: t(
        'A web browser bundled with the OS is still an ==application program== — never part of the kernel!',
        'المتصفح اللي بييجي متثبت مع الـ OS بيفضل ==application program== — عمره ما يكون جزء من الـ kernel!',
      ),
    },
    {
      kind: 'definition',
      term: 'Kernel',
      definition: t(
        'The ==one program running at all times== on the computer — the **central core** of the operating system.',
        '==البرنامج الوحيد اللي شغال طول الوقت== على الكمبيوتر — ويمثل **القلب المركزي** لنظام التشغيل.',
      ),
      detail: t(
        'Four final-tested facts: (1) it is the **central core** of the OS; (2) it is the **first part of the OS loaded into memory during booting**; (3) it **remains memory-resident** for the entire session; and (4) modern kernels are **modular** — loadable kernel modules **can** be inserted into or removed from a running kernel (e.g., Linux drivers).',
        'أربع حقائق أساسية في الفاينل: (1) هو **القلب المركزي** للنظام؛ (2) هو **أول جزء بيتحمّل في الـ memory وقت الـ booting**؛ (3) بيفضل **مقيم في الـ memory** طول الجلسة؛ (4) الـ kernels الحديثة **modular**، يعني **ينفع** تحمّل أو تشيل kernel modules والنظام شغال (زي الـ drivers).',
      ),
    },
    {
      kind: 'exam',
      title: t('Final-exam radar: kernel definition & properties', 'رادار الفاينل: تعريف وخصائص الـ kernel'),
      body: t(
        'Two final-exam patterns focus on the **kernel**: a fill-in directly testing the quote about the one program running at all times, and an MCQ asking which statement about kernel properties is **not** true — pay close attention to whether modules can be loaded into a running kernel.',
        'سؤالين في الفاينل بيركّزوا على الـ **kernel**: سؤال أكمل على جملة البرنامج الوحيد الشغّال طول الوقت، وسؤال اختياري بيطلب الجملة اللي **مش** صح عن خصائص الـ kernel — ركّز خصوصًا على إمكانية تحميل الـ modules والنظام شغال.',
      ),
      refs: ['s1-kernel-not-true', 's1-kernel-fill'],
    },
    {
      kind: 'recap',
      items: [
        t('OS = ==intermediary== between user and hardware; goals: execute programs, **convenient**, **efficient**.', 'نظام التشغيل = ==وسيط== بين المستخدم والـ hardware؛ أهدافه: تشغيل البرامج، **الراحة (convenient)**، **والكفاءة (efficient)**.'),
        t('Four layers (top to bottom): `Users → Application programs → OS → Hardware`.', 'الطبقات الأربعة (من فوق لتحت): `Users → Application programs → OS → Hardware`.'),
        t('User view varies across 5 machine types; System view = **resource allocator** + **control program**.', 'الـ user view بيتغير حسب 5 أنواع أجهزة؛ والـ system view = **resource allocator** مع **control program**.'),
        t('==Kernel== = the one always-running core; first loaded at boot, stays in memory, and supports loadable modules.', 'الـ ==kernel== = القلب الشغّال طول الوقت؛ أول جزء بيتحمّل في الـ boot، بيفضل في الـ memory، ويدعم تحميل modules أثناء التشغيل.'),
        t('Everything outside the kernel is either a **system program** (ships with OS) or an **application program**.', 'أي برنامج برّه الـ kernel بيكون إما **system program** (جاي مع الـ OS) أو **application program**.'),
      ],
    },
  ],
  examFocus: [
    t('Know the exact wording: “The one program running at all times on the computer” = **kernel**.', 'احفظ الصياغة الحرفية: البرنامج الوحيد الشغّال طول الوقت على الكمبيوتر = **kernel**.'),
    t('Distinguish the 4 kernel facts: central core, loaded first at boot, stays resident all session, and **allows** loadable modules while running.', 'ميّز خصائص الـ kernel الأربعة: القلب المركزي، أول ما يتحمّل عند الـ boot، بيفضل في الـ memory، **ويسمح** بتحميل modules أثناء التشغيل.'),
    t('Classify any component quickly: users (people/machines/computers), apps (compilers/browsers/DBs/games), OS, hardware (CPU/memory/I/O).', 'صنّف أي مكون بسرعة: مستخدمين (بشر/آلات/كمبيوترات)، تطبيقات (compilers/browsers/DBs/games)، ونظام التشغيل، والـ hardware.'),
  ],
  keyTerms: [
    { term: 'Operating system', definition: t('Program acting as an intermediary between a computer user and hardware.', 'برنامج يعمل كوسيط بين مستخدم الكمبيوتر والـ hardware.') },
    { term: 'Kernel', definition: t('The one program running at all times on the computer; the OS core.', 'البرنامج الوحيد الشغّال طول الوقت على الكمبيوتر؛ قلب نظام التشغيل.') },
    { term: 'System program', definition: t('Program shipped with the OS that is not part of the kernel.', 'برنامج بييجي مع نظام التشغيل لكنه مش جزء من الـ kernel.') },
    { term: 'Application program', definition: t('Program using system resources to solve users’ computing problems.', 'برنامج بيستخدم موارد النظام لحل مشاكل المستخدمين.') },
    { term: 'Resource allocator', definition: t('OS role managing CPU, memory, storage, and I/O fairly and efficiently.', 'دور الـ OS في إدارة الـ CPU والـ memory والتخزين والـ I/O بعدل وكفاءة.') },
    { term: 'Control program', definition: t('OS role controlling program execution to prevent errors and misuse.', 'دور الـ OS في التحكم في تنفيذ البرامج لمنع الأخطاء وسوء الاستخدام.') },
  ],
}
