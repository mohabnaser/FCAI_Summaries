import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Peterson's solution, disabling interrupts, atomic test_and_set & compare_and_swap, and bounded waiting. */
export const hardware: Section = {
  id: 'c5-hardware',
  chapterId: 'chapter-5',
  order: 2,
  kicker: 'Lesson 02',
  title: 'Peterson’s Solution & Synchronization Hardware',
  shortTitle: 'Peterson & Hardware',
  examWeight: 'high',
  tldr: t(
    'Synchronization works at both software and hardware levels. Peterson’s two-process software solution provably satisfies all 3 requirements, while hardware provides atomic (non-interruptible) test_and_set and compare_and_swap locks (ME + Progress, lacking Bounded Waiting unless extended with waiting[n]).',
    'الـ synchronization بيتنفّذ على مستويَي الـ software والـ hardware معًا. حل Peterson (لاتنين processes) بيحقق التلات شروط بالإثبات، والـ hardware بيوفّر تعليمات atomic لا تتقاطع زي `test_and_set` و`compare_and_swap` (تحقق الـ ME والـ Progress لكن تحتاج مصفوفة `waiting[n]` لتحقيق الـ Bounded Waiting).',
  ),
  summary: t(
    'Software vs hardware synchronization: Peterson’s two-process algorithm and its 3-line proof, why disabling interrupts fails on multiprocessors, atomic test_and_set and compare_and_swap instructions with a worked lock trace, and the complete bounded-waiting waiting[n] solution.',
    'حلول الـ software والـ hardware للـ synchronization: خوارزمية Peterson مع إثباتها في 3 نقاط، وليه تعطيل الـ interrupts بيفشل على الـ multiprocessors، وتعليمات `test_and_set` و`compare_and_swap` الـ atomic مع تتبع عملي للـ lock، والنسخة الكاملة المحققة للـ bounded waiting بـ `waiting[n]`.',
  ),
  estimatedMinutes: 16,
  quizId: 'quiz-c5-hardware',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Process synchronization is achieved at ==both the software level and the hardware level==. Software algorithms like **Peterson’s solution** formalize locking logic for two processes, while modern CPUs supply ==atomic (non-interruptible)== hardware instructions that underpin real OS locks.',
        'الـ process synchronization بيتعمل على ==مستوى الـ software ومستوى الـ hardware معًا==. خوارزمية **Peterson** بتقدّم حل software نضيف لاتنين processes، والأجهزة الحديثة بتوفّر تعليمات hardware ==atomic (لا يمكن مقاطعتها)== مبني عليها كل الـ locks العملية.',
      ),
    },

    part(t('Peterson’s solution (software — 2 processes)', 'حل Peterson (Software — لعمليتين `Pi` و`Pj`)')),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'zap',
          tag: 'assumption',
          title: 'Atomic load & store',
          body: t('Assumes machine-level **load and store** instructions are atomic (cannot be interrupted).', 'بيفترض إن تعليمات الـ **load والـ store** على مستوى الـ CPU تكون atomic ولا يمكن مقاطعتها.'),
          tone: 'amber',
        },
        {
          icon: 'repeat',
          tag: 'int turn',
          title: 'turn',
          body: t('Indicates whose **turn** it is to enter the critical section.', 'متغيّر بيحدد **الدور** على مين يدخل الـ critical section.'),
          tone: 'cyan',
        },
        {
          icon: 'signal',
          tag: 'boolean flag[2]',
          title: 'flag[2]',
          body: t('Indicates if a process is **ready** to enter: `flag[i] = true` means `Pi` wants in.', 'مصفوفة بتوضح هل الـ process **جاهزة** تدخل: `flag[i] = true` معناها `Pi` عايزة تدخل.'),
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
    flag[i] = true;                 /* entry: I want to enter ... */
    turn = j;                       /* ... but I politely let Pj go first */
    while (flag[j] && turn == j)
        ;                           /* wait only if Pj is ready AND it is Pj's turn */

        /* critical section */

    flag[i] = false;                /* exit: I am done */

        /* remainder section */
} while (true);`,
      caption: t(
        'Each process raises its own flag and politely yields `turn` to the other; if both arrive simultaneously, the last write to `turn` decides which one enters first.',
        'كل process بترفع علمها (`flag`) وبتدّي الدور (`turn`) للتانية؛ ولو الاتنين وصلوا في نفس اللحظة، آخر كتابة في `turn` بتحسم مين يدخل الأول ومين يستنى.',
      ),
      trap: t(
        'Peterson’s algorithm provably guarantees ==ALL THREE== requirements (mutual exclusion, progress, bounded waiting) for 2 processes — do NOT confuse it with simple `test_and_set`/`compare_and_swap` locks, which lack bounded waiting!',
        'خوارزمية Peterson بتضمن بالإثبات ==التلات شروط معًا== (الـ mutual exclusion والـ progress والـ bounded waiting) لاتنين processes — ما تخلطش بينها وبين أقفال `test_and_set` و`compare_and_swap` البسيطة اللي ناقصها الـ bounded waiting!',
      ),
    },
    {
      kind: 'list',
      title: t('3-line correctness proof of Peterson’s solution', 'إثبات صحة حل Peterson في 3 سطور'),
      items: [
        t('**1. Mutual Exclusion ✓:** `Pi` enters only if `flag[j] == false` or `turn == i`. If both entered together, both flags would be `true`, yet `turn` cannot equal both `0` and `1` simultaneously — contradiction.', '**1. الـ Mutual Exclusion ✓:** العملية `Pi` مش بتدخل غير لو `flag[j] == false` أو `turn == i`. ولو الاتنين دخلوا مع بعض هيكونوا رافعين الـ flags الاتنين، ومستحيل `turn` يساوي `0` و`1` في نفس اللحظة.'),
        t('**2. Progress ✓:** If `Pj` is not ready (`flag[j] == false`), `Pi` enters immediately; if both are ready, `turn` equals either `i` or `j`, so one enters with zero indefinite postponement.', '**2. الـ Progress ✓:** لو `Pj` مش جاهزة (`flag[j] == false`) فـ `Pi` بتدخل فورًا؛ ولو الاتنين جاهزين، `turn` بيساوي يا `i` يا `j` فواحدة بتدخل بدون تأجيل للأبد.'),
        t('**3. Bounded Waiting ✓:** Once `Pj` exits and sets `flag[j] = false`, `Pi` enters immediately (even if `Pj` loops right back, `Pj` sets `turn = i`, guaranteeing `Pi` waits **at most 1 turn**).', '**3. الـ Bounded Waiting ✓:** بمجرد ما `Pj` تخرج وتخلي `flag[j] = false`، العملية `Pi` بتدخل فورًا (وحتى لو `Pj` رجعت تطلب تاني بتكتب `turn = i`، يعني `Pi` بتستنى **دور واحد بالكتير**).'),
      ],
    },

    part(t('Synchronization hardware: interrupts vs atomic instructions', 'حلول الـ Hardware: تعطيل الـ Interrupts مقابل التعليمات الـ Atomic')),
    {
      kind: 'versus',
      title: t('Disabling interrupts vs Atomic hardware instructions', 'تعطيل الـ Interrupts مقابل تعليمات الـ Hardware الـ Atomic'),
      left: { title: 'Disable interrupts', icon: 'power', tone: 'rose', tagline: t('Uniprocessors only', 'للـ Uniprocessors فقط') },
      right: { title: 'Atomic instructions', icon: 'zap', tone: 'teal', tagline: t('Modern multiprocessors', 'الأجهزة الحديثة متعددة الأنوية') },
      rows: [
        {
          aspect: t('Mechanism', 'الآلية'),
          left: t('Prevent preemption while modifying shared data so the running code finishes uninterrupted.', 'منع الـ preemption أثناء تعديل البيانات المشتركة عشان الكود يخلص بدون مقاطعة.'),
          right: t('CPU provides special ==atomic (non-interruptible)== read-modify-write instructions (`test_and_set`, `compare_and_swap`).', 'الـ CPU بيوفّر تعليمات خاصة ==atomic (غير قابلة للمقاطعة)== بتقرأ وتعدّل في خطوة واحدة (`test_and_set` و`compare_and_swap`).'),
        },
        {
          aspect: t('Multiprocessor scaling', 'الأداء على الـ Multiprocessors'),
          left: t('**Too inefficient and unscalable**: disabling interrupts must be broadcast to **every processor core** (delaying CS entry) and degrades **system clocks** driven by timer interrupts.', '**غير كفء ولا يتوسع (not scalable)**: تعطيل الـ interrupts لازم يتبعت كرسالة **لكل الـ cores** (وده بيأخّر الدخول) وكمان بيبوّظ **ساعات النظام (system clocks)** اللي بتعتمد على timer interrupts.'),
          right: t('**Scales cleanly** across multiprocessors: if two cores execute an atomic instruction simultaneously, hardware serializes them strictly one after the other.', '**يتوسع بكفاءة** على الـ multiprocessors: لو اتنين cores نفّذوا تعليمة atomic في نفس اللحظة، الـ hardware بينفّذهم بالتتابع واحدة تلو الأخرى.'),
        },
        {
          aspect: t('Practical role', 'الدور العملي'),
          left: t('Only viable inside simple nonpreemptive uniprocessor kernels.', 'محدود جدًا للأنظمة البسيطة أحادية المعالج (uniprocessor).'),
          right: t('Foundation for **every modern lock** (spinlocks, mutexes, semaphores).', 'الأساس المبني عليه **كل الـ locks الحديثة** (الـ spinlocks والـ mutexes والـ semaphores).'),
        },
      ],
    },
    {
      kind: 'code',
      title: 'test_and_set — atomic definition and simple lock',
      language: 'c',
      code: `/* Executed atomically (non-interruptible) by hardware */
