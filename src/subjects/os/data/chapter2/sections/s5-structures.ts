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
  tldr: t(
    'Five OS structures: **Simple** (MS-DOS), **Layered** (==Layer 0 = hardware==, ==Layer N = user interface==; layers interact downward), **Microkernel** (user-space services via ==message passing==), **Loadable Kernel Modules** (dynamically loaded, no message passing), and **Hybrid** — ==Linux, Solaris, Windows, and Mac OS X are ALL hybrids==.',
    'خمس طرق لتنظيم الـ OS: **Simple** (MS-DOS)، و**Layered** (==Layer 0 = hardware== و==Layer N = user interface==؛ الطبقات تتفاعل مع ما تحتها)، و**Microkernel** (الخدمات في user space عبر ==message passing==)، و**Loadable Kernel Modules** (تتحمّل ديناميكيًا بدون message passing)، و**Hybrid** — و==Linux وSolaris وWindows وMac OS X كلهم hybrid==.',
  ),
  summary: t(
    'How large operating systems partition complexity into components: simple, traditional UNIX, layered, microkernel, loadable kernel modules, and modern hybrid/mobile architectures.',
    'كيف تُنظَّم أنظمة التشغيل الضخمة داخليًا: البسيط، وUNIX التقليدي، والطبقي، والـ microkernel، والوحدات القابلة للتحميل، والأنظمة الهجينة والموبايل.',
  ),
  estimatedMinutes: 17,
  quizId: 'quiz-c2-structures',
  blocks: [
    part(
      t('Five ways to structure an OS', 'خمس طرق لتنظيم نظام التشغيل'),
      t(
        'To handle complexity, modern operating systems partition their tasks into components using five classic structures.',
        'للتعامل مع تعقيد الأنظمة الحديثة، تُقسَّم مهام نظام التشغيل وفق خمس معماريات رئيسية.',
      ),
    ),
    {
      kind: 'visual',
      id: 'os-structure-explorer',
      title: t('Interactive structure explorer (7 diagrams)', 'مستكشف التنظيم المعماري (7 مخططات تفاعلية)'),
      caption: t(
        'Switch tabs to inspect MS-DOS, UNIX, Layered, Microkernel, Solaris Modules, Mac OS X, and iOS/Android.',
        'بدّل بين التبويبات لاستكشاف MS-DOS، و UNIX، و Layered، و Microkernel، و Solaris، و Mac OS X، و iOS/Android.',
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
            'Started small and grew beyond its original scope — built for **most functionality in the least space**; not divided into modules. Levels (`application` → `resident system` → `MS-DOS drivers` → `ROM BIOS drivers`) are **not well separated**, so both apps and resident system programs can call ROM BIOS drivers directly.',
            'بُني لتوفير **أكبر وظائف في أقل مساحة** ولم يُقسَّم لـ modules؛ مستوياته (`application` → `resident system` → `MS-DOS drivers` → `ROM BIOS drivers`) **غير مفصولة جيدًا**، فيمكن للتطبيقات وللـ resident system programs استدعاء ROM BIOS drivers مباشرة.',
          ),
          tone: 'rose',
        },
        {
          icon: 'terminal',
          tag: 'Beyond simple',
          title: 'Traditional UNIX',
          body: t(
            'Limited by hardware; **two separable parts**: **systems programs** (`shells, compilers, libraries`) and **the kernel** (everything below the syscall interface and above hardware: terminal/character I/O, file system/block I/O, CPU scheduling, paging & virtual memory in one level) — **beyond simple, not fully layered**.',
            'محدود بالعتاد ومقسّم **لجزأين**: **systems programs** (الـ shells والـ compilers والمكتبات) و**الـ kernel** (كل شيء تحت الـ syscall interface وفوق العتاد في مستوى واحد) — **أفضل من البسيط لكنه ليس طبقيًا بالكامل**.',
          ),
          tone: 'teal',
        },
      ],
    },

    part(
      t('Layered approach & microkernel', 'الأسلوب الطبقي (Layered) والـ Microkernel'),
      t(
        'Strict vertical layers versus a minimal kernel pushing nonessential services to user space.',
        'طبقات رأسية صارمة مقابل نواة مصغّرة تنقل الخدمات غير الأساسية إلى الـ user space.',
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
        'Each layer is built on top of lower layers and **interacts downward** by calling functions and services of **only lower-level layers**.',
        'كل طبقة مبنية فوق الطبقات الأدنى و**تتفاعل معها للأسفل** باستخدام دوال وخدمات **الطبقات الأقل فقط**.',
      ),
      trap: t(
        'Two key layered-approach facts: ==Bottom Layer (0) = hardware== and ==Topmost / Highest Layer (N) = user interface==; layers **DO interact** (each layer calls lower layers — claims that layers do not interact are false).',
        'حقيقتان أساسيتان في الأسلوب الطبقي: ==Layer 0 (السفلية) = hardware== و==Layer N (العليا) = user interface==؛ والطبقات **تتفاعل مع بعضها** للأسفل (القول بأنها لا تتفاعل خطأ).',
      ),
    },
    {
      kind: 'compare',
      left: {
        title: 'Layered benefits',
        points: [
          t('**Simplicity of construction and debugging** — each layer is verified using only lower layers.', '**سهولة البناء والتصحيح** — كل طبقة تُختبَر اعتمادًا على الطبقات الأقل منها فقط.'),
        ],
      },
      right: {
        title: 'Layered trade-offs',
        points: [
          t('**Difficult to cleanly define** layer boundaries (avoiding circular dependencies).', '**صعوبة تعريف حدود الطبقات** بدقة دون تبعيات دائرية.'),
          t('**Performance overhead** as a request passes across multiple layers.', '**عبء أداء (overhead)** عند مرور الطلب عبر عدة طبقات.'),
        ],
      },
    },
    {
      kind: 'layers',
      title: t('Microkernel structure', 'تنظيم الـ Microkernel'),
      layers: [
        { label: 'User mode', tone: 'amber', icon: 'user', chips: ['Application Program', 'File System', 'Device Driver'], detail: t('Moves nonessential components out of the kernel into user space.', 'نقل المكونات غير الأساسية من الـ kernel إلى user space.') },
        { label: 'Message passing ⇅', tone: 'violet', icon: 'send', detail: t('User modules talk via ==message passing==.', 'تواصل الـ user modules عبر ==message passing==.') },
        { label: 'Kernel mode — microkernel', tone: 'cyan', icon: 'chip', chips: ['Interprocess Communication', 'memory management', 'CPU scheduling'] },
        { label: 'Hardware', tone: 'rose', icon: 'cpu' },
      ],
      caption: t(
        '**Mach** is a classic microkernel; **Mac OS X kernel (Darwin)** is partly based on Mach.',
        '**Mach** مثال كلاسيكي على الـ microkernel، ونواة **Mac OS X (Darwin)** مبنية جزئيًا عليه.',
      ),
      trap: t(
        'Microkernel user modules communicate via ==message passing== — NOT shared memory.',
        'الـ modules في الـ microkernel تتواصل عبر ==message passing== — وليس عبر shared memory.',
      ),
    },
    {
      kind: 'compare',
      left: {
        title: 'Microkernel benefits',
        points: [
          t('**Easier to extend** a microkernel.', '**أسهل في التوسيع**.'),
          t('**Easier to port** the OS to new architectures.', '**أسهل في النقل (port)** لمعماريات جديدة.'),
          t('**More reliable** (less code runs in kernel mode).', '**أكثر موثوقية (reliable)** لقلة الكود في kernel mode.'),
          t('**More secure**.', '**أكثر أمانًا (secure)**.'),
        ],
      },
      right: {
        title: 'Microkernel detriment',
        points: [
          t('**Performance overhead** of user-space to kernel-space communication.', '**عبء أداء (performance overhead)** بسبب التواصل المتكرر بين user space وkernel space.'),
        ],
      },
    },

    part(
      t('Loadable kernel modules', 'الوحدات القابلة للتحميل (Loadable kernel modules)'),
      t(
        'Most modern OSs (**Linux, Solaris**) use **loadable kernel modules** — combining the best of layers and microkernels.',
        'معظم الأنظمة الحديثة (**Linux وSolaris**) تعتمد على **loadable kernel modules** — لتجمع مزايا الطبقات والـ microkernel.',
      ),
    ),
    {
      kind: 'cards',
      columns: 4,
      items: [
        { icon: 'boxes', title: 'Object-oriented', body: t('Uses an **OO approach**.', 'يتبع **نهجًا كائنيًا (OO)**.'), tone: 'cyan' },
        { icon: 'puzzle', title: 'More flexible than layers', body: t('Each component is separate and **any module can call any other module**.', 'كل مكون منفصل و**أي module يمكنه استدعاء أي module آخر**.'), tone: 'violet' },
        { icon: 'zap', title: 'Faster than microkernels', body: t('Talks over **known interfaces** with **no message-passing overhead**.', 'تواصل مباشر عبر **interfaces معروفة** **بدون عبء message passing**.'), tone: 'teal' },
        { icon: 'plus', title: 'Loadable as needed', body: t('==Dynamically loadable within the running kernel==.', '==قابلة للتحميل ديناميكيًا داخل الـ kernel أثناء التشغيل==.'), tone: 'amber' },
      ],
      trap: t(
        'Loadable kernel modules **CAN be loaded dynamically into a running kernel** — any claim that kernel modules cannot be loaded into a running OS is false.',
        'الـ loadable kernel modules **تُحمَّل ديناميكيًا داخل الـ kernel أثناء التشغيل** — فأي جملة تنفي إمكانية تحميلها أثناء التشغيل غير صحيحة.',
      ),
    },
    {
      kind: 'details',
      title: t('Solaris modular approach: 7 modules around the core kernel', 'مرجع Solaris: الـ 7 modules حول الـ core kernel'),
      badge: 'Reference',
      blocks: [
        {
          kind: 'layers',
          caption: t(
            'All seven independent modules attach directly to the central **core Solaris kernel** over defined interfaces.',
            'الوحدات السبع المستقلة تتصل مباشرة بالـ **core Solaris kernel** عبر واجهات محددة.',
          ),
          layers: [
            {
              label: '7 Loadable Solaris Modules',
              tone: 'cyan',
              icon: 'puzzle',
              detail: t('Each plugs into the core dynamically as needed.', 'كل وحدة تُركَّب على النواة ديناميكيًا عند الحاجة.'),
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
              detail: t('Central hub connecting every surrounding module.', 'النواة المركزية التي تربط جميع الوحدات المحيطة.'),
            },
          ],
        },
      ],
    },

    part(
      t('Hybrid & mobile systems', 'الأنظمة الهجينة (Hybrid) والموبايل'),
      t(
        '**Most modern operating systems are not one pure model** — hybrids combine multiple structures to address performance, security, and usability.',
        '**معظم أنظمة التشغيل الحديثة لا تلتزم بنموذج واحد نقي** — فالأنظمة الهجينة (hybrid) تجمع أكثر من هيكل لتحقيق الأداء والأمان وسهولة الاستخدام.',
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
            'نواة في مساحة عنوان واحدة (**monolithic**) مع **loadable modules** لتحميل الوظائف ديناميكيًا.',
          ),
          tone: 'teal',
        },
        {
          icon: 'monitor',
          tag: 'Monolithic + microkernel',
          title: 'Windows',
          body: t(
            '**Mostly monolithic** + **microkernel** for different subsystem personalities.',
            '**غالبًا monolithic** مع **microkernel** لدعم subsystem personalities مختلفة.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'laptop',
          tag: 'Hybrid + layered',
          title: 'Apple Mac OS X',
          body: t(
            '**Aqua** GUI → app environments (**Java, Cocoa, Quicktime, BSD**) → kernel (**Mach** + **BSD** + **I/O kit** + loadable **kernel extensions**).',
            'واجهة **Aqua**، تحتها بيئات التطبيقات (**Java وCocoa وQuicktime وBSD**)، وتحتها النواة (**Mach** و**BSD** و**I/O kit** و**kernel extensions**).',
          ),
          tone: 'violet',
        },
      ],
      trap: t(
        '==Linux, Solaris, Windows, and Mac OS X are ALL hybrid operating systems== — modern production OSs combine structures rather than sticking to one pure design.',
        'أنظمة ==Linux وSolaris وWindows وMac OS X كلها أنظمة هجينة (hybrid)== — فمعظم الأنظمة الحديثة تدمج أكثر من نموذج.',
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
          left: t('Based on **Mac OS X** (**Core OS**); cannot run OS X apps natively (**ARM vs Intel**)', 'مبني على **Mac OS X** (**Core OS**) ولا يشغّل تطبيقات OS X مباشرة (**ARM مقابل Intel**)'),
          right: t('Modified **Linux kernel** (process, memory, device-driver + **power management**)', '**Linux kernel معدّل** (إدارة العمليات والذاكرة والـ drivers مع **إدارة الطاقة**)'),
        },
        {
          aspect: t('Stack (top → bottom)', 'الطبقات (من أعلى لأسفل)'),
          left: t('`Cocoa Touch → Media Services → Core Services → Core OS`', 'الترتيب: `Cocoa Touch → Media Services → Core Services → Core OS`'),
          right: t('`Application Framework → Libraries + Android Runtime (Core Libraries + Dalvik VM) → Linux kernel`', 'الترتيب: `Application Framework → Libraries + Android Runtime (Core Libraries + Dalvik VM) → Linux kernel`'),
        },
        {
          aspect: t('Apps & services', 'التطبيقات والمكتبات'),
          left: t('**Objective-C** + Cocoa Touch; **Media Services** (graphics, audio, video); **Core Services** (cloud, databases)', '**Objective-C** مع Cocoa Touch؛ **Media Services** (رسوميات/صوت/فيديو)؛ **Core Services** (سحابة/قواعد بيانات)'),
          right: t('**Java + Android API** → compiled to **Java bytecode** → translated to executable for **Dalvik VM** (+ **Core Libraries**); Libraries: **webkit**, **SQLite**, multimedia, **openGL**, **surface manager**, smaller **libc**', '**Java + Android API** ← تُترجم إلى **Java bytecode** ← تُحوَّل لملف تنفيذي لـ **Dalvik VM** (مع **Core Libraries**)؛ والمكتبات: **webkit** و**SQLite** والوسائط و**openGL** و**surface manager** و**libc** أصغر'),
        },
      ],
      verdict: t(
        'Android uses a stack similar to iOS: app framework on top, services/runtime in the middle, kernel at the bottom.',
        'هيكل Android شبيه بـ iOS: طبقة app framework في الأعلى، والخدمات والـ runtime في الوسط، والـ kernel في الأسفل.',
      ),
    },
    {
      kind: 'table',
      caption: t('Five structures at a glance', 'ملخص سريع للهياكل الخمسة'),
      headers: [
        t('Structure', 'الهيكل'),
        t('Core idea', 'الفكرة'),
        t('Example', 'أمثلة'),
        t('Trade-off', 'الميزة / العيب'),
      ],
      rows: [
        [t('Simple', 'بسيط'), t('Most features in least space; weak separation', 'أكبر وظائف في أقل مساحة؛ فصل ضعيف'), t('MS-DOS, UNIX'), t('Small & fast / fragile', 'صغير وسريع / هش')],
        [t('Layered', 'طبقي'), t('Each layer uses only lower layers (0 = HW, N = UI)', 'كل طبقة تعتمد على ما تحتها فقط (0 = HW، N = UI)'), t('Layer 0 … N'), t('Easy debugging / hard boundaries & overhead', 'سهل التصحيح / صعوبة التقسيم وoverhead')],
        [t('Microkernel', 'نواة مصغّرة'), t('Minimal kernel + user-space services via messages', 'نواة مصغّرة + خدمات user space بالرسائل'), t('Mach, Darwin'), t('Extensible, secure / comm overhead', 'مرن وآمن / عبء تواصل')],
        [t('Modules', 'وحدات'), t('Core + dynamically loadable modules', 'نواة + وحدات تتحمّل وقت الحاجة'), t('Linux, Solaris'), t('More flexible than layers, faster than microkernel', 'أمرن من الطبقات وأسرع من الـ microkernel')],
        [t('Hybrid', 'هجين'), t('Combines multiple models', 'يجمع أكثر من نموذج'), t('Linux, Windows, Mac OS X'), t('Balances speed, security, usability', 'يوازن الأداء والأمان والسهولة')],
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Five structures: Simple (MS-DOS), Layered (0 = HW … N = UI), Microkernel (Mach), Modules (Linux/Solaris), Hybrid.', 'الهياكل الخمسة: Simple (MS-DOS)، Layered (0 = HW حتى N = UI)، Microkernel (Mach)، Modules (Linux/Solaris)، وHybrid.'),
        t('Traditional UNIX = systems programs + one big kernel (“beyond simple, not fully layered”).', 'UNIX التقليدي = systems programs + نواة واحدة كبيرة (أكتر من بسيط ومش طبقي بالكامل).'),
        t('Microkernel: user-space services talking via **message passing** (reliable/secure/portable, but communication overhead).', 'الـ Microkernel: خدمات user space تتواصل بالـ **message passing** (موثوق وآمن وسهل النقل، لكن بعبء تواصل).'),
        t('Loadable kernel modules use an OO approach, load dynamically as needed, allow any module to call another, and avoid message-passing overhead.', 'الـ loadable kernel modules تعتمد نهجًا كائنيًا وتتحمّل ديناميكيًا وقت الحاجة دون عبء الـ message passing.'),
        t('**All four are hybrids**: Linux/Solaris, Windows, Mac OS X; Android runtime = **Core Libraries + Dalvik VM**.', '**الأربعة hybrid**: Linux/Solaris وWindows وMac OS X؛ وAndroid runtime يضم **Core Libraries + Dalvik VM**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Layered approach', definition: t('OS levels interacting downward using only lower layers; 0 = hardware, N = UI.', 'طبقات تتفاعل للأسفل باستخدام ما تحتها فقط؛ 0 للـ hardware وN للـ UI.') },
    { term: 'Microkernel', definition: t('Minimal kernel with user-space services communicating via message passing.', 'نواة مصغّرة مع خدمات في الـ user space تتواصل بالـ message passing.') },
    { term: 'Loadable kernel module', definition: t('Separate component loaded dynamically into the kernel over known interfaces.', 'وحدة مستقلة تُحمَّل ديناميكيًا في الـ kernel عبر interfaces معروفة.') },
    { term: 'Hybrid system', definition: t('OS combining structures (Linux, Solaris, Windows, Mac OS X).', 'نظام يجمع أكثر من هيكل (Linux وSolaris وWindows وMac OS X).') },
    { term: 'Darwin', definition: t('Mac OS X kernel, partly based on Mach plus BSD UNIX.', 'نواة Mac OS X المبنية جزئيًا على Mach مع BSD UNIX.') },
    { term: 'Dalvik VM & Core Libraries', definition: t('Android runtime components running translated Java bytecode on modified Linux.', 'مكوّنا Android runtime لتشغيل الـ Java bytecode المترجم فوق Linux معدّل.') },
  ],
}
