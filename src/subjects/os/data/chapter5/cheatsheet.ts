import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter5CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c5-race-cs',
    title: 'Race Condition & Critical-Section Problem',
    titleAr: 'الـ race condition والـ critical section',
    subtitle: 'Producer–Consumer counter · S0–S5 trace · 3 mandatory requirements',
    subtitleAr: 'الـ `counter` في الـ producer–consumer · S0–S5 · الـ 3 شروط',
    span: 'half',
    tone: 'cyan',
    points: [
      t(
        '**Race condition:** concurrent access to shared data causes ==data inconsistency== when the outcome depends on execution order — illustrated by producer–consumer `counter++` / `counter--` (`load → add/sub → store`, turning `5` into **`4` or `6`**).',
        '**الـ race condition:** كذا process على نفس الـ data والنتيجة حسب الترتيب، وده بيعمل ==data inconsistency==. مثال: `counter++` و `counter--` (الـ `5` بتبقى **`4` أو `6`**).',
      ),
      t(
        '**Process structure:** `entry section` (request permission) → `critical section` (shared data) → `exit section` (release) → `remainder section`.',
        '**شكل الـ process:** `entry section` (استئذان) ← `critical section` ← `exit section` ← `remainder section`.',
      ),
    ],
    table: {
      headers: [t('Requirement', 'الشرط'), t('Exact Meaning', 'معناه')],
      rows: [
        [
          raw('**Mutual Exclusion**'),
          t('**Essential:** at most **one** process executes in its critical section at a time.', '**أساسي:** **process واحدة** بالكتير في الـ critical section في المرة.'),
        ],
        [
          raw('**Progress**'),
          t('When CS is free and some want in, ==only non-remainder processes participate==, and selection cannot be postponed indefinitely.', 'لو الـ CS فاضية وفيه ناس عايزة تدخل، ==اللي مش في الـ remainder بس يشتركوا== في القرار، ومينفعش يتأجل للأبد.'),
        ],
        [
          raw('**Bounded Waiting**'),
          t('A finite bound exists on how many times others enter CS after a request is made and before it is granted.', 'فيه حد لعدد المرات اللي غيرك يدخل فيها بعد ما طلبت وقبل ما تدخل.'),
        ],
      ],
    },
  },
  {
    id: 'c5-semaphores-mutex',
    title: 'Mutex Locks, Semaphores & Pitfalls',
    titleAr: 'الـ mutex locks والـ semaphores ومشاكلها',
    subtitle: 'Software tools · Waiting queue (S.value, S.list) · 4 problems',
    subtitleAr: 'software tools · الـ waiting queue (S.value و S.list) · 4 مشاكل',
    span: 'half',
    tone: 'violet',
    formulas: [
      {
        expr: 'wait(semaphore S):   S.value--; if (S.value < 0) { add to S.list; block(); }',
        label: t('Waiting-queue `wait()` (P) — decrements first, blocks if `< 0`', 'الـ `wait()` (P) بالـ waiting queue: بتنقّص الأول، وتعمل block لو `< 0`'),
      },
      {
        expr: 'signal(semaphore S): S.value++; if (S.value <= 0) { remove P; wakeup(P); }',
        label: t('Waiting-queue `signal()` (V) — increments first, wakes `P` if `<= 0`', 'الـ `signal()` (V): بتزوّد الأول، وتصحّي `P` لو `<= 0`'),
        note: t('When `S.value < 0`, `|S.value|` = exact number of processes waiting in `S.list`', 'لو `S.value < 0`، الـ `|S.value|` = عدد الـ processes المستنية في `S.list` بالظبط'),
      },
    ],
    points: [
      t(
        '**Mutex lock (OS software tool, NOT hardware):** atomic `acquire()` / `release()`. Requires busy waiting → **spinlock** (==wastes CPU cycles==).',
        '**الـ mutex lock (software tool في الـ OS، مش hardware):** `acquire()` و `release()` وهم atomic، وفيه busy waiting (**spinlock** ==بيضيّع CPU cycles==).',
      ),
      t(
        '**Semaphores (no busy waiting):** **Counting** (unrestricted integer domain) vs **Binary** (`0` or `1`, acts as mutex). Waiting-queue entries store an integer `value` and a `pointer` to the next record.',
        '**الـ semaphores (من غير busy waiting):** **Counting** (من غير حدود) و **Binary** (`0` أو `1`). وكل عنصر في الـ waiting queue فيه `value` و pointer للي بعده.',
      ),
      t(
        '**Four semaphore problems:** (1) Incorrect use (`signal…wait`, `wait…wait`, omitting `wait`/`signal`/both) · (2) **Deadlock** (`P0: S→Q` vs `P1: Q→S`) · (3) **Starvation** (indefinite blocking) · (4) **Priority Inversion** (low-priority holds lock needed by high-priority).',
        '**4 مشاكل:** (1) استخدام غلط (`signal…wait` أو `wait…wait` أو نسيان) · (2) **Deadlock** (`S` و `Q`) · (3) **Starvation** (مبتطلعش من الـ queue) · (4) **Priority Inversion**.',
      ),
    ],
  },
  {
    id: 'c5-solutions-matrix',
    title: 'Software & Hardware Solutions Comparison',
    titleAr: 'حلول الـ software والـ hardware',
    subtitle: 'Peterson · Disabling interrupts · Atomic TAS/CAS · Bounded-Waiting TAS',
    subtitleAr: 'Peterson · تعطيل الـ interrupts · الـ atomic TAS/CAS · الـ bounded waiting',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Solution', 'الحل'),
        t('ME', 'ME'),
        t('Progress', 'Progress'),
        t('Bounded', 'Bounded'),
        t('Busy Wait', 'Busy Wait'),
        t('Mechanism & Key Property', 'بيشتغل إزاي'),
      ],
      rows: [
        [
          raw('**Disabling Interrupts**'),
          raw('—'),
          raw('—'),
          raw('—'),
          raw('No'),
          t('**Uniprocessors only** — inefficient and not broadly scalable on multiprocessors.', 'على الـ **uniprocessor بس**. بطيء ومش scalable على الـ multiprocessors.'),
        ],
        [
          raw('**Peterson’s Solution**'),
          raw('✓'),
          raw('✓'),
          raw('✓ (≤ 1)'),
          raw('**Yes**'),
          t('2 processes (`turn`, `flag[2]`, atomic load/store). Entry: `flag[i]=true; turn=j; while(flag[j] && turn==j);` — **still spins**!', '2 processes (`turn` و `flag[2]` و atomic load/store). بيحقق الـ 3 شروط، **بس لسه بيلف (busy waiting)**!'),
        ],
        [
          raw('**Simple `test_and_set` / `compare_and_swap`**'),
          raw('✓'),
          raw('✓'),
          raw('**✗**'),
          raw('**Yes**'),
          t('**Atomic (non-interruptible)** hardware instructions (`while(test_and_set(&lock));` / `while(compare_and_swap(&lock,0,1)!=0);`). Misses Bounded Waiting!', 'hardware instructions **atomic**. بتحقق ME و Progress، بس ==ناقصها Bounded Waiting==.'),
        ],
        [
          raw('**Bounded-Waiting `test_and_set`**'),
          raw('✓'),
          raw('✓'),
          raw('✓ (≤ `n−1`)'),
          raw('**Yes**'),
          t('Init `waiting[n] = {false}`, `lock = false`. Exit scans cyclically `j = (i + 1) % n` and sets `waiting[j] = false` (or `lock = false` if `j == i`).', 'البداية `waiting[n] = {false}` و `lock = false`. اللي خارجة بتلف بـ `j = (i + 1) % n` وتسلّم الدور لأول واحدة مستنية (أو تفتح الـ `lock` لو مفيش حد).'),
        ],
      ],
    },
  },
  {
    id: 'c5-misuse-deadlock',
    title: 'Semaphore Misuse & Lock-Order Hazards',
    titleAr: 'أخطاء الـ semaphores',
    subtitle: 'Exact outcome of swapping, duplicating, or omitting wait / signal',
    subtitleAr: 'لو عكست أو كررت أو نسيت wait و signal',
    span: 'half',
    tone: 'rose',
    table: {
      headers: [t('Faulty Pattern', 'الـ code الغلط'), t('Resulting Failure', 'هيحصل إيه')],
      rows: [
        [
          raw('`signal(mutex); … CS … wait(mutex);`'),
          t('==Violates Mutual Exclusion== — several processes enter CS simultaneously', '==بتكسر الـ mutual exclusion==: كذا process في الـ CS مع بعض'),
        ],
        [
          raw('`wait(mutex); … CS … wait(mutex);`'),
          t('==Deadlock== — process blocks forever waiting on its own lock', '==Deadlock==: الـ process مستنية نفسها للأبد'),
        ],
        [
          t('Omitting `wait()` or `signal()` (or both)', 'نسيت `wait()` أو `signal()` (أو الاتنين)'),
          t('Omitting `wait()` breaks ME; omitting `signal()` causes permanent deadlock', 'لو نسيت `wait()` الـ ME اتكسر، ولو نسيت `signal()` يبقى deadlock للأبد'),
        ],
        [
          raw('Bounded Buffer: `wait(mutex)` before `wait(empty)`'),
          t('==Deadlock== — producer holds `mutex` while blocked on full buffer; consumer cannot enter', '==Deadlock==: الـ producer ماسك `mutex` وواقف لأن الـ buffer مليان، والـ consumer مش عارف يدخل'),
        ],
      ],
    },
  },
  {
    id: 'c5-classic',
    title: 'Classic Synchronization Problems',
    titleAr: 'المسائل المشهورة',
    subtitle: 'Bounded Buffer · Readers–Writers · Dining Philosophers',
    subtitleAr: 'Bounded Buffer · Readers–Writers · Dining Philosophers و3 حلول',
    span: 'half',
    tone: 'amber',
    points: [
      t(
        '**Bounded Buffer:** `mutex = 1`, `empty = n` (counting), `full = 0` (counting). Producer: `wait(empty) → wait(mutex) → add → signal(mutex) → signal(full)`. Consumer swaps `full` and `empty`.',
        '**الـ Bounded Buffer:** `mutex = 1` و `empty = n` و `full = 0`. الـ producer: `wait(empty)` ← `wait(mutex)` ← يحط item ← `signal(mutex)` ← `signal(full)` (والـ consumer بيبدّل `full` و `empty`).',
      ),
      t(
        '**Readers–Writers:** `rw_mutex = 1`, `mutex = 1`, `read_count = 0`. **First reader** locks `rw_mutex`; **last reader** unlocks it. **1st variation:** readers priority (writers may starve). **2nd variation:** writers ASAP (readers may starve). Kernels may offer **reader–writer locks**.',
        '**الـ Readers–Writers:** `rw_mutex = 1` و `mutex = 1` و `read_count = 0`. **أول reader** بيقفل `rw_mutex` و**آخر reader** بيفتحه. النسخة الأولى للـ readers والتانية للـ writers (والاتنين ممكن فيهم starvation).',
      ),
      t(
        '**Dining Philosophers:** `chopstick[5] = 1`. Naive `wait(chopstick[i])` then `wait(chopstick[(i+1)%5])` can **deadlock**. **3 remedies:** (1) ==At most 4 philosophers== seated · (2) Pick both chopsticks inside a **critical section** · (3) **Asymmetric:** odd = left→right, even = right→left.',
        '**الـ Dining Philosophers:** `chopstick[5] = 1`، ولو كله خد بنفس الترتيب **deadlock**. **3 حلول:** (1) ==4 philosophers بالكتير== · (2) ياخد الاتنين في **critical section** · (3) **asymmetric:** الفردي L→R والزوجي R→L.',
      ),
    ],
  },
]

