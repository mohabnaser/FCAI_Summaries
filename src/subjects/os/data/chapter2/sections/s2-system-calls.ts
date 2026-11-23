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
  examWeight: 'high',
  tldr: t(
    'A **system call** is the programming interface to OS services, mostly accessed via a high-level ==API== (Win32, POSIX, Java). Each call maps by number in a kernel table across a dual-mode trap (`1 → 0 → 1`), and parameters travel via **registers**, a **memory block/table** (Linux, Solaris), or the **stack**.',
    'الـ **system call** هي الواجهة البرمجية لخدمات الـ OS، والبرامج غالبًا بتوصلها عبر ==API== عالية المستوى (Win32، POSIX، Java). كل call ليها رقم في جدول داخل الـ kernel مع انتقال dual-mode (`1 → 0 → 1`)، والـ parameters بتتبعت عبر **registers** أو **block/table في الـ memory** (Linux، Solaris) أو الـ **stack**.',
  ),
  summary: t(
    'How user programs request OS services through APIs, how a file copy unfolds into a sequence of system calls, how the kernel dispatches calls by number, and the three ways parameters cross into the OS.',
    'إزاي البرامج بتطلب خدمات الـ OS عن طريق الـ APIs، وإزاي نسخ ملف واحد بيتحوّل لسلسلة system calls، وإزاي الـ kernel بينفّذ كل call برقمها، مع التلات طرق لتمرير الـ parameters.',
  ),
  estimatedMinutes: 16,
  quizId: 'quiz-c2-system-calls',
  blocks: [
    part(
      t('System calls and APIs', 'الـ System calls والـ APIs'),
      t(
        'Programs need OS services, but rarely invoke raw system calls directly.',
        'البرامج بتحتاج خدمات الـ OS، لكنها نادرًا ما بتنادي الـ system calls الخام مباشرة.',
      ),
    ),
    {
      kind: 'definition',
      term: 'System call',
      definition: t(
        'The ==programming interface to the services provided by the OS==. Typically written in a high-level language (C or C++).',
        'هي ==الواجهة البرمجية (programming interface) للخدمات اللي بيقدّمها الـ OS==، وغالبًا بتتكتب بلغة عالية المستوى (C أو C++).',
      ),
      detail: t(
        'System calls are **mostly accessed by programs via a high-level ==Application Programming Interface (API)==** rather than direct system call use.',
        'البرامج غالبًا بتوصل للـ system calls عن طريق ==واجهة برمجة تطبيقات عالية المستوى (API)== بدل ما تنادي الـ system call مباشرة.',
      ),
      trap: t(
        'Fill-in trigger: system calls are mostly accessed via an ==API== — NOT called directly. Remember the three standard APIs below!',
        'كلمة مفتاحية لأسئلة الـ Fill-in: البرامج غالبًا بتوصل للـ system calls عن طريق ==API== ومش بشكل مباشر. احفظ أشهر تلات APIs تحت!',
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
            'للأنظمة المتوافقة مع POSIX — تقريبًا كل نسخ **UNIX و Linux و Mac OS X**.',
          ),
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
      title: t('Why use APIs rather than direct system calls?', 'ليه بنستخدم APIs بدل الـ system calls مباشرة؟'),
      left: { title: 'High-level API', icon: 'code', tone: 'teal', tagline: t('Standard practice', 'الطريقة المعتادة') },
      right: { title: 'Direct system call', icon: 'chip', tone: 'rose', tagline: t('Rarely used directly', 'نادر الاستخدام مباشرة') },
      rows: [
        {
          aspect: t('Portability', 'قابلية النقل'),
          left: t('Same code compiles on any OS supporting that API', 'نفس الكود بيتعمل له compile على أي نظام بيدعم نفس الـ API'),
          right: t('Tied to one kernel’s call numbers and conventions', 'مرتبط بأرقام وتفاصيل kernel واحد فقط'),
        },
        {
          aspect: t('Simplicity', 'البساطة'),
          left: t('Clean, documented functions (e.g. `read()`)', 'دوال واضحة وموثّقة زي `read()`'),
          right: t('More complex and error-prone to invoke', 'أعقد بكتير وأصعب في الاستخدام'),
        },
        {
          aspect: t('Hidden details', 'إخفاء التفاصيل'),
          left: t('**Run-time support libraries** (included with the compiler) hide OS interface details', '**مكتبات الدعم (run-time libraries)** اللي مع الـ compiler بتخفي تفاصيل واجهة الـ OS'),
          right: t('Programmer must manage low-level kernel details manually', 'المبرمج بيضطر يتعامل مع كل تفاصيل الـ kernel يدويًا'),
        },
      ],
    },

    part(
      t('File copy sequence & read() API', 'سلسلة نسخ ملف ومثال الـ read() API'),
      t(
        'Even copying one file triggers a multi-stage chain of system calls.',
        'حتى عملية بسيطة زي نسخ ملف واحد بتتحوّل لسلسلة كاملة من الـ system calls.',
      ),
    ),
    {
      kind: 'flow',
      title: t('File copy in four stages', 'نسخ ملف في أربع مراحل'),
      steps: [
        {
          icon: 'keyboard',
          label: '1. Acquire names',
          detail: t('Write prompts to screen and accept input & output file names.', 'عرض رسائل طلب على الشاشة واستقبال اسمي ملف الإدخال والإخراج.'),
          tone: 'cyan',
        },
        {
          icon: 'folder',
          label: '2. Open & create',
          detail: t('Open input file (abort if missing); create output file (abort if it already exists).', 'فتح ملف الإدخال (إلغاء لو مش موجود)؛ وإنشاء ملف الإخراج (إلغاء لو موجود بالفعل).'),
          tone: 'violet',
        },
        {
          icon: 'repeat',
          label: '3. Read / write loop',
          detail: t('Loop: read from input file and write to output file **until read fails** (EOF).', 'حلقة تكرار: قراءة من ملف الإدخال وكتابة في ملف الإخراج **حتى تفشل القراءة** (نهاية الملف).'),
          tone: 'amber',
        },
        {
          icon: 'check',
          label: '4. Close & exit',
          detail: t('Close output file, write completion message to screen, and **terminate normally**.', 'إغلاق ملف الإخراج، وطباعة رسالة الاكتمال على الشاشة، ثم **الإنهاء الطبيعي**.'),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'file-copy-syscalls',
      title: t('Interactive file-copy system-call trace', 'تتبّع تفاعلي لنسخ ملف بالـ system calls'),
      caption: t(
        'Try both a normal copy and a missing input file to see every individual call to the OS.',
        'جرّب النسخ العادي وحالة الملف المفقود عشان تشوف كل نداء فردي رايح للـ OS.',
      ),
    },
    {
      kind: 'code',
      title: 'man read — standard UNIX/Linux API',
      language: 'c',
      code: `#include <unistd.h>

ssize_t   read(int fd, void *buf, size_t count);
// return    function
// value     name      ─────── parameters ───────`,
      caption: t(
        'Requires `<unistd.h>` for `ssize_t` and `size_t`. Parameters: `fd` = file descriptor, `buf` = destination buffer, `count` = **maximum** bytes to read.',
        'لازم تضمين `<unistd.h>` لأنه بيعرّف `ssize_t` و `size_t`. الـ parameters: `fd` هو معرف الملف، `buf` هو الـ buffer اللي هتتقرى فيه البيانات، و `count` هو **أقصى** عدد bytes للقراءة.',
      ),
    },
    {
      kind: 'stats',
      title: t('Return values of read()', 'القيم الراجعة من read()'),
      items: [
        { value: 'n > 0', label: t('Success: number of bytes actually read', 'نجاح: عدد الـ bytes اللي اتقرت فعلًا'), icon: 'check', tone: 'teal' },
        { value: '0', label: t('End of file (EOF)', 'الوصول لنهاية الملف (EOF)'), icon: 'file', tone: 'amber' },
        { value: '−1', label: t('An error occurred', 'حدوث خطأ (error)'), icon: 'alert', tone: 'rose' },
      ],
    },

    part(
      t('System-call implementation & dual-mode trap', 'تنفيذ الـ system call والـ dual-mode trap'),
      t(
        'A unique number, an indexed table, and a controlled mode switch (`1 → 0 → 1`).',
        'رقم مميز لكل call، وجدول مفهرس، وانتقال آمن في وضع المعالج (`1 → 0 → 1`).',
      ),
    ),
    {
      kind: 'flow',
      title: t('From API call to kernel execution and back', 'من نداء الـ API إلى تنفيذ الـ kernel والرجوع'),
      steps: [
        {
          icon: 'list',
          label: '1. Call number',
          detail: t('Typically **a unique number is associated with each system call** (e.g. index `i` for `open()`).', 'عادةً **كل system call بيكون ليها رقم خاص** (زي رقم `i` لدالة `open()`).'),
          tone: 'violet',
        },
        {
          icon: 'shield',
          label: '2. Trap (1 → 0) & table',
          detail: t('Software trap switches ==mode bit `1 → 0`== (user → kernel); the **system-call interface** looks up the number in its indexed table.', 'الـ trap بيحوّل ==الـ mode bit من `1 → 0`== (من user إلى kernel)، والـ **system-call interface** بيبحث بالرقم في الجدول المفهرس.'),
          tone: 'cyan',
        },
        {
          icon: 'chip',
          label: '3. Kernel execution',
          detail: t('**Invokes the intended system call** implementation inside the OS kernel.', '**بينادي تنفيذ الـ system call المطلوبة** جوه الـ kernel.'),
          tone: 'amber',
        },
        {
          icon: 'refresh',
          label: '4. Return (0 → 1)',
          detail: t('**Returns status and return values** and restores ==mode bit `0 → 1`== back to user mode.', '**بيرجّع حالة الـ system call وأي قيم راجعة**، ويعيد ==الـ mode bit من `0 → 1`== للـ user mode.'),
          tone: 'teal',
        },
      ],
      caption: t(
        'The caller **need know nothing** about internal implementation — just obey the API and understand what the OS will do. Compiler run-time libraries manage the interface details.',
        'المبرمج **مش محتاج يعرف أي حاجة** عن طريقة التنفيذ الداخلية — يلتزم بالـ API ويفهم نتيجة الـ OS بس، والمكتبات المدمجة مع الـ compiler بتدير التفاصيل.',
      ),
    },
    {
      kind: 'visual',
      id: 'system-call-flow',
      title: t('API → system-call interface → kernel', 'مسار التنفيذ: `API → system-call interface → kernel`'),
      caption: t(
        'Compare `open()` and `printf()` crossing the user/kernel boundary. User code never crosses into kernel mode on its own.',
        'قارن بين `open()` و `printf()` عند عبور خط user/kernel. كود المستخدم لا يعبر لـ kernel mode بنفسه أبدًا.',
      ),
    },

    part(
      t('Passing parameters to the OS', 'تمرير الـ parameters للـ OS'),
      t(
        'Often more information is needed than just the call identity — exact type and amount vary by OS and call.',
        'غالبًا بنحتاج نبعت بيانات إضافية مع رقم الـ call، ونوعها وحجمها بيختلفوا حسب الـ OS ونوع الـ call.',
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
          t('1. Registers', '1. الـ Registers'),
          t('Pass parameters directly in CPU registers (**simplest method**)', 'تمرير الـ parameters مباشرة في registers الـ CPU (**أبسط طريقة**)'),
          t('**Limited** — may be more parameters than available registers', '**محدودة** — ممكن عدد الـ parameters يتجاوز عدد الـ registers'),
          t('Fastest for small calls', 'الأسرع لما البيانات قليلة'),
        ],
        [
          t('2. Block / table in memory', '2. Block أو Table في الـ memory'),
          t('Store parameters in a memory block/table; pass **only the block address** in a register (e.g. `load address X`, `system call 13`)', 'تخزين الـ parameters في block/table في الـ memory، وإرسال **عنوان الـ block فقط** في register (زي `load address X` ثم `system call 13`)'),
          t('==No limit== on number or length of parameters', '==بلا حد== لعدد أو طول الـ parameters'),
          t('Used by ==Linux & Solaris==', 'تُستخدم في ==Linux و Solaris=='),
        ],
        [
          t('3. Stack', '3. الـ Stack'),
          t('Parameters are ==pushed onto the stack by the program== and ==popped off by the OS==', '==البرنامج بيعمل push== للـ parameters على الـ stack، و ==الـ OS بيعمل لها pop=='),
          t('==No limit== on number or length of parameters', '==بلا حد== لعدد أو طول الـ parameters'),
          t('Flexible for variable arguments', 'مرنة للأعداد المتغيرة'),
        ],
      ],
      trap: t(
        'Two traps to watch: (1) In the **block/table** method, ONLY the ==block address== goes in a register — never the entire table. (2) In the **stack** method, the ==program pushes== and the ==OS pops== — never the reverse. Remember: **block and stack do NOT limit the number or length of parameters**.',
        'انتبه لفخّين: (1) في طريقة الـ **block/table** اللي بيتحط في الـ register هو ==عنوان الـ block فقط==، مش الجدول كله. (2) في طريقة الـ **stack** ==البرنامج بيعمل push== و ==الـ OS بيعمل pop==، وممنوع تعكسهم. وافتكر: طريقتا الـ **block والـ stack** لا تقيّدان عدد أو طول الـ parameters.',
      ),
    },
    {
      kind: 'visual',
      id: 'parameter-passing',
      title: t('Parameter passing simulator (“system call 13”)', 'محاكي تمرير الـ parameters (مثال `system call 13`)'),
      caption: t(
        'Increase the parameter count and watch registers fill up while block/table and stack keep working.',
        'زوّد عدد الـ parameters وشوف إزاي الـ registers بتتملي بينما طريقتا الـ block والـ stack بيكملوا عادي.',
      ),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: t('6-mark final essay blueprint (3 labelled parts)', 'قالب إجابة سؤال المقال بـ 6 درجات (3 أجزاء مرقّمة)'),
      body: t(
        'When asked all three in one final essay, answer with three clear headings: **(1) Purpose of system calls** — programming interface to OS services (usually accessed via an API). **(2) Purpose of system programs** (Lesson 04) — convenient environment for program development and execution (from thin wrappers to complex tools). **(3) Three parameter-passing methods** — Registers (simplest, limited), Block/table in memory with address in register (**Linux & Solaris**), Stack (pushed by program, popped by OS) — and close with: **block & stack do not limit the number or length of parameters**.',
        'لو جالك سؤال المقال الثلاثي في الفاينل، قسّم إجابتك لـ 3 عناوين واضحة: **(1) هدف الـ system calls**: الواجهة البرمجية لخدمات الـ OS (وغالبًا عبر API). **(2) هدف الـ system programs** (الدرس الرابع): توفير بيئة مريحة لتطوير وتنفيذ البرامج (من واجهات بسيطة لأدوات معقّدة). **(3) الطرق الثلاث لتمرير الـ parameters**: الـ registers (الأبسط لكن محدودة)، الـ block/table وعنوانها في register (**Linux و Solaris**)، والـ stack (البرنامج يعمل push والـ OS يعمل pop) — واختم بجملة: **طريقتا الـ block والـ stack لا تقيّدان عدد أو طول الـ parameters**.',
      ),
      refs: ['c2-system-calls-essay'],
    },
    {
      kind: 'exam',
      title: t('Final exam radar', 'رادار الفاينل'),
      body: t(
        'Two high-value final items come straight from this lesson: a fill-in on **how programs mostly access system calls**, and a **three-part essay** combining the purpose of system calls, the purpose of system programs, and all three parameter-passing methods.',
        'سؤالان مهمان في الفاينل من الدرس ده: سؤال fill-in عن **الوسيلة اللي البرامج غالبًا بتوصل بيها للـ system calls**، وسؤال **مقال من ثلاثة أجزاء** بيجمع هدف الـ system calls وهدف الـ system programs والطرق الثلاث لتمرير الـ parameters.',
      ),
      refs: ['c2-api-fill', 'c2-system-calls-essay'],
    },
    {
      kind: 'recap',
      items: [
        t('System call = programming interface to OS services (usually C/C++), accessed mostly via an **API** (Win32, POSIX, Java).', 'الـ system call = الواجهة البرمجية لخدمات الـ OS (غالبًا بـ C/C++)، وبنوصلها غالبًا عن طريق **API** (Win32 أو POSIX أو Java).'),
        t('File copy = 4 stages of syscalls: acquire names → open/create → read/write loop → close & terminate.', 'نسخ ملف = 4 مراحل من الـ system calls: استقبال الأسماء، ثم الفتح والإنشاء، ثم حلقة القراءة والكتابة، ثم الإغلاق والإنهاء.'),
        t('`read(fd, buf, count)` needs `<unistd.h>` and returns `n > 0` (bytes read), `0` (EOF), or `−1` (error).', 'دالة `read(fd, buf, count)` تحتاج `<unistd.h>` وبترجّع `n > 0` (عدد الـ bytes) أو `0` (EOF) أو `−1` (خطأ).'),
        t('Each call has a number; the system-call interface indexes a kernel table across a dual-mode trap (`1 → 0 → 1`).', 'كل call ليها رقم؛ والـ system-call interface بيبحث في جدول الـ kernel عبر انتقال dual-mode (`1 → 0 → 1`).'),
        t('Parameters: **registers** (limited), **block/table** (address in register; Linux/Solaris), **stack** (program pushes, OS pops) — block & stack have no size limit.', 'الـ parameters: **registers** (محدودة)، **block/table** (العنوان في register؛ Linux/Solaris)، **stack** (البرنامج يعمل push والـ OS يعمل pop) — والـ block والـ stack بلا حد.'),
      ],
    },
  ],
  examFocus: [
    t('System calls are mostly accessed via a high-level API (Win32, POSIX, Java) for portability and simplicity.', 'البرامج غالبًا بتوصل للـ system calls عبر API عالية المستوى (Win32، POSIX، Java) عشان الـ portability والبساطة.'),
    t('The system-call interface dispatches by call number through an indexed table in kernel mode and returns status and values.', 'الـ system-call interface بيوجّه الـ call برقمها من جدول مفهرس في kernel mode ويرجّع الحالة والقيم.'),
    t('Know the 3-part essay template cold: syscall purpose + system-program purpose + all 3 parameter methods (with Linux/Solaris & no-limit rule).', 'احفظ قالب المقال الثلاثي كويس: هدف الـ system calls + هدف الـ system programs + طرق تمرير الـ parameters الثلاث (مع Linux/Solaris وقاعدة عدم التقييد).'),
  ],
  keyTerms: [
    {
      term: 'System call',
      definition: t('Programming interface to the services provided by the operating system.', 'الواجهة البرمجية للخدمات اللي بيقدّمها نظام التشغيل.'),
    },
    {
      term: 'API',
      definition: t('High-level Application Programming Interface (Win32, POSIX, Java) that programs call instead of raw system calls.', 'واجهة برمجة تطبيقات عالية المستوى (Win32، POSIX، Java) بتستخدمها البرامج بدل الـ system calls الخام.'),
    },
    {
      term: 'POSIX',
      definition: t('Standard API for virtually all versions of UNIX, Linux, and Mac OS X.', 'الـ API القياسية لتقريبًا كل نسخ UNIX و Linux و Mac OS X.'),
    },
    {
      term: 'System-call interface',
      definition: t('Maintains an indexed table of call numbers, invokes the kernel handler, and returns status and values.', 'يحتفظ بجدول مفهرس بأرقام الـ calls، وينادي التنفيذ في الـ kernel، ويرجّع الحالة والقيم.'),
    },
    {
      term: 'Parameter block',
      definition: t('Memory block/table holding parameters whose address is passed in a register (Linux, Solaris).', 'كتلة أو جدول في الـ memory يحمل الـ parameters ويتبعت عنوانه فقط في register (Linux و Solaris).'),
    },
  ],
}
