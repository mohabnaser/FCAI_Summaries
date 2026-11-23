import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter2CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c2-services-interfaces',
    title: 'OS Services (6 + 3) & User Interfaces',
    titleAr: 'خدمات نظام التشغيل (6 + 3) وواجهات المستخدم',
    subtitle: 'U-P-I-F-C-E vs R-A-P · CLI, Batch, GUI & Touchscreen',
    subtitleAr: 'خدمات المستخدم مقابل كفاءة النظام · سطر الأوامر والواجهات الرسومية',
    span: 'half',
    tone: 'cyan',
    examBadge: '5 Final Qs',
    table: {
      headers: ['Family', 'Services (Mnemonic)'],
      rows: [
        [
          t('**6 User-Helpful** (`U-P-I-F-C-E`)', '**6 لمساعدة المستخدم** (`U-P-I-F-C-E`)'),
          t(
            '**U**ser interface · **P**rogram execution · **I**/O operations · **F**ile-system manipulation · **C**ommunications · **E**rror detection',
            'واجهة المستخدم (**UI**) · تنفيذ البرامج · عمليات الـ **I/O** · إدارة الملفات · الاتصالات · اكتشاف الأخطاء',
          ),
        ],
        [
          t('**3 System-Efficiency** (`R-A-P`)', '**3 لكفاءة تشغيل النظام** (`R-A-P`)'),
          t(
            '==Resource allocation== · ==Accounting== · ==Protection & security==',
            '==توزيع الموارد (Resource allocation)== · ==المحاسبة (Accounting)== · ==الحماية والأمان==',
          ),
        ],
      ],
    },
    points: [
      t(
        '**3 UI forms:** **CLI** (direct text commands), **Batch** (commands & directives stored in files and executed sequentially without interaction), **GUI** (desktop metaphor, icons, mouse — Xerox PARC 1970s; **Touchscreen** uses gestures & virtual keyboard).',
        '**3 واجهات:** **CLI** (أوامر نصية)، **Batch** (أوامر في ملف تتنفذ بالتتابع بدون تفاعل)، و**GUI** (سطح مكتب وأيقونات من Xerox PARC؛ والـ **Touchscreen** إيماءات وكيبورد افتراضي).',
      ),
      t(
        '**Command interpreter (Shell):** gets and executes the next user command (inside kernel or as a systems program; multiple flavours = shells). If commands are **program names**, adding features requires ==no shell modification==.',
        '**الـ Shell (Command interpreter):** بيجيب الأمر التالي وينفّذه. لو الأوامر عبارة عن **أسماء برامج**، إضافة أمر جديد مش بتحتاج ==أي تعديل في الـ shell==.',
      ),
      t(
        '**Desktop OS mix:** Windows = GUI + CLI · Mac OS X = Aqua GUI + UNIX kernel/shell · Linux/UNIX = CLI + optional GUI (CDE, KDE, GNOME).',
        '**توزيعة الأنظمة:** Windows (GUI مع CLI) · Mac OS X (واجهة Aqua على UNIX kernel) · Linux (CLI مع GUI اختياري زي KDE أو GNOME).',
      ),
    ],
  },
  {
    id: 'c2-system-calls',
    title: 'System Calls, API & Parameter Passing',
    titleAr: 'نداءات النظام والـ API وتمرير المعاملات',
    subtitle: 'Kernel doorway · Trap flow · 3 parameter methods',
    subtitleAr: 'بوابة الـ kernel · آلية الـ trap · طرق تمرير الـ parameters الـ 3',
    span: 'half',
    tone: 'violet',
    examBadge: '📝 Essay Q4',
    points: [
      t(
        '**System call:** programming interface to OS services (typically written in C/C++). Programs access them mostly through a high-level **API** (`Win32`, `POSIX`, `Java API`) for portability.',
        '**الـ System call:** الواجهة البرمجية لخدمات الـ OS (غالبًا بـ C/C++). والبرامج بتتعامل معاها غالبًا عبر **API** (`Win32` أو `POSIX` أو `Java`) عشان سهولة النقل.',
      ),
      t(
        '**Dispatch flow:** each syscall has a unique **number**; the **system-call interface** indexes a kernel table, traps to kernel mode (`1 → 0`), runs the kernel service, returns status/values, and restores user mode (`0 → 1`).',
        '**آلية التنفيذ:** لكل syscall رقم فريد؛ الـ **system-call interface** بيفهرس جدول الـ kernel، يعمل trap للـ kernel mode (`1 → 0`)، ينفّذ الخدمة، ويرجّع القيمة لـ user mode (`0 → 1`).',
      ),
      t(
        '**POSIX `read(fd, buf, count)`:** returns bytes read · `0` at end-of-file · `−1` on error.',
        '**دالة `read(fd, buf, count)`:** بترجّع عدد الـ bytes المقروءة · `0` عند نهاية الملف · `−1` عند حدوث خطأ.',
      ),
    ],
    table: {
      headers: ['Method', 'How Parameters Pass', 'Limit'],
      rows: [
        [
          raw('**Registers**'),
          t('Placed directly in CPU registers — simplest & fastest', 'بتتحط مباشرة في الـ CPU registers — الأبسط والأسرع'),
          t('Limited by register count', 'محدودة بعدد الـ registers'),
        ],
        [
          raw('**Block / Table**'),
          t('Stored in a memory block; ==only its address== goes in a register (Linux, Solaris)', 'بتتخزن في block بالذاكرة؛ و==عنوانه بس== بيتبعت في register (Linux / Solaris)'),
          t('==No limit==', '==بلا حد=='),
        ],
        [
          raw('**Stack**'),
          t('==Pushed== onto stack by program, ==popped== off by OS', 'البرنامج بيعملها ==push== والـ OS بيعملها ==pop=='),
          t('==No limit==', '==بلا حد=='),
        ],
      ],
    },
    traps: [
      t(
        'In **Block/Table**, the register carries the **memory address** of the block, not the parameters themselves.',
        'في طريقة **Block/Table**، الـ register بيشيل **عنوان الـ block في الذاكرة** مش القيم نفسها.',
      ),
    ],
  },
  {
    id: 'c2-syscall-types',
    title: 'Six System-Call Families — Windows vs UNIX',
    titleAr: 'فئات الـ System Calls الستة — Windows مقابل UNIX',
    subtitle: 'Exact API / syscall mapping + IPC models',
    subtitleAr: 'المقابلات الرسمية بين Windows و UNIX مع نماذج التواصل',
    span: 'full',
    tone: 'teal',
    examBadge: '🔥 4/4 Finals',
    table: {
      headers: ['Family', 'Windows', 'UNIX / POSIX', 'Core Operations'],
      rows: [
        [
          t('**Process control**', '**التحكم في العمليات**'),
          raw('`CreateProcess()` · `ExitProcess()` · `WaitForSingleObject()`'),
          raw('`fork()` · `exit()` · `wait()`'),
          t('create, terminate, load, execute, wait, allocate memory', 'إنشاء، إنهاء، تحميل، تنفيذ، انتظار، حجز ذاكرة'),
        ],
        [
          t('**File manipulation**', '**إدارة الملفات**'),
          raw('`CreateFile()` · `ReadFile()` · `WriteFile()` · `CloseHandle()`'),
          raw('`open()` · `read()` · `write()` · `close()`'),
          t('create, delete, open, close, read, write, reposition', 'إنشاء، حذف، فتح، إغلاق، قراءة، كتابة، تحريك المؤشر'),
        ],
        [
          t('**Device manipulation**', '**إدارة الأجهزة**'),
          raw('`SetConsoleMode()` · `ReadConsole()` · `WriteConsole()`'),
          raw('`ioctl()` · `read()` · `write()`'),
          t('request/release device, read, write, attach/detach', 'طلب وتحرير الجهاز، القراءة والكتابة، الربط والفصل'),
        ],
        [
          t('**Information maintenance**', '**صيانة المعلومات**'),
          raw('`GetCurrentProcessID()` · `SetTimer()` · `Sleep()`'),
          raw('`getpid()` · `alarm()` · `sleep()`'),
          t('time/date, system data, process/file/device attributes', 'الوقت والتاريخ، بيانات النظام، وخصائص العمليات والملفات'),
        ],
        [
          t('**Communications (IPC)**', '**الاتصالات (IPC)**'),
          raw('`CreatePipe()` · `CreateFileMapping()` · `MapViewOfFile()`'),
          raw('`pipe()` · `shmget()` · `mmap()`'),
          t('message passing (`send`/`receive`) or shared memory regions', 'تبادل الرسائل (`send`/`receive`) أو مناطق الذاكرة المشتركة'),
        ],
        [
          t('**Protection**', '**الحماية**'),
          raw('`SetFileSecurity()` · `InitializeSecurityDescriptor()` · `SetSecurityDescriptorGroup()`'),
          raw('`chmod()` · `umask()` · `chown()`'),
          t('get/set permissions, allow/deny user access', 'ضبط الصلاحيات ومنح أو منع وصول المستخدمين'),
        ],
      ],
    },
    points: [
      t(
        '**Standard C library call flow:** `printf()` (user program) → Standard C library → ==`write()` system call== → kernel mode → returns to user mode.',
        '**مسار مكتبة C:** `printf()` في برنامج المستخدم بتنادي مكتبة C، وهي بتنادي ==`write()` system call== للدخول للـ kernel والرجوع تاني.',
      ),
      t(
        '**Two IPC models:** **Message passing** (exchange messages via `send()` / `receive()`; easier for small data, no conflicts) vs **Shared memory** (create/gain access to shared regions; faster once established).',
        '**نموذجا الـ IPC:** **Message passing** عبر `send()` و`receive()` (أسهل للبيانات الصغيرة ومن غير تعارض) مقابل **Shared memory** (أسرع بعد إعداد المنطقة المشتركة).',
      ),
    ],
  },
  {
    id: 'c2-design-programs',
    title: 'System Programs & OS Design',
    titleAr: 'برامج النظام وتصميم نظام التشغيل',
    subtitle: 'System programs · Goals · Policy vs Mechanism · Languages',
    subtitleAr: 'فئات برامج النظام · الأهداف · الفصل بين Policy و Mechanism',
    span: 'half',
    tone: 'amber',
    examBadge: '📝 Essay Q4',
    points: [
      t(
        '**System programs (utilities):** provide a convenient environment for program development and execution (most users’ view of the OS is defined by system programs, not raw syscalls).',
        '**برامج النظام (System programs):** بتوفر بيئة مريحة لتطوير وتشغيل البرامج (وأغلب المستخدمين بيشوفوا الـ OS من خلالها مش من الـ syscalls مباشرة).',
      ),
      t(
        '**8 categories:** file management · status info (incl. registry) · file modification · language support (compilers/assemblers) · **loading & execution** (**loaders** load into RAM, **linkage editors** link object modules) · communications · **background services** (**daemons** — run in **user context**, not kernel) · application programs.',
        '**8 فئات:** إدارة الملفات · معلومات الحالة · تعديل الملفات · دعم اللغات · **التحميل والتنفيذ** (الـ loaders والـ linkage editors) · الاتصالات · **خدمات الخلفية** (**daemons** بتشتغل في **user context**) · التطبيقات.',
      ),
      t(
        '**User goals** (convenient, easy to learn, reliable, safe, fast) vs **System goals** (easy to design/implement/maintain, flexible, reliable, error-free, efficient).',
        '**أهداف المستخدم** (مريح، سهل، موثوق، آمن، سريع) مقابل **أهداف النظام** (سهل التصميم والصيانة، مرن، موثوق، بلا أخطاء، كفء).',
      ),
      t(
        '**Implementation languages:** lowest hardware levels in **assembly**, kernel body in **C**, system programs in **C/C++/scripts**. High-level languages are faster to write and **portable**, with modest speed/storage overhead.',
        '**لغات التنفيذ:** أدنى مستوى **assembly**، جسم الـ kernel بلغة **C**، وبرامج النظام بـ **C/C++/scripts**. اللغات العالية أسرع في التطوير وأسهل في النقل (**portable**).',
      ),
    ],
  },
  {
    id: 'c2-debug-boot',
    title: 'Debugging, SYSGEN & System Boot',
    titleAr: 'التصحيح وتوليد النظام والإقلاع',
    subtitle: 'Dumps · Profiling · Hardware tuning · Two-step boot',
    subtitleAr: 'ملفات التفريغ والـ profiling · الـ SYSGEN · خطوات الـ Boot',
    span: 'half',
    tone: 'lime',
    examBadge: '3 Final Qs',
    table: {
      headers: ['Tool / Term', 'Exact Role'],
      rows: [
        [
          raw('**Core Dump**'),
          t('Captures **process memory** when an application fails', 'بيحفظ **ذاكرة الـ process** لما تطبيق يقع'),
        ],
        [
          raw('**Crash Dump**'),
          t('Captures **kernel memory** when the OS crashes', 'بيحفظ **ذاكرة الـ kernel** لما نظام التشغيل يقع'),
        ],
        [
          raw('**Profiling & Tuning**'),
          t('**Profiling** = periodic sampling of instruction pointer; tuning via `top` / Task Manager + trace logs', '**Profiling** = أخذ عينات دورية من الـ instruction pointer؛ والضبط بـ `top` أو Task Manager'),
        ],
      ],
    },
    points: [
      t(
        '**SYSGEN (System Generation):** reads the specific hardware configuration and generates/configures a **tuned kernel** (more efficient than one generic kernel for every machine).',
        '**الـ SYSGEN:** بيقرأ مواصفات الـ hardware المحددة ويبني أو يضبط **kernel مخصص** ليها (أكفأ من kernel عام واحد لكل الأجهزة).',
      ),
      t(
        '**System Boot:** CPU starts at a **fixed memory location** → **ROM firmware** → **bootstrap loader** locates, loads, and starts the kernel. **Two-step boot:** ROM loads a small **boot block** from disk, which loads the full loader (**GRUB** picks disk/kernel/options).',
        '**الـ System Boot:** التنفيذ بيبدأ من **عنوان ثابت في الذاكرة** ثم **ROM firmware** ثم الـ **bootstrap loader** اللي بيحمّل الـ kernel. وفي الإقلاع ذي الخطوتين، الـ ROM بيحمّل **boot block** يحمّل الـ loader الكامل (زي **GRUB**).',
      ),
    ],
  },
  {
    id: 'c2-structures',
    title: 'OS Structures & Hybrid Systems',
    titleAr: 'هياكل أنظمة التشغيل والأنظمة الهجينة',
    subtitle: 'Simple → Layered → Microkernel → Modules → Hybrid → Mobile',
    subtitleAr: 'من البسيط والمطبقات إلى الـ Microkernel والـ Modules والهجين والموبايل',
    span: 'full',
    tone: 'rose',
    examBadge: '4 Final Qs',
    table: {
      headers: ['Structure', 'Architecture & Key Mechanism', 'Pros / Cons & Examples'],
      rows: [
        [
          raw('**Simple (MS-DOS)**'),
          t('Most functionality packed in minimal space; interfaces & levels not well separated.', 'أكبر وظائف في أقل مساحة بدون فصل واضح بين المستويات.'),
          t('Fast & tiny, but no hardware protection — app crash can crash the OS.', 'سريع وصغير، لكن بدون حماية فـ أي خطأ في تطبيق ممكن يوقّع النظام.'),
        ],
        [
          raw('**Traditional UNIX**'),
          t('Two separable parts: **system programs** + one large monolithic **kernel**.', 'جزأين: **برامج النظام** و**kernel واحد ضخم** (monolithic).'),
          t('Beyond simple, yet hard to maintain/extend; limited layering.', 'أفضل من البسيط لكنه صعب الصيانة والتوسيع ومش مقسّم لطبقات كاملة.'),
        ],
        [
          raw('**Layered**'),
          t('==Layer 0 = hardware==, ==Layer N = user interface==; each layer uses only lower layers.', '==Layer 0 = العتاد==، و==Layer N = واجهة المستخدم==؛ كل طبقة تستخدم اللي تحتها فقط.'),
          t('Easy construction & debugging; hard to define clean layers + call overhead.', 'سهل البناء والتصحيح؛ لكنه صعب التقسيم وفيه overhead بين الطبقات.'),
        ],
        [
          raw('**Microkernel (Mach)**'),
          t('Moves non-essential services from kernel to **user space**; communication via ==message passing==.', 'بينقل الخدمات غير الأساسية لـ **user space**، والتواصل بـ ==message passing==.'),
          t('Extensible, portable, reliable, secure — but **message-passing performance overhead**.', 'سهل التوسيع والنقل وآمن وموثوق — لكنه أبطأ بسبب overhead تبادل الرسائل.'),
        ],
        [
          raw('**Modules (LKM)**'),
          t('Core kernel + **loadable kernel modules** dynamically attached over known OOP-like interfaces.', 'نواة أساسية مع **modules قابلة للتحميل** ديناميكيًا وقت التشغيل عبر واجهات محددة.'),
          t('More flexible than layers, faster than microkernel (no message passing). Linux & Solaris.', 'أمرن من الطبقات وأسرع من الـ microkernel (بدون message passing). مثل Linux / Solaris.'),
        ],
        [
          raw('**Hybrid & Mobile**'),
          t('Combines models: **Linux/Solaris** (monolithic + LKM), **Windows** (monolithic + microkernel subsystems), **Mac OS X** (Aqua, Cocoa, Mach + BSD, I/O Kit).', 'بيجمع بين النماذج: **Linux/Solaris** و**Windows** و**Mac OS X** كلها أنظمة هجينة.'),
          raw('**iOS:** `Cocoa Touch → Media → Core Services → Core OS` · **Android:** `Linux kernel → Libraries + Android Runtime (Core Libraries + Dalvik/ART) → App Framework`'),
        ],
      ],
    },
    traps: [
      t(
        'Do **not** forget **Core Libraries** alongside Dalvik/ART inside **Android Runtime**, and remember **Layer 0 = hardware**, **Layer N = user interface**.',
        'متنساش وجود **Core Libraries** جنب Dalvik جوه **Android Runtime**، وافتكر إن **Layer 0 هي العتاد** و**Layer N هي واجهة المستخدم**.',
      ),
    ],
  },
]

