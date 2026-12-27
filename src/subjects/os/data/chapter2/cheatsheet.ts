import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter2CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c2-services-interfaces',
    title: 'OS Services (6 + 3) & User Interfaces',
    titleAr: 'خدمات الـ OS (6 + 3) والـ user interfaces',
    subtitle: 'U-P-I-F-C-E vs R-A-P · CLI, Batch, GUI & Touchscreen',
    subtitleAr: 'خدمات للمستخدم وخدمات لكفاءة النظام · CLI و GUI',
    span: 'half',
    tone: 'cyan',
    table: {
      headers: [t('Family', 'المجموعة'), t('Services (Mnemonic)', 'الخدمات')],
      rows: [
        [
          t('**6 User-Helpful** (`U-P-I-F-C-E`)', '**6 بتساعد المستخدم** (`U-P-I-F-C-E`)'),
          t(
            '**U**ser interface · **P**rogram execution · **I**/O operations · **F**ile-system manipulation · **C**ommunications · **E**rror detection',
            'الـ **UI** · تنفيذ البرامج · الـ **I/O** · الـ files · الـ communications · الـ error detection',
          ),
        ],
        [
          t('**3 System-Efficiency** (`R-A-P`)', '**3 لكفاءة النظام** (`R-A-P`)'),
          t(
            '==Resource allocation== · ==Accounting== · ==Protection & security==',
            '==Resource allocation== · ==Accounting== · ==Protection & Security==',
          ),
        ],
      ],
    },
    points: [
      t(
        '**4 UI forms:** **CLI** (direct text commands), **Batch** (commands & directives stored in files and executed together), **GUI** (intuitive, user-friendly desktop metaphor, icons, mouse — Xerox PARC 1970s), **Touchscreen** (gestures & virtual keyboard, no mouse).',
        '**4 واجهات:** **CLI** (أوامر مكتوبة)، و **Batch** (files أوامر بتتنفّذ مرة واحدة)، و **GUI** (سهلة وواضحة، من Xerox PARC)، و **Touchscreen** (gestures و virtual keyboard من غير ماوس).',
      ),
      t(
        '**Command interpreter (Shell):** user-facing OS service that gets and executes the next user command (inside kernel or as a special systems program). If commands are **program names**, adding features requires ==no shell modification==.',
        '**الـ Shell (command interpreter):** بياخد الـ command اللي بعده وينفّذه (في الـ kernel أو برنامج خاص). ولو الـ commands **أسامي برامج**، مش محتاج ==تعدّل الـ shell== عشان تضيف واحد.',
      ),
      t(
        '**Desktop OS mix:** Windows = GUI + CLI · Mac OS X = Aqua GUI + UNIX kernel/shell · Linux/UNIX = CLI + optional GUI (CDE, KDE, GNOME).',
        '**الأنظمة:** Windows (GUI ومعاه CLI) · Mac OS X (Aqua فوق UNIX kernel) · Linux (CLI و GUI اختيارية: CDE/KDE/GNOME).',
      ),
    ],
  },
  {
    id: 'c2-system-calls',
    title: 'System Calls, API & Parameter Passing',
    titleAr: 'الـ system calls والـ API والـ parameters',
    subtitle: 'Kernel doorway · Trap flow · 3 general parameter methods',
    subtitleAr: 'باب الـ kernel · الـ trap · 3 طرق للـ parameters',
    span: 'half',
    tone: 'violet',
    points: [
      t(
        '**System call:** programming interface to OS services (typically C/C++). Accessed mostly via a high-level **API** (`Win32`, `POSIX`, `Java API`); caller **need know nothing** about kernel implementation.',
        '**الـ system call:** الواجهة البرمجية لخدمات الـ OS، وغالبًا بنوصلها بـ **API** (`Win32` أو `POSIX` أو `Java`)، والمبرمج مش محتاج يعرف هي متنفّذة إزاي.',
      ),
      t(
        '**Dispatch flow:** each syscall has a unique **number**; the **system-call interface** indexes a kernel table, traps to kernel mode (`1 → 0`), runs the kernel service, returns status/values, and restores user mode (`0 → 1`).',
        '**بتتنفّذ إزاي:** كل call ليها رقم. الـ **system-call interface** بيدوّر في جدول الـ kernel، والـ trap بيدخلنا الـ kernel mode (`1 → 0`)، وبعدين نرجع بالـ status والقيمة (`0 → 1`).',
      ),
      t(
        '**POSIX `read(fd, buf, count)` (`man read`, `<unistd.h>`):** returns bytes read (`> 0`) · `0` at EOF · `−1` on error.',
        '**`read(fd, buf, count)`:** بترجّع عدد الـ bytes (`> 0`) · `0` لما الـ file يخلص · `−1` لو حصل خطأ.',
      ),
    ],
    table: {
      headers: [t('Method', 'الطريقة'), t('How Parameters Pass', 'آلية التمرير'), t('Limit', 'الحد الأقصى')],
      rows: [
        [
          raw('**Registers**'),
          t('Placed directly in CPU registers — simplest & fastest', 'مباشرة في الـ CPU registers، أبسط طريقة'),
          t('Limited by register count', 'محدودة بعدد الـ registers'),
        ],
        [
          raw('**Block / Table**'),
          t('Stored in a memory block; ==only its address== goes in a register (Linux, Solaris)', 'في block في الـ memory، و==عنوانه بس== في register (Linux و Solaris)'),
          t('==No limit==', '==مفيش حد=='),
        ],
        [
          raw('**Stack**'),
          t('==Pushed== onto stack by program, ==popped== off by OS', 'البرنامج بيعمل ==push== والـ OS بيعمل ==pop=='),
          t('==No limit==', '==مفيش حد=='),
        ],
      ],
    },
    traps: [
      t(
        'In **Block/Table**, the register carries ONLY the **memory address** of the block, never the table itself.',
        'في الـ **block/table**، الـ register فيه **عنوان الـ block بس**، مش الجدول نفسه.',
      ),
    ],
  },
  {
    id: 'c2-syscall-types',
    title: 'Six System-Call Families — Windows vs UNIX',
    titleAr: 'الـ 6 أنواع system calls: Windows و UNIX',
    subtitle: 'Exact API / syscall mapping + IPC models',
    subtitleAr: 'المقابل في Windows و UNIX، ونوعين الـ IPC',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Family', 'النوع'),
        t('Windows', 'Windows'),
        t('UNIX / POSIX', 'UNIX / POSIX'),
        t('Core Operations', 'بتعمل إيه'),
      ],
      rows: [
        [
          t('**Process control**', '**Process control**'),
          raw('`CreateProcess()` · `ExitProcess()` · `WaitForSingleObject()`'),
          raw('`fork()` · `exit()` · `wait()`'),
          t('create, terminate, load, execute, wait, allocate memory, locks, debugger', 'إنشاء وإنهاء و load و execute و wait، حجز memory، و locks و debugger'),
        ],
        [
          t('**File manipulation**', '**File manipulation**'),
          raw('`CreateFile()` · `ReadFile()` · `WriteFile()` · `CloseHandle()`'),
          raw('`open()` · `read()` · `write()` · `close()`'),
          t('create, delete, open, close, read, write, reposition, attributes', 'إنشاء ومسح وفتح وقفل وقراءة وكتابة و reposition و attributes'),
        ],
        [
          t('**Device manipulation**', '**Device manipulation**'),
          raw('`SetConsoleMode()` · `ReadConsole()` · `WriteConsole()`'),
          raw('`ioctl()` · `read()` · `write()`'),
          t('request/release device, read, write, reposition, logically attach/detach', 'request/release للـ device، قراءة وكتابة و reposition، و attach/detach'),
        ],
        [
          t('**Information maintenance**', '**Information maintenance**'),
          raw('`GetCurrentProcessID()` · `SetTimer()` · `Sleep()`'),
          raw('`getpid()` · `alarm()` · `sleep()`'),
          t('time/date, system data, process/file/device attributes', 'الوقت والتاريخ، و system data، و attributes الـ process والـ file والـ device'),
        ],
        [
          t('**Communications (IPC)**', '**Communications (IPC)**'),
          raw('`CreatePipe()` · `CreateFileMapping()` · `MapViewOfFile()`'),
          raw('`pipe()` · `shmget()` · `mmap()`'),
          t('message passing (`send`/`receive` to host/process name) or shared memory regions', 'message passing (`send`/`receive`) أو shared memory'),
        ],
        [
          t('**Protection**', '**Protection**'),
          raw('`SetFileSecurity()` · `InitializeSecurityDescriptor()` · `SetSecurityDescriptorGroup()`'),
          raw('`chmod()` · `umask()` · `chown()`'),
          t('get/set permissions, allow/deny user access', 'قراءة وتعديل الـ permissions، والسماح أو المنع للـ users'),
        ],
      ],
    },
    points: [
      t(
        '**Standard C library call flow:** `printf("Greetings")` (user mode) → Standard C library → ==`write()` system call== (kernel mode) → returns to user mode.',
        '**الـ C library:** `printf("Greetings")` بتنادي الـ C library في الـ user mode، والـ library بتنادي ==`write()` system call== وتدخل الـ kernel وترجع.',
      ),
      t(
        '**Two IPC models:** **Message passing** (`send()` / `receive()` messages to host or process name, client to server; packets moved by OS) vs **Shared memory** (create and gain access to shared memory regions).',
        '**نوعين IPC:** **message passing** (`send()` و `receive()` لـ host أو process name، من client لـ server) و **shared memory** (إنشاء مناطق مشتركة والوصول ليها).',
      ),
    ],
  },
  {
    id: 'c2-design-programs',
    title: 'System Programs & OS Design',
    titleAr: 'الـ system programs وتصميم الـ OS',
    subtitle: 'System programs · Goals · Policy vs Mechanism · Languages',
    subtitleAr: 'أنواع الـ system programs · الأهداف · الـ policy والـ mechanism',
    span: 'half',
    tone: 'amber',
    points: [
      t(
        '**System programs:** convenient environment for program development & execution (some simple UIs to syscalls, others complex); define **most users’ view of the OS**, not actual syscalls.',
        '**الـ system programs:** بيئة مريحة لتطوير البرامج وتشغيلها (من واجهات بسيطة لأدوات صعبة)، وهي **اللي معظم الناس شايفاها من الـ OS**.',
      ),
      t(
        '**Categories:** file management · status info (incl. **registry**) · file modification · language support · loading & execution (**loaders**, **linkage editors**) · communications · **background services** (**daemons** — run in **user context**, not kernel). Application programs are not typically part of the OS.',
        '**الأنواع:** file management · status information (**registry**) · file modification · programming-language support · loading & execution (**loaders** و **linkage editors**) · communications · **background services** (الـ **daemons** في الـ **user context**). والـ applications في العادي مش جزء من الـ OS.',
      ),
      t(
        '**Policy vs Mechanism:** ==Policy = WHAT== will be done · ==Mechanism = HOW== to do it (e.g., timer = mechanism; timer duration = policy). Separating them gives ==maximum flexibility== if policy decisions change later.',
        '**Policy و Mechanism:** ==Policy = هنعمل إيه== و==Mechanism = هنعمله إزاي== (الـ timer نفسه mechanism، ومدته policy). وفصلهم بيدّي ==أقصى مرونة (maximum flexibility)==.',
      ),
      t(
        '**Goals & Languages:** User goals vs System goals share **reliable**. Lowest levels in **assembly**, main body in **C**, system programs in **C/C++/PERL/Python/shell scripts** (high-level = easier to **port**, slower; **emulation** runs OS on non-native hardware).',
        '**الأهداف واللغات:** الـ user goals والـ system goals مشتركين في **reliable**. تحت خالص **assembly**، والأساسي **C**، والـ system programs **C/C++/scripts** (الـ high-level أسهل في النقل بس أبطأ، والـ **emulation** لـ hardware مش بتاعه).',
      ),
    ],
  },
  {
    id: 'c2-debug-boot',
    title: 'Debugging, SYSGEN & System Boot',
    titleAr: 'الـ debugging والـ SYSGEN والـ boot',
    subtitle: 'Dumps · Profiling · Hardware tuning · Two-step boot',
    subtitleAr: 'الـ dumps والـ profiling · الـ SYSGEN · خطوات الـ boot',
    span: 'half',
    tone: 'lime',
    table: {
      headers: [t('Tool / Term', 'الأداة / المصطلح'), t('Exact Role', 'الدور الدقيق')],
      rows: [
        [
          raw('**Core Dump**'),
          t('Captures **process memory** when an application fails', 'بيحفظ **memory الـ process** لما application يقع'),
        ],
        [
          raw('**Crash Dump**'),
          t('Captures **kernel memory** when the OS crashes', 'بيحفظ **memory الـ kernel** لما الـ OS يقع'),
        ],
        [
          raw('**Profiling & Tuning**'),
          t('Removes bottlenecks; **profiling** = periodic sampling of instruction pointer; metrics via `top` / Task Manager & trace listings', 'بيشيل الـ bottlenecks. الـ **profiling** = عينات من الـ instruction pointer. والأرقام من `top` أو Task Manager والـ trace listings'),
        ],
      ],
    },
    points: [
      t(
        '**SYSGEN (System Generation):** reads the specific hardware configuration of a computer site and builds a **system-specific compiled or tuned kernel** (more efficient code than one generic kernel).',
        '**الـ SYSGEN:** بيقرا تفاصيل الـ hardware ويبني **kernel مخصوص أو متظبط** للجهاز (أكفأ من kernel واحد عام).',
      ),
      t(
        '**System Boot:** power-on starts at a **fixed memory location** → **firmware ROM** → **bootstrap loader** (ROM/EEPROM, never RAM) locates, loads, and starts the kernel. **Two-step boot:** ROM loads a fixed disk **boot block**, which loads the full loader (**GRUB** picks disk/version/options).',
        '**الـ system boot:** **عنوان ثابت** ← **firmware ROM** ← **bootstrap loader** (في ROM/EEPROM) بيلاقي الـ kernel ويحمّله ويشغّله. وفي الخطوتين، الـ ROM بيحمّل **boot block**، وده بيحمّل الـ loader الكامل (زي **GRUB**).',
      ),
    ],
  },
  {
    id: 'c2-structures',
    title: 'OS Structures & Hybrid Systems',
    titleAr: 'الـ OS structures والـ hybrid',
    subtitle: 'Simple → Layered → Microkernel → Modules → Hybrid → Mobile',
    subtitleAr: 'من simple و layered لـ microkernel و modules و hybrid والموبايل',
    span: 'full',
    tone: 'rose',
    table: {
      headers: [
        t('Structure', 'الـ structure'),
        t('Architecture & Key Mechanism', 'الفكرة وبيشتغل إزاي'),
        t('Pros / Cons & Examples', 'المميزات والعيوب والأمثلة'),
      ],
      rows: [
        [
          raw('**Simple (MS-DOS)**'),
          t('Most functionality in minimal space; interfaces & levels not well separated (apps & resident programs bypass to ROM BIOS).', 'أكبر features في أقل مساحة، والمستويات مش مفصولة كويس (البرامج بتوصل للـ ROM BIOS على طول).'),
          t('Tiny & fast, but no protection — one errant app can crash the OS.', 'صغير وسريع، بس مفيش حماية: برنامج واحد غلط يوقّع الـ OS.'),
        ],
        [
          raw('**Traditional UNIX**'),
          t('Two separable parts: **system programs** + one large monolithic **kernel**.', 'جزئين: **system programs** و **kernel** واحد كبير monolithic.'),
          t('Beyond simple, not fully layered; hard to maintain and extend.', 'أحسن من الـ simple ومش layered بالكامل، وصعب في الصيانة والتوسيع.'),
        ],
        [
          raw('**Layered**'),
          t('==Layer 0 = hardware==, ==Layer N = user interface==; each layer interacts downward using only lower layers.', '==Layer 0 = hardware== و==Layer N = user interface==. كل layer بتستخدم اللي تحتها بس.'),
          t('Easy construction & debugging; hard to define layers + call overhead.', 'سهل يتبني ويتعمله debugging، بس صعب نحدد الـ layers وفيه overhead.'),
        ],
        [
          raw('**Microkernel (Mach)**'),
          t('Moves nonessential services from kernel to **user space**; communication via ==message passing==.', 'بينقل الخدمات اللي مش أساسية للـ **user space**، وبتتكلم بـ ==message passing==.'),
          t('Extensible, portable, reliable, secure — but **message-passing performance overhead**.', 'سهل تزوّد عليه و portable و reliable و secure، بس فيه **overhead الـ message passing**.'),
        ],
        [
          raw('**Modules (LKM)**'),
          t('Core kernel + **loadable kernel modules** dynamically loaded over known OO interfaces.', 'core kernel و **loadable kernel modules** بتتحمّل والنظام شغّال، من خلال OO interfaces معروفة.'),
          t('More flexible than layers (any module calls any other) & faster than microkernel (no message passing). Linux & Solaris (7 modules).', 'أمرن من الـ layers (أي module ينادي أي module) وأسرع من الـ microkernel (من غير message passing). زي Linux و Solaris (7 modules).'),
        ],
        [
          raw('**Hybrid & Mobile**'),
          t('Combines models: **Linux/Solaris** (monolithic + LKM), **Windows** (monolithic + microkernel subsystems), **Mac OS X** (Aqua, Cocoa, Mach + BSD, I/O Kit, kexts).', 'بيجمع كذا model: **Linux/Solaris** (monolithic + LKM)، و **Windows** (monolithic + microkernel)، و **Mac OS X** (Aqua و Cocoa و Mach + BSD و I/O Kit و kexts).'),
          raw('**iOS:** `Cocoa Touch → Media → Core Services → Core OS` · **Android:** `App Framework → Libraries + Android Runtime (Core Libraries + Dalvik VM) → modified Linux kernel`'),
        ],
      ],
    },
    traps: [
      t(
        'Do **not** forget **Core Libraries** alongside **Dalvik VM** inside **Android Runtime**, and remember **Layer 0 = hardware**, **Layer N = user interface**.',
        'متنساش **Core Libraries** جنب **Dalvik VM** في الـ **Android Runtime**. وافتكر إن **Layer 0 هي الـ hardware** و **Layer N هي الـ user interface**.',
      ),
    ],
  },
]

