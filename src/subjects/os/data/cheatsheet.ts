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
        '**Operating System (OS):** intermediary between users/applications and **computer hardware** (never middleware). System view: ==resource allocator== + ==control program==.',
        '**نظام التشغيل (OS):** وسيط بين المستخدم وتطبيقاته وبين الـ **computer hardware** (مش الـ middleware). ومن الـ system view هو ==resource allocator== و ==control program==.',
      ),
      t(
        '**User view:** single PC optimizes ease of use (ignores utilization); shared systems balance all users; **handhelds** are resource-poor and optimize **usability & battery life**; embedded systems have little or no UI.',
        '**الـ User View:** الـ PC بيركّز على الراحة، والأنظمة المشتركة بتوازن بين الكل، والـ **handhelds** مواردها محدودة وبتركّز على **سهولة الاستخدام وعمر البطارية**.',
      ),
      t(
        '**Kernel:** ==the one program running at all times== on the computer. **System programs** ship with the OS (not kernel); everything else is an **application program**.',
        '**الـ Kernel:** ==البرنامج الوحيد اللي شغّال طول الوقت==. الـ **system programs** بتيجي مع النظام بس مش kernel، والباقي **application programs**.',
      ),
      t(
        '**4 computer layers:** **Users** → **Application programs** → **Operating system** → **Hardware**.',
        '**الأربع طبقات بالترتيب:** **Users** ← **Application programs** ← **Operating system** ← **Hardware**.',
      ),
    ],
    traps: [
      t(
        'A bundled browser or media player shipped by the vendor is still an **application program** — never part of the kernel.',
        'المتصفح أو مشغّل الفيديو اللي نازل مع النظام بيفضل **application program** — عمره ما يكون جزء من الـ kernel.',
      ),
    ],
  },
  {
    id: 'boot-interrupts',
    title: 'Startup, Organization & Interrupts',
    titleAr: 'الـ boot وتنظيم الجهاز والـ interrupts',
    subtitle: 'Firmware bootstrap · Hardware interrupt vs Software Trap',
    subtitleAr: 'الـ bootstrap · الـ hardware interrupt والـ trap',
    span: 'half',
    tone: 'violet',
    table: {
      headers: [t('Event', 'الحدث'), t('Source', 'المصدر'), t('Cause & Examples', 'السبب والأمثلة')],
      rows: [
        [
          t('**Hardware interrupt**', '**Hardware interrupt**'),
          t('Device controller via bus', 'الـ device controller عبر الـ bus'),
          t('I/O completion, keystroke, timer tick (avoids polling)', 'انتهاء I/O، ضغطة كيبورد، أو timer (بدل الـ polling)'),
        ],
        [
          t('**Trap / Exception**', '**Trap / Exception**'),
          t('Software instruction', 'instruction برمجية (software)'),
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
        '**Operation & multiple interrupts:** CPU and I/O run **concurrently**; CPU moves data **both ways** (RAM ↔ local buffers); multiple interrupts are handled by **disabling interrupts** during an ISR or by **priorities**.',
        '**التشغيل وتعدد الـ interrupts:** الـ CPU والـ I/O شغّالين **بالتوازي**، والـ CPU بينقل في **الاتجاهين** (RAM ↔ buffers). وتعدد الـ interrupts: **تعطيل الباقي مؤقتًا** أو **priorities**.',
      ),
    ],
    traps: [
      t(
        'The OS is ==interrupt driven==; interrupt handling saves registers & PC first, jumps via the **interrupt vector** (or polling), runs the ISR, and restores state.',
        'الـ OS ==interrupt driven==: نحفظ الـ registers والـ PC الأول، نروح للـ ISR عبر الـ **interrupt vector**، ونرجّع الحالة.',
      ),
    ],
  },
  {
    id: 'storage-caching-dma',
    title: 'Storage Hierarchy, Caching & I/O / DMA',
    titleAr: 'هرم التخزين والـ caching والـ I/O والـ DMA',
    subtitle: 'Speed–size–cost pyramid · Drivers · Sync vs Async · DMA scale',
    subtitleAr: 'الترتيب حسب السرعة · الـ drivers · الـ sync و async · سرعة الـ DMA',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Rank (Fast → Slow)', 'الترتيب (الأسرع ← الأبطأ)'),
        t('Size', 'الحجم'),
        t('Access Time', 'وقت الوصول'),
        t('Volatile?', 'متطاير؟'),
        t('Managed By', 'مين بيديره'),
      ],
      rows: [
        [t('**1 · Registers**', '**1 · Registers**'), raw('Under 1 KB'), raw('0.25–0.5 ns'), t('Yes', 'نعم'), t('Compiler', 'الـ compiler')],
        [t('**2 · Cache (SRAM)**', '**2 · الـ Cache**'), raw('Under 16 MB'), raw('0.5–25 ns'), t('Yes', 'نعم'), t('**Hardware**', 'الـ **hardware**')],
        [t('**3 · Main Memory (RAM)**', '**3 · Main memory**'), raw('Under 64 GB'), raw('80–250 ns'), t('Yes', 'نعم'), t('OS', 'الـ OS')],
        [t('**4 · Solid-State Disk (SSD)**', '**4 · SSD**'), raw('Under 1 TB'), raw('25k–50k ns'), t('No', 'لا'), t('OS', 'الـ OS')],
        [t('**5 · Magnetic Disk (HDD)**', '**5 · Magnetic disk**'), raw('Under 10 TB'), raw('~5,000,000 ns'), t('No', 'لا'), t('OS', 'الـ OS')],
      ],
    },
    points: [
      t(
        '**Main memory vs Secondary storage:** **main memory** is the ==only large== storage accessed directly by the CPU (volatile) and acts as a **cache for secondary storage**; **secondary storage** is **nonvolatile** (never volatile).',
        '**Main memory و secondary storage:** الـ **main memory** هي التخزين ==الكبير الوحيد== اللي الـ CPU بيوصله مباشرة، وبتشتغل كـ **cache للـ secondary storage**؛ والـ secondary storage **ثابتة (nonvolatile)**.',
      ),
      t(
        '**Caching & 1-level fact:** temporarily copies in-use info from slower to **faster** (never inexpensive) storage. Unopened files sit on **1 level only** (disk) — NOT always in 2+ levels. Multiprocessors enforce hardware **cache coherency**.',
        '**الـ Caching وفخ المستويين:** نسخ مؤقت للبيانات المستخدمة لمكان **أسرع** (مش أرخص). والملف المقفول موجود في **مستوى واحد بس** (الـ disk) — مش طول الوقت في مستويين! والـ multiprocessors بتفرض hardware **cache coherency**.',
      ),
      t(
        '**Drivers & I/O:** **one specific device driver per controller** behind one **common kernel interface**. **Synchronous I/O** waits until completion (`max 1` outstanding); **asynchronous I/O** returns immediately (tracked by device-status table).',
        '**الـ Drivers والـ I/O:** **driver مخصّص لكل controller** ورا **interface واحدة**. الـ **synchronous** يستنى يخلص، والـ **asynchronous** يرجع فورًا (ومعاه device-status table).',
      ),
      t(
        '**DMA scale:** built for **high-speed** devices (not slow keyboards); moves blocks directly to RAM without CPU intervention with ==one interrupt per block== (100 MB/s disk: per-byte = impossible vs 4 KB DMA = ~4.9% CPU).',
        '**الـ DMA:** للأجهزة **السريعة** (مش الكيبورد البطيء)؛ ينقل blocks مباشرة للـ RAM من غير تدخل الـ CPU بـ ==interrupt واحد لكل block== (على disk 100 MB/s: كل byte مستحيل، بينما DMA بـ 4 KB يستهلك ~4.9% CPU بس).',
      ),
    ],
  },
  {
    id: 'multiprogramming-dual-mode',
    title: 'Multiprogramming, Time-Sharing & Dual Mode',
    titleAr: 'الـ multiprogramming والـ time-sharing والـ dual mode',
    subtitle: 'CPU utilization · Short response time · Hardware protection & timer',
    subtitleAr: 'استغلال الـ CPU · رد قصير أقل من ثانية · حماية الـ hardware والـ timer',
    span: 'full',
    tone: 'amber',
    table: {
      headers: [t('Concept', 'المفهوم'), t('Core Rule', 'القاعدة الأساسية'), t('Key Distinction', 'الفرق المهم')],
      rows: [
        [
          raw('**Multiprogramming**'),
          t('More than one process **resides in memory**; switches CPU when one waits.', 'أكتر من process **مقيمة في الـ memory**، والـ CPU بيبدّل لما واحدة تستنى.'),
          t('Objective = ==maximize CPU utilization== (always keep a process running). **Uniprogramming** = 1 process at a time; **uniprocessing** = 1 CPU.', 'الهدف = ==تعظيم استغلال الـ CPU (maximize)==. والـ **uniprogramming** = process واحدة في المرة، أما **uniprocessing** = CPU واحد.'),
        ],
        [
          raw('**Time-Sharing (Multitasking)**'),
          t('Logical extension of multiprogramming using rapid ==timer-interrupt== switching.', 'امتداد للـ multiprogramming بتبديل سريع بالـ ==timer interrupt==.'),
          t('Interactive computing with ==short response time (under 1 second)== — never long!', 'حوسبة تفاعلية بـ ==response time قصير (أقل من ثانية)== — مش طويل أبدًا!'),
        ],
        [
          raw('**Dual-Mode Operation**'),
          t('Hardware **mode bit**: `1` = **user code**, `0` = **kernel (system/supervisor) code**.', 'الـ **mode bit** في الـ hardware: `1` = **user code** و`0` = **kernel code**.'),
          t('**Two basic modes** (“system mode” = synonym for kernel, not a 3rd mode); restricts privileged instructions to `0` only.', '**وضعين أساسيين بس** (system mode اسم تاني للـ kernel)؛ الـ privileged instructions في `0` بس.'),
        ],
        [
          raw('**Hardware Timer**'),
          t('Fixed or variable counter decremented by clock; fires IRQ at `0`.', 'counter (fixed أو variable) ينقص مع الـ clock ويبعت IRQ لما يوصل `0`.'),
          t('Setting the timer is **privileged**; stops legal infinite loops (`while (true)`) from hogging the CPU.', 'ضبط الـ timer عملية **privileged**، وبيمنع الـ infinite loops من احتكار الـ CPU.'),
        ],
      ],
    },
    points: [
      t(
        '**Privileged instructions (kernel mode `0` ONLY — never user, never both):** direct I/O control · setting/disabling the timer · enabling/disabling interrupts · switching to kernel mode · halting the CPU · clearing memory.',
        '**أمثلة الـ privileged instructions (في kernel mode `0` فقط):** التحكم المباشر في الـ I/O · ضبط/إيقاف الـ timer · تشغيل/قفل الـ interrupts · التحويل للـ kernel mode · إيقاف الـ CPU · مسح الـ memory.',
      ),
    ],
    traps: [
      t(
        'The **mode bit** indicates **user (`1`) vs kernel (`0`) execution** — NOT whether a process was interrupted. Illegal user attempts trap to the OS; legal requests enter via **system calls**.',
        'الـ **mode bit** بيقول الـ CPU بينفّذ **user (`1`) ولا kernel (`0`)** — مش هل الـ process اتقطعت! أي محاولة ممنوعة بتعمل trap، والطلب السليم يدخل عبر **system call**.',
      ),
    ],
  },
  {
    id: 'architecture-resources',
    title: 'Architecture & Resource Management',
    titleAr: 'الـ system architecture وإدارة الموارد',
    subtitle: 'AMP / SMP · Multicore · Processes & File abstraction',
    subtitleAr: 'الـ multiprocessors والـ multicore · الـ processes وتجريد الـ files',
    span: 'half',
    tone: 'lime',
    table: {
      headers: [t('Design', 'التصميم'), t('Shared Hardware', 'الهاردوير المشترك'), t('Key Trait', 'أهم صفة')],
      rows: [
        [
          raw('**SMP (Most common)**'),
          t('Bus, clock, memory & peripherals', 'الـ bus والـ clock والـ memory والـ peripherals'),
          t('Equal peer CPUs (all OS tasks); private registers & cache per CPU', 'كل الـ CPUs peers متساويين؛ وكل واحد ليه registers و cache'),
        ],
        [
          raw('**AMP**'),
          t('Bus, clock, memory & peripherals', 'الـ bus والـ clock والـ memory والـ peripherals'),
          t('Boss–worker model; each CPU has one assigned task (less common)', 'boss و workers؛ كل CPU ليه مهمة محددة (أقل شيوعًا)'),
        ],
        [
          raw('**Multicore**'),
          t('**One single chip** & main memory', '**شريحة واحدة (single chip)** و main memory'),
          t('**More efficient**: on-chip communication is faster + uses less power', '**أكثر كفاءة**: التواصل جوه الشريحة أسرع وطاقة أقل'),
        ],
      ],
    },
    points: [
      t(
        '**3 Multiprocessor advantages (T·E·R):** **increased throughput** · **economy of scale** · **increased reliability** (**graceful degradation** = reduced speed on failure; **fault tolerance** = full capacity despite failure).',
        '**3 مميزات للـ multiprocessors:** **throughput** أعلى · **economy of scale** (أوفر) · **reliability** أعلى (**graceful degradation** أو **fault tolerance**).',
      ),
      t(
        '**Process & File:** **Program** = **passive**, **Process** = **active** program in execution (**1 PC per thread**, never one shared PC); OS creates & deletes **both user and system** processes. **File** = abstract logical unit built by managing mass-storage media & devices.',
        '**الـ Process والـ File:** الـ **program** كيان **passive** والـ **process** كيان **active** (**PC لكل thread** مش مشترك)؛ والـ OS بينشئ ويمسح **الـ user والـ system processes**. والـ **file** وحدة منطقية يبنيها الـ OS فوق إدارة وسائط وأجهزة الـ mass storage.',
      ),
    ],
  },
  {
    id: 'protection-environments',
    title: 'Protection, Security & Virtualization',
    titleAr: 'الـ protection والـ security والـ virtualization',
    subtitle: 'Access control vs Attack defense · Virtual machines & Emulation',
    subtitleAr: 'التحكم في الوصول مقابل الدفاع · الـ virtual machines والـ emulation',
    span: 'half',
    tone: 'rose',
    table: {
      headers: [t('Concept', 'المفهوم'), t('Core Rule', 'القاعدة الأساسية')],
      rows: [
        [
          raw('**Protection vs Security**'),
          t('**Protection** = any mechanism controlling access of processes/users to system resources (`UID`/`GID`). **Security** = defense against internal & external attacks (DoS, viruses, worms).', 'الـ **protection** = آلية تتحكم في وصول الـ processes والمستخدمين للموارد (`UID`/`GID`). والـ **security** = دفاع ضد الهجمات الداخلية والخارجية.'),
        ],
        [
          raw('**Virtualization**'),
          t('Allows operating systems to **run as applications within other operating systems** via a VMM (same CPU, near-native speed).', 'بتسمح لأنظمة التشغيل تشتغل **كتطبيقات جوه أنظمة تانية** عبر VMM (نفس الـ CPU، سرعة قريبة من الأصلي).'),
        ],
        [
          raw('**Virtual Machine (VM)**'),
          t('Abstracts **ONE** physical computer into **SEVERAL** execution environments (never different computers into one). **Difficult to implement** due to providing an **exact duplicate** of the underlying machine.', 'بتحوّل **جهاز واحد** لـ **عدة بيئات تشغيل** (أبدًا مش العكس). و**صعبة في التنفيذ** عشان لازم تقدّم **نسخة طبق الأصل (exact duplicate)** من الجهاز الفعلي.'),
        ],
        [
          raw('**Emulation & Cloud**'),
          t('**Emulation** translates across **different CPUs** (slowest). **Cloud** extends virtualization over the Internet (**SaaS / PaaS / IaaS**). **RTOS**: fixed deadlines define correctness.', 'الـ **emulation** تترجم لـ **CPU مختلف** (الأبطأ). والـ **cloud** امتداد عبر الإنترنت (**SaaS / PaaS / IaaS**). والـ **RTOS**: النتيجة صح بس لو في وقتها.'),
        ],
      ],
    },
  },
]

