import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter5CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c5-race-cs',
    title: 'Race Condition & Critical-Section Problem',
    titleAr: 'حالة السباق ومشكلة الـ Critical Section',
    subtitle: 'S0–S5 interleaving · Entry/Exit skeleton · 3 requirements',
    subtitleAr: 'تداخل S0–S5 · هيكل الـ CS · الشروط الثلاثة الإلزامية',
    span: 'half',
    tone: 'cyan',
    examBadge: '6 Final Qs',
    points: [
      t(
        '**Race condition:** concurrent access to shared data causes ==data inconsistency== when the final value depends on execution order (`counter++` / `counter--` = load, add/sub, store → `S0–S5` interleaving from `5` can yield **`4` or `6`**).',
        '**الـ Race condition:** الوصول المتزامن لبيانات مشتركة يسبب ==تضارب بيانات (data inconsistency)== لأن النتيجة تعتمد على ترتيب التنفيذ (تداخل `S0–S5` من `5` قد يعطي **`4` أو `6`**).',
      ),
      t(
        '**CS skeleton:** `entry section` (request permission) → `critical section` (shared data) → `exit section` (release) → `remainder section`. **Preemptive kernels** allow preemption in kernel mode (harder to design, more responsive); **nonpreemptive kernels** are naturally race-free in kernel mode.',
        '**هيكل الحل:** `entry section` (طلب الإذن) ثم `critical section` ثم `exit section` ثم `remainder`. الـ **preemptive kernel** أسرع استجابة لكنه يحتاج تزامنًا أدق من الـ **nonpreemptive**.',
      ),
    ],
    table: {
      headers: ['Requirement', 'Exact Meaning & What It Prevents'],
      rows: [
        [
          raw('**Mutual Exclusion**'),
          t('At most **one** process executes in its critical section at a time.', 'توجد **process واحدة على الأكثر** جوه الـ critical section في نفس اللحظة.'),
        ],
        [
          raw('**Progress**'),
          t('If no process is in CS and some want to enter, ==only processes not in their remainder section== participate, and selection cannot be postponed indefinitely (**prevents deadlock**).', 'لو مفيش حد جوه وفيه عمليات عايزة تدخل، ==اللي برّه الـ remainder فقط== بتشارك والقرار لا يتأجل للأبد (**يمنع الـ deadlock**).'),
        ],
        [
          raw('**Bounded Waiting**'),
          t('A finite bound exists on how many times others enter CS after a process makes a request and before it is granted (**prevents starvation**).', 'يوجد حد أقصى لعدد العمليات اللي تدخل بعد طلب process معينة وقبل قبول طلبها (**يمنع الـ starvation**).'),
        ],
      ],
    },
  },
  {
    id: 'c5-semaphores-mutex',
    title: 'Mutex Locks, Semaphores & Anomalies',
    titleAr: 'أقفال الـ Mutex والـ Semaphores والمشاكل',
    subtitle: 'Spinlock vs Waiting Queue · S->value < 0 · Priority Inheritance',
    subtitleAr: 'الانتظار النشط مقابل الطابور · معنى القيمة السالبة · وراثة الأولوية',
    span: 'half',
    tone: 'violet',
    examBadge: '🔥 #1 Ch5 · 5 Qs',
    formulas: [
      {
        expr: 'wait(semaphore *S):   S->value--; if (S->value < 0) block();',
        label: t('Sleep-queue `wait()` (P) — decrements first, blocks if `< 0`', 'عملية `wait()` بطابور انتظار — تطرح أولًا وتوقف الـ process لو `< 0`'),
      },
      {
        expr: 'signal(semaphore *S): S->value++; if (S->value <= 0) wakeup(P);',
        label: t('Sleep-queue `signal()` (V) — wakes a process if `<= 0`', 'عملية `signal()` — تزوّد أولًا وتصحّي process لو `<= 0`'),
        note: t('When `S->value < 0`, `|S->value|` = exact number of waiting processes', 'لما `S->value < 0`، فـ `|S->value|` هو عدد العمليات المنتظرة بالظبط'),
      },
    ],
    points: [
      t(
        '**Mutex lock:** `acquire()` / `release()` (atomic). Uses busy waiting → **spinlock** (==wastes CPU cycles== on single-core, yet avoids context-switch overhead for **short locks on multiprocessors**).',
        '**الـ Mutex lock:** `acquire()` و`release()` بشكل atomic. يعمل busy waiting (**spinlock**): ==يهدر CPU cycles== على core واحد، لكنه مفيد للأقفال القصيرة على المعالجات المتعددة بدون context switch.',
      ),
      t(
        '**Semaphores:** **Binary** (`0` or `1`, behaves like a mutex) vs **Counting** (unrestricted domain for finite resource instances). Waiting-queue version eliminates busy waiting.',
        '**الـ Semaphores:** **Binary** (`0` أو `1` زي الـ mutex) أو **Counting** لإدارة عدة نسخ من مورد. النسخة ذات الـ waiting queue تلغي الـ busy waiting.',
      ),
      t(
        '**Deadlock** (two+ processes wait indefinitely for an event only a waiting process can trigger — cured by fixed lock ordering) · **Starvation** (indefinite blocking, e.g., LIFO queue) · **Priority Inversion** (low-priority holds lock needed by high-priority → solved by ==Priority-Inheritance Protocol==).',
        '**Deadlock** (انتظار دائري للأبد — يُحل بترتيب ثابت للأقفال) · **Starvation** (حرمان دائم زي طابور LIFO) · **Priority Inversion** (أولوية منخفضة تمسك قفلًا تحتاجه أولوية عالية — يُحل بـ ==Priority-Inheritance Protocol==).',
      ),
    ],
  },
  {
    id: 'c5-solutions-matrix',
    title: 'Peterson & Hardware Solutions Matrix',
    titleAr: 'مصفوفة حلول Peterson والهاردوير',
    subtitle: 'Software vs atomic hardware locks · Bounded-waiting TAS',
    subtitleAr: 'مقارنة شروط الـ CS لكل حل — جاهز لـ Essay Q5',
    span: 'full',
    tone: 'teal',
    examBadge: '📝 Essay Q5',
    table: {
      headers: ['Solution', 'ME', 'Progress', 'Bounded', 'Key Mechanism & Exam Note'],
      rows: [
        [
          raw('**Disabling Interrupts**'),
          raw('✓'),
          raw('✓'),
          raw('✗'),
          t('**Uniprocessors only** — fails on multiprocessors (broadcasting disable is slow & breaks system clock).', 'للمعالج الواحد (**uniprocessor**) فقط — يفشل على المعالجات المتعددة ويعطل ساعة النظام.'),
        ],
        [
          raw('**Peterson’s Solution**'),
          raw('✓'),
          raw('✓'),
          raw('✓'),
          t('2 processes (`turn`, `flag[2]`). Entry: `flag[i]=true; turn=j; while(flag[j] && turn==j);` Exit: `flag[i]=false;`. Modern CPUs may reorder instructions.', 'لعمليتين (`turn` و`flag[2]`). يحقق الشروط الثلاثة نظريًا (لكن المعالجات الحديثة قد تعيد ترتيب التعليمات).'),
        ],
        [
          raw('**Simple `test_and_set` / `compare_and_swap`**'),
          raw('✓'),
          raw('✓'),
          raw('✗'),
          t('**Atomic (non-interruptible)** hardware instructions (`while (test_and_set(&lock));` / `while (compare_and_swap(&lock, 0, 1) != 0);`). No bounded waiting!', 'تعليمات هاردوير **atomic** لا تُقطع. تحقق ME و Progress لكن ==لا تضمن Bounded Waiting==.'),
        ],
        [
          raw('**Bounded-Waiting `test_and_set`**'),
          raw('✓'),
          raw('✓'),
          raw('✓'),
          t('Init: ==`waiting[n] = {false}`, `lock = false`==. Exit scans cyclically `j = (i + 1) % n` to hand CS directly to next waiting process (at most `n − 1` waits).', 'التهيئة: ==`waiting[n] = {false}`, `lock = false`==. عند الخروج يمسح دائريًا `j = (i + 1) % n` لتسليم الدور لأول منتظر (أقصى انتظار `n − 1`).'),
        ],
      ],
    },
    traps: [
      t(
        'In **Essay Q5 (Bounded-Waiting TAS)**, always declare and initialize `boolean waiting[n] = {false};` and `boolean lock = false;` before writing the entry/exit code!',
        'في سؤال **Essay Q5**، اكتب دايمًا تعريف وتهيئة `waiting[n] = {false}` و`lock = false` قبل كود الدخول والخروج.',
      ),
    ],
  },
  {
    id: 'c5-misuse-deadlock',
    title: 'Semaphore Misuse & Lock-Order Traps',
    titleAr: 'أخطاء استخدام الـ Semaphores وفخاخ الترتيب',
    subtitle: 'What breaks when wait / signal are swapped or duplicated',
    subtitleAr: 'نتيجة عكس أو تكرار أو نسيان wait و signal',
    span: 'half',
    tone: 'rose',
    table: {
      headers: ['Faulty Pattern', 'Resulting Failure'],
      rows: [
        [
          raw('`signal(mutex); … CS … wait(mutex);`'),
          t('==Violates Mutual Exclusion== — multiple processes enter CS simultaneously', '==يكسر الـ Mutual Exclusion== — يدخل أكتر من process للـ CS مع بعض'),
        ],
        [
          raw('`wait(mutex); … CS … wait(mutex);`'),
          t('==Deadlock== — process blocks forever waiting on its own lock', '==Deadlock== — الـ process تقف للأبد مستنية قفلها هي'),
        ],
        [
          t('Omitting `wait()` or `signal()`', 'نسيان `wait()` أو `signal()`'),
          t('Omitting `wait()` breaks ME; omitting `signal()` causes permanent deadlock', 'نسيان `wait()` يكسر العزل، ونسيان `signal()` يسبب deadlock دائم'),
        ],
        [
          raw('Bounded Buffer: `wait(mutex)` before `wait(empty)`'),
          t('==Deadlock== — producer holds `mutex` while blocked on full buffer; consumer cannot enter to free a slot!', '==Deadlock== — الـ producer يمسك `mutex` ويقف لأن الـ buffer ممتلئ، والـ consumer لا يستطيع الدخول لتفريغه!'),
        ],
      ],
    },
  },
  {
    id: 'c5-classic',
    title: 'Classic Synchronization Problems',
    titleAr: 'مسائل التزامن الكلاسيكية',
    subtitle: 'Bounded Buffer · Readers–Writers · Dining Philosophers',
    subtitleAr: 'الـ Bounded Buffer · القراء والكتاب · الفلاسفة وحلولهم الـ 3',
    span: 'half',
    tone: 'amber',
    points: [
      t(
        '**Bounded Buffer (Producer–Consumer):** `mutex = 1`, `empty = n` (counting), `full = 0` (counting). Producer: `wait(empty) → wait(mutex) → add → signal(mutex) → signal(full)`. Consumer swaps `full` and `empty`.',
        '**الـ Bounded Buffer:** المتغيرات `mutex = 1` و`empty = n` و`full = 0`. الـ Producer ينفّذ `wait(empty)` ثم `wait(mutex)` ثم يضيف ثم `signal(mutex)` ثم `signal(full)` (والـ Consumer يعكس `full` و`empty`).',
      ),
      t(
        '**Readers–Writers:** `rw_mutex` (alias `writeBlock`) `= 1`, `mutex = 1`, `read_count` (alias `readCount`) `= 0`. **First reader** locks `rw_mutex`; **last reader** unlocks it. **1st variation:** readers first (writers may starve). **2nd variation:** writers ASAP (readers may starve). OS kernels provide **reader–writer locks**.',
        '**الـ Readers–Writers:** `rw_mutex` (أو `writeBlock`) `= 1` و`mutex = 1` و`read_count = 0`. **أول reader** يقفل `rw_mutex` **وآخر reader** يفتحه. النسخة الأولى تفضّل الـ readers (قد يحدث starvation للـ writers)، والتانية تفضّل الـ writers.',
      ),
      t(
        '**Dining Philosophers:** `chopstick[5] = 1`. If all 5 grab their left chopstick first → **deadlock**. **3 standard solutions:** (1) Allow ==at most 4 philosophers== at the table · (2) Pick up both chopsticks only inside a **critical section** · (3) **Asymmetric:** odd philosopher picks left then right; even picks right then left.',
        '**الـ Dining Philosophers:** `chopstick[5] = 1`؛ لو الخمسة مسكوا الشمال يحصل **deadlock**. **الحلول الـ 3 القياسية:** (1) جلوس ==4 فلاسفة على الأكثر== · (2) أخذ العيدان معًا داخل **critical section** · (3) **حل غير متماثل (asymmetric):** الفردي يبدأ بالشمال والزوجي باليمين.',
      ),
    ],
    traps: [
      t(
        'Two counting semaphores (`empty` and `full`) are required because a single counter cannot block producers at `n` and consumers at `0` independently.',
        'نحتاج اتنين counting semaphores (`empty` و`full`) لأن عدّاد واحد لا يقدر يوقف الـ producer عند `n` والـ consumer عند `0` بشكل مستقل.',
      ),
    ],
  },
]

