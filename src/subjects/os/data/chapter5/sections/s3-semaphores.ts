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
  tldr: t('OS designers build software tools atop hardware instructions: **mutex locks** (`acquire`/`release`, a **spinlock** whose busy waiting **wastes CPU cycles**) and **semaphores** (counting & binary, accessed via atomic `wait`/`signal`), implemented **without busy waiting** using a **waiting queue** (`S.value`, `S.list`, `block()`, `wakeup(P)`). Master the 4 semaphore pitfalls: misuse, deadlock, starvation, and priority inversion.', 'الـ OS بيبني software tools فوق الـ hardware: الـ **mutex lock** (`acquire`/`release`، وهو **spinlock** بيضيّع CPU cycles)، والـ **semaphore** (counting و binary بـ `wait`/`signal` وهم atomic)، وبيتعمل **من غير busy waiting** بـ **waiting queue** (`S.value` و `S.list` و `block()` و `wakeup(P)`). واعرف الـ 4 مشاكل: الاستخدام الغلط، و deadlock، و starvation، و priority inversion.'),
  summary: t('OS software synchronization tools: mutex locks and busy-waiting cost, counting vs binary semaphores and execution ordering, waiting-queue implementation without busy waiting (block/wakeup and negative S.value trace), and the four problems of semaphores (misuse, deadlock, starvation, priority inversion).', 'الـ software tools في الـ OS: الـ mutex lock وتكلفة الـ busy waiting، والـ counting والـ binary semaphores والترتيب بين الـ processes، والـ waiting queue (`block`/`wakeup`)، والـ 4 مشاكل بتاعة الـ semaphores.'),
  estimatedMinutes: 18,
  quizId: 'quiz-c5-semaphores',
  blocks: [
    {
      kind: 'lead',
      text: t('Hardware-based solutions are complicated and generally inaccessible to application programmers. Therefore, OS designers build ==software tools== to solve the critical-section problem — the simplest is the **mutex lock**, and the more flexible tool is the **semaphore**.', 'الحلول بالـ hardware صعبة ومش متاحة لمبرمج الـ applications، فالـ OS بيبني ==software tools==: أبسطها الـ **mutex lock**، والأقوى الـ **semaphore**.'),
    },

    part(t('Mutex locks & the cost of busy waiting', 'الـ mutex lock وتكلفة الـ busy waiting'),
      t('Hardware instructions are difficult for application programmers, so the OS wraps them in two simple calls: `acquire()` (take the key) and `release()` (return the key). There is one key, so one process is inside. The question is what the others do while they wait. In a mutex lock they keep asking “is it free now?” again and again. This is **busy waiting**: the CPU is running but doing nothing useful.', 'الـ hardware instructions صعبة على مبرمج الـ applications، فالـ OS بيغلّفها في اتنين calls بسيطة: `acquire()` (خد المفتاح) و `release()` (رجّع المفتاح). المفتاح واحد، يبقى process واحدة بس جوه. والسؤال: الباقي بيعمل إيه وهو مستني؟ في الـ mutex lock بيفضلوا يسألوا "فضي؟ فضي؟" طول الوقت. ده اسمه **busy waiting**: الـ CPU شغّال بس مش بيعمل حاجة مفيدة.')),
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
      caption: t('A **mutex lock** protects critical regions by first `acquire()`ing and then `release()`ing a boolean `available` flag. Both calls must be **atomic** (usually implemented via hardware atomic instructions). Because waiting processes spin in `while (!available);`, this solution requires **busy waiting** and is called a ==spinlock==.', 'الـ **mutex lock** بيحمي الـ critical section: `acquire()` الأول وبعدين `release()`، على متغير boolean اسمه `available`. والاتنين لازم يبقوا **atomic** (غالبًا بالـ hardware atomic instructions). ولأن اللي مستني بيلف في `while (!available);` ده **busy waiting**، واسمه ==spinlock==.'),
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Two essential facts about mutex locks & busy waiting', 'حاجتين مهمين عن الـ mutex lock والـ busy waiting'),
      body: t('1. **Software tool, NOT hardware support:** A mutex lock is an OS **software** tool (implemented using hardware instructions), NOT a special hardware support mechanism.\n2. **Primary disadvantage of busy waiting:** It ==wastes CPU cycles while waiting for a resource to become available== — cycles that another process could have used productively.', '1. **Software tool مش hardware:** الـ mutex lock أداة **software** الـ OS بيبنيها، مش حاجة في الـ hardware.\n2. **أكبر عيب في الـ busy waiting:** إنه ==بيضيّع CPU cycles وهو مستني==، وكان ممكن process تانية تستخدمهم.'),
    },

    part(t('Semaphores: counting, binary & ordering', 'الـ semaphores: counting و binary، والترتيب'),
      t('Imagine a car park with a sign showing the number of free places. A car entering lowers the number (`wait`), and a car leaving raises it (`signal`). If it shows 0, you wait. A **semaphore** is exactly this number. If it starts at 1 there is one place, so it works like a lock; if it starts at `n`, `n` processes can enter. `wait` and `signal` are atomic.', 'تخيل جراج عليه لوحة مكتوب فيها عدد الأماكن الفاضية. اللي يدخل ينقّص الرقم (`wait`)، واللي يخرج يزوّده (`signal`). لو الرقم 0 تستنى. الـ **semaphore** هو الرقم ده بالظبط. لو بدأ بـ 1 يبقى فيه مكان واحد، فبيشتغل زي lock. ولو بدأ بـ `n` يبقى `n` processes يقدروا يدخلوا. والـ `wait` والـ `signal` atomic.')),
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
      caption: t('A ==semaphore== is a synchronization tool that provides more sophisticated ways for processes to synchronize — and by design ==does NOT require busy waiting== in its operating-system implementation.', 'الـ ==semaphore== أداة synchronization أقوى، وفي الـ OS ==مش محتاجة busy waiting==.'),
    },
    {
      kind: 'versus',
      title: t('Counting semaphore vs Binary semaphore', 'الـ counting semaphore والـ binary semaphore'),
      left: { title: 'Counting semaphore', icon: 'list', tone: 'cyan', tagline: t('Unrestricted integer domain', 'أي integer من غير حدود') },
      right: { title: 'Binary semaphore', icon: 'lock', tone: 'amber', tagline: t('Values strictly 0 or 1', '0 أو 1 بس') },
      rows: [
        {
          aspect: t('Value domain', 'القيمة'),
          left: t('Integer value can range over an **unrestricted domain**.', 'الـ integer **من غير حدود (unrestricted domain)**.'),
          right: t('Integer value can range **only between `0` and `1`** — then behaves as a **mutex lock**.', 'الـ integer **بين `0` و `1` بس**، وساعتها بيشتغل زي **mutex lock**.'),
        },
        {
          aspect: t('Usage & equivalence', 'بنستخدمه في إيه'),
          left: t('Controls access to finite instances of a resource (and can be implemented using binary semaphores).', 'بيتحكم في كذا نسخة من نفس الـ resource (وينفع نبنيه من binary semaphores).'),
          right: t('Provides mutual exclusion on systems without native mutex locks.', 'بيعمل mutual exclusion لو مفيش mutex locks.'),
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
      caption: t('Initializing `synch = 0` guarantees `P2` cannot run `S2` until `P1` completes `S1` and invokes `signal(synch)`.', 'لو `synch = 0` في الأول، `S2` في `P2` مش هيتنفّذ غير بعد ما `S1` في `P1` يخلص وينادي `signal(synch)`.'),
    },

    part(
      t('Implementation without busy waiting', 'من غير busy waiting'),
      t('Instead of asking again and again, a waiting process can go to sleep in a queue and be woken when its turn comes: `block()` and `wakeup(P)`. In this version `wait` lowers the number **first** and checks afterwards, so the number can go **below 0**. A negative number means how many processes are sleeping. So a semaphore used as a lock starts at 1 here, but it can show −1 or −2; the rule “only 0 or 1” belongs to the simple definition above.', 'بدل ما الـ process تفضل تسأل، ممكن تنام في queue ونصحّيها لما ييجي دورها: `block()` و `wakeup(P)`. في النسخة دي الـ `wait` بتنقّص الرقم **الأول** وبعدين تبص عليه، فالرقم ممكن ينزل **تحت الصفر**. والرقم السالب معناه كام process نايمة. يعني semaphore شغّال كـ lock بيبدأ بـ 1 هنا، بس ممكن تلاقيه −1 أو −2. وقاعدة "0 أو 1 بس" دي بتاعة التعريف البسيط اللي فوق.'),
    ),
    {
      kind: 'lead',
      text: t('Must guarantee that **no two processes execute `wait()` and `signal()` on the same semaphore at the same time** — making the semaphore implementation itself a critical-section problem. While short busy waiting inside `wait`/`signal` code is brief if critical sections are rarely occupied, **application critical sections may be long** — so spinning is unacceptable. Instead, each semaphore has an associated **waiting queue**, where each entry holds two data items: a **value (of type integer)** and a **pointer to the next record in the list**.', 'لازم نضمن إن **مفيش اتنين processes ينفّذوا `wait()` و `signal()` على نفس الـ semaphore في نفس الوقت**، يعني الـ semaphore نفسه فيه critical section problem. ولأن **الـ applications ممكن تقعد كتير في الـ critical section**، الـ busy waiting مش حل كويس. فكل semaphore ليه **waiting queue**، وكل عنصر فيها فيه حاجتين: **`value` (integer)** و **pointer للي بعده**.'),
    },
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'pause',
          tag: 'called in wait()',
          title: 'block()',
          body: t('Places the invoking process onto the appropriate **waiting queue** (`S.list`) and suspends it — consuming zero CPU cycles.', 'بتحط الـ process اللي نادت في الـ **waiting queue (`S.list`)** وتوقفها من غير ما تاخد أي CPU cycles.'),
          tone: 'rose',
        },
        {
          icon: 'play',
          tag: 'called in signal()',
          title: 'wakeup(P)',
          body: t('Removes one blocked process `P` from the waiting queue (`S.list`) and places it in the **ready queue**.', 'بتشيل process مستنية `P` من الـ **waiting queue (`S.list`)** وتحطها في الـ **ready queue**.'),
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
      caption: t('Whenever `S.value` becomes **negative**, its magnitude `|S.value|` equals the exact number of processes waiting in `S.list`. (In strict C pass-by-reference code, the parameter is written `semaphore *S` with `S->value` and `S->list`.)', 'لو `S.value` **سالبة**، الـ `|S.value|` هي بالظبط عدد الـ processes المستنية في `S.list`. (في C بالـ pointers بتتكتب `semaphore *S` ومعاها `S->value` و `S->list`.)'),
    },
    {
      kind: 'trace',
      title: t('Numeric trace: why wait checks < 0 and signal checks <= 0', 'بالأرقام: ليه `wait` بتشوف `< 0` و `signal` بتشوف `<= 0`'),
      headers: [
        t('Step', 'الخطوة'),
        t('Operation', 'حصل إيه'),
        t('S.value', 'S.value'),
        t('Check', 'الشرط'),
        t('S.list & outcome', 'الـ S.list والنتيجة'),
      ],
      rows: [
        {
          cells: [
            t('Start', 'البداية'),
            t('Initialize semaphore to 1 (used as a lock)', 'الـ semaphore بيبدأ بـ 1 (شغّال كـ lock)'),
            t('`1`', '`1`'),
            t('—', '—'),
            t('`S.list = []` (free)', '`S.list = []` (فاضي)'),
          ],
        },
        {
          cells: [
            t('1', '1'),
            t('`P1` calls `wait(S)`', '`P1` نادت `wait(S)`'),
            t('`1 → 0`', '`1 → 0`'),
            t('`0 < 0` false', '`0 < 0` لأ'),
            t('`S.list = []` → **`P1` enters CS**', '`S.list = []` ← **`P1` دخلت الـ CS**'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('2', '2'),
            t('`P2` calls `wait(S)`', '`P2` نادت `wait(S)`'),
            t('`0 → -1`', '`0 → -1`'),
            t('`-1 < 0` **true**', '`-1 < 0` **أيوه**'),
            t('`S.list = [P2]` → **`block()`** (1 waiting)', '`S.list = [P2]` ← **`block()`** (1 مستنية)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('3', '3'),
            t('`P3` calls `wait(S)`', '`P3` نادت `wait(S)`'),
            t('`-1 → -2`', '`-1 → -2`'),
            t('`-2 < 0` **true**', '`-2 < 0` **أيوه**'),
            t('`S.list = [P2, P3]` → **`block()`** (2 waiting)', '`S.list = [P2, P3]` ← **`block()`** (2 مستنيين)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('4', '4'),
            t('`P1` calls `signal(S)`', '`P1` نادت `signal(S)`'),
            t('`-2 → -1`', '`-2 → -1`'),
            t('`-1 <= 0` **true**', '`-1 <= 0` **أيوه**'),
            t('`S.list = [P3]` → **`wakeup(P2)`** (1 still waiting)', '`S.list = [P3]` ← **`wakeup(P2)`** (فاضل 1)'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'semaphore-lab',
      title: t('Interactive semaphore lab: waiting queue, misuse & 2-semaphore deadlock', 'جرّب الـ semaphore: الـ queue والأخطاء والـ deadlock بـ 2 semaphores'),
      caption: t('Trace `S.value` and `S.list` under proper `wait…signal`, trigger `signal…wait` and `wait…wait` failures, and simulate the `S` & `Q` two-semaphore deadlock.', 'شوف `S.value` و `S.list` في الاستخدام الصح، وجرّب `signal…wait` و `wait…wait`، والـ deadlock بين `S` و `Q`.'),
    },

    part(t('Problems of using semaphores as a synchronization tool', 'مشاكل الـ semaphores'),
      t('The semaphore itself is correct, but the programmer decides where to write `wait` and `signal`, and the computer does not check the order. To find out what a mistake does, start at `mutex = 1` and ask: how many processes can pass, and who will ever call `signal`? If too many pass, mutual exclusion is broken. If nobody can call `signal`, everyone waits forever.', 'الـ semaphore نفسه سليم، بس المبرمج هو اللي بيقرر يكتب `wait` و `signal` فين، والكمبيوتر مبيراجعش الترتيب. عشان تعرف أي غلطة هتعمل إيه، ابدأ من `mutex = 1` واسأل: كام process هتعدّي؟ ومين اللي هينادي `signal`؟ لو عدّى أكتر من واحدة يبقى الـ mutual exclusion اتكسر. ولو محدش هيقدر ينادي `signal` يبقى كله هيستنى للأبد.')),
    {
      kind: 'table',
      caption: t('1. Incorrect use of semaphore operations (binary mutex initialized to 1)', '1. الاستخدام الغلط (والـ `mutex` بيبدأ بـ `1`)'),
      headers: [t('Faulty code pattern', 'الـ code الغلط'), t('Exact consequence', 'هيحصل إيه')],
      rows: [
        [
          t('`signal(mutex);` … critical section … `wait(mutex);`', '`signal(mutex)` قبل الـ CS و `wait(mutex)` بعدها'),
          t('==Several processes may be executing in their critical sections simultaneously== (`mutex` rises to `2+` → mutual exclusion violated).', '==كذا process ممكن يدخلوا الـ critical section مع بعض== (الـ `mutex` بيطلع `2+` والـ mutual exclusion اتكسر).'),
        ],
        [
          t('`wait(mutex);` … critical section … `wait(mutex);`', '`wait(mutex)` مرتين من غير `signal`'),
          t('==Deadlock== — the second `wait(mutex)` blocks forever because only the blocked process itself could release the lock.', '==Deadlock==: الـ `wait(mutex)` التانية بتقف للأبد، لأن الوحيدة اللي كانت هتعمل `signal` هي نفسها اللي وقفت.'),
        ],
        [
          t('Omitting `wait(mutex)` or `signal(mutex)` (or both)', 'نسيت `wait(mutex)` أو `signal(mutex)` أو الاتنين'),
          t('Violates mutual exclusion (missing `wait`) or causes permanent deadlock (missing `signal`).', 'الـ mutual exclusion اتكسر (لو نسيت `wait`) أو deadlock للأبد (لو نسيت `signal`).'),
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
      caption: t('If `P0` executes `wait(S)` and `P1` executes `wait(Q)`, then when `P0` executes `wait(Q)` it must wait until `P1` executes `signal(Q)`, and when `P1` executes `wait(S)` it must wait until `P0` executes `signal(S)` — neither `signal` can ever execute.', 'لو `P0` عملت `wait(S)` و `P1` عملت `wait(Q)`، كل واحدة هتستنى `signal` من التانية ومفيش واحدة هتوصله.'),
    },
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'link',
          tag: 'Problem 2',
          title: 'Deadlock',
          body: t('**Two or more processes are waiting indefinitely for an event that can be caused by only one of the waiting processes** (illustrated by `P0`/`P1` with `S` and `Q` above).', '**اتنين أو أكتر مستنيين للأبد حاجة مفيش غير واحدة من المستنيين نفسهم تقدر تعملها** (زي `S` و `Q`).'),
          tone: 'rose',
        },
        {
          icon: 'hourglass',
          tag: 'Problem 3',
          title: 'Starvation (indefinite blocking)',
          body: t('A process **may never be removed from the semaphore queue** in which it is suspended.', 'process **ممكن متطلعش أبدًا من الـ semaphore queue** اللي هي فيها.'),
          tone: 'amber',
        },
        {
          icon: 'trending',
          tag: 'Problem 4',
          title: 'Priority Inversion',
          body: t('A **scheduling problem** when a **lower-priority process holds a lock needed by a higher-priority process**.', '**scheduling problem**: **process أولويتها قليلة ماسكة lock محتاجاه process أولويتها أعلى**.'),
          tone: 'violet',
        },
      ],
    },

    {
      kind: 'recap',
      items: [
        t('**Mutex lock** (`acquire`/`release`) is the simplest OS **software** tool (not hardware); it uses busy waiting (**spinlock**), which **wastes CPU cycles**.', 'الـ **mutex lock** (`acquire`/`release`) أبسط **software** tool في الـ OS (مش hardware). بيعمل busy waiting (**spinlock**) و**بيضيّع CPU cycles**.'),
        t('**Semaphore** (`wait`/`signal`) avoids busy waiting via a **waiting queue** (`S.value`, `S.list`, `block()`, `wakeup(P)`): **counting** (unrestricted integer) vs **binary** (`0` or `1`).', 'الـ **semaphore** (`wait`/`signal`) من غير busy waiting بـ **waiting queue** (`S.value` و `S.list` و `block()` و `wakeup(P)`). نوعين: **counting** و **binary**.'),
        t('Four semaphore problems: (1) **Incorrect use** (`signal…wait` → multiple processes in CS; `wait…wait` → deadlock; omitting `wait`/`signal`/both), (2) **Deadlock** (`S`/`Q` example), (3) **Starvation** (indefinite blocking), (4) **Priority Inversion**.', '4 مشاكل: (1) **استخدام غلط** (`signal…wait` بتكسر الـ mutual exclusion، و `wait…wait` بتعمل deadlock، أو نسيان)، (2) **Deadlock** (`S`/`Q`)، (3) **Starvation**، (4) **Priority Inversion**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Mutex lock', definition: t('Simplest OS software synchronization tool using atomic `acquire()` and `release()` with busy waiting.', 'أبسط software tool في الـ OS: `acquire()` و `release()` وهم atomic، وفيها busy waiting.') },
    { term: 'Spinlock', definition: t('A lock requiring busy waiting, which wastes CPU cycles while waiting.', 'lock بيستنى وهو بيلف (busy waiting)، فبيضيّع CPU cycles.') },
    { term: 'Semaphore', definition: t('Synchronization tool accessed only via atomic `wait()` and `signal()`, avoiding busy waiting via a waiting queue.', 'أداة synchronization بـ `wait()` و `signal()` وهم atomic، وبالـ waiting queue مش محتاجة busy waiting.') },
    { term: 'Counting / Binary semaphore', definition: t('Counting ranges over an unrestricted integer domain; binary ranges only over 0 and 1.', 'الـ counting ملوش حدود، والـ binary بين 0 و 1 بس.') },
    { term: 'block() / wakeup(P)', definition: t('Suspends a process on `S.list` in `wait()` / moves a waiting process `P` from `S.list` to the ready queue in `signal()`.', '`block()` بتوقف الـ process وتحطها في `S.list` جوه `wait()`، و `wakeup(P)` بتنقل P للـ ready queue جوه `signal()`.') },
    { term: 'Deadlock / Starvation / Priority Inversion', definition: t('Circular indefinite waiting; indefinite blocking in a queue; lower-priority process holding a lock needed by higher-priority process.', 'كله مستني بعض للأبد؛ process مبتطلعش من الـ queue أبدًا؛ process أولويتها قليلة ماسكة lock محتاجاه واحدة أولويتها أعلى.') },
  ],
}
