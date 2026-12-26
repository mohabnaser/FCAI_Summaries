import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter3CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c3-process-pcb',
    title: 'Process Memory Layout & PCB',
    titleAr: 'خريطة ذاكرة الـ Process والـ PCB',
    subtitle: 'Active process vs passive program · 4 segments · PCB fields',
    subtitleAr: 'العملية النشطة مقابل البرنامج الساكن · أقسام الذاكرة الأربع · محتويات الـ PCB',
    span: 'half',
    tone: 'cyan',
    points: [
      t(
        '**Program** = passive entity (executable file on disk). **Process** = active entity (program in execution loaded in memory). One program can launch several separate processes.',
        '**البرنامج** كيان ساكن (**passive**) على القرص؛ والـ **process** كيان نشط (**active**) قيد التنفيذ في الذاكرة. والبرنامج الواحد يمكن تشغيل عدة عمليات منفصلة منه.',
      ),
      t(
        '**Memory layout (`max → 0`):** **Stack** (`↓`: function params, return addresses, locals) · free space · **Heap** (`↑`: dynamic runtime allocation) · **Data** (global variables) · **Text** (program code). **PC + CPU registers** represent current activity.',
        '**ترتيب الذاكرة (`max → 0`):** **Stack** (`↓` للمعاملات وعناوين الرجوع والمتغيرات المحلية) · فراغ · **Heap** (`↑` للحجز الديناميكي) · **Data** (المتغيرات العامة) · **Text** (الكود). والـ **PC** والـ **registers** تمثل النشاط الحالي.',
      ),
      t(
        '**PCB (Process Control Block):** kernel data structure per process storing: ==PID (process number)== · process state · program counter · CPU registers · CPU-scheduling info · memory-management info (**memory limits** / allocated memory) · accounting info (CPU used, clock time elapsed, time limits) · I/O status (allocated devices & open files).',
        '**الـ PCB:** هيكل بيانات في الـ kernel لكل عملية يحفظ: ==رقم الـ PID== · الحالة · الـ PC · الـ registers · معلومات الجدولة · حدود الذاكرة المخصصة (**memory limits**) · معلومات المحاسبة · وحالة الـ I/O والملفات المفتوحة.',
      ),
    ],
    traps: [
      t(
        'Stack grows **downward** while Heap grows **upward** into the shared free space; the **PCB lives in kernel space**, outside the process’s `max → 0` user address space.',
        'الـ Stack ينمو **للأسفل** والـ Heap **للأعلى** داخل الفراغ المشترك؛ والـ **PCB يوجد في مساحة الـ kernel** خارج مساحة عناوين المستخدم.',
      ),
    ],
  },
  {
    id: 'c3-states',
    title: 'Process States & Transitions',
    titleAr: 'حالات الـ Process والانتقالات',
    subtitle: '5 states · Single-core = at most 1 Running',
    subtitleAr: '5 حالات أساسية · على نواة واحدة توجد عملية Running واحدة على الأكثر',
    span: 'half',
    tone: 'violet',
    table: {
      headers: [t('Transition', 'الانتقال'), t('Triggering Event', 'الحدث المُسبّب')],
      rows: [
        [raw('`new → ready`'), t('**admitted** (loaded into ready queue)', '**admitted** (قبول العملية وإدخالها للـ ready queue)')],
        [raw('`ready → running`'), t('**scheduler dispatch** (CPU allocated)', '**scheduler dispatch** (تخصيص الـ CPU)')],
        [raw('`running → ready`'), t('**interrupt** (e.g., ==time slice expired==)', '**interrupt** (مثل ==انتهاء الـ time slice==)')],
        [raw('`running → waiting`'), t('**I/O or event wait** (device handles I/O while process waits)', '**I/O or event wait** (الجهاز ينفّذ الـ I/O والعملية تنتظر)')],
        [raw('`waiting → ready`'), t('**I/O or event completion** (==NEVER directly to running==)', '**I/O or event completion** (==لا تنتقل إلى running مباشرة==)')],
        [raw('`running → terminated`'), t('**exit** (normal completion, fatal error, or abort)', '**exit** (إنهاء طبيعي أو خطأ قاتل أو إلغاء)')],
      ],
    },
    points: [
      t(
        'On a **single-core CPU**, at most **one** process can be `running` at any instant; many can be `ready` or `waiting` simultaneously.',
        'على **معالج أحادي النواة**، تكون هناك **عملية واحدة على الأكثر** في حالة `running` في أي لحظة، بينما قد توجد عمليات كثيرة في حالتَي `ready` أو `waiting`.',
      ),
    ],
  },
  {
    id: 'c3-scheduling',
    title: 'Queues, 3 Schedulers & Context Switch',
    titleAr: 'الطوابير والمجدولات الثلاثة وتبديل السياق',
    subtitle: 'Long / Short / Medium-term · I/O-bound vs CPU-bound · Switch overhead',
    subtitleAr: 'مقارنة المجدولات الثلاثة · نوع العمليات · تكلفة تبديل السياق',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Scheduler', 'المجدول'),
        t('Job / Role', 'الوظيفة'),
        t('Frequency & Speed', 'التكرار والسرعة'),
        t('Key Fact', 'حقيقة أساسية'),
      ],
      rows: [
        [
          raw('**Long-term (Job)**'),
          t('Selects processes from disk into the **ready queue** in memory', 'يختار عمليات من القرص لإدخالها إلى الـ **ready queue**'),
          t('Very infrequent (seconds–minutes); may be slow', 'نادر جدًا (ثوانٍ–دقائق)؛ ويمكن أن يكون بطيئًا'),
          t('Controls ==degree of multiprogramming==; may be invoked ==only when a process leaves==.', 'يتحكم في ==degree of multiprogramming==، وقد يُستدعى ==فقط عند خروج عملية==.'),
        ],
        [
          raw('**Short-term (CPU)**'),
          t('Selects which **ready** process executes next and allocates the CPU', 'يختار العملية الجاهزة التالية ويخصّص لها الـ CPU'),
          t('Very frequent (milliseconds); ==must be fast==', 'متكرر جدًا (milliseconds)؛ ==ويجب أن يكون سريعًا=='),
          t('Sometimes the only scheduler in a system; if all jobs are I/O-bound, ready queue is almost empty.', 'قد يكون المجدول الوحيد؛ وإذا كانت كل العمليات I/O-bound يصبح الـ ready queue شبه فارغ.'),
        ],
        [
          raw('**Medium-term**'),
          t('**Swaps** partially executed processes out to disk and back into memory', 'ينفّذ **swapping** للعمليات المنفّذة جزئيًا بين الذاكرة والقرص'),
          t('Intermediate (when RAM is tight)', 'متوسط (عند ضغط الذاكرة)'),
          t('==Decreases== the degree of multiprogramming via **swapping**.', '==يقلل== الـ degree of multiprogramming عبر الـ **swapping**.'),
        ],
      ],
    },
    points: [
      t(
        '**3 Queues (linked lists of PCBs):** **Job queue** (all processes in the system) · **Ready queue** (in memory, waiting for CPU) · **Device queues** (waiting for a specific I/O device).',
        '**3 طوابير (قوائم PCBs):** **Job queue** (جميع العمليات بالنظام) · **Ready queue** (في الذاكرة بانتظار الـ CPU) · **Device queues** (بانتظار جهاز I/O معيّن).',
      ),
      t(
        '**I/O-bound vs CPU-bound:** both are defined by **CPU-burst** behavior — **I/O-bound** = many short CPU bursts; **CPU-bound** = few very long CPU bursts. The long-term scheduler aims for a balanced mix.',
        '**I/O-bound مقابل CPU-bound:** كلاهما يُعرَّف بالـ **CPU bursts** — **I/O-bound** لها bursts كثيرة وقصيرة، و**CPU-bound** لها bursts قليلة وطويلة جدًا، ويسعى الـ long-term scheduler لخليط متوازن.',
      ),
      t(
        '**Context switch** (synonyms: ==process switch==, ==task switch==): save old process’s PC & registers into its PCB, reload new process’s state from its PCB. **Pure overhead** — depends on OS/PCB complexity and hardware support.',
        '**الـ Context switch** (مرادفاته: ==process switch== أو ==task switch==): حفظ الـ PC والـ registers في الـ PCB القديم وتحميل الجديد. وهو **pure overhead** يعتمد على تعقيد الـ OS والـ PCB ودعم العتاد.',
      ),
    ],
    traps: [
      t(
        'Do **not** say I/O-bound has “long I/O bursts” — the precise definition is **many short CPU bursts** vs **few very long CPU bursts**.',
        'لا تصف I/O-bound بأنها "I/O bursts طويلة" — التعريف الدقيق هو **CPU bursts كثيرة وقصيرة** مقابل **CPU bursts قليلة وطويلة جدًا**.',
      ),
    ],
  },
  {
    id: 'c3-operations',
    title: 'Process Creation & Termination',
    titleAr: 'إنشاء وإنهاء العمليات',
    subtitle: 'fork · exec · wait · exit · abort · Fatal error',
    subtitleAr: 'شجرة العمليات · معادلة fork · الإنهاء الطبيعي والإجباري',
    span: 'half',
    tone: 'amber',
    formulas: [
      {
        expr: 'Total Processes = 2^n   (Children = 2^n − 1)',
        label: t('After `n` unconditional sequential `fork()` calls', 'بعد `n` استدعاءات متتالية غير مشروطة لـ `fork()`'),
        note: t('Child resumes right after `fork()`, never from `main()`', 'الابن يستأنف التنفيذ مباشرة بعد `fork()` وليس من `main()`'),
      },
      {
        expr: 'fork():  0 (child)  |  child_pid > 0 (parent)  |  < 0 (error)',
        label: t('`fork()` return value convention', 'القيمة الراجعة من `fork()`'),
      },
    ],
    points: [
      t(
        '**Process tree:** unique `pid`; Linux root is **`init` (`pid = 1`)**. Creation options: **resources** (all / subset / none) · **execution** (concurrent / parent waits) · **address space** (duplicate / new program).',
        '**شجرة العمليات:** لكل عملية `pid` فريد وجذر Linux هو **`init` (`pid = 1`)**. خيارات الإنشاء: الموارد (الكل/جزء/لا شيء)، التنفيذ (متزامن/انتظار الأب)، ومساحة العناوين (نسخة/برنامج جديد).',
      ),
      t(
        '**`exec()` & `wait()`:** `exec()` replaces the process’s memory space with a new program (==code after a successful `exec()` never executes==). `wait()` suspends the parent to collect the child’s exit status.',
        '**`exec()` و`wait()`:** تستبدل `exec()` ذاكرة العملية ببرنامج جديد (==وأي كود بعد نجاحها لا يُنفَّذ==)، وتُوقف `wait()` الأب حتى ينتهي الابن.',
      ),
      t(
        '**Termination causes:** (1) Normal **`exit()`** (OS deallocates resources) · (2) Parent **`abort()`** (exceeded resources, task no longer required, or parent exiting → **cascading termination**) · (3) ==Fatal error / Abnormal termination==.',
        '**أسباب الإنهاء:** (1) إنهاء طبيعي بـ **`exit()`** مع تحرير الموارد · (2) **`abort()`** من الأب (تجاوز الموارد، عدم الحاجة للمهمة، أو خروج الأب ← **cascading termination**) · (3) ==خطأ قاتل (Fatal error)==.',
      ),
    ],
  },
  {
    id: 'c3-ipc-buffering',
    title: 'Shared Memory & Buffering / Blocking',
    titleAr: 'الذاكرة المشتركة والتخزين المؤقت والتزامن',
    subtitle: 'Bounded buffer math · Sync vs Async · Capacity modes',
    subtitleAr: 'معادلات الـ bounded buffer · التزامن وسعة الطوابير',
    span: 'half',
    tone: 'lime',
    formulas: [
      {
        expr: 'Empty: in == out   |   Full: (in + 1) % SIZE == out',
        label: t('Circular bounded buffer (max usable slots = `SIZE − 1`)', 'طابور دائري محدود (الحد الأقصى للخانات = `SIZE − 1`)'),
      },
    ],
    points: [
      t(
        '**4 reasons processes cooperate:** information sharing · computation speedup · modularity · convenience.',
        '**4 أسباب لتعاون العمليات:** مشاركة المعلومات · تسريع الحسابات · التقسيم لوحدات (modularity) · والراحة (convenience).',
      ),
      t(
        '**Shared Memory vs Message Passing:** **Shared memory** is fastest on one machine (user manages sync). **Message passing** communicates & synchronizes without shared variables across local or distributed systems. **Fixed-size** = simple OS / harder coding; **Variable-size** = complex OS / simpler coding.',
        '**الذاكرة المشتركة مقابل الرسائل:** الـ **shared memory** أسرع على نفس الجهاز، والـ **message passing** للتواصل والمزامنة بدون متغيرات مشتركة. الرسالة ثابتة الحجم أسهل للنظام وأصعب للمبرمج (والعكس للمتغيرة).',
      ),
      t(
        '**Blocking & Buffering:** ==Blocking = synchronous==, Non-blocking = asynchronous (`receive` returns valid msg or `null`); **both blocking = Rendezvous**. Capacity: **Zero** (`0` queued → sender waits, no buffering) · **Bounded `n`** (sender waits if full) · **Unbounded** (sender never waits).',
        '**التزامن والسعة:** ==Blocking = synchronous== والـ Non-blocking = asynchronous؛ وكلاهما blocking = **Rendezvous**. السعة: **Zero** (صفر رسائل والمرسل ينتظر) · **Bounded `n`** (ينتظر عند الامتلاء) · **Unbounded** (لا ينتظر أبدًا).',
      ),
    ],
  },
  {
    id: 'c3-ipc-direct-indirect',
    title: 'Direct vs Indirect Message Passing',
    titleAr: 'الرسائل المباشرة مقابل غير المباشرة',
    subtitle: 'Communication link properties & mailbox ownership',
    subtitleAr: 'خصائص وصلات الاتصال وملكية الـ Mailbox',
    span: 'full',
    tone: 'cyan',
    table: {
      headers: [
        t('Property', 'الخاصية'),
        t('Direct Communication', 'التواصل المباشر'),
        t('Indirect Communication (Mailboxes / Ports)', 'التواصل غير المباشر (Mailboxes / Ports)'),
      ],
      rows: [
        [
          t('**Primitives**', '**الدوال**'),
          raw('`send(P, message)` · `receive(Q, message)`'),
          raw('`send(A, message)` · `receive(A, message)` (`A` = unique mailbox/port ID)'),
        ],
        [
          t('**Link Creation**', '**إنشاء الوصلة**'),
          t('Established **automatically** between the communicating pair', 'تُنشأ **تلقائيًا** بين العمليتين'),
          t('Established **only if** processes share a common mailbox', 'تُنشأ **فقط إذا** تشاركت العمليات نفس الـ mailbox'),
        ],
        [
          t('**Participants & Links**', '**عدد العمليات والوصلات**'),
          t('Associated with ==exactly 2 processes==; **1 link** per pair; usually bidirectional', 'ترتبط بـ ==عمليتين بالضبط==؛ **وصلة واحدة** لكل زوج؛ غالبًا ثنائية الاتجاه'),
          t('Associated with **many** processes; pair may share **several links**; uni- or bidirectional', 'ترتبط بـ **عدة عمليات**؛ وقد يتشارك الزوج **عدة وصلات**'),
        ],
        [
          t('**Mailbox Ownership**', '**ملكية الـ Mailbox**'),
          raw('—'),
          t('**Process-owned:** only owner receives; destroyed by owner (disappears when owner terminates). **OS-owned:** OS provides `create`, `send/receive`, and `destroy`.', '**ملك للعملية:** المالك فقط يستقبل، وتختفي بانتهاء الـ process المالكة. **ملك للـ OS:** يوفّر النظام الإنشاء والإرسال والاستقبال والحذف.'),
        ],
      ],
    },
    traps: [
      t(
        'If multiple processes share an OS mailbox and call `receive()`, resolve ambiguity by: (1) allowing at most 2 processes per link, (2) allowing only one `receive()` at a time, or (3) selecting the receiver arbitrarily and notifying the sender.',
        'عند مشاركة أكثر من عملية في استقبال الرسائل من نفس الـ mailbox، يُحل التعارض بتحديد عمليتين على الأكثر للوصلة، أو السماح بـ `receive()` واحدة في المرة، أو اختيار مستقبل عشوائي وإبلاغ المرسل.',
      ),
    ],
  },
  {
    id: 'c3-client-server',
    title: 'Client–Server Communication — 4 Techniques',
    titleAr: 'اتصالات الـ Client–Server — التقنيات الأربع',
    subtitle: 'Sockets · RPC (+ Matchmaker) · Ordinary & Named Pipes · Java RMI',
    subtitleAr: 'مقارنة شاملة بين التقنيات الأربع للاتصال',
    span: 'full',
    tone: 'rose',
    table: {
      headers: [
        t('Technique', 'التقنية'),
        t('Core Mechanism', 'الآلية الأساسية'),
        t('Key Specs & Properties', 'المواصفات والخصائص'),
      ],
      rows: [
        [
          raw('**Sockets**'),
          t('Communication endpoint identified by ==IP address + port== (`161.25.19.8:1625`); networked pair uses **2 sockets**.', 'نقطة اتصال تُعرَّف بـ ==عنوان IP ورقم Port==؛ وكل اتصال شبكي يستخدم **زوجًا من الـ sockets**.'),
          t('Well-known ports `< 1024`; client ports `> 1024`; loopback `127.0.0.1`. Java: `Socket` (TCP), `DatagramSocket` (UDP), `MulticastSocket`.', 'المنافذ المعروفة `< 1024`؛ منافذ العملاء `> 1024`؛ و`127.0.0.1` هو الـ loopback. في Java: `Socket` للـ TCP و`DatagramSocket` للـ UDP و`MulticastSocket`.'),
        ],
        [
          raw('**RPC (Remote Procedure Call)**'),
          t('Abstracts procedure calls between processes on **networked separate systems**.', 'يجرّد استدعاء الإجراءات بين العمليات على **أجهزة منفصلة عبر الشبكة**.'),
          t('==Client stub== locates server port (via **matchmaker** → returns **port `P`**) & **marshals** parameters; **daemon** on port `P` + **server stub** unpack and execute.', 'الـ ==client stub== يحدد المنفذ (عبر **matchmaker** ← المنفذ **`P`**) ويحزّم المعاملات؛ والـ **daemon** مع الـ **server stub** يفكانها وينفّذانها.'),
        ],
        [
          raw('**Pipes (Ordinary & Named)**'),
          t('Conduit between processes: **Ordinary** (`fd(1)` write → `fd(0)` read) vs **Named (FIFO)**.', 'قناة اتصال: **Ordinary** (`fd(1)` كتابة → `fd(0)` قراءة) أو **Named (FIFO)**.'),
          t('**Ordinary:** 1-way, parent–child only, UNIX `read()`/`write()` (needs **2 pipes** for 2-way). **Named:** bidirectional, no parent–child, several users; **UNIX FIFO** (`open/read/write/close`, local, half-duplex); **Windows** = ==full-duplex, same/different machines, byte- or message-oriented==.', '**Ordinary:** اتجاه واحد ولأب–ابن فقط (تحتاج **قناتين** لاتجاهين). **Named:** ثنائية الاتجاه بدون قرابة؛ في **UNIX** هي **FIFO** محلي؛ وفي **Windows** ==full-duplex وعبر الشبكة وbyte/message-oriented==.'),
        ],
        [
          raw('**RMI (Java)**'),
          t('**Remote Method Invocation** — invokes a method on a **remote Java object** (`JVM ↔ JVM`).', '**Remote Method Invocation** — استدعاء method على **كائن بعيد** في Java (`JVM ↔ JVM`).'),
          t('Uses client **stub** + server **skeleton** (`A, B, someMethod` → `boolean someMethod(Object x, Object y)` → `boolean return value`).', 'يستخدم **stub** عند العميل و**skeleton** عند الخادم، ويدعم تمرير كائنات Java مباشرة.'),
        ],
      ],
    },
  },
]

