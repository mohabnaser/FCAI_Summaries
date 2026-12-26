import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter5CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c5-race-cs',
    title: 'Race Condition & Critical-Section Problem',
    titleAr: 'حالة السباق ومشكلة الـ Critical Section',
    subtitle: 'Producer–Consumer counter · S0–S5 trace · 3 mandatory requirements',
    subtitleAr: 'عدّاد Producer–Consumer · تداخل S0–S5 · الشروط الثلاثة الإلزامية',
    span: 'half',
    tone: 'cyan',
    points: [
      t(
        '**Race condition:** concurrent access to shared data causes ==data inconsistency== when the outcome depends on execution order — illustrated by producer–consumer `counter++` / `counter--` (`load → add/sub → store`, turning `5` into **`4` or `6`**).',
        '**الـ Race condition:** الوصول المتزامن للبيانات المشتركة يسبّب ==data inconsistency== عند اعتماد النتيجة على الترتيب — يوضّحها `counter++` و `counter--` في producer–consumer (`5` تصبح **`4` أو `6`**).',
      ),
      t(
        '**Process structure:** `entry section` (request permission) → `critical section` (shared data) → `exit section` (release) → `remainder section`.',
        '**هيكل العملية:** `entry section` (طلب الإذن) ثم `critical section` ثم `exit section` ثم `remainder section`.',
      ),
    ],
    table: {
      headers: [t('Requirement', 'الشرط'), t('Exact Meaning', 'المعنى الدقيق')],
      rows: [
        [
          raw('**Mutual Exclusion**'),
          t('**Essential:** at most **one** process executes in its critical section at a time.', '**شرط أساسي:** وجود **عملية واحدة على الأكثر** داخل الـ critical section في اللحظة نفسها.'),
        ],
        [
          raw('**Progress**'),
          t('When CS is free and some want in, ==only non-remainder processes participate==, and selection cannot be postponed indefinitely.', 'عند فراغ الـ CS، ==العمليات خارج الـ remainder فقط تشارك== ولا يتأجّل الاختيار إلى ما لا نهاية.'),
        ],
        [
          raw('**Bounded Waiting**'),
          t('A finite bound exists on how many times others enter CS after a request is made and before it is granted.', 'يوجد حد أقصى محدود لعدد مرات دخول الآخرين بعد طلب عملية معينة وقبل تلبية طلبها.'),
        ],
      ],
    },
  },
  {
    id: 'c5-semaphores-mutex',
    title: 'Mutex Locks, Semaphores & Pitfalls',
    titleAr: 'الـ Mutex Locks والـ Semaphores ومشاكلها',
    subtitle: 'Software tools · Waiting queue (S.value, S.list) · 4 problems',
    subtitleAr: 'أدوات برمجية · طابور الانتظار (S.value و S.list) · المشاكل الأربع',
    span: 'half',
    tone: 'violet',
    formulas: [
      {
        expr: 'wait(semaphore S):   S.value--; if (S.value < 0) { add to S.list; block(); }',
        label: t('Waiting-queue `wait()` (P) — decrements first, blocks if `< 0`', 'عملية `wait()` بطابور انتظار — تطرح أولًا وتعلّق بـ `block()` عند `< 0`'),
      },
      {
        expr: 'signal(semaphore S): S.value++; if (S.value <= 0) { remove P; wakeup(P); }',
        label: t('Waiting-queue `signal()` (V) — increments first, wakes `P` if `<= 0`', 'عملية `signal()` — تزوّد أولًا وتوقظ `P` بـ `wakeup(P)` عند `<= 0`'),
        note: t('When `S.value < 0`, `|S.value|` = exact number of processes waiting in `S.list`', 'عندما تكون `S.value < 0` فإن `|S.value|` هو عدد العمليات المنتظرة بالضبط'),
      },
    ],
    points: [
      t(
        '**Mutex lock (OS software tool, NOT hardware):** atomic `acquire()` / `release()`. Requires busy waiting → **spinlock** (==wastes CPU cycles==).',
        '**الـ Mutex lock (أداة software في الـ OS وليست hardware):** عمليتا `acquire()` و `release()` ذريتان مع busy waiting (**spinlock** ==يهدر دورات الـ CPU==).',
      ),
      t(
        '**Semaphores (no busy waiting):** **Counting** (unrestricted integer domain) vs **Binary** (`0` or `1`, acts as mutex). Waiting-queue entries store an integer `value` and a `pointer` to the next record.',
        '**الـ Semaphores (بدون busy waiting):** **Counting** (مدى غير مقيد) مقابل **Binary** (`0` أو `1`). يحوي طابور الانتظار قيمة `value` ومؤشرًا للسجل التالي.',
      ),
      t(
        '**Four semaphore problems:** (1) Incorrect use (`signal…wait`, `wait…wait`, omitting `wait`/`signal`/both) · (2) **Deadlock** (`P0: S→Q` vs `P1: Q→S`) · (3) **Starvation** (indefinite blocking) · (4) **Priority Inversion** (low-priority holds lock needed by high-priority).',
        '**مشاكل الـ semaphores الأربع:** (1) سوء الاستخدام (`signal…wait` أو `wait…wait` أو النسيان) · (2) **Deadlock** (`S` و `Q`) · (3) **Starvation** (حرمان دائم) · (4) **Priority Inversion**.',
      ),
    ],
  },
  {
    id: 'c5-solutions-matrix',
    title: 'Software & Hardware Solutions Comparison',
    titleAr: 'مقارنة حلول الـ Software والـ Hardware',
    subtitle: 'Peterson · Disabling interrupts · Atomic TAS/CAS · Bounded-Waiting TAS',
    subtitleAr: 'Peterson · تعطيل الـ Interrupts · تعليمات TAS/CAS الذرية · Bounded-Waiting',
    span: 'full',
    tone: 'teal',
    table: {
      headers: [
        t('Solution', 'الحل'),
        t('ME', 'ME'),
        t('Progress', 'Progress'),
        t('Bounded', 'Bounded'),
        t('Busy Wait', 'Busy Wait'),
        t('Mechanism & Key Property', 'الآلية والخاصية الأساسية'),
      ],
      rows: [
        [
          raw('**Disabling Interrupts**'),
          raw('✓'),
          raw('✓'),
          raw('✗'),
          raw('No'),
          t('**Uniprocessors only** — inefficient and not broadly scalable on multiprocessors.', 'للمعالج الوحيد (**uniprocessor**) فقط — غير كفء ولا يتوسّع على المعالجات المتعددة.'),
        ],
        [
          raw('**Peterson’s Solution**'),
          raw('✓'),
          raw('✓'),
          raw('✓ (≤ 1)'),
          raw('**Yes**'),
          t('2 processes (`turn`, `flag[2]`, atomic load/store). Entry: `flag[i]=true; turn=j; while(flag[j] && turn==j);` — **still spins**!', 'عمليتان (`turn` و `flag[2]`). يحقق الشروط الثلاثة بالإثبات — **لكنه ما زال يعمل busy waiting**!'),
        ],
        [
          raw('**Simple `test_and_set` / `compare_and_swap`**'),
          raw('✓'),
          raw('✓'),
          raw('**✗**'),
          raw('**Yes**'),
          t('**Atomic (non-interruptible)** hardware instructions (`while(test_and_set(&lock));` / `while(compare_and_swap(&lock,0,1)!=0);`). Misses Bounded Waiting!', 'تعليمات hardware **ذرية لا تُقطع**. تحقق ME و Progress لكنها ==تفتقد Bounded Waiting==.'),
        ],
        [
          raw('**Bounded-Waiting `test_and_set`**'),
          raw('✓'),
          raw('✓'),
          raw('✓ (≤ `n−1`)'),
          raw('**Yes**'),
          t('Init `waiting[n] = {false}`, `lock = false`. Exit scans cyclically `j = (i + 1) % n` and sets `waiting[j] = false` (or `lock = false` if `j == i`).', 'التهيئة `waiting[n] = {false}` و `lock = false`. عند الخروج يمسح دائريًا `j = (i + 1) % n` لتسليم الدور لأول منتظر.'),
        ],
      ],
    },
  },
  {
    id: 'c5-misuse-deadlock',
    title: 'Semaphore Misuse & Lock-Order Hazards',
    titleAr: 'أخطاء استخدام الـ Semaphores وفخاخ الترتيب',
    subtitle: 'Exact outcome of swapping, duplicating, or omitting wait / signal',
    subtitleAr: 'نتيجة عكس أو تكرار أو نسيان wait و signal',
    span: 'half',
    tone: 'rose',
    table: {
      headers: [t('Faulty Pattern', 'النمط الخاطئ'), t('Resulting Failure', 'النتيجة الفعلية')],
      rows: [
        [
          raw('`signal(mutex); … CS … wait(mutex);`'),
          t('==Violates Mutual Exclusion== — several processes enter CS simultaneously', '==يكسر الـ Mutual Exclusion== — تدخل عدة عمليات للـ CS معًا'),
        ],
        [
          raw('`wait(mutex); … CS … wait(mutex);`'),
          t('==Deadlock== — process blocks forever waiting on its own lock', '==Deadlock== — تتوقف العملية للأبد بانتظار قفلها نفسه'),
        ],
        [
          t('Omitting `wait()` or `signal()` (or both)', 'نسيان `wait()` أو `signal()` أو كليهما'),
          t('Omitting `wait()` breaks ME; omitting `signal()` causes permanent deadlock', 'نسيان `wait()` يكسر العزل، ونسيان `signal()` يسبّب deadlock دائمًا'),
        ],
        [
          raw('Bounded Buffer: `wait(mutex)` before `wait(empty)`'),
          t('==Deadlock== — producer holds `mutex` while blocked on full buffer; consumer cannot enter', '==Deadlock== — يمسك الـ producer القفل `mutex` ويقف على buffer ممتلئ فيتوقف الـ consumer أيضًا'),
        ],
      ],
    },
  },
  {
    id: 'c5-classic',
    title: 'Classic Synchronization Problems',
    titleAr: 'مسائل التزامن الكلاسيكية',
    subtitle: 'Bounded Buffer · Readers–Writers · Dining Philosophers',
    subtitleAr: 'الـ Bounded Buffer · القراء والكتّاب · الفلاسفة والحلول الثلاثة',
    span: 'half',
    tone: 'amber',
    points: [
      t(
        '**Bounded Buffer:** `mutex = 1`, `empty = n` (counting), `full = 0` (counting). Producer: `wait(empty) → wait(mutex) → add → signal(mutex) → signal(full)`. Consumer swaps `full` and `empty`.',
        '**الـ Bounded Buffer:** المتغيرات `mutex = 1` و `empty = n` و `full = 0`. الـ Producer ينفّذ `wait(empty)` ثم `wait(mutex)` ثم يضيف ثم `signal(mutex)` ثم `signal(full)` (والـ Consumer يعكس `full` و `empty`).',
      ),
      t(
        '**Readers–Writers:** `rw_mutex = 1`, `mutex = 1`, `read_count = 0`. **First reader** locks `rw_mutex`; **last reader** unlocks it. **1st variation:** readers priority (writers may starve). **2nd variation:** writers ASAP (readers may starve). Kernels may offer **reader–writer locks**.',
        '**الـ Readers–Writers:** `rw_mutex = 1` و `mutex = 1` و `read_count = 0`. **أول قارئ** يغلق `rw_mutex` و**آخر قارئ** يفتحه. النسخة الأولى للقراء والثانية للكتّاب (وكلتاهما معرّضة للـ starvation).',
      ),
      t(
        '**Dining Philosophers:** `chopstick[5] = 1`. Naive `wait(chopstick[i])` then `wait(chopstick[(i+1)%5])` can **deadlock**. **3 remedies:** (1) ==At most 4 philosophers== seated · (2) Pick both chopsticks inside a **critical section** · (3) **Asymmetric:** odd = left→right, even = right→left.',
        '**الـ Dining Philosophers:** `chopstick[5] = 1`؛ الالتقاط المتطابق يسبّب **deadlock**. **الحلول الـ 3:** (1) جلوس ==4 فلاسفة على الأكثر== · (2) التقاط العودين داخل **critical section** · (3) **غير متماثل:** الفردي يسار←يمين والزوجي يمين←يسار.',
      ),
    ],
  },
]