export const highYieldTraps: LText[] = [
  t(
    'Multiprogramming objective = ==maximize CPU utilization== (never minimize); **time-sharing** uses rapid timer interrupts for **short response time (under 1 s)**.',
    'هدف الـ multiprogramming هو ==أقصى استغلال للـ CPU== (`maximize` مش `minimize`)؛ والـ **time-sharing** يستخدم timer interrupt عشان **response time قصير (أقل من ثانية)**.',
  ),
  t(
    '**Bootstrap program** lives in **ROM/EPROM (firmware)**, never RAM; **secondary storage** is **nonvolatile**, never volatile.',
    'الـ **bootstrap program** في **ROM/EPROM (firmware)** مش RAM؛ والـ **secondary storage** دايمًا **ثابتة (nonvolatile)**.',
  ),
  t(
    '**Mode bit** indicates user (`1`) vs kernel (`0`) execution — NOT interruption. **Privileged instructions** run in **kernel mode only** (never user, never both).',
    'الـ **mode bit** يوضح تنفيذ user (`1`) ولا kernel (`0`) مش هل حصل interrupt. والـ **privileged instructions** في الـ **kernel mode بس**.',
  ),
  t(
    '**Multiprocessors** share bus, clock, memory & peripherals (**SMP** is most common); **multicore** is more efficient because **on-chip communication is faster**.',
    'الـ **multiprocessors** تشارك الـ bus والـ clock والـ memory والـ peripherals (والـ **SMP** الأكثر شيوعًا)؛ والـ **multicore** أكفأ لأن **التواصل جوه الشريحة أسرع**.',
  ),
  t(
    '**DMA** serves **high-speed** devices with ==one interrupt per block==; each controller needs its **own specific device driver** behind a common interface.',
    'الـ **DMA** للأجهزة **السريعة** بـ ==interrupt واحد لكل block==؛ وكل controller ليه **device driver خاص بيه** ورا interface واحدة.',
  ),
  t(
    '**Main memory** is the ==only large== direct CPU storage; **caching** copies into **faster** (not inexpensive) storage; unused data sits on **1 level only** (disk).',
    'الـ **main memory** هي ==التخزين الكبير الوحيد== المباشر للـ CPU؛ والـ **caching** ينسخ لمكان **أسرع** (مش أرخص)؛ والملف المقفول موجود في **مستوى واحد بس**.',
  ),
  t(
    '**Program** = passive, **Process** = active; **multi-threaded processes** keep **1 PC per thread** (never 1 shared PC); **protection** = access control, **security** = attack defense.',
    'الـ **program** passive والـ **process** active؛ وفي الـ **multi-threaded** لكل thread **PC مستقل**؛ والـ **protection** للوصول والـ **security** ضد الهجمات.',
  ),
  t(
    '**Virtualization** runs an OS as an app inside another OS, abstracting **ONE** computer into **SEVERAL** environments — **difficult** due to exact machine duplication.',
    'الـ **virtualization** تشغّل OS كتطبيق جوه OS تاني وتجرّد **جهاز واحد** لـ **عدة بيئات** — و**صعبة** بسبب الحاجة لنسخة طبق الأصل من الجهاز.',
  ),
]
