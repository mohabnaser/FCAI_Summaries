import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter3CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c3-process-pcb',
    title: 'Process Memory Layout & PCB',
    titleAr: 'الـ process في الـ memory والـ PCB',
    subtitle: 'Active process vs passive program · 4 segments · PCB fields',
    subtitleAr: 'الـ program والـ process · الـ 4 أجزاء · الـ PCB فيه إيه',
    span: 'half',
    tone: 'cyan',
    points: [
      t(
        '**Program** = passive entity (executable file on disk). **Process** = active entity (program in execution loaded in memory). One program can launch several separate processes.',
        'الـ **program** حاجة **passive** على الـ disk، والـ **process** حاجة **active** بتتنفّذ في الـ memory. وبرنامج واحد ممكن يبقى كذا process.',
      ),
      t(
        '**Memory layout (`max → 0`):** **Stack** (`↓`: function params, return addresses, locals) · free space · **Heap** (`↑`: dynamic runtime allocation) · **Data** (global variables) · **Text** (program code). **PC + CPU registers** represent current activity.',
        '**الـ memory (`max → 0`):** **Stack** (`↓` parameters و return addresses و locals) · فراغ · **Heap** (`↑` dynamic) · **Data** (globals) · **Text** (الـ code). والـ **PC** والـ **registers** هم اللي بيحصل دلوقتي.',
      ),
      t(
        '**PCB (Process Control Block):** kernel data structure per process storing: ==PID (process number)== · process state · program counter · CPU registers · CPU-scheduling info · memory-management info (**memory limits** / allocated memory) · accounting info (CPU used, clock time elapsed, time limits) · I/O status (allocated devices & open files).',
        '**الـ PCB:** data structure في الـ kernel لكل process: ==الـ PID== · الـ state · الـ PC · الـ registers · scheduling info · **memory limits** · accounting · I/O status والـ open files.',
      ),
    ],
    traps: [
      t(
        'Stack grows **downward** while Heap grows **upward** into the shared free space; the **PCB lives in kernel space**, outside the process’s `max → 0` user address space.',
        'الـ stack بيكبر **لتحت** والـ heap **لفوق**. والـ **PCB في الـ kernel** بره الـ address space بتاع الـ process.',
      ),
    ],
  },
  {
    id: 'c3-states',
    title: 'Process States & Transitions',
    titleAr: 'الـ process states والانتقالات',
    subtitle: '5 states · Single-core = at most 1 Running',
    subtitleAr: '5 states · على core واحد process واحدة running بالكتير',
    span: 'half',
    tone: 'violet',
    table: {
      headers: [t('Transition', 'الانتقال'), t('Triggering Event', 'بيحصل لما')],
      rows: [
        [raw('`new → ready`'), t('**admitted** (loaded into ready queue)', '**admitted** (دخلت الـ ready queue)')],
        [raw('`ready → running`'), t('**scheduler dispatch** (CPU allocated)', '**scheduler dispatch** (خدت الـ CPU)')],
        [raw('`running → ready`'), t('**interrupt** (e.g., ==time slice expired==)', '**interrupt** (زي ==الـ time slice خلص==)')],
        [raw('`running → waiting`'), t('**I/O or event wait** (device handles I/O while process waits)', '**I/O or event wait** (الـ device بيعمل الـ I/O والـ process مستنية)')],
        [raw('`waiting → ready`'), t('**I/O or event completion** (==NEVER directly to running==)', '**I/O or event completion** (==عمرها ما بتروح running على طول==)')],
        [raw('`running → terminated`'), t('**exit** (normal completion, fatal error, or abort)', '**exit** (خلصت عادي أو fatal error أو abort)')],
      ],
    },
    points: [
      t(
        'On a **single-core CPU**, at most **one** process can be `running` at any instant; many can be `ready` or `waiting` simultaneously.',
        'على **core واحد**، **process واحدة بالكتير** `running` في أي لحظة، وممكن كتير `ready` أو `waiting`.',
      ),
    ],
  },
  {
    id: 'c3-scheduling',
    title: 'Queues, 3 Schedulers & Context Switch',
    titleAr: 'الـ queues والـ schedulers والـ context switch',
    subtitle: 'Long / Short / Medium-term · I/O-bound vs CPU-bound · Switch overhead',
    subtitleAr: 'مقارنة الـ 3 schedulers · I/O-bound و CPU-bound · تكلفة الـ context switch',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Scheduler', 'الـ scheduler'),
        t('Job / Role', 'بيعمل إيه'),
        t('Frequency & Speed', 'كل قد إيه'),
        t('Key Fact', 'أهم معلومة'),
      ],
      rows: [
        [
          raw('**Long-term (Job)**'),
          t('Selects processes from disk into the **ready queue** in memory', 'بيختار processes من الـ disk تدخل الـ **ready queue**'),
          t('Very infrequent (seconds–minutes); may be slow', 'نادرًا جدًا (ثواني–دقايق)، وممكن يبقى بطيء'),
          t('Controls ==degree of multiprogramming==; may be invoked ==only when a process leaves==.', 'بيتحكم في الـ ==degree of multiprogramming==، وممكن يشتغل ==بس لما process تخرج==.'),
        ],
        [
          raw('**Short-term (CPU)**'),
          t('Selects which **ready** process executes next and allocates the CPU', 'بيختار أنهي **ready** process تشتغل ويدّيها الـ CPU'),
          t('Very frequent (milliseconds); ==must be fast==', 'كتير جدًا (milliseconds)، ==ولازم سريع=='),
          t('Sometimes the only scheduler in a system; if all jobs are I/O-bound, ready queue is almost empty.', 'أحيانًا الوحيد في النظام. ولو الكل I/O-bound الـ ready queue تقريبًا فاضية.'),
        ],
        [
          raw('**Medium-term**'),
          t('**Swaps** partially executed processes out to disk and back into memory', 'بيعمل **swap** لـ processes اشتغلت شوية بين الـ memory والـ disk'),
          t('Intermediate (when RAM is tight)', 'في النص (لما الـ RAM تضيق)'),
          t('==Decreases== the degree of multiprogramming via **swapping**.', '==بيقلل== الـ degree of multiprogramming بالـ **swapping**.'),
        ],
      ],
    },
    points: [
      t(
        '**3 Queues (linked lists of PCBs):** **Job queue** (all processes in the system) · **Ready queue** (in memory, waiting for CPU) · **Device queues** (waiting for a specific I/O device).',
        '**3 queues (linked lists من PCBs):** **Job queue** (كل الـ processes) · **Ready queue** (في الـ memory ومستنية CPU) · **Device queues** (مستنية I/O device).',
      ),
      t(
        '**I/O-bound vs CPU-bound:** both are defined by **CPU-burst** behavior — **I/O-bound** = many short CPU bursts; **CPU-bound** = few very long CPU bursts. The long-term scheduler aims for a balanced mix.',
        '**I/O-bound و CPU-bound:** الاتنين بيتعرّفوا بالـ **CPU bursts**. الـ **I/O-bound** كتير وقصيرة، والـ **CPU-bound** قليلة وطويلة جدًا. والـ long-term scheduler عايز خليط كويس.',
      ),
      t(
        '**Context switch** (synonyms: ==process switch==, ==task switch==): save old process’s PC & registers into its PCB, reload new process’s state from its PCB. **Pure overhead** — depends on OS/PCB complexity and hardware support.',
        '**الـ context switch** (أو ==process switch== أو ==task switch==): نحفظ الـ PC والـ registers في الـ PCB القديم ونحمّل الجديد. **pure overhead**، ووقته حسب الـ OS والـ PCB ودعم الـ hardware.',
      ),
    ],
    traps: [
      t(
        'Do **not** say I/O-bound has “long I/O bursts” — the precise definition is **many short CPU bursts** vs **few very long CPU bursts**.',
        'متقولش إن الـ I/O-bound عندها "I/O bursts طويلة". التعريف: **CPU bursts كتير وقصيرة** أو **CPU bursts قليلة وطويلة جدًا**.',
      ),
    ],
  },
  {
    id: 'c3-operations',
    title: 'Process Creation & Termination',
    titleAr: 'إنشاء وإنهاء الـ processes',
    subtitle: 'fork · exec · wait · exit · abort · Fatal error',
    subtitleAr: 'الـ process tree · قاعدة الـ fork · الـ termination',
    span: 'half',
    tone: 'amber',
    formulas: [
      {
        expr: 'Total Processes = 2^n   (Children = 2^n − 1)',
        label: t('After `n` unconditional sequential `fork()` calls', 'بعد `n` مرات `fork()` ورا بعض من غير شروط'),
        note: t('Child continues at the return from `fork()`, never from the start of `main()`', 'الـ child بيكمّل من الـ return بتاع `fork()`، مش من أول `main()`'),
      },
      {
        expr: 'fork():  0 (child)  |  child_pid > 0 (parent)  |  < 0 (error)',
        label: t('`fork()` return value convention', 'الـ `fork()` بترجّع إيه'),
      },
    ],
    points: [
      t(
        '**Process tree:** unique `pid`; Linux root is **`init` (`pid = 1`)**. Creation options: **resources** (all / subset / none) · **execution** (concurrent / parent waits) · **address space** (duplicate / new program).',
        '**الـ process tree:** كل process ليها `pid`، وأولها في Linux **`init` (`pid = 1`)**. الاختيارات: الموارد (كل/جزء/ولا حاجة)، التنفيذ (concurrent/الـ parent يستنى)، والـ address space (نسخة/برنامج جديد).',
      ),
      t(
        '**`exec()` & `wait()`:** `exec()` replaces the process’s memory space with a new program (==code after a successful `exec()` never executes==). `wait()` suspends the parent to collect the child’s exit status.',
        '**`exec()` و `wait()`:** الـ `exec()` بتغيّر برنامج الـ process (==والـ code اللي بعدها مبيتنفّذش لو نجحت==)، والـ `wait()` بتوقف الـ parent لحد ما الـ child يخلص.',
      ),
      t(
        '**Termination causes:** (1) Normal **`exit()`** (OS deallocates resources) · (2) Parent **`abort()`** (exceeded resources, task no longer required, or parent exiting → **cascading termination**) · (3) ==Fatal error / Abnormal termination==.',
        '**الـ process بتنتهي بـ:** (1) **`exit()`** عادي والموارد بترجع · (2) **`abort()`** من الـ parent (موارد زيادة، أو الشغل مبقاش مطلوب، أو الـ parent بيخرج ← **cascading termination**) · (3) ==fatal error==.',
      ),
    ],
  },
  {
    id: 'c3-ipc-buffering',
    title: 'Shared Memory & Buffering / Blocking',
    titleAr: 'الـ shared memory والـ buffering والـ synchronization',
    subtitle: 'Bounded buffer math · Sync vs Async · Capacity modes',
    subtitleAr: 'معادلات الـ bounded buffer · الـ blocking والـ capacity',
    span: 'half',
    tone: 'lime',
    formulas: [
      {
        expr: 'Empty: in == out   |   Full: (in + 1) % SIZE == out',
        label: t('Circular bounded buffer (max usable slots = `SIZE − 1`)', 'الـ circular bounded buffer (أقصى عدد = `SIZE − 1`)'),
      },
    ],
    points: [
      t(
        '**4 reasons processes cooperate:** information sharing · computation speedup · modularity · convenience.',
        '**4 أسباب للتعاون:** information sharing · computation speedup · modularity · convenience.',
      ),
      t(
        '**Shared Memory vs Message Passing:** **Shared memory** is fastest on one machine (user manages sync). **Message passing** communicates & synchronizes without shared variables across local or distributed systems. **Fixed-size** = simple OS / harder coding; **Variable-size** = complex OS / simpler coding.',
        '**الـ shared memory والـ message passing:** الـ **shared memory** أسرع على نفس الجهاز، والـ **message passing** من غير shared variables. ورسالة بحجم ثابت أسهل للـ OS وأصعب للمبرمج (والمتغيّر العكس).',
      ),
      t(
        '**Blocking & Buffering:** ==Blocking = synchronous==, Non-blocking = asynchronous (`receive` returns valid msg or `null`); **both blocking = Rendezvous**. Capacity: **Zero** (`0` queued → sender waits, no buffering) · **Bounded `n`** (sender waits if full) · **Unbounded** (sender never waits).',
        '**الـ blocking والـ capacity:** ==Blocking = synchronous== و Non-blocking = asynchronous، والاتنين blocking = **rendezvous**. الـ capacity: **Zero** (0 رسايل والـ sender يستنى) · **Bounded `n`** (يستنى لو اتملى) · **Unbounded** (عمره ما يستنى).',
      ),
    ],
  },
  {
    id: 'c3-ipc-direct-indirect',
    title: 'Direct vs Indirect Message Passing',
    titleAr: 'الـ direct والـ indirect communication',
    subtitle: 'Communication link properties & mailbox ownership',
    subtitleAr: 'الـ links وصاحب الـ mailbox',
    span: 'full',
    tone: 'cyan',
    table: {
      headers: [
        t('Property', 'المقارنة'),
        t('Direct Communication', 'Direct'),
        t('Indirect Communication (Mailboxes / Ports)', 'Indirect (Mailboxes / Ports)'),
      ],
      rows: [
        [
          t('**Primitives**', '**الـ operations**'),
          raw('`send(P, message)` · `receive(Q, message)`'),
          raw('`send(A, message)` · `receive(A, message)` (`A` = unique mailbox/port ID)'),
        ],
        [
          t('**Link Creation**', '**الـ link**'),
          t('Established **automatically** between the communicating pair', 'بيتعمل **لوحده** بين الاتنين'),
          t('Established **only if** processes share a common mailbox', '**بس لو** عندهم mailbox مشترك'),
        ],
        [
          t('**Participants & Links**', '**العدد**'),
          t('Associated with ==exactly 2 processes==; **1 link** per pair; usually bidirectional', '==اتنين processes بالظبط==، و**link واحد** بينهم، وغالبًا bidirectional'),
          t('Associated with **many** processes; pair may share **several links**; uni- or bidirectional', '**كذا process**، وممكن **كذا link** بين كل اتنين، اتجاه واحد أو اتنين'),
        ],
        [
          t('**Mailbox Ownership**', '**صاحب الـ mailbox**'),
          raw('—'),
          t('**Process-owned:** only owner receives; destroyed by owner (disappears when owner terminates). **OS-owned:** OS provides `create`, `send/receive`, and `destroy`.', '**بتاع process:** صاحبته بس تستقبل، وبيروح لما هي تنتهي. **بتاع الـ OS:** الـ OS بيوفّر `create` و `send/receive` و `destroy`.'),
        ],
      ],
    },
    traps: [
      t(
        'If multiple processes share an OS mailbox and call `receive()`, resolve ambiguity by: (1) allowing at most 2 processes per link, (2) allowing only one `receive()` at a time, or (3) selecting the receiver arbitrarily and notifying the sender.',
        'لو كذا process بيستقبلوا من نفس الـ mailbox: يا link لاتنين بالكتير، يا `receive()` واحدة في المرة، يا النظام يختار receiver ويعرّف الـ sender.',
      ),
    ],
  },
  {
    id: 'c3-client-server',
    title: 'Client–Server Communication — 4 Techniques',
    titleAr: 'الـ client–server: الـ 4 طرق',
    subtitle: 'Sockets · RPC (+ Matchmaker) · Ordinary & Named Pipes · Java RMI',
    subtitleAr: 'مقارنة الـ 4 طرق',
    span: 'full',
    tone: 'rose',
    table: {
      headers: [
        t('Technique', 'الطريقة'),
        t('Core Mechanism', 'بتشتغل إزاي'),
        t('Key Specs & Properties', 'أهم التفاصيل'),
      ],
      rows: [
        [
          raw('**Sockets**'),
          t('Communication endpoint identified by ==IP address + port== (`161.25.19.8:1625`); networked pair uses **2 sockets**.', 'endpoint هو ==IP address + port== (`161.25.19.8:1625`)، وكل اتنين على network بيستخدموا **2 sockets**.'),
          t('Well-known ports `< 1024`; client ports `> 1024`; loopback `127.0.0.1`. Java: `Socket` (TCP), `DatagramSocket` (UDP), `MulticastSocket`.', 'الـ well-known ports `< 1024`، والـ client ports `> 1024`، والـ loopback `127.0.0.1`. في Java: `Socket` (TCP) و `DatagramSocket` (UDP) و `MulticastSocket`.'),
        ],
        [
          raw('**RPC (Remote Procedure Call)**'),
          t('Abstracts procedure calls between processes on **networked separate systems**.', 'تنادي procedure بين processes على **أجهزة مختلفة على network**.'),
          t('==Client stub== locates server port (via **matchmaker** → returns **port `P`**) & **marshals** parameters; **daemon** on port `P` + **server stub** unpack and execute.', 'الـ ==client stub== بيعرف الـ port (من الـ **matchmaker** ← **port `P`**) ويعمل **marshalling**، والـ **daemon** على `P` والـ **server stub** بيفكّوا وينفّذوا.'),
        ],
        [
          raw('**Pipes (Ordinary & Named)**'),
          t('Conduit between processes: **Ordinary** (`fd(1)` write → `fd(0)` read) vs **Named (FIFO)**.', 'ماسورة بين processes: **Ordinary** (`fd(1)` كتابة → `fd(0)` قراءة) أو **Named (FIFO)**.'),
          t('**Ordinary:** 1-way, parent–child only, UNIX `read()`/`write()` (needs **2 pipes** for 2-way). **Named:** bidirectional, no parent–child, several users; **UNIX FIFO** (`open/read/write/close`, local, half-duplex); **Windows** = ==full-duplex, same/different machines, byte- or message-oriented==.', '**Ordinary:** اتجاه واحد و parent–child بس (محتاج **2 pipes** للاتجاهين). **Named:** في الاتجاهين ومن غير parent–child ولكذا process. **UNIX FIFO** على نفس الجهاز و half-duplex، و **Windows** ==full-duplex، ونفس الجهاز أو أجهزة مختلفة، و byte- أو message-oriented==.'),
        ],
        [
          raw('**RMI (Java)**'),
          t('**Remote Method Invocation** — invokes a method on a **remote Java object** (`JVM ↔ JVM`).', '**Remote Method Invocation**: تنادي method على **remote Java object** (`JVM ↔ JVM`).'),
          t('Uses client **stub** + server **skeleton** (`A, B, someMethod` → `boolean someMethod(Object x, Object y)` → `boolean return value`).', 'الـ **stub** عند الـ client والـ **skeleton** عند الـ server، وممكن تبعت Java objects.'),
        ],
      ],
    },
  },
]

