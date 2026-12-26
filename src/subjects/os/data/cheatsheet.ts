import type { LText, Tone } from '../types'

export interface CheatSheetTable {
  headers: Array<string | LText>
  rows: LText[][]
}

export interface CheatSheetFormula {
  expr: string
  label: LText
  note?: LText
}

export interface CheatSheetGroup {
  id: string
  title: string
  titleAr?: string
  subtitle: string
  subtitleAr?: string
  points?: LText[]
  formulas?: CheatSheetFormula[]
  table?: CheatSheetTable
  traps?: LText[]
  span?: 'full' | 'half'
  tone?: Tone
  examBadge?: string
}

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const cheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'os-kernel',
    title: 'OS, Kernel & System Views',
    titleAr: 'نظام التشغيل والـ Kernel والرؤى',
    subtitle: 'Four-component model · User view vs System view',
    subtitleAr: 'نموذج الـ 4 مكونات · رؤية المستخدم مقابل رؤية النظام',
    span: 'half',
    tone: 'cyan',
    points: [
      t(
        '**Operating System (OS):** intermediary between users/applications and **computer hardware** (not middleware). System view: ==resource allocator== + ==control program==.',
        '**نظام التشغيل (OS):** وسيط بين المستخدم وتطبيقاته وبين الـ **hardware** (مش middleware). ومن رؤية النظام هو ==resource allocator== و==control program==.',
      ),
      t(
        '**User view:** single PC optimizes ease of use (ignores utilization); shared systems balance all users; **handhelds** are resource-poor and optimize **usability & battery life**; embedded systems have little/no UI.',
        '**رؤية المستخدم:** الكمبيوتر الفردي يركّز على الراحة؛ الأنظمة المشتركة توازن بين الجميع؛ والـ **handhelds** مواردها محدودة وبتركّز على **سهولة الاستخدام وعمر البطارية**.',
      ),
      t(
        '**Kernel:** ==the one program running at all times== on the computer. **System programs** ship with the OS (not the kernel); everything else is an **application program**.',
        '**الـ Kernel:** ==البرنامج الوحيد الشغّال طول الوقت== على الكمبيوتر. والـ **system programs** بتيجي مع النظام لكنها مش kernel؛ وباقي البرامج **application programs**.',
      ),
      t(
        '**4 computer components:** `Users → Application Programs → Operating System → Hardware`.',
        '**المكونات الأربعة:** `Users → Application Programs → Operating System → Hardware`.',
      ),
    ],
    traps: [
      t(
        '“Everything a vendor ships” is only an approximation — a bundled browser or game is still an **application program**, never the kernel.',
        'مقولة «كل اللي الشركة بتبعته» مجرد تقريب — المتصفح أو اللعبة المرفقة بتفضل **application program** مش kernel.',
      ),
    ],
  },
  {
    id: 'boot-interrupts',
    title: 'Startup, Organization & Interrupts',
    titleAr: 'الإقلاع وتنظيم النظام والمقاطعات',
    subtitle: 'Firmware bootstrap · Hardware interrupt vs Trap',
    subtitleAr: 'برنامج الـ bootstrap · مقاطعة العتاد مقابل الـ trap',
    span: 'half',
    tone: 'violet',
    table: {
      headers: [t('Event', 'الحدث'), t('Source', 'المصدر'), t('Cause & Examples', 'السبب والأمثلة')],
      rows: [
        [
          t('**Hardware interrupt**', '**مقاطعة عتاد (Hardware)**'),
          t('Device controller via bus', 'الـ device controller عبر الـ bus'),
          t('I/O completion, keystroke, timer tick (avoids polling)', 'انتهاء I/O، ضغطة كيبورد، نبضة timer (بديل للـ polling)'),
        ],
        [
          t('**Trap / Exception**', '**مقاطعة برمجية (Trap)**'),
          t('Software instruction', 'تعليمة برمجية (software)'),
          t('Error (divide by zero) OR purposeful ==system call==', 'خطأ برمجي (القسمة على صفر) أو ==system call== متعمّد'),
        ],
      ],
    },
    points: [
      t(
        '**Bootstrap program:** stored in **ROM / EPROM (firmware)**, never RAM. Initializes registers, controllers, and memory, then locates and loads the kernel (**system boot**).',
        '**برنامج الـ Bootstrap:** متخزن في **ROM / EPROM (firmware)** مش RAM. بيهيّئ الـ registers والـ controllers والذاكرة، ويحمّل الـ kernel (**system boot**).',
      ),
      t(
        '**Operation & multiple interrupts:** CPU and I/O run **concurrently**; CPU moves data **both ways** between RAM and local buffers; multiple interrupts are handled by **disabling interrupts** while servicing one or by **priorities**.',
        '**التشغيل وتعدد المقاطعات:** الـ CPU والـ I/O بيشتغلوا **بالتوازي**؛ والـ CPU ينقل البيانات في **الاتجاهين** بين الـ RAM والـ buffers؛ وتعدد الـ interrupts يُعالج بتعطيلها مؤقتًا أو بالأولويات.',
      ),
    ],
    traps: [
      t(
        'The OS is ==interrupt driven==; interrupt handling saves registers & PC first, looks up the ISR via the **interrupt vector** (or polling), executes, and restores.',
        'النظام ==interrupt driven==؛ ومعالجة الـ interrupt تحفظ الـ registers والـ PC أولًا ثم تقفز للـ ISR عبر **interrupt vector** ثم تسترجع الحالة.',
      ),
    ],
  },
  {
    id: 'storage-caching-dma',
    title: 'Storage Hierarchy, Caching & I/O / DMA',
    titleAr: 'هرم التخزين والـ Caching والـ I/O والـ DMA',
    subtitle: 'Speed–size–cost pyramid · Sync vs Async · Buffering vs Caching vs Spooling',
    subtitleAr: 'هرم السرعة والحجم والتكلفة · التزامن والـ DMA · مقارنة التخزين المؤقت',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Level (Fast → Slow)', 'المستوى (الأسرع → الأبطأ)'),
        t('Size', 'الحجم'),
        t('Access Time', 'زمن الوصول'),
        t('Volatile?', 'متطاير؟'),
        t('Managed By', 'الجهة المُديرة'),
      ],
      rows: [
        [t('**1 · Registers**', '**1 · المسجّلات**'), raw('< 1 KB'), raw('0.25–0.5 ns'), t('Yes', 'نعم'), t('Compiler', 'المترجم (Compiler)')],
        [t('**2 · Cache (SRAM)**', '**2 · الـ Cache**'), raw('< 16 MB'), raw('0.5–25 ns'), t('Yes', 'نعم'), t('**Hardware**', '**العتاد (Hardware)**')],
        [t('**3 · Main Memory (RAM)**', '**3 · الذاكرة الرئيسية**'), raw('< 64 GB'), raw('80–250 ns'), t('Yes', 'نعم'), t('OS', 'نظام التشغيل')],
        [t('**4 · Solid-State Disk (SSD)**', '**4 · قرص SSD**'), raw('< 1 TB'), raw('25k–50k ns'), t('No', 'لا'), t('OS', 'نظام التشغيل')],
        [t('**5 · Magnetic Disk (HDD)**', '**5 · القرص المغناطيسي**'), raw('< 10 TB'), raw('~5,000,000 ns'), t('No', 'لا'), t('OS', 'نظام التشغيل')],
      ],
    },
    points: [
      t(
        '**Main memory vs Secondary storage:** **main memory** is the ==only large== storage the CPU accesses directly (volatile) and acts as a **cache for secondary storage**; secondary storage is **nonvolatile**.',
        '**الذاكرة الرئيسية مقابل التخزين الثانوي:** الـ **main memory** هي الوسط التخزيني ==الكبير الوحيد== اللي الـ CPU بيوصله مباشرة وتعمل كـ **cache للـ secondary storage**؛ والتخزين الثانوي **غير متطاير**.',
      ),
      t(
        '**Caching & Coherency:** temporarily copies in-use info from slower to **faster** (not inexpensive) storage; unused items stay on disk alone. Multiprocessors enforce hardware **cache coherency**.',
        '**الـ Caching والتزامن:** ينسخ المعلومات المستخدمة مؤقتًا لمستوى **أسرع** (مش أرخص)؛ والـ multiprocessors تضمن **cache coherency** في الـ hardware.',
      ),
      t(
        '**Drivers & I/O:** one **device driver per controller** behind a common kernel interface. **Synchronous I/O** returns only upon completion; **asynchronous I/O** returns immediately and tracks devices via the **device-status table**.',
        '**الـ Drivers والـ I/O:** لكل controller الـ **driver** الخاص بيه ورا واجهة موحّدة. الـ **synchronous** يرجع بعد الانتهاء، والـ **asynchronous** يرجع فورًا مع **device-status table**.',
      ),
      t(
        '**DMA & I/O Subsystem:** ==DMA== moves blocks for **high-speed** devices directly to RAM with ==one interrupt per block==. **Buffering** = during transfer · **Caching** = faster reusable copy · **Spooling** = overlaps output of one job with input of others.',
        '**الـ DMA والـ I/O Subsystem:** الـ ==DMA== ينقل blocks للأجهزة **السريعة** مباشرة للـ RAM بـ ==interrupt واحد لكل block==. الـ **Buffering** أثناء النقل · الـ **Caching** نسخة أسرع · الـ **Spooling** تداخل مخرجات مهمة مع مدخلات غيرها.',
      ),
    ],
  },
  {
    id: 'multiprogramming-dual-mode',
    title: 'Multiprogramming, Time-Sharing & Dual Mode',
    titleAr: 'تعدد البرامج ومشاركة الوقت والوضع المزدوج',
    subtitle: 'CPU utilization · Interactivity · Hardware protection & timer',
    subtitleAr: 'استغلال المعالج · التفاعل السريع · حماية العتاد والـ timer',
    span: 'full',
    tone: 'amber',
    table: {
      headers: [t('Concept', 'المفهوم'), t('Core Definition', 'التعريف الأساسي'), t('Key Distinction', 'الفرق الجوهري')],
      rows: [
        [
          raw('**Multiprogramming**'),
          t('Keeps several jobs in memory simultaneously; switches CPU when one waits.', 'يبقي عدة jobs في الـ memory ويبدّل الـ CPU وقت الانتظار.'),
          t('Objective: ==maximize CPU utilization== (always keep a process running). Single CPU interleaves.', 'الهدف: ==أقصى استغلال للـ CPU==. على CPU واحد ده تبديل متداخل مش توازي.'),
        ],
        [
          raw('**Time-Sharing (Multitasking)**'),
          t('Logical extension of multiprogramming using rapid ==timer-interrupt== switching.', 'امتداد للـ multiprogramming بتبديل سريع عبر ==timer interrupt==.'),
          t('Interactive computing with short ==response time (< 1 second)==.', 'حوسبة تفاعلية بـ ==زمن استجابة قصير (أقل من ثانية)==.'),
        ],
        [
          raw('**Swapping vs Virtual Memory**'),
          t('**Swapping** moves whole processes in/out; **Virtual memory** runs processes ==not completely in memory==.', '**Swapping** ينقل عمليات كاملة؛ والـ **Virtual memory** يشغّل عمليات ==مش كاملة في الـ memory==.'),
          t('Virtual memory allows programs larger than physical RAM.', 'الـ virtual memory يسمح ببرامج أكبر من الـ RAM.'),
        ],
        [
          raw('**Dual-Mode Operation**'),
          t('Hardware **mode bit**: `1` = **user code**, `0` = **kernel (system/supervisor) code**.', 'الـ **mode bit** في العتاد: `1` لكود المستخدم و`0` لكود الـ **kernel**.'),
          t('Two basic modes; provides rudimentary protection by restricting privileged instructions to `0` only.', 'وضعان أساسيان؛ حماية أساسية تقصر الأوامر الحساسة على الوضع `0` فقط.'),
        ],
        [
          raw('**Timer (Fixed / Variable)**'),
          t('Hardware counter decremented by clock; interrupts when it reaches `0`.', 'عدّاد هاردوير ينقص مع الساعة ويعمل interrupt عند `0`.'),
          t('Setting the timer is **privileged**; prevents infinite user loops from hogging the CPU.', 'ضبط الـ timer أمر **privileged** ويمنع الـ infinite loops من احتكار الـ CPU.'),
        ],
      ],
    },
    points: [
      t(
        '**Privileged instructions (kernel mode `0` only):** direct I/O control · setting/disabling the timer · enabling/disabling interrupts · changing the `mode bit` · halting the CPU · clearing memory.',
        '**أمثلة الـ Privileged instructions (في kernel mode `0` فقط):** التحكم المباشر في الـ I/O · ضبط أو تعطيل الـ timer · تفعيل/تعطيل الـ interrupts · تغيير الـ `mode bit` · إيقاف الـ CPU · مسح الـ memory.',
      ),
    ],
    traps: [
      t(
        'The **mode bit** indicates user (`1`) vs kernel (`0`) execution — NOT whether a process was interrupted. User code can enter kernel mode only via a **system call, trap, or interrupt**.',
        'الـ **mode bit** يحدد وضع التنفيذ (`1` مستخدم أم `0` نواة) — مش هل العملية اتقطعت! وكود المستخدم يدخل الـ kernel عبر **system call أو trap أو interrupt** فقط.',
      ),
    ],
  },
  {
    id: 'architecture-resources',
    title: 'Architecture & Resource Management',
    titleAr: 'معمارية النظام وإدارة الموارد',
    subtitle: 'AMP / SMP · Multi-core · Clusters · Process, Memory & Storage',
    subtitleAr: 'المعالجات المتعددة والـ clusters · إدارة العمليات والذاكرة والملفات',
    span: 'half',
    tone: 'lime',
    table: {
      headers: [t('Design', 'المعمارية'), t('Shared Resources', 'الموارد المشتركة'), t('Key Trait', 'السمة المميّزة')],
      rows: [
        [
          raw('**SMP (Most common)**'),
          t('Bus, clock, memory & peripherals', 'الـ bus والساعة والذاكرة والملحقات'),
          t('Equal peer CPUs; private registers & cache per CPU', 'كل المعالجات متساويين (peers) ولكل معالج registers وcache'),
        ],
        [
          raw('**Multi-core**'),
          t('Single chip & main memory', 'شريحة واحدة وذاكرة رئيسية'),
          t('**More efficient**: on-chip communication is faster than between chips', '**أكثر كفاءة**: التواصل داخل الشريحة أسرع من بين الشرائح'),
        ],
        [
          raw('**Cluster**'),
          t('Shared storage via SAN', 'تخزين مشترك عبر SAN'),
          t('Separate computers; Asymmetric = hot-standby, Symmetric = all active (DLM)', 'أجهزة منفصلة؛ Asymmetric احتياطي، وSymmetric الكل شغّال (DLM)'),
        ],
      ],
    },
    points: [
      t(
        '**3 Multiprocessor advantages:** **increased throughput** · **economy of scale** · **increased reliability** (**graceful degradation** = slower after failure; **fault tolerance** = zero interruption). **UMA** (uniform latency) vs **NUMA** (local RAM faster).',
        '**3 مميزات للـ Multiprocessors:** زيادة الـ **throughput** · توفير التكلفة (**economy of scale**) · زيادة الاعتمادية (**graceful degradation** أو **fault tolerance**). و**UMA** (زمن متساوي) مقابل **NUMA** (الـ local أسرع).',
      ),
      t(
        '**Process, Memory & Storage:** **Program** = passive; **Process** = active (**1 PC per thread**, never a shared PC); OS creates/deletes **user & system** processes. **File** = logical unit abstracting mass-storage media & devices. **Tertiary:** **WORM** vs **RW**.',
        '**العمليات والذاكرة والتخزين:** البرنامج passive والـ process نشطة (**PC مستقل لكل thread**)؛ والـ OS ينشئ ويحذف الـ user والـ system processes. والـ **file** تجريد لوسائط الـ mass storage وأجهزتها. والـ **tertiary**: إما **WORM** أو **RW**.',
      ),
    ],
  },
  {
    id: 'protection-environments',
    title: 'Protection, Virtualization & Cloud',
    titleAr: 'الحماية والـ Virtualization والسحابة',
    subtitle: 'Access control vs Security · Computing environments',
    subtitleAr: 'التحكم في الوصول مقابل الأمن · بيئات الحوسبة الحديثة',
    span: 'half',
    tone: 'rose',
    table: {
      headers: [t('Concept', 'المفهوم'), t('Core Rule', 'القاعدة الأساسية')],
      rows: [
        [
          raw('**Protection vs Security**'),
          t('**Protection** = mechanism controlling access of processes/users to resources (UID/GID). **Security** = defense against attacks (DoS, viruses, worms).', '**Protection** آلية للتحكم في وصول العمليات والمستخدمين للموارد. **Security** الدفاع ضد الهجمات.'),
        ],
        [
          raw('**Client–Server vs P2P**'),
          t('**Client–Server:** compute/file servers serve clients. **P2P:** every node acts as client, server, or both (central lookup or broadcast discovery).', '**Client–Server:** سيرفرات حسابات أو ملفات. **P2P:** كل node تشتغل عميل أو سيرفر أو الاتنين.'),
        ],
        [
          raw('**Virtualization vs Emulation**'),
          t('**Virtualization** runs an OS inside another OS, abstracting **one** machine into **several** environments (difficult to implement due to exact machine duplication). **Emulation** translates a different CPU (slowest).', '**Virtualization** تشغّل OS جوه OS بتجريد **جهاز واحد** لـ **عدة بيئات** (صعبة التطبيق لدقة المحاكاة). والـ **Emulation** لـ CPU مختلف وهو الأبطأ.'),
        ],
        [
          raw('**Cloud Computing**'),
          t('Deploy: **Public / Private / Hybrid**. Service: **SaaS** (apps) · **PaaS** (stack) · **IaaS** (servers/storage). Firewalls protect; **load balancers** spread traffic.', 'النشر: عام/خاص/هجين. الخدمات: **SaaS** (تطبيقات) · **PaaS** (منصة) · **IaaS** (سيرفرات وتخزين). والـ **load balancers** توزّع الضغط.'),
        ],
        [
          raw('**Real-Time & Open Source**'),
          t('**RTOS:** fixed time constraints define correctness. **Open source:** source code (vs closed binary), **FSF**, copyleft **GPL** (GNU/Linux, BSD).', '**RTOS:** الالتزام بالوقت شرط الصحة. **Open source:** كود مصدري (مقابل binary مغلق)، **FSF** و**GPL** (GNU/Linux وBSD).'),
        ],
      ],
    },
  },
]