export const chapter2HighYieldTraps: LText[] = [
  t(
    '==Resource allocation, accounting, and protection/security== are **system-efficiency** services — NOT user-helpful services.',
    'الـ ==resource allocation== والـ ==accounting== والـ ==protection & security== **لكفاءة النظام**، مش من الخدمات اللي بتساعد المستخدم.',
  ),
  t(
    '**Command interpreter (shell)** gets and executes the next user command (in kernel or as a special program) — it is **not** the API layer.',
    'الـ **command interpreter (shell)** بياخد الـ command اللي بعده وينفّذه (في الـ kernel أو برنامج خاص)، ومش هو الـ API.',
  ),
  t(
    'Programs reach system calls mostly via an **API** (`Win32`, `POSIX`, `Java`); the caller **need know nothing** about kernel implementation; `printf()` calls `write()`.',
    'البرامج بتوصل للـ system calls عن طريق **API** من غير ما تعرف التفاصيل، والـ `printf()` بتنادي `write()`.',
  ),
  t(
    '**Three parameter-passing methods:** **Block/table** (address in register; Linux/Solaris) and **stack** (program pushes, OS pops) have ==no limit==; **registers** can run out.',
    '**3 طرق للـ parameters:** الـ **block/table** (العنوان في register) والـ **stack** (البرنامج push والـ OS pop) ==من غير حد==، والـ **registers** محدودة.',
  ),
  t(
    '`fork()` creates a process and `exit()` terminates it; `exec()` replaces the memory image (neither creates nor terminates).',
    'الـ `fork()` بتنشئ process والـ `exit()` بتنهيها. إنما `exec()` بتغيّر البرنامج جوه process موجودة بس.',
  ),
  t(
    'Message passing uses ==`send()` and `receive()`== (not `read()`/`write()`); **microkernel** modules communicate via **message passing**.',
    'الـ message passing بيستخدم ==`send()` و `receive()`== (مش `read`/`write`). والـ modules في الـ **microkernel** بتتكلم بـ **message passing**.',
  ),
  t(
    '**Policy = WHAT** will be done · **Mechanism = HOW** to do it — separating them achieves ==maximum flexibility== (never swap them!).',
    '**Policy = هنعمل إيه** و **Mechanism = هنعمله إزاي**، وفصلهم بيدّي ==أقصى مرونة (maximum flexibility)==.',
  ),
  t(
    'Layered OS layers **interact downward** (`Layer 0 = HW`, `Layer N = UI`); Linux/Solaris/Windows/Mac OS X are **all Hybrid**; **SYSGEN** configures/builds while **System Boot** loads & starts.',
    'الـ layers **بتتعامل مع اللي تحتها** (`0 = HW` و `N = UI`). والأنظمة الحديثة **hybrid**. والـ **SYSGEN** بيبني ويظبط، والـ **system boot** بيحمّل ويشغّل.',
  ),
]