boolean test_and_set(boolean *target) {
    boolean rv = *target;      /* 1. remember old value */
    *target = TRUE;            /* 2. unconditionally set to TRUE */
    return rv;                 /* 3. return the old value */
}

/* Shared variable: boolean lock = FALSE; */
do {
    while (test_and_set(&lock))
        ;                      /* entry: spin while lock was already TRUE */

    /* critical section */

    lock = FALSE;              /* exit: release lock */

    /* remainder section */
} while (true);`,
      caption: t(
        'Atomically reads a boolean variable in memory and sets it to `TRUE`. Only the single process that sees `FALSE` breaks out of the `while` loop and enters the critical section.',
        'تعليمة atomic بتقرأ متغيّر في الـ memory وتخليه `TRUE` في خطوة واحدة غير قابلة للمقاطعة. والـ process الوحيدة اللي بيرجعلها `FALSE` هي اللي بتخرج من الـ loop وتدخل الـ critical section.',
      ),
    },
    {
      kind: 'code',
      title: 'compare_and_swap — atomic definition and simple lock',
      language: 'c',
      code: `/* Executed atomically (non-interruptible) by hardware */
int compare_and_swap(int *value, int expected, int new_value) {
    int temp = *value;
    if (*value == expected)
        *value = new_value;    /* swap ONLY if *value still equals expected */
    return temp;               /* always return the original value */
}

