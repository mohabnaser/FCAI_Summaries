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
    table: {
      headers: [t('Family', 'المجموعة'), t('Services (Mnemonic)', 'الخدمات')],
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
        '**4 UI forms:** **CLI** (direct text commands), **Batch** (commands & directives stored in files and executed together), **GUI** (intuitive, user-friendly desktop metaphor, icons, mouse — Xerox PARC 1970s), **Touchscreen** (gestures & virtual keyboard, no mouse).',
        '**4 واجهات:** **CLI** (أوامر نصية)، **Batch** (ملفات أوامر تُنفّذ دُفعة واحدة)، **GUI** (واجهة رسومية سهلة وبديهية من Xerox PARC)، و**Touchscreen** (إيماءات وكيبورد افتراضي بدون ماوس).',
      ),
      t(
        '**Command interpreter (Shell):** user-facing OS service that gets and executes the next user command (inside kernel or as a special systems program). If commands are **program names**, adding features requires ==no shell modification==.',
        '**الـ Shell (Command interpreter):** خدمة مستخدم تستقبل الأمر التالي وتنفّذه (في الـ kernel أو كبرنامج خاص). ولو كانت الأوامر **أسماء برامج**، فإضافة أمر جديد لا تحتاج ==تعديل الـ shell==.',
      ),
      t(
        '**Desktop OS mix:** Windows = GUI + CLI · Mac OS X = Aqua GUI + UNIX kernel/shell · Linux/UNIX = CLI + optional GUI (CDE, KDE, GNOME).',
        '**دمج الواجهات:** Windows (GUI مع CLI) · Mac OS X (واجهة Aqua فوق UNIX kernel) · Linux (CLI مع GUI اختياري: CDE/KDE/GNOME).',
      ),
    ],
  },
  {
    id: 'c2-system-calls',
    title: 'System Calls, API & Parameter Passing',
    titleAr: 'نداءات النظام والـ API وتمرير المعاملات',
    subtitle: 'Kernel doorway · Trap flow · 3 general parameter methods',
    subtitleAr: 'بوابة الـ kernel · آلية الـ trap · طرق تمرير الـ parameters الـ 3',
    span: 'half',
    tone: 'violet',
    points: [
      t(
        '**System call:** programming interface to OS services (typically C/C++). Accessed mostly via a high-level **API** (`Win32`, `POSIX`, `Java API`); caller **need know nothing** about kernel implementation.',
        '**الـ System call:** الواجهة البرمجية لخدمات الـ OS، وتُستخدم غالبًا عبر **API** (`Win32` أو `POSIX` أو `Java`) دون حاجة المبرمج لمعرفة تفاصيل التنفيذ الداخلي.',
      ),
      t(
        '**Dispatch flow:** each syscall has a unique **number**; the **system-call interface** indexes a kernel table, traps to kernel mode (`1 → 0`), runs the kernel service, returns status/values, and restores user mode (`0 → 1`).',
        '**آلية التنفيذ:** لكل syscall رقم فريد؛ الـ **system-call interface** يفهرس جدول الـ kernel ويعمل trap لـ kernel mode (`1 → 0`) ثم يرجّع الحالة والقيمة لـ user mode (`0 → 1`).',
      ),
      t(
        '**POSIX `read(fd, buf, count)` (`man read`, `<unistd.h>`):** returns bytes read (`> 0`) · `0` at EOF · `−1` on error.',
        '**دالة `read(fd, buf, count)`:** ترجّع عدد الـ bytes المقروءة (`> 0`) · `0` عند نهاية الملف · `−1` عند الخطأ.',
      ),
    ],
    table: {
      headers: [t('Method', 'الطريقة'), t('How Parameters Pass', 'آلية التمرير'), t('Limit', 'الحد الأقصى')],
      rows: [
        [
          raw('**Registers**'),
          t('Placed directly in CPU registers — simplest & fastest', 'مباشرة في الـ CPU registers — الأبسط والأسرع'),
          t('Limited by register count', 'محدودة بعدد الـ registers'),
        ],
        [
          raw('**Block / Table**'),
          t('Stored in a memory block; ==only its address== goes in a register (Linux, Solaris)', 'تُخزَّن في block بالذاكرة و==عنوانه فقط== في register (Linux وSolaris)'),
          t('==No limit==', '==بلا حد=='),
        ],
        [
          raw('**Stack**'),
          t('==Pushed== onto stack by program, ==popped== off by OS', 'البرنامج يعملها ==push== والـ OS يعملها ==pop=='),
          t('==No limit==', '==بلا حد=='),
        ],
      ],
    },
    traps: [
      t(
        'In **Block/Table**, the register carries ONLY the **memory address** of the block, never the table itself.',
        'في طريقة **Block/Table**، الـ register يحمل **عنوان الـ block في الذاكرة فقط** وليس الجدول نفسه.',
      ),
    ],
  },
  {
    id: 'c2-syscall-types',
    title: 'Six System-Call Families — Windows vs UNIX',
    titleAr: 'فئات الـ System Calls الست — Windows مقابل UNIX',
    subtitle: 'Exact API / syscall mapping + IPC models',
    subtitleAr: 'المقابلات الرسمية بين Windows وUNIX مع نموذجي التواصل',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Family', 'الفئة'),
        t('Windows', 'نظام Windows'),
        t('UNIX / POSIX', 'نظام UNIX / POSIX'),
        t('Core Operations', 'العمليات الأساسية'),
      ],
      rows: [
        [
          t('**Process control**', '**التحكم بالعمليات**'),
          raw('`CreateProcess()` · `ExitProcess()` · `WaitForSingleObject()`'),
          raw('`fork()` · `exit()` · `wait()`'),
          t('create, terminate, load, execute, wait, allocate memory, locks, debugger', 'إنشاء، إنهاء، تحميل، تنفيذ، انتظار، حجز ذاكرة، locks، debugger'),
        ],
        [
          t('**File manipulation**', '**إدارة الملفات**'),
          raw('`CreateFile()` · `ReadFile()` · `WriteFile()` · `CloseHandle()`'),
          raw('`open()` · `read()` · `write()` · `close()`'),
          t('create, delete, open, close, read, write, reposition, attributes', 'إنشاء، حذف، فتح، إغلاق، قراءة، كتابة، تحريك المؤشر، خصائص'),
        ],
        [
          t('**Device manipulation**', '**إدارة الأجهزة**'),
          raw('`SetConsoleMode()` · `ReadConsole()` · `WriteConsole()`'),
          raw('`ioctl()` · `read()` · `write()`'),
          t('request/release device, read, write, reposition, logically attach/detach', 'طلب وتحرير الجهاز، القراءة والكتابة، الربط والفصل المنطقي'),
        ],
        [
          t('**Information maintenance**', '**صيانة المعلومات**'),
          raw('`GetCurrentProcessID()` · `SetTimer()` · `Sleep()`'),
          raw('`getpid()` · `alarm()` · `sleep()`'),
          t('time/date, system data, process/file/device attributes', 'الوقت والتاريخ، بيانات النظام، وخصائص العمليات والملفات والأجهزة'),
        ],
        [
          t('**Communications (IPC)**', '**الاتصالات (IPC)**'),
          raw('`CreatePipe()` · `CreateFileMapping()` · `MapViewOfFile()`'),
          raw('`pipe()` · `shmget()` · `mmap()`'),
          t('message passing (`send`/`receive` to host/process name) or shared memory regions', 'تبادل الرسائل (`send`/`receive`) أو مناطق الذاكرة المشتركة'),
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
        '**Standard C library call flow:** `printf("Greetings")` (user mode) → Standard C library → ==`write()` system call== (kernel mode) → returns to user mode.',
        '**مسار مكتبة C:** `printf("Greetings")` تنادي مكتبة C في user mode، وهي تستدعي ==`write()` system call== للانتقال للـ kernel والرجوع.',
      ),
      t(
        '**Two IPC models:** **Message passing** (`send()` / `receive()` messages to host or process name, client to server; packets moved by OS) vs **Shared memory** (create and gain access to shared memory regions).',
        '**نموذجا الـ IPC:** **Message passing** (`send()` و`receive()` لاسم host أو process من client لـ server) مقابل **Shared memory** (إنشاء والوصول لمناطق ذاكرة مشتركة).',
      ),
    ],
  },
  {
    id: 'c2-design-programs',
    title: 'System Programs & OS Design',
    titleAr: 'برامج النظام وتصميم نظام التشغيل',
    subtitle: 'System programs · Goals · Policy vs Mechanism · Languages',
    subtitleAr: 'فئات برامج النظام · الأهداف · الفصل بين Policy وMechanism',
    span: 'half',
    tone: 'amber',
    points: [
      t(
        '**System programs:** convenient environment for program development & execution (some simple UIs to syscalls, others complex); define **most users’ view of the OS**, not actual syscalls.',
        '**برامج النظام (System programs):** بيئة مريحة لتطوير وتشغيل البرامج (من واجهات بسيطة لأدوات معقدة) وتشكّل **نظرة أغلب المستخدمين للـ OS**.',
      ),
      t(
        '**Categories:** file management · status info (incl. **registry**) · file modification · language support · loading & execution (**loaders**, **linkage editors**) · communications · **background services** (**daemons** — run in **user context**, not kernel). Application programs are not typically part of the OS.',
        '**الفئات:** إدارة الملفات · معلومات الحالة (**registry**) · تعديل الملفات · دعم اللغات · التحميل والتنفيذ (**loaders** و**linkage editors**) · الاتصالات · **خدمات الخلفية** (**daemons** في **user context**). والتطبيقات ليست عادةً جزءًا من الـ OS.',
      ),
      t(
        '**Policy vs Mechanism:** ==Policy = WHAT== will be done · ==Mechanism = HOW== to do it (e.g., timer = mechanism; timer duration = policy). Separating them gives ==maximum flexibility== if policy decisions change later.',
        '**Policy مقابل Mechanism:** ==Policy = ماذا== يُفعل و==Mechanism = كيف== يُفعل (الـ timer = mechanism؛ مدته = policy) — وفصلهما يمنح ==أقصى مرونة== عند تغيّر السياسات.',
      ),
      t(
        '**Goals & Languages:** User goals vs System goals share **reliable**. Lowest levels in **assembly**, main body in **C**, system programs in **C/C++/PERL/Python/shell scripts** (high-level = easier to **port**, slower; **emulation** runs OS on non-native hardware).',
        '**الأهداف واللغات:** تشترك أهداف المستخدم والنظام في **reliable**. الأدنى **assembly** والأساسي **C** وبرامج النظام **C/C++/scripts** (اللغات العالية أسهل نقلًا وأبطأ، والـ **emulation** لعتاد غير أصلي).',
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
    table: {
      headers: [t('Tool / Term', 'الأداة / المصطلح'), t('Exact Role', 'الدور الدقيق')],
      rows: [
        [
          raw('**Core Dump**'),
          t('Captures **process memory** when an application fails', 'يحفظ **ذاكرة الـ process** عند تعطّل تطبيق'),
        ],
        [
          raw('**Crash Dump**'),
          t('Captures **kernel memory** when the OS crashes', 'يحفظ **ذاكرة الـ kernel** عند تعطّل نظام التشغيل'),
        ],
        [
          raw('**Profiling & Tuning**'),
          t('Removes bottlenecks; **profiling** = periodic sampling of instruction pointer; metrics via `top` / Task Manager & trace listings', 'إزالة الاختناقات؛ **profiling** = عينات دورية من instruction pointer؛ مقاييس عبر `top` أو Task Manager'),
        ],
      ],
    },
    points: [
      t(
        '**SYSGEN (System Generation):** reads the specific hardware configuration of a computer site and builds a **system-specific compiled or tuned kernel** (more efficient code than one generic kernel).',
        '**الـ SYSGEN:** يقرأ مواصفات العتاد المحددة للموقع ويبني **kernel مخصصًا ومضبوطًا** (أكفأ من kernel عام واحد لكل الأجهزة).',
      ),
      t(
        '**System Boot:** power-on starts at a **fixed memory location** → **firmware ROM** → **bootstrap loader** (ROM/EEPROM, never RAM) locates, loads, and starts the kernel. **Two-step boot:** ROM loads a fixed disk **boot block**, which loads the full loader (**GRUB** picks disk/version/options).',
        '**الـ System Boot:** يبدأ من **عنوان ثابت** ← **firmware ROM** ← **bootstrap loader** (في ROM/EEPROM) الذي يعثر على الـ kernel ويحمّله ويشغّله؛ وفي الخطوتين يحمّل الـ ROM الـ **boot block** ليحمّل الـ loader الكامل (مثل **GRUB**).',
      ),
    ],
  },
  {
    id: 'c2-structures',
    title: 'OS Structures & Hybrid Systems',
    titleAr: 'هياكل أنظمة التشغيل والأنظمة الهجينة',
    subtitle: 'Simple → Layered → Microkernel → Modules → Hybrid → Mobile',
    subtitleAr: 'من البسيط والطبقي إلى الـ Microkernel والـ Modules والهجين والموبايل',
    span: 'full',
    tone: 'rose',
    table: {
      headers: [
        t('Structure', 'الهيكل'),
        t('Architecture & Key Mechanism', 'المعمارية والآلية'),
        t('Pros / Cons & Examples', 'المزايا والعيوب والأمثلة'),
      ],
      rows: [
        [
          raw('**Simple (MS-DOS)**'),
          t('Most functionality in minimal space; interfaces & levels not well separated (apps & resident programs bypass to ROM BIOS).', 'أكبر وظائف في أقل مساحة بدون فصل واضح بين المستويات.'),
          t('Tiny & fast, but no protection — one errant app can crash the OS.', 'صغير وسريع، لكن بدون حماية فأي برنامج خاطئ يوقع النظام.'),
        ],
        [
          raw('**Traditional UNIX**'),
          t('Two separable parts: **system programs** + one large monolithic **kernel**.', 'جزآن: **برامج النظام** و**kernel واحد ضخم**.'),
          t('Beyond simple, not fully layered; hard to maintain and extend.', 'أفضل من البسيط لكنه صعب الصيانة والتوسيع وليس طبقيًا بالكامل.'),
        ],
        [
          raw('**Layered**'),
          t('==Layer 0 = hardware==, ==Layer N = user interface==; each layer interacts downward using only lower layers.', '==Layer 0 = العتاد== و==Layer N = واجهة المستخدم==؛ كل طبقة تتفاعل مع ما تحتها فقط.'),
          t('Easy construction & debugging; hard to define layers + call overhead.', 'سهل البناء والتصحيح؛ لكنه صعب التقسيم وفيه overhead بين الطبقات.'),
        ],
        [
          raw('**Microkernel (Mach)**'),
          t('Moves nonessential services from kernel to **user space**; communication via ==message passing==.', 'ينقل الخدمات غير الأساسية لـ **user space**، والتواصل عبر ==message passing==.'),
          t('Extensible, portable, reliable, secure — but **message-passing performance overhead**.', 'سهل التوسيع والنقل وآمن وموثوق — لكنه يعاني overhead تبادل الرسائل.'),
        ],
        [
          raw('**Modules (LKM)**'),
          t('Core kernel + **loadable kernel modules** dynamically loaded over known OO interfaces.', 'نواة أساسية مع **modules قابلة للتحميل** ديناميكيًا عبر واجهات كائنية معروفة.'),
          t('More flexible than layers (any module calls any other) & faster than microkernel (no message passing). Linux & Solaris (7 modules).', 'أمرن من الطبقات وأسرع من الـ microkernel (بدون message passing). مثل Linux وSolaris.'),
        ],
        [
          raw('**Hybrid & Mobile**'),
          t('Combines models: **Linux/Solaris** (monolithic + LKM), **Windows** (monolithic + microkernel subsystems), **Mac OS X** (Aqua, Cocoa, Mach + BSD, I/O Kit, kexts).', 'يجمع بين النماذج: **Linux/Solaris** و**Windows** و**Mac OS X** كلها أنظمة هجينة.'),
          raw('**iOS:** `Cocoa Touch → Media → Core Services → Core OS` · **Android:** `App Framework → Libraries + Android Runtime (Core Libraries + Dalvik VM) → modified Linux kernel`'),
        ],
      ],
    },
    traps: [
      t(
        'Do **not** forget **Core Libraries** alongside **Dalvik VM** inside **Android Runtime**, and remember **Layer 0 = hardware**, **Layer N = user interface**.',
        'لا تنسَ وجود **Core Libraries** بجانب **Dalvik VM** داخل **Android Runtime**، وافتكر إن **Layer 0 هي العتاد** و**Layer N هي واجهة المستخدم**.',
      ),
    ],
  },
]

export const chapter2HighYieldTraps: LText[] = [
  t(
    '==Resource allocation, accounting, and protection/security== are **system-efficiency** services — NOT user-helpful services.',
    '==توزيع الموارد والمحاسبة والحماية والأمان== خدمات **لكفاءة النظام** وليست خدمات لمساعدة المستخدم.',
  ),
  t(
    '**Command interpreter (shell)** gets and executes the next user command (in kernel or as a special program) — it is **not** the API layer.',
    'الـ **Command interpreter (shell)** يستقبل الأمر التالي وينفّذه (في الـ kernel أو كبرنامج خاص) وليس هو طبقة الـ API.',
  ),
  t(
    'Programs reach system calls mostly via an **API** (`Win32`, `POSIX`, `Java`); the caller **need know nothing** about kernel implementation; `printf()` calls `write()`.',
    'البرامج تصل للـ system calls عبر **API** دون معرفة تفاصيل التنفيذ الداخلي؛ ودالة `printf()` تستدعي `write()`.',
  ),
  t(
    '**Three parameter-passing methods:** **Block/table** (address in register; Linux/Solaris) and **stack** (program pushes, OS pops) have ==no limit==; **registers** can run out.',
    '**3 طرق لتمرير المعاملات:** **Block/table** (العنوان في register) و**stack** (البرنامج push والـ OS pop) ==بلا حد==، بينما **registers** محدودة.',
  ),
  t(
    '`fork()` creates a process and `exit()` terminates it; `exec()` replaces the memory image (neither creates nor terminates).',
    'دالة `fork()` تنشئ process و`exit()` تنهيها؛ أما `exec()` فتبدّل البرنامج داخل عملية قائمة فقط.',
  ),
  t(
    'Message passing uses ==`send()` and `receive()`== (not `read()`/`write()`); **microkernel** modules communicate via **message passing**.',
    'الـ message passing يستخدم ==`send()` و`receive()`== (وليس `read`/`write`)؛ ووحدات الـ **microkernel** تتواصل بالـ **message passing**.',
  ),
  t(
    '**Policy = WHAT** will be done · **Mechanism = HOW** to do it — separating them achieves ==maximum flexibility== (never swap them!).',
    '**Policy = ماذا** يُفعل و**Mechanism = كيف** يُفعل — وفصلهما يمنح ==أقصى مرونة (maximum flexibility)==.',
  ),
  t(
    'Layered OS layers **interact downward** (`Layer 0 = HW`, `Layer N = UI`); Linux/Solaris/Windows/Mac OS X are **all Hybrid**; **SYSGEN** configures/builds while **System Boot** loads & starts.',
    'طبقات النظام الطبقي **تتفاعل للأسفل** (`0 = HW` و`N = UI`)؛ وكل الأنظمة الحديثة **Hybrid**؛ و**SYSGEN** يخصّص ويبني بينما **System Boot** يحمّل ويشغّل.',
  ),
]
