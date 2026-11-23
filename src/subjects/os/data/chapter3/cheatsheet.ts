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
    subtitleAr: 'الـ process النشطة مقابل البرنامج · أقسام الذاكرة الأربعة · محتويات الـ PCB',
    span: 'half',
    tone: 'cyan',
    examBadge: '8 Final Qs',
    points: [
      t(
        '**Program** = passive entity (executable file on disk). **Process** = active entity (program in execution, loaded in memory). One program can launch multiple independent processes.',
        '**البرنامج** كيان ساكن (**passive**) على الـ disk؛ والـ **process** كيان نشط (**active**) قيد التنفيذ في الذاكرة. والبرنامج الواحد يقدر يفتح أكتر من process مستقلة.',
      ),
      t(
        '**Memory layout (`max → 0`):** **Stack** (top, grows `↓`: function params, return addresses, locals) · free space · **Heap** (grows `↑`: dynamic runtime allocation) · **Data** (global variables) · **Text** (executable code). **PC + CPU registers** define current activity.',
        '**ترتيب الذاكرة (`max → 0`):** **Stack** (ينمو `↓` للمعاملات وعناوين الرجوع والمتغيرات المحلية) · فراغ · **Heap** (ينمو `↑` للحجز الديناميكي) · **Data** (المتغيرات العامة) · **Text** (الكود). والـ **PC** والـ **registers** بيحددوا النشاط الحالي.',
      ),
      t(
        '**PCB (Process Control Block):** one OS data structure per process storing: ==PID (process number)== · process state · program counter · CPU registers · CPU-scheduling info · memory-management info (**page/segment tables**) · accounting info · I/O status (open files & allocated devices).',
        '**الـ PCB:** هيكل بيانات (data structure) لكل process بيخزّن: ==رقم الـ PID== · الحالة · الـ PC · الـ registers · معلومات الجدولة · إدارة الذاكرة (**جداول الـ page والـ segment**) · المحاسبة · وحالة الـ I/O والملفات المفتوحة.',
      ),
    ],
    traps: [
      t(
        'Stack grows **downward** while Heap grows **upward** toward the shared free region; the **PCB lives in kernel space**, outside the process’s `max → 0` user address space.',
        'الـ Stack بينمو **لتحت** والـ Heap **لفوق** ناحية المنطقة الفاضية؛ والـ **PCB موجود في مساحة الـ kernel** برّه مساحة عناوين المستخدم.',
      ),
    ],
  },
  {
    id: 'c3-states',
    title: 'Process States & Transitions',
    titleAr: 'حالات الـ Process والانتقالات',
    subtitle: '5 states · Single-core = at most 1 Running',
    subtitleAr: '5 حالات أساسية · على core واحد توجد process واحدة Running على الأكثر',
    span: 'half',
    tone: 'violet',
    examBadge: '🔥 4/4 Finals',
    table: {
      headers: ['Transition', 'Triggering Event'],
      rows: [
        [raw('`new → ready`'), t('Admitted (loaded into ready queue)', 'قبول الـ process وإضافتها للـ ready queue')],
        [raw('`ready → running`'), t('Scheduler dispatch (CPU allocated)', 'اختيار الـ scheduler وتسليم الـ CPU')],
        [raw('`running → ready`'), t('Interrupt (e.g. ==time slice expired==)', 'مقاطعة (مثل ==انتهاء الـ time slice==)')],
        [raw('`running → waiting`'), t('I/O or event wait (device handles I/O while process waits)', 'انتظار I/O أو حدث (الجهاز ينفّذ والـ process منتظرة)')],
        [raw('`waiting → ready`'), t('I/O or event completion (==NEVER directly to running==)', 'انتهاء الـ I/O أو الحدث (==مش بتروح لـ running مباشرة==)')],
        [raw('`running → terminated`'), t('Exit (normal completion or abort)', 'إنهاء طبيعي بـ `exit()` أو إجباري بـ `abort()`')],
      ],
    },
    points: [
      t(
        'On a **single-core CPU**, at most **one** process can be `running` at any instant; many can be `ready` or `waiting` simultaneously.',
        'على **core واحد**، بيكون في **process واحدة على الأكثر** في حالة `running` في أي لحظة، بينما ممكن يكون في عدد كبير `ready` أو `waiting`.',
      ),
    ],
  },
  {
    id: 'c3-scheduling',
    title: 'Queues, 3 Schedulers & Context Switch',
    titleAr: 'الطوابير والـ Schedulers الـ 3 والـ Context Switch',
    subtitle: 'Long / Short / Medium-term · I/O-bound vs CPU-bound · Switch overhead',
    subtitleAr: 'المقارنة بين المجدولات الثلاثة · نوع العمليات · تكلفة تبديل السياق',
    span: 'full',
    tone: 'teal',
    examBadge: '🔥 #1 Ch3 · 12 Qs',
    table: {
      headers: ['Scheduler', 'Job / Role', 'Frequency & Speed', 'Key Exam Fact'],
      rows: [
        [
          raw('**Long-term (Job)**'),
          t('Selects processes from disk pool into the **ready queue** in memory', 'يختار processes من الـ disk ويحمّلها للـ **ready queue**'),
          t('Infrequent (seconds–minutes); may be slow', 'نادر (ثواني لدقايق)؛ مسموح يكون بطيء'),
          t('Controls ==degree of multiprogramming==; may be invoked ==only when a process leaves==.', 'يتحكم في ==degree of multiprogramming==، وقد يُستدعى ==فقط عند خروج process==.'),
        ],
        [
          raw('**Short-term (CPU)**'),
          t('Selects which **ready** process runs next and allocates the CPU', 'يختار أي process جاهزة تشتغل بعد كده ويسلمها الـ CPU'),
          t('Very frequent (milliseconds); ==must be fast==', 'متكرر جدًا (مللي ثانية)؛ ==لازم يكون سريع جدًا=='),
          t('If all processes are I/O-bound, ready queue is almost empty → little work to do.', 'لو كل الـ processes من نوع I/O-bound، الـ ready queue تبقى فاضية تقريبًا.'),
        ],
        [
          raw('**Medium-term**'),
          t('**Swaps** processes out to disk and back into RAM later', 'يعمل **swapping** للـ processes للـ disk ثم يرجّعها للذاكرة'),
          t('Intermediate (when RAM is tight)', 'متوسط (عند ضغط الذاكرة)'),
          t('==Reduces== the degree of multiprogramming to improve the process mix.', '==يقلل== الـ degree of multiprogramming لتحسين توازن العمليات.'),
        ],
      ],
    },
    points: [
      t(
        '**3 Queues:** **Job queue** (all processes in the system) · **Ready queue** (in memory, waiting for CPU) · **Device queue** (waiting for a specific I/O device).',
        '**الـ 3 طوابير:** **Job queue** (كل العمليات في النظام) · **Ready queue** (في الذاكرة مستنية الـ CPU) · **Device queue** (مستنية جهاز I/O معين).',
      ),
      t(
        '**I/O-bound vs CPU-bound:** both are defined by **CPU-burst** behavior! **I/O-bound** = many short CPU bursts; **CPU-bound** = few very long CPU bursts. The long-term scheduler aims for a balanced mix.',
        '**الفرق بين I/O-bound و CPU-bound:** الاتنين بيتعرّفوا بطول الـ **CPU bursts**! الـ **I/O-bound** عندها CPU bursts كتير وقصيرة، والـ **CPU-bound** قليلة وطويلة جدًا.',
      ),
      t(
        '**Context switch** (also called ==process switch== or ==task switch==): save old process’s PC & registers into its PCB, load new process’s state from its PCB. Pure **overhead** — time depends on OS/PCB complexity and hardware support (e.g., **multiple register sets**).',
        '**الـ Context switch** (مرادفاته: ==process switch== أو ==task switch==): حفظ الـ PC والـ registers في الـ PCB القديم وتحميل الجديد. ده **overhead** صافي يعتمد على تعقيد الـ OS والـ PCB ودعم الهاردوير (زي **multiple register sets**).',
      ),
    ],
    traps: [
      t(
        'Do **not** say I/O-bound has “long I/O bursts” — the lecture/exam definition is specifically **many short CPU bursts** vs **few very long CPU bursts**.',
        'متقولش إن I/O-bound معناها "I/O طويل" — تعريف الامتحان الدقيق هو **CPU bursts كتير وقصيرة** مقابل **CPU bursts قليلة وطويلة**.',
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
    examBadge: '4 Final Qs',
    formulas: [
      {
        expr: 'Total Processes = 2^n   (Children = 2^n − 1)',
        label: t('After `n` unconditional `fork()` calls', 'بعد `n` استدعاء غير مشروط لـ `fork()`'),
        note: t('Child resumes right after `fork()`, never from `main()`', 'الابن يكمل التنفيذ من بعد `fork()` مباشرة مش من `main()`'),
      },
      {
        expr: 'fork():  0 (child)  |  child_pid > 0 (parent)  |  < 0 (error)',
        label: t('`fork()` return value convention', 'القيمة الراجعة من `fork()`'),
      },
    ],
    points: [
      t(
        '**Process tree:** every process has a unique `pid`; Linux root is **`init` (`pid = 1`)**. Creation options: **resources** (share all / subset / none) · **execution** (concurrent / parent waits) · **address space** (duplicate / new program).',
        '**شجرة العمليات:** لكل process رقم `pid` فريد؛ والجذر في Linux هو **`init` (`pid = 1`)**. خيارات الإنشاء: الموارد (الكل/جزء/لا شيء)، التنفيذ (مع بعض أو انتظار الأب)، والذاكرة (نسخة أو برنامج جديد).',
      ),
      t(
        '**`exec()` & `wait()`:** `exec()` replaces the process’s memory space with a new program (==code after a successful `exec()` never executes==). `wait()` suspends parent to reap child’s exit status.',
        '**`exec()` و`wait()`:** دالة `exec()` بتبدّل ذاكرة الـ process ببرنامج جديد (==والكود بعد نجاحها عمره ما بيتنفذ==). ودالة `wait()` بتخلي الأب يستنى وياخد حالة إنهاء الابن.',
      ),
      t(
        '**Termination causes:** (1) Normal **`exit()`** (OS reclaims resources) · (2) Parent **`abort()`** (child exceeded allocated resources, task no longer needed, or parent exiting → **cascading termination**) · (3) ==Fatal error / Abnormal termination== (e.g., illegal instruction, memory fault).',
        '**أسباب الإنهاء:** (1) إنهاء طبيعي بـ **`exit()`** والـ OS يحرر الموارد · (2) إنهاء بـ **`abort()`** من الأب (تجاوز الموارد، المهمة لم تعد مطلوبة، أو خروج الأب مما يسبب **cascading termination**) · (3) ==خطأ فادح (Fatal error / Abnormal termination)==.',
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
    examBadge: '🔥 4/4 Finals',
    formulas: [
      {
        expr: 'Empty: in == out   |   Full: (in + 1) % SIZE == out',
        label: t('Circular bounded buffer (max usable slots = `SIZE − 1`)', 'طابور دائري محدود (الحد الأقصى للخانات المستخدمة = `SIZE − 1`)'),
      },
    ],
    points: [
      t(
        '**4 reasons processes cooperate:** information sharing · computation speedup · modularity · convenience.',
        '**4 أسباب لتعاون العمليات:** مشاركة المعلومات · تسريع الحسابات · التقسيم لوحدات (modularity) · والراحة (convenience).',
      ),
      t(
        '**Shared Memory vs Message Passing:** **Shared memory** is faster (no kernel per read/write after setup) but user code manages sync. **Message passing** avoids conflicts and works across distributed networks. **Fixed-size** messages = simple system / harder coding; **Variable-size** = complex system / easier coding.',
        '**الذاكرة المشتركة مقابل الرسائل:** الـ **shared memory** أسرع بس المبرمج يدير التزامن. الـ **message passing** يمنع التعارض ويشتغل على الشبكات. والرسالة ثابتة الحجم أسهل للنظام وأصعب للمبرمج (والعكس للمتغيرة).',
      ),
      t(
        '**Blocking & Buffering Matrix:** ==Blocking = synchronous==, Non-blocking = asynchronous; **both blocking = Rendezvous**. Capacity: **Zero** (`0` queued → sender blocks, no buffering) · **Bounded `n`** (sender waits only if full) · **Unbounded** (sender never waits).',
        '**التزامن والسعة:** ==Blocking = synchronous==، والـ Non-blocking = asynchronous؛ والاتنين blocking = **Rendezvous**. السعة: **Zero** (صفر رسائل، المرسل يستنى) · **Bounded `n`** (المرسل يستنى لو امتلأ) · **Unbounded** (المرسل لا ينتظر أبدًا).',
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
    examBadge: '11 Final Qs',
    table: {
      headers: ['Property', 'Direct Communication', 'Indirect Communication (Mailboxes / Ports)'],
      rows: [
        [
          t('**Primitives**', '**الدوال**'),
          raw('`send(P, msg)` · `receive(Q, msg)` (or `receive(id, msg)` asymmetric)'),
          raw('`send(A, msg)` · `receive(A, msg)` where `A` = mailbox/port unique ID'),
        ],
        [
          t('**Link Creation**', '**إنشاء الوصلة**'),
          t('Established **automatically** between communicating pair', 'بتتعمل **تلقائيًا** بين العمليتين'),
          t('Established **only if** processes share a common mailbox', 'بتتعمل **فقط لو** العمليتان مشتركتان في نفس الـ mailbox'),
        ],
        [
          t('**Participants & Links**', '**عدد العمليات والوصلات**'),
          t('Associated with ==exactly 2 processes==; exactly **1 link** per pair; usually bidirectional', 'تربط ==عمليتين بالظبط==؛ **وصلة واحدة** لكل زوج؛ وغالبًا ثنائية الاتجاه'),
          t('Associated with **many** processes; pair may share **several links**; uni- or bidirectional', 'تربط **عدة** عمليات؛ وممكن يبقى في **أكتر من وصلة** بين نفس الزوج'),
        ],
        [
          t('**Mailbox Ownership**', '**ملكية الـ Mailbox**'),
          raw('—'),
          t('**Process-owned:** only owner receives; mailbox disappears when owner terminates. **OS-owned:** independent; OS provides `create / send-receive / delete`.', '**ملك للـ process:** المالك فقط يستقبل، وتختفي بموته. **ملك للـ OS:** مستقلة، والنظام يوفر إنشاء وإرسال واستقبال وحذف.'),
        ],
      ],
    },
    traps: [
      t(
        'If multiple processes share a mailbox and call `receive()`, the OS prevents confusion by allowing at most 2 processes per link, allowing only one `receive()` at a time, or selecting the receiver arbitrarily and notifying the sender.',
        'لو أكتر من process بتستقبل من نفس الـ mailbox، الـ OS بيحل التعارض إما بتقييد الوصلة لعمليتين، أو تنفيذ `receive()` واحدة في المرة، أو اختيار مستقبل وإبلاغ المرسل.',
      ),
    ],
  },
  {
    id: 'c3-client-server',
    title: 'Client–Server Communication — 4 Techniques',
    titleAr: 'اتصالات الـ Client–Server — التقنيات الـ 4',
    subtitle: 'Sockets · RPC · Ordinary & Named Pipes · RMI',
    subtitleAr: 'المقارنة الكاملة لـ Essay الفاينل بين التقنيات الأربع',
    span: 'full',
    tone: 'rose',
    examBadge: '📝 Essay Q4',
    table: {
      headers: ['Technique', 'Core Mechanism', 'Key Specs & Exam Facts'],
      rows: [
        [
          raw('**Sockets**'),
          t('Communication endpoint identified by ==IP address + port== (`161.25.19.8:1625`).', 'نقطة اتصال تُعرَّف بـ ==عنوان IP ورقم Port== (`161.25.19.8:1625`).'),
          t('Well-known ports `< 1024` (`HTTP 80`, `SSH 22`, `FTP 21`); ephemeral client ports `> 1024`; loopback `127.0.0.1`. Java: `Socket` (TCP, connection-oriented), `DatagramSocket` (UDP, connectionless), `MulticastSocket`.', 'منافذ معروفة `< 1024` (`80/22/21`)؛ منافذ العملاء `> 1024`؛ و`127.0.0.1` محلي. في Java: `Socket` للـ TCP و`DatagramSocket` للـ UDP.'),
        ],
        [
          raw('**RPC (Remote Procedure Call)**'),
          t('Abstracts procedure calls between processes on **networked systems**.', 'يستدعي دالة على جهاز آخر عبر **الشبكة** كأنها محلية.'),
          t('==Client stub== locates server port & **marshals** parameters (solves CPU architecture/endianness differences like XDR); **server stub** unpacks and executes.', 'الـ ==client stub== يحدد السيرفر ويعمل **marshalling** (لحل اختلاف الـ endianness والمعمارية)، والـ **server stub** يفك وينفّذ.'),
        ],
        [
          raw('**Pipes (Ordinary & Named)**'),
          t('Conduit between processes: **Ordinary** (producer–consumer, `read()`/`write()`) vs **Named (FIFO)**.', 'قناة اتصال: **Ordinary** بين أب وابن بـ `read()`/`write()`، أو **Named (FIFO)** باسم في نظام الملفات.'),
          t('**Ordinary:** 1-way (half-duplex), parent–child only (needs **2 pipes** for 2-way; Windows = anonymous pipe). **Named (FIFO):** no relation needed, multiple writers; **UNIX** = half-duplex & same machine; **Windows** = ==full-duplex & across machines==.', '**Ordinary:** اتجاه واحد لأب وابن (تحتاج **2 pipes** لاتجاهين). **Named:** بدون قرابة؛ في **UNIX** نصف مزدوج ونفس الجهاز؛ في **Windows** ==اتجاهان وعبر أجهزة مختلفة==.'),
        ],
        [
          raw('**RMI (Java)**'),
          t('**Remote Method Invocation** — invokes a method on a **remote Java object**.', '**Remote Method Invocation** — استدعاء method على **object بعيد** في Java.'),
          t('Uses client **stub** + server **skeleton** (object-oriented Java counterpart to C-style RPC).', 'يستخدم **stub** عند العميل و**skeleton** عند السيرفر (النسخة الكائنية في Java من RPC).'),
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
    'حالة **Ready** تنتظر الـ CPU؛ وحالة **Waiting** تنتظر I/O أو حدث؛ وانتهاء الوقت يرجّع `running → ready` وانتهاء الـ I/O يرجّع `waiting → ready`.',
  ),
  t(
    'Primary distinction between **short-term** and **long-term** schedulers is ==frequency of execution==.',
    'الفرق الأساسي بين الـ **short-term** والـ **long-term** scheduler هو ==معدل تكرار التشغيل (frequency of execution)==.',
  ),
  t(
    '**Context switch** (= process/task switch) saves registers & PC in the PCB — ==NOT the TLB==.',
    'الـ **Context switch** (= process/task switch) يحفظ الـ registers والـ PC في الـ PCB — ==مش الـ TLB==.',
  ),
  t(
    '`n` unconditional `fork()` calls create ==`2^n` total processes==; child resumes right after `fork()`, and code after a successful `exec()` never runs.',
    'تنفيذ `n` من `fork()` ينتج ==`2^n` process إجمالًا==؛ والابن يكمل من بعد `fork()`، وأي كود بعد نجاح `exec()` لا يُنفَّذ.',
  ),
  t(
    '**Direct IPC** links **exactly two** processes automatically; **Mailboxes / Ports** are ==Indirect== communication.',
    'الاتصال **المباشر (Direct)** يربط **عمليتين بالظبط** تلقائيًا؛ بينما الـ **Mailboxes / Ports** اتصال ==غير مباشر (Indirect)==.',
  ),
  t(
    '**Zero-capacity** queue = ==no buffering (`0` messages)== → sender blocks until received (**rendezvous** when both block).',
    'طابور **Zero-capacity** معناه ==بدون تخزين مؤقت (`0` رسائل)== والمرسل ينتظر حتى الاستلام (**rendezvous** لو الاتنين blocking).',
  ),
  t(
    'In **RPC**, the **client stub** locates the server, marshals parameters, and transmits; **RMI** = Remote Method Invocation (`stub` + `skeleton`).',
    'في **RPC** الـ **client stub** يحدد السيرفر ويعمل marshalling ويبعت؛ والـ **RMI** اختصار Remote Method Invocation (`stub` مع `skeleton`).',
  ),
]
