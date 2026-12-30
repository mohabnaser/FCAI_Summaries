import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 2: system calls, APIs, file copy call count, read() API, implementation, parameter passing. */
export const systemCalls: Section = {
  id: 'c2-system-calls',
  chapterId: 'chapter-2',
  order: 2,
  kicker: 'Lesson 02',
  title: 'System Calls, APIs & Parameter Passing',
  shortTitle: 'System Calls & API',
  tldr: t(
    'A **system call** is the programming interface to OS services, mostly reached via a high-level ==API== (Win32, POSIX, Java) so callers **need know nothing** about kernel implementation. Parameters cross into the kernel via **three general methods**: **registers**, a **memory block/table** (address in register; Linux & Solaris), or the **stack** (program pushes, OS pops).',
    'الـ **system call** هي الواجهة البرمجية لخدمات الـ OS، وبنوصلها غالبًا عبر ==API== (Win32 أو POSIX أو Java) فالمبرمج **مش محتاج يعرف تفاصيل التنفيذ جوه الـ kernel**. والـ parameters بتتبعت بـ **3 طرق عامة**: **registers**، أو **block/table في الـ memory** (عنوانه في register؛ Linux و Solaris)، أو **stack** (البرنامج push والـ OS pop).',
  ),
  summary: t(
    'How a user-mode program like cp asks the kernel to copy a file via APIs, how to count the exact calls in a file copy, how the kernel dispatches call numbers, and how one real call passes arguments three ways.',
    'إزاي برنامج شغّال في user mode زي cp بيطلب من الـ kernel ينسخ ملف عبر الـ API، وإزاي نحسب عدد الـ system calls في النسخ، وإزاي الـ kernel بينفّذها برقمها، وتطبيق عملي للـ 3 طرق لتمرير الـ parameters.',
  ),
  estimatedMinutes: 12,
  quizId: 'quiz-c2-system-calls',
  blocks: [
    part(
      t('System calls & high-level APIs', 'الـ System Calls والـ APIs'),
      t(
        'Remember dual mode from Chapter 1: Mona’s `cp` program runs in **user mode (`1`)**, so hardware **forbids** it from touching the disk directly! How can it copy `notes.txt`? By asking the kernel step by step through **system calls**. Programmers rarely invoke raw system calls directly — instead they call portable functions from an **API** (like `read()`), and the **run-time library** makes the kernel call underneath.',
        'افتكر الـ dual mode من شابتر 1: برنامج `cp` بتاع Mona شغّال في **user mode (`1`)**، يعني الـ hardware **مانعه** يلمس الـ disk بنفسه! طب هينسخ `notes.txt` إزاي؟ بيطلب من الـ kernel خطوة بخطوة عن طريق **system calls**. والمبرمج نادرًا ما بينادي الـ system call الخام بنفسه — بينادي function جاهزة من **API** (زي `read()`)، والـ **run-time library** هي اللي تكلّم الـ kernel من تحت.',
      ),
    ),
    {
      kind: 'definition',
      term: 'System call',
      definition: t(
        'The ==programming interface to the services provided by the OS==, allowing user-level processes to request OS services (typically written in C or C++). Mostly accessed via a high-level ==Application Programming Interface (API)== rather than direct use.',
        '==الواجهة البرمجية للخدمات اللي الـ OS بيقدّمها== عشان برامج المستخدم تطلب شغل من الـ kernel (غالبًا مكتوبة بـ C أو C++). وبرامجنا بتوصلها غالبًا عبر ==Application Programming Interface (API)== مش مباشرة.',
      ),
      trap: t(
        'Programs access system calls mostly via a high-level ==API== — **Win32** (Windows), **POSIX** (UNIX, Linux, Mac OS X), or **Java API** (JVM) — for **portability** and **simplicity**.',
        'البرامج بتوصل للـ system calls غالبًا عن طريق ==API== — زي **Win32** (Windows) و**POSIX** (UNIX و Linux و Mac OS X) و**Java API** (JVM) — عشان البساطة والـ **portability**.',
      ),
    },
    {
      kind: 'table',
      caption: t('The three most common APIs — and why programmers choose APIs over direct system calls.', 'أشهر 3 APIs — وليه المبرمجين بيفضّلوا الـ API عن الـ system call المباشرة.'),
      headers: [
        t('API', 'الـ API'),
        t('Platform', 'بيشتغل فين'),
        t('Why APIs Win Over Direct Calls', 'ليه الـ API أحسن من النداء المباشر'),
      ],
      rows: [
        [t('**Win32 API**'), t('Windows systems', 'أنظمة Windows'), t('**Portability:** same source code compiles across compatible systems', '**Portability:** نفس الكود يتعمله compile على كذا نظام')],
        [t('**POSIX API**'), t('UNIX, Linux, Mac OS X', 'تقريبًا كل نسخ UNIX و Linux و Mac OS X'), t('**Simplicity:** clean, documented functions (`read()`, `open()`)', '**البساطة:** functions واضحة وموثّقة (`read()` و `open()`)')],
        [t('**Java API**'), t('Java Virtual Machine (JVM)', 'برامج الـ JVM'), t('**Information hiding:** run-time libraries hide kernel call numbers & details', '**إخفاء التفاصيل:** الـ run-time library بتخبّي أرقام وتفاصيل الـ kernel')],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Quick preview: System Calls vs System Programs', 'لمحة سريعة: الفرق بين System Calls و System Programs'),
      body: t(
        'A **system call** is the *programming interface* code uses to request an OS service; a **system program** (explored in Lesson 4, like `cp`, compilers, or shells) bundles useful system calls into a ==convenient environment for program development and execution==.',
        'الـ **system call** هي الواجهة البرمجية اللي الكود بيطلب بيها خدمة من الـ OS؛ أما الـ **system program** (هنشرحه بالتفصيل في Lesson 4 زي `cp` والـ compilers) فبيجمع system calls مفيدة في ==بيئة مريحة لتطوير وتشغيل البرامج==.',
      ),
    },

    part(
      t('File-copy call trace & read() return values', 'تتبّع نسخ ملف بالكامل وقيم إرجاع read()'),
      t(
        'Every prompt, filename read, file open, data chunk read/write, and close is a separate system call — so even copying one small file triggers **dozens of system calls**! Let’s count them on a concrete **`10,000-byte` file** using a **`4,096-byte` buffer**.',
        'كل رسالة على الشاشة، وكل قراءة اسم ملف، وفتح وقراءة وكتابة وقفل — كل واحدة منهم system call منفصلة! فحتى نسخ ملف صغير بيعمل **عشرات الـ system calls**. تعالى نعدّهم بالأرقام على ملف حجمه **`10,000 byte`** بـ buffer حجمه **`4,096 byte`**.',
      ),
    ),
    {
      kind: 'trace',
      title: t('Worked call count: copying a 10,000-byte file with a 4,096-byte buffer', 'حساب عملي: نسخ ملف 10,000 byte بـ buffer حجمه 4,096 byte'),
      headers: [
        t('Stage', 'المرحلة'),
        t('System Calls Made', 'الـ System Calls اللي اتنادت'),
        t('Count', 'العدد'),
      ],
      rows: [
        {
          cells: [
            t('**1 · Acquire names**', '**1 · أخذ أسماء الملفين**'),
            t('Prompt input, read name, prompt output, read name', 'اطبع رسالة واقرا اسم الـ input + اطبع رسالة واقرا اسم الـ output'),
            t('`4`'),
          ],
        },
        {
          cells: [
            t('**2 · Open & create**', '**2 · فتح وإنشاء**'),
            t('`open()` input (abort if missing) + `create` output (abort if exists)', 'افتح الـ input (أو abort لو مش موجود) + أنشئ الـ output (أو abort لو موجود)'),
            t('`2`'),
          ],
        },
        {
          cells: [
            t('**3 · Copy loop (3 chunks)**', '**3 · حلقة النسخ (3 أجزاء)**'),
            t('`read`→`4096` + `write`, `read`→`4096` + `write`, `read`→`1808` + `write` (`10,000 B` total)', '`read`←`4096` و `write`، ثم `4096` و `write`، ثم `1808` و `write` (المجموع `10,000 B`)'),
            t('`6`'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**4 · Detect End of File (EOF)**', '**4 · اكتشاف نهاية الملف (EOF)**'),
            t('One final `read()` returns **`0`** (EOF — normal stop, NOT an error!)', 'نداء `read()` أخير يرجّع **`0`** (نهاية الملف EOF — مش خطأ!)'),
            t('`1`'),
          ],
        },
        {
          cells: [
            t('**5 · Close & finish**', '**5 · قفل وإنهاء**'),
            t('Close output file, write “done” message, terminate normally (`Total = 10 + 2n = 16`)', 'اقفل الـ output، اطبع رسالة الانتهاء، وانهي البرنامج عادي (`الإجمالي = 10 + 2n = 16`)'),
            t('`3`'),
          ],
        },
      ],
      caption: t(
        'Note: `read(int fd, void *buf, size_t count)` (from `<unistd.h>`) returns **`n > 0`** (bytes read), **`0`** (EOF — successful end of file, worded “until read fails” in the classic figure), or **`−1`** (real error).',
        'ملحوظة: دالة `read(fd, buf, count)` (من `<unistd.h>`) بترجّع **`n > 0`** (عدد الـ bytes المقروءة)، أو **`0`** (نهاية الملف EOF، مش خطأ)، أو **`−1`** (خطأ حقيقي).',
      ),
    },
    {
      kind: 'visual',
      id: 'file-copy-syscalls',
      title: t('Interactive file-copy system-call trace', 'جرّب تتبّع نسخ الملف بالـ system calls'),
      caption: t(
        'Switch between normal copy, missing input file, and existing output file to watch every call fire.',
        'بدّل بين النسخ العادي وحالات الـ abort (الملف مش موجود أو الـ output موجود أصلًا) وشوف كل call.',
      ),
    },

    part(
      t('How the kernel executes a system call (Call Number & Trap)', 'إزاي الـ kernel بينفّذ الـ System Call (رقم الـ Call والـ Trap)'),
      t(
        'Every system call has a **unique number** stored in a kernel table. When your program calls `open()`, the **system-call interface** triggers a trap (`mode bit: 1 → 0`), looks up that number in the table, runs the kernel routine, and returns status back to user mode (`0 → 1`). The beauty is **information hiding**: ==the caller need know NOTHING about how the system call is implemented== — just obey the API!',
        'كل system call ليها **رقم خاص** متسجّل في جدول جوه الـ kernel. لما برنامجك ينادي `open()`، الـ **system-call interface** يعمل trap (`mode bit: 1 → 0`)، ويدوّر بالرقم في الجدول، ويشغّل الكود جوه الـ kernel، ويرجّع النتيجة لـ user mode (`0 → 1`). وأجمل ما في الموضوع: ==الـ caller مش محتاج يعرف أي حاجة (need know nothing) عن إزاي الـ system call متنفّذة من جوه== — يلتزم بالـ API وبس!',
      ),
    ),
    {
      kind: 'flow',
      title: t('Four steps across the User / Kernel boundary', 'أربع خطوات عبر حد User / Kernel'),
      steps: [
        { icon: 'list', label: '1 · Call number', detail: t('Each system call maps to a unique index (e.g., `i` for `open()`).', 'كل system call ليها رقم فهرس ثابت (زي `i` لـ `open()`).'), tone: 'violet' },
        { icon: 'shield', label: '2 · Trap (1 → 0)', detail: t('Software trap switches mode bit `1 → 0`; system-call interface indexes kernel table.', 'الـ trap يقلب الـ mode bit من `1 → 0` والـ interface يدوّر بالرقم في الجدول.'), tone: 'cyan' },
        { icon: 'chip', label: '3 · Kernel runs', detail: t('Executes the matching kernel routine safely.', 'ينفّذ كود الـ system call جوه الـ kernel بأمان.'), tone: 'amber' },
        { icon: 'refresh', label: '4 · Return (0 → 1)', detail: t('Returns status/values and restores mode bit `0 → 1`.', 'يرجّع الحالة والقيم ويرجّع الـ mode bit من `0 → 1`.'), tone: 'teal' },
      ],
      trap: t(
        '==The caller need know NOTHING about how the system call is implemented== — any claim that the caller must know “everything” about kernel implementation is **false**!',
        '==الـ caller مش محتاج يعرف أي حاجة (nothing) عن تفاصيل تنفيذ الـ system call== — أي جملة تقول إنه لازم يعرف «كل حاجة (everything)» **غلط**!',
      ),
    },
    {
      kind: 'visual',
      id: 'system-call-flow',
      title: t('Interactive flow: API → system-call interface → kernel', 'تتبّع تفاعلي: API ← system-call interface ← kernel'),
      caption: t(
        'Step through `open()` (and preview C-library `printf()` → `write()`) across the user/kernel mode boundary.',
        'امشي خطوة بخطوة مع `open()` ومع `printf()` ← `write()` وهي بتعدّي حد الـ user والـ kernel mode.',
      ),
    },

    part(
      t('Three general methods for passing parameters', 'الـ 3 طرق العامة لتمرير الـ Parameters للـ OS'),
      t(
        'Sending call number `13` (`read`) alone is not enough — the kernel also needs **three arguments**: which file (`fd = 3`), where to store bytes (`buf = 0x5000`), and how many (`count = 4096`). Operating systems use **exactly three general methods** to pass these parameters across the trap:',
        'إنك تبعت للـ kernel رقم الـ call `13` (`read`) لوحده مش كفاية — لازم تقولّه **3 حاجات**: أنهي ملف (`fd = 3`)، وأحط البيانات فين (`buf = 0x5000`)، وكام byte (`count = 4096`). وأنظمة التشغيل عندها **3 طرق عامة** لتمرير الـ parameters دي:',
      ),
    ),
    {
      kind: 'trace',
      title: t('Worked example: passing fd=3, buf=0x5000, count=4096 to system call 13 three ways', 'مثال عملي بالأرقام: إرسال fd=3 و buf=0x5000 و count=4096 لـ system call 13 بالـ 3 طرق'),
      headers: [
        t('Method', 'الطريقة'),
        t('Before the Trap (User Side)', 'قبل الـ Trap (عند البرنامج)'),
        t('How Kernel Reads Them', 'إزاي الـ Kernel بيقراهم'),
        t('Limit & OS', 'الحد والنظام'),
      ],
      rows: [
        {
          cells: [
            t('**1 · Registers** (simplest)', '**1 · Registers** (الأبسط)'),
            t('`R0=13`, `R1=3`, `R2=0x5000`, `R3=4096`', '`R0=13` و `R1=3` و `R2=0x5000` و `R3=4096`'),
            t('Reads `R1`, `R2`, `R3` directly', 'يقرا `R1` و `R2` و `R3` مباشرة'),
            t('**Limited** — params may exceed register count', '**محدودة** — ممكن الـ params تزيد عن عدد الـ registers'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**2 · Memory Block / Table**', '**2 · Block / Table في الـ Memory**'),
            t('RAM `0x9000`: `[3, 0x5000, 4096]`; **`R1 = 0x9000`** (address ONLY!)', 'RAM `0x9000`: `[3, 0x5000, 4096]`؛ و**`R1 = 0x9000`** (العنوان بس!)'),
            t('Follows pointer `R1 → 0x9000` to read all 3 values', 'يروح للعنوان اللي في `R1` (`0x9000`) ويقرا القيم التلاتة'),
            t('==No limit== · Used by **Linux & Solaris**', '==بلا حد== · مستخدمة في **Linux و Solaris**'),
          ],
        },
        {
          cells: [
            t('**3 · Stack**', '**3 · Stack**'),
            t('**Program pushes** `4096`, `0x5000`, `3` onto stack', '**البرنامج يعمل push** لـ `4096` ثم `0x5000` ثم `3`'),
            t('**OS pops** `3`, `0x5000`, `4096` off stack', '**الـ OS يعمل pop** لـ `3` ثم `0x5000` ثم `4096`'),
            t('==No limit== on parameter count or length', '==بلا حد== لعدد أو طول الـ parameters'),
          ],
        },
      ],
      trap: t(
        'Watch two classic swaps: (1) In **block/table**, ONLY the ==block address (pointer)== goes in a register — never the entire table! (2) In **stack**, the ==program pushes== and the ==OS pops== — never reversed! Both block and stack impose **no limit** on parameter count or length.',
        'خد بالك من غلْطتين مشهورين: (1) في الـ **block/table** اللي بيتحط في الـ register هو ==عنوان الـ block بس== مش الجدول كله! (2) في الـ **stack** ==البرنامج يعمل push== و==الـ OS يعمل pop== — أوعى تعكسهم! والطريقتين دول **بلا حد** للعدد أو الطول.',
      ),
    },
    {
      kind: 'visual',
      id: 'parameter-passing',
      title: t('Interactive parameter-passing simulator (system call 13)', 'محاكي تمرير الـ parameters (مثال system call 13)'),
      caption: t(
        'Increase the parameter count past the register limit to see registers overflow while Block/Table and Stack keep scaling cleanly.',
        'زوّد عدد الـ parameters وشوف الـ registers وهي بتتملي بينما الـ Block والـ Stack شغّالين بدون أي حد.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('**System call** = programming interface to OS services, mostly reached via a high-level ==API== (**Win32, POSIX, Java**).', 'الـ **system call** = الواجهة البرمجية لخدمات الـ OS، وبنوصلها غالبًا عبر ==API== (**Win32 و POSIX و Java**).'),
        t('Each call has a unique number dispatched by the **system-call interface** across `1 → 0 → 1`; the caller **need know nothing** about kernel implementation.', 'كل call ليها رقم بينفّذها الـ **system-call interface** عبر `1 → 0 → 1`، والـ caller **مش محتاج يعرف أي حاجة** عن تفاصيل الـ kernel.'),
        t('`read(fd, buf, count)` returns `n > 0` (bytes read), `0` (normal EOF), or `−1` (error).', 'دالة `read(fd, buf, count)` ترجّع `n > 0` (bytes مقروءة)، أو `0` (EOF)، أو `−1` (خطأ).'),
        t('**Three general parameter-passing methods**: **registers** (simplest, limited), **block/table** (address in register; Linux/Solaris), **stack** (program pushes, OS pops) — block & stack have **no limit**.', '**3 طرق عامة للـ parameters**: registers (محدودة)، block/table (عنوانه في register؛ Linux/Solaris)، stack (البرنامج push والـ OS pop) — والاتنين الأخيرين **بلا حد**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'System call', definition: t('Programming interface allowing user programs to request services from the OS kernel.', 'الواجهة البرمجية اللي برامج المستخدم بتطلب بيها خدمات من الـ kernel.') },
    { term: 'API', definition: t('High-level Application Programming Interface (Win32, POSIX, Java) hiding raw system calls.', 'واجهة برمجية عالية المستوى (Win32 أو POSIX أو Java) بتخبّي تفاصيل الـ system calls.') },
    { term: 'System-call interface', definition: t('Maintains an indexed table of call numbers, invokes the kernel handler, and returns status/values.', 'جدول مفهرس بأرقام الـ calls بينادي الكود المناسب في الـ kernel ويرجّع النتيجة.') },
    { term: 'Parameter block', definition: t('Memory block/table storing parameters whose address is passed in a register (Linux, Solaris).', 'block/table في الـ memory شايل الـ parameters وعنوانه بس بيتبعت في register (Linux و Solaris).') },
  ],
}
