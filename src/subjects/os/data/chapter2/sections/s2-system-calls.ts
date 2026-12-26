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
  tldr: t(
    'A **system call** is the programming interface to OS services, mostly accessed via a high-level ==API== (Win32, POSIX, Java) so callers **need know nothing** about kernel implementation. Each call maps by number in a kernel table across a dual-mode trap (`1 → 0 → 1`), and parameters pass via **three general methods**: **registers**, a **memory block/table** (Linux, Solaris), or the **stack**.',
    'الـ **system call** هي الواجهة البرمجية لخدمات الـ OS، وتُستخدم غالبًا عبر ==API== عالية المستوى (Win32، POSIX، Java) بحيث **لا يحتاج المبرمج لمعرفة تفاصيل التنفيذ الداخلي**. كل call لها رقم في جدول الـ kernel عبر trap (`1 → 0 → 1`)، والـ parameters تمر عبر **ثلاث طرق عامة**: **registers** أو **block/table في الـ memory** (Linux، Solaris) أو **stack**.',
  ),
  summary: t(
    'How user programs request OS services through APIs, how a file copy expands into a sequence of system calls, how the kernel dispatches calls by number, and the three general parameter-passing methods.',
    'كيف تطلب البرامج خدمات الـ OS عبر الـ APIs، وكيف يتحول نسخ ملف واحد لسلسلة system calls، وكيف ينفّذ الـ kernel كل call برقمها، مع الطرق الثلاث العامة لتمرير الـ parameters.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-c2-system-calls',
  blocks: [
    part(
      t('System calls and APIs', 'الـ System calls والـ APIs'),
      t(
        'Programs request OS services through system calls — usually mediated by a high-level API rather than invoked directly.',
        'البرامج تطلب خدمات الـ OS عبر الـ system calls — وغالبًا من خلال API عالية المستوى بدل الاستدعاء المباشر.',
      ),
    ),
    {
      kind: 'definition',
      term: 'System call',
      definition: t(
        'The ==programming interface to the services provided by the OS==, allowing user-level processes to request OS services. Typically written in a high-level language (C or C++).',
        'هي ==الواجهة البرمجية لخدمات نظام التشغيل== التي تتيح لبرامج المستخدم طلب خدمات الـ OS، وتُكتب عادةً بلغة عالية المستوى (C أو C++).',
      ),
      detail: t(
        'System calls are **mostly accessed by programs via a high-level ==Application Programming Interface (API)==** rather than direct system call use.',
        'البرامج تصل إلى الـ system calls غالبًا عبر ==واجهة برمجة تطبيقات عالية المستوى (API)== بدل استدعاء الـ system call مباشرة.',
      ),
      trap: t(
        'Programs rarely invoke raw system calls directly — they call a high-level ==API== (Win32, POSIX, or Java) for portability and simplicity.',
        'البرامج نادرًا ما تنادي الـ system calls مباشرة؛ بل تعتمد على ==API== عالية المستوى (Win32 أو POSIX أو Java) لسهولة النقل والبساطة.',
      ),
    },
    {
      kind: 'cards',
      title: t('The three most common APIs', 'أشهر ثلاث APIs'),
      columns: 3,
      items: [
        {
          icon: 'monitor',
          tag: 'Windows',
          title: 'Win32 API',
          body: t('Standard API for **Windows** systems.', 'الـ API القياسية لأنظمة **Windows**.'),
          tone: 'cyan',
        },
        {
          icon: 'terminal',
          tag: 'POSIX-based',
          title: 'POSIX API',
          body: t(
            'For POSIX-based systems — virtually all versions of **UNIX, Linux, and Mac OS X**.',
            'للأنظمة المتوافقة مع POSIX — تقريبًا كل نسخ **UNIX وLinux وMac OS X**.',
          ),
          tone: 'teal',
        },
        {
          icon: 'code',
          tag: 'JVM',
          title: 'Java API',
          body: t('For programs running on the **Java Virtual Machine (JVM)**.', 'للبرامج التي تعمل على الـ **Java Virtual Machine (JVM)**.'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'versus',
      title: t('Why use APIs rather than direct system calls?', 'لماذا نستخدم APIs بدل الـ system calls المباشرة؟'),
      left: { title: 'High-level API', icon: 'code', tone: 'teal', tagline: t('Standard practice', 'الطريقة المعتادة') },
      right: { title: 'Direct system call', icon: 'chip', tone: 'rose', tagline: t('Rarely used directly', 'نادر الاستخدام مباشرة') },
      rows: [
        {
          aspect: t('Portability', 'قابلية النقل'),
          left: t('Same source code compiles on any OS supporting that API', 'نفس الكود يعمل على أي نظام تشغيل يدعم نفس الـ API'),
          right: t('Tied to one kernel’s call numbers and conventions', 'مرتبط بأرقام وتفاصيل kernel واحد فقط'),
        },
        {
          aspect: t('Simplicity', 'البساطة'),
          left: t('Clean, documented functions (e.g., `read()`)', 'دوال واضحة وموثّقة مثل `read()`'),
          right: t('More complex and error-prone to invoke', 'أكثر تعقيدًا وعرضة للأخطاء'),
        },
        {
          aspect: t('Hidden details', 'إخفاء التفاصيل'),
          left: t('**Run-time support libraries** (with the compiler) hide low-level OS interface details', '**مكتبات الدعم (run-time libraries)** المصاحبة للـ compiler تخفي تفاصيل واجهة الـ OS'),
          right: t('Programmer must manage low-level kernel details manually', 'المبرمج يضطر لإدارة تفاصيل الـ kernel يدويًا'),
        },
      ],
    },

    part(
      t('File copy sequence & read() API', 'سلسلة نسخ ملف ومثال الـ read() API'),
      t(
        'Even a simple program that copies one file triggers a long sequence of individual system calls — illustrating why APIs hide these steps.',
        'حتى برنامج بسيط ينسخ ملفًا واحدًا ينتج عنه سلسلة طويلة من الـ system calls الفردية — ما يوضّح أهمية الـ API في إخفاء هذه التفاصيل.',
      ),
    ),
    {
      kind: 'flow',
      title: t('File copy in four stages', 'نسخ ملف في أربع مراحل'),
      steps: [
        {
          icon: 'keyboard',
          label: '1. Acquire names',
          detail: t('Write prompts to screen and accept input & output file names.', 'طباعة رسائل الطلب على الشاشة واستقبال اسمي ملفي الإدخال والإخراج.'),
          tone: 'cyan',
        },
        {
          icon: 'folder',
          label: '2. Open & create',
          detail: t('Open input file (abort if missing); create output file (abort if it already exists).', 'فتح ملف الإدخال (إلغاء إن كان مفقودًا)؛ وإنشاء ملف الإخراج (إلغاء إن كان موجودًا).'),
          tone: 'violet',
        },
        {
          icon: 'repeat',
          label: '3. Read / write loop',
          detail: t('Loop: read from input file and write to output file **until read fails** (EOF).', 'حلقة تكرار: قراءة من ملف الإدخال وكتابة في ملف الإخراج **حتى تفشل القراءة** (EOF).'),
          tone: 'amber',
        },
        {
          icon: 'check',
          label: '4. Close & exit',
          detail: t('Close output file, write completion message to screen, and **terminate normally**.', 'إغلاق ملف الإخراج، وطباعة رسالة الاكتمال، ثم **الإنهاء الطبيعي**.'),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'file-copy-syscalls',
      title: t('Interactive file-copy system-call trace', 'تتبّع تفاعلي لنسخ ملف بالـ system calls'),
      caption: t(
        'Compare a normal copy against missing-input and existing-output aborts to see every individual call to the OS.',
        'قارن بين النسخ الطبيعي وحالات التوقف (abort) عند فقدان الملف المصدر أو وجود الملف الهدف.',
      ),
    },
    {
      kind: 'code',
      title: 'man read — standard UNIX / Linux API',
      language: 'c',
      code: `#include <unistd.h>

ssize_t   read(int fd, void *buf, size_t count);
// return    function
// value     name      ─────── parameters ───────`,
      caption: t(
        'Shown by `man read` on UNIX/Linux. Requires `<unistd.h>` (defines `ssize_t` and `size_t`). Parameters: `fd` = file descriptor, `buf` = destination buffer, `count` = **maximum** bytes to read.',
        'يُعرض عبر أمر `man read` في UNIX/Linux، ويحتاج `<unistd.h>` لتعريف `ssize_t` و`size_t`. المعاملات: `fd` معرف الملف، `buf` ذاكرة التخزين، و`count` أقصى عدد bytes للقراءة.',
      ),
    },
    {
      kind: 'stats',
      title: t('Return values of read()', 'القيم الراجعة من read()'),
      items: [
        { value: 'n > 0', label: t('Success: number of bytes actually read', 'نجاح: عدد الـ bytes المقروءة فعليًا'), icon: 'check', tone: 'teal' },
        { value: '0', label: t('End of file (EOF)', 'نهاية الملف (EOF)'), icon: 'file', tone: 'amber' },
        { value: '−1', label: t('An error occurred', 'حدوث خطأ (error)'), icon: 'alert', tone: 'rose' },
      ],
    },

    part(
      t('System-call implementation & dual-mode trap', 'تنفيذ الـ system call والـ dual-mode trap'),
      t(
        'A unique call number, an indexed kernel table, and a controlled mode switch (`1 → 0 → 1`).',
        'رقم فريد لكل call، وجدول مفهرس في الـ kernel، وانتقال آمن في وضع المعالج (`1 → 0 → 1`).',
      ),
    ),
    {
      kind: 'flow',
      title: t('From API call to kernel execution and back', 'من نداء الـ API إلى تنفيذ الـ kernel والرجوع'),
      steps: [
        {
          icon: 'list',
          label: '1. Call number',
          detail: t('Typically **a unique number is associated with each system call** (e.g., index `i` for `open()`).', 'عادةً **يرتبط رقم فريد بكل system call** (مثل الفهرس `i` لدالة `open()`).'),
          tone: 'violet',
        },
        {
          icon: 'shield',
          label: '2. Trap (1 → 0) & table',
          detail: t('Software trap switches ==mode bit `1 → 0`== (user → kernel); the **system-call interface** indexes into its kernel table using that number.', 'الـ trap يحوّل ==الـ mode bit من `1 → 0`== (من user إلى kernel)، ويبحث الـ **system-call interface** بالرقم في الجدول المفهرس.'),
          tone: 'cyan',
        },
        {
          icon: 'chip',
          label: '3. Kernel execution',
          detail: t('**Invokes the intended system call** implementation inside the OS kernel.', '**يستدعي تنفيذ الـ system call المطلوبة** داخل الـ kernel.'),
          tone: 'amber',
        },
        {
          icon: 'refresh',
          label: '4. Return (0 → 1)',
          detail: t('**Returns status and return values** and restores ==mode bit `0 → 1`== back to user mode.', '**يرجّع الحالة والقيم الراجعة** ويعيد ==الـ mode bit من `0 → 1`== إلى user mode.'),
          tone: 'teal',
        },
      ],
      caption: t(
        '==The caller need know nothing about how the system call is implemented== — just obey the API and understand what the OS will do as a result. Run-time support libraries included with the compiler hide the interface details.',
        '==المتصل (caller) لا يحتاج لمعرفة أي شيء عن كيفية تنفيذ الـ system call داخليًا== — يكفيه الالتزام بالـ API وفهم نتيجة الـ OS، ومكتبات الـ run-time المصاحبة للـ compiler تخفي التفاصيل.',
      ),
    },
    {
      kind: 'visual',
      id: 'system-call-flow',
      title: t('API → system-call interface → kernel', 'مسار التنفيذ: `API → system-call interface → kernel`'),
      caption: t(
        'Step through `open()` (and preview the C-library `printf()` → `write()` flow covered in Lesson 03) across the user/kernel boundary.',
        'تتبّع مسار `open()` (مع معاينة مسار `printf()` → `write()` المشروح في الدرس الثالث) عبر الحد الفاصل بين user mode وkernel mode.',
      ),
    },

    part(
      t('Three general methods for passing parameters', 'الطرق الثلاث العامة لتمرير الـ parameters'),
      t(
        'Often more information is required than simply the identity of the desired system call; operating systems use **three general methods** to pass parameters.',
        'غالبًا نحتاج لتمرير بيانات إضافية بجانب رقم الـ system call، وتعتمد أنظمة التشغيل **ثلاث طرق عامة** لتمرير الـ parameters.',
      ),
    ),
    {
      kind: 'table',
      caption: t('Three general methods for passing system-call parameters', 'الطرق الثلاث العامة لتمرير parameters الـ system calls'),
      headers: [
        t('Method', 'الطريقة'),
        t('Mechanism', 'آلية العمل'),
        t('Limit', 'الحد الأقصى'),
        t('OS / Note', 'أمثلة وملاحظة'),
      ],
      rows: [
        [
          t('1. Registers', '1. المسجّلات (Registers)'),
          t('Pass parameters directly in CPU registers (**simplest method**)', 'تمرير الـ parameters مباشرة في CPU registers (**أبسط طريقة**)'),
          t('**Limited** — there may be more parameters than available registers', '**محدودة** — قد يزيد عدد الـ parameters على عدد الـ registers المتاحة'),
          t('Fastest for calls with few parameters', 'الأسرع عندما تكون المعاملات قليلة'),
        ],
        [
          t('2. Block / table in memory', '2. Block أو Table في الذاكرة'),
          t('Store parameters in a memory block/table; pass **only the block address** in a register (e.g., `load address X`, `system call 13`)', 'تخزين الـ parameters في block/table بالذاكرة وإرسال **عنوان الـ block فقط** في register'),
          t('==No limit== on number or length of parameters', '==بلا حد== لعدد أو طول الـ parameters'),
          t('Used by ==Linux & Solaris==', 'تُستخدم في ==Linux وSolaris=='),
        ],
        [
          t('3. Stack', '3. المكدّس (Stack)'),
          t('Parameters are ==pushed onto the stack by the program== and ==popped off by the OS==', '==البرنامج يعمل push== للـ parameters على الـ stack و==الـ OS يعمل لها pop=='),
          t('==No limit== on number or length of parameters', '==بلا حد== لعدد أو طول الـ parameters'),
          t('Flexible for variable arguments', 'مرنة لعدد متغير من المعاملات'),
        ],
      ],
      trap: t(
        'Keep two details exact: (1) In **block/table**, ONLY the ==block address== travels in a register — not the table itself. (2) In **stack**, the ==program pushes== and the ==OS pops==. Both block and stack impose **no limit** on parameter count or length.',
        'انتبه لتفصيلتين دقيقتين: (1) في **block/table** الذي يُمرَّر في الـ register هو ==عنوان الـ block فقط==. (2) في **stack** ==البرنامج يعمل push== و==الـ OS يعمل pop==؛ وكلتا الطريقتين **لا تقيّدان** عدد أو طول الـ parameters.',
      ),
    },
    {
      kind: 'visual',
      id: 'parameter-passing',
      title: t('Parameter passing simulator (“system call 13”)', 'محاكي تمرير الـ parameters (مثال `system call 13`)'),
      caption: t(
        'Slide the parameter count upward to see registers overflow while block/table and stack keep scaling without limit.',
        'ارفع عدد الـ parameters لتشاهد امتلاء الـ registers بينما تستمر طريقتا الـ block والـ stack بلا قيود.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('System call = programming interface to OS services (usually C/C++), accessed mostly via an **API** (Win32, POSIX, Java).', 'الـ system call = الواجهة البرمجية لخدمات الـ OS، وتُستخدم غالبًا عبر **API** (Win32 أو POSIX أو Java).'),
        t('`read(fd, buf, count)` (`man read`, `<unistd.h>`) returns `n > 0` (bytes read), `0` (EOF), or `−1` (error).', 'دالة `read(fd, buf, count)` تحتاج `<unistd.h>` وترجّع `n > 0` (عدد الـ bytes) أو `0` (EOF) أو `−1` (خطأ).'),
        t('Each call has a unique number; the **system-call interface** indexes a kernel table across a dual-mode trap (`1 → 0 → 1`), and the caller **need know nothing** about kernel implementation.', 'لكل call رقم فريد يبحث به الـ system-call interface في جدول الـ kernel عبر trap (`1 → 0 → 1`) دون حاجة المبرمج لمعرفة تفاصيل التنفيذ الداخلي.'),
        t('**Three general parameter-passing methods:** **registers** (simplest, limited), **block/table** (address in register; Linux/Solaris), **stack** (program pushes, OS pops) — block & stack have **no limit**.', '**ثلاث طرق عامة لتمرير الـ parameters:** الـ registers (محدودة)، الـ block/table (العنوان في register؛ Linux/Solaris)، الـ stack (البرنامج push والـ OS pop) — والأخيرتان بلا حد.'),
      ],
    },
  ],
  keyTerms: [
    {
      term: 'System call',
      definition: t('Programming interface to the services provided by the operating system.', 'الواجهة البرمجية للخدمات التي يقدّمها نظام التشغيل.'),
    },
    {
      term: 'API',
      definition: t('High-level Application Programming Interface (Win32, POSIX, Java) programs call instead of raw system calls.', 'واجهة برمجة تطبيقات عالية المستوى (Win32، POSIX، Java) تستخدمها البرامج بدل الـ system calls المباشرة.'),
    },
    {
      term: 'POSIX',
      definition: t('Standard API for virtually all versions of UNIX, Linux, and Mac OS X.', 'الـ API القياسية لتقريبًا كل إصدارات UNIX وLinux وMac OS X.'),
    },
    {
      term: 'System-call interface',
      definition: t('Maintains an indexed table of call numbers, invokes the kernel handler, and returns status and values.', 'يحتفظ بجدول مفهرس بأرقام الـ calls ويستدعي التنفيذ في الـ kernel ويرجّع الحالة والقيم.'),
    },
    {
      term: 'Parameter block',
      definition: t('Memory block/table holding parameters whose address is passed in a register (Linux, Solaris).', 'كتلة أو جدول في الذاكرة يحمل الـ parameters ويُمرَّر عنوانه فقط في register (Linux وSolaris).'),
    },
  ],
}
