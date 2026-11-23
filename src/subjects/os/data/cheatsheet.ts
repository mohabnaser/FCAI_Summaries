import type { LText, Tone } from '../types'

export interface CheatSheetTable {
  headers: string[]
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
        '**Operating System (OS):** intermediary between user and hardware. From the **system view**, it acts as a ==resource allocator== (manages CPU, memory, I/O fairly) and a ==control program== (prevents errors and improper use).',
        '**نظام التشغيل (OS):** وسيط بين المستخدم والـ hardware. من **رؤية النظام** هو ==موزّع موارد (resource allocator)== للـ CPU والـ memory والـ I/O، و==برنامج تحكم (control program)== لمنع الأخطاء والاستخدام غير السليم.',
      ),
      t(
        '**User view:** optimizes ease of use and performance on personal PCs, resource utilization on shared mainframes, and battery/touch convenience on mobile devices.',
        '**رؤية المستخدم:** بتركّز على سهولة الاستخدام والأداء في الأجهزة الشخصية، وكفاءة استغلال الموارد في الأنظمة المشتركة، والبطارية واللمس في الموبايل.',
      ),
      t(
        '**Kernel:** the ==one program running at all times== — the core of the OS. Modern kernels support **loadable kernel modules**, so they can be extended dynamically at runtime.',
        '**الـ Kernel:** هو ==البرنامج الوحيد اللي شغال طول الوقت== ويمثل قلب الـ OS. الـ kernels الحديثة بتدعم **loadable kernel modules**، فينفع تتوسّع ديناميكيًا وقت التشغيل.',
      ),
      t(
        '**4 computer components:** `Hardware → Operating System → Application Programs → Users`. **System programs** ship with the OS (shells, compilers) but are **not** the kernel.',
        '**المكونات الأربعة:** `Hardware → OS → Applications → Users`. والـ **system programs** بتيجي مع النظام لكنها مش جزء من الـ kernel.',
      ),
    ],
    traps: [
      t(
        '“Everything a vendor ships” is only an approximation — a bundled browser, media player, or game is still an **application program**, not the kernel.',
        'مقولة "كل اللي الشركة بتبعته هو الـ OS" مجرد تقريب — المتصفح أو اللعبة المرفقة بتفضل **application programs** مش kernel.',
      ),
    ],
  },
  {
    id: 'boot-interrupts',
    title: 'Boot & Interrupts',
    titleAr: 'الإقلاع والمقاطعات',
    subtitle: 'Firmware bootstrap · Hardware interrupt vs Trap',
    subtitleAr: 'برنامج الـ bootstrap · مقاطعة العتاد مقابل الـ trap',
    span: 'half',
    tone: 'violet',
    examBadge: '5 Final Qs',
    table: {
      headers: ['Event', 'Source', 'Examples'],
      rows: [
        [
          t('**Hardware interrupt**', '**مقاطعة عتاد (Hardware)**'),
          t('Device controller via system bus', 'الـ device controller عبر الـ bus'),
          t('I/O completion, keystroke, timer tick, network packet', 'انتهاء I/O، ضغطة كيبورد، إشارة timer، أو حزمة شبكة'),
        ],
        [
          t('**Trap / Exception**', '**مقاطعة برمجية (Trap)**'),
          t('Software (executing instruction)', 'برمجي (من التعليمة الجارية)'),
          t('Divide by zero, invalid memory access, ==system call==', 'قسمة على صفر، وصول غير مسموح للذاكرة، أو ==system call=='),
        ],
      ],
    },
    points: [
      t(
        '**Bootstrap program:** stored in non-volatile **ROM / EPROM** (firmware). Initializes CPU registers, device controllers, and memory, then locates and loads the OS kernel into RAM.',
        '**برنامج الـ Bootstrap:** متخزن في **ROM / EPROM** (firmware). بيهيّئ الـ CPU registers والـ controllers والذاكرة، وبعدين يلاقي الـ kernel ويحمّله في الـ RAM.',
      ),
      t(
        '**Interrupt handling:** CPU saves the interrupted instruction address, locates the ISR via an ==interrupt vector== (table of addresses) or polling, runs the ISR, then restores and resumes.',
        '**معالجة الـ Interrupt:** الـ CPU بيحفظ عنوان التعليمة اللي اتقطعت، يحدد دالة المعالجة (ISR) عبر ==interrupt vector== أو polling، ينفّذها، وبعدين يرجع يكمل.',
      ),
    ],
    traps: [
      t(
        'The OS is ==interrupt driven== — it does not sit in an endless polling loop waiting for devices, and the kernel itself lives on disk (not inside ROM).',
        'الـ OS شغال بنظام ==interrupt driven== — مش واقف في حلقة polling، والـ kernel نفسه متخزن على الـ disk مش جوه الـ ROM.',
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
    examBadge: '6 Final Qs',
    table: {
      headers: ['Level', 'Typical Size', 'Access Time', 'Volatile?', 'Managed By'],
      rows: [
        [raw('**Registers**'), raw('< 1 KB'), raw('0.25–0.5 ns'), t('Yes', 'نعم'), raw('Compiler')],
        [raw('**Cache (L1/L2/L3)**'), raw('< 16 MB'), raw('0.5–25 ns'), t('Yes', 'نعم'), raw('Hardware')],
        [raw('**Main Memory (RAM)**'), raw('< 64 GB'), raw('80–250 ns'), t('Yes (typically)', 'نعم (غالبًا)'), raw('OS')],
        [raw('**Solid-State Disk (SSD)**'), raw('< 1 TB'), raw('25k–50k ns'), t('No', 'لا'), raw('OS')],
        [raw('**Magnetic Disk (HDD)**'), raw('< 10 TB'), raw('~5,000,000 ns'), t('No', 'لا'), raw('OS')],
      ],
    },
    points: [
      t(
        '**Caching:** keeps a temporary copy in faster storage (hardware, OS, or software level). **Hit** = found in fast level; **Miss** = copy in from slower level. **Cache coherency** ensures multiprocessors always see the latest updated value (`A=5 → A++=6`).',
        '**الـ Caching:** بيحفظ نسخة مؤقتة في مستوى أسرع. **Hit** يعني الداتا موجودة؛ **Miss** يعني ننسخها من المستوى الأبطأ. والـ **cache coherency** بيضمن إن كل الـ CPUs تشوف أحدث قيمة دايمًا.',
      ),
      t(
        '**Synchronous vs Asynchronous I/O:** in **synchronous**, control returns only after I/O finishes (program waits); in **asynchronous**, control returns immediately and an interrupt/status table signals completion.',
        '**الـ I/O المتزامن مقابل غير المتزامن:** في **synchronous** التحكم بيرجع بعد ما الـ I/O يخلص؛ في **asynchronous** التحكم بيرجع فورًا، وبييجي interrupt أو فحص حالة عند الانتهاء.',
      ),
      t(
        '**DMA (Direct Memory Access):** used for ==high-speed I/O devices==; controller transfers entire **blocks** directly between local buffer and RAM with ==one interrupt per block== instead of one per byte. **Device-status table** tracks each device’s type, address, and state; **device drivers** expose a uniform OS interface.',
        '**الـ DMA:** للأجهزة السريعة؛ الـ controller بينقل **blocks** كاملة مباشرة بين الـ buffer والـ RAM بـ ==interrupt واحد لكل block== بدل كل byte. والـ **device-status table** بيتابع حالة كل جهاز، والـ **drivers** بتوحد الواجهة.',
      ),
      t(
        '**Buffering vs Caching vs Spooling:** **Buffering** holds data transiently during transfer to smooth speed mismatches · **Caching** keeps a faster reusable copy · **Spooling** overlaps one job’s output with another job’s input (e.g., print queue).',
        '**الفرق بين التلاتة:** **Buffering** تخزين مؤقت أثناء النقل لتعويض فرق السرعة · **Caching** نسخة أسرع لإعادة الاستخدام · **Spooling** تداخل مخرجات مهمة مع مدخلات مهمة تانية (زي طابور الطباعة).',
      ),
    ],
    traps: [
      t(
        'The CPU cannot execute instructions directly from disk — all code must be in **main memory** first, and faster levels are always **smaller** and **more expensive** per byte.',
        'الـ CPU ميقدرش ينفّذ تعليمات من الـ disk مباشرة — لازم تتحمّل في الـ **main memory** الأول، وكل ما المستوى كان أسرع كان **أصغر وأغلى**.',
      ),
    ],
  },
  {
    id: 'multiprogramming-dual-mode',
    title: 'Multiprogramming, Time-Sharing & Dual Mode',
    titleAr: 'تعدد البرامج ومشاركة الوقت والوضع المزدوج',
    subtitle: 'The #1 high-yield exam core of Chapter 1',
    subtitleAr: 'أهم جزئية في شابتر 1 — تتكرر في كل الفاينلز',
    span: 'full',
    tone: 'amber',
    examBadge: '🔥 4/4 Finals + Essay',
    table: {
      headers: ['Concept', 'Exact Exam Definition', 'Key Distinction / Rule'],
      rows: [
        [
          raw('**Multiprogramming**'),
          t('Keeps several jobs in memory simultaneously; switches CPU when one waits for I/O.', 'بيخلي كذا job في الذاكرة ويبدّل الـ CPU لما واحدة تستنى I/O.'),
          t('Objective: ==maximize CPU utilization== (never idle). Single CPU interleaves — NOT parallel.', 'الهدف: ==أقصى استغلال للـ CPU==. على CPU واحد ده تداخل مش توازي.'),
        ],
        [
          raw('**Time-Sharing (Multitasking)**'),
          t('Logical extension of multiprogramming with rapid ==timer-driven== switching for interactive users.', 'امتداد للـ multiprogramming بتبديل سريع بالـ ==timer== للتفاعل المباشر.'),
          t('Target response time ==< 1 second==; gives each user the illusion of a dedicated machine.', 'وقت الاستجابة المستهدف ==أقل من ثانية== عشان كل مستخدم يحس بجهاز مستقل.'),
        ],
        [
          raw('**Job vs CPU Scheduling**'),
          t('**Job scheduling** picks jobs from disk into RAM; **CPU scheduling** picks a ready process for CPU.', '**Job scheduling** بيختار من الـ disk للـ RAM؛ والـ **CPU scheduling** بيختار من الـ ready للـ CPU.'),
          t('**Degree of multiprogramming** = number of processes currently in memory.', '**Degree of multiprogramming** = عدد الـ processes الموجودة في الذاكرة حاليًا.'),
        ],
        [
          raw('**Swapping & Virtual Memory**'),
          t('**Swapping** moves whole processes in/out of RAM; **Virtual memory** runs processes ==not completely in memory==.', '**Swapping** بينقل processes كاملة داخل وخارج الـ RAM؛ والـ **Virtual memory** بيشغّل processes ==مش كاملة في الذاكرة==.'),
          t('Virtual memory removes the limit that a process must fit entirely inside physical RAM.', 'الـ virtual memory بيلغي شرط إن الـ process كلها تكون في الـ RAM.'),
        ],
        [
          raw('**Dual-Mode Operation**'),
          t('Hardware **mode bit**: `1` = **user mode**, `0` = **kernel (supervisor/system) mode**.', 'بت في الهاردوير (**mode bit**): `1` لوضع المستخدم (**user**) و`0` لوضع الـ **kernel**.'),
          t('Entered only via ==trap / system call / interrupt==; VMM adds a 3rd mode only for virtualization.', 'الدخول للـ kernel بيكون بس عن طريق ==trap أو syscall أو interrupt==؛ ووضع الـ VMM للـ virtualization فقط.'),
        ],
        [
          raw('**Timer (Fixed / Variable)**'),
          t('Hardware counter decremented by the system clock; interrupts CPU when it reaches 0.', 'عدّاد هاردوير بيقل مع ساعة النظام ويعمل interrupt للـ CPU لما يوصل صفر.'),
          t('Setting the timer is **privileged**; prevents infinite user loops from hogging the CPU.', 'ضبط الـ timer عملية **privileged**، وهو اللي بيمنع أي infinite loop تسرق الـ CPU.'),
        ],
      ],
    },
    points: [
      t(
        '**Privileged instructions (Essay checklist — kernel mode `0` only):** direct I/O control · setting/loading the timer · enabling/disabling interrupts · changing the `mode bit` · modifying memory-protection registers · halting the CPU.',
        '**التعليمات المحمية (Privileged — لـ Essay الفاينل في kernel mode `0` فقط):** التحكم المباشر في الـ I/O · ضبط الـ timer · تفعيل وتعطيل الـ interrupts · تغيير الـ `mode bit` · تعديل سجلات حماية الذاكرة · إيقاف الـ CPU.',
      ),
    ],
    traps: [
      t(
        'User code can **never** directly flip the `mode bit` to `0` — attempting a privileged instruction in user mode traps to the OS as an illegal instruction.',
        'كود المستخدم **عمره ما بيغير** الـ `mode bit` لـ `0` بنفسه — محاولة تنفيذ تعليمة privileged في user mode بتعمل trap للـ OS كتعليمة غير قانونية.',
      ),
    ],
  },
  {
    id: 'architecture-resources',
    title: 'Architecture & Resource Management',
    titleAr: 'معمارية النظام وإدارة الموارد',
    subtitle: 'SMP · Multi-core · Clusters · Process, Memory & Storage',
    subtitleAr: 'المعالجات المتعددة والـ clusters · إدارة العمليات والذاكرة والملفات',
    span: 'half',
    tone: 'lime',
    table: {
      headers: ['Design', 'Shared', 'Private / Key Cue'],
      rows: [
        [
          raw('**SMP**'),
          t('Bus, clock, memory & peripherals', 'الـ bus والساعة والذاكرة والملحقات'),
          t('Per-CPU registers & cache; all peers run OS', 'لكل CPU سجلاته والـ cache بتاعه؛ وكلهم متساويين'),
        ],
        [
          raw('**Multi-core**'),
          t('Single chip & main memory', 'شريحة واحدة وذاكرة رئيسية'),
          t('Per-core registers/cache; faster on-chip comm', 'لكل core سجلاته؛ تواصل أسرع على نفس الشريحة'),
        ],
        [
          raw('**Cluster**'),
          t('Shared storage via SAN', 'تخزين مشترك عبر SAN'),
          t('Separate computers; Asymmetric = hot standby, Symmetric = all active (DLM)', 'أجهزة منفصلة؛ Asymmetric فيه احتياطي، والـ Symmetric الكل شغال (DLM)'),
        ],
      ],
    },
    points: [
      t(
        '**3 Multiprocessor advantages:** **increased throughput** (less than N× due to overhead) · **economy of scale** (shared peripherals) · **increased reliability** (**graceful degradation** = survive failure at reduced speed; **fault tolerance** = survive with zero interruption).',
        '**3 مميزات للمعالجات المتعددة:** زيادة الـ **throughput** · توفير التكلفة (**economy of scale**) · زيادة الاعتمادية (**graceful degradation** استمرار بسرعة أقل، و**fault tolerance** استمرار بدون توقف).',
      ),
      t(
        '**UMA vs NUMA:** UMA gives uniform access latency to all RAM; NUMA makes local RAM faster than remote RAM. **Special-purpose processors** handle dedicated jobs (GPU, disk, keyboard controllers).',
        '**UMA مقابل NUMA:** في UMA زمن الوصول متساوي؛ في NUMA الذاكرة المحلية أسرع من البعيدة. والـ **special-purpose processors** لمهام محددة زي الـ GPU والـ disk controller.',
      ),
      t(
        '**Process, Memory & Mass Storage:** **Program** = passive; **Process** = active unit of work (single-threaded = 1 PC, multithreaded = 1 PC per thread). **Memory mgmt:** track usage, decide in/out, allocate/deallocate. **Mass storage:** free-space mgmt, storage allocation, disk scheduling. **Tertiary:** optical & tape (**WORM** = write once, read many; **RW** = rewritable).',
        '**إدارة العمليات والذاكرة والتخزين:** البرنامج passive والـ process نشطة (كل thread ليه PC خاص). الذاكرة: تتبّع وتخصيص وتحرير. الـ Mass storage: المساحة الفاضية، التخصيص، وجدولة الـ disk. والتخزين الثانوي (**WORM** كتابة مرة واحدة، **RW** قابل لإعادة الكتابة).',
      ),
    ],
  },
  {
    id: 'protection-environments',
    title: 'Protection, Virtualization & Cloud',
    titleAr: 'الحماية والـ Virtualization والسحابة',
    subtitle: 'Access control vs Security · Computing environments',
    subtitleAr: 'التحكم في الوصول مقابل الأمان · بيئات الحوسبة الحديثة',
    span: 'half',
    tone: 'rose',
    table: {
      headers: ['Concept', 'Must-Know Exam Rule'],
      rows: [
        [
          raw('**Protection vs Security**'),
          t('**Protection** = internal mechanism controlling access to OS resources. **Security** = defense against internal & external attacks.', '**Protection** آلية داخلية لتنظيم الوصول للموارد. **Security** الدفاع ضد الهجمات الداخلية والخارجية.'),
        ],
        [
          raw('**Client–Server vs P2P**'),
          t('**Client–Server:** compute or file servers serve clients. **P2P:** every node acts as client, server, or both (no central data server).', '**Client–Server:** سيرفرات تخدم العملاء. **P2P:** كل node تشتغل عميل أو سيرفر أو الاتنين.'),
        ],
        [
          raw('**Virtualization vs Emulation**'),
          t('**VMM** runs guest OSs natively on **same ISA**. **Emulation** translates a **different ISA** (slowest). **Interpretation** translates high-level code.', '**VMM** بيشغّل أنظمة ضيفة على **نفس الـ ISA**. الـ **Emulation** بيترجم **ISA مختلف** وهو الأبطأ.'),
        ],
        [
          raw('**Cloud Computing**'),
          t('Deployment: **Public / Private / Hybrid**. Models: **SaaS** (app) · **PaaS** (software stack) · **IaaS** (servers & storage).', 'النشر: عام/خاص/هجين. النماذج: **SaaS** (تطبيق) · **PaaS** (بيئة تشغيل) · **IaaS** (سيرفرات وتخزين).'),
        ],
        [
          raw('**Real-Time & Open Source**'),
          t('**Real-time embedded:** strict deadlines determine correctness (minimal/no UI). **Open source:** source available (FSF/GPL copyleft — Linux, BSD).', '**Real-time:** الصحة مرتبطة بالالتزام بالـ deadline. **Open source:** الكود متاح (FSF/GPL مثل Linux / BSD).'),
        ],
      ],
    },
    points: [
      t(
        '**UID & GID:** user IDs and group IDs attach to files and processes for access checks. **Privilege escalation** switches to an effective ID with broader rights (legitimate if controlled; a breach if uncontrolled). Networks: **LAN, WAN, MAN, PAN**.',
        '**الـ UID والـ GID:** أرقام المستخدم والمجموعة بتتربط بالملفات والعمليات لفحص الصلاحيات. والـ **privilege escalation** بترفع الصلاحية مؤقتًا بشكل مضبوط (أو ثغرة لو غير مضبوط). الشبكات: **LAN / WAN / MAN / PAN**.',
      ),
    ],
    traps: [
      t(
        'Protection is **necessary but not sufficient** for security — a stolen password or software bug can still bypass valid access controls.',
        'الـ protection **ضرورية لكن مش كافية** للـ security — كلمة سر مسروقة أو ثغرة تقدر تتجاوز صلاحيات سليمة.',
      ),
    ],
  },
]

export const highYieldTraps: LText[] = [
  t(
    'Multiprogramming objective = ==maximize CPU utilization==; **time-sharing** adds rapid timer-driven switching (`< 1 s`) for interactivity.',
    'هدف الـ multiprogramming هو ==أقصى استغلال للـ CPU==؛ والـ **time-sharing** بيضيف تبديل سريع بالـ timer (`< 1 s`) للتفاعل.',
  ),
  t(
    '**Virtual memory** executes processes ==not completely in memory==; **degree of multiprogramming** = number of processes in memory.',
    'الـ **Virtual memory** بيشغّل processes ==مش كاملة في الذاكرة==؛ والـ **degree of multiprogramming** هو عدد الـ processes في الذاكرة.',
  ),
  t(
    '**Kernel** = the one program running at all times, and it **can** be extended at runtime via loadable kernel modules.',
    'الـ **Kernel** هو البرنامج الوحيد الشغال طول الوقت، **وينفع** يتوسّع وقت التشغيل بـ loadable modules.',
  ),
  t(
    '**Two fundamental modes** (user `1`, kernel `0`); privileged instructions run in kernel mode only; the **timer** reclaims CPU from infinite loops.',
    'في وضعين أساسيين (`user = 1`, `kernel = 0`)؛ الـ privileged instructions في kernel mode بس، والـ **timer** بيرجّع التحكم من أي infinite loop.',
  ),
  t(
    '**Multiprocessors** share bus, clock, memory & peripherals; **multi-core** = multiple cores on one chip; **cluster** = separate computers sharing storage.',
    'الـ **Multiprocessors** بتشارك الـ bus والساعة والذاكرة والملحقات؛ والـ **multi-core** شريحة واحدة؛ والـ **cluster** أجهزة منفصلة بتشارك تخزين.',
  ),
  t(
    '**DMA** transfers blocks directly between device buffer and memory with ==one interrupt per block== (not per byte).',
    'الـ **DMA** بينقل blocks مباشرة بين الـ buffer والذاكرة بـ ==interrupt واحد لكل block== مش لكل byte.',
  ),
  t(
    '**Main memory** is the ==only large== storage medium the CPU accesses directly (random access, volatile); caching copies without deleting the original.',
    'الـ **Main memory** هي ==الوسط التخزيني الكبير الوحيد== اللي الـ CPU بيوصله مباشرة؛ والـ caching بينسخ نسخة أسرع من غير مسح الأصل.',
  ),
  t(
    '**Virtualization** abstracts **one** computer into several execution environments (same ISA); **emulation** translates a **different ISA** and is slower.',
    'الـ **Virtualization** بتقسم **جهاز واحد** لعدة بيئات على نفس الـ ISA؛ والـ **emulation** بيترجم **ISA مختلف** وأبطأ.',
  ),
]