export const chapter5HighYieldTraps: LText[] = [
  t(
    'Concurrent access to shared data → ==data inconsistency==; order-dependent outcome → ==race condition==; permission is requested in the **entry section**.',
    'الوصول للـ shared data مع بعض بيعمل ==data inconsistency==، ولو النتيجة حسب الترتيب تبقى ==race condition==. والاستئذان دايمًا في الـ **entry section**.',
  ),
  t(
    '**ALL THREE** requirements (Mutual Exclusion, Progress, Bounded Waiting) are mandatory — ==Priority Inversion is NOT a requirement==.',
    '**الـ 3 شروط كلهم** لازم (ME و Progress و Bounded Waiting)، والـ ==priority inversion مش شرط==.',
  ),
  t(
    '**Peterson’s solution** satisfies all 3 requirements ==but STILL uses busy waiting== (`while (flag[j] && turn == j);`) — only waiting-queue semaphores avoid busy waiting.',
    'الـ **Peterson** بيحقق الـ 3 شروط ==بس لسه فيه busy waiting==. اللي بيتجنب الـ busy waiting هو الـ semaphore بالـ waiting queue.',
  ),
  t(
    'Hardware provides ==atomic (non-interruptible) instructions== (`test_and_set`, `compare_and_swap`) — a **mutex lock** is an OS **software** tool, NOT hardware support.',
    'الـ hardware فيه ==atomic instructions== (`test_and_set` و `compare_and_swap`). والـ **mutex lock** هو **software** tool في الـ OS مش hardware.',
  ),
  t(
    'Simple **TAS / CAS** locks satisfy ME & Progress ONLY (miss ==Bounded Waiting==); adding `waiting[n]` + cyclic exit scan restores Bounded Waiting.',
    'الـ **TAS/CAS** البسيطة بتحقق ME و Progress بس (ناقصها ==Bounded Waiting==). و `waiting[n]` مع اللف بيحقق الـ 3 شروط.',
  ),
  t(
    'Semaphore misuse: `signal…wait` breaks **Mutual Exclusion** (several processes enter CS); `wait…wait` causes **Deadlock**.',
    'استخدام غلط: `signal…wait` بتكسر الـ **mutual exclusion**، و `wait…wait` بتعمل **deadlock**.',
  ),
  t(
    'Bounded Buffer needs **two counting semaphores (`empty = n`, `full = 0`)** plus binary `mutex = 1` — never place `wait(mutex)` before `wait(empty)` or `wait(full)`.',
    'الـ Bounded Buffer محتاج **2 counting semaphores (`empty = n` و `full = 0`)** ومعاهم `mutex = 1`. ومتعملش `wait(mutex)` قبل `wait(empty)` أو `wait(full)`.',
  ),
  t(
    'Dining Philosophers deadlock is broken by **≤ 4 seated**, **picking both inside a CS**, or **asymmetric odd (L→R) / even (R→L)** pickup.',
    'الـ deadlock بتاع الـ philosophers بيتحل بـ **≤ 4 philosophers**، أو **ياخد الاتنين في CS**، أو **asymmetric (الفردي L→R والزوجي R→L)**.',
  ),
]
