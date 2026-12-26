import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 3, Lesson 4: cooperating processes, shared memory (bounded buffer), and message passing (links, naming, mailboxes, sync, buffering). */
export const ipc: Section = {
  id: 'c3-ipc',
  chapterId: 'chapter-3',
  order: 4,
  kicker: 'Lesson 04',
  title: 'Interprocess Communication',
  shortTitle: 'IPC',
  tldr: t(
    'Cooperating processes communicate via **Shared Memory** (fastest on one machine; programmer manages sync) or **Message Passing** (kernel-managed `send`/`receive` without shared variables). Master **Direct** vs **Indirect** (mailboxes & ownership), **Blocking** vs **Non-blocking** (**rendezvous**), and **Zero / Bounded / Unbounded** buffering.',
    'تتواصل العمليات المتعاونة عبر **Shared Memory** (الأسرع على نفس الجهاز مع إدارة المبرمج للتزامن) أو **Message Passing** (عبر الـ kernel بعمليتَي `send`/`receive` بدون متغيرات مشتركة). ثبّت الفرق بين **Direct** و**Indirect** (الـ mailboxes وملكيتها)، والـ **Blocking** (حالة **rendezvous**)، وأنواع الـ **Buffering** الثلاثة.',
  ),
  summary: t(
    'Independent vs cooperating processes, Shared Memory vs Message Passing, circular bounded-buffer producer–consumer solution, communication links and design questions, direct vs indirect naming and mailbox ownership, synchronization, and buffering.',
    'العمليات المستقلة مقابل المتعاونة، ومقارنة Shared Memory مع Message Passing، وحل الـ circular bounded buffer، ووصلات الاتصال، والتسمية المباشرة وغير المباشرة وملكية الـ mailbox، والتزامن والـ buffering.',
  ),
  estimatedMinutes: 18,
  quizId: 'quiz-c3-ipc',
  crossRefQuestionIds: [
    'c2-ipc-models-mcq',
    'c2-ipc-models-fill',
    'c2-ipc-operations-2024',
    'c2-ipc-operations-2020',
  ],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Processes within a system may be **independent** or **cooperating**. A ==cooperating process== can **affect or be affected by** other processes executing in the system (including sharing data) — not simply any process that creates child processes — and needs an **interprocess communication (IPC)** mechanism.',
        'تنقسم العمليات في النظام إلى **مستقلة (independent)** أو **متعاونة (cooperating)**. الـ ==cooperating process== هي التي يمكنها **التأثير أو التأثر** بعمليات أخرى في النظام (بما في ذلك مشاركة البيانات) — وليس مجرد أي عملية تنشئ أبناء — ولذلك تحتاج آلية **interprocess communication (IPC)**.',
      ),
    },

    part(t('Why cooperate & the two IPC models', 'أسباب التعاون ونموذجا الـ IPC')),
    {
      kind: 'cards',
      columns: 4,
      items: [
        { icon: 'link', title: 'Information sharing', body: t('Several processes access the same shared files or data.', 'وصول عدة عمليات إلى نفس الملفات أو البيانات المشتركة.'), tone: 'cyan' },
        { icon: 'zap', title: 'Computation speedup', body: t('Break a task into subtasks running in parallel on multiple processing cores.', 'تقسيم المهمة لأجزاء فرعية تعمل بالتوازي على عدة أنوية.'), tone: 'amber' },
        { icon: 'puzzle', title: 'Modularity', body: t('Divide system functions into separate specialized processes.', 'تقسيم وظائف النظام إلى عمليات منفصلة ومتخصصة.'), tone: 'violet' },
        { icon: 'handshake', title: 'Convenience', body: t('One user performs multiple tasks (editing, printing, compiling) concurrently.', 'إتاحة تنفيذ عدة مهام للمستخدم في الوقت نفسه بسهولة.'), tone: 'teal' },
      ],
    },
    {
      kind: 'versus',
      title: t('Two IPC models — Message Passing vs Shared Memory', 'نموذجا الـ IPC — تمرير الرسائل مقابل الذاكرة المشتركة'),
      left: { title: '(a) Message passing', icon: 'send', tone: 'rose', tagline: t('Kernel-managed message queue', 'طابور رسائل داخل الـ kernel') },
      right: { title: '(b) Shared memory', icon: 'memory', tone: 'violet', tagline: t('Shared RAM region between processes', 'منطقة ذاكرة مشتركة بين العمليات') },
      rows: [
        {
          aspect: t('How data moves', 'آلية نقل البيانات'),
          left: t('Process A calls `send()`, the **kernel** queues messages (`m0..mn`), and Process B calls `receive()`.', 'تستدعي A الدالة `send()` فيخزّن الـ **kernel** الرسائل في طابور، وتستقبلها B عبر `receive()`.'),
          right: t('Processes read and write a **shared memory region** directly without invoking the kernel per transfer.', 'تقرأ العمليات وتكتب في **منطقة الذاكرة المشتركة** مباشرة دون نداء للـ kernel في كل عملية نقل.'),
        },
        {
          aspect: t('Overhead & speed', 'التكلفة والسرعة'),
          left: t('Every `send()` / `receive()` is a **system call** (higher per-transfer overhead).', 'كل `send()` أو `receive()` يتطلب **system call** للـ kernel.'),
          right: t('System calls needed **only to establish** the shared region; subsequent accesses run at **memory speed**.', 'تُستخدم الـ system calls **عند الإنشاء فقط**، ثم يجري التبادل بسرعة الذاكرة الكاملة.'),
        },
        {
          aspect: t('Best suited for', 'الأنسب لـ'),
          left: t('Exchanging **smaller amounts of data** (no shared-memory conflicts) and **distributed / networked systems**.', 'تبادل **بيانات صغيرة** (بدون تعارضات تزامن يدوية) والأنظمة **الموزّعة عبر الشبكات**.'),
          right: t('Transferring **large volumes of data at maximum speed** on the **same machine** (programmer handles synchronization).', 'نقل **كميات كبيرة من البيانات بأقصى سرعة** على **نفس الجهاز** (مع مسؤولية المبرمج عن التزامن).'),
        },
      ],
    },

    part(t('Producer–consumer with shared memory', 'مشكلة Producer–Consumer باستخدام Shared Memory')),
    {
      kind: 'cards',
      columns: 2,
      intro: t(
        'Classic paradigm for cooperating processes: a **producer** creates information (e.g., compiler → assembly; web server → HTML) consumed by a **consumer** (assembler; web browser) through a shared **buffer**:',
        'نموذج كلاسيكي للعمليات المتعاونة: **producer** ينتج بيانات (مثل compiler → assembler أو web server → browser) ويستهلكها **consumer** عبر **buffer** مشترك:',
      ),
      items: [
        {
          icon: 'trending',
          title: 'Unbounded-buffer',
          body: t('Places **no practical limit** on buffer size. Producer never waits; only the consumer waits when empty.', 'لا يضع **حدًا عمليًا** لحجم الـ buffer؛ لا ينتظر الـ producer أبدًا، وينتظر الـ consumer فقط عندما يفرغ.'),
          tone: 'teal',
        },
        {
          icon: 'archive',
          title: 'Bounded-buffer',
          body: t('Assumes a **fixed buffer size**. Producer waits if full; consumer waits if empty.', 'يفترض **حجمًا ثابتًا** (`BUFFER_SIZE`)؛ ينتظر الـ producer عند الامتلاء والـ consumer عند الفراغ.'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'formula',
      title: t('Circular bounded-buffer conditions', 'شروط الـ Circular Bounded Buffer'),
      formulas: [
        {
          expr: 'Empty: in == out',
          label: t('Consumer spins while no items are available', 'ينتظر الـ consumer طالما لا توجد عناصر'),
          note: t('`in` points to the next free slot; `out` points to the first full slot.', 'يشير `in` لأول خانة فارغة و`out` لأول خانة ممتلئة.'),
        },
        {
          expr: 'Full: (in + 1) % BUFFER_SIZE == out',
          label: t('Producer spins when 1 sentinel slot remains free', 'ينتظر الـ producer عند بقاء خانة واحدة فارغة'),
          note: t('Can use only **`BUFFER_SIZE - 1`** elements so full and empty remain distinguishable.', 'يسمح باستخدام **`BUFFER_SIZE - 1`** عنصرًا فقط للتمييز بين حالتَي الامتلاء والفراغ.'),
        },
      ],
    },
    {
      kind: 'code',
      title: 'Bounded-buffer shared-memory solution',
      language: 'c',
      code: `#define BUFFER_SIZE 10
typedef struct {
    ...
} item;

item buffer[BUFFER_SIZE];
int in = 0;
int out = 0;

/* Producer */
item next_produced;
while (true) {
    /* produce an item in next_produced */
    while (((in + 1) % BUFFER_SIZE) == out)
        ;   /* do nothing -- no free buffers */
    buffer[in] = next_produced;
    in = (in + 1) % BUFFER_SIZE;
}

/* Consumer */
item next_consumed;
while (true) {
    while (in == out)
        ;   /* do nothing -- nothing to consume */
    next_consumed = buffer[out];
    out = (out + 1) % BUFFER_SIZE;
    /* consume the item in next_consumed */
}`,
      caption: t(
        'Circular-array shared-memory solution holding at most `BUFFER_SIZE - 1` items.',
        'حل المصفوفة الدائرية بالذاكرة المشتركة؛ يستوعب بحد أقصى `BUFFER_SIZE - 1` عنصرًا.',
      ),
    },
    {
      kind: 'visual',
      id: 'bounded-buffer',
      title: t('Run the circular bounded buffer', 'جرّب الـ Circular Bounded Buffer عمليًا'),
      caption: t(
        'Produce, fill to 9, and consume to watch `in` and `out` wrap around and see why the final guard slot remains unused.',
        'جرّب الإنتاج والاستهلاك وشاهد دوران المؤشرين `in` و`out` والخانة الفاصلة المحجوزة.',
      ),
    },

    part(t('Message passing: links, naming & mailboxes', 'تمرير الرسائل: الروابط، والتسمية، والـ Mailboxes')),
    {
      kind: 'flow',
      title: t('Message-passing essentials', 'أساسيات الـ Message Passing'),
      steps: [
        {
          icon: 'link',
          label: 'Establish communication link',
          detail: t('If processes P and Q wish to communicate, a ==communication link must exist== between them.', 'إذا أرادت عمليتان P و Q التواصل، فلا بد من ==وجود communication link== بينهما.'),
          tone: 'violet',
        },
        {
          icon: 'send',
          label: 'send(message)',
          detail: t('Communicates and **synchronizes actions** without shared variables; message size is fixed or variable.', 'يتيح التواصل و**مزامنة الأفعال** بدون متغيرات مشتركة؛ بحجم رسالة ثابت أو متغيّر.'),
          tone: 'cyan',
        },
        {
          icon: 'inbox',
          label: 'receive(message)',
          detail: t('Retrieves messages from the link according to naming, synchronization, and buffering rules.', 'يستقبل الرسائل وفق قواعد التسمية والتزامن والـ buffering.'),
          tone: 'teal',
        },
      ],
      caption: t(
        'Logical link implementation covers three axes — **direct or indirect**, **synchronous or asynchronous**, and **automatic or explicit buffering** — guided by six design questions: how links are established, whether >2 processes can share a link, how many links per pair, link capacity, fixed vs variable message size, and unidirectional vs bidirectional flow.',
        'يتحدد التنفيذ المنطقي لوصلة الاتصال بثلاثة محاور (**direct أو indirect**، و**synchronous أو asynchronous**، و**automatic أو explicit buffering**)، وتُجاب فيه ستة أسئلة تصميم: كيفية إنشاء الوصلة، وإمكانية ربط أكثر من عمليتين، وعدد الوصلات لكل زوج، وسعة الوصلة، وحجم الرسالة ثابت أم متغير، والاتجاه أحادي أم ثنائي.',
      ),
    },
    {
      kind: 'versus',
      title: t('Fixed-size vs variable-size messages', 'الرسائل ثابتة الحجم مقابل متغيّرة الحجم'),
      left: { title: 'Fixed-size messages', icon: 'archive', tone: 'cyan', tagline: t('Simpler OS, harder programming', 'أبسط للنظام وأصعب للمبرمج') },
      right: { title: 'Variable-size messages', icon: 'boxes', tone: 'amber', tagline: t('Harder OS, simpler programming', 'أعقد للنظام وأسهل للمبرمج') },
      rows: [
        {
          aspect: t('System implementation', 'التنفيذ في النظام'),
          left: t('**Straightforward** at the system level', '**مباشر وبسيط** على مستوى نظام التشغيل'),
          right: t('**More complex** system-level buffer management', '**أكثر تعقيدًا** في إدارة ذاكرة النظام'),
        },
        {
          aspect: t('Programming task', 'مهمة المبرمج'),
          left: t('**More difficult** — apps must split or pad data', '**أصعب** — يضطر المبرمج لتقسيم أو تكميل البيانات'),
          right: t('**Simpler** — send data at its natural length', '**أبسط** — إرسال البيانات بطولها الطبيعي مباشرة'),
        },
      ],
    },
    {
      kind: 'versus',
      title: t('Direct vs indirect communication (naming)', 'التواصل المباشر (Direct) مقابل غير المباشر (Indirect)'),
      left: { title: 'Direct', icon: 'user', tone: 'cyan', tagline: t('Processes name each other explicitly', 'تسمية العملية الأخرى صراحةً') },
      right: { title: 'Indirect', icon: 'inbox', tone: 'amber', tagline: t('Messages pass via mailboxes (ports)', 'التبادل عبر mailboxes أو ports') },
      rows: [
        {
          aspect: t('Primitives', 'العمليات'),
          left: t('`send(P, message)` · `receive(Q, message)` (symmetric explicit naming)', 'إرسال بـ `send(P, message)` واستقبال بـ `receive(Q, message)` (تسمية صريحة متماثلة)'),
          right: t('`send(A, message)` · `receive(A, message)` (`A` = mailbox/port with unique ID)', 'إرسال بـ `send(A, message)` واستقبال بـ `receive(A, message)` حيث `A` mailbox له ID فريد'),
        },
        {
          aspect: t('Link creation', 'إنشاء الوصلة'),
          left: t('Established **automatically** once processes name each other', 'تُنشأ **تلقائيًا (automatically)** بمجرد تسمية العمليتين لبعضهما'),
          right: t('Established **only if** processes share a common mailbox', 'تُنشأ **فقط إذا** تشاركت العمليات نفس الـ mailbox'),
        },
        {
          aspect: t('Processes per link', 'عدد العمليات لكل وصلة'),
          left: t('Associated with ==exactly one pair== (2 processes)', 'ترتبط بـ ==زوج واحد بالضبط== (عمليتين فقط)'),
          right: t('May be associated with **many processes**', 'قد ترتبط بـ **عدة عمليات**'),
        },
        {
          aspect: t('Links per pair', 'عدد الوصلات لكل زوج'),
          left: t('==Exactly one link== between each pair', '==وصلة واحدة فقط== بين كل زوج'),
          right: t('Each pair may share **several communication links**', 'يمكن للزوج مشاركة **عدة وصلات اتصال**'),
        },
        {
          aspect: t('Direction', 'الاتجاه'),
          left: t('Unidirectional, but usually **bidirectional**', 'أحادية الاتجاه، لكنها غالبًا **ثنائية الاتجاه (bidirectional)**'),
          right: t('Unidirectional or bidirectional', 'أحادية أو ثنائية الاتجاه'),
        },
      ],
      trap: t(
        '==Mailboxes (ports) belong ONLY to indirect communication== — never direct. In direct communication, a link serves **exactly two processes** with **exactly one link** per pair.',
        '==الـ mailboxes (أو الـ ports) خاصة بالتواصل غير المباشر (indirect) فقط== — وليست في المباشر أبدًا. وفي التواصل المباشر تربط الوصلة **عمليتين فقط** بـ **وصلة واحدة** لكل زوج.',
      ),
    },
    {
      kind: 'versus',
      title: t('Mailbox operations & ownership: Process-owned vs OS-owned', 'عمليات الـ Mailbox وملكيته: مملوك لعملية مقابل مملوك للـ OS'),
      left: { title: 'Owned by a Process', icon: 'user', tone: 'teal', tagline: t('Only the owner can receive', 'المالك فقط يقدر يستقبل') },
      right: { title: 'Owned by the OS', icon: 'shield', tone: 'violet', tagline: t('Independent OS-managed mailbox', 'كائن مستقل يديره نظام التشغيل') },
      rows: [
        {
          aspect: t('Three operations', 'العمليات الثلاث'),
          left: t('**Create** a new mailbox · **Send / receive** messages (**only the owner process can receive** through its mailbox) · **Destroy** the mailbox by the owner', '**إنشاء** mailbox جديد · **إرسال / استقبال** (**العملية المالكة فقط** تستقبل من صندوقها) · **حذف (destroy)** بواسطة المالك'),
          right: t('Created and owned by the OS; OS provides operations to **create**, **send/receive**, and **destroy** mailboxes', 'يُنشئه ويمتلكه الـ OS، ويوفّر عمليات الإنشاء والإرسال والاستقبال والحذف'),
        },
        {
          aspect: t('Sharing ambiguity', 'مشكلة مشاركة الاستقبال'),
          left: t('None — only the owner receives.', 'لا يوجد تعارض لأن المستقبل واحد فقط (المالك).'),
          right: t('When `P1`, `P2`, `P3` share OS mailbox `A` (`P1` sends; `P2`, `P3` receive), solutions are: (1) allow a link with **at most 2 processes**, (2) allow **only one process at a time** to execute `receive()`, or (3) **select receiver arbitrarily** and notify the sender.', 'إذا اشتركت `P1` و`P2` و`P3` في صندوق `A` مملوك للـ OS (`P1` ترسل و`P2` و`P3` تستقبلان)، فالحلول هي: (1) السماح بعمليتين على الأكثر لكل وصلة، (2) السماح لعملية واحدة في المرة بتنفيذ `receive()`، أو (3) اختيار مستقبل عشوائي وإبلاغ المرسل.'),
        },
      ],
    },

    part(t('Synchronization & buffering matrix', 'مصفوفة التزامن والـ Buffering')),
    {
      kind: 'table',
      caption: t('Synchronization: Blocking = Synchronous · Non-blocking = Asynchronous', 'التزامن: الـ Blocking متزامن (Synchronous) والـ Non-blocking غير متزامن (Asynchronous)'),
      headers: [t('Mode', 'النمط'), t('send()', 'عملية send()'), t('receive()', 'عملية receive()')],
      rows: [
        [
          t('**Blocking (synchronous)**', '**Blocking (متزامن / synchronous)**'),
          t('Sender is **blocked until the message is received**.', 'يتوقف المرسل **حتى يتم استلام الرسالة**.'),
          t('Receiver is **blocked until a message is available**.', 'يتوقف المستقبل **حتى تتوفر رسالة**.'),
        ],
        [
          t('**Non-blocking (asynchronous)**', '**Non-blocking (غير متزامن / asynchronous)**'),
          t('Sender **sends the message and continues**.', 'يرسل المرسل الرسالة **ويواصل التنفيذ فورًا**.'),
          t('Receiver receives either **a valid message or a `null` message**.', 'يستلم المستقبل فورًا **رسالة صالحة أو `null`**.'),
        ],
      ],
      trap: t(
        'When **both `send()` and `receive()` are blocking**, we have a ==rendezvous== — making the producer–consumer solution trivial.',
        'عندما تكون كل من `send()` و`receive()` في وضع **blocking** معًا تُسمّى الحالة ==rendezvous==، ويصبح حل producer–consumer بسيطًا جدًا.',
      ),
    },
    {
      kind: 'table',
      caption: t('Queue buffering modes attached to a communication link', 'أنماط تخزين الرسائل المؤقت (Buffering) على وصلة الاتصال'),
      headers: [t('Capacity type', 'نوع السعة'), t('Queue length', 'سعة الطابور'), t('Buffering?', 'وجود Buffering'), t('Sender blocking rule', 'متى ينتظر المرسل؟')],
      rows: [
        [
          t('**Zero capacity**', '**سعة صفرية (Zero capacity)**'),
          t('`0` messages', 'صفر رسائل (`0`)'),
          t('==Without buffering==', '==بدون buffering=='),
          t('**Sender must wait for receiver** (**rendezvous**).', '**ينتظر المرسل دائمًا حتى يستلم المستقبل** (**rendezvous**).'),
        ],
        [
          t('**Bounded capacity**', '**سعة محدودة (Bounded capacity)**'),
          t('Finite length `n`', 'طول محدود `n` رسالة'),
          t('With buffering', 'مع buffering محدود'),
          t('**Sender must wait if link is full**; otherwise continues.', '**ينتظر فقط إذا امتلأت الوصلة**؛ وإلا يواصل التنفيذ.'),
        ],
        [
          t('**Unbounded capacity**', '**سعة غير محدودة (Unbounded capacity)**'),
          t('Infinite length `∞`', 'طول لا نهائي (`∞`)'),
          t('With buffering', 'مع buffering مفتوح'),
          t('**Sender never waits**.', '**لا ينتظر المرسل أبدًا**.'),
        ],
      ],
      trap: t(
        'Two defining properties of **Zero capacity**: (1) the queue holds ==0 messages== (called a message system ==without buffering==); (2) the sender ==blocks until the receiver receives the message==.',
        'حقيقتان أساسيتان عن **Zero capacity**: (1) الطابور يحمل ==صفر رسائل== (نظام رسائل ==بدون buffering==)؛ (2) المرسل ==يتوقف حتى يستلم المستقبل الرسالة==.',
      ),
    },
    {
      kind: 'code',
      title: 'Rendezvous: trivial message-passing producer–consumer',
      language: 'c',
      code: `/* Producer */
message next_produced;
while (true) {
    /* produce an item in next_produced */
    send(next_produced);      /* blocks until consumer calls receive() */
}

/* Consumer */
message next_consumed;
while (true) {
    receive(next_consumed);   /* blocks until producer calls send() */
    /* consume the item in next_consumed */
}`,
      caption: t(
        'With both `send()` and `receive()` blocking (rendezvous), producer and consumer synchronize automatically.',
        'مع وضع rendezvous (`send()` و`receive()` كلاهما blocking)، يتزامن الـ producer والـ consumer تلقائيًا.',
      ),
    },
    {
      kind: 'visual',
      id: 'message-buffering',
      title: t('Buffering & blocking lab', 'معمل الـ Buffering والتزامن'),
      caption: t(
        'Compare zero, bounded (`n = 3`), and unbounded link capacities — and toggle blocking vs non-blocking `receive()` to observe `null` returns.',
        'قارن بين السعة الصفرية والمحدودة وغير المحدودة، وبدّل بين الاستقبال المتزامن وغير المتزامن لملاحظة إرجاع `null`.',
      ),
    },

    {
      kind: 'recap',
      items: [
        t('Four cooperation reasons: information sharing, computation speedup, modularity, convenience.', 'أسباب التعاون الأربع: مشاركة المعلومات، تسريع الحسابات، التقسيم لوحدات (modularity)، والراحة (convenience).'),
        t('Two IPC models: Shared Memory (fast on same machine) and Message Passing (`send`/`receive` without shared variables, communicates and synchronizes).', 'نموذجا الـ IPC: الذاكرة المشتركة (أسرع على نفس الجهاز) وتمرير الرسائل (`send`/`receive` بدون متغيرات مشتركة للتواصل والمزامنة).'),
        t('Circular bounded buffer: empty `in == out`, full `(in + 1) % BUFFER_SIZE == out` → max `BUFFER_SIZE - 1` items.', 'الـ Circular bounded buffer: فارغ عند `in == out` وممتلئ عند `(in + 1) % BUFFER_SIZE == out` بحد أقصى `BUFFER_SIZE - 1` عنصرًا.'),
        t('Direct: names processes explicitly, automatic link, exactly 2 processes, 1 link per pair. Indirect: mailboxes (ports), many processes, several links; process-owned (only owner receives) vs OS-owned.', 'الـ Direct: تسمية صريحة، وصلة تلقائية، عمليتان بالضبط، وصلة واحدة لكل زوج. والـ Indirect: mailboxes (ports)، عدة عمليات وعدة وصلات.'),
        t('Blocking = synchronous (both blocking = rendezvous); Zero capacity = 0 messages (no buffering, sender waits); Bounded waits if full; Unbounded never waits.', 'الـ Blocking متزامن (كلاهما معًا = rendezvous)؛ والـ Zero capacity = 0 رسائل بدون buffering والمرسل ينتظر؛ والـ Bounded ينتظر عند الامتلاء؛ والـ Unbounded لا ينتظر أبدًا.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Cooperating process', definition: t('A process that can affect or be affected by other processes, including sharing data.', 'عملية يمكنها التأثير أو التأثر بعمليات أخرى، بما في ذلك مشاركة البيانات.') },
    { term: 'Bounded buffer', definition: t('Fixed-size shared buffer where the producer waits when full and consumer waits when empty.', 'مخزن مؤقت مشترك بحجم ثابت؛ ينتظر المنتج عند الامتلاء والمستهلك عند الفراغ.') },
    { term: 'Direct communication', definition: t('Message passing where processes explicitly name each other: `send(P, msg)`, `receive(Q, msg)`.', 'تواصل تسمّي فيه كل عملية الأخرى صراحةً: `send(P, msg)` و`receive(Q, msg)`.') },
    { term: 'Mailbox (port)', definition: t('Uniquely identified object used by indirect communication to send and receive messages.', 'كائن له معرّف فريد يُستخدم في التواصل غير المباشر لإرسال واستقبال الرسائل.') },
    { term: 'Rendezvous', definition: t('Message passing where both `send()` and `receive()` are blocking (synchronous).', 'حالة تزامن تكون فيها كل من `send()` و`receive()` في وضع blocking.') },
    { term: 'Zero capacity', definition: t('Link queue of length 0 (without buffering); sender always waits until receiver receives the message.', 'طابور سعته صفر (بدون buffering)؛ ينتظر المرسل دائمًا حتى يستلم المستقبل الرسالة.') },
  ],
}
