import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Mutex spinlocks, semaphores, waiting-queue implementation without busy waiting, deadlock, starvation, priority inversion & misuse. */
export const semaphores: Section = {
  id: 'c5-semaphores',
  chapterId: 'chapter-5',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Mutex Locks & Semaphores',
  shortTitle: 'Mutex & Semaphores',
  examWeight: 'high',
  tldr: t(
    'Mutex spinlocks busy-wait (wasting CPU cycles on long locks, though avoiding context-switch overhead for very short locks on multiprocessors). Semaphores avoid busy waiting via a waiting queue (block/wakeup, where negative S->value counts waiting processes), but misuse causes broken ME (signal…wait) or deadlock (wait…wait).',
    'الـ mutex spinlock بيعمل busy waiting وده بيهدر CPU cycles (وإن كان مفيد للأقفال القصيرة جدًا على الـ multiprocessors لتجنّب الـ context switch). أما الـ semaphore فبيتجنّب الـ busy waiting باستخدام waiting queue (`block`/`wakeup` والقيمة السالبة تعدّ المنتظرين)، لكن استخدامه غلط بيكسر الـ ME (`signal…wait`) أو يعمل deadlock (`wait…wait`).',
  ),
  summary: t(
    'OS software synchronization tools: mutex locks (spinlocks, busy-waiting cost vs multiprocessor benefit), counting and binary semaphores, execution ordering, waiting-queue implementation with pointer semantics and a 5-step numeric trace, plus deadlock, starvation, priority inversion (and its cure), and semaphore misuse.',
    'أدوات الـ OS للـ synchronization: الـ mutex lock وتكلفة الـ busy waiting وميزة الـ spinlock، والـ counting والـ binary semaphores، وترتيب التنفيذ، وتنفيذ الـ semaphore بـ waiting queue مع تتبّع رقمي من 5 خطوات، ومشاكل الـ deadlock والـ starvation والـ priority inversion وحلولها، وأخطاء الاستخدام الشائعة.',
  ),
  estimatedMinutes: 18,
  quizId: 'quiz-c5-semaphores',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Hardware instructions are complicated and generally inaccessible to application programmers, so OS designers build higher-level **software synchronization tools** on top of them: the **mutex lock** and the **semaphore**.',
        'تعليمات الـ hardware معقدة وغير متاحة مباشرة لمبرمجي التطبيقات، فعشان كده مصممو أنظمة التشغيل بيبنوا فوقها **أدوات software للـ synchronization**: أبسطها الـ **mutex lock** والأقوى منها الـ **semaphore**.',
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
        ;   /* busy wait (spinning) */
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
        'Both `acquire()` and `release()` must execute **atomically** (usually via hardware `test_and_set` or `compare_and_swap`). Because a waiting process loops continuously in `acquire()`, this mutex lock is called a ==spinlock==.',
        'لازم عمليتَي `acquire()` مع `release()` يتنفّذوا بشكل **atomic** (باستخدام `test_and_set` أو `compare_and_swap`). ولأن الـ process المنتظرة بتفضل تلف داخل `acquire()`، الـ mutex lock ده اسمه ==spinlock==.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Primary disadvantage of busy waiting — and the one spinlock benefit', 'العيب الرئيسي للـ Busy Waiting — والميزة الوحيدة للـ Spinlock'),
      body: t(
        'The primary disadvantage of busy waiting is that it ==wastes CPU cycles while waiting for a resource to become available== — CPU time another process could use productively. Its one **advantage**: on **multiprocessor systems**, when a lock is expected to be held for a **very short time**, spinning avoids the overhead of a **context switch**.',
        'العيب الأساسي للـ busy waiting إنه ==بيهدر CPU cycles أثناء الانتظار== بدون أي شغل مفيد في حين كان ممكن process تانية تستخدم الـ CPU. أما **ميزته الوحيدة**: على أنظمة الـ **multiprocessors** لما يكون القفل هيتساب في **وقت قصير جدًا**، اللف في المكان بيتجنّب تكلفة الـ **context switch**.',
      ),
    },

    part(t('Semaphores: counting, binary & ordering', 'الـ Semaphores: الأنواع وترتيب التنفيذ')),
    {
      kind: 'code',
      title: 'Logical definition of wait() [P] and signal() [V]',
      language: 'c',
      code: `/* S is an integer accessed ONLY via two indivisible (atomic) operations */
wait(S) {        /* originally P() — from Dutch "proberen" (to test) */
    while (S <= 0)
        ;        /* conceptual busy wait (replaced by waiting queue in real OS) */
    S--;
}

signal(S) {      /* originally V() — from Dutch "verhogen" (to increment) */
    S++;
}`,
      caption: t(
        'A semaphore is a more flexible synchronization tool than a mutex lock — accessed strictly through the two **atomic** operations `wait()` and `signal()`.',
        'الـ semaphore أداة synchronization أكثر مرونة من الـ mutex lock — وممنوع تعديل قيمته إلا من خلال العمليتين الـ **atomic**: `wait()` ثم `signal()`.',
      ),
      trap: t(
        'Key T/F check: a semaphore is defined as a synchronization tool that ==does NOT require busy waiting== — its real OS implementation replaces spinning with a **waiting queue** (`block()` and `wakeup()`).',
        'فخ T/F مهم جدًا: الـ semaphore متعرّف كأداة synchronization ==لا تتطلب busy waiting== — لأن تنفيذها الحقيقي في الـ OS بيستبدل اللف بـ **waiting queue** عبر `block()` و`wakeup()`.',
      ),
    },
    {
      kind: 'versus',
      title: t('Counting semaphore vs Binary semaphore', 'الـ Counting Semaphore مقابل الـ Binary Semaphore'),
      left: { title: 'Counting semaphore', icon: 'list', tone: 'cyan', tagline: t('Unrestricted integer domain', 'قيمته عدد صحيح في مدى مفتوح') },
      right: { title: 'Binary semaphore', icon: 'lock', tone: 'amber', tagline: t('Values strictly 0 or 1', 'قيمته 0 أو 1 فقط') },
      rows: [
        {
          aspect: t('Typical use', 'الاستخدام الشائع'),
          left: t('Controls access to a resource with **multiple instances** (e.g. `empty` and `full` buffer counts).', 'تنظيم الوصول لمورد ليه **أكتر من نسخة** (زي عدّادات `empty` و`full` في الـ bounded buffer).'),
          right: t('Provides **mutual exclusion** — behaves identically to a **mutex lock** (initialized to `1`).', 'تحقيق الـ **mutual exclusion** — وبيشتغل بنفس وظيفة الـ **mutex lock** (قيمته الأولية `1`).'),
        },
        {
          aspect: t('Relationship', 'العلاقة بينهم'),
          left: t('A counting semaphore can be implemented using binary semaphores.', 'يمكن بناء الـ counting semaphore باستخدام binary semaphores.'),
          right: t('Simpler to implement on systems that lack built-in mutex locks.', 'أبسط في التنفيذ في الأنظمة اللي مفيهاش mutex locks جاهزة.'),
        },
      ],
    },
    {
      kind: 'code',
      title: 'Execution ordering: force S2 in P2 to run strictly after S1 in P1',
      language: 'c',
      code: `/* shared: semaphore synch = 0; */

/* P1 */                 /* P2 */
S1;                      wait(synch);   /* blocks until P1 calls signal */
signal(synch);           S2;`,
      caption: t(
        'Initializing `synch = 0` ensures `P2` cannot execute `S2` until `P1` completes `S1` and calls `signal(synch)`.',
        'تعيين `synch = 0` في البداية يضمن إن `P2` تستنى عند `wait(synch)` لحد ما `P1` تخلص `S1` وتنادي `signal(synch)`.',
      ),
    },

    part(t('Implementation without busy waiting', 'التنفيذ الحقيقي بدون Busy Waiting'), t('Replacing spinning with a waiting queue, block(), and wakeup().', 'استبدال اللف في المكان بـ waiting queue ودالتَي `block()` و`wakeup()`.')),
    {
      kind: 'lead',
      text: t(
        'No two processes may execute `wait()` and `signal()` on the same semaphore simultaneously — so the semaphore implementation itself is a short critical section. Because **application critical sections can be long**, each semaphore attaches a **waiting queue** so waiting processes sleep instead of burning CPU cycles.',
        'ممنوع عمليتين ينفّذوا `wait()` أو `signal()` على نفس الـ semaphore في نفس اللحظة — فتنفيذ الـ semaphore نفسه critical section قصير جدًا. ولأن **الـ critical sections بتاعة التطبيقات ممكن تكون طويلة**، كل semaphore ليه **waiting queue** بتخلّي الـ processes المنتظرة تنام بدل ما تهدر الـ CPU.',
      ),
    },
    {
      kind: 'code',
      title: 'Semaphore with waiting queue (C pointer implementation)',
      language: 'c',
      code: `typedef struct {
    int value;
    struct process *list;        /* waiting queue of blocked PCBs */
} semaphore;

void wait(semaphore *S) {
    S->value--;
    if (S->value < 0) {
        add this process to S->list;
        block();                 /* suspend calling process in waiting queue */
    }
}

void signal(semaphore *S) {
    S->value++;
    if (S->value <= 0) {
        remove a process P from S->list;
        wakeup(P);               /* move P from waiting queue to ready queue */
    }
}`,
      caption: t(
        'Passing `semaphore *S` by pointer updates the shared struct directly. **`block()`** suspends the caller in `S->list`; **`wakeup(P)`** moves one waiting process to the ready queue. Whenever `S->value` is **negative**, `|S->value|` equals the exact number of processes waiting on `S`.',
        'تمرير المؤشر `semaphore *S` بيعدّل على الـ struct المشترك مباشرة. دالة **`block()`** بتعلّق الـ process في الـ waiting queue (`S->list`)؛ ودالة **`wakeup(P)`** بتنقل process واحدة منها إلى الـ ready queue. وكل ما تكون **القيمة السالبة** لـ `S->value` موجودة، فمقدارها `|S->value|` بيساوي عدد الـ processes المنتظرة بالظبط.',
      ),
    },
    {
      kind: 'trace',
      title: t('5-step numeric trace: why wait checks < 0 and signal checks <= 0', 'تتبّع رقمي من 5 خطوات: ليه `wait` بيفحص `< 0` و`signal` بيفحص `<= 0`'),
      headers: [
        t('Step', 'الخطوة'),
        t('Operation', 'العملية'),
        t('S->value', 'قيمة S->value'),
        t('Condition check', 'فحص الشرط'),
        t('Waiting queue & outcome', 'الـ Waiting queue والنتيجة'),
      ],
      rows: [
        {
          cells: [
            t('Start', 'البداية'),
            t('Initialize mutex semaphore', 'تهيئة الـ semaphore'),
            t('`1`', 'القيمة `1`'),
            t('—', 'لا يوجد'),
            t('Queue: `[]` (resource free)', 'الطابور: `[]` (المورد فاضي)'),
          ],
        },
        {
          cells: [
            t('1', 'الخطوة 1'),
            t('`P1` calls `wait(&S)`', '`P1` تنادي `wait(&S)`'),
            t('`1 → 0`', 'من `1` إلى `0`'),
            t('`0 < 0` is false', '`0 < 0` غير متحقق'),
            t('Queue: `[]` → **`P1` enters CS**', 'الطابور: `[]` — **`P1` تدخل الـ CS**'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('2', 'الخطوة 2'),
            t('`P2` calls `wait(&S)`', '`P2` تنادي `wait(&S)`'),
            t('`0 → -1`', 'من `0` إلى `-1`'),
            t('`-1 < 0` is **true**', '`-1 < 0` **متحقق**'),
            t('Queue: `[P2]` → **`P2` calls `block()`** (1 waiting)', 'الطابور: `[P2]` — **`P2` تتعلّق بـ `block()`** (منتظرة 1)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('3', 'الخطوة 3'),
            t('`P3` calls `wait(&S)`', '`P3` تنادي `wait(&S)`'),
            t('`-1 → -2`', 'من `-1` إلى `-2`'),
            t('`-2 < 0` is **true**', '`-2 < 0` **متحقق**'),
            t('Queue: `[P2, P3]` → **`P3` calls `block()`** (2 waiting)', 'الطابور: `[P2, P3]` — **`P3` تتعلّق بـ `block()`** (منتظرتان)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('4', 'الخطوة 4'),
            t('`P1` exits & calls `signal(&S)`', '`P1` تخرج وتنادي `signal(&S)`'),
            t('`-2 → -1`', 'من `-2` إلى `-1`'),
            t('`-1 <= 0` is **true**', '`-1 <= 0` **متحقق**'),
            t('Queue: `[P3]` → **`wakeup(P2)`** (`P2` moves to ready; 1 still waiting)', 'الطابور: `[P3]` — **`wakeup(P2)`** (`P2` تروح للـ ready وبقي 1 منتظرة)'),
          ],
        },
      ],
      caption: t(
        'Notice the asymmetry: `wait` decrements first and blocks on `< 0` (meaning the resource was already `0` or negative). `signal` increments first and wakes someone on `<= 0` (because even `-1 → 0` means one process was still asleep in `S->list`).',
        'لاحظ الدقة: `wait` بينقّص الأول ويعمل block لو الناتج `< 0` (لأن المورد كان محجوز فعلًا). أما `signal` بيزوّد الأول ويصحّي حد لو الناتج `<= 0` (لأن حتى الانتقال من `-1` إلى `0` معناه كان فيه process نايمة في الطابور ولازم تصحى).',
      ),
    },
    {
      kind: 'visual',
      id: 'semaphore-lab',
      title: t('Semaphore lab: right order vs faulty orders', 'معمل الـ Semaphore: الترتيب السليم والأخطاء القاتلة'),
      caption: t(
        'Watch `S->value` and the waiting queue under proper `wait…signal`, then test the two classic exam misuses.',
        'تابع `S->value` والـ waiting queue مع الاستخدام السليم `wait…signal`، وبعدها جرّب الترتيبين الغلط اللي بييجوا في الامتحان.',
      ),
    },

    part(t('Deadlock, starvation, priority inversion & misuse', 'الـ Deadlock والـ Starvation والـ Priority Inversion وأخطاء الاستخدام')),
    {
      kind: 'code',
      title: 'Deadlock with two semaphores S = 1 and Q = 1',
      language: 'c',
      code: `/* P0 */                /* P1 */
wait(S);                wait(Q);
wait(Q);                wait(S);   /* circular wait: each holds what the other needs */
  ...                     ...
signal(S);              signal(Q);
signal(Q);              signal(S);`,
      caption: t(
        'If `P0` executes `wait(S)` and `P1` executes `wait(Q)`, both block forever on the next `wait`. **Cure — Lock Ordering:** require every process to acquire semaphores in the **same fixed global order** (e.g. always `wait(S)` before `wait(Q)`).',
        'لو `P0` خدت `S` و`P1` خدت `Q`، الاتنين بيتعطّلوا للأبد عند الـ `wait` التانية. **العلاج (Lock Ordering):** إلزام كل الـ processes إنها تاخد الـ semaphores بـ **نفس الترتيب الثابت** (مثلًا دايمًا `S` قبل `Q`).',
      ),
    },
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'link',
          title: 'Deadlock',
          body: t(
            'Two or more processes wait **indefinitely for an event that can be caused only by one of the waiting processes**. Prevented by consistent **lock ordering**.',
            'عمليتان أو أكتر بيستنوا **للأبد حدث مفيش حد يقدر يعمله غير واحدة من الـ processes المستنية نفسها**. بيتمنع بتوحيد **ترتيب أخذ الأقفال (lock ordering)**.',
          ),
          tone: 'rose',
        },
        {
          icon: 'hourglass',
          title: 'Starvation (indefinite blocking)',
          body: t(
            'A process may **never be removed from the semaphore queue** in which it is suspended — e.g. when the queue removes waiting processes in **LIFO (last-in, first-out)** order instead of FIFO.',
            'الـ process ممكن **عمرها ما تخرج من الـ semaphore queue** اللي متعلّقة فيها — وده بيحصل مثلًا لما الطابور يطلّع الـ processes بترتيب **LIFO** بدل FIFO.',
          ),
          tone: 'amber',
        },
        {
          icon: 'trending',
          title: 'Priority inversion',
          body: t(
            'A **scheduling problem**: a lower-priority process holds a lock needed by a higher-priority process (and gets preempted by medium-priority work). **Cure — ==Priority-Inheritance Protocol==:** the low-priority holder temporarily inherits the highest waiting priority until it releases the lock.',
            '**مشكلة scheduling**: process أولويتها منخفضة ماسكة lock محتاجاه process أولويتها عالية. **العلاج — ==Priority-Inheritance Protocol==:** صاحبة الأولوية الأقل بتورث مؤقتًا أولوية الأعلى لحد ما تخلص وتسيب الـ lock، وبعدين ترجع لأولويتها الأصلية.',
          ),
          tone: 'violet',
        },
      ],
    },
    {
      kind: 'table',
      caption: t('Incorrect use of semaphore operations (all assume binary mutex initialized to 1)', 'أخطاء استخدام الـ Semaphore (بافتراض `mutex = 1`)'),
      headers: [t('Faulty code pattern', 'نمط الكود الغلط'), t('Exact consequence', 'النتيجة الفعلية')],
      rows: [
        [
          t('`signal(mutex);` … critical section … `wait(mutex);`', 'تبديل الترتيب: `signal(mutex)` قبل `wait(mutex)`'),
          t('==Several processes may be executing in their critical sections simultaneously== (`mutex` becomes `2+` → mutual exclusion violated).', '==أكتر من process ممكن يدخلوا الـ critical section في نفس الوقت== (قيمة `mutex` بتزيد إلى `2` فأكتر، مما يكسر الـ mutual exclusion).'),
        ],
        [
          t('`wait(mutex);` … critical section … `wait(mutex);`', 'تكرار `wait(mutex)` مرتين بدون `signal`'),
          t('==Deadlock== — the second `wait(mutex)` blocks forever because only this same blocked process could release it.', '==Deadlock== — الـ `wait(mutex)` التانية بتعلّق الـ process للأبد ومحدش غيرها يقدر يفك القفل.'),
        ],
        [
          t('Omitting `wait(mutex)`, or `signal(mutex)`, or both', 'نسيان `wait(mutex)` أو `signal(mutex)` أو الاتنين'),
          t('Either **mutual exclusion is violated** (missing `wait`) or **processes block forever / deadlock** (missing `signal`).', 'إما **كسر الـ mutual exclusion** (لو نسيت `wait`) أو **تعليق للأبد / deadlock** (لو نسيت `signal`).'),
        ],
      ],
      trap: t(
        'Never swap the two classic misuse outcomes: ==`signal … wait`== breaks mutual exclusion (multiple processes enter); ==`wait … wait`== causes **deadlock**!',
        'أوعى تبدّل نتيجتَي الخطأين دول: ==`signal … wait`== بيدخّل أكتر من process معًا (يكسر الـ mutual exclusion)؛ أما ==`wait … wait`== فبيعمل **deadlock**!',
      ),
    },

    {
      kind: 'exam',
      title: t('Final exam radar: busy waiting & semaphore misuse', 'رادار الفاينل: تكلفة الـ Busy Waiting وأخطاء الـ Semaphore'),
      body: t(
        'Five final-exam questions (with the two misuse patterns appearing across multiple papers): identifying the primary disadvantage of busy waiting, verifying whether semaphores require busy waiting, predicting the exact outcome of `signal…wait` vs `wait…wait`, and checking whether incorrect semaphore usage can cause deadlock.',
        'خمس أسئلة فاينل (ومنهم نمطا الاستخدام الغلط اللي اتكرروا في أكتر من فاينل): تحديد العيب الرئيسي للـ busy waiting، وهل الـ semaphore بيتطلب busy waiting، وتوقّع نتيجة `signal…wait` مقابل `wait…wait`، وتأثير الاستخدام غير السليم على حدوث الـ deadlock.',
      ),
      refs: ['c5-busy-waiting-cost', 'c5-semaphore-busy-waiting-tf', 'c5-signal-then-wait', 'c5-wait-then-wait', 'c5-incorrect-use-tf'],
    },
    {
      kind: 'recap',
      items: [
        t('Mutex lock (`acquire`/`release`) is atomic and busy-waits (spinlock): wastes CPU cycles, though useful for very short locks on multiprocessors.', 'الـ Mutex lock (`acquire`/`release`) هو spinlock بيعمل busy waiting: بيهدر CPU cycles، ومفيد فقط للأقفال القصيرة جدًا على الـ multiprocessors.'),
        t('Semaphore `S` uses atomic `wait()` (`P`) and `signal()` (`V`): counting (resource count) or binary (`0`/`1`, mutex).', 'الـ Semaphore بيُدار بعمليتَي `wait()` (`P`) مع `signal()` (`V`) الـ atomic: إما counting للعدّ أو binary (`0`/`1`).'),
        t('Real OS semaphore avoids busy waiting via waiting queue (`semaphore *S`): `wait` blocks on `S->value < 0`; `signal` wakes on `S->value <= 0`.', 'التنفيذ الحقيقي بيتجنّب الـ busy waiting بالـ waiting queue (`semaphore *S`): `wait` يعلّق عند `S->value < 0` و`signal` يصحّي عند `S->value <= 0`.'),
        t('Deadlock (cure: lock ordering) · Starvation (LIFO queue) · Priority inversion (cure: Priority-Inheritance Protocol).', 'الـ Deadlock (حله توحيد ترتيب الأقفال) · الـ Starvation (طابور LIFO) · الـ Priority inversion (حله الـ Priority-Inheritance Protocol).'),
        t('Misuse: `signal…wait` → multiple processes in CS (ME broken); `wait…wait` → deadlock.', 'أخطاء الاستخدام: `signal…wait` يكسر الـ ME ويدخّل كذا process؛ أما `wait…wait` فيعمل deadlock.'),
      ],
    },
  ],
  examFocus: [
    t('Busy waiting wastes CPU cycles; a semaphore avoids busy waiting by using a waiting queue (`block`/`wakeup`).', 'الـ busy waiting بيهدر CPU cycles؛ والـ semaphore بيتجنّبه باستخدام waiting queue (`block`/`wakeup`).'),
    t('`signal(mutex) … wait(mutex)` allows several processes in the critical section; `wait(mutex) … wait(mutex)` causes deadlock.', 'ترتيب `signal(mutex) … wait(mutex)` بيدخّل عدة processes في الـ CS؛ وترتيب `wait(mutex) … wait(mutex)` بيعمل deadlock.'),
    t('Incorrect semaphore usage can lead to deadlock and starvation; priority inversion is solved by the priority-inheritance protocol.', 'الاستخدام الغلط للـ semaphores قد يسبب الـ deadlock والـ starvation؛ والـ priority inversion بيتحل بالـ priority-inheritance protocol.'),
  ],
  keyTerms: [
    { term: 'Mutex lock', definition: t('Boolean lock acquired via atomic `acquire()` and released via `release()`.', 'قفل منطقي (boolean) بيُحجز بـ `acquire()` ويُحرر بـ `release()` بشكل atomic.') },
    { term: 'Spinlock', definition: t('A lock where waiting processes busy-wait in a loop, wasting CPU cycles.', 'قفل بتفضل فيه الـ processes المنتظرة تلف في حلقة (busy wait) مما يهدر دورات الـ CPU.') },
    { term: 'Semaphore', definition: t('Synchronization tool accessed only via atomic `wait()` and `signal()`; avoids busy waiting via a waiting queue.', 'أداة synchronization بتُدار فقط عبر `wait()` مع `signal()` وتتجنّب الـ busy waiting بـ waiting queue.') },
    { term: 'Binary semaphore', definition: t('Semaphore ranging only over 0 and 1, equivalent to a mutex lock.', 'Semaphore قيمته 0 أو 1 فقط ويقوم بوظيفة الـ mutex lock.') },
    { term: 'block() / wakeup()', definition: t('Suspends a process on a semaphore’s waiting queue / moves one waiting process back to the ready queue.', 'تجميد الـ process في الـ waiting queue / إعادة process منتظرة إلى الـ ready queue.') },
    { term: 'Priority-inheritance protocol', definition: t('Temporarily raises a low-priority lock holder’s priority to match the highest-priority process waiting on it.', 'رفع أولوية الـ process الماسكة للقفل مؤقتًا لتساوي أعلى process منتظرة لحد ما تسيب القفل.') },
  ],
}
