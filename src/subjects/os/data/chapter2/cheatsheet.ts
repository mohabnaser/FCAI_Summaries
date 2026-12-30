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
      headers: [t('Family', 'المجموعة'), t('Services (1-User Test)', 'الخدمات (اختبار المستخدم الواحد)')],
      rows: [
        [
          t('**6 User-Helpful** (`U-P-I-F-C-E`)', '**6 بتساعد المستخدم** (`U-P-I-F-C-E`)'),
          t(
            '**U**ser interface · **P**rogram execution · **I**/O operations · **F**ile-system manipulation · **C**ommunications · **E**rror detection',
            'الـ **UI** · تنفيذ البرامج · الـ **I/O** · الملفات · التواصل · اكتشاف الأخطاء',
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
        '**4 UI forms:** **CLI** (typed text commands), **Batch** (commands in files), **GUI** (desktop metaphor, icons, mouse — Xerox PARC 1970s), **Touchscreen** (gestures + virtual keyboard, no mouse).',
        '**4 واجهات:** **CLI** (أوامر نصية)، **Batch** (ملفات أوامر)، **GUI** (أيقونات وماوس — Xerox PARC)، **Touchscreen** (حركات صوابع بدون ماوس).',
      ),
      t(
        '**Command interpreter (Shell):** user-facing OS service that **gets and executes the next user-specified command** (inside kernel OR as a special systems program). External program names require ==no shell modification== to add new commands.',
        '**الـ Shell (command interpreter):** يأخذ الأمر التالي من المستخدم وينفّذه (في الـ kernel أو كبرنامج خاص). ولو الأوامر أسماء برامج خارجية، نضيف أوامر جديدة ==بدون تعديل الـ shell==.',
      ),
    ],
    traps: [
      t(
        'The defining advantage of a **GUI** over a **CLI** is being ==more intuitive and user-friendly== — NOT faster, more portable, or more scriptable.',
        'الميزة الأساسية للـ **GUI** عن الـ **CLI** إنها ==أسهل وأوضح للمستخدم== — مش أسرع ولا أقوى في الـ scripting.',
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
        '**System call:** programming interface to OS services (C/C++), accessed mostly via a high-level **API** (`Win32`, `POSIX`, `Java API`); caller **need know nothing** about kernel implementation.',
        '**الـ system call:** الواجهة البرمجية لخدمات الـ OS، وبنوصلها غالبًا بـ **API** (`Win32` أو `POSIX` أو `Java`)، والـ caller **مش محتاج يعرف تفاصيل التنفيذ**. ',
      ),
      t(
        '**Dispatch flow:** unique **call number** → **system-call interface** indexes kernel table → trap (`1 → 0`) → kernel runs → return (`0 → 1`).',
        '**مسار التنفيذ:** رقم call فريد ← الـ **system-call interface** يبحث في الجدول ← trap (`1 → 0`) ← الـ kernel ينفّذ ← رجوع (`0 → 1`).',
      ),
      t(
        '**POSIX `read(fd, buf, count)` (`<unistd.h>`):** returns bytes read (`n > 0`) · `0` at EOF (normal stop) · `−1` on error.',
        '**دالة `read(fd, buf, count)` (`<unistd.h>`):** ترجّع عدد الـ bytes (`n > 0`) · `0` عند نهاية الملف EOF · `−1` عند خطأ.',
      ),
    ],
    table: {
      headers: [t('Method', 'الطريقة'), t('How Parameters Pass', 'آلية التمرير'), t('Limit', 'الحد')],
      rows: [
        [
          raw('**1 · Registers**'),
          t('Placed directly in CPU registers — simplest method', 'مباشرة في الـ CPU registers (أبسط طريقة)'),
          t('Limited by register count', 'محدودة بعدد الـ registers'),
        ],
        [
          raw('**2 · Block / Table**'),
          t('Stored in memory block; ==only its address== goes in a register (**Linux, Solaris**)', 'في block بالـ memory، و==عنوانه بس== في register (**Linux و Solaris**)'),
          t('==No limit==', '==بلا حد=='),
        ],
        [
          raw('**3 · Stack**'),
          t('==Program pushes== onto stack; ==OS pops== off stack', '==البرنامج يعمل push== و==الـ OS يعمل pop=='),
          t('==No limit==', '==بلا حد=='),
        ],
      ],
    },
    traps: [
      t(
        'In **Block/Table**, ONLY the **memory address** travels in a register (never the table itself); in **Stack**, **program pushes** and **OS pops**.',
        'في الـ **block/table** اللي بيتحط في الـ register هو **العنوان بس**؛ وفي الـ **stack**، **البرنامج push** و**الـ OS pop**.',
      ),
    ],
  },
  {
    id: 'c2-syscall-types',
    title: 'Six System-Call Families — Windows vs UNIX',
    titleAr: 'العائلات الست للـ system calls: Windows و UNIX',
    subtitle: 'Exact API / syscall mapping + two IPC models',
    subtitleAr: 'المقابل في Windows و UNIX + نموذجا الـ IPC',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Family', 'العائلة'),
        t('Windows', 'Windows'),
        t('UNIX / POSIX', 'UNIX / POSIX'),
        t('Core Operations', 'أهم العمليات'),
      ],
      rows: [
        [
          t('**Process control**', '**Process control**'),
          raw('`CreateProcess()` · `ExitProcess()` · `WaitForSingleObject()`'),
          raw('`fork()` · `exit()` · `wait()`'),
          t('create, terminate, load, execute, wait, memory alloc, locks, debugger', 'إنشاء وإنهاء وتحميل وتنفيذ وانتظار، حجز memory، locks و debugger'),
        ],
        [
          t('**File manipulation**', '**File manipulation**'),
          raw('`CreateFile()` · `ReadFile()` · `WriteFile()` · `CloseHandle()`'),
          raw('`open()` · `read()` · `write()` · `close()`'),
          t('create, delete, open, close, read, write, reposition, attributes', 'إنشاء ومسح وفتح وقفل وقراءة وكتابة و reposition والخصائص'),
        ],
        [
          t('**Device manipulation**', '**Device manipulation**'),
          raw('`SetConsoleMode()` · `ReadConsole()` · `WriteConsole()`'),
          raw('`ioctl()` · `read()` · `write()`'),
          t('request/release device, read, write, reposition, attach/detach', 'حجز وتحرير الأجهزة، قراءة وكتابة وتوصيل وفصل منطقي'),
        ],
        [
          t('**Information maintenance**', '**Information maintenance**'),
          raw('`GetCurrentProcessID()` · `SetTimer()` · `Sleep()`'),
          raw('`getpid()` · `alarm()` · `sleep()`'),
          t('time/date, system data, process/file/device attributes', 'الوقت والتاريخ وبيانات النظام وخصائص العمليات والملفات'),
        ],
        [
          t('**Communications (IPC)**', '**Communications (IPC)**'),
          raw('`CreatePipe()` · `CreateFileMapping()` · `MapViewOfFile()`'),
          raw('`pipe()` · `shmget()` · `mmap()`'),
          t('message passing (`send` / `receive`) or shared memory regions', 'message passing (`send` / `receive`) أو shared memory'),
        ],
        [
          t('**Protection**', '**Protection**'),
          raw('`SetFileSecurity()` · `InitializeSecurityDescriptor()` · `SetSecurityDescriptorGroup()`'),
          raw('`chmod()` · `umask()` · `chown()`'),
          t('get/set permissions, allow/deny user access', 'قراءة وتعديل الصلاحيات، والسماح أو المنع للمستخدمين'),
        ],
      ],
    },
    points: [
      t(
        '**Standard C library flow:** `printf()` (user-mode C library) → ==`write()` system call== (kernel mode) → returns to `main()`.',
        '**مكتبة C القياسية:** `printf()` (دالة مكتبة في user mode) ← ==`write()` system call== (في kernel mode) ← رجوع لـ `main()`.',
      ),
      t(
        '**Two IPC models:** **Message passing** (`send()` / `receive()`, carried by OS — works across networks) vs **Shared memory** (create & access shared RAM region directly).',
        '**نموذجا الـ IPC:** **Message passing** (`send()` و `receive()` ينقلها الـ OS وتنفع على الشبكة) مقابل **Shared memory** (منطقة RAM مشتركة مباشرة).',
      ),
    ],
  },
  {
    id: 'c2-design-programs',
    title: 'System Programs & Policy vs Mechanism',
    titleAr: 'الـ system programs وفصل الـ Policy عن الـ Mechanism',
    subtitle: 'User view of OS · Daemons · Maximum flexibility · Languages',
    subtitleAr: 'ما يراه المستخدم · الـ daemons · أقصى مرونة · لغات البناء',
    span: 'half',
    tone: 'amber',
    points: [
      t(
        '**System programs:** convenient environment for program development & execution (thin syscall wrappers to complex tools like compilers); define ==most users’ view of the OS==, not raw syscalls.',
        '**الـ system programs:** بيئة مريحة لتطوير وتشغيل البرامج (من واجهات بسيطة لـ compilers معقدة)، وهي ==اللي معظم المستخدمين شايفينه من الـ OS==.',
      ),
      t(
        '**Daemons & apps:** background services (**daemons**) start at boot yet run in ==user context, NOT kernel context==. Application programs (browsers, games) are not typically part of the OS.',
        '**الـ Daemons والتطبيقات:** الـ **daemons** تبدأ وقت الـ boot بس شغّالة في ==user context مش kernel context==. والتطبيقات (زي المتصفحات) مش جزء من الـ OS.',
      ),
      t(
        '**Policy vs Mechanism:** ==Policy = WHAT== will be done · ==Mechanism = HOW== to do it (timer = mechanism; timer length = policy). Separating them gives ==maximum flexibility== when policies change later.',
        '**Policy و Mechanism:** ==Policy = هنعمل إيه (WHAT)== و==Mechanism = هنعمله إزاي (HOW)== (الـ timer mechanism ومدته policy). وفصلهم بيدّي ==أقصى مرونة==.',
      ),
      t(
        '**Goals & Languages:** User & System goals share **reliable**. Lowest levels = **assembly**; main body = **C** (portable, slightly slower); system programs = **C/C++/scripts**.',
        '**الأهداف واللغات:** المشترك بين الأهداف هو **reliable**. أوطى مستوى **assembly**، قلب النظام **C** (سهل النقل)، والـ system programs بـ **C/C++/scripts**.',
      ),
    ],
    traps: [
      t(
        'Never swap **Policy (WHAT)** and **Mechanism (HOW)**, and remember **daemons** run in **user context**, never kernel context.',
        'أوعى تبدّل **Policy (WHAT)** و**Mechanism (HOW)**، وافتكر إن الـ **daemons** شغّالة في **user context** مش kernel context.',
      ),
    ],
  },
  {
    id: 'c2-debug-boot',
    title: 'Debugging, SYSGEN & System Boot',
    titleAr: 'الـ debugging والـ SYSGEN والـ boot',
    subtitle: 'Dumps · Hardware-specific build · ROM/EEPROM & GRUB boot',
    subtitleAr: 'الـ dumps · بناء الـ kernel · الـ boot من ROM و GRUB',
    span: 'half',
    tone: 'lime',
    table: {
      headers: [t('Term', 'المصطلح'), t('Exact Role', 'الدور الدقيق')],
      rows: [
        [raw('**Core Dump**'), t('Captures **process memory** on application failure', 'يحفظ **memory الـ process** لما تطبيق يقع')],
        [raw('**Crash Dump**'), t('Captures **kernel memory** on OS crash', 'يحفظ **memory الـ kernel** لما الـ OS يقع')],
        [raw('**SYSGEN**'), t('Reads specific hardware config once → **builds a tuned, more efficient kernel**', 'يقرا مواصفات الـ hardware مرة واحدة ← **يبني kernel مخصّص وأكفأ**')],
      ],
    },
    points: [
      t(
        '**System Boot:** power-on jumps to a **fixed memory location** → **firmware ROM** → **bootstrap program / loader** (in **ROM/EEPROM**, never RAM) locates, loads, and starts the kernel.',
        '**الـ System Boot:** يبدأ من **عنوان ثابت** ← **firmware ROM** ← **bootstrap program / loader** (في **ROM/EEPROM** مش RAM) يلاقي الـ kernel ويحمّله ويشغّله.',
      ),
      t(
        '**Two-step boot:** ROM loads a fixed disk **boot block**, which loads a full menu loader like **GRUB** (choose disk, kernel version, options). **Profiling** = periodic sampling of the instruction pointer.',
        '**خطوتين (Two-step):** الـ ROM يحمّل **boot block** ثابت من الـ disk، وهو يحمّل **GRUB** (تختار منه الـ disk والنسخة). والـ **profiling** = عينات دورية من الـ instruction pointer.',
      ),
    ],
    traps: [
      t(
        '**SYSGEN** configures/builds a kernel; **System Boot** loads/starts it. Initial bootstrap code lives in **ROM/EEPROM, NEVER RAM**!',
        '**SYSGEN** بيبني الـ kernel؛ و**System Boot** بيحمّله ويشغّله. وكود الـ bootstrap في **ROM/EEPROM مش RAM أبدًا**!',
      ),
    ],
  },
  {
    id: 'c2-structures',
    title: 'OS Structures & Hybrid Systems',
    titleAr: 'هياكل أنظمة التشغيل (OS Structures) والـ Hybrid',
    subtitle: 'Simple · Traditional UNIX · Layered · Microkernel · Modules · Hybrid',
    subtitleAr: 'مقارنة الهياكل الخمسة + UNIX التقليدي والـ Hybrid',
    span: 'full',
    tone: 'rose',
    table: {
      headers: [
        t('Structure', 'الهيكل'),
        t('Core Architecture & Crossings', 'الفكرة والعبور'),
        t('Trade-off & Examples', 'الميزة / العيب والأمثلة'),
      ],
      rows: [
        [
          raw('**1 · Simple**'),
          t('Most features in least space; weak separation (apps call ROM BIOS directly · `0` protection).', 'أكبر ميزات في أقل مساحة؛ مستويات غير مفصولة (التطبيقات تنادي ROM BIOS مباشرة).'),
          t('Small & fast / unprotected — **MS-DOS**.', 'صغير وسريع / بلا حماية — **MS-DOS**.'),
        ],
        [
          raw('**Traditional UNIX**'),
          t('Two separable parts: **system programs** + one large monolithic **kernel** (`2` crossings).', 'جزئين: **system programs** + **kernel** واحد كبير monolithic (`2` عبور).'),
          t('Beyond simple, not fully layered; hard to maintain — **Original UNIX**.', 'أحسن من الـ simple ومش layered بالكامل — **UNIX الأصلي**.'),
        ],
        [
          raw('**2 · Layered**'),
          t('==Layer 0 = hardware==, ==Layer N = user interface==; layers **interact downward** using lower layers only.', '==Layer 0 = hardware== و==Layer N = user interface==؛ والـ layers **تتفاعل لتحت** فقط.'),
          t('Easy construction & debugging / hard boundaries + layer overhead.', 'سهل البناء والـ debugging / صعب رسم حدوده وفيه overhead.'),
        ],
        [
          raw('**3 · Microkernel**'),
          t('Moves nonessential services to **user space**; talks via ==message passing== (4 msgs = `8` crossings/read).', 'ينقل الخدمات غير الأساسية للـ **user space** وتتواصل بـ ==message passing== (`8` عبور للقراءة).'),
          t('Extensible, portable, reliable, secure / **comm overhead** — **Mach, Darwin**.', 'سهل التوسيع والنقل وآمن / **overhead التواصل** — **Mach و Darwin**.'),
        ],
        [
          raw('**4 · Modules (LKM)**'),
          t('OO core kernel + modules **dynamically loaded into a running kernel** over known interfaces (`2` crossings).', 'core kernel + modules **تتحمّل ديناميكيًا والنظام شغّال** بـ interfaces معروفة (`2` عبور).'),
          t('More flexible than layers (any-to-any calls) & faster than microkernel (no message passing) — **Linux, Solaris**.', 'أمرن من الـ layers وأسرع من الـ microkernel (بلا message passing) — **Linux و Solaris**.'),
        ],
        [
          raw('**5 · Hybrid**'),
          t('Combines multiple models to balance performance, security, and usability.', 'يدمج أكتر من نموذج لتحقيق توازن بين الأداء والأمان وسهولة الاستخدام.'),
          t('==Linux, Solaris, Windows, and Mac OS X are ALL hybrids==.', '==Linux و Solaris و Windows و Mac OS X كلهم hybrid==.'),
        ],
      ],
    },
    points: [
      t(
        '**Mobile stacks:** **iOS** (`Cocoa Touch` → `Media` → `Core Services` → `Core OS`, based on Mac OS X) · **Android** (`App Framework` → `Libraries` + **Android Runtime** [`Core Libraries` + `Dalvik VM`] → modified Linux kernel).',
        '**أنظمة الموبايل:** **iOS** (`Cocoa Touch` ← `Media` ← `Core Services` ← `Core OS`) · **Android** (`App Framework` ← `Libraries` + **Android Runtime** [`Core Libraries` + `Dalvik VM`] ← Linux kernel متعدّل).',
      ),
    ],
    traps: [
      t(
        'Loadable kernel modules **CAN be loaded dynamically into a running OS** (claiming they cannot is **false**!). And layered OS layers **DO interact** downward.',
        'الـ loadable kernel modules **تتحمّل ديناميكيًا والنظام شغّال** (نفي ده **غلط**!). والـ layers في الـ layered OS **بتتفاعل** مع اللي تحتها.',
      ),
    ],
  },
]