export const chapter5HighYieldTraps: LText[] = [
  t(
    'Concurrent access to shared data → ==data inconsistency==; order-dependent outcome → ==race condition==; permission is requested in the **entry section**.',
    'الوصول المتزامن للبيانات المشتركة يسبب ==data inconsistency==؛ واعتماد النتيجة على الترتيب هو ==race condition==؛ والإذن يُطلب في الـ **entry section**.',
  ),
  t(
    '**All three** CS requirements (Mutual Exclusion, Progress, Bounded Waiting) are required — ==Priority Inversion is NOT a requirement==.',
    'الشروط الثلاثة كلها مطلوبة (ME / Progress / Bounded Waiting) — ==الـ Priority Inversion ليس شرطًا==.',
  ),
  t(
    '**Peterson** and **Bounded-Waiting TAS** satisfy all 3; simple **TAS / CAS** locks miss ==Bounded Waiting==.',
    'حل **Peterson** وحل **Bounded-Waiting TAS** يحققان الشروط الثلاثة؛ أما أقفال **TAS/CAS** البسيطة فينقصها ==Bounded Waiting==.',
  ),
  t(
    '`test_and_set` and `compare_and_swap` are ==atomic (non-interruptible)== hardware instructions; synchronization uses **both** hardware and software.',
    'تعليمات `test_and_set` و`compare_and_swap` ==ذرية (atomic) لا تُقطع==؛ والـ synchronization يعتمد على **الهاردوير والسوفتوير معًا**.',
  ),
  t(
    '**Busy waiting wastes CPU cycles** — sleeping semaphores with a **waiting queue** avoid it (`S->value < 0` means `|S->value|` blocked).',
    'الـ **busy waiting يهدر CPU cycles** — والـ semaphores بـ **waiting queue** تتجنّبه (ولو `S->value < 0` فـ `|S->value|` عدد المنتظرين).',
  ),
  t(
    '**Priority Inversion** (low-priority holds a lock needed by high-priority) is solved by the ==Priority-Inheritance Protocol==.',
    'مشكلة **Priority Inversion** (أولوية منخفضة تمسك قفلًا تحتاجه أولوية عالية) تُحل بـ ==Priority-Inheritance Protocol==.',
  ),
  t(
    'Producer–Consumer needs **two counting semaphores (`empty`, `full`)** plus binary `mutex` — never swap `wait(mutex)` before `wait(empty)`.',
    'مسألة Producer–Consumer تحتاج اتنين counting semaphores (`empty` و`full`) مع `mutex` — وممنوع تقديم `wait(mutex)` قبل `wait(empty)`.',
  ),
  t(
    'Dining Philosophers deadlock is broken by **≤ 4 philosophers**, **picking both inside a CS**, or **asymmetric odd/even pickup**.',
    'كسر deadlock الفلاسفة يكون بـ **جلوس ≤ 4**، أو **أخذ الاتنين في CS**، أو **الترتيب غير المتماثل (فردي/زوجي)**.',
  ),
]