export const chapter3HighYieldTraps: LText[] = [
  t(
    '**Stack** stores function parameters, return addresses, and local variables — ==never global variables (`data`) or the `PID` (`PCB`)==.',
    'الـ **stack** فيه parameters و return addresses و locals، ==مش الـ globals (`data`) ولا الـ `PID` (`PCB`)==.',
  ),
  t(
    '**Ready** waits for the CPU; **Waiting** waits for I/O or an event; time-slice expiry sends `running → ready`, and I/O completion sends `waiting → ready`.',
    'الـ **ready** مستنية CPU، والـ **waiting** مستنية I/O أو event. الـ time slice خلص → `running → ready`، والـ I/O خلص → `waiting → ready`.',
  ),
  t(
    'Primary distinction between **short-term** and **long-term** schedulers is ==frequency of execution==.',
    'الفرق الأساسي بين الـ **short-term** والـ **long-term** scheduler هو ==frequency of execution==.',
  ),
  t(
    '**Context switch** (= process/task switch) saves PCB context (**PC & CPU registers**) — ==not hardware address-translation caches like the TLB==.',
    'الـ **context switch** (= process/task switch) بيحفظ الـ **PC والـ CPU registers** في الـ PCB، ==مش الـ hardware caches زي الـ TLB==.',
  ),
  t(
    '`n` unconditional `fork()` calls create ==`2^n` total processes==; child resumes right after `fork()`, and code after a successful `exec()` never runs.',
    '`n` مرات `fork()` بتدّيك ==`2^n` processes في المجموع==. والـ child بيكمّل من الـ return بتاع `fork()`، والـ code اللي بعد `exec()` ناجحة مبيتنفّذش.',
  ),
  t(
    '**Direct IPC** links **exactly two** processes automatically; **Mailboxes / Ports** belong strictly to ==Indirect== communication.',
    'الـ **direct** link بيوصّل **اتنين processes بالظبط** ولوحده. والـ **mailboxes / ports** في الـ ==indirect== بس.',
  ),
  t(
    '**Zero-capacity** queue = ==without buffering (`0` messages)== → sender waits until receiver receives (**rendezvous** when both block).',
    'الـ **zero-capacity** يعني ==من غير buffering (`0` رسايل)== والـ sender يستنى لحد ما الرسالة تتستلم (**rendezvous**).',
  ),
  t(
    'In **RPC**, the **client stub** locates the server (via **matchmaker**) and marshals parameters across separate systems; **RMI** = Remote Method Invocation (`stub` + `skeleton`).',
    'في الـ **RPC** الـ **client stub** بيعرف الـ server port (من الـ **matchmaker**) ويعمل marshalling. والـ **RMI** هو Remote Method Invocation (`stub` و `skeleton`).',
  ),
]
