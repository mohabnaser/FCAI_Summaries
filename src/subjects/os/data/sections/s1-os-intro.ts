import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 1: What an OS is, four system components, two views, and the kernel. */
export const osIntro: Section = {
  id: 'os-intro',
  order: 1,
  kicker: 'Lesson 01',
  title: 'What an Operating System Is',
  shortTitle: 'What Is an OS?',
  summary: t(
    'The mental model behind every operating system: four stacked layers from hardware to users, User View vs System View, and the kernel as the one always-running core.',
    'الصورة الذهنية اللي مبني عليها كل نظام تشغيل: أربع طبقات فوق بعض من الـ hardware لحد المستخدمين، ورؤية المستخدم مقابل رؤية النظام، والـ kernel كالبرنامج الوحيد الشغّال طول الوقت.',
  ),
  tldr: t(
    'An OS is an ==intermediary== between users/applications and **hardware** (making computing convenient and efficient); from the system view it acts as a **resource allocator** and **control program**, centered on the ==kernel==.',
    'نظام التشغيل هو ==وسيط (intermediary)== بين المستخدم والتطبيقات وبين الـ **hardware** عشان الاستخدام يكون مريح وفعّال؛ ومن رؤية النظام بيشتغل كـ **resource allocator** و**control program**، وقلبه هو الـ ==kernel==.',
  ),
  estimatedMinutes: 8,
  quizId: 'quiz-os-intro',
  blocks: [
    part(
      t('Definition & three goals', 'تعريف نظام التشغيل وأهدافه التلاتة'),
      t(
        'Programs cannot talk safely to raw CPU, memory, and I/O hardware on their own — the OS sits in the middle as a structured intermediary.',
        'البرامج ما تقدرش تتعامل مباشرة وبأمان مع الـ CPU والـ memory وأجهزة الـ I/O لوحدها — عشان كده نظام التشغيل بيقف في النص كوسيط منظّم.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Operating System',
      definition: t(
        'A program that acts as an ==intermediary== between a user of a computer (and their application programs) and the ==computer hardware==.',
        'برنامج يعمل كـ ==وسيط (intermediary)== بين مستخدم الكمبيوتر (وتطبيقاته) وبين ==الـ computer hardware==.',
      ),
      trap: t(
        'The OS mediates between users/applications and **computer hardware** — not “middleware”.',
        'نظام التشغيل يقف وسيطًا بين المستخدم وتطبيقاته وبين الـ **hardware** — مش بين المستخدم والـ middleware.',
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
            'جعل الكمبيوتر ==مريح وسهل (convenient)== في الاستخدام.',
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
        'A computer system divides into four stacked layers — each layer relies on the one beneath it.',
        'نظام الكمبيوتر بيتقسّم لأربع طبقات فوق بعض — كل طبقة بتعتمد على اللي تحتها.',
      ),
    ),
    {
      kind: 'visual',
      id: 'system-layers',
      title: t('The four-layer stack: who uses whom?', 'الطبقات الأربع: مين بيستخدم مين؟'),
      caption: t(
        'The OS is the only layer dedicated to controlling and coordinating hardware use across applications and users.',
        'نظام التشغيل هو الطبقة الوحيدة المسؤولة عن التحكم في الـ hardware وتنسيقه بين التطبيقات والمستخدمين.',
      ),
    },
    {
      kind: 'cards',
      title: t('What belongs in each layer', 'إيه الموجود جوه كل طبقة؟'),
      columns: 2,
      items: [
        {
          icon: 'users',
          tag: 'Layer 4 · Top',
          title: 'Users',
          body: t(
            'Includes **people, machines, and other computers** interacting with the system.',
            'بيشمل **البشر، والآلات (machines)، والكمبيوترات التانية** اللي بتتعامل مع النظام.',
          ),
          chips: ['people', 'machines', 'other computers'],
          tone: 'amber',
        },
        {
          icon: 'app',
          tag: 'Layer 3',
          title: 'Application programs',
          body: t(
            'Define how system resources solve users’ problems: **word processors, compilers, assemblers, text editors, web browsers, database systems, and video games**.',
            'بتحدد إزاي موارد النظام تحل مشاكل المستخدم: **برامج الكتابة، والـ compilers، والـ assemblers، ومحررات النصوص، والمتصفحات، وقواعد البيانات، والألعاب**.',
          ),
          chips: ['compilers', 'browsers', 'DBs', 'games'],
          tone: 'violet',
        },
        {
          icon: 'layers',
          tag: 'Layer 2',
          title: 'Operating system',
          body: t(
            '**Controls and coordinates** use of the hardware among the various applications and users.',
            '**بيتحكم وينسّق** استخدام الـ hardware بين التطبيقات والمستخدمين.',
          ),
          chips: ['controls', 'coordinates'],
          tone: 'cyan',
        },
        {
          icon: 'cpu',
          tag: 'Layer 1 · Bottom',
          title: 'Hardware',
          body: t(
            'Provides the basic computing resources: **CPU, memory, and I/O devices**.',
            'بيوفّر موارد الحوسبة الأساسية: **الـ CPU، والـ memory، وأجهزة الـ I/O**.',
          ),
          chips: ['CPU', 'memory', 'I/O devices'],
          tone: 'teal',
        },
      ],
    },

    part(
      t('User View vs System View', 'رؤية المستخدم مقابل رؤية النظام'),
      t(
        'What the OS prioritizes **depends on the point of view** — the user sitting at the device versus the hardware resources underneath.',
        'أولوية نظام التشغيل **بتتغير حسب وجهة النظر** — المستخدم اللي قدام الجهاز مقابل موارد الـ hardware تحت.',
      ),
    ),
    {
      kind: 'versus',
      left: {
        title: 'User View',
        icon: 'user',
        tone: 'amber',
        tagline: t('Depends on the interface and device type', 'بتتغير حسب الواجهة ونوع الجهاز'),
      },
      right: {
        title: 'System View',
        icon: 'settings',
        tone: 'cyan',
        tagline: t('The OS as manager of hardware resources', 'الـ OS كمدير لموارد الـ hardware'),
      },
      rows: [
        {
          aspect: t('Priority', 'الأولوية'),
          left: t('Ease of use, convenience, and smooth performance', 'سهولة الاستخدام، والراحة، والأداء السلس'),
          right: t('**Efficient and fair** allocation of shared hardware', 'توزيع **فعّال وعادل** لموارد الـ hardware المشتركة'),
        },
        {
          aspect: t('Utilization', 'استغلال الموارد'),
          left: t('A single-user PC does **not** care about resource utilization', 'مستخدم الجهاز الشخصي **مش مهتم** بـ resource utilization'),
          right: t('Maximizing hardware utilization is central', 'تعظيم استغلال الموارد هدف أساسي'),
        },
        {
          aspect: t('Role 1', 'الدور الأول'),
          left: t('Hides raw hardware details behind a usable interface', 'بيخفي تعقيد الـ hardware ورا واجهة مريحة'),
          right: t(
            '==Resource allocator== — manages CPU time, memory space, file storage, and I/O devices; resolves conflicting requests',
            '==موزّع موارد (resource allocator)== — بيدير وقت الـ CPU، والـ memory، وتخزين الملفات، والـ I/O، ويفصل بين الطلبات المتعارضة',
          ),
        },
        {
          aspect: t('Role 2', 'الدور الثاني'),
          left: t('Adapts across five device categories (below)', 'بيتكيّف مع 5 أنواع من الأجهزة (في الجدول تحت)'),
          right: t(
            '==Control program== — controls program execution to **prevent errors and improper use** of the computer',
            '==برنامج تحكم (control program)== — بيراقب تنفيذ البرامج عشان **يمنع الأخطاء وسوء الاستخدام**',
          ),
        },
      ],
    },
    {
      kind: 'table',
      caption: t(
        'How the User View shifts across five machine categories.',
        'إزاي بتتغير أولوية الـ User View حسب نوع الجهاز.',
      ),
      headers: [
        t('Machine Type', 'نوع الجهاز'),
        t('Primary Focus', 'التركيز الأساسي'),
        t('Distinguishing Trait', 'السمة المميّزة'),
      ],
      rows: [
        [
          t('**Single-user PC**', '**كمبيوتر شخصي**'),
          t('Ease of use & good performance', 'سهولة الاستخدام والأداء الجيد'),
          t('Designed for one user; **ignores** resource utilization', 'مصمم لمستخدم واحد ولا يهتم بـ resource utilization'),
        ],
        [
          t('**Mainframe / Minicomputer**', '**جهاز مشترك (Mainframe)**'),
          t('Keep **all users happy**', 'إرضاء **كل المستخدمين**'),
          t('Balances utilization so no user monopolizes resources', 'يوازن الموارد عشان مفيش مستخدم يحتكر الجهاز'),
        ],
        [
          t('**Workstation**', '**محطة عمل (Workstation)**'),
          t('Dedicated + shared balance', 'توازن بين الخاص والمشترك'),
          t('Has **dedicated resources** while using **shared servers**', 'عنده موارد خاصة ويستخدم موارد مشتركة من الـ servers'),
        ],
        [
          t('**Handheld (Phone / Tablet)**', '**أجهزة محمولة (Handheld)**'),
          t('==Usability & battery life==', '==سهولة الاستخدام وعمر البطارية=='),
          t('**Resource-poor** devices optimized for touch and low power', 'مواردها محدودة ومتظبطة للراحة وتوفير البطارية'),
        ],
        [
          t('**Embedded (Devices / Cars)**', '**أنظمة مدمجة (Embedded)**'),
          t('Autonomous control', 'تشغيل ذاتي مستقل'),
          t('Has **little or no user interface**', 'واجهة مستخدم قليلة جدًا أو معدومة تمامًا'),
        ],
      ],
    },

    part(
      t('Defining the OS & the Kernel', 'تعريف نظام التشغيل والـ Kernel'),
      t(
        'There is **no universally accepted definition** of everything inside an OS. “Everything a vendor ships when you order an OS” is only a rough approximation that varies widely.',
        '**مفيش تعريف واحد متفق عليه عالميًا** لكل اللي جوه نظام التشغيل، وجملة «كل اللي الشركة بتبعته مع الـ OS» مجرد تقريب بيختلف جدًا من نظام للتاني.',
      ),
    ),
    {
      kind: 'layers',
      title: t('Three software categories on any computer', 'تصنيف البرامج التلاتة على أي كمبيوتر'),
      layers: [
        {
          label: 'Kernel',
          icon: 'chip',
          tone: 'cyan',
          detail: t('==“The one program running at all times on the computer.”==', '==«البرنامج الوحيد اللي شغّال طول الوقت على الكمبيوتر.»=='),
          chips: ['always running', 'OS core'],
        },
        {
          label: 'System programs',
          icon: 'settings',
          tone: 'violet',
          detail: t('Ship with the operating system, but are **not** part of the kernel.', 'بتيجي مع نظام التشغيل لكنها **مش** جزء من الـ kernel.'),
          chips: ['ships with OS'],
        },
        {
          label: 'Application programs',
          icon: 'app',
          tone: 'amber',
          detail: t('All other programs not associated with system operation.', 'أي برنامج تاني مش مرتبط بتشغيل النظام نفسه.'),
          chips: ['user software'],
        },
      ],
      trap: t(
        'A bundled web browser or media player shipped by the vendor is still an ==application program== — never part of the kernel.',
        'المتصفح أو مشغّل الفيديو اللي بييجي متثبت مع النظام بيفضل ==application program== — عمره ما يكون جزء من الـ kernel.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('OS = ==intermediary== between user/applications and **hardware**; goals: execute programs, **convenient**, **efficient**.', 'نظام التشغيل = ==وسيط== بين المستخدم وتطبيقاته وبين الـ **hardware**؛ وأهدافه: تشغيل البرامج، والراحة، والكفاءة.'),
        t('Four layers: `Users → Application programs → OS → Hardware`.', 'الأربع طبقات: `Users → Application programs → OS → Hardware`.'),
        t('System view = **resource allocator** + **control program**; handhelds are resource-poor and optimize **usability & battery life**.', 'رؤية النظام = **resource allocator** و**control program**؛ والأجهزة المحمولة مواردها محدودة وبتركز على **الراحة والبطارية**.'),
        t('==Kernel== = the one program running at all times; everything else is a **system program** or an **application program**.', 'الـ ==kernel== هو البرنامج الوحيد الشغّال طول الوقت؛ وباقي البرامج إما **system programs** أو **application programs**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Operating system', definition: t('Program acting as an intermediary between a computer user and computer hardware.', 'برنامج يعمل كوسيط بين مستخدم الكمبيوتر والـ hardware.') },
    { term: 'Kernel', definition: t('The one program running at all times on the computer — the core of the OS.', 'البرنامج الوحيد الشغّال طول الوقت على الكمبيوتر؛ قلب نظام التشغيل.') },
    { term: 'System program', definition: t('Program shipped with the OS that is not part of the kernel.', 'برنامج بييجي مع نظام التشغيل لكنه مش جزء من الـ kernel.') },
    { term: 'Application program', definition: t('Program using system resources to solve users’ computing problems.', 'برنامج بيستخدم موارد النظام لحل مشاكل المستخدمين.') },
    { term: 'Resource allocator', definition: t('OS role managing CPU, memory, storage, and I/O fairly and efficiently.', 'دور الـ OS في توزيع الـ CPU والـ memory والتخزين والـ I/O بعدل وكفاءة.') },
    { term: 'Control program', definition: t('OS role controlling program execution to prevent errors and improper use.', 'دور الـ OS في التحكم في تنفيذ البرامج لمنع الأخطاء وسوء الاستخدام.') },
  ],
}
