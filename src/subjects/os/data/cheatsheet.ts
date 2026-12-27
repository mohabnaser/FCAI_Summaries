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
    titleAr: 'نظام التشغيل والـ kernel والـ views',
    subtitle: 'Four-component model · User view vs System view',
    subtitleAr: 'الـ 4 طبقات · User View و System View',
    span: 'half',
    tone: 'cyan',
    points: [
      t(
        '**Operating System (OS):** intermediary between users/applications and **computer hardware** (not middleware). System view: ==resource allocator== + ==control program==.',
        '**نظام التشغيل (OS):** وسيط بين المستخدم وتطبيقاته وبين الـ **hardware** (مش الـ middleware). ومن الـ system view هو ==resource allocator== و ==control program==.',
      ),
      t(
        '**User view:** single PC optimizes ease of use (ignores utilization); shared systems balance all users; **handhelds** are resource-poor and optimize **usability & battery life**; embedded systems have little/no UI.',
        '**الـ User View:** الـ PC بيركّز على الراحة، والأنظمة المشتركة بتوازن بين الكل، والـ **handhelds** مواردها محدودة وبتركّز على **سهولة الاستخدام والبطارية**.',
      ),
      t(
        '**Kernel:** ==the one program running at all times== on the computer. **System programs** ship with the OS (not the kernel); everything else is an **application program**.',
        '**الـ Kernel:** ==البرنامج الوحيد اللي شغّال طول الوقت==. الـ **system programs** بتيجي مع النظام بس مش kernel، والباقي **application programs**.',
      ),
      t(
        '**4 computer components:** `Users → Application Programs → Operating System → Hardware`.',
        '**المكونات الأربعة:** `Users → Application Programs → Operating System → Hardware`.',
      ),
    ],
    traps: [
      t(
        '“Everything a vendor ships” is only an approximation — a bundled browser or game is still an **application program**, never the kernel.',
        '«كل اللي الشركة بتبعته» مجرد تقريب. المتصفح أو اللعبة اللي جاية مع النظام بتفضل **application program** مش kernel.',
      ),
    ],
  },
  {
    id: 'boot-interrupts',
    title: 'Startup, Organization & Interrupts',
    titleAr: 'الـ boot وتنظيم الجهاز والـ interrupts',
    subtitle: 'Firmware bootstrap · Hardware interrupt vs Trap',
    subtitleAr: 'الـ bootstrap · الـ hardware interrupt والـ trap',
    span: 'half',
    tone: 'violet',
    table: {
      headers: [t('Event', 'الحدث'), t('Source', 'المصدر'), t('Cause & Examples', 'السبب والأمثلة')],
      rows: [
        [
          t('**Hardware interrupt**', '**Hardware interrupt**'),
          t('Device controller via bus', 'الـ device controller عبر الـ bus'),
          t('I/O completion, keystroke, timer tick (avoids polling)', 'I/O خلص، أو ضغطة كيبورد، أو timer (بدل الـ polling)'),
        ],
        [
          t('**Trap / Exception**', '**Trap / Exception**'),
          t('Software instruction', 'instruction في البرنامج (software)'),
          t('Error (divide by zero) OR purposeful ==system call==', 'خطأ (القسمة على صفر) أو ==system call== عن قصد'),
        ],
      ],
    },
    points: [
      t(
        '**Bootstrap program:** stored in **ROM / EPROM (firmware)**, never RAM. Initializes registers, controllers, and memory, then locates and loads the kernel (**system boot**).',
        '**الـ Bootstrap:** متخزن في **ROM / EPROM (firmware)** مش RAM. بيجهّز الـ registers والـ controllers والـ memory، ويحمّل الـ kernel (**system boot**).',
      ),
      t(
        '**Operation & multiple interrupts:** CPU and I/O run **concurrently**; CPU moves data **both ways** between RAM and local buffers; multiple interrupts are handled by **disabling interrupts** while servicing one or by **priorities**.',
        '**التشغيل وكذا interrupt:** الـ CPU والـ I/O شغّالين **في نفس الوقت**، والـ CPU بينقل data في **الاتجاهين** بين الـ RAM والـ buffers. ولو جه كذا interrupt: يا نعطّل الباقي مؤقتًا يا نستخدم priorities.',
      ),
    ],
    traps: [
      t(
        'The OS is ==interrupt driven==; interrupt handling saves registers & PC first, looks up the ISR via the **interrupt vector** (or polling), executes, and restores.',
        'الـ OS ==interrupt driven==. مع كل interrupt: نحفظ الـ registers والـ PC الأول، ونروح للـ ISR عن طريق الـ **interrupt vector**، وبعدين نرجّع كل حاجة.',
      ),
    ],
  },
  {
    id: 'storage-caching-dma',
    title: 'Storage Hierarchy, Caching & I/O / DMA',
    titleAr: 'الـ storage hierarchy والـ caching والـ I/O والـ DMA',
    subtitle: 'Speed–size–cost pyramid · Sync vs Async · Buffering vs Caching vs Spooling',
    subtitleAr: 'السرعة والحجم والتكلفة · synchronous I/O و DMA · buffering و caching و spooling',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Level (Fast → Slow)', 'المستوى (الأسرع → الأبطأ)'),
        t('Size', 'الحجم'),
        t('Access Time', 'وقت الوصول'),
        t('Volatile?', 'Volatile؟'),
        t('Managed By', 'مين بيديره'),
      ],
      rows: [
        [t('**1 · Registers**', '**1 · Registers**'), raw('< 1 KB'), raw('0.25–0.5 ns'), t('Yes', 'نعم'), t('Compiler', 'الـ compiler')],
        [t('**2 · Cache (SRAM)**', '**2 · الـ Cache**'), raw('< 16 MB'), raw('0.5–25 ns'), t('Yes', 'نعم'), t('**Hardware**', 'الـ **hardware**')],
        [t('**3 · Main Memory (RAM)**', '**3 · Main memory**'), raw('< 64 GB'), raw('80–250 ns'), t('Yes', 'نعم'), t('OS', 'الـ OS')],
        [t('**4 · Solid-State Disk (SSD)**', '**4 · SSD**'), raw('< 1 TB'), raw('25k–50k ns'), t('No', 'لا'), t('OS', 'الـ OS')],
        [t('**5 · Magnetic Disk (HDD)**', '**5 · Magnetic disk**'), raw('< 10 TB'), raw('~5,000,000 ns'), t('No', 'لا'), t('OS', 'الـ OS')],
      ],
    },
    points: [
      t(
        '**Main memory vs Secondary storage:** **main memory** is the ==only large== storage the CPU accesses directly (volatile) and acts as a **cache for secondary storage**; secondary storage is **nonvolatile**.',
        '**Main memory و secondary storage:** الـ **main memory** هي التخزين ==الكبير الوحيد== اللي الـ CPU بيوصله مباشرة، وبتشتغل كـ **cache للـ secondary storage**. والـ secondary storage **nonvolatile**.',
      ),
      t(
        '**Caching & Coherency:** temporarily copies in-use info from slower to **faster** (not inexpensive) storage; unused items stay on disk alone. Multiprocessors enforce hardware **cache coherency**.',
        '**الـ Caching والـ coherency:** بننسخ اللي بنستخدمه مؤقتًا لمكان **أسرع** (مش أرخص)، والباقي بيفضل على الـ disk بس. والـ multiprocessors لازم فيها hardware **cache coherency**.',
      ),
      t(
        '**Drivers & I/O:** one **device driver per controller** behind a common kernel interface. **Synchronous I/O** returns only upon completion; **asynchronous I/O** returns immediately and tracks devices via the **device-status table**.',
        '**الـ Drivers والـ I/O:** كل controller ليه **driver** خاص ورا interface واحدة. الـ **synchronous** بيرجع لما الـ I/O يخلص، والـ **asynchronous** بيرجع على طول ومعاه **device-status table**.',
      ),
      t(
        '**DMA & I/O Subsystem:** ==DMA== moves blocks for **high-speed** devices directly to RAM with ==one interrupt per block==. **Buffering** = during transfer · **Caching** = faster reusable copy · **Spooling** = overlaps output of one job with input of others.',
        '**الـ DMA والـ I/O subsystem:** الـ ==DMA== بينقل blocks للأجهزة **السريعة** مباشرة للـ RAM بـ ==interrupt واحد لكل block==. الـ **buffering** وقت النقل · الـ **caching** نسخة أسرع · الـ **spooling** output بتاع job مع input بتاع غيرها.',
      ),
    ],
  },
  {
    id: 'multiprogramming-dual-mode',
    title: 'Multiprogramming, Time-Sharing & Dual Mode',
    titleAr: 'الـ multiprogramming والـ time-sharing والـ dual mode',
    subtitle: 'CPU utilization · Interactivity · Hardware protection & timer',
    subtitleAr: 'استغلال الـ CPU · رد سريع · حماية الـ hardware والـ timer',
    span: 'full',
    tone: 'amber',
    table: {
      headers: [t('Concept', 'المفهوم'), t('Core Definition', 'التعريف الأساسي'), t('Key Distinction', 'الفرق المهم')],
      rows: [
        [
          raw('**Multiprogramming**'),
          t('Keeps several jobs in memory simultaneously; switches CPU when one waits.', 'كذا job في الـ memory، والـ CPU بيبدّل لما واحدة تستنى.'),
          t('Objective: ==maximize CPU utilization== (always keep a process running). Single CPU interleaves.', 'الهدف: ==أقصى استغلال للـ CPU== (دايمًا فيه process شغّالة). على CPU واحد ده تبديل بينهم مش في نفس اللحظة.'),
        ],
        [
          raw('**Time-Sharing (Multitasking)**'),
          t('Logical extension of multiprogramming using rapid ==timer-interrupt== switching.', 'امتداد للـ multiprogramming بتبديل سريع بالـ ==timer interrupt==.'),
          t('Interactive computing with short ==response time (< 1 second)==.', 'interactive computing والـ ==response time قصير (أقل من ثانية)==.'),
        ],
        [
          raw('**Swapping vs Virtual Memory**'),
          t('**Swapping** moves whole processes in/out; **Virtual memory** runs processes ==not completely in memory==.', 'الـ **swapping** بينقل processes كاملة، والـ **virtual memory** بتشغّل processes ==مش كلها في الـ memory==.'),
          t('Virtual memory allows programs larger than physical RAM.', 'الـ virtual memory بتسمح ببرامج أكبر من الـ RAM.'),
        ],
        [
          raw('**Dual-Mode Operation**'),
          t('Hardware **mode bit**: `1` = **user code**, `0` = **kernel (system/supervisor) code**.', 'الـ **mode bit** في الـ hardware: `1` = **user code** و`0` = **kernel code**.'),
          t('Two basic modes; provides rudimentary protection by restricting privileged instructions to `0` only.', 'two modes بس، وشكل بسيط من الحماية: الـ privileged instructions في `0` بس.'),
        ],
        [
          raw('**Timer (Fixed / Variable)**'),
          t('Hardware counter decremented by clock; interrupts when it reaches `0`.', 'counter في الـ hardware بيقل مع الـ clock، ولما يوصل `0` بيعمل interrupt.'),
          t('Setting the timer is **privileged**; prevents infinite user loops from hogging the CPU.', 'ضبط الـ timer عملية **privileged**، وبيمنع الـ infinite loops تاخد الـ CPU لوحدها.'),
        ],
      ],
    },
    points: [
      t(
        '**Privileged instructions (kernel mode `0` only):** direct I/O control · setting/disabling the timer · enabling/disabling interrupts · changing the `mode bit` · halting the CPU · clearing memory.',
        '**أمثلة الـ privileged instructions (في الـ kernel mode `0` بس):** I/O مباشر · ضبط أو قفل الـ timer · تشغيل أو قفل الـ interrupts · تغيير الـ `mode bit` · إيقاف الـ CPU · مسح الـ memory.',
      ),
    ],
    traps: [
      t(
        'The **mode bit** indicates user (`1`) vs kernel (`0`) execution — NOT whether a process was interrupted. User code can enter kernel mode only via a **system call, trap, or interrupt**.',
        'الـ **mode bit** بيقول الـ CPU بينفّذ إيه (`1` user ولا `0` kernel)، مش هل الـ process اتقطعت. والـ user code بيدخل الـ kernel بـ **system call أو trap أو interrupt** بس.',
      ),
    ],
  },
  {
    id: 'architecture-resources',
    title: 'Architecture & Resource Management',
    titleAr: 'الـ system architecture وإدارة الموارد',
    subtitle: 'AMP / SMP · Multi-core · Clusters · Process, Memory & Storage',
    subtitleAr: 'multiprocessors و clusters · إدارة الـ processes والـ memory والـ files',
    span: 'half',
    tone: 'lime',
    table: {
      headers: [t('Design', 'التصميم'), t('Shared Resources', 'الموارد المشتركة'), t('Key Trait', 'أهم صفة')],
      rows: [
        [
          raw('**SMP (Most common)**'),
          t('Bus, clock, memory & peripherals', 'الـ bus والـ clock والـ memory والـ peripherals'),
          t('Equal peer CPUs; private registers & cache per CPU', 'كل الـ CPUs زي بعض (peers)، وكل واحد ليه registers و cache'),
        ],
        [
          raw('**Multi-core**'),
          t('Single chip & main memory', 'chip واحدة و main memory'),
          t('**More efficient**: on-chip communication is faster than between chips', '**أكفأ**: التواصل جوه الـ chip أسرع من بين الـ chips'),
        ],
        [
          raw('**Cluster**'),
          t('Shared storage via SAN', 'تخزين مشترك عن طريق SAN'),
          t('Separate computers; Asymmetric = hot-standby, Symmetric = all active (DLM)', 'أجهزة منفصلة. Asymmetric = فيه hot-standby، و Symmetric = كله شغّال (DLM)'),
        ],
      ],
    },
    points: [
      t(
        '**3 Multiprocessor advantages:** **increased throughput** · **economy of scale** · **increased reliability** (**graceful degradation** = slower after failure; **fault tolerance** = zero interruption). **UMA** (uniform latency) vs **NUMA** (local RAM faster).',
        '**3 مميزات للـ multiprocessors:** **throughput** أعلى · أوفر (**economy of scale**) · reliability أعلى (**graceful degradation** أو **fault tolerance**). والـ **UMA** وقت الوصول واحد، والـ **NUMA** الـ local أسرع.',
      ),
      t(
        '**Process, Memory & Storage:** **Program** = passive; **Process** = active (**1 PC per thread**, never a shared PC); OS creates/deletes **user & system** processes. **File** = logical unit abstracting mass-storage media & devices. **Tertiary:** **WORM** vs **RW**.',
        '**Processes و memory و storage:** البرنامج passive والـ process active (**PC لكل thread**). والـ OS بينشئ ويمسح الـ user والـ system processes. والـ **file** بيخبّي تفاصيل الـ mass storage. والـ **tertiary**: **WORM** أو **RW**.',
      ),
    ],
  },
  {
    id: 'protection-environments',
    title: 'Protection, Virtualization & Cloud',
    titleAr: 'الـ protection والـ virtualization والـ cloud',
    subtitle: 'Access control vs Security · Computing environments',
    subtitleAr: 'الـ protection والـ security · أنواع الـ computing environments',
    span: 'half',
    tone: 'rose',
    table: {
      headers: [t('Concept', 'المفهوم'), t('Core Rule', 'القاعدة الأساسية')],
      rows: [
        [
          raw('**Protection vs Security**'),
          t('**Protection** = mechanism controlling access of processes/users to resources (UID/GID). **Security** = defense against attacks (DoS, viruses, worms).', 'الـ **protection** بيتحكم في وصول الـ processes والمستخدمين للموارد (UID/GID). والـ **security** دفاع ضد الهجمات (DoS و viruses و worms).'),
        ],
        [
          raw('**Client–Server vs P2P**'),
          t('**Client–Server:** compute/file servers serve clients. **P2P:** every node acts as client, server, or both (central lookup or broadcast discovery).', 'الـ **Client–Server**: compute server أو file server بيخدم الـ clients. والـ **P2P**: كل node ممكن تبقى client أو server أو الاتنين (central lookup أو broadcast).'),
        ],
        [
          raw('**Virtualization vs Emulation**'),
          t('**Virtualization** runs an OS inside another OS, abstracting **one** machine into **several** environments (difficult to implement due to exact machine duplication). **Emulation** translates a different CPU (slowest).', 'الـ **virtualization** بتشغّل OS جوه OS، و**جهاز واحد** يبقى **كذا بيئة** (صعبة في التنفيذ لأنها نسخة طبق الأصل من الجهاز). والـ **emulation** بتترجم لـ CPU مختلف (الأبطأ).'),
        ],
        [
          raw('**Cloud Computing**'),
          t('Deploy: **Public / Private / Hybrid**. Service: **SaaS** (apps) · **PaaS** (stack) · **IaaS** (servers/storage). Firewalls protect; **load balancers** spread traffic.', 'النوع: **Public / Private / Hybrid**. الخدمة: **SaaS** (apps) · **PaaS** (stack) · **IaaS** (servers وتخزين). الـ firewalls بتحمي، والـ **load balancers** بتوزّع الضغط.'),
        ],
        [
          raw('**Real-Time & Open Source**'),
          t('**RTOS:** fixed time constraints define correctness. **Open source:** source code (vs closed binary), **FSF**, copyleft **GPL** (GNU/Linux, BSD).', 'الـ **RTOS**: النتيجة صح بس لو في وقتها. والـ **open source**: source code (مش closed binary)، و **FSF** و **GPL** (GNU/Linux و BSD).'),
        ],
      ],
    },
  },
]

