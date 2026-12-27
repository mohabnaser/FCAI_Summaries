import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 2: system calls, APIs, file copy sequence, read() API, implementation, parameter passing. */
export const systemCalls: Section = {
  id: 'c2-system-calls',
  chapterId: 'chapter-2',
  order: 2,
  kicker: 'Lesson 02',
  title: 'System Calls, APIs & Parameter Passing',
  shortTitle: 'System Calls & API',
  tldr: t('A **system call** is the programming interface to OS services, mostly accessed via a high-level ==API== (Win32, POSIX, Java) so callers **need know nothing** about kernel implementation. Each call maps by number in a kernel table across a dual-mode trap (`1 → 0 → 1`), and parameters pass via **three general methods**: **registers**, a **memory block/table** (Linux, Solaris), or the **stack**.', 'الـ **system call** هي الواجهة البرمجية لخدمات الـ OS، وغالبًا بنوصلها من خلال ==API== (Win32 أو POSIX أو Java)، فالمبرمج **مش محتاج يعرف هي متنفّذة إزاي من جوه**. كل call ليها رقم في جدول الـ kernel وبندخلها بـ trap (`1 → 0 → 1`). والـ parameters بتتبعت بـ **3 طرق عامة**: **registers** أو **block/table في الـ memory** (Linux و Solaris) أو **stack**.'),
  summary: t('How user programs request OS services through APIs, how a file copy expands into a sequence of system calls, how the kernel dispatches calls by number, and the three general parameter-passing methods.', 'البرامج بتطلب خدمات الـ OS إزاي عن طريق الـ APIs، وإزاي نسخ file واحد بيبقى سلسلة system calls، والـ kernel بينفّذ كل call برقمها إزاي، والـ 3 طرق لتمرير الـ parameters.'),
  estimatedMinutes: 15,
  quizId: 'quiz-c2-system-calls',
  blocks: [
    part(
      t('System calls and APIs', 'الـ system calls والـ APIs'),
      t('A user program is not allowed to touch the hardware directly, so when it needs a file or the screen it must ask the kernel. That request is a **system call**. Programmers usually do not write it themselves: they call a ready function from an **API** (a set of documented functions such as `read()`), and that function makes the system call.', 'برنامج المستخدم ممنوع يلمس الـ hardware مباشرة، فلما يحتاج file أو الشاشة لازم يطلب من الـ kernel. الطلب ده اسمه **system call**. والمبرمج غالبًا مبيكتبوش بنفسه: بينادي function جاهزة من **API** (مجموعة functions موثّقة زي `read()`)، والـ function دي هي اللي بتعمل الـ system call.'),
    ),
    {
      kind: 'definition',
      term: 'System call',
      definition: t('The ==programming interface to the services provided by the OS==, allowing user-level processes to request OS services. Typically written in a high-level language (C or C++).', '==الواجهة البرمجية للخدمات اللي الـ OS بيقدّمها==. برامج المستخدم بتطلب بيها خدمات الـ OS، وغالبًا مكتوبة بـ high-level language (C أو C++).'),
      detail: t('System calls are **mostly accessed by programs via a high-level ==Application Programming Interface (API)==** rather than direct system call use.', 'البرامج بتوصل للـ system calls غالبًا عن طريق ==API== مش مباشرة.'),
      trap: t('Programs rarely invoke raw system calls directly — they call a high-level ==API== (Win32, POSIX, or Java) for portability and simplicity.', 'البرامج نادرًا ما بتنادي الـ system calls بنفسها. بتستخدم ==API== (Win32 أو POSIX أو Java) عشان أبسط وتشتغل على كذا نظام.'),
    },
    {
      kind: 'cards',
      title: t('The three most common APIs', 'أشهر 3 APIs'),
      columns: 3,
      items: [
        {
          icon: 'monitor',
          tag: 'Windows',
          title: 'Win32 API',
          body: t('Standard API for **Windows** systems.', 'الـ API بتاعة **Windows**.'),
          tone: 'cyan',
        },
        {
          icon: 'terminal',
          tag: 'POSIX-based',
          title: 'POSIX API',
          body: t('For POSIX-based systems — virtually all versions of **UNIX, Linux, and Mac OS X**.', 'للأنظمة اللي ماشية على POSIX: تقريبًا كل نسخ **UNIX و Linux و Mac OS X**.'),
          tone: 'teal',
        },
        {
          icon: 'code',
          tag: 'JVM',
          title: 'Java API',
          body: t('For programs running on the **Java Virtual Machine (JVM)**.', 'للبرامج اللي بتشتغل على الـ **Java Virtual Machine (JVM)**.'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'versus',
      title: t('Why use APIs rather than direct system calls?', 'ليه بنستخدم API مش system calls مباشرة؟'),
      left: { title: 'High-level API', icon: 'code', tone: 'teal', tagline: t('Standard practice', 'الطريقة العادية') },
      right: { title: 'Direct system call', icon: 'chip', tone: 'rose', tagline: t('Rarely used directly', 'نادرًا ما بنستخدمها مباشرة') },
      rows: [
        {
          aspect: t('Portability', 'الـ portability'),
          left: t('Same source code compiles on any OS supporting that API', 'نفس الـ code يتعمله compile على أي نظام بيدعم نفس الـ API'),
          right: t('Tied to one kernel’s call numbers and conventions', 'مربوط بأرقام وتفاصيل kernel واحد'),
        },
        {
          aspect: t('Simplicity', 'البساطة'),
          left: t('Clean, documented functions (e.g., `read()`)', 'functions واضحة وموثّقة زي `read()`'),
          right: t('More complex and error-prone to invoke', 'أصعب وسهل تغلط فيها'),
        },
        {
          aspect: t('Hidden details', 'التفاصيل المستخبية'),
          left: t('**Run-time support libraries** (with the compiler) hide low-level OS interface details', 'الـ **run-time support libraries** اللي جاية مع الـ compiler بتخبّي تفاصيل الـ OS interface'),
          right: t('Programmer must manage low-level kernel details manually', 'المبرمج لازم يتعامل مع تفاصيل الـ kernel بنفسه'),
        },
      ],
    },

    part(
      t('File copy sequence & read() API', 'خطوات نسخ file، ومثال على read()'),
      t('Every time a program reads a name, prints a line, or opens, reads, writes or closes a file, that is a separate system call. So even copying one small file needs many of them, and the read and write calls repeat for every piece of the file. **EOF** (end of file) means there is nothing left to read. The `read()` example then shows what one API function looks like.', 'كل مرة البرنامج يقرا اسم، أو يطبع سطر، أو يفتح أو يقرا أو يكتب أو يقفل file، دي system call لوحدها. فحتى نسخ file صغير محتاج calls كتير، والـ read والـ write بيتكرروا مع كل جزء من الـ file. والـ **EOF** (end of file) يعني مفيش حاجة فاضلة تتقرا. وبعدها مثال `read()` بيوريك شكل function واحدة من الـ API.'),
    ),
    {
      kind: 'flow',
      title: t('File copy in four stages', 'نسخ file في 4 مراحل'),
      steps: [
        {
          icon: 'keyboard',
          label: '1. Acquire names',
          detail: t('Write prompts to screen and accept input & output file names.', 'نكتب رسايل على الشاشة وناخد اسم الـ input file والـ output file.'),
          tone: 'cyan',
        },
        {
          icon: 'folder',
          label: '2. Open & create',
          detail: t('Open input file (abort if missing); create output file (abort if it already exists).', 'نفتح الـ input file (لو مش موجود نعمل abort)، وننشئ الـ output file (لو موجود أصلًا نعمل abort).'),
          tone: 'violet',
        },
        {
          icon: 'repeat',
          label: '3. Read / write loop',
          detail: t('Loop: read from input file and write to output file **until `read()` returns 0**, which means end of file (EOF). The lecture figure words this as “until read fails”.', 'نلف: نقرا من الـ input file ونكتب في الـ output file **لحد ما `read()` ترجّع 0**، يعني الـ file خلص (EOF). رسمة المحاضرة كاتباها "until read fails".'),
          tone: 'amber',
        },
        {
          icon: 'check',
          label: '4. Close & exit',
          detail: t('Close output file, write completion message to screen, and **terminate normally**.', 'نقفل الـ output file، ونكتب رسالة إننا خلصنا، و**ننهي البرنامج عادي**.'),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'file-copy-syscalls',
      title: t('Interactive file-copy system-call trace', 'اتفرج على نسخ file بالـ system calls'),
      caption: t('Compare a normal copy against missing-input and existing-output aborts to see every individual call to the OS.', 'قارن بين النسخ العادي وحالات الـ abort: لو الـ source مش موجود، أو الـ destination موجود أصلًا.'),
    },
    {
      kind: 'code',
      title: 'man read — standard UNIX / Linux API',
      language: 'c',
      code: `#include <unistd.h>

ssize_t   read(int fd, void *buf, size_t count);
// return    function
// value     name      ─────── parameters ───────`,
      caption: t('Shown by `man read` on UNIX/Linux. Requires `<unistd.h>` (defines `ssize_t` and `size_t`). Parameters: `fd` = file descriptor, `buf` = destination buffer, `count` = **maximum** bytes to read.', 'بتطلعلك لما تكتب `man read` في UNIX/Linux. محتاجة `<unistd.h>` عشان `ssize_t` و `size_t`. الـ `fd` هو الـ file descriptor، والـ `buf` المكان اللي الـ data هتتحط فيه، والـ `count` أقصى عدد bytes.'),
    },
    {
      kind: 'stats',
      title: t('Return values of read()', 'read() بترجّع إيه'),
      items: [
        { value: 'n > 0', label: t('Success: number of bytes actually read', 'نجحت: عدد الـ bytes اللي اتقرت فعلًا'), icon: 'check', tone: 'teal' },
        { value: '0', label: t('End of file (EOF)', 'وصلنا لآخر الـ file (EOF)'), icon: 'file', tone: 'amber' },
        { value: '−1', label: t('An error occurred', 'حصل خطأ (error)'), icon: 'alert', tone: 'rose' },
      ],
    },

    part(
      t('System-call implementation & dual-mode trap', 'الـ system call بتتنفّذ إزاي والـ dual-mode trap'),
      t('From Chapter 1: user code runs with mode bit `1` and the kernel with mode bit `0`, and a **trap** is the software signal that moves the CPU into the kernel. The kernel has many services, so each system call has a **number**, and a table inside the kernel gives the code for that number. The mode bit goes `1 → 0` on entry and `0 → 1` on return.', 'من Chapter 1: الـ user code بيشتغل والـ mode bit بـ `1`، والـ kernel بـ `0`، والـ **trap** إشارة من الـ software بتدخّل الـ CPU على الـ kernel. الـ kernel عنده خدمات كتير، فكل system call ليها **رقم**، وفيه جدول جوه الـ kernel بيقول الرقم ده الـ code بتاعه فين. الـ mode bit بيبقى `1 → 0` وإحنا داخلين، و`0 → 1` وإحنا راجعين.'),
    ),
    {
      kind: 'flow',
      title: t('From API call to kernel execution and back', 'من الـ API للـ kernel والرجوع'),
      steps: [
        {
          icon: 'list',
          label: '1. Call number',
          detail: t('Typically **a unique number is associated with each system call** (e.g., index `i` for `open()`).', 'في العادي **كل system call ليها رقم** (زي `i` لـ `open()`).'),
          tone: 'violet',
        },
        {
          icon: 'shield',
          label: '2. Trap (1 → 0) & table',
          detail: t('Software trap switches ==mode bit `1 → 0`== (user → kernel); the **system-call interface** indexes into its kernel table using that number.', 'الـ trap بيغيّر ==الـ mode bit من `1 → 0`== (من user لـ kernel)، والـ **system-call interface** بيدوّر بالرقم في الجدول.'),
          tone: 'cyan',
        },
        {
          icon: 'chip',
          label: '3. Kernel execution',
          detail: t('**Invokes the intended system call** implementation inside the OS kernel.', '**بيشغّل الـ system call المطلوبة** جوه الـ kernel.'),
          tone: 'amber',
        },
        {
          icon: 'refresh',
          label: '4. Return (0 → 1)',
          detail: t('**Returns status and return values** and restores ==mode bit `0 → 1`== back to user mode.', '**بيرجّع الـ status والـ return values** ويرجّع ==الـ mode bit من `0 → 1`==.'),
          tone: 'teal',
        },
      ],
      caption: t('==The caller need know nothing about how the system call is implemented== — just obey the API and understand what the OS will do as a result. Run-time support libraries included with the compiler hide the interface details.', '==اللي بينادي مش محتاج يعرف أي حاجة عن تنفيذ الـ system call من جوه==. كفاية يمشي على الـ API ويفهم الـ OS هيعمل إيه، والـ run-time library بتخبّي الباقي.'),
    },
    {
      kind: 'visual',
      id: 'system-call-flow',
      title: t('API → system-call interface → kernel', 'الطريق: `API → system-call interface → kernel`'),
      caption: t('Step through `open()` (and preview the C-library `printf()` → `write()` flow covered in Lesson 03) across the user/kernel boundary.', 'امشي مع `open()` (وفيه كمان `printf()` → `write()` اللي هنشرحها في Lesson 3) وهي بتعدّي من الـ user mode للـ kernel mode.'),
    },

    part(
      t('Three general methods for passing parameters', 'الـ 3 طرق العامة لتمرير الـ parameters'),
      t('Knowing the call number is often not enough: `read()` also needs to know which file, where to put the data and how many bytes. These values are the **parameters**. Operating systems use **three general methods** to pass them to the kernel. A **register** is a small storage inside the CPU, and a **stack** is a memory area where you add on top (**push**) and take from the top (**pop**).', 'رقم الـ call لوحده غالبًا مش كفاية: `read()` مثلًا محتاجة تعرف أنهي file، وتحط الـ data فين، وتقرا كام byte. القيم دي هي الـ **parameters**. وأنظمة التشغيل عندها **3 طرق عامة** توصّلهم للـ kernel. الـ **register** مكان تخزين صغير جوه الـ CPU، والـ **stack** جزء من الـ memory بتحط فوقه (**push**) وتاخد من فوقه (**pop**).'),
    ),
    {
      kind: 'table',
      caption: t('Three general methods for passing system-call parameters', 'الـ 3 طرق لتمرير الـ parameters'),
      headers: [
        t('Method', 'الطريقة'),
        t('Mechanism', 'بتشتغل إزاي'),
        t('Limit', 'الحد'),
        t('OS / Note', 'مين بيستخدمها'),
      ],
      rows: [
        [
          t('1. Registers', '1. Registers'),
          t('Pass parameters directly in CPU registers (**simplest method**)', 'الـ parameters بتتحط مباشرة في الـ CPU registers (**أبسط طريقة**)'),
          t('**Limited** — there may be more parameters than available registers', '**محدودة**: ممكن الـ parameters تبقى أكتر من الـ registers'),
          t('Fastest for calls with few parameters', 'سريعة لما الـ parameters قليلة'),
        ],
        [
          t('2. Block / table in memory', '2. Block / table في الـ memory'),
          t('Store parameters in a memory block/table; pass **only the block address** in a register (e.g., `load address X`, `system call 13`)', 'الـ parameters بتتحط في block أو table في الـ memory، وبنبعت **عنوان الـ block بس** في register'),
          t('==No limit== on number or length of parameters', '==مفيش حد== لعدد أو طول الـ parameters'),
          t('Used by ==Linux & Solaris==', 'مستخدمة في ==Linux و Solaris=='),
        ],
        [
          t('3. Stack', '3. Stack'),
          t('Parameters are ==pushed onto the stack by the program== and ==popped off by the OS==', '==البرنامج بيعمل push== للـ parameters على الـ stack، و==الـ OS بيعمل pop=='),
          t('==No limit== on number or length of parameters', '==مفيش حد== لعدد أو طول الـ parameters'),
          t('Flexible for variable arguments', 'كويسة لما عدد الـ parameters بيتغير'),
        ],
      ],
      trap: t('Keep two details exact: (1) In **block/table**, ONLY the ==block address== travels in a register — not the table itself. (2) In **stack**, the ==program pushes== and the ==OS pops==. Both block and stack impose **no limit** on parameter count or length.', 'خد بالك من حاجتين: (1) في الـ **block/table**، اللي بيتحط في الـ register هو ==عنوان الـ block بس==. (2) في الـ **stack**، ==البرنامج بيعمل push== و==الـ OS بيعمل pop==. والطريقتين دول **مفيهمش حد** لعدد أو طول الـ parameters.'),
    },
    {
      kind: 'visual',
      id: 'parameter-passing',
      title: t('Parameter passing simulator (“system call 13”)', 'جرّب تمرير الـ parameters (مثال `system call 13`)'),
      caption: t('Slide the parameter count upward to see registers overflow while block/table and stack keep scaling without limit.', 'زوّد عدد الـ parameters وشوف الـ registers وهي بتتملي، والـ block والـ stack مكمّلين عادي.'),
    },
    {
      kind: 'recap',
      items: [
        t('System call = programming interface to OS services (usually C/C++), accessed mostly via an **API** (Win32, POSIX, Java).', 'الـ system call = الواجهة البرمجية لخدمات الـ OS، وغالبًا بنوصلها بـ **API** (Win32 أو POSIX أو Java).'),
        t('`read(fd, buf, count)` (`man read`, `<unistd.h>`) returns `n > 0` (bytes read), `0` (EOF), or `−1` (error).', '`read(fd, buf, count)` محتاجة `<unistd.h>`، وبترجّع `n > 0` (عدد الـ bytes) أو `0` (EOF) أو `−1` (error).'),
        t('Each call has a unique number; the **system-call interface** indexes a kernel table across a dual-mode trap (`1 → 0 → 1`), and the caller **need know nothing** about kernel implementation.', 'كل call ليها رقم، والـ system-call interface بيدوّر بيه في جدول الـ kernel بعد الـ trap (`1 → 0 → 1`)، والمبرمج مش محتاج يعرف التفاصيل.'),
        t('**Three general parameter-passing methods:** **registers** (simplest, limited), **block/table** (address in register; Linux/Solaris), **stack** (program pushes, OS pops) — block & stack have **no limit**.', '**3 طرق عامة لتمرير الـ parameters:** registers (محدودة)، و block/table (العنوان في register، Linux/Solaris)، و stack (البرنامج push والـ OS pop). وآخر اتنين من غير حد.'),
      ],
    },
  ],
  keyTerms: [
    {
      term: 'System call',
      definition: t('Programming interface to the services provided by the operating system.', 'الواجهة البرمجية للخدمات اللي الـ OS بيقدّمها.'),
    },
    {
      term: 'API',
      definition: t('High-level Application Programming Interface (Win32, POSIX, Java) programs call instead of raw system calls.', 'functions جاهزة (Win32 أو POSIX أو Java) البرامج بتستخدمها بدل الـ system calls مباشرة.'),
    },
    {
      term: 'POSIX',
      definition: t('Standard API for virtually all versions of UNIX, Linux, and Mac OS X.', 'الـ API بتاعة تقريبًا كل نسخ UNIX و Linux و Mac OS X.'),
    },
    {
      term: 'System-call interface',
      definition: t('Maintains an indexed table of call numbers, invokes the kernel handler, and returns status and values.', 'عنده جدول بأرقام الـ calls، بينادي الـ call في الـ kernel ويرجّع الـ status والقيم.'),
    },
    {
      term: 'Parameter block',
      definition: t('Memory block/table holding parameters whose address is passed in a register (Linux, Solaris).', 'block أو table في الـ memory فيها الـ parameters، وعنوانها بس اللي في register (Linux و Solaris).'),
    },
  ],
}
