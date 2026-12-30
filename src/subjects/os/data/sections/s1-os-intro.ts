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
    'Why every computer needs one referee in the middle: the four-layer stack, User View vs System View, and the kernel as the one program always running.',
    'ليه كل كمبيوتر محتاج حكم واحد في النص: الأربع طبقات، رؤية المستخدم مقابل رؤية النظام، والـ kernel كالبرنامج الوحيد اللي شغّال طول الوقت.',
  ),
  tldr: t(
    'An OS is an ==intermediary== between users/applications and **computer hardware** (never middleware); from the system view it is a **resource allocator** and **control program**, centered on the ==kernel==.',
    'نظام التشغيل هو ==وسيط (intermediary)== بين المستخدم وتطبيقاته وبين الـ **computer hardware** (مش الـ middleware)؛ ومن رؤية النظام هو **resource allocator** و**control program**، وقلبه هو الـ ==kernel==.',
  ),
  estimatedMinutes: 7,
  quizId: 'quiz-os-intro',
  blocks: [
    part(
      t('Why we need an OS & its three goals', 'ليه محتاجين OS وأهدافه التلاتة'),
      t(
        'Imagine Mona clicks **Print** on a PDF at the exact same millisecond Omar clicks **Save** in his code editor. Without one referee in the middle, both programs would grab the disk, memory, and printer directly and corrupt each other’s data. That single referee is the **operating system**.',
        'تخيّل إن Mona ضغطت **Print** على ملف PDF في نفس اللحظة اللي Omar ضغط فيها **Save** في برنامجه. لو مفيش حكم واحد واقف في النص، كل برنامج هيخش على الـ disk والـ RAM والطابعة مباشرة وهيبوّظوا شغل بعض. الحكم الواحد ده هو **نظام التشغيل (OS)**.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Operating System',
      definition: t(
        'A program that acts as an ==intermediary== between a computer user (and application programs) and the ==computer hardware==.',
        'برنامج واقف ==وسيط (intermediary)== بين مستخدم الكمبيوتر (وتطبيقاته) وبين ==الـ computer hardware==.',
      ),
      detail: t(
        'Its three goals are simple: **(1) execute user programs** and make solving problems easier, **(2) make the system convenient** to use, and **(3) use the hardware efficiently**.',
        'وأهدافه التلاتة بسيطة: **(1) يشغّل برامج المستخدم** ويسهّل حل مشاكله، **(2) يخلّي الجهاز مريح وسهل (convenient)** في الاستخدام، و**(3) يستخدم الـ hardware بكفاءة (efficient)**.',
      ),
      trap: t(
        'The OS mediates between users/applications and **computer hardware** — **never** “middleware”.',
        'نظام التشغيل واقف وسيط بين المستخدم وتطبيقاته وبين الـ **computer hardware** — **مش** بين المستخدم والـ middleware.',
      ),
    },

    part(
      t('Four components of a computer system', 'الأربع طبقات بتوع أي كمبيوتر'),
      t(
        'Every computer splits cleanly into **four layers**, where each layer only talks to the one directly below it. When you save a document in Word, **you** (User) click Save in **Word** (Application), Word asks the **OS**, and only the **OS** moves bytes onto the **SSD** (Hardware).',
        'أي كمبيوتر متقسّم بوضوح لـ **أربع طبقات**، وكل طبقة بتكلّم اللي تحتها بس. لما تحفظ ملف في Word: **إنت** (User) بتضغط Save في **Word** (Application)، وWord يطلب من الـ **OS**، والـ **OS** بس هو اللي يكتب على الـ **SSD** (Hardware).',
      ),
    ),
    {
      kind: 'visual',
      id: 'system-layers',
      title: t('The four-layer stack: who uses whom?', 'الأربع طبقات: مين بيكلم مين؟'),
      caption: t(
        'The OS is the only layer dedicated to controlling and coordinating hardware across all applications and users.',
        'نظام التشغيل هو الطبقة الوحيدة المسؤولة عن التحكم في الـ hardware وتنسيقه بين كل التطبيقات والمستخدمين.',
      ),
    },
    {
      kind: 'cards',
      title: t('What lives inside each layer', 'إيه اللي جوه كل طبقة؟'),
      columns: 2,
      items: [
        {
          icon: 'users',
          tag: 'Layer 4 · Top',
          title: 'Users',
          body: t(
            'Not just humans — includes **people, machines, and other computers** interacting with the system.',
            'مش البشر بس — بيشمل **الناس، والآلات (machines)، والكمبيوترات التانية** اللي بتتعامل مع النظام.',
          ),
          chips: ['people', 'machines', 'other computers'],
          tone: 'amber',
        },
        {
          icon: 'app',
          tag: 'Layer 3',
          title: 'Application programs',
          body: t(
            'Define how resources solve users’ problems: **word processors, compilers, assemblers, text editors, browsers, databases, and games**.',
            'بتستخدم موارد الجهاز لحل مشاكل المستخدم: **برامج الكتابة، والـ compilers، والـ assemblers، ومحررات النصوص، والمتصفحات، وقواعد البيانات، والألعاب**.',
          ),
          chips: ['compilers', 'browsers', 'DBs', 'games'],
          tone: 'violet',
        },
        {
          icon: 'layers',
          tag: 'Layer 2',
          title: 'Operating system',
          body: t(
            '**Controls and coordinates** hardware use across applications and users so they never collide.',
            '**بيتحكم وينسّق** استخدام الـ hardware بين التطبيقات والمستخدمين عشان مفيش برنامج يبوظ شغل التاني.',
          ),
          chips: ['controls', 'coordinates'],
          tone: 'cyan',
        },
        {
          icon: 'cpu',
          tag: 'Layer 1 · Bottom',
          title: 'Hardware',
          body: t(
            'Provides the raw computing resources: **CPU, memory, and I/O devices**.',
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
        'The exact same OS looks totally different depending on **who is looking**. The person holding a laptop or phone wants convenience and smooth speed; the hardware inside sees limited CPU time, RAM, and disks that many programs fight over. **Resource utilization** measures how busy that hardware stays with useful work.',
        'نفس الـ OS بيتشاف بطريقتين حسب **مين اللي بيبص**. اللي ماسك اللابتوب أو الموبايل عايز راحة وسلاسة وسرعة؛ أما من جوه الجهاز فالـ CPU والـ RAM والـ disk موارد محدودة وبرامج كتير عايزاها في نفس الوقت. والـ **resource utilization** معناه قد إيه الـ hardware شغّال ومش قاعد فاضي.',
      ),
    ),
    {
      kind: 'versus',
      left: {
        title: 'User View',
        icon: 'user',
        tone: 'amber',
        tagline: t('Changes with the device you use', 'بتتغير حسب نوع الجهاز اللي في إيدك'),
      },
      right: {
        title: 'System View',
        icon: 'settings',
        tone: 'cyan',
        tagline: t('The OS as hardware manager', 'الـ OS كمدير لموارد الـ hardware'),
      },
      rows: [
        {
          aspect: t('Priority', 'الأولوية'),
          left: t('Ease of use, convenience, and smooth performance', 'سهولة الاستخدام، الراحة، والأداء السلس'),
          right: t('**Efficient and fair** sharing of limited hardware', 'توزيع **عادل وفعّال** لموارد الـ hardware المحدودة'),
        },
        {
          aspect: t('Utilization', 'استغلال الموارد'),
          left: t('A single-user PC does **not** care about resource utilization', 'مستخدم الـ PC الفردي **مش مهتم** بـ resource utilization'),
          right: t('Keeping hardware busy and fairly shared is central', 'استغلال الـ hardware بأعلى كفاءة هدف أساسي'),
        },
        {
          aspect: t('Role 1', 'الدور الأول'),
          left: t('Hides raw hardware details behind a friendly interface', 'بيخبّي تعقيد الـ hardware ورا واجهة سهلة'),
          right: t(
            '==Resource allocator== — manages CPU time, memory space, file storage, and I/O devices; resolves conflicting requests',
            '==موزّع موارد (resource allocator)== — بيدير وقت الـ CPU والـ memory وتخزين الملفات والـ I/O، ويفض التعارض بين الطلبات',
          ),
        },
        {
          aspect: t('Role 2', 'الدور الثاني'),
          left: t('Adapts across five machine categories below', 'بيتكيّف مع الخمس أنواع بتوع الأجهزة في الجدول تحت'),
          right: t(
            '==Control program== — oversees program execution to **prevent errors and improper use** of the computer',
            '==برنامج تحكم (control program)== — بيراقب تنفيذ البرامج عشان **يمنع الأخطاء وسوء الاستخدام**',
          ),
        },
      ],
    },
    {
      kind: 'table',
      caption: t(
        'How the User View shifts across five device types — pay special attention to **Handheld** devices.',
        'إزاي بتتغير أولوية الـ User View حسب نوع الجهاز — ركّز جدًا في صف الـ **Handheld**.',
      ),
      headers: [
        t('Machine Type', 'نوع الجهاز'),
        t('Primary Focus', 'التركيز الأساسي'),
        t('Key Trait', 'أهم صفة'),
      ],
      rows: [
        [
          t('**Single-user PC**', '**كمبيوتر شخصي (PC)**'),
          t('Ease of use & good performance', 'سهولة الاستخدام وأداء كويس'),
          t('Built for one user; **ignores** resource utilization', 'مصمّم لمستخدم واحد ومش مهتم بـ resource utilization'),
        ],
        [
          t('**Mainframe / Minicomputer**', '**جهاز مشترك (Mainframe)**'),
          t('Keep **all users happy**', 'إرضاء **كل المستخدمين**'),
          t('Maximizes utilization so nobody monopolizes hardware', 'بيوازن الموارد عشان محدش يحتكر الجهاز لوحده'),
        ],
        [
          t('**Workstation**', '**محطة عمل (Workstation)**'),
          t('Dedicated + shared balance', 'توازن بين الخاص والمشترك'),
          t('Has **dedicated resources** while using **shared servers**', 'عنده موارد خاصة بيه وبيستخدم **servers مشتركة**'),
        ],
        [
          t('**Handheld (Phone / Tablet)**', '**موبايل / تابلت (Handheld)**'),
          t('==Usability & battery life==', '==سهولة الاستخدام وعمر البطارية=='),
          t('**Resource-poor** device optimized for touch and low power', '**موارده محدودة (resource-poor)** ومتظبط للراحة وتوفير البطارية'),
        ],
        [
          t('**Embedded (Cars / Appliances)**', '**أنظمة مدمجة (Embedded)**'),
          t('Autonomous control', 'شغل ذاتي لوحده'),
          t('Has **little or no user interface**', 'واجهته قليلة جدًا أو **مفيش UI أصلاً**'),
        ],
      ],
    },

    part(
      t('Defining the OS & the Kernel', 'تعريف النظام والـ Kernel'),
      t(
        'There is **no universally accepted definition** of everything inside an OS. Saying “everything a vendor ships when you order an OS” is only a rough guess because vendors bundle browsers, editors, and media players differently. Instead, ask one sharp question: **which single program stays running at all times while the machine is on?** That program is the **kernel**.',
        '**مفيش تعريف واحد متفق عليه** لكل اللي جوه الـ OS؛ وجملة «كل اللي الشركة بتبعته مع النظام» مجرد تقريب لأن كل شركة بتحط برامج مختلفة. فاسأل سؤال أدق: **أنهي برنامج واحد بس بيفضل شغّال طول الوقت طول ما الجهاز مفتوح؟** البرنامج ده هو الـ **kernel**.',
      ),
    ),
    {
      kind: 'layers',
      title: t('Three software categories on every computer', 'التلات أنواع بتوع البرامج على أي كمبيوتر'),
      layers: [
        {
          label: 'Kernel',
          icon: 'chip',
          tone: 'cyan',
          detail: t(
            '==“The one program running at all times on the computer.”== Examples: `Linux kernel`, `ntoskrnl.exe` on Windows.',
            '==«البرنامج الوحيد اللي شغّال طول الوقت على الكمبيوتر.»== أمثلة: `Linux kernel` و `ntoskrnl.exe` في Windows.',
          ),
          chips: ['always running', 'OS core'],
        },
        {
          label: 'System programs',
          icon: 'settings',
          tone: 'violet',
          detail: t(
            'Ship with the OS to help manage the system, but are **not** part of the kernel. Examples: `cp`, `ls`, File Explorer, task manager.',
            'بتيجي مع النظام عشان تساعدك تديره، بس **مش** جزء من الـ kernel. أمثلة: `cp` و `ls` و File Explorer و Task Manager.',
          ),
          chips: ['ships with OS', 'not kernel'],
        },
        {
          label: 'Application programs',
          icon: 'app',
          tone: 'amber',
          detail: t(
            'All other programs not tied to operating the system itself. Examples: Chrome, Word, VS Code, games.',
            'أي برنامج تاني مش مرتبط بتشغيل النظام نفسه. أمثلة: Chrome و Word و VS Code والألعاب.',
          ),
          chips: ['user software'],
        },
      ],
      trap: t(
        'Even if a web browser or media player comes pre-installed by the vendor, it is still an ==application program== — **never** part of the kernel.',
        'حتى لو المتصفح أو مشغّل الفيديو نازل جاهز مع النظام، بيفضل ==application program== — **عمره ما يكون** جزء من الـ kernel.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t(
          'OS = ==intermediary== between user/applications and **hardware** (not middleware); goals: execute user programs, **convenient**, **efficient**.',
          'الـ OS = ==وسيط== بين المستخدم وتطبيقاته وبين الـ **hardware** (مش middleware)؛ وأهدافه: تشغيل البرامج، والراحة، والكفاءة.',
        ),
        t(
          'Four stacked layers: **Users** → **Application programs** → **Operating system** → **Hardware**.',
          'الأربع طبقات بالترتيب: **Users** ← **Application programs** ← **Operating system** ← **Hardware**.',
        ),
        t(
          'System view = **resource allocator** + **control program**; **handhelds** are resource-poor and optimize **usability & battery life**.',
          'الـ system view = **resource allocator** و**control program**؛ والـ **handhelds** مواردها محدودة وبتركّز على **الراحة والبطارية**.',
        ),
        t(
          '==Kernel== = the one program running at all times; everything else is either a **system program** or an **application program**.',
          'الـ ==kernel== هو البرنامج الوحيد الشغّال طول الوقت؛ وباقي البرامج إما **system programs** أو **application programs**.',
        ),
      ],
    },
  ],
  keyTerms: [
    { term: 'Operating system', definition: t('Program acting as an intermediary between a computer user and computer hardware.', 'برنامج واقف وسيط بين مستخدم الكمبيوتر والـ hardware.') },
    { term: 'Kernel', definition: t('The one program running at all times on the computer — the core of the OS.', 'البرنامج الوحيد الشغّال طول الوقت على الكمبيوتر؛ قلب نظام التشغيل.') },
    { term: 'System program', definition: t('Program shipped with the OS that is not part of the kernel.', 'برنامج بييجي مع نظام التشغيل لكنه مش جزء من الـ kernel.') },
    { term: 'Application program', definition: t('Program using system resources to solve users’ computing problems.', 'برنامج بيستخدم موارد النظام لحل مشاكل المستخدمين.') },
    { term: 'Resource allocator', definition: t('OS role managing CPU, memory, storage, and I/O fairly and efficiently.', 'دور الـ OS في توزيع الـ CPU والـ memory والتخزين والـ I/O بعدل وكفاءة.') },
    { term: 'Control program', definition: t('OS role controlling program execution to prevent errors and improper use.', 'دور الـ OS في التحكم في تنفيذ البرامج لمنع الأخطاء وسوء الاستخدام.') },
  ],
}
