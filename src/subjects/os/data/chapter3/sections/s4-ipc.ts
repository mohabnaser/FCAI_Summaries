import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Cooperating processes, shared memory (bounded buffer), and message passing (naming, sync, buffering). */
export const ipc: Section = {
  id: 'c3-ipc',
  chapterId: 'chapter-3',
  order: 4,
  kicker: 'Lesson 04',
  title: 'Interprocess Communication',
  shortTitle: 'IPC',
  examWeight: 'high',
  tldr: t(
    'Cooperating processes communicate via Shared Memory (fastest on one machine, programmer handles sync) or Message Passing (kernel-managed send/receive, ideal for small data or distributed systems). Master Direct vs Indirect (mailboxes), Blocking vs Non-blocking (rendezvous), and Zero/Bounded/Unbounded buffering.',
    'الـ cooperating processes بتتواصل عن طريق Shared Memory (الأسرع على نفس الجهاز مع مسؤولية المبرمج عن التزامن) أو Message Passing (بإدارة الـ kernel عبر `send`/`receive` ومناسب للأنظمة الموزعة). ركّز على Direct مقابل Indirect (الـ mailboxes)، والـ Blocking (rendezvous)، وأنواع الـ Buffering التلاتة.',
  ),
  summary: t(
    'Why processes cooperate, Shared Memory vs Message Passing trade-offs, the circular bounded-buffer producer–consumer solution, direct vs indirect naming (mailboxes and ownership), fixed vs variable message size, synchronization, and the unified buffering & blocking matrix.',
    'أسباب تعاون الـ processes، ومقارنة Shared Memory مع Message Passing ومتى نستخدم كل واحد، وحل الـ circular bounded buffer، والـ direct مقابل الـ indirect (وملكية ومشاركة الـ mailbox)، وحجم الرسائل، ومصفوفة التزامن والـ buffering الموحّدة.',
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
        'Processes are either **independent** or **cooperating**. A cooperating process can affect or be affected by other processes (including sharing data) and requires an ==interprocess communication (IPC)== mechanism.',
        'الـ processes يا إما **مستقلة (independent)** يا إما **متعاونة (cooperating)**. الـ cooperating process تقدر تأثّر أو تتأثّر بغيرها (بما في ذلك مشاركة البيانات)، وعشان كده بتحتاج آلية ==interprocess communication (IPC)==.',
      ),
    },

    part(t('Why cooperate & the two IPC models', 'أسباب التعاون وموديلات الـ IPC')),
    {
      kind: 'cards',
      columns: 4,
      items: [
        { icon: 'link', title: 'Information sharing', body: t('Multiple processes access the same shared files or data.', 'كذا process محتاجين يوصلوا لنفس الملفات أو البيانات.'), tone: 'cyan' },
        { icon: 'zap', title: 'Computation speedup', body: t('Break a task into subtasks running in parallel on multiple cores.', 'تقسيم المهمة لأجزاء تشتغل بالتوازي على أكتر من core.'), tone: 'amber' },
        { icon: 'puzzle', title: 'Modularity', body: t('Structure the system cleanly as separate specialized processes.', 'بناء النظام في صورة processes منفصلة ومتخصصة.'), tone: 'violet' },
        { icon: 'handshake', title: 'Convenience', body: t('One user edits, prints, and compiles at the same time.', 'المستخدم يشغّل كذا مهمة في نفس الوقت بسهولة.'), tone: 'teal' },
      ],
    },
    {
      kind: 'versus',
      title: t('Two IPC models — and when to use each', 'موديلين الـ IPC — وإمتى نستخدم كل واحد'),
      left: { title: '(a) Message passing', icon: 'send', tone: 'rose', tagline: t('Kernel-managed message queue', 'طابور رسائل داخل الـ kernel') },
      right: { title: '(b) Shared memory', icon: 'memory', tone: 'violet', tagline: t('Shared RAM region between processes', 'منطقة RAM مشتركة بين الـ processes') },
      rows: [
        {
          aspect: t('How data moves', 'طريقة نقل الداتا'),
          left: t('Process A calls `send()`; the **kernel** queues the message; Process B calls `receive()`.', 'الـ process A بتنادي `send()`، فالـ **kernel** بيحفظ الرسالة في queue، والـ process B بتستقبلها بـ `receive()`.'),
          right: t('Processes read and write the **shared memory region** directly without shared-data kernel calls.', 'الـ processes بتقرا وتكتب في **المنطقة المشتركة** مباشرة كأنها ذاكرتها العادية.'),
        },
        {
          aspect: t('Kernel overhead & speed', 'التكلفة والسرعة'),
          left: t('Every `send()` / `receive()` is a **system call** (slower for large volumes).', 'كل `send()` أو `receive()` بيحتاج **system call** للـ kernel (أبطأ مع البيانات الكبيرة).'),
          right: t('System calls needed **only to set up** the shared region — afterwards accesses run at **full memory speed**.', 'بنحتاج system calls **وقت الإنشاء فقط** — وبعدها القراءة والكتابة بسرعة الذاكرة الكاملة.'),
        },
        {
          aspect: t('Best used when', 'الأنسب في حالة'),
          left: t('Exchanging **smaller amounts of data** (no conflicts to manage) and across **distributed / networked computers**.', 'تبادل **بيانات صغيرة** (بدون وجع دماغ التزامن اليدوي) وأسهل بكتير في **الأنظمة الموزّعة عبر شبكة**.'),
          right: t('Moving **large data at maximum speed** on the **same machine** (programmer handles synchronization).', 'نقل **كميات بيانات كبيرة بأقصى سرعة** على **نفس الجهاز** (بس المبرمج مسؤول عن التزامن).'),
        },
      ],
    },

    part(t('Producer–consumer with shared memory', 'مشكلة الـ Producer–Consumer بالـ Shared Memory')),
    {
      kind: 'cards',
      columns: 2,
      intro: t(
        'Classic cooperating paradigm: a **producer** creates items (e.g. compiler → assembly; web server → HTML) consumed by a **consumer** (assembler; browser) through a shared **buffer**:',
        'النموذج الأشهر للتعاون: **producer** بينتج بيانات (زي الـ compiler للـ assembler، أو الـ web server للـ browser) و**consumer** بيستهلكها من خلال **buffer** مشترك:',
      ),
      items: [
        {
          icon: 'trending',
          title: 'Unbounded buffer',
          body: t('No practical limit on buffer size. **Producer never waits**; only the **consumer waits** if the buffer is empty.', 'مفيش حد عملي لحجم الـ buffer. **الـ producer عمره ما بيستنى**؛ بس **الـ consumer بيستنى** لو الـ buffer فاضي.'),
          tone: 'teal',
        },
        {
          icon: 'archive',
          title: 'Bounded buffer',
          body: t('Fixed buffer size (`BUFFER_SIZE`). **Producer waits** if the buffer is full; **consumer waits** if the buffer is empty.', 'حجم ثابت (`BUFFER_SIZE`). **الـ producer بيستنى** لو الـ buffer مليان؛ **والـ consumer بيستنى** لو فاضي.'),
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
          label: t('Consumer spins while buffer has no items', 'الـ consumer بيستنى طول ما مفيش عناصر'),
          note: t('`in` points to the next free slot; `out` points to the first full slot.', 'المؤشر `in` بيشاور على أول خانة فاضية، و`out` على أول خانة مليانة.'),
        },
        {
          expr: 'Full: (in + 1) % BUFFER_SIZE == out',
          label: t('Producer spins when only 1 slot remains free', 'الـ producer بيستنى لما يتبقى خانة فاضية واحدة'),
          note: t('Using only `in` and `out`, filling the last slot would also make `in == out` (indistinguishable from empty) — so this solution uses **at most `BUFFER_SIZE - 1`** elements.', 'باستخدام `in` و`out` فقط، ملء آخر خانة هيخلّي `in == out` زي الفاضي بالظبط — فعشان نفرّق بينهم الحل ده بيستخدم **`BUFFER_SIZE - 1`** خانة بالكتير.'),
        },
      ],
    },
    {
      kind: 'code',
      title: 'Bounded buffer — shared data, producer & consumer',
      language: 'c',
      code: `#define BUFFER_SIZE 10
item buffer[BUFFER_SIZE];
int in = 0, out = 0;

/* Producer */
while (true) {
    /* produce an item in next_produced */
    while (((in + 1) % BUFFER_SIZE) == out)
        ;   /* do nothing -- buffer full */
    buffer[in] = next_produced;
    in = (in + 1) % BUFFER_SIZE;
}

/* Consumer */
while (true) {
    while (in == out)
        ;   /* do nothing -- buffer empty */
    next_consumed = buffer[out];
    out = (out + 1) % BUFFER_SIZE;
    /* consume the item in next_consumed */
}`,
      caption: t(
        'Correct for one producer and one consumer, using up to `BUFFER_SIZE - 1` slots.',
        'حل صحيح لـ producer واحد مع consumer واحد، ويستغل حتى `BUFFER_SIZE - 1` خانة.',
      ),
    },
    {
      kind: 'visual',
      id: 'bounded-buffer',
      title: t('Run the circular buffer', 'جرّب الـ Circular Buffer عمليًا'),
      caption: t(
        'Produce and consume items and watch `in` chase `out`. Notice why the final slot stays empty.',
        'جرّب الـ produce والـ consume وشوف `in` وهو بيلحق `out`، وليه الخانة الأخيرة لازم تفضل فاضية.',
      ),
    },

    part(t('Message passing: links, naming & mailboxes', 'الـ Message Passing: الروابط، التسمية، والـ Mailboxes')),
    {
      kind: 'flow',
      title: t('Minimum requirements for message passing', 'المتطلبات الأساسية للـ Message Passing'),
      steps: [
        {
          icon: 'link',
          label: 'Establish a link',
          detail: t('If processes P and Q wish to communicate, a ==communication link must exist== between them.', 'لو عمليتين عايزين يتواصلوا، لازم يكون فيه ==communication link== بينهم الأول.'),
          tone: 'violet',
        },
        {
          icon: 'send',
          label: 'send(message)',
          detail: t('First core IPC operation; message size may be fixed or variable.', 'أول عملية أساسية في الـ IPC؛ وحجم الرسالة ممكن يكون ثابت أو متغيّر.'),
          tone: 'cyan',
        },
        {
          icon: 'inbox',
          label: 'receive(message)',
          detail: t('Second core IPC operation; receives messages without shared variables.', 'تاني عملية أساسية في الـ IPC؛ وبتستقبل الرسائل بدون أي shared variables.'),
          tone: 'teal',
        },
      ],
      caption: t(
        'Logical link design covers three axes: **direct vs indirect naming**, **synchronous vs asynchronous** operations, and **automatic vs explicit buffering** (plus link capacity, direction, and message size).',
        'تصميم الـ communication link المنطقي بيعتمد على 3 محاور: **التسمية (direct مقابل indirect)**، **والتزامن (synchronous مقابل asynchronous)**، **والـ buffering** (إلى جانب سعة الرابط، واتجاهه، وحجم الرسالة).',
      ),
    },
    {
      kind: 'versus',
      title: t('Fixed-size vs variable-size messages', 'الرسائل ثابتة الحجم مقابل متغيّرة الحجم'),
      left: { title: 'Fixed-size messages', icon: 'archive', tone: 'cyan', tagline: t('Simpler OS, harder app', 'أسهل للـ OS وأصعب للمبرمج') },
      right: { title: 'Variable-size messages', icon: 'boxes', tone: 'amber', tagline: t('Harder OS, simpler app', 'أصعب للـ OS وأسهل للمبرمج') },
      rows: [
        {
          aspect: t('System implementation', 'التنفيذ داخل الـ OS'),
          left: t('**Straightforward** at the system level', '**سهل وبسيط** على مستوى النظام'),
          right: t('**More complex** system-level buffer management', '**أكثر تعقيدًا** في إدارة الذاكرة على مستوى النظام'),
        },
        {
          aspect: t('Programming task', 'شغل المبرمج'),
          left: t('**Harder** — applications must split or pad data to fit', '**أصعب** — المبرمج لازم يقسّم أو يكمّل البيانات لتناسب الحجم الثابت'),
          right: t('**Simpler** — send data directly at its natural size', '**أبسط** — بتبعت البيانات بحجمها الطبيعي مباشرة'),
        },
      ],
    },
    {
      kind: 'versus',
      title: t('Direct vs indirect communication (naming)', 'التواصل المباشر (Direct) مقابل غير المباشر (Indirect)'),
      left: { title: 'Direct', icon: 'user', tone: 'cyan', tagline: t('Name the other process explicitly', 'سمّي الـ process التانية بالاسم') },
      right: { title: 'Indirect', icon: 'inbox', tone: 'amber', tagline: t('Send/receive via a mailbox (port)', 'التبادل عبر mailbox أو port') },
      rows: [
        {
          aspect: t('Primitives', 'العمليات'),
          left: t('`send(P, message)` · `receive(Q, message)`', 'إرسال لـ process محددة بـ `send(P, message)` واستقبال بـ `receive(Q, message)`'),
          right: t('`send(A, message)` · `receive(A, message)` (`A` = mailbox with unique ID)', 'إرسال لـ mailbox محدد بـ `send(A, message)` واستقبال بـ `receive(A, message)` حيث `A` ليه ID فريد'),
        },
        {
          aspect: t('Link creation', 'إنشاء الرابط'),
          left: t('Established **automatically** once processes name each other', 'بيتعمل **تلقائيًا (automatically)** بمجرد ما كل process تسمّي التانية'),
          right: t('Established **only if** the processes share a common mailbox', 'بيتعمل **فقط لو** الـ processes بيشاركوا نفس الـ mailbox'),
        },
        {
          aspect: t('Processes per link', 'عدد الـ Processes على الرابط'),
          left: t('==Exactly one pair== (2 processes)', '==زوج واحد بالظبط== (اتنين processes بس)'),
          right: t('May be associated with **many processes**', 'ممكن يرتبط بـ **أكتر من process**'),
        },
        {
          aspect: t('Links per pair', 'عدد الروابط بين كل اتنين'),
          left: t('==Exactly one link== per pair', '==رابط واحد بالظبط== بين كل اتنين'),
          right: t('A pair may share **several links** (one per shared mailbox)', 'ممكن الاتنين يشاركوا **كذا رابط** (رابط لكل mailbox مشترك)'),
        },
        {
          aspect: t('Direction', 'الاتجاه'),
          left: t('Unidirectional or (usually) **bidirectional**', 'اتجاه واحد، لكن **غالبًا اتجاهين (bidirectional)**'),
          right: t('Unidirectional or bidirectional', 'اتجاه واحد أو اتجاهين'),
        },
      ],
      trap: t(
        'Top IPC trap: ==mailboxes (ports) belong ONLY to indirect communication== — never direct! And in direct communication, a link serves **exactly two processes** with **exactly one link** per pair.',
        'أشهر فخ في الـ IPC: ==الـ mailboxes (أو الـ ports) خاصة بالـ indirect communication فقط== — مش الـ direct أبدًا! وفي الـ direct، الرابط بيربط **اتنين processes بالظبط** وفيه **رابط واحد بس** بين كل زوج.',
      ),
    },
    {
      kind: 'versus',
      title: t('Mailbox ownership: Process-owned vs OS-owned', 'ملكية الـ Mailbox: مملوك لـ Process مقابل مملوك للـ OS'),
      left: { title: 'Owned by a Process', icon: 'user', tone: 'teal', tagline: t('Part of the owner’s address space', 'جزء من مساحة الـ process المالكة') },
      right: { title: 'Owned by the OS', icon: 'shield', tone: 'violet', tagline: t('Independent kernel object', 'كائن مستقل بيديره الـ kernel') },
      rows: [
        {
          aspect: t('Who can receive', 'مين يقدر يستقبل'),
          left: t('**Only the owner process** receives messages; other processes can only send to it.', '**الـ owner process فقط** هي اللي بتستقبل منه؛ وباقي الـ processes بتبعتله بس.'),
          right: t('Any process granted receive rights via OS operations (`create`, `send`/`receive`, `destroy`).', 'أي process ليها صلاحية الاستقبال عبر عمليات الـ OS (`create` و`send`/`receive` و`destroy`).'),
        },
        {
          aspect: t('Lifetime', 'عمر الـ Mailbox'),
          left: t('Disappears automatically when the **owner process terminates**.', 'بيختفي تلقائيًا بمجرد ما **الـ owner process تنتهي**.'),
          right: t('Persists independently until explicitly **destroyed**.', 'بيفضل موجود مستقلًا لحد ما يتعملّه **destroy** صراحةً.'),
        },
        {
          aspect: t('Sharing ambiguity', 'مشكلة المشاركة'),
          left: t('None — single receiver (the owner).', 'مفيش تعارض لأن المستقبل واحد بس (المالك).'),
          right: t('If P1 sends and P2, P3 both receive on A, OS resolves via: (1) **at most 2 processes** per link, (2) **one `receive()` at a time**, or (3) **arbitrary receiver** chosen and sender notified.', 'لو P1 بعتت وكل من P2 مع P3 عملوا receive من A، الـ OS بيحلها بواحدة من 3 طرق: (1) ربط الـ link بـ **اتنين processes بالكتير**، (2) السماح لـ **process واحدة في المرة** تعمل `receive()`، (3) **اختيار مستقبل عشوائي** وإبلاغ المرسل بهويته.'),
        },
      ],
    },

    part(t('Synchronization & buffering matrix', 'مصفوفة التزامن والـ Buffering')),
    {
      kind: 'table',
      caption: t('Synchronization: Blocking = Synchronous · Non-blocking = Asynchronous', 'التزامن: الـ Blocking يعني Synchronous والـ Non-blocking يعني Asynchronous'),
      headers: [t('Mode', 'الوضع'), t('send()', 'عملية send()'), t('receive()', 'عملية receive()')],
      rows: [
        [
          t('**Blocking (synchronous)**', '**Blocking (متزامن / synchronous)**'),
          t('Sender **blocks until the message is received** by the receiver (or mailbox).', 'الـ sender **بيتعطّل لحد ما الرسالة يتم استلامها**.'),
          t('Receiver **blocks until a message is available**.', 'الـ receiver **بيتعطّل لحد ما توصل رسالة متاحة**.'),
        ],
        [
          t('**Non-blocking (asynchronous)**', '**Non-blocking (غير متزامن / asynchronous)**'),
          t('Sender **sends the message and immediately continues**.', 'الـ sender **بيبعت الرسالة ويكمّل تنفيذ فورًا**.'),
          t('Receiver returns immediately with either **a valid message or `null`**.', 'الـ receiver بياخد فورًا إما **رسالة صحيحة أو `null`**.'),
        ],
      ],
      trap: t(
        'When **both** `send()` and `receive()` are blocking, the pair is called a ==rendezvous== — making producer–consumer trivial with zero manual buffer tracking.',
        'لما عمليتَي `send()` مع `receive()` يكونوا الاتنين **blocking**، التزامن ده اسمه ==rendezvous== — وبيخلّي حل الـ producer–consumer مباشر من غير أي متابعة يدوية للـ buffer.',
      ),
    },
    {
      kind: 'table',
      caption: t('Unified Buffering & Blocking Matrix (queue attached to the communication link)', 'مصفوفة الـ Buffering والانتظار الموحّدة (طابور الرسائل المربوط بالـ link)'),
      headers: [t('Capacity type', 'نوع السعة'), t('Queue size', 'حجم الطابور'), t('Buffering?', 'فيه Buffering؟'), t('When does the sender wait?', 'إمتى الـ sender بيستنى؟')],
      rows: [
        [
          t('**Zero capacity**', '**سعة صفرية (Zero capacity)**'),
          t('`0` messages', 'صفر رسائل (`0`)'),
          t('==Without buffering==', '==بدون buffering=='),
          t('**Always waits** until receiver receives the message (**rendezvous**).', '**بيستنى دايمًا** لحد ما الـ receiver يستلم الرسالة (**rendezvous**).'),
        ],
        [
          t('**Bounded capacity**', '**سعة محدودة (Bounded capacity)**'),
          t('Finite length `n`', 'طول محدود `n` رسالة'),
          t('With buffering', 'فيه buffering محدود'),
          t('**Waits only if the queue is full**; otherwise sends and continues.', '**بيستنى فقط لو الطابور مليان**؛ غير كده بيبعت ويكمّل.'),
        ],
        [
          t('**Unbounded capacity**', '**سعة غير محدودة (Unbounded capacity)**'),
          t('Infinite length `∞`', 'طول لا نهائي (`∞`)'),
          t('With buffering', 'فيه buffering مفتوح'),
          t('**Never waits**.', '**عمره ما بيستنى**.'),
        ],
      ],
      trap: t(
        'Two heavily tested facts on **Zero capacity**: (1) it holds ==0 messages== (never "at least one") and is called a message system ==without buffering==; (2) the sender ==blocks until the receiver receives the message==.',
        'حقيقتين بيتكرروا كتير على **Zero capacity**: (1) بيشيل ==صفر رسائل== (أبدًا مش رسالة واحدة) وبيتسمى نظام رسائل ==بدون buffering==؛ (2) الـ sender ==بيتعطّل لحد ما الـ receiver يستلم الرسالة==.',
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
        'With both `send()` and `receive()` blocking (rendezvous), no `in`/`out` buffer indices are needed.',
        'مع وجود `send()` و`receive()` الاتنين blocking (حالة rendezvous)، مش محتاجين مؤشرات `in` أو `out`.',
      ),
    },
    {
      kind: 'visual',
      id: 'message-buffering',
      title: t('Buffering lab: when does the sender wait?', 'معمل الـ Buffering: إمتى الـ Sender بيتعطّل؟'),
      caption: t(
        'Switch between zero, bounded, and unbounded capacities and send/receive messages to watch blocking behavior live.',
        'بدّل بين الـ zero والـ bounded والـ unbounded capacity وابعت واستقبل رسائل عشان تشوف الانتظار عمليًا.',
      ),
    },

    {
      kind: 'exam',
      title: t('Final exam radar: IPC models, naming & zero capacity', 'رادار الفاينل: موديلات الـ IPC، التسمية، والـ Zero Capacity'),
      body: t(
        'Eleven final-exam items (including four cross-referenced from Chapter 2): naming the two IPC models and the two core message-passing operations; distinguishing direct links from indirect mailboxes (both MCQs, T/F, and a full written essay); checking that a communication link must exist; and identifying zero-capacity blocking and no-buffering behavior.',
        'حداشر سؤال فاينل (منهم أربعة مشتركين مع Chapter 2): تسمية موديلين الـ IPC والعمليتين الأساسيتين في الـ message passing؛ والمقارنة بين الـ direct والـ indirect (في أسئلة الـ MCQ والـ T/F وسؤال مقالي كامل)؛ واشتراط وجود communication link؛ وخصائص الـ zero-capacity queue.',
      ),
      refs: [
        'c3-direct-mailbox-tf',
        'c3-link-must-exist-tf',
        'c3-indirect-mailbox',
        'c3-direct-link-2020',
        'c3-zero-capacity-blocks',
        'c3-zero-capacity-no-buffering',
        'c3-direct-indirect-essay',
        'c2-ipc-models-mcq',
        'c2-ipc-models-fill',
        'c2-ipc-operations-2024',
        'c2-ipc-operations-2020',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Cooperation reasons: information sharing, computation speedup, modularity, convenience.', 'أسباب التعاون: مشاركة المعلومات، وتسريع الحسابات، والـ modularity، والراحة للمستخدم.'),
        t('Two IPC models: Shared Memory (fast on same machine, sync by programmer) and Message Passing (kernel `send`/`receive`, great for small data & distributed systems).', 'موديلين الـ IPC: الـ Shared Memory (سريع على نفس الجهاز والتزامن على المبرمج) والـ Message Passing (بإدارة الـ kernel عبر `send`/`receive` ومناسب للأنظمة الموزعة).'),
        t('Circular bounded buffer: empty `in == out`, full `(in + 1) % BUFFER_SIZE == out` → holds `BUFFER_SIZE - 1` items.', 'الـ Circular bounded buffer: فاضي عند `in == out` ومليان عند `(in + 1) % BUFFER_SIZE == out` وبيستغل `BUFFER_SIZE - 1` خانة.'),
        t('Direct: name process, auto link, exactly 2 processes, 1 link per pair. Indirect: mailbox (port), many processes, several links.', 'الـ Direct: تسمية الـ process، ورابط تلقائي، واتنين بالظبط، ورابط واحد لكل زوج. والـ Indirect: عبر mailbox، وأكتر من process، وعدة روابط.'),
        t('Blocking = synchronous (both blocking = rendezvous). Zero capacity = 0 msgs, no buffering, sender blocks; Bounded waits if full; Unbounded never waits.', 'الـ Blocking متزامن (الاتنين معًا = rendezvous). والـ Zero capacity = 0 رسائل بدون buffering والمرسل يستنى؛ والـ Bounded يستنى لو مليان؛ والـ Unbounded مبيستناش.'),
      ],
    },
  ],
  examFocus: [
    t('Two IPC models: shared memory and message passing; minimum message-passing operations: `send()` and `receive()` over a communication link.', 'موديلين الـ IPC هما shared memory مع message passing؛ والعمليتين الأساسيتين هما `send()` مع `receive()` عبر communication link.'),
    t('Direct communication names the process (exactly 2 processes, 1 link); indirect communication uses mailboxes/ports (many processes, several links).', 'الـ direct بيسمّي الـ process (اتنين بالظبط ورابط واحد)؛ والـ indirect بيستخدم mailboxes/ports (عمليات كتير وعدة روابط).'),
    t('Zero-capacity queue holds 0 messages (without buffering) and blocks the sender until the receiver receives the message (rendezvous).', 'طابور الـ zero capacity بيشيل صفر رسائل (بدون buffering) وبيعطّل المرسل حتى يستلم المستقبل الرسالة (rendezvous).'),
  ],
  keyTerms: [
    { term: 'Cooperating process', definition: t('A process that can affect or be affected by other processes, including sharing data.', 'Process تقدر تأثّر أو تتأثّر بـ processes تانية، بما في ذلك مشاركة البيانات.') },
    { term: 'Bounded buffer', definition: t('Fixed-size shared buffer where the producer waits when full and consumer waits when empty.', 'Buffer مشترك بحجم ثابت؛ الـ producer بيستنى لو اتملى والـ consumer بيستنى لو فضي.') },
    { term: 'Direct communication', definition: t('Message passing where processes explicitly name each other: `send(P, msg)`, `receive(Q, msg)`.', 'تواصل بتسمّي فيه كل process التانية صراحةً: `send(P, msg)` ثم `receive(Q, msg)`.') },
    { term: 'Mailbox (port)', definition: t('Uniquely identified object used by indirect communication to send and receive messages.', 'كائن ليه ID فريد يُستخدم في الـ indirect communication لإرسال واستقبال الرسائل.') },
    { term: 'Rendezvous', definition: t('Message passing where both `send()` and `receive()` are blocking (synchronous).', 'حالة تزامن فيها عمليتَا `send()` مع `receive()` الاتنين blocking.') },
    { term: 'Zero capacity', definition: t('Link queue of length 0 (no buffering); sender always blocks until receiver accepts the message.', 'طابور سعته صفر (بدون buffering)؛ المرسل بيتعطّل دايمًا لحد ما المستقبل يستلم الرسالة.') },
  ],
}
