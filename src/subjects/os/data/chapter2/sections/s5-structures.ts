import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 5: OS structures — simple, UNIX, layered, microkernel, loadable modules, hybrid (Mac OS X, iOS, Android). */
export const structures: Section = {
  id: 'c2-structures',
  chapterId: 'chapter-2',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Operating-System Structures',
  shortTitle: 'OS Structures',
  examWeight: 'high',
  tldr: t(
    'Five OS structures: **Simple** (MS-DOS), **Layered** (==Layer 0 = hardware==, ==Layer N = user interface==), **Microkernel** (user-space services via ==message passing==), **Loadable Kernel Modules** (loaded dynamically as needed), and **Hybrid** — ==Linux, Solaris, Windows, and Mac OS X are ALL hybrids==.',
    'خمس طرق لتنظيم الـ OS: **Simple** (MS-DOS)، و **Layered** (==Layer 0 = hardware== و ==Layer N = user interface==)، و **Microkernel** (الخدمات في الـ user space بالـ ==message passing==)، و **Loadable Kernel Modules** (بتتحمّل وقت التشغيل)، و **Hybrid** — وأنظمة ==Linux و Solaris و Windows و Mac OS X كلهم hybrid==.',
  ),
  summary: t(
    'How large operating systems are organized internally: simple, traditional UNIX, layered, microkernel, loadable modules, and modern hybrid/mobile stacks.',
    'طرق تنظيم أنظمة التشغيل الضخمة من جوه: البسيط، و UNIX التقليدي، والطبقي، والـ microkernel، والـ modules، والأنظمة الهجينة وأنظمة الموبايل.',
  ),
  estimatedMinutes: 17,
  quizId: 'quiz-c2-structures',
  crossRefQuestionIds: ['s1-kernel-not-true'],
  blocks: [
    part(
      t('Five ways to structure an OS', 'خمس طرق لتنظيم الـ OS'),
      t(
        'A general-purpose OS is a very large program structured in five main ways.',
        'نظام التشغيل العام برنامج ضخم بيتنظم بخمس طرق أساسية.',
      ),
    ),
    {
      kind: 'visual',
      id: 'os-structure-explorer',
      title: t('Interactive structure explorer (7 diagrams)', 'مستكشف التنظيم المعماري (7 رسومات تفاعلية)'),
      caption: t(
        'Switch tabs to inspect MS-DOS, UNIX, Layered, Microkernel, Solaris Modules, Mac OS X, and iOS/Android.',
        'بدّل الـ tabs لمشاهدة MS-DOS و UNIX و Layered و Microkernel و Solaris و Mac OS X و iOS/Android.',
      ),
    },
    {
      kind: 'cards',
      title: t('Simple structure: MS-DOS vs traditional UNIX', 'الهيكل البسيط: MS-DOS مقابل UNIX التقليدي'),
      columns: 2,
      items: [
        {
          icon: 'boxes',
          tag: 'Simple',
          title: 'MS-DOS',
          body: t(
            'Built for **most functionality in the least space**; not divided into modules. Levels (`application` → `resident system` → `MS-DOS drivers` → `ROM BIOS drivers`) are **not well separated**, so apps can reach hardware drivers directly.',
            'مكتوب لأكبر وظايف في أقل مساحة ومش مقسّم لـ modules. مستوياته (`application` → `resident system` → `MS-DOS drivers` → `ROM BIOS drivers`) **مش مفصولة كويس** فالتطبيقات تقدر توصل للـ drivers مباشرة.',
          ),
          tone: 'rose',
        },
        {
          icon: 'terminal',
          tag: 'Beyond simple',
          title: 'Traditional UNIX',
          body: t(
            'Limited by hardware; **two separable parts**: **systems programs** (`shells, compilers, libraries`) and **the kernel** (everything below the syscall interface and above hardware: terminal/character I/O, file system/block I/O, CPU scheduling, paging & virtual memory in one level) — **beyond simple, not fully layered**.',
            'محدود بالـ hardware ومقسّم **لجزئين**: **systems programs** (الـ shells والـ compilers والمكتبات) **والـ kernel** (كل شيء تحت الـ syscall interface وفوق الـ hardware من الـ I/O والملفات للجدولة والـ virtual memory في مستوى واحد) — **أكتر من بسيط لكنه مش layered بالكامل**.',
          ),
          tone: 'teal',
        },
      ],
    },

    part(
      t('Layered approach & microkernel', 'الأسلوب الطبقي (Layered) والـ Microkernel'),
      t(
        'Strict vertical layers versus a minimal kernel pushing services to user space.',
        'طبقات رأسية صارمة مقابل نواة مصغّرة تنقل الخدمات إلى الـ user space.',
      ),
    ),
    {
      kind: 'layers',
      title: t('Layered approach (Layer 0 … Layer N)', 'الأسلوب الطبقي (Layer 0 … Layer N)'),
      axis: { top: 'Layer N (UI)', bottom: 'Layer 0 (HW)' },
      layers: [
        { label: 'Layer N — user interface', tone: 'amber', icon: 'user', detail: t('==Highest / topmost== (outermost) layer.', 'الطبقة ==العليا / الخارجية==.') },
        { label: '⋮', tone: 'violet', detail: t('Intermediate OS layers.', 'طبقات وسطى للنظام.') },
        { label: 'Layer 1', tone: 'cyan', detail: t('Uses **only Layer 0**.', 'تستخدم **Layer 0 فقط**.') },
        { label: 'Layer 0 — hardware', tone: 'rose', icon: 'cpu', detail: t('==Bottom== (central) layer.', 'الطبقة ==السفلية / المركزية==.') },
      ],
      caption: t(
        'Each layer uses functions (operations) and services of **only lower-level layers** (concentric rings with hardware at centre).',
        'كل طبقة تستخدم دوال وخدمات **الطبقات اللي تحتها فقط** (حلقات متحدة المركز والـ hardware في النص).',
      ),
      trap: t(
        'Final MCQ favorite (2020 & 2024): ==Bottom Layer (0) = hardware==, ==Topmost / Highest Layer (N) = user interface==. Never swap 0 and N!',
        'سؤال فاينل متكرر (2020 و 2024): ==Layer 0 (السفلية) = hardware==، و ==Layer N (العليا) = user interface==. إياك تبدّل بينهم!',
      ),
    },
    {
      kind: 'layers',
      title: t('Microkernel structure', 'تنظيم الـ Microkernel'),
      layers: [
        { label: 'User mode', tone: 'amber', icon: 'user', chips: ['Application Program', 'File System', 'Device Driver'], detail: t('Moves as much as possible into user space.', 'نقل أكبر قدر من الخدمات للـ user space.') },
        { label: 'Message passing ⇅', tone: 'violet', icon: 'send', detail: t('User modules talk via ==message passing==.', 'تواصل الـ user modules عبر ==message passing==.') },
        { label: 'Kernel mode — microkernel', tone: 'cyan', icon: 'chip', chips: ['Interprocess Communication', 'memory management', 'CPU scheduling'] },
        { label: 'Hardware', tone: 'rose', icon: 'cpu' },
      ],
      caption: t(
        '**Mach** is a classic microkernel; **Mac OS X kernel (Darwin)** is partly based on Mach.',
        '**Mach** مثال على الـ microkernel، ونواة **Mac OS X (Darwin)** مبنية جزئيًا على Mach.',
      ),
      trap: t(
        'Microkernel user modules communicate via ==message passing== — NOT shared memory.',
        'الـ modules في الـ microkernel بتتواصل عبر ==message passing== — ومش عن طريق shared memory.',
      ),
    },
    {
      kind: 'compare',
      left: {
        title: 'Microkernel benefits',
        points: [
          t('**Easier to extend** a microkernel.', '**أسهل في التوسيع**.'),
          t('**Easier to port** the OS to new architectures.', '**أسهل في النقل (port)** لمعماريات جديدة.'),
          t('**More reliable** (less code runs in kernel mode).', '**أكثر موثوقية (reliable)** لقلة الكود في الـ kernel mode.'),
          t('**More secure**.', '**أكثر أمانًا (secure)**.'),
        ],
      },
      right: {
        title: 'Microkernel detriment',
        points: [
          t('**Performance overhead** of user-space to kernel-space communication.', '**عبء في الأداء (performance overhead)** بسبب التواصل بين الـ user space والـ kernel space.'),
        ],
      },
    },

    part(
      t('Loadable kernel modules', 'الوحدات القابلة للتحميل (Loadable kernel modules)'),
      t(
        'Most modern OSs (**Linux, Solaris**) use **loadable kernel modules** — similar to layers, but more flexible because any module can talk to the core directly.',
        'معظم الأنظمة الحديثة (**Linux و Solaris**) بتستخدم **loadable kernel modules** — شبه الطبقات لكن أمرن لأن أي module يكلم الـ core مباشرة.',
      ),
    ),
    {
      kind: 'cards',
      columns: 4,
      items: [
        { icon: 'boxes', title: 'Object-oriented', body: t('Uses an **OO approach**.', 'يعتمد على **نهج object-oriented**.'), tone: 'cyan' },
        { icon: 'puzzle', title: 'Separate cores', body: t('**Each core component is separate.**', '**كل مكون أساسي منفصل.**'), tone: 'violet' },
        { icon: 'link', title: 'Known interfaces', body: t('Talks over **known interfaces**.', 'التواصل عبر **interfaces معروفة**.'), tone: 'teal' },
        { icon: 'plus', title: 'Loadable as needed', body: t('==Loadable dynamically within the kernel==.', '==تتحمّل ديناميكيًا وقت الحاجة داخل الـ kernel==.'), tone: 'amber' },
      ],
      trap: t(
        'Loadable kernel modules **CAN be loaded at runtime as needed** — any claim that kernel modules are fixed and cannot load dynamically is False!',
        'الـ loadable kernel modules **ينفع تتحمّل وقت التشغيل حسب الحاجة** — فأي جملة تقول إنها ثابتة ومينفعش تتحمّل ديناميكيًا بتكون غلط!',
      ),
    },
    {
      kind: 'details',
      title: t('Solaris modular approach: 7 modules around the core kernel', 'مرجع Solaris: الـ 7 modules حوالين الـ core kernel'),
      badge: 'Reference',
      blocks: [
        {
          kind: 'layers',
          caption: t(
            'All seven independent modules connect directly to the central **core Solaris kernel** over defined interfaces.',
            'الوحدات السبع المستقلة بتتوصل مباشرة بالـ **core Solaris kernel** عبر واجهات محددة.',
          ),
          layers: [
            {
              label: '7 Loadable Solaris Modules',
              tone: 'cyan',
              icon: 'puzzle',
              detail: t('Each plugs into the core dynamically as needed.', 'كل وحدة بتتركّب على الـ core ديناميكيًا وقت الحاجة.'),
              chips: [
                'scheduling classes',
                'file systems',
                'loadable system calls',
                'executable formats',
                'STREAMS modules',
                'device and bus drivers',
                'miscellaneous modules',
              ],
            },
            {
              label: 'Core Solaris Kernel',
              tone: 'amber',
              icon: 'chip',
              detail: t('Central hub connecting every surrounding module.', 'النواة المركزية اللي بتربط كل الوحدات المحيطة.'),
            },
          ],
        },
      ],
    },

    part(
      t('Hybrid & mobile systems', 'الأنظمة الهجينة (Hybrid) والموبايل'),
      t(
        '**Most modern operating systems are not one pure model** — hybrids combine models for performance, security, and usability.',
        '**معظم الأنظمة الحديثة ليست نموذجًا نقيًا واحدًا** — الـ hybrid بيجمع أكتر من أسلوب للأداء والأمان وسهولة الاستخدام.',
      ),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'terminal',
          tag: 'Monolithic + modular',
          title: 'Linux & Solaris',
          body: t(
            'Kernel in kernel address space (**monolithic**) + **loadable modules** for dynamic functionality.',
            'الـ kernel في مساحة عنوان واحدة (**monolithic**) مع **loadable modules** لتحميل الوظايف ديناميكيًا.',
          ),
          tone: 'teal',
        },
        {
          icon: 'monitor',
          tag: 'Monolithic + microkernel',
          title: 'Windows',
          body: t(
            '**Mostly monolithic** + **microkernel** for different subsystem personalities.',
            '**غالبًا monolithic** مع أفكار **microkernel** لشخصيات subsystems مختلفة.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'laptop',
          tag: 'Hybrid + layered',
          title: 'Apple Mac OS X',
          body: t(
            '**Aqua** GUI → app environments (**Java, Cocoa, Quicktime, BSD**) → kernel (**Mach** + **BSD** + **I/O kit** + loadable **kernel extensions**).',
            'واجهة **Aqua**، تحتها بيئات التطبيقات (**Java و Cocoa و Quicktime و BSD**)، وتحتها النواة (**Mach** و **BSD** و **I/O kit** و **kernel extensions**).',
          ),
          tone: 'violet',
        },
      ],
      trap: t(
        '==Linux, Solaris, Windows, and Mac OS X are ALL hybrids== — pick ==All of the above== when an MCQ lists Mac OS, Linux, and Windows!',
        'أنظمة ==Linux و Solaris و Windows و Mac OS X كلهم hybrid== — فلو جه سؤال MCQ فيه Mac OS و Linux و Windows و "All of the above"، اختار ==All of the above==!',
      ),
    },
    {
      kind: 'versus',
      title: t('Mobile OS stacks: iOS vs Android', 'أنظمة الموبايل: iOS مقابل Android'),
      left: { title: 'iOS', icon: 'phone', tone: 'cyan', tagline: t('Apple (iPhone & iPad)', 'نظام Apple للـ iPhone والـ iPad') },
      right: { title: 'Android', icon: 'phone', tone: 'teal', tagline: t('Open Handset Alliance (Google) · Open Source', 'Open Handset Alliance (Google) · مفتوح المصدر') },
      rows: [
        {
          aspect: t('Kernel base', 'النواة'),
          left: t('Based on **Mac OS X** (**Core OS**); cannot run OS X apps natively (**ARM vs Intel**)', 'مبني على **Mac OS X** (**Core OS**)؛ لا يشغّل تطبيقات OS X مباشرة (**ARM مقابل Intel**)'),
          right: t('Modified **Linux kernel** (process, memory, device-driver + **power management**)', '**Linux kernel معدّل** (إدارة الـ processes والذاكرة والـ drivers مع **إدارة الطاقة**)',),
        },
        {
          aspect: t('Stack (top → bottom)', 'الطبقات (من أعلى لأسفل)'),
          left: t('`Cocoa Touch → Media Services → Core Services → Core OS`', 'الترتيب: `Cocoa Touch → Media Services → Core Services → Core OS`'),
          right: t('`Application Framework → Libraries + Android Runtime (Core Libraries + Dalvik VM) → Linux kernel`', 'الترتيب: `Application Framework → Libraries + Android Runtime (Core Libraries + Dalvik VM) → Linux kernel`'),
        },
        {
          aspect: t('Apps & services', 'التطبيقات والمكتبات'),
          left: t('**Objective-C** + Cocoa Touch; **Media Services** (graphics, audio, video); **Core Services** (cloud, databases)', '**Objective-C** مع Cocoa Touch؛ **Media Services** (رسوميات/صوت/فيديو)؛ **Core Services** (سحابة/قواعد بيانات)'),
          right: t('**Java + Android API** → bytecode translated for **Dalvik VM** (+ **Core Libraries**); Libraries: **webkit**, **SQLite**, multimedia, **openGL**, **surface manager**, smaller **libc**', '**Java + Android API** تترجم للـ **Dalvik VM** (مع **Core Libraries**)؛ المكتبات: **webkit** و **SQLite** والوسائط و **openGL** و **surface manager** و **libc** أصغر'),
        },
      ],
      verdict: t(
        'Android uses a stack similar to iOS: app framework on top, services/runtime in the middle, kernel at the bottom.',
        'هيكل طبقات Android شبيه بـ iOS: طبقة app framework فوق، والخدمات والـ runtime في النص، والـ kernel تحت.',
      ),
    },
    {
      kind: 'table',
      caption: t('Five structures at a glance', 'ملخص سريع للتنظيمات الخمسة'),
      headers: [
        t('Structure', 'التنظيم'),
        t('Core idea', 'الفكرة'),
        t('Example', 'أمثلة'),
        t('Trade-off', 'الميزة / العيب'),
      ],
      rows: [
        [t('Simple', 'بسيط'), t('Most features in least space; weak separation', 'أكبر وظايف في أقل مساحة؛ فصل ضعيف'), t('MS-DOS, UNIX'), t('Small & fast / fragile', 'صغير وسريع / هش')],
        [t('Layered', 'طبقي'), t('Each layer uses only lower layers (0 = HW, N = UI)', 'كل طبقة تعتمد على اللي تحتها فقط (0 = HW، N = UI)'), t('Layer 0 … N'), t('Easy layer debugging / overhead', 'سهل الـ debugging / فيه overhead')],
        [t('Microkernel', 'نواة مصغرة'), t('Minimal kernel + user-space services via messages', 'kernel مصغّر + خدمات user space بالرسائل'), t('Mach, Darwin'), t('Extensible, secure / comm overhead', 'مرن وآمن / عبء تواصل')],
        [t('Modules', 'وحدات'), t('Core + dynamically loadable modules', 'نواة + وحدات تتحمّل وقت الحاجة'), t('Linux, Solaris'), t('More flexible than layers', 'أمرن من الطبقات التقليدية')],
        [t('Hybrid', 'هجين'), t('Combines multiple models', 'يجمع أكثر من نموذج'), t('Linux, Windows, Mac OS X'), t('Balances speed, security, usability', 'يوازن الأداء والأمان والسهولة')],
      ],
    },
    {
      kind: 'exam',
      title: t('Final exam radar', 'رادار الفاينل'),
      body: t(
        'Four final MCQs target this lesson: two on **which layer is the user interface** (“Topmost” and “Highest”), one on **hybrid OS examples**, and one shared with Chapter 1 checking **loadable kernel modules**.',
        'أربعة أسئلة MCQ في الفاينل على الدرس ده: سؤالان عن **طبقة الـ user interface** (بصياغتي Topmost و Highest)، وسؤال عن **أمثلة الأنظمة الهجينة (hybrid)**، وسؤال مشترك مع Chapter 1 عن **loadable kernel modules**.',
      ),
      refs: ['c2-layered-2024', 'c2-layered-2020', 'c2-hybrid', 's1-kernel-not-true'],
    },
    {
      kind: 'recap',
      items: [
        t('Five structures: Simple (MS-DOS), Layered (0 = HW … N = UI), Microkernel (Mach), Modules (Linux/Solaris), Hybrid.', 'الخمس تنظيمات: Simple (MS-DOS)، Layered (0 = HW حتى N = UI)، Microkernel (Mach)، Modules (Linux/Solaris)، و Hybrid.'),
        t('Traditional UNIX = systems programs + one big kernel (“beyond simple, not fully layered”).', 'UNIX التقليدي = systems programs + نواة واحدة كبيرة (أكتر من بسيط ومش طبقي بالكامل).'),
        t('Microkernel: user-space services talking via **message passing** (reliable/secure/portable, but communication overhead).', 'الـ Microkernel: خدمات في user space بالـ **message passing** (موثوق وآمن وسهل النقل، لكنه بيزود عبء التواصل).'),
        t('Loadable kernel modules use an OO approach and load dynamically into the kernel as needed.', 'الـ loadable kernel modules بتتبع نهجًا كائنيًا وتتحمّل ديناميكيًا في الـ kernel وقت الحاجة.'),
        t('**All four are hybrids**: Linux/Solaris, Windows, Mac OS X; Android runtime = **Core Libraries + Dalvik VM**.', '**الأربعة hybrid**: Linux/Solaris و Windows و Mac OS X؛ والـ Android runtime يضم **Core Libraries + Dalvik VM**.'),
      ],
    },
  ],
  examFocus: [
    t('Layered approach: bottom Layer 0 = hardware; topmost/highest Layer N = user interface.', 'الأسلوب الطبقي: الطبقة السفلية Layer 0 هي الـ hardware، والطبقة العليا Layer N هي الـ user interface.'),
    t('Microkernels communicate via message passing; loadable kernel modules load dynamically at runtime.', 'الـ microkernels بتتواصل بالـ message passing؛ والـ loadable kernel modules بتتحمّل ديناميكيًا وقت التشغيل.'),
    t('Linux, Solaris, Windows, and Mac OS X are all hybrid operating systems.', 'أنظمة Linux و Solaris و Windows و Mac OS X كلها أنظمة هجينة (hybrid).'),
  ],
  keyTerms: [
    { term: 'Layered approach', definition: t('OS levels using only lower layers; 0 = hardware, N = UI.', 'طبقات تستخدم كل منها ما تحتها فقط؛ 0 للـ hardware و N للـ UI.') },
    { term: 'Microkernel', definition: t('Minimal kernel with user-space services communicating via message passing.', 'نواة مصغّرة مع خدمات في الـ user space تتواصل بالـ message passing.') },
    { term: 'Loadable kernel module', definition: t('Separate component loaded dynamically into the kernel over known interfaces.', 'وحدة مستقلة تتحمّل ديناميكيًا في الـ kernel عبر interfaces معروفة.') },
    { term: 'Hybrid system', definition: t('OS combining structures (Linux, Solaris, Windows, Mac OS X).', 'نظام يجمع أكثر من هيكل (Linux و Solaris و Windows و Mac OS X).') },
    { term: 'Darwin', definition: t('Mac OS X kernel, partly based on Mach plus BSD UNIX.', 'نواة Mac OS X المبنية جزئيًا على Mach مع BSD UNIX.') },
    { term: 'Dalvik VM & Core Libraries', definition: t('Android runtime components running translated Java bytecode on modified Linux.', 'مكوّنا الـ Android runtime لتشغيل الـ Java bytecode المترجم فوق Linux معدّل.') },
  ],
}