export const highYieldTraps: LText[] = [
  t(
    'Multiprogramming objective = ==maximize CPU utilization==; **time-sharing** adds rapid timer-driven switching for **short response time (< 1 s)**.',
    'هدف الـ multiprogramming هو ==تعظيم استغلال الـ CPU==؛ والـ **time-sharing** يضيف تبديلًا سريعًا بالـ timer لـ **زمن استجابة قصير (< 1 s)**.',
  ),
  t(
    '**Bootstrap program** lives in **ROM/EPROM (firmware)**, never RAM; **secondary storage** is **nonvolatile**, never volatile.',
    'الـ **bootstrap program** متخزن في **ROM/EPROM (firmware)** مش RAM؛ والـ **secondary storage** دايمًا **غير متطايرة (nonvolatile)**.',
  ),
  t(
    '**Mode bit** indicates user (`1`) vs kernel (`0`) execution — NOT interruption. **Privileged instructions** run in **kernel mode only**.',
    'الـ **mode bit** يحدد وضع التنفيذ (`1` مستخدم أم `0` نواة) مش المقاطعة؛ والـ **privileged instructions** تتنفّذ في **kernel mode فقط**.',
  ),
  t(
    '**Multiprocessors** share bus, clock, memory & peripherals (**SMP** is most common); **multi-core** is more efficient because **on-chip communication is faster**.',
    'الـ **multiprocessors** تشارك الـ bus والساعة والذاكرة والملحقات (**SMP** الأكثر شيوعًا)؛ والـ **multi-core** أكفأ لأن **التواصل داخل الشريحة أسرع**.',
  ),
  t(
    '**DMA** serves **high-speed** devices with ==one interrupt per block==; each controller needs its **own device driver** behind a common interface.',
    'الـ **DMA** للأجهزة **السريعة** بـ ==interrupt واحد لكل block==؛ وكل controller ليه **device driver** خاص بيه ورا واجهة موحّدة.',
  ),
  t(
    '**Main memory** is the ==only large== storage accessed directly by the CPU; **caching** copies into **faster** (not inexpensive) storage.',
    'الـ **main memory** هي ==الوسط التخزيني الكبير الوحيد== اللي الـ CPU بيوصله مباشرة؛ والـ **caching** ينسخ لمستوى **أسرع** (مش أرخص).',
  ),
  t(
    '**Multi-threaded processes** keep **one program counter per thread** (never one shared PC); **protection** controls resource access while **security** defends against attacks.',
    'الـ **multi-threaded process** لها **PC مستقل لكل thread** (مش مشترك)؛ والـ **protection** للتحكم في الوصول بينما الـ **security** للدفاع ضد الهجمات.',
  ),
  t(
    '**Virtualization** abstracts **one** computer into **several** execution environments (same CPU); **emulation** translates a **different CPU** and is the slowest.',
    'الـ **virtualization** تجرّد **جهاز واحد** لـ **عدة بيئات** (نفس الـ CPU)؛ والـ **emulation** لـ **CPU مختلف** وهي الأبطأ.',
  ),
]
