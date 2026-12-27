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
  tldr: t('Process synchronization is implemented at **both software and hardware levels**. **Peterson’s two-process software solution** provably satisfies all 3 requirements (**but STILL uses busy waiting**!). Modern hardware provides **atomic (non-interruptible)** instructions (`test_and_set`, `compare_and_swap`) — simple locks miss **Bounded Waiting** unless extended with `waiting[n]`.', 'الـ synchronization بيتعمل في **الـ software والـ hardware**. **Peterson** (لـ 2 processes) بيحقق الـ 3 شروط (**بس لسه فيه busy waiting**!). والأجهزة الحديثة فيها **atomic instructions** (`test_and_set` و `compare_and_swap`)، والـ locks البسيطة بيهم ناقصها **Bounded Waiting** إلا لو زوّدنا `waiting[n]`.'),
  summary: t('Software vs hardware synchronization levels, Peterson’s 2-process algorithm with its full 3-requirement proof and busy-waiting limitation, disabling interrupts on uniprocessors vs multiprocessors, atomic test_and_set and compare_and_swap instructions, and the bounded-waiting waiting[n] solution.', 'الـ software والـ hardware synchronization، و Peterson والإثبات بتاع الـ 3 شروط والـ busy waiting، وتعطيل الـ interrupts، والـ atomic `test_and_set` و `compare_and_swap`، والـ bounded waiting بـ `waiting[n]`.'),
  estimatedMinutes: 17,
  quizId: 'quiz-c5-hardware',
  blocks: [
    {
      kind: 'lead',
      text: t('Process synchronization is provided at ==both the hardware level and the software level==. All practical solutions are based on the premise of **locking** (protecting critical regions via locks). We begin with **Peterson’s software algorithm**, then examine **hardware support** — specifically disabling interrupts and special **atomic hardware instructions**.', 'الـ synchronization ممكن يتعمل في ==الـ hardware والـ software==، وكل الحلول العملية فكرتها **locking**. هنبدأ بـ **Peterson** (software)، وبعدين **دعم الـ hardware**: تعطيل الـ interrupts أو الـ **atomic instructions**.'),
    },

    part(t('Peterson’s solution (software — 2 processes)', 'حل Peterson (software، لـ 2 processes)'),
      t('Two people arrive at a door together. Each raises a hand (“I want to enter”) and then says “after you”. Whoever says “after you” **last** is the one who waits. That is Peterson’s idea: `flag[i] = true` is the raised hand and `turn = j` is “after you”. `turn` can hold only one value, so the second write decides. It assumes that **load** and **store** instructions are atomic (cannot be interrupted).', 'اتنين وصلوا عند الباب مع بعض. كل واحد رفع إيده ("أنا عايز أدخل") وبعدين قال "اتفضل إنت". اللي قال "اتفضل" **آخر واحد** هو اللي بيستنى. دي فكرة Peterson: `flag[i] = true` هي رفع الإيد، و `turn = j` هي "اتفضل إنت". والـ `turn` بيشيل قيمة واحدة بس، فآخر كتابة هي اللي بتحكم. وبنفترض إن الـ **load** والـ **store** بيتنفّذوا atomic (محدش يقطعهم).')),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'zap',
          tag: 'assumption',
          title: 'Atomic load & store',
          body: t('Assumes machine-level **load** and **store** instructions are atomic (cannot be interrupted).', 'بيفترض إن الـ **load** والـ **store** بيتنفّذوا atomic (محدش يقطعهم).'),
          tone: 'amber',
        },
        {
          icon: 'repeat',
          tag: 'int turn',
          title: 'turn',
          body: t('Indicates **whose turn** it is to enter the critical section.', 'بيقول **دور مين** يدخل الـ critical section.'),
          tone: 'cyan',
        },
        {
          icon: 'signal',
          tag: 'boolean flag[2]',
          title: 'flag[2]',
          body: t('Indicates whether a process is **ready** to enter: `flag[i] = true` implies `Pi` is ready.', 'بيقول مين جاهز: `flag[i] = true` يعني `Pi` جاهزة.'),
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
      caption: t('Each process sets its own `flag` to `true` and politely assigns `turn` to the other process. If both compete at once, whichever overwrites `turn` second lets the other proceed first.', 'كل process بتخلّي الـ `flag` بتاعها `true` وتدّي الـ `turn` للتانية. لو الاتنين جم مع بعض، آخر كتابة في `turn` هي اللي بتحدد مين يدخل الأول.'),
      trap: t('Crucial distinction: Peterson’s solution provably satisfies **Mutual Exclusion ✓**, **Progress ✓**, and **Bounded Waiting ✓** — ==but it STILL uses busy waiting== (`while (flag[j] && turn == j);` spins on the CPU)! It is **NOT** used to avoid the busy-waiting problem (sleeping semaphores with waiting queues do that).', 'خد بالك: Peterson بيحقق **Mutual Exclusion ✓** و **Progress ✓** و **Bounded Waiting ✓**، ==بس لسه فيه busy waiting== (الـ `while (flag[j] && turn == j);` بتلف على الـ CPU)! فهو **مش** معمول عشان يحل مشكلة الـ busy waiting (دي بتتحل بالـ semaphores اللي فيها waiting queue).'),
    },
    {
      kind: 'list',
      title: t('Formal proof that Peterson’s solution satisfies all three requirements', 'إثبات إن Peterson بيحقق الـ 3 شروط'),
      items: [
        t('**1. Mutual Exclusion ✓:** `Pi` enters only if `flag[j] == false` or `turn == i`. If both want to enter, both flags are `true`, and `turn` keeps only the **last** value written. So the process that wrote `turn` **last** waits, and the one that wrote it **first** enters. The waiting condition stays true until the winner leaves and sets its flag to `false`, so both can never be inside together.', '**1. Mutual Exclusion ✓:** الـ `Pi` بتدخل بس لو `flag[j] == false` أو `turn == i`. لو الاتنين عايزين يدخلوا، الـ flags الاتنين `true`، والـ `turn` فيه **آخر** قيمة اتكتبت. يبقى اللي كتبت `turn` **آخر واحدة** بتستنى، واللي كتبته **الأول** بتدخل. وشرط الانتظار بيفضل متحقق لحد ما اللي جوه تخرج وتخلّي الـ flag بتاعها `false`، فمستحيل الاتنين يبقوا جوه مع بعض.'),
        t('**2. Progress ✓:** `Pi` is blocked in the `while` loop ONLY if `flag[j] == true && turn == j`. If `Pj` is in its remainder section (`flag[j] == false`), `Pi` enters immediately. If both want to enter, `turn` equals either `i` or `j`, so one enters without indefinite postponement ⇒ progress holds.', '**2. Progress ✓:** الـ `Pi` بتستنى بس لو `flag[j] == true && turn == j`. لو `Pj` في الـ remainder (`flag[j] == false`) الـ `Pi` بتدخل على طول. ولو الاتنين عايزين، الـ `turn` بيساوي `i` أو `j`، فواحدة هتدخل ومفيش تأجيل للأبد.'),
        t('**3. Bounded Waiting ✓:** Once `Pj` exits its critical section it sets `flag[j] = false`, allowing `Pi` to enter. Even if `Pj` immediately loops back to request re-entry, `Pj` sets `flag[j] = true` AND `turn = i`, trapping `Pj` in its `while` loop while `Pi` enters. Thus `Pi` waits **at most one entry** by `Pj` ⇒ bounded waiting holds.', '**3. Bounded Waiting ✓:** لما `Pj` تخرج بتخلّي `flag[j] = false` فـ `Pi` تقدر تدخل. ولو `Pj` رجعت طلبت تاني على طول، هتكتب `turn = i` فهي اللي تستنى و `Pi` تدخل. يعني `Pi` بتستنى **دخول واحد بالكتير** من `Pj`.'),
      ],
    },

    part(t('Synchronization hardware: interrupts vs atomic instructions', 'الـ hardware: تعطيل الـ interrupts والـ atomic instructions'),
      t('The problem in `counter++` was that another process came between the read and the write. The hardware can prevent that in two ways: do not allow any switch at all (**disable interrupts**), or offer one instruction that reads **and** writes as a single step. An instruction that cannot be cut in the middle is called **atomic**. The idea is a **lock**: a variable that says whether somebody is inside.', 'المشكلة في `counter++` كانت إن process تانية دخلت بين القراءة والكتابة. الـ hardware يقدر يمنع ده بطريقتين: يا نمنع أي تبديل خالص (**disable interrupts**)، يا instruction واحدة تقرا **وتكتب** في خطوة واحدة. الـ instruction اللي محدش يقدر يقطعها في النص اسمها **atomic**. والفكرة هي الـ **lock**: متغير بيقول فيه حد جوه ولا لأ.')),
    {
      kind: 'versus',
      title: t('Disabling interrupts vs Atomic hardware instructions', 'تعطيل الـ interrupts، والـ atomic hardware instructions'),
      left: { title: 'Disable interrupts', icon: 'power', tone: 'rose', tagline: t('Uniprocessors only', 'للـ uniprocessor بس') },
      right: { title: 'Atomic hardware instructions', icon: 'zap', tone: 'teal', tagline: t('Modern multiprocessors', 'للـ multiprocessors الحديثة') },
      rows: [
        {
          aspect: t('Mechanism', 'بتشتغل إزاي'),
          left: t('Current code runs without preemption on a **uniprocessor** while modifying shared variables.', 'الـ code بيكمّل من غير ما حد يقطعه على **uniprocessor** وهو بيعدّل الـ shared data.'),
          right: t('Modern machines provide special ==atomic (non-interruptible)== instructions: either **test memory word and set value** (`test_and_set`), or **swap contents of two memory words** (`compare_and_swap`).', 'الأجهزة الحديثة فيها ==atomic (non-interruptible) instructions==: يا تفحص وتغيّر قيمة (`test_and_set`)، يا تبدّل محتوى كلمتين (`compare_and_swap`).'),
        },
        {
          aspect: t('Multiprocessor scalability', 'على كذا processor'),
          left: t('**Generally too inefficient on multiprocessor systems** — operating systems using this approach are **not broadly scalable**.', '**بطيئة جدًا على الـ multiprocessors**، والأنظمة اللي بتستخدمها **not broadly scalable**.'),
          right: t('**Scales across multiprocessors**: hardware executes competing atomic instructions strictly sequentially.', '**بتشتغل كويس على الـ multiprocessors**: الـ hardware بينفّذ الـ atomic instructions واحدة ورا التانية.'),
        },
      ],
      trap: t('Do NOT confuse hardware support with OS software tools: modern hardware provides ==atomic instructions== (`test_and_set`, `compare_and_swap`) — a **mutex lock** is an **OS software tool** built by OS designers on top of hardware instructions, NOT special hardware support!', 'متلخبطش: الـ hardware بيقدّم ==atomic instructions== زي `test_and_set` و `compare_and_swap`. أما الـ **mutex lock** فده **software tool** الـ OS بيبنيه، مش hardware!'),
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
      caption: t('Atomically reads `*target` and sets it to `TRUE`. Only the process receiving `FALSE` enters the critical section. Satisfies **Mutual Exclusion ✓** and **Progress ✓**, but **does NOT satisfy Bounded Waiting ✗**.', 'بتقرا `*target` وتخلّيه `TRUE` في خطوة atomic واحدة. اللي ياخد `FALSE` بس هو اللي يدخل. بتحقق **ME ✓** و **Progress ✓**، بس **مش Bounded Waiting ✗**.'),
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
      caption: t('Atomically compares `*value` with `expected` (`0`), writes `new_value` (`1`) only if they match, and always returns the old value. Like `test_and_set`, it is strictly **non-interruptible (atomic)** and satisfies ME ✓ & Progress ✓ but **NOT Bounded Waiting ✗**.', 'بتقارن `*value` بـ `expected` (`0`)، وتكتب `new_value` (`1`) بس لو متساويين، وترجّع القيمة القديمة. زي `test_and_set` هي **atomic (non-interruptible)**، وبتحقق ME و Progress بس مش Bounded Waiting.'),
    },
    {
      kind: 'visual',
      id: 'peterson-hardware-lab',
      title: t('Interactive critical-section lab: Peterson, TAS/CAS & Bounded Waiting', 'جرّب: Peterson و TAS/CAS والـ bounded waiting'),
      caption: t('Test Peterson’s tie-break (and watch it still busy-wait), trigger starvation on simple atomic TAS/CAS locks, and trace the cyclic `waiting[n]` handoff.', 'جرّب لما الاتنين يوصلوا مع بعض في Peterson (وشوف الـ busy waiting)، والـ starvation في TAS/CAS، والدور بـ `waiting[n]`.'),
    },

    part(t('Bounded-waiting mutual exclusion with test_and_set', 'الـ bounded waiting بـ test_and_set'),
      t('The simple lock has no order: when it opens, whoever is lucky takes it, so one process may lose every time. The fix is to give the turn by hand. Each waiting process writes its name in an array `waiting[n]`, and the one that leaves looks around the circle for the next waiting process and lets it in directly, without opening the lock for everybody.', 'الـ lock البسيط مفيهوش دور: لما يفتح، اللي حظه حلو ياخده، فممكن واحدة تخسر كل مرة. الحل إننا نسلّم الدور باليد. كل process مستنية بتعلّم نفسها في array اسمها `waiting[n]`، واللي خارجة بتلف على الدايرة وتدوّر على أول واحدة مستنية وتدخّلها على طول، من غير ما تفتح الـ lock للكل.')),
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
      caption: t('On exit, `Pi` scans cyclically `j = (i + 1) % n` and hands entry directly to the first waiting process (`waiting[j] = false`) while keeping `lock = true`. Every waiting process enters within **at most `n − 1` turns** — satisfying **all three** requirements.', 'لما `Pi` تخرج بتلف بـ `j = (i + 1) % n` وتدخّل أول process مستنية على طول (`waiting[j] = false`) والـ `lock` يفضل `true`. فكل process بتدخل بعد **`n − 1` أدوار بالكتير**، وكده **الـ 3 شروط** اتحققوا.'),
    },
    {
      kind: 'table',
      caption: t('Requirements & busy-waiting scorecard across software and hardware solutions', 'الشروط والـ busy waiting في كل حل'),
      headers: [
        t('Solution', 'الحل'),
        t('ME', 'ME'),
        t('Progress', 'Progress'),
        t('Bounded Waiting', 'Bounded Waiting'),
        t('Busy Waiting?', 'Busy waiting?'),
      ],
      rows: [
        [t('Peterson’s solution (2 processes)', 'Peterson (2 processes)'), t('✓'), t('✓'), t('✓ (≤ 1 turn)', '✓ (≤ دور واحد)'), t('**Yes** (spins)', '**أيوه** (بيلف)')],
        [t('Simple `test_and_set` lock', '`test_and_set` lock بسيط'), t('✓'), t('✓'), t('**✗**'), t('**Yes** (spins)', '**أيوه** (بيلف)')],
        [t('Simple `compare_and_swap` lock', '`compare_and_swap` lock بسيط'), t('✓'), t('✓'), t('**✗**'), t('**Yes** (spins)', '**أيوه** (بيلف)')],
        [t('Bounded-waiting `test_and_set` (`waiting[n]`)', '`test_and_set` مع `waiting[n]`'), t('✓'), t('✓'), t('✓ (≤ `n − 1`)', '✓ (≤ `n − 1`)'), t('**Yes** (spins)', '**أيوه** (بيلف)')],
      ],
    },

    {
      kind: 'recap',
      items: [
        t('Synchronization is implemented at **both hardware and software levels**.', 'الـ synchronization بيتعمل في **الـ hardware والـ software**.'),
        t('Peterson’s solution (`turn`, `flag[2]`, atomic load/store) provably satisfies **ME ✓, Progress ✓, Bounded Waiting ✓**, **but STILL uses busy waiting**.', 'حل Peterson (`turn` و `flag[2]`) بيحقق الـ 3 شروط **بس لسه فيه busy waiting**.'),
        t('Disabling interrupts works only on uniprocessors (inefficient and unscalable on multiprocessors).', 'تعطيل الـ interrupts بينفع على الـ uniprocessor بس، ومش scalable.'),
        t('Modern hardware provides **atomic (non-interruptible)** instructions (`test_and_set`, `compare_and_swap`) — NOT mutex locks. Simple locks satisfy ME ✓ and Progress ✓, but fail Bounded Waiting ✗.', 'الـ hardware فيه **atomic instructions** (`test_and_set` و `compare_and_swap`)، مش mutex locks. والـ locks البسيطة ناقصها Bounded Waiting.'),
        t('Adding `boolean waiting[n] = {false}; boolean lock = false;` with cyclic exit scan `j = (i + 1) % n` restores Bounded Waiting (`≤ n − 1`).', 'لو زوّدنا `waiting[n] = {false}` و `lock = false` ولفينا بـ `j = (i + 1) % n` بيبقى فيه Bounded Waiting.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'turn / flag[2]', definition: t('Shared variables in Peterson’s two-process solution determining readiness (`flag`) and tie-break priority (`turn`).', 'shared variables في Peterson: الـ `flag` مين عايز يدخل، والـ `turn` مين يدخل لو الاتنين عايزين.') },
    { term: 'Atomic instruction', definition: t('Hardware instruction executed as a single non-interruptible unit.', 'hardware instruction بتتنفّذ حتة واحدة ومحدش يقدر يقطعها.') },
    { term: 'test_and_set', definition: t('Atomically returns the old boolean value of a memory word and sets it to TRUE.', 'بترجّع القيمة القديمة وتخلّيها TRUE، في خطوة atomic واحدة.') },
    { term: 'compare_and_swap', definition: t('Atomically sets `*value = new_value` only if `*value == expected`; always returns original `*value`.', 'بتغيّر `*value` لـ `new_value` بس لو كانت بتساوي `expected`، ودايمًا بترجّع القيمة القديمة. وهي atomic.') },
    { term: 'waiting[n]', definition: t('Shared boolean array used with cyclic exit scanning to guarantee bounded waiting with `test_and_set`.', 'boolean array مشتركة، بنلف عليها بالدور عشان نضمن الـ bounded waiting مع `test_and_set`.') },
  ],
}