/* Shared variable: int lock = 0; */
do {
    while (compare_and_swap(&lock, 0, 1) != 0)
        ;                      /* entry: spin until we atomically flip 0 -> 1 */

    /* critical section */

    lock = 0;                  /* exit: release lock */

    /* remainder section */
} while (true);`,
      caption: t(
        'Atomically compares `*value` with `expected` (`0`), swaps in `new_value` (`1`) only on a match, and always returns the original value (`0` lets the winner enter; `1` keeps others spinning).',
        'تعليمة atomic بتقارن قيمة المتغيّر في الـ memory مع `expected` (`0`)، ولو متساويين بتغيّره إلى `new_value` (`1`) وترجّع القيمة الأصلية (`0` معناها القفل كان فاضي فالـ process تدخل؛ `1` معناها تفضل تلف).',
      ),
      trap: t(
        'Key T/F check: `test_and_set` and `compare_and_swap` are ==atomic (NON-interruptible)== hardware instructions — claiming `compare_and_swap` "could be interruptible" is FALSE!',
        'فخ T/F متكرر: تعليمات `test_and_set` و`compare_and_swap` هي تعليمات ==atomic (غير قابلة للمقاطعة)== — فجملة إن `compare_and_swap` ممكن تتقاطع غلط تمامًا!',
      ),
    },
    {
      kind: 'trace',
      title: t('4-step worked trace of a TAS / CAS lock (P0 & P1)', 'تتبّع عملي من 4 خطوات لقفل `TAS` / `CAS` بين `P0` و`P1`'),
      headers: [
        t('Step', 'الخطوة'),
        t('Action', 'العملية'),
        t('Return value', 'القيمة الراجعة'),
        t('lock after', 'قيمة lock بعدها'),
        t('Result', 'النتيجة'),
      ],
      rows: [
        {
          highlight: true,
          cells: [
            t('1', 'الخطوة 1'),
            t('`P0` calls `TAS(&lock)` / `CAS(&lock, 0, 1)` (initial `lock = false / 0`)', '`P0` تنادي `TAS(&lock)` أو `CAS(&lock, 0, 1)` (والقيمة الأولية `false / 0`)'),
            t('`false` / `0`', 'ترجع `false` أو `0`'),
            t('`true` / `1`', 'تصبح `true` أو `1`'),
            t('`P0` **acquires lock** and enters CS', '`P0` **تأخذ القفل** وتدخل الـ CS'),
          ],
        },
        {
          cells: [
            t('2', 'الخطوة 2'),
            t('`P1` calls `TAS(&lock)` / `CAS(&lock, 0, 1)` while `P0` is in CS', '`P1` تنادي `TAS(&lock)` أو `CAS(&lock, 0, 1)` أثناء وجود `P0` داخل الـ CS'),
            t('`true` / `1`', 'ترجع `true` أو `1`'),
            t('`true` / `1`', 'تبقى `true` أو `1`'),
            t('`P1` **spins** in `while` loop (ME preserved)', '`P1` **تلف في مكانها** (الـ ME محفوظ)'),
          ],
        },
        {
          cells: [
            t('3', 'الخطوة 3'),
            t('`P0` exits CS and executes `lock = false` / `lock = 0`', '`P0` تخرج من الـ CS وتنفّذ `lock = false` أو `lock = 0`'),
            t('—', 'لا يوجد'),
            t('`false` / `0`', 'تصبح `false` أو `0`'),
            t('Lock is now **free**', 'القفل أصبح **فاضي**'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('4', 'الخطوة 4'),
            t('`P1` retries `TAS(&lock)` / `CAS(&lock, 0, 1)`', '`P1` تعيد محاولة `TAS(&lock)` أو `CAS(&lock, 0, 1)`'),
            t('`false` / `0`', 'ترجع `false` أو `0`'),
            t('`true` / `1`', 'تصبح `true` أو `1`'),
            t('`P1` **acquires lock** and enters CS', '`P1` **تأخذ القفل** وتدخل الـ CS'),
          ],
        },
      ],
      trap: t(
        'Simple `test_and_set` and `compare_and_swap` locks satisfy **Mutual Exclusion ✓** and **Progress ✓**, but ==FAIL Bounded Waiting ✗==: when `lock` resets to `false/0`, any competing process may win repeatedly while an unlucky process starves forever.',
        'أقفال `test_and_set` و`compare_and_swap` البسيطة تحقق **Mutual Exclusion ✓** و**Progress ✓**، لكنها ==لا تحقق Bounded Waiting ✗==: لأن القفل لما يتساب، أي process ممكن تاخده تاني وتسيب process غير محظوظة تستنى للأبد.',
      ),
    },

    part(t('Restoring bounded waiting with waiting[n]', 'تحقيق الـ Bounded Waiting باستخدام `waiting[n]`')),
    {
      kind: 'code',
      title: 'Bounded-waiting mutual exclusion with test_and_set (complete essay code)',
      language: 'c',
      code: `/* Shared data initialized to false: */