export const chapter5HighYieldTraps: LText[] = [
  t(
    'Concurrent access to shared data → ==data inconsistency==; order-dependent outcome → ==race condition==; permission is requested in the **entry section**.',
    'الوصول المتزامن للبيانات المشتركة يسبب ==data inconsistency==؛ واعتماد النتيجة على الترتيب هو ==race condition==؛ وطلب الإذن دائمًا في الـ **entry section**.',
  ),
  t(
    '**ALL THREE** requirements (Mutual Exclusion, Progress, Bounded Waiting) are mandatory — ==Priority Inversion is NOT a requirement==.',
    '**الشروط الثلاثة جميعها** إلزامية (ME و Progress و Bounded Waiting) — و==Priority Inversion ليس شرطًا==.',
  ),
  t(
    '**Peterson’s solution** satisfies all 3 requirements ==but STILL uses busy waiting== (`while (flag[j] && turn == j);`) — only waiting-queue semaphores avoid busy waiting.',
    '**حل Peterson** يحقق الشروط الثلاثة ==لكنه ما زال يستخدم busy waiting== — أما تجنّب الـ busy waiting فيتحقق بالـ semaphores ذات طابور الانتظار.',
  ),
  t(
    'Hardware provides ==atomic (non-interruptible) instructions== (`test_and_set`, `compare_and_swap`) — a **mutex lock** is an OS **software** tool, NOT hardware support.',
    'العتاد يوفّر ==تعليمات ذرية لا تُقطع== (`test_and_set` و `compare_and_swap`) — أما الـ **mutex lock** فهو أداة **software** في نظام التشغيل وليس دعم hardware.',
  ),
  t(
    'Simple **TAS / CAS** locks satisfy ME & Progress ONLY (miss ==Bounded Waiting==); adding `waiting[n]` + cyclic exit scan restores Bounded Waiting.',
    'أقفال **TAS/CAS** البسيطة تحقق ME و Progress فقط (ينقصها ==Bounded Waiting==)؛ وإضافة `waiting[n]` مع المسح الدائري تحقق الشروط الثلاثة.',
  ),
  t(
    'Semaphore misuse: `signal…wait` breaks **Mutual Exclusion** (several processes enter CS); `wait…wait` causes **Deadlock**.',
    'سوء استخدام الـ semaphore: `signal…wait` يكسر الـ **Mutual Exclusion**؛ بينما `wait…wait` يسبّب **Deadlock**.',
  ),
  t(
    'Bounded Buffer needs **two counting semaphores (`empty = n`, `full = 0`)** plus binary `mutex = 1` — never place `wait(mutex)` before `wait(empty)` or `wait(full)`.',
    'الـ Bounded Buffer يحتاج **اثنين counting semaphores (`empty = n` و `full = 0`)** مع `mutex = 1` — ولا يُقدَّم `wait(mutex)` قبل `wait(empty)` أو `wait(full)`.',
  ),
  t(
    'Dining Philosophers deadlock is broken by **≤ 4 seated**, **picking both inside a CS**, or **asymmetric odd (L→R) / even (R→L)** pickup.',
    'يُكسر deadlock الفلاسفة بـ **≤ 4 فلاسفة**، أو **أخذ العودين معًا في CS**، أو **الترتيب غير المتماثل (فردي L→R وزوجي R→L)**.',
  ),
]