export const chapter3HighYieldTraps: LText[] = [
  t(
    '**Stack** stores function parameters, return addresses, and local variables — ==never global variables (`data`) or the `PID` (`PCB`)==.',
    'الـ **Stack** يخزّن المعاملات وعناوين الرجوع والمتغيرات المحلية — ==لا يخزّن أبدًا الـ globals (`data`) ولا الـ `PID` (`PCB`)==.',
  ),
  t(
    '**Ready** waits for the CPU; **Waiting** waits for I/O or an event; time-slice expiry sends `running → ready`, and I/O completion sends `waiting → ready`.',
    'حالة **Ready** تنتظر الـ CPU؛ وحالة **Waiting** تنتظر I/O أو حدثًا؛ وانتهاء الشريحة الزمنية يُعيد `running → ready` واكتمال الـ I/O ينقل `waiting → ready`.',
  ),
  t(
    'Primary distinction between **short-term** and **long-term** schedulers is ==frequency of execution==.',
    'الفرق الأساسي بين الـ **short-term** والـ **long-term** scheduler هو ==معدل تكرار التشغيل (frequency of execution)==.',
  ),
  t(
    '**Context switch** (= process/task switch) saves PCB context (**PC & CPU registers**) — ==not hardware address-translation caches like the TLB==.',
    'الـ **Context switch** (= process/task switch) يحفظ سياق الـ PCB (**PC و CPU registers**) — ==وليس caches العتاد مثل الـ TLB==.',
  ),
  t(
    '`n` unconditional `fork()` calls create ==`2^n` total processes==; child resumes right after `fork()`, and code after a successful `exec()` never runs.',
    'تنفيذ `n` استدعاءات لـ `fork()` ينتج ==`2^n` عملية إجمالًا==؛ والابن يستأنف من بعد `fork()`، وأي كود بعد نجاح `exec()` لا يُنفَّذ.',
  ),
  t(
    '**Direct IPC** links **exactly two** processes automatically; **Mailboxes / Ports** belong strictly to ==Indirect== communication.',
    'الاتصال **المباشر (Direct)** يربط **عمليتين بالضبط** تلقائيًا؛ بينما الـ **Mailboxes / Ports** خاصة بالاتصال ==غير المباشر (Indirect)== فقط.',
  ),
  t(
    '**Zero-capacity** queue = ==without buffering (`0` messages)== → sender waits until receiver receives (**rendezvous** when both block).',
    'طابور **Zero-capacity** يعني ==بدون buffering (`0` رسائل)== والمرسل ينتظر حتى الاستلام (**rendezvous** عند تزامن الطرفين).',
  ),
  t(
    'In **RPC**, the **client stub** locates the server (via **matchmaker**) and marshals parameters across separate systems; **RMI** = Remote Method Invocation (`stub` + `skeleton`).',
    'في **RPC** يحدد الـ **client stub** الخادم (عبر **matchmaker**) ويحزّم المعاملات عبر أجهزة منفصلة؛ والـ **RMI** هو Remote Method Invocation (`stub` و`skeleton`).',
  ),
]