export const highYieldTraps: LText[] = [
  t(
    'Multiprogramming objective = ==maximize CPU utilization==; **time-sharing** adds rapid timer-driven switching for **short response time (< 1 s)**.',
    'هدف الـ multiprogramming هو ==أقصى استغلال للـ CPU==، والـ **time-sharing** بيزوّد تبديل سريع بالـ timer عشان **response time قصير (< 1 s)**.',
  ),
  t(
    '**Bootstrap program** lives in **ROM/EPROM (firmware)**, never RAM; **secondary storage** is **nonvolatile**, never volatile.',
    'الـ **bootstrap program** متخزن في **ROM/EPROM (firmware)** مش RAM. والـ **secondary storage** دايمًا **nonvolatile**.',
  ),
  t(
    '**Mode bit** indicates user (`1`) vs kernel (`0`) execution — NOT interruption. **Privileged instructions** run in **kernel mode only**.',
    'الـ **mode bit** بيقول user (`1`) ولا kernel (`0`)، مش هل حصل interrupt. والـ **privileged instructions** في الـ **kernel mode بس**.',
  ),
  t(
    '**Multiprocessors** share bus, clock, memory & peripherals (**SMP** is most common); **multi-core** is more efficient because **on-chip communication is faster**.',
    'الـ **multiprocessors** بتشترك في الـ bus والـ clock والـ memory والـ peripherals (والـ **SMP** الأكثر انتشارًا). والـ **multi-core** أكفأ لأن **التواصل جوه الـ chip أسرع**.',
  ),
  t(
    '**DMA** serves **high-speed** devices with ==one interrupt per block==; each controller needs its **own device driver** behind a common interface.',
    'الـ **DMA** للأجهزة **السريعة** بـ ==interrupt واحد لكل block==. وكل controller ليه **device driver** خاص بيه ورا interface واحدة.',
  ),
  t(
    '**Main memory** is the ==only large== storage accessed directly by the CPU; **caching** copies into **faster** (not inexpensive) storage.',
    'الـ **main memory** هي ==التخزين الكبير الوحيد== اللي الـ CPU بيوصله مباشرة. والـ **caching** بينسخ لمكان **أسرع** (مش أرخص).',
  ),
  t(
    '**Multi-threaded processes** keep **one program counter per thread** (never one shared PC); **protection** controls resource access while **security** defends against attacks.',
    'الـ **multi-threaded process** فيها **PC لكل thread** (مش مشترك). والـ **protection** للتحكم في الوصول، والـ **security** للدفاع ضد الهجمات.',
  ),
  t(
    '**Virtualization** abstracts **one** computer into **several** execution environments (same CPU); **emulation** translates a **different CPU** and is the slowest.',
    'الـ **virtualization** بتحوّل **جهاز واحد** لـ **كذا بيئة** (نفس الـ CPU). والـ **emulation** لـ **CPU مختلف** وهي الأبطأ.',
  ),
]