export const chapter2HighYieldTraps: LText[] = [
  t(
    '==Resource allocation, accounting, and protection & security== are **system-efficiency** services — NOT user-helpful services.',
    'الـ ==resource allocation== والـ ==accounting== والـ ==protection & security== **لكفاءة النظام**، مش من خدمات مساعدة المستخدم.',
  ),
  t(
    '**Command interpreter (shell)** gets & executes the next user command (not the API); **GUI** beats CLI on being ==intuitive and user-friendly== (not speed or scripting).',
    'الـ **shell** يستلم الأمر التالي وينفّذه (مش الـ API)؛ والـ **GUI** تتفوق بكونها ==سهلة وواضحة== (مش أسرع).',
  ),
  t(
    'Programs use a high-level **API** (`Win32`, `POSIX`, `Java`); callers **need know nothing** about kernel implementation; `printf()` is a C library call invoking `write()`.',
    'البرامج تستخدم **API** والـ caller **مش محتاج يعرف تفاصيل الـ kernel**؛ ودالة `printf()` من مكتبة C وتنادي `write()`.',
  ),
  t(
    '**3 parameter methods:** **Block/table** (ONLY address in register; Linux/Solaris) and **stack** (**program pushes, OS pops**) have ==no limit==; **registers** are limited.',
    '**3 طرق للـ parameters:** **Block/table** (العنوان بس في register؛ Linux/Solaris) و**stack** (**البرنامج push والـ OS pop**) ==بلا حد==؛ والـ **registers** محدودة.',
  ),
  t(
    'UNIX process control: ==`fork()`== creates and ==`exit()`== terminates (`exec()` only replaces program image); message passing uses ==`send()` & `receive()`== (not `read`/`write`).',
    'في UNIX: ==`fork()`== تنشئ و==`exit()`== تنهي (`exec()` تبدّل البرنامج بس)؛ والـ message passing يستخدم ==`send()` و `receive()`==.',
  ),
  t(
    '**System programs** define **most users’ view of the OS** (daemons run in **user context**); **Policy = WHAT**, **Mechanism = HOW** → separation gives ==maximum flexibility==.',
    'الـ **system programs** هي اللي معظم الناس شايفاها من الـ OS (والـ daemons في **user context**)؛ و**Policy = WHAT** و**Mechanism = HOW** ← فصلهم يعطي ==أقصى مرونة==.',
  ),
  t(
    'Layered OS: `Layer 0 = HW`, `Layer N = UI`, layers **interact downward**; **Loadable kernel modules** load into a **running OS**; Linux, Solaris, Windows & Mac OS X are **all Hybrid**.',
    'الـ Layered: `Layer 0 = HW` و`Layer N = UI` وتتفاعل لتحت؛ الـ **Loadable modules** تتحمّل **والنظام شغّال**؛ وLinux وWindows وMac OS X **كلهم Hybrid**.',
  ),
  t(
    '**SYSGEN** builds a hardware-specific kernel once; **System Boot** loads & starts it via the **ROM/EEPROM** bootstrap loader (NEVER RAM!). **Core dump** = process, **Crash dump** = kernel.',
    'الـ **SYSGEN** يبني kernel للجهاز؛ والـ **System Boot** يحمّله بـ bootstrap في **ROM/EEPROM** (مش RAM!). و**Core dump** للـ process و**Crash dump** للـ kernel.',
  ),
]