export const chapter2HighYieldTraps: LText[] = [
  t(
    '==Resource allocation, accounting, and protection/security== are **system-efficiency** services — NOT user-helpful services.',
    '==توزيع الموارد والمحاسبة والحماية والأمان== خدمات **لكفاءة النظام** — مش خدمات لمساعدة المستخدم.',
  ),
  t(
    '**Command interpreter (shell)** obtains and executes the next user command — it is **not** the programming API interface.',
    'الـ **Command interpreter (shell)** بيجيب الأمر التالي وينفّذه — مش هو واجهة الـ API البرمجية.',
  ),
  t(
    'Programs reach system calls mostly via an **API** (`Win32`, `POSIX`, `Java`); `printf()` is a C-library call that invokes `write()`.',
    'البرامج بتوصل للـ system calls غالبًا عبر **API**؛ ودالة `printf()` في مكتبة C بتنادي الـ syscall `write()`.',
  ),
  t(
    '**Block/table** and **stack** parameter passing have ==no limit==; **registers** can run out when there are many parameters.',
    'تمرير المعاملات بالـ **block/table** أو الـ **stack** ==بلا حد==؛ بينما الـ **registers** عددها محدود وممكن تخلص.',
  ),
  t(
    '`fork()` creates a process and `exit()` terminates it; `exec()` replaces the memory image (neither creates nor terminates).',
    'دالة `fork()` بتنشئ process و`exit()` بتنهيها؛ أما `exec()` فبتبدّل الكود في الذاكرة (لا بتنشئ ولا بتنهي).',
  ),
  t(
    'Message passing uses ==`send()` and `receive()`== (not `read()`/`write()`); **microkernel** services communicate via **message passing**.',
    'الـ message passing بيستخدم ==`send()` و`receive()`== (مش `read`/`write`)؛ وخدمات الـ **microkernel** بتتواصل بالـ **message passing**.',
  ),
  t(
    '**Policy = WHAT** will be done · **Mechanism = HOW** to do it — separating them achieves ==maximum flexibility== (not raw speed).',
    'الـ **Policy = إيه** اللي هيتعمل · والـ **Mechanism = إزاي** — الفصل بينهم بيدي ==أقصى مرونة (flexibility)==.',
  ),
  t(
    'Linux, Solaris, Windows, and Mac OS X are **all Hybrid**; **System Boot** loads & starts the OS while **SYSGEN** configures it for hardware.',
    'أنظمة Linux / Solaris / Windows / Mac OS X **كلها Hybrid**؛ الـ **Boot** بيحمّل ويشغّل الـ OS بينما **SYSGEN** بيضبطه للعتاد.',
  ),
]