boolean waiting[n] = {false};
boolean lock = false;

/* Local variables for process Pi: boolean key; int j; */
do {
    waiting[i] = true;
    key = true;
    while (waiting[i] && key)
        key = test_and_set(&lock);   /* spin until lock is free OR someone hands it to me */
    waiting[i] = false;

    /* critical section */

    j = (i + 1) % n;                 /* scan next processes in cyclic order */
    while ((j != i) && !waiting[j])
        j = (j + 1) % n;
    if (j == i)
        lock = false;                /* nobody waiting -> release lock */
    else
        waiting[j] = false;          /* hand CS directly to Pj (lock stays true) */

    /* remainder section */
} while (true);`,
      caption: t(
        'The exiting process scans `j = (i + 1) % n` cyclically and hands entry directly to the next waiting process (`waiting[j] = false`), guaranteeing any waiting process enters within **at most `n - 1` turns**.',
        'الـ process اللي خارجة بتلف بشكل دائري `j = (i + 1) % n` وتسلّم الدخول مباشرة لأقرب process منتظرة (`waiting[j] = false`)، وده يضمن إن أي process منتظرة تدخل خلال **`n - 1` دور بالكتير** (bounded waiting).',
      ),
    },
    {
      kind: 'table',
      caption: t('Requirements scorecard across software and hardware solutions', 'جدول مقارنة الشروط التلاتة عبر حلول الـ Software والـ Hardware'),
      headers: [t('Solution', 'الحل'), t('Mutual exclusion', 'الاستبعاد المتبادل (ME)'), t('Progress', 'التقدّم (Progress)'), t('Bounded waiting', 'الانتظار المحدود')],
      rows: [
        [t('Peterson’s algorithm (2 processes)', 'خوارزمية Peterson (لعمليتين)'), t('✓'), t('✓'), t('✓')],
        [t('Simple `test_and_set` lock', 'قفل `test_and_set` البسيط'), t('✓'), t('✓'), t('✗')],
        [t('Simple `compare_and_swap` lock', 'قفل `compare_and_swap` البسيط'), t('✓'), t('✓'), t('✗')],
        [t('`test_and_set` + `waiting[n]`', 'قفل `test_and_set` مع `waiting[n]`'), t('✓'), t('✓'), t('✓')],
      ],
    },

    {
      kind: 'exam',
      title: t('Final exam radar: Peterson, atomicity & the hardware essay', 'رادار الفاينل: Peterson، الـ Atomicity، وسؤال المقال'),
      body: t(
        'Four final-exam items test this lesson: a T/F verifying which requirements Peterson’s algorithm guarantees, a T/F checking whether `compare_and_swap` can be interrupted, an MCQ on the architectural levels at which synchronization is implemented, and a full written essay asking you to explain an atomic hardware instruction, show its critical-section lock code, and judge all three requirements.',
        'أربع أسئلة فاينل على الدرس ده: سؤال T/F عن الشروط اللي بتضمنها خوارزمية Peterson، وسؤال T/F عن قابلية `compare_and_swap` للمقاطعة، وسؤال MCQ عن مستويات تنفيذ الـ synchronization، وسؤال مقالي كامل بيطلب شرح تعليمة hardware atomic وكتابة كود القفل والحكم على الشروط التلاتة.',
      ),
      refs: ['c5-peterson-tf', 'c5-cas-interruptible-tf', 'c5-hardware-software-levels', 'c5-atomic-instruction-essay'],
    },
    {
      kind: 'recap',
      items: [
        t('Synchronization happens at **both hardware and software levels**.', 'الـ synchronization بيتنفّذ على **مستوى الـ hardware ومستوى الـ software معًا**.'),
        t('Peterson (2 processes): shared `turn` and `flag[2]`; assumes atomic load/store; provably satisfies **ME ✓, Progress ✓, Bounded Waiting ✓**.', 'خوارزمية Peterson (لعمليتين): بتستخدم `turn` مع `flag[2]` وبافتراض load/store atomic، وبتحقق **الـ ME ✓ والـ Progress ✓ والـ Bounded Waiting ✓**.'),
        t('Disabling interrupts works only on uniprocessors (too slow to broadcast across cores and harms timer-driven clocks).', 'تعطيل الـ interrupts ينفع على الـ uniprocessors بس (بطيء جدًا في تعميمه على كل الـ cores وبيأثّر على ساعات النظام).'),
        t('`test_and_set` and `compare_and_swap` are **atomic (non-interruptible)** instructions; simple locks meet ME ✓ & Progress ✓ but lack Bounded Waiting ✗.', 'تعليمات `test_and_set` و`compare_and_swap` تكون **atomic (لا تتقاطع)**؛ والأقفال البسيطة تحقق الـ ME والـ Progress وتفتقد الـ Bounded Waiting.'),
        t('Adding `boolean waiting[n] = {false}; boolean lock = false;` with cyclic hand-off restores Bounded Waiting (`≤ n - 1` turns).', 'إضافة `waiting[n] = {false}` مع `lock = false` والتسليم الدائري بيحقق الـ Bounded Waiting (بحد أقصى `n - 1` دور).'),
      ],
    },
  ],
  examFocus: [
    t('Peterson’s algorithm guarantees all three requirements (ME, progress, bounded waiting); hardware `compare_and_swap` and `test_and_set` are atomic (non-interruptible).', 'خوارزمية Peterson تضمن الشروط التلاتة؛ وتعليمات `compare_and_swap` و`test_and_set` تكون atomic (غير قابلة للمقاطعة).'),
    t('Written essay template: define `test_and_set` (or `compare_and_swap`), write the `while (...) ;` lock + exit, judge ME ✓ / Progress ✓ / Bounded Waiting ✗, and mention the `waiting[n]` fix.', 'قالب سؤال المقال: اكتب تعريف `test_and_set` (أو `compare_and_swap`)، وكود القفل، والحكم على التلات شروط (الـ ME ✓ والـ Progress ✓ والـ Bounded Waiting ✗)، واذكر حل `waiting[n]`.'),
  ],
  keyTerms: [
    { term: 'turn', definition: t('Peterson shared integer indicating whose turn it is to enter the critical section.', 'متغيّر مشترك في Peterson يحدد الدور على مين لدخول الـ critical section.') },
    { term: 'flag[i]', definition: t('Peterson boolean indicating that process Pi is ready to enter its critical section.', 'متغيّر في Peterson يوضح إن الـ process Pi جاهزة تدخل الـ critical section.') },
    { term: 'Atomic instruction', definition: t('Hardware instruction executed as one uninterruptible unit.', 'تعليمة hardware بتتنفّذ كوحدة واحدة غير قابلة للمقاطعة.') },
    { term: 'test_and_set', definition: t('Atomically returns the old boolean value of a memory word and sets it to TRUE.', 'بتقرأ القيمة القديمة لمتغيّر في الـ memory وتخليه TRUE في خطوة atomic واحدة.') },
    { term: 'compare_and_swap', definition: t('Atomically sets a variable to new_value only if it equals expected; always returns the original value.', 'بتغيّر المتغيّر إلى new_value فقط لو كان يساوي expected في خطوة atomic، وبترجّع القيمة الأصلية دايمًا.') },
  ],
}
