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
  tldr: t('Cooperating processes communicate via **Shared Memory** (fastest on one machine; programmer manages sync) or **Message Passing** (kernel-managed `send`/`receive` without shared variables). Master **Direct** vs **Indirect** (mailboxes & ownership), **Blocking** vs **Non-blocking** (**rendezvous**), and **Zero / Bounded / Unbounded** buffering.', 'الـ cooperating processes بتتكلم بـ **Shared Memory** (الأسرع على نفس الجهاز، والمبرمج مسؤول عن الـ synchronization) أو **Message Passing** (الـ kernel بينقل بـ `send`/`receive` ومن غير shared variables). واعرف الفرق بين **Direct** و **Indirect** (الـ mailboxes ومين صاحبها)، والـ **Blocking** (والـ **rendezvous**)، و3 أنواع **Buffering**.'),
  summary: t('Independent vs cooperating processes, Shared Memory vs Message Passing, circular bounded-buffer producer–consumer solution, communication links and design questions, direct vs indirect naming and mailbox ownership, synchronization, and buffering.', 'الـ independent والـ cooperating processes، و Shared Memory و Message Passing، والـ circular bounded buffer، والـ communication links، والـ direct والـ indirect naming وصاحب الـ mailbox، والـ synchronization والـ buffering.'),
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
      text: t('Processes within a system may be **independent** or **cooperating**. A ==cooperating process== can **affect or be affected by** other processes executing in the system (including sharing data) — not simply any process that creates child processes — and needs an **interprocess communication (IPC)** mechanism.', 'الـ processes يا **independent** يا **cooperating**. الـ ==cooperating process== هي اللي ممكن **تأثّر أو تتأثر** بـ processes تانية (ومنها إنهم يشتركوا في data)، مش مجرد أي process ليها children. ودي محتاجة **interprocess communication (IPC)**.'),
    },

    part(t('Why cooperate & the two IPC models', 'ليه الـ processes بتتعاون، ونوعين الـ IPC'),
      t('Each process has its own memory and cannot see the memory of others. That is good for protection, but sometimes processes must work together, such as a browser tab and the browser itself. They need a way to exchange data: **interprocess communication (IPC)**. Either they share a piece of memory, or the kernel carries messages between them.', 'كل process ليها memory خاصة بيها ومبتشوفش memory غيرها. ده كويس للحماية، بس أحيانًا الـ processes لازم تشتغل مع بعض، زي الـ tab والمتصفح نفسه. فمحتاجين طريقة يتبادلوا بيها data: الـ **interprocess communication (IPC)**. يا إما يشتركوا في حتة memory، يا إما الـ kernel ينقل رسايل بينهم.')),
    {
      kind: 'cards',
      columns: 4,
      items: [
        { icon: 'link', title: 'Information sharing', body: t('Several processes access the same shared files or data.', 'كذا process عايزين نفس الـ files أو الـ data.'), tone: 'cyan' },
        { icon: 'zap', title: 'Computation speedup', body: t('Break a task into subtasks running in parallel on multiple processing cores.', 'نقسم الشغل أجزاء تشتغل بالتوازي على كذا core.'), tone: 'amber' },
        { icon: 'puzzle', title: 'Modularity', body: t('Divide system functions into separate specialized processes.', 'نقسم وظائف النظام على processes منفصلة.'), tone: 'violet' },
        { icon: 'handshake', title: 'Convenience', body: t('One user performs multiple tasks (editing, printing, compiling) concurrently.', 'المستخدم يعمل كذا حاجة في نفس الوقت.'), tone: 'teal' },
      ],
    },
    {
      kind: 'versus',
      title: t('Two IPC models — Message Passing vs Shared Memory', 'نوعين الـ IPC: message passing و shared memory'),
      left: { title: '(a) Message passing', icon: 'send', tone: 'rose', tagline: t('Kernel-managed message queue', 'queue رسايل في الـ kernel') },
      right: { title: '(b) Shared memory', icon: 'memory', tone: 'violet', tagline: t('Shared RAM region between processes', 'حتة RAM مشتركة بين الـ processes') },
      rows: [
        {
          aspect: t('How data moves', 'الـ data بتتنقل إزاي'),
          left: t('Process A calls `send()`, the **kernel** queues messages (`m0..mn`), and Process B calls `receive()`.', 'A بتنادي `send()`، والـ **kernel** بيحط الرسالة في queue، و B بتاخدها بـ `receive()`.'),
          right: t('Processes read and write a **shared memory region** directly without invoking the kernel per transfer.', 'الـ processes بتقرا وتكتب في **shared region** مباشرة، من غير kernel call كل مرة.'),
        },
        {
          aspect: t('Overhead & speed', 'التكلفة والسرعة'),
          left: t('Every `send()` / `receive()` is a **system call** (higher per-transfer overhead).', 'كل `send()` أو `receive()` محتاج **system call**.'),
          right: t('System calls needed **only to establish** the shared region; subsequent accesses run at **memory speed**.', 'محتاجين system calls **وإحنا بنعمل الـ region بس**، وبعد كده السرعة سرعة الـ memory.'),
        },
        {
          aspect: t('Best suited for', 'أحسن لما'),
          left: t('Exchanging **smaller amounts of data** (no shared-memory conflicts) and **distributed / networked systems**.', 'الـ **data صغيرة** (ومفيش تعارض تقلق منه) أو الأنظمة **distributed على network**.'),
          right: t('Transferring **large volumes of data at maximum speed** on the **same machine** (programmer handles synchronization).', 'الـ **data كبيرة وعايزين أقصى سرعة** على **نفس الجهاز** (والمبرمج يعمل الـ synchronization بنفسه).'),
        },
      ],
    },

    part(t('Producer–consumer with shared memory', 'الـ producer–consumer بالـ shared memory'),
      t('One process makes data (**producer**) and another uses it (**consumer**), but not at the same speed. So they put a **buffer** between them, like a shelf between a cook and a waiter. If the shelf is full the cook waits; if it is empty the waiter waits. Here the shelf is an array used in a circle: after the last slot we return to slot 0, which is what `% BUFFER_SIZE` does.', 'process بتطلّع data (**producer**) وواحدة تانية بتستخدمها (**consumer**)، بس مش بنفس السرعة. فبنحط بينهم **buffer**، زي الرف اللي بين الطباخ والويتر. لو الرف اتملى الطباخ يستنى، ولو فاضي الويتر يستنى. والرف هنا array بنلف فيها: بعد آخر خانة نرجع لخانة 0، وده اللي بيعمله `% BUFFER_SIZE`.')),
    {
      kind: 'cards',
      columns: 2,
      intro: t('Classic paradigm for cooperating processes: a **producer** creates information (e.g., compiler → assembly; web server → HTML) consumed by a **consumer** (assembler; web browser) through a shared **buffer**:', 'مثال مشهور: الـ **producer** بيطلّع data (زي compiler → assembly، أو web server → HTML) والـ **consumer** بيستخدمها (assembler أو browser)، وبينهم **buffer** مشترك:'),
      items: [
        {
          icon: 'trending',
          title: 'Unbounded-buffer',
          body: t('Places **no practical limit** on buffer size. Producer never waits; only the consumer waits when empty.', '**مفيش حد عملي** لحجم الـ buffer. الـ producer عمره ما بيستنى، والـ consumer بيستنى لو فاضي بس.'),
          tone: 'teal',
        },
        {
          icon: 'archive',
          title: 'Bounded-buffer',
          body: t('Assumes a **fixed buffer size**. Producer waits if full; consumer waits if empty.', '**حجم الـ buffer ثابت** (`BUFFER_SIZE`). الـ producer بيستنى لو اتملى، والـ consumer بيستنى لو فاضي.'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'formula',
      title: t('Circular bounded-buffer conditions', 'شروط الـ circular bounded buffer'),
      formulas: [
        {
          expr: 'Empty: in == out',
          label: t('Consumer spins while no items are available', 'الـ consumer بيلف طول ما مفيش items'),
          note: t('`in` points to the next free slot; `out` points to the first full slot.', 'الـ `in` على أول خانة فاضية، والـ `out` على أول خانة فيها item.'),
        },
        {
          expr: 'Full: (in + 1) % BUFFER_SIZE == out',
          label: t('Producer spins when 1 sentinel slot remains free', 'الـ producer بيلف لما تفضل خانة واحدة فاضية'),
          note: t('Can use only **`BUFFER_SIZE - 1`** elements so full and empty remain distinguishable.', 'بنستخدم **`BUFFER_SIZE - 1`** items بس، عشان نفرّق بين "مليان" و"فاضي".'),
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
      caption: t('Circular-array shared-memory solution holding at most `BUFFER_SIZE - 1` items.', 'الحل بالـ circular array والـ shared memory، وبيشيل `BUFFER_SIZE - 1` items بالكتير.'),
    },
    {
      kind: 'visual',
      id: 'bounded-buffer',
      title: t('Run the circular bounded buffer', 'جرّب الـ circular bounded buffer'),
      caption: t('Produce, fill to 9, and consume to watch `in` and `out` wrap around and see why the final guard slot remains unused.', 'اعمل produce، واملاه لحد 9، و consume، وشوف `in` و `out` بيلفوا والخانة الفاضية المحجوزة.'),
    },

    part(t('Message passing: links, naming & mailboxes', 'الـ message passing: links و naming و mailboxes'),
      t('In message passing the processes share nothing; they only call `send()` and `receive()`. Before that they need a **communication link**, and we must decide how to address the message. You can write the person’s name on it (**direct**) or put it in a shared mailbox (**indirect**). A **mailbox** is also called a **port**.', 'في الـ message passing الـ processes مبيشتركوش في حاجة، بينادوا `send()` و `receive()` بس. وقبلها لازم يبقى فيه **communication link**، ونقرر الرسالة هتروح لمين إزاي. يا تكتب عليها اسم الشخص (**direct**)، يا تحطها في صندوق مشترك (**indirect**). والـ **mailbox** اسمه كمان **port**.')),
    {
      kind: 'flow',
      title: t('Message-passing essentials', 'أساسيات الـ message passing'),
      steps: [
        {
          icon: 'link',
          label: 'Establish communication link',
          detail: t('If processes P and Q wish to communicate, a ==communication link must exist== between them.', 'لو P و Q عايزين يتكلموا، لازم يبقى فيه ==communication link== بينهم.'),
          tone: 'violet',
        },
        {
          icon: 'send',
          label: 'send(message)',
          detail: t('Communicates and **synchronizes actions** without shared variables; message size is fixed or variable.', 'بيتكلموا و**ينظّموا شغلهم مع بعض** من غير shared variables. وحجم الرسالة ثابت أو متغيّر.'),
          tone: 'cyan',
        },
        {
          icon: 'inbox',
          label: 'receive(message)',
          detail: t('Retrieves messages from the link according to naming, synchronization, and buffering rules.', 'بياخد الرسايل حسب قواعد الـ naming والـ synchronization والـ buffering.'),
          tone: 'teal',
        },
      ],
      caption: t('Logical link implementation covers three axes — **direct or indirect**, **synchronous or asynchronous**, and **automatic or explicit buffering** — guided by six design questions: how links are established, whether >2 processes can share a link, how many links per pair, link capacity, fixed vs variable message size, and unidirectional vs bidirectional flow.', 'الـ logical link فيه 3 اختيارات (**direct أو indirect**، و **synchronous أو asynchronous**، و **automatic أو explicit buffering**)، و6 أسئلة: الـ link بيتعمل إزاي؟ ينفع لأكتر من اتنين؟ كام link بين كل اتنين؟ الـ capacity قد إيه؟ حجم الرسالة ثابت ولا متغيّر؟ اتجاه واحد ولا اتنين؟'),
    },
    {
      kind: 'versus',
      title: t('Fixed-size vs variable-size messages', 'رسايل بحجم ثابت ورسايل بحجم متغيّر'),
      left: { title: 'Fixed-size messages', icon: 'archive', tone: 'cyan', tagline: t('Simpler OS, harder programming', 'أسهل للـ OS وأصعب للمبرمج') },
      right: { title: 'Variable-size messages', icon: 'boxes', tone: 'amber', tagline: t('Harder OS, simpler programming', 'أصعب للـ OS وأسهل للمبرمج') },
      rows: [
        {
          aspect: t('System implementation', 'التنفيذ في النظام'),
          left: t('**Straightforward** at the system level', '**سهل ومباشر** على مستوى النظام'),
          right: t('**More complex** system-level buffer management', '**أعقد** على مستوى النظام'),
        },
        {
          aspect: t('Programming task', 'شغل المبرمج'),
          left: t('**More difficult** — apps must split or pad data', '**أصعب**: لازم يقسّم الـ data أو يكمّلها'),
          right: t('**Simpler** — send data at its natural length', '**أسهل**: يبعت الـ data بطولها الطبيعي'),
        },
      ],
    },
    {
      kind: 'versus',
      title: t('Direct vs indirect communication (naming)', 'الـ direct والـ indirect communication'),
      left: { title: 'Direct', icon: 'user', tone: 'cyan', tagline: t('Processes name each other explicitly', 'كل واحد بيسمّي التاني') },
      right: { title: 'Indirect', icon: 'inbox', tone: 'amber', tagline: t('Messages pass via mailboxes (ports)', 'الرسايل بتعدّي على mailboxes أو ports') },
      rows: [
        {
          aspect: t('Primitives', 'الـ operations'),
          left: t('`send(P, message)` · `receive(Q, message)` (symmetric explicit naming)', '`send(P, message)` · `receive(Q, message)` (بنكتب اسم الـ process)'),
          right: t('`send(A, message)` · `receive(A, message)` (`A` = mailbox/port with unique ID)', '`send(A, message)` · `receive(A, message)`، والـ `A` mailbox ليه ID'),
        },
        {
          aspect: t('Link creation', 'الـ link بيتعمل إزاي'),
          left: t('Established **automatically** once processes name each other', '**لوحده (automatically)** أول ما يعرفوا أسامي بعض'),
          right: t('Established **only if** processes share a common mailbox', '**بس لو** عندهم mailbox مشترك'),
        },
        {
          aspect: t('Processes per link', 'كام process لكل link'),
          left: t('Associated with ==exactly one pair== (2 processes)', '==اتنين بالظبط=='),
          right: t('May be associated with **many processes**', 'ممكن **كتير**'),
        },
        {
          aspect: t('Links per pair', 'كام link بين كل اتنين'),
          left: t('==Exactly one link== between each pair', '==link واحد بالظبط=='),
          right: t('Each pair may share **several communication links**', 'ممكن **كذا link**'),
        },
        {
          aspect: t('Direction', 'الاتجاه'),
          left: t('Unidirectional, but usually **bidirectional**', 'ممكن اتجاه واحد، بس غالبًا **bidirectional**'),
          right: t('Unidirectional or bidirectional', 'اتجاه واحد أو اتنين'),
        },
      ],
      trap: t('==Mailboxes (ports) belong ONLY to indirect communication== — never direct. In direct communication, a link serves **exactly two processes** with **exactly one link** per pair.', 'الـ ==mailboxes (ports) في الـ indirect communication بس==، مش في الـ direct أبدًا. وفي الـ direct، الـ link بين **اتنين processes بالظبط**، و**link واحد** لكل اتنين.'),
    },
    {
      kind: 'versus',
      title: t('Mailbox operations & ownership: Process-owned vs OS-owned', 'الـ mailbox: operations ومين صاحبه'),
      left: { title: 'Owned by a Process', icon: 'user', tone: 'teal', tagline: t('Only the owner can receive', 'صاحبه بس اللي يستقبل') },
      right: { title: 'Owned by the OS', icon: 'shield', tone: 'violet', tagline: t('Independent OS-managed mailbox', 'منفصل والـ OS بيديره') },
      rows: [
        {
          aspect: t('Three operations', '3 operations'),
          left: t('**Create** a new mailbox · **Send / receive** messages (**only the owner process can receive** through its mailbox) · **Destroy** the mailbox by the owner', '**Create** mailbox جديد · **Send / Receive** (**الـ process صاحبته بس** تستقبل منه) · صاحبه **يعمله destroy**'),
          right: t('Created and owned by the OS; OS provides operations to **create**, **send/receive**, and **destroy** mailboxes', 'الـ OS بينشئه وبيملكه، وبيوفّر create و send/receive و destroy'),
        },
        {
          aspect: t('Sharing ambiguity', 'لو كذا واحد بيستقبل'),
          left: t('None — only the owner receives.', 'مفيش مشكلة، صاحبه بس اللي بيستقبل.'),
          right: t('When `P1`, `P2`, `P3` share OS mailbox `A` (`P1` sends; `P2`, `P3` receive), solutions are: (1) allow a link with **at most 2 processes**, (2) allow **only one process at a time** to execute `receive()`, or (3) **select receiver arbitrarily** and notify the sender.', 'لو `P1` و `P2` و `P3` عندهم mailbox `A` (`P1` بتبعت و `P2` و `P3` بيستقبلوا)، مين ياخد الرسالة؟ الحلول: (1) link لاتنين بالكتير، (2) واحدة بس تعمل `receive()` في المرة، (3) النظام يختار أي receiver ويعرّف الـ sender.'),
        },
      ],
    },

    part(t('Synchronization & buffering matrix', 'الـ synchronization والـ buffering'),
      t('Two questions remain. First: after calling `send()` or `receive()`, does the process stop until the other side is done (**blocking**), or continue at once (**non-blocking**)? A phone call is blocking; a text message is not. Second: if the receiver is busy, how many messages can wait in the queue? That number is the link’s **capacity**.', 'فاضل سؤالين. الأول: بعد ما تنادي `send()` أو `receive()`، الـ process بتقف لحد ما الطرف التاني يخلص (**blocking**)، ولا بتكمّل على طول (**non-blocking**)؟ المكالمة blocking، ورسالة الواتساب لأ. التاني: لو الـ receiver مشغول، كام رسالة تقدر تستنى في الـ queue؟ العدد ده هو الـ **capacity** بتاعة الـ link.')),
    {
      kind: 'table',
      caption: t('Synchronization: Blocking = Synchronous · Non-blocking = Asynchronous', 'Blocking = Synchronous · Non-blocking = Asynchronous'),
      headers: [t('Mode', 'النوع'), t('send()', 'send()'), t('receive()', 'receive()')],
      rows: [
        [
          t('**Blocking (synchronous)**', '**Blocking (synchronous)**'),
          t('Sender is **blocked until the message is received**.', 'الـ sender **يقف لحد ما الرسالة تتستلم**.'),
          t('Receiver is **blocked until a message is available**.', 'الـ receiver **يقف لحد ما تيجي رسالة**.'),
        ],
        [
          t('**Non-blocking (asynchronous)**', '**Non-blocking (asynchronous)**'),
          t('Sender **sends the message and continues**.', 'الـ sender **يبعت ويكمّل على طول**.'),
          t('Receiver receives either **a valid message or a `null` message**.', 'الـ receiver ياخد **رسالة أو `null`**.'),
        ],
      ],
      trap: t('When **both `send()` and `receive()` are blocking**, we have a ==rendezvous== — making the producer–consumer solution trivial.', 'لما **الـ `send()` والـ `receive()` الاتنين blocking**، ده اسمه ==rendezvous==، والـ producer–consumer بيبقى سهل جدًا.'),
    },
    {
      kind: 'table',
      caption: t('Queue buffering modes attached to a communication link', 'الـ buffering على الـ link'),
      headers: [t('Capacity type', 'الـ capacity'), t('Queue length', 'طول الـ queue'), t('Buffering?', 'فيه buffering؟'), t('Sender blocking rule', 'الـ sender بيستنى إمتى')],
      rows: [
        [
          t('**Zero capacity**', '**Zero capacity**'),
          t('`0` messages', '`0` رسايل'),
          t('==Without buffering==', '==من غير buffering=='),
          t('**Sender must wait for receiver** (**rendezvous**).', '**الـ sender لازم يستنى الـ receiver** (**rendezvous**).'),
        ],
        [
          t('**Bounded capacity**', '**Bounded capacity**'),
          t('Finite length `n`', 'طول محدود `n`'),
          t('With buffering', 'فيه buffering'),
          t('**Sender must wait if link is full**; otherwise continues.', '**الـ sender يستنى لو الـ link اتملى**، غير كده يكمّل.'),
        ],
        [
          t('**Unbounded capacity**', '**Unbounded capacity**'),
          t('Infinite length `∞`', 'طول مالوش نهاية `∞`'),
          t('With buffering', 'فيه buffering'),
          t('**Sender never waits**.', '**الـ sender عمره ما بيستنى**.'),
        ],
      ],
      trap: t('Two defining properties of **Zero capacity**: (1) the queue holds ==0 messages== (called a message system ==without buffering==); (2) the sender ==blocks until the receiver receives the message==.', 'حاجتين عن الـ **zero capacity**: (1) الـ queue فيها ==صفر رسايل== (نظام ==من غير buffering==). (2) الـ sender ==بيقف لحد ما الـ receiver ياخد الرسالة==.'),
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
      caption: t('With both `send()` and `receive()` blocking (rendezvous), producer and consumer synchronize automatically.', 'مع الـ rendezvous (الـ `send()` والـ `receive()` الاتنين blocking)، الـ producer والـ consumer بيستنوا بعض لوحدهم.'),
    },
    {
      kind: 'visual',
      id: 'message-buffering',
      title: t('Buffering & blocking lab', 'جرّب الـ buffering والـ blocking'),
      caption: t('Compare zero, bounded (`n = 3`), and unbounded link capacities — and toggle blocking vs non-blocking `receive()` to observe `null` returns.', 'قارن zero و bounded (`n = 3`) و unbounded، وبدّل الـ receive بين blocking و non-blocking وشوف الـ `null`.'),
    },

    {
      kind: 'recap',
      items: [
        t('Four cooperation reasons: information sharing, computation speedup, modularity, convenience.', '4 أسباب للتعاون: information sharing و computation speedup و modularity و convenience.'),
        t('Two IPC models: Shared Memory (fast on same machine) and Message Passing (`send`/`receive` without shared variables, communicates and synchronizes).', 'نوعين IPC: Shared Memory (أسرع على نفس الجهاز) و Message Passing (`send`/`receive` من غير shared variables).'),
        t('Circular bounded buffer: empty `in == out`, full `(in + 1) % BUFFER_SIZE == out` → max `BUFFER_SIZE - 1` items.', 'الـ circular bounded buffer: فاضي لو `in == out`، ومليان لو `(in + 1) % BUFFER_SIZE == out`، وأقصى عدد `BUFFER_SIZE - 1`.'),
        t('Direct: names processes explicitly, automatic link, exactly 2 processes, 1 link per pair. Indirect: mailboxes (ports), many processes, several links; process-owned (only owner receives) vs OS-owned.', 'الـ Direct: بنسمّي الـ process، والـ link بيتعمل لوحده، اتنين بالظبط، link واحد. الـ Indirect: mailboxes (ports)، كذا process وكذا link.'),
        t('Blocking = synchronous (both blocking = rendezvous); Zero capacity = 0 messages (no buffering, sender waits); Bounded waits if full; Unbounded never waits.', 'Blocking = synchronous (الاتنين مع بعض = rendezvous). الـ zero capacity = 0 رسايل ومن غير buffering والـ sender يستنى، والـ bounded يستنى لو اتملى، والـ unbounded عمره ما يستنى.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Cooperating process', definition: t('A process that can affect or be affected by other processes, including sharing data.', 'process ممكن تأثّر في processes تانية أو تتأثر بيها، ومنها إنهم يشتركوا في data.') },
    { term: 'Bounded buffer', definition: t('Fixed-size shared buffer where the producer waits when full and consumer waits when empty.', 'buffer مشترك حجمه ثابت: الـ producer بيستنى لو اتملى، والـ consumer بيستنى لو فاضي.') },
    { term: 'Direct communication', definition: t('Message passing where processes explicitly name each other: `send(P, msg)`, `receive(Q, msg)`.', 'كل process بتسمّي التانية: `send(P, msg)` و `receive(Q, msg)`.') },
    { term: 'Mailbox (port)', definition: t('Uniquely identified object used by indirect communication to send and receive messages.', 'صندوق ليه ID، بنبعت ونستقبل منه في الـ indirect communication.') },
    { term: 'Rendezvous', definition: t('Message passing where both `send()` and `receive()` are blocking (synchronous).', 'لما الـ `send()` والـ `receive()` الاتنين blocking.') },
    { term: 'Zero capacity', definition: t('Link queue of length 0 (without buffering); sender always waits until receiver receives the message.', 'queue مبتشيلش ولا رسالة (من غير buffering)؛ الـ sender لازم يستنى الـ receiver.') },
  ],
}
