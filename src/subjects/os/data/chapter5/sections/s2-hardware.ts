import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 5, Lesson 2: Peterson's solution (+ formal 3-requirement proof & busy-waiting note), disabling interrupts, atomic test_and_set / compare_and_swap, and bounded-waiting test_and_set. */
export const hardware: Section = {
  id: 'c5-hardware',
  chapterId: 'chapter-5',
  order: 2,
  kicker: 'Lesson 02',
  title: 'Peterson’s Solution & Synchronization Hardware',
  shortTitle: 'Peterson & Hardware',
  tldr: t(
    'Process synchronization is implemented at **both software and hardware levels**. **Peterson’s two-process software solution** provably satisfies all 3 requirements (**but STILL uses busy waiting**!). Modern hardware provides **atomic (non-interruptible)** instructions (`test_and_set`, `compare_and_swap`) — simple locks miss **Bounded Waiting** unless extended with `waiting[n]`.',
    'يُنفَّذ التزامن على **مستويَي الـ software والـ hardware معًا**. **حل Peterson** (لعمليتين) يثبت الشروط الثلاثة (**لكنه ما زال يستخدم busy waiting**!). وتوفّر الأجهزة الحديثة تعليمات **atomic لا تُقطع** (`test_and_set` و `compare_and_swap`) — أقفالها البسيطة تفتقد **Bounded Waiting** إلا بإضافة مصفوفة `waiting[n]`.',
  ),
  summary: t(
    'Software vs hardware synchronization levels, Peterson’s 2-process algorithm with its full 3-requirement proof and busy-waiting limitation, disabling interrupts on uniprocessors vs multiprocessors, atomic test_and_set and compare_and_swap instructions, and the bounded-waiting waiting[n] solution.',
    'مستويات التزامن بين الـ software والـ hardware، وخوارزمية Peterson مع إثباتها الكامل للشروط الثلاثة وملاحظة الـ busy waiting، وتعطيل الـ interrupts، وتعليمات `test_and_set` و `compare_and_swap` الـ atomic، وحل الـ bounded waiting باستخدام `waiting[n]`.',
  ),
  estimatedMinutes: 17,
  quizId: 'quiz-c5-hardware',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Process synchronization is provided at ==both the hardware level and the software level==. All practical solutions are based on the premise of **locking** (protecting critical regions via locks). We begin with **Peterson’s software algorithm**, then examine **hardware support** — specifically disabling interrupts and special **atomic hardware instructions**.',
        'يُحقَّق تزامن العمليات على ==مستوى الـ hardware ومستوى الـ software معًا==، وتقوم كل الحلول العملية على مبدأ **الأقفال (locking)**. نبدأ بخوارزمية **Peterson** البرمجية ثم ننتقل إلى **دعم الـ hardware** عبر تعطيل الـ interrupts أو التعليمات الذرية (**atomic instructions**).',
      ),
    },

    part(t('Peterson’s solution (software — 2 processes)', 'حل Peterson (Software — لعمليتين `Pi` و `Pj`)')),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'zap',
          tag: 'assumption',
          title: 'Atomic load & store',
          body: t('Assumes machine-level **load** and **store** instructions are atomic (cannot be interrupted).', 'يفترض أن تعليمات **load** و **store** على مستوى المعالج ذرية (atomic) لا يمكن مقاطعتها.'),
          tone: 'amber',
        },
        {
          icon: 'repeat',
          tag: 'int turn',
          title: 'turn',
          body: t('Indicates **whose turn** it is to enter the critical section.', 'متغيّر يحدّد **دور مَن** في دخول الـ critical section.'),
          tone: 'cyan',
        },
        {
          icon: 'signal',
          tag: 'boolean flag[2]',
          title: 'flag[2]',
          body: t('Indicates whether a process is **ready** to enter: `flag[i] = true` implies `Pi` is ready.', 'مصفوفة توضّح جاهزية العملية: `flag[i] = true` تعني أن `Pi` جاهزة للدخول.'),
          tone: 'violet',
        },
      ],
    },
    {
      kind: 'code',
      title: 'Peterson’s algorithm for process Pi (other process is Pj)',
      language: 'c',
      code: `/* shared: int turn; boolean flag[2] = {false, false}; */
do {
    flag[i] = true;                 /* entry: announce readiness */
    turn = j;                       /* entry: politely yield turn to Pj */
    while (flag[j] && turn == j)
        ;                           /* busy-wait while Pj is ready AND it is Pj's turn */

        /* critical section */

    flag[i] = false;                /* exit: release interest */

        /* remainder section */
} while (true);`,
      caption: t(
        'Each process sets its own `flag` to `true` and politely assigns `turn` to the other process. If both compete at once, whichever overwrites `turn` second lets the other proceed first.',
        'ترفع كل عملية علمها `flag` إلى `true` وتمنح `turn` للعملية الأخرى؛ وإذا تنافستا معًا، فالكتابة الثانية على `turn` تحسم مَن يدخل أولًا.',
      ),
      trap: t(
        'Crucial distinction: Peterson’s solution provably satisfies **Mutual Exclusion ✓**, **Progress ✓**, and **Bounded Waiting ✓** — ==but it STILL uses busy waiting== (`while (flag[j] && turn == j);` spins on the CPU)! It is **NOT** used to avoid the busy-waiting problem (sleeping semaphores with waiting queues do that).',
        'تنبيه بالغ الأهمية: يحقق حل Peterson الشروط الثلاثة (**ME ✓** و **Progress ✓** و **Bounded Waiting ✓**)، ==لكنه ما زال يعتمد على busy waiting== لأن حلقة `while` تظل تدور على الـ CPU! لذلك فهو **لا** يُستخدم لتجنّب مشكلة الـ busy waiting.',
      ),
    },
    {
      kind: 'list',
      title: t('Formal proof that Peterson’s solution satisfies all three requirements', 'الإثبات الرسمي لتحقيق حل Peterson للشروط الثلاثة'),
      items: [
        t('**1. Mutual Exclusion ✓:** `Pi` enters its critical section only if `flag[j] == false` or `turn == i`. If both `P0` and `P1` were inside simultaneously, then `flag[0] == flag[1] == true`, so both must have passed via `turn == i` / `turn == j`. However, `turn` can hold only one value (`0` or `1`) at a time — whichever executed `turn = ...` first had its value overwritten, so only the other entered first. Contradiction ⇒ mutual exclusion holds.', '**1. Mutual Exclusion ✓:** لا تدخل `Pi` إلا إذا كان `flag[j] == false` أو `turn == i`. لو دخلت `P0` و `P1` معًا لكان `flag[0] == flag[1] == true`، ومستحيل أن يحمل `turn` القيمتين `0` و `1` في اللحظة نفسها — تناقض ⇒ الاستبعاد المتبادل محفوظ.'),
        t('**2. Progress ✓:** `Pi` is blocked in the `while` loop ONLY if `flag[j] == true && turn == j`. If `Pj` is in its remainder section (`flag[j] == false`), `Pi` enters immediately. If both want to enter, `turn` equals either `i` or `j`, so one enters without indefinite postponement ⇒ progress holds.', '**2. Progress ✓:** لا تتوقف `Pi` إلا إذا كان `flag[j] == true && turn == j`. فإن كانت `Pj` في الـ remainder (`flag[j] == false`) دخلت `Pi` فورًا، وإن أرادتا الدخول معًا فـ `turn` يساوي `i` أو `j` فتدخل إحداهما دون تأجيل للأبد.'),
        t('**3. Bounded Waiting ✓:** Once `Pj` exits its critical section it sets `flag[j] = false`, allowing `Pi` to enter. Even if `Pj` immediately loops back to request re-entry, `Pj` sets `flag[j] = true` AND `turn = i`, trapping `Pj` in its `while` loop while `Pi` enters. Thus `Pi` waits **at most one entry** by `Pj` ⇒ bounded waiting holds.', '**3. Bounded Waiting ✓:** فور خروج `Pj` تضبط `flag[j] = false` فتدخل `Pi`. وحتى لو عادت `Pj` للطلب فورًا فإنها تضبط `turn = i` فتنتظر هي وتدخل `Pi`، أي أن `Pi` تنتظر **دورًا واحدًا على الأكثر**.'),
      ],
    },

    part(t('Synchronization hardware: interrupts vs atomic instructions', 'دعم الـ Hardware: تعطيل الـ Interrupts مقابل التعليمات الـ Atomic')),
    {
      kind: 'versus',
      title: t('Disabling interrupts vs Atomic hardware instructions', 'تعطيل الـ Interrupts مقابل التعليمات الذرية (Atomic)'),
      left: { title: 'Disable interrupts', icon: 'power', tone: 'rose', tagline: t('Uniprocessors only', 'للمعالجات الأحادية فقط') },
      right: { title: 'Atomic hardware instructions', icon: 'zap', tone: 'teal', tagline: t('Modern multiprocessors', 'الأنظمة الحديثة متعددة المعالجات') },
      rows: [
        {
          aspect: t('Mechanism', 'الآلية'),
          left: t('Current code runs without preemption on a **uniprocessor** while modifying shared variables.', 'منع المقاطعة (preemption) على معالج وحيد (**uniprocessor**) أثناء تعديل البيانات المشتركة.'),
          right: t('Modern machines provide special ==atomic (non-interruptible)== instructions: either **test memory word and set value** (`test_and_set`), or **swap contents of two memory words** (`compare_and_swap`).', 'توفّر الأجهزة الحديثة تعليمات ==ذرية لا تُقطع (atomic / non-interruptible)== إما لفحص وتعيين قيمة بالذاكرة (`test_and_set`) أو لتبديل محتوى كلمتين (`compare_and_swap`).'),
        },
        {
          aspect: t('Multiprocessor scalability', 'التوسّع على المعالجات المتعددة'),
          left: t('**Generally too inefficient on multiprocessor systems** — operating systems using this approach are **not broadly scalable**.', '**غير كفء على أنظمة الـ multiprocessors** — والأنظمة المعتمدة عليه **غير قابلة للتوسع (not broadly scalable)**.'),
          right: t('**Scales across multiprocessors**: hardware executes competing atomic instructions strictly sequentially.', '**يتوسع بكفاءة**: ينفّذ الـ hardware التعليمات الذرية المتنافسة بالتتابع الصارم.'),
        },
      ],
      trap: t(
        'Do NOT confuse hardware support with OS software tools: modern hardware provides ==atomic instructions== (`test_and_set`, `compare_and_swap`) — a **mutex lock** is an **OS software tool** built by OS designers on top of hardware instructions, NOT special hardware support!',
        'لا تخلط بين دعم الـ hardware وأدوات الـ software: ما يوفّره الـ hardware هو ==تعليمات ذرية (atomic instructions)== مثل `test_and_set` و `compare_and_swap`، أما الـ **mutex lock** فهو **أداة software** يبنيها نظام التشغيل وليس دعم hardware خاصًا!',
      ),
    },
    {
      kind: 'code',
      title: 'test_and_set — atomic definition and simple lock (no bounded waiting)',
      language: 'c',
      code: `/* Executed atomically (non-interruptible) by hardware */
boolean test_and_set(boolean *target) {
    boolean rv = *target;      /* 1. read original value */
    *target = TRUE;            /* 2. set target to TRUE */
    return rv;                 /* 3. return original value */
}

/* Shared variable: boolean lock = FALSE; */
/* Note: does NOT satisfy bounded-waiting requirement */
do {
    while (test_and_set(&lock))
        ;                      /* do nothing (busy wait) */

    /* critical section */

    lock = FALSE;              /* exit section */

    /* remainder section */
} while (true);`,
      caption: t(
        'Atomically reads `*target` and sets it to `TRUE`. Only the process receiving `FALSE` enters the critical section. Satisfies **Mutual Exclusion ✓** and **Progress ✓**, but **does NOT satisfy Bounded Waiting ✗**.',
        'تقرأ القيمة وتضبطها إلى `TRUE` كوحدة ذرية واحدة. العملية التي تستلم `FALSE` فقط تدخل الـ CS. يحقق **ME ✓** و **Progress ✓** لكنه **لا يحقق Bounded Waiting ✗**.',
      ),
    },
    {
      kind: 'code',
      title: 'compare_and_swap — atomic definition and simple lock (no bounded waiting)',
      language: 'c',
      code: `/* Executed atomically (non-interruptible) by hardware */
int compare_and_swap(int *value, int expected, int new_value) {
    int temp = *value;
    if (*value == expected)
        *value = new_value;    /* swap ONLY when *value == expected */
    return temp;               /* always return original value */
}

/* Shared variable: int lock = 0; */
/* Note: does NOT satisfy bounded-waiting requirement */
do {
    while (compare_and_swap(&lock, 0, 1) != 0)
        ;                      /* do nothing (busy wait) */

    /* critical section */

    lock = 0;                  /* exit section */

    /* remainder section */
} while (true);`,
      caption: t(
        'Atomically compares `*value` with `expected` (`0`), writes `new_value` (`1`) only if they match, and always returns the old value. Like `test_and_set`, it is strictly **non-interruptible (atomic)** and satisfies ME ✓ & Progress ✓ but **NOT Bounded Waiting ✗**.',
        'تقارن `*value` مع `expected` (`0`)، وتكتب `new_value` (`1`) فقط عند التطابق، وترجع القيمة القديمة. ومثل `test_and_set` فهي **ذرية لا تُقطع (non-interruptible)** وتحقق ME و Progress دون Bounded Waiting.',
      ),
    },
    {
      kind: 'visual',
      id: 'peterson-hardware-lab',
      title: t('Interactive critical-section lab: Peterson, TAS/CAS & Bounded Waiting', 'معمل حلول الـ Critical Section التفاعلي: Peterson و TAS/CAS والـ Bounded Waiting'),
      caption: t(
        'Test Peterson’s tie-break (and watch it still busy-wait), trigger starvation on simple atomic TAS/CAS locks, and trace the cyclic `waiting[n]` handoff.',
        'جرّب كسر التعادل في Peterson (ولاحظ استمرار الـ busy waiting)، وشاهد الـ starvation في TAS/CAS البسيط، ثم تتبّع التسليم الدائري بـ `waiting[n]`.',
      ),
    },

    part(t('Bounded-waiting mutual exclusion with test_and_set', 'تحقيق شرط Bounded Waiting باستخدام `test_and_set`')),
    {
      kind: 'code',
      title: 'Bounded-waiting solution with waiting[n] and lock',
      language: 'c',
      code: `/* Shared data initialized to false: */
boolean waiting[n] = {false};
boolean lock = false;

/* Local variables for process Pi: boolean key; int j; */
do {
    waiting[i] = true;
    key = true;
    while (waiting[i] && key)
        key = test_and_set(&lock);   /* wait until lock is free OR handed to Pi */
    waiting[i] = false;

    /* critical section */

    j = (i + 1) % n;                 /* scan next processes in cyclic order */
    while ((j != i) && !waiting[j])
        j = (j + 1) % n;
    if (j == i)
        lock = false;                /* no process waiting -> free lock */
    else
        waiting[j] = false;          /* hand CS directly to Pj (lock stays true) */

    /* remainder section */
} while (true);`,
      caption: t(
        'On exit, `Pi` scans cyclically `j = (i + 1) % n` and hands entry directly to the first waiting process (`waiting[j] = false`) while keeping `lock = true`. Every waiting process enters within **at most `n − 1` turns** — satisfying **all three** requirements.',
        'عند الخروج، تمسح العملية دائريًا عبر `j = (i + 1) % n` وتسلّم الدخول لأول عملية منتظرة (`waiting[j] = false`) مع إبقاء `lock = true`، مما يضمن دخول كل عملية خلال **`n − 1` دور على الأكثر** وتحقيق الشروط الثلاثة.',
      ),
    },
    {
      kind: 'table',
      caption: t('Requirements & busy-waiting scorecard across software and hardware solutions', 'جدول مقارنة الشروط الثلاثة والـ Busy Waiting عبر حلول الـ Software والـ Hardware'),
      headers: [
        t('Solution', 'الحل'),
        t('ME', 'ME'),
        t('Progress', 'Progress'),
        t('Bounded Waiting', 'Bounded Waiting'),
        t('Busy Waiting?', 'Busy Waiting؟'),
      ],
      rows: [
        [t('Peterson’s solution (2 processes)', 'حل Peterson (عمليتان)'), t('✓'), t('✓'), t('✓ (≤ 1 turn)', '✓ (≤ دور واحد)'), t('**Yes** (spins)', '**نعم** (يدور)')],
        [t('Simple `test_and_set` lock', 'قفل `test_and_set` البسيط'), t('✓'), t('✓'), t('**✗**'), t('**Yes** (spins)', '**نعم** (يدور)')],
        [t('Simple `compare_and_swap` lock', 'قفل `compare_and_swap` البسيط'), t('✓'), t('✓'), t('**✗**'), t('**Yes** (spins)', '**نعم** (يدور)')],
        [t('Bounded-waiting `test_and_set` (`waiting[n]`)', 'قفل `test_and_set` مع `waiting[n]`'), t('✓'), t('✓'), t('✓ (≤ `n − 1`)', '✓ (≤ `n − 1`)'), t('**Yes** (spins)', '**نعم** (يدور)')],
      ],
    },

    {
      kind: 'recap',
      items: [
        t('Synchronization is implemented at **both hardware and software levels**.', 'تزامن العمليات يُنفَّذ على **مستويَي الـ hardware والـ software معًا**.'),
        t('Peterson’s solution (`turn`, `flag[2]`, atomic load/store) provably satisfies **ME ✓, Progress ✓, Bounded Waiting ✓**, **but STILL uses busy waiting**.', 'حل Peterson (`turn` و `flag[2]`) يثبت الشروط الثلاثة، **لكنه ما زال يعتمد على الـ busy waiting**.'),
        t('Disabling interrupts works only on uniprocessors (inefficient and unscalable on multiprocessors).', 'تعطيل الـ interrupts يناسب الـ uniprocessors فقط وغير قابل للتوسع على المعالجات المتعددة.'),
        t('Modern hardware provides **atomic (non-interruptible)** instructions (`test_and_set`, `compare_and_swap`) — NOT mutex locks. Simple locks satisfy ME ✓ and Progress ✓, but fail Bounded Waiting ✗.', 'يوفّر الـ hardware تعليمات **atomic لا تُقطع** (`test_and_set` و `compare_and_swap`) وليس mutex locks؛ وأقفالها البسيطة تفتقد Bounded Waiting.'),
        t('Adding `boolean waiting[n] = {false}; boolean lock = false;` with cyclic exit scan `j = (i + 1) % n` restores Bounded Waiting (`≤ n − 1`).', 'إضافة `waiting[n] = {false}` و `lock = false` مع المسح الدائري `j = (i + 1) % n` يحقق الـ Bounded Waiting.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'turn / flag[2]', definition: t('Shared variables in Peterson’s two-process solution determining readiness (`flag`) and tie-break priority (`turn`).', 'المتغيرات المشتركة في حل Peterson لتحديد الجاهزية (`flag`) والأولوية عند التعادل (`turn`).') },
    { term: 'Atomic instruction', definition: t('Hardware instruction executed as a single non-interruptible unit.', 'تعليمة hardware تُنفّذ كوحدة واحدة غير قابلة للمقاطعة.') },
    { term: 'test_and_set', definition: t('Atomically returns the old boolean value of a memory word and sets it to TRUE.', 'تقرأ القيمة القديمة لمتغير في الذاكرة وتضبطه إلى TRUE في خطوة ذرية واحدة.') },
    { term: 'compare_and_swap', definition: t('Atomically sets `*value = new_value` only if `*value == expected`; always returns original `*value`.', 'تغيّر `*value` إلى `new_value` فقط إذا كانت تساوي `expected` بشكل ذري، وترجع القيمة الأصلية دائمًا.') },
    { term: 'waiting[n]', definition: t('Shared boolean array used with cyclic exit scanning to guarantee bounded waiting with `test_and_set`.', 'مصفوفة منطقية مشتركة تُستخدم مع المسح الدائري لضمان الـ bounded waiting مع `test_and_set`.') },
  ],
}
