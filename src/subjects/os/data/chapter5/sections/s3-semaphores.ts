import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 5, Lesson 3: Mutex locks (software spinlock), Semaphores (counting & binary, ordering, waiting-queue no-busy-waiting implementation), Deadlock, Starvation, Priority Inversion, and Incorrect Semaphore Use. */
export const semaphores: Section = {
  id: 'c5-semaphores',
  chapterId: 'chapter-5',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Mutex Locks & Semaphores',
  shortTitle: 'Mutex & Semaphores',
  tldr: t(
    'OS designers build software tools atop hardware instructions: **mutex locks** (`acquire`/`release`, a **spinlock** whose busy waiting **wastes CPU cycles**) and **semaphores** (counting & binary, accessed via atomic `wait`/`signal`), implemented **without busy waiting** using a **waiting queue** (`S.value`, `S.list`, `block()`, `wakeup(P)`). Master the 4 semaphore pitfalls: misuse, deadlock, starvation, and priority inversion.',
    'يبني مصممو أنظمة التشغيل أدوات برمجية فوق تعليمات العتاد: **الـ mutex lock** (`acquire`/`release` وهو **spinlock** يهدر دورات الـ CPU بالـ busy waiting)، و**الـ semaphore** (counting و binary عبر `wait`/`signal` الذرية) ويُنفَّذ **بدون busy waiting** باستخدام **waiting queue** (`S.value` و `S.list` و `block()` و `wakeup(P)`). وتنبّه للمشاكل الأربع: سوء الاستخدام، الـ deadlock، الـ starvation، والـ priority inversion.',
  ),
  summary: t(
    'OS software synchronization tools: mutex locks and busy-waiting cost, counting vs binary semaphores and execution ordering, waiting-queue implementation without busy waiting (block/wakeup and negative S.value trace), and the four problems of semaphores (misuse, deadlock, starvation, priority inversion).',
    'أدوات التزامن البرمجية في نظام التشغيل: الـ mutex lock وتكلفة الـ busy waiting، والـ counting والـ binary semaphores وترتيب التنفيذ، والتنفيذ بـ waiting queue بدون busy waiting (`block`/`wakeup`)، والمشاكل الأربع للـ semaphores.',
  ),
  estimatedMinutes: 18,
  quizId: 'quiz-c5-semaphores',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Hardware-based solutions are complicated and generally inaccessible to application programmers. Therefore, OS designers build ==software tools== to solve the critical-section problem — the simplest is the **mutex lock**, and the more flexible tool is the **semaphore**.',
        'الحلول المعتمدة على العتاد معقّدة وغير متاحة مباشرةً لمبرمجي التطبيقات؛ ولذلك يبني مصممو أنظمة التشغيل ==أدوات برمجية (software tools)== لحل مشكلة الـ critical section — أبسطها **الـ mutex lock** والأكثر مرونة هو **الـ semaphore**.',
      ),
    },

    part(t('Mutex locks & the cost of busy waiting', 'الـ Mutex Locks وتكلفة الـ Busy Waiting')),
    {
      kind: 'code',
      title: 'Mutex lock: acquire() and release()',
      language: 'c',
      code: `/* shared: boolean available = true; */
acquire() {
    while (!available)
        ;   /* busy wait */
    available = false;
}

release() {
    available = true;
}

do {
    acquire();
        /* critical section */
    release();
        /* remainder section */
} while (true);`,
      caption: t(
        'A **mutex lock** protects critical regions by first `acquire()`ing and then `release()`ing a boolean `available` flag. Both calls must be **atomic** (usually implemented via hardware atomic instructions). Because waiting processes spin in `while (!available);`, this solution requires **busy waiting** and is called a ==spinlock==.',
        'يحمي الـ **mutex lock** المنطقة الحرجة عبر `acquire()` ثم `release()` لمتغير منطقي `available`، وتُنفَّذ العمليتان بشكل **ذري (atomic)** باستخدام تعليمات الـ hardware. ولأن العملية المنتظرة تظل تدور في `while (!available);` فهو يتطلب **busy waiting** ويُسمّى ==spinlock==.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Two essential facts about mutex locks & busy waiting', 'حقيقتان أساسيتان عن الـ Mutex Lock والـ Busy Waiting'),
      body: t(
        '1. **Software tool, NOT hardware support:** A mutex lock is an OS **software** tool (implemented using hardware instructions), NOT a special hardware support mechanism.\n2. **Primary disadvantage of busy waiting:** It ==wastes CPU cycles while waiting for a resource to become available== — cycles that another process could have used productively.',
        '1. **أداة software وليست دعم hardware:** الـ mutex lock هو أداة **برمجية** يبنيها نظام التشغيل، وليس ميزة hardware خاصة.\n2. **العيب الرئيسي للـ busy waiting:** أنه ==يهدر دورات الـ CPU أثناء الانتظار (wastes CPU cycles)== دون أي عمل مفيد بينما كان يمكن لعملية أخرى استغلال المعالج.',
      ),
    },

    part(t('Semaphores: counting, binary & ordering', 'الـ Semaphores: الأنواع وترتيب التنفيذ')),
    {
      kind: 'code',
      title: 'Logical definition of wait() [P] and signal() [V]',
      language: 'c',
      code: `/* S is an integer accessed ONLY via two standard atomic operations */
wait(S) {        /* originally P() */
    while (S <= 0)
        ;        /* conceptual busy wait */
    S--;
}

signal(S) {      /* originally V() */
    S++;
}`,
      caption: t(
        'A ==semaphore== is a synchronization tool that provides more sophisticated ways for processes to synchronize — and by design ==does NOT require busy waiting== in its operating-system implementation.',
        'الـ ==semaphore== أداة تزامن أكثر مرونة تتيح للعمليات تنظيم تزامنها بدقة، وبتصميمها في أنظمة التشغيل ==لا تتطلب busy waiting==.',
      ),
    },
    {
      kind: 'versus',
      title: t('Counting semaphore vs Binary semaphore', 'الـ Counting Semaphore مقابل الـ Binary Semaphore'),
      left: { title: 'Counting semaphore', icon: 'list', tone: 'cyan', tagline: t('Unrestricted integer domain', 'مدى غير مقيد من الأعداد الصحيحة') },
      right: { title: 'Binary semaphore', icon: 'lock', tone: 'amber', tagline: t('Values strictly 0 or 1', 'قيمته 0 أو 1 فقط') },
      rows: [
        {
          aspect: t('Value domain', 'نطاق القيمة'),
          left: t('Integer value can range over an **unrestricted domain**.', 'القيمة الصحيحة يمكن أن تأخذ **مدى غير مقيد (unrestricted domain)**.'),
          right: t('Integer value can range **only between `0` and `1`** — then behaves as a **mutex lock**.', 'القيمة تنحصر **فقط بين `0` و `1`** — ويعمل حينها كـ **mutex lock**.'),
        },
        {
          aspect: t('Usage & equivalence', 'الاستخدام والعلاقة'),
          left: t('Controls access to finite instances of a resource (and can be implemented using binary semaphores).', 'يُستخدم للتحكم في عدة نسخ من مورد (ويمكن بناء الـ counting semaphore باستخدام binary semaphores).'),
          right: t('Provides mutual exclusion on systems without native mutex locks.', 'يوفر الاستبعاد المتبادل (mutual exclusion) عند غياب الـ mutex locks.'),
        },
      ],
    },
    {
      kind: 'code',
      title: 'Execution ordering: ensure S2 in P2 executes only after S1 in P1',
      language: 'c',
      code: `/* shared: semaphore synch = 0; */

/* P1 */                 /* P2 */
S1;                      wait(synch);   /* blocks until P1 signals */
signal(synch);           S2;`,
      caption: t(
        'Initializing `synch = 0` guarantees `P2` cannot run `S2` until `P1` completes `S1` and invokes `signal(synch)`.',
        'تهيئة `synch = 0` تضمن عدم تنفيذ `S2` في `P2` إلا بعد انتهاء `S1` في `P1` واستدعاء `signal(synch)`.',
      ),
    },

    part(
      t('Implementation without busy waiting', 'التنفيذ بدون Busy Waiting'),
      t('Attaching a waiting queue to each semaphore via block() and wakeup(P).', 'ربط طابور انتظار (waiting queue) بكل semaphore عبر عمليتَي `block()` و `wakeup(P)`.'),
    ),
    {
      kind: 'lead',
      text: t(
        'Must guarantee that **no two processes execute `wait()` and `signal()` on the same semaphore at the same time** — making the semaphore implementation itself a critical-section problem. While short busy waiting inside `wait`/`signal` code is brief if critical sections are rarely occupied, **application critical sections may be long** — so spinning is unacceptable. Instead, each semaphore has an associated **waiting queue**, where each entry holds two data items: a **value (of type integer)** and a **pointer to the next record in the list**.',
        'يجب ضمان عدم تنفيذ عمليتين لـ `wait()` و `signal()` على نفس الـ semaphore في الوقت نفسه — مما يجعل تنفيذ الـ semaphore نفسه مشكلة critical section. ولأن **التطبيقات قد تقضي وقتًا طويلًا داخل الـ critical section** فالحل بـ busy waiting غير مقبول، ولذلك يُرفق بكل semaphore **طابور انتظار (waiting queue)** يحوي كل عنصر فيه بيانَين: **قيمة صحيحة (`value`)** و**مؤشرًا للسجل التالي في القائمة (`pointer to next record`)**.',
      ),
    },
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'pause',
          tag: 'called in wait()',
          title: 'block()',
          body: t('Places the invoking process onto the appropriate **waiting queue** (`S.list`) and suspends it — consuming zero CPU cycles.', 'يضع العملية المستدعية في **طابور الانتظار (`S.list`)** المناسب ويعلّقها دون استهلاك أي دورات CPU.'),
          tone: 'rose',
        },
        {
          icon: 'play',
          tag: 'called in signal()',
          title: 'wakeup(P)',
          body: t('Removes one blocked process `P` from the waiting queue (`S.list`) and places it in the **ready queue**.', 'يزيل عملية منتظرة `P` من طابور الانتظار (`S.list`) وينقلها إلى الـ **ready queue**.'),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'code',
      title: 'Semaphore definition & standard operations without busy waiting',
      language: 'c',
      code: `typedef struct {
    int value;
    struct process *list;
} semaphore;

wait(semaphore S) {
    S.value--;
    if (S.value < 0) {
        add this process to S.list;
        block();
    }
}

signal(semaphore S) {
    S.value++;
    if (S.value <= 0) {
        remove a process P from S.list;
        wakeup(P);
    }
}`,
      caption: t(
        'Whenever `S.value` becomes **negative**, its magnitude `|S.value|` equals the exact number of processes waiting in `S.list`. (In strict C pass-by-reference code, the parameter is written `semaphore *S` with `S->value` and `S->list`.)',
        'كلما أصبحت `S.value` **سالبة**، فإن قيمتها المطلقة `|S.value|` تساوي بالضبط عدد العمليات المنتظرة في `S.list`. (وعند كتابتها بالمؤشرات في لغة C تُكتب `semaphore *S` مع `S->value` و `S->list`.)',
      ),
    },
    {
      kind: 'trace',
      title: t('Numeric trace: why wait checks < 0 and signal checks <= 0', 'تتبّع رقمي: لماذا تفحص `wait` الشرط `< 0` وتفحص `signal` الشرط `<= 0`'),
      headers: [
        t('Step', 'الخطوة'),
        t('Operation', 'العملية'),
        t('S.value', 'S.value'),
        t('Check', 'الشرط'),
        t('S.list & outcome', 'S.list والنتيجة'),
      ],
      rows: [
        {
          cells: [
            t('Start', 'البداية'),
            t('Initialize binary semaphore', 'تهيئة semaphore ثنائي'),
            t('`1`', '`1`'),
            t('—', '—'),
            t('`S.list = []` (free)', '`S.list = []` (متاح)'),
          ],
        },
        {
          cells: [
            t('1', '1'),
            t('`P1` calls `wait(S)`', '`P1` تنادي `wait(S)`'),
            t('`1 → 0`', '`1 → 0`'),
            t('`0 < 0` false', '`0 < 0` غير متحقق'),
            t('`S.list = []` → **`P1` enters CS**', '`S.list = []` ← **`P1` تدخل الـ CS**'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('2', '2'),
            t('`P2` calls `wait(S)`', '`P2` تنادي `wait(S)`'),
            t('`0 → -1`', '`0 → -1`'),
            t('`-1 < 0` **true**', '`-1 < 0` **متحقق**'),
            t('`S.list = [P2]` → **`block()`** (1 waiting)', '`S.list = [P2]` ← **`block()`** (1 منتظرة)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('3', '3'),
            t('`P3` calls `wait(S)`', '`P3` تنادي `wait(S)`'),
            t('`-1 → -2`', '`-1 → -2`'),
            t('`-2 < 0` **true**', '`-2 < 0` **متحقق**'),
            t('`S.list = [P2, P3]` → **`block()`** (2 waiting)', '`S.list = [P2, P3]` ← **`block()`** (2 منتظرتان)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('4', '4'),
            t('`P1` calls `signal(S)`', '`P1` تنادي `signal(S)`'),
            t('`-2 → -1`', '`-2 → -1`'),
            t('`-1 <= 0` **true**', '`-1 <= 0` **متحقق**'),
            t('`S.list = [P3]` → **`wakeup(P2)`** (1 still waiting)', '`S.list = [P3]` ← **`wakeup(P2)`** (بقيت 1)'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'semaphore-lab',
      title: t('Interactive semaphore lab: waiting queue, misuse & 2-semaphore deadlock', 'معمل الـ Semaphore التفاعلي: طابور الانتظار، الأخطاء، والـ Deadlock بقفلين'),
      caption: t(
        'Trace `S.value` and `S.list` under proper `wait…signal`, trigger `signal…wait` and `wait…wait` failures, and simulate the `S` & `Q` two-semaphore deadlock.',
        'تتبّع `S.value` و `S.list` في الاستخدام السليم، وجرّب أخطاء `signal…wait` و `wait…wait`، ومحاكاة الـ Deadlock بقفلين `S` و `Q`.',
      ),
    },

    part(t('Problems of using semaphores as a synchronization tool', 'مشاكل استخدام الـ Semaphores كأداة تزامن')),
    {
      kind: 'table',
      caption: t('1. Incorrect use of semaphore operations (binary mutex initialized to 1)', '1. الاستخدام غير السليم لعمليات الـ Semaphore (بافتراض `mutex = 1`)'),
      headers: [t('Faulty code pattern', 'النمط الخاطئ'), t('Exact consequence', 'النتيجة الفعلية')],
      rows: [
        [
          t('`signal(mutex);` … critical section … `wait(mutex);`', '`signal(mutex)` قبل الـ CS ثم `wait(mutex)` بعده'),
          t('==Several processes may be executing in their critical sections simultaneously== (`mutex` rises to `2+` → mutual exclusion violated).', '==يمكن لعدة عمليات الدخول للـ critical section في وقت واحد== (يرتفع `mutex` إلى `2+` فينكسر الـ mutual exclusion).'),
        ],
        [
          t('`wait(mutex);` … critical section … `wait(mutex);`', 'تكرار `wait(mutex)` مرتين دون `signal`'),
          t('==Deadlock== — the second `wait(mutex)` blocks forever because only the blocked process itself could release the lock.', '==Deadlock== — تتوقف `wait(mutex)` الثانية للأبد لأن العملية المتوقفة وحدها هي التي كان عليها تحرير القفل.'),
        ],
        [
          t('Omitting `wait(mutex)` or `signal(mutex)` (or both)', 'نسيان `wait(mutex)` أو `signal(mutex)` أو كليهما'),
          t('Violates mutual exclusion (missing `wait`) or causes permanent deadlock (missing `signal`).', 'يكسر الـ mutual exclusion (عند نسيان `wait`) أو يسبب deadlock دائمًا (عند نسيان `signal`).'),
        ],
      ],
    },
    {
      kind: 'code',
      title: '2. Deadlock example with two semaphores S = 1 and Q = 1',
      language: 'c',
      code: `/* Let S and Q be two semaphores initialized to 1 */

/* P0 */                /* P1 */
wait(S);                wait(Q);
wait(Q);                wait(S);   /* both wait forever on each other! */
  ...                     ...
signal(S);              signal(Q);
signal(Q);              signal(S);`,
      caption: t(
        'If `P0` executes `wait(S)` and `P1` executes `wait(Q)`, then when `P0` executes `wait(Q)` it must wait until `P1` executes `signal(Q)`, and when `P1` executes `wait(S)` it must wait until `P0` executes `signal(S)` — neither `signal` can ever execute.',
        'إذا نفّذت `P0` أمر `wait(S)` ونفّذت `P1` أمر `wait(Q)`، فإن كل منهما ستنتظر الأخرى لتنفيذ `signal` للأبد ولن تصل أي منهما إليه.',
      ),
    },
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'link',
          tag: 'Problem 2',
          title: 'Deadlock',
          body: t(
            '**Two or more processes are waiting indefinitely for an event that can be caused by only one of the waiting processes** (illustrated by `P0`/`P1` with `S` and `Q` above).',
            '**عمليتان أو أكثر تنتظران إلى الأبد حدثًا لا يستطيع إحداثه إلا إحدى العمليات المنتظرة نفسها** (كما في مثال `S` و `Q`).',
          ),
          tone: 'rose',
        },
        {
          icon: 'hourglass',
          tag: 'Problem 3',
          title: 'Starvation (indefinite blocking)',
          body: t(
            'A process **may never be removed from the semaphore queue** in which it is suspended.',
            'قد **لا تخرج العملية أبدًا من طابور الـ semaphore** الذي عُلّقت فيه.',
          ),
          tone: 'amber',
        },
        {
          icon: 'trending',
          tag: 'Problem 4',
          title: 'Priority Inversion',
          body: t(
            'A **scheduling problem** when a **lower-priority process holds a lock needed by a higher-priority process**.',
            '**مشكلة جدولة (scheduling problem)** تحدث عندما **تمسك عملية ذات أولوية منخفضة بقفل تحتاجه عملية ذات أولوية أعلى**.',
          ),
          tone: 'violet',
        },
      ],
    },

    {
      kind: 'recap',
      items: [
        t('**Mutex lock** (`acquire`/`release`) is the simplest OS **software** tool (not hardware); it uses busy waiting (**spinlock**), which **wastes CPU cycles**.', '**الـ Mutex lock** أبسط أداة **software** في نظام التشغيل (وليس hardware)؛ ويعتمد على الـ busy waiting (**spinlock**) الذي **يهدر CPU cycles**.'),
        t('**Semaphore** (`wait`/`signal`) avoids busy waiting via a **waiting queue** (`S.value`, `S.list`, `block()`, `wakeup(P)`): **counting** (unrestricted integer) vs **binary** (`0` or `1`).', '**الـ Semaphore** (`wait`/`signal`) يتجنّب الـ busy waiting عبر **waiting queue** (`S.value` و `S.list` و `block()` و `wakeup(P)`): نوعان **counting** و **binary**.'),
        t('Four semaphore problems: (1) **Incorrect use** (`signal…wait` → multiple processes in CS; `wait…wait` → deadlock; omitting `wait`/`signal`/both), (2) **Deadlock** (`S`/`Q` example), (3) **Starvation** (indefinite blocking), (4) **Priority Inversion**.', 'مشاكل الـ semaphores الأربع: (1) **سوء الاستخدام** (`signal…wait` يكسر العزل، `wait…wait` يعمل deadlock، أو النسيان)، (2) **Deadlock** (مثال `S`/`Q`)، (3) **Starvation**، (4) **Priority Inversion**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Mutex lock', definition: t('Simplest OS software synchronization tool using atomic `acquire()` and `release()` with busy waiting.', 'أبسط أداة software للتزامن في نظام التشغيل تستخدم `acquire()` و `release()` الذريتين مع busy waiting.') },
    { term: 'Spinlock', definition: t('A lock requiring busy waiting, which wastes CPU cycles while waiting.', 'قفل يعتمد على الـ busy waiting مما يهدر دورات الـ CPU أثناء الانتظار.') },
    { term: 'Semaphore', definition: t('Synchronization tool accessed only via atomic `wait()` and `signal()`, avoiding busy waiting via a waiting queue.', 'أداة تزامن تُدار عبر `wait()` و `signal()` الذريتين وتتجنب الـ busy waiting بطابور انتظار.') },
    { term: 'Counting / Binary semaphore', definition: t('Counting ranges over an unrestricted integer domain; binary ranges only over 0 and 1.', 'الـ Counting يأخذ مدى غير مقيد من الأعداد الصحيحة، والـ Binary ينحصر بين 0 و 1 فقط.') },
    { term: 'block() / wakeup(P)', definition: t('Suspends a process on `S.list` in `wait()` / moves a waiting process `P` from `S.list` to the ready queue in `signal()`.', 'تعليق العملية في `S.list` داخل `wait()` / نقل عملية `P` من `S.list` إلى الـ ready queue داخل `signal()`.') },
    { term: 'Deadlock / Starvation / Priority Inversion', definition: t('Circular indefinite waiting; indefinite blocking in a queue; lower-priority process holding a lock needed by higher-priority process.', 'انتظار دائري للأبد؛ حرمان دائم في الطابور؛ إمساك عملية منخفضة الأولوية بقفل تحتاجه عملية أعلى أولوية.') },
  ],
}
