import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 5, Lesson 1: Background (Producer–Consumer counter), race condition (S0–S5), critical-section skeleton, and the 3 requirements. */
export const criticalSection: Section = {
  id: 'c5-critical-section',
  chapterId: 'chapter-5',
  order: 1,
  kicker: 'Lesson 01',
  title: 'Race Conditions & the Critical-Section Problem',
  shortTitle: 'Critical Section',
  tldr: t('Concurrent access to shared data may cause **data inconsistency** — a **race condition** where the result depends on execution order (illustrated by the producer–consumer shared `counter`). Every critical-section protocol requests permission in its **entry section** and must satisfy **ALL THREE** requirements: **Mutual Exclusion**, **Progress**, and **Bounded Waiting**.', 'لو كذا process وصلوا لـ shared data مع بعض ممكن يحصل **data inconsistency** (اسمها **race condition**: النتيجة بتعتمد على مين نفّذ الأول، ومثالها `counter` في الـ producer–consumer). أي حل للـ critical section بيستأذن في الـ **entry section**، ولازم يحقق **الـ 3 شروط كلهم**: **Mutual Exclusion** و **Progress** و **Bounded Waiting**.'),
  summary: t('Concurrent execution and data inconsistency, why the producer–consumer problem illustrates the need for synchronization, the S0–S5 race-condition trace on counter++ vs counter--, the four-section process skeleton, and the three mandatory critical-section requirements.', 'الـ concurrent execution والـ data inconsistency، وليه الـ producer–consumer بيوضّح إننا محتاجين synchronization، والـ race condition بين `counter++` و `counter--` في `S0–S5`، وشكل الـ process، والـ 3 شروط لأي حل.'),
  estimatedMinutes: 14,
  quizId: 'quiz-c5-critical-section',
  blocks: [
    {
      kind: 'lead',
      text: t('Processes can execute **concurrently** and may be interrupted at any time, only partially completing execution. ==Concurrent access to shared data may result in data inconsistency==, so maintaining data consistency requires mechanisms that ensure the **orderly execution of cooperating processes**. The classic **producer–consumer problem** is the primary example that illustrates this need for synchronization.', 'الـ processes بتشتغل **concurrently** وممكن تتقطع في أي لحظة قبل ما تخلص. ولأن ==الوصول للـ shared data في نفس الوقت ممكن يعمل data inconsistency==، محتاجين طريقة تنظّم **تنفيذ الـ cooperating processes**. والـ **producer–consumer** هو المثال المشهور اللي بيوضّح إننا محتاجين synchronization.'),
    },

    part(
      t('Shared counter & race condition', 'الـ shared counter والـ race condition'),
      t('Imagine you and your brother share a bank account with 100 in it, and both of you withdraw 10 at the same moment from two machines. Each machine reads 100, subtracts 10 and writes 90, so one withdrawal disappears. The same happens with a shared integer `counter`: one line of C such as `counter++` becomes **three** CPU instructions (read, change, write), and the CPU can switch to another process between any two of them.', 'تخيل إنت وأخوك ليكم حساب واحد فيه 100، وسحبتوا 10 في نفس اللحظة من مكنتين. كل مكنة قرت 100 وطرحت 10 وكتبت 90، فسحبة منهم اختفت. نفس الحكاية مع `counter` مشترك: سطر C واحد زي `counter++` بيبقى **3** CPU instructions (يقرا، يعدّل، يكتب)، والـ CPU ممكن يبدّل لـ process تانية بين أي اتنين منهم.'),
    ),
    {
      kind: 'code',
      title: 'Producer & consumer sharing counter (fills all BUFFER_SIZE buffers)',
      language: 'c',
      code: `/* shared: int counter = 0; (initialized to 0) */

/* Producer */
while (true) {
    /* produce an item in next produced */
    while (counter == BUFFER_SIZE)
        ;   /* do nothing */
    buffer[in] = next_produced;
    in = (in + 1) % BUFFER_SIZE;
    counter++;
}

/* Consumer */
while (true) {
    while (counter == 0)
        ;   /* do nothing */
    next_consumed = buffer[out];
    out = (out + 1) % BUFFER_SIZE;
    counter--;
    /* consume the item in next consumed */
}`,
      caption: t('To fill **all** `BUFFER_SIZE` buffers (rather than leaving one sentinel slot empty), we maintain an integer `counter` initialized to `0`: incremented by the producer and decremented by the consumer. Both loops work alone — but corrupt `counter` when interleaved.', 'عشان نستخدم **كل** خانات `BUFFER_SIZE` (بدل ما نسيب واحدة فاضية) بنزوّد `counter` بيبدأ بـ `0`: الـ producer بيزوّده والـ consumer بينقّصه. كل واحد لوحده صح، بس لو اتداخلوا بيبوّظوا الـ `counter`.'),
    },
    {
      kind: 'versus',
      title: t('Machine-level breakdown of counter++ and counter--', '`counter++` و `counter--` على مستوى الـ CPU'),
      left: { title: 'counter++ (Producer)', icon: 'plus', tone: 'cyan', tagline: t('Uses CPU register1', 'بيستخدم register1') },
      right: { title: 'counter-- (Consumer)', icon: 'x', tone: 'rose', tagline: t('Uses CPU register2', 'بيستخدم register2') },
      rows: [
        {
          aspect: t('1. Load', '1. Load'),
          left: t('`register1 = counter`', 'بيقرا القيمة: `register1 = counter`'),
          right: t('`register2 = counter`', 'بيقرا القيمة: `register2 = counter`'),
        },
        {
          aspect: t('2. Update', '2. Update'),
          left: t('`register1 = register1 + 1`', 'بيزوّد عنده: `register1 = register1 + 1`'),
          right: t('`register2 = register2 - 1`', 'بينقّص عنده: `register2 = register2 - 1`'),
        },
        {
          aspect: t('3. Store', '3. Store'),
          left: t('`counter = register1`', 'بيكتب في الـ memory: `counter = register1`'),
          right: t('`counter = register2`', 'بيكتب في الـ memory: `counter = register2`'),
        },
      ],
      verdict: t('A ==race condition== is a situation where several processes access and manipulate the same shared data concurrently and **the outcome of the execution depends on the particular order** in which the access takes place.', 'الـ ==race condition==: كذا process بتوصل لنفس الـ data وتعدّلها مع بعض، و**النتيجة بتعتمد على الترتيب** اللي حصل بيه الوصول.'),
    },
    {
      kind: 'trace',
      title: t('Step-by-step interleaving trace: counter = 5 becomes 4', 'خطوة بخطوة: إزاي `counter = 5` بقى `4`'),
      headers: [
        t('Step', 'الخطوة'),
        t('Process', 'الـ process'),
        t('Machine instruction', 'الـ instruction'),
        t('register1', 'register1'),
        t('register2', 'register2'),
        t('counter', 'counter'),
      ],
      rows: [
        {
          cells: [
            t('`S0`', '`S0`'),
            t('Producer', 'Producer'),
            t('`register1 = counter`', '`register1 = counter`'),
            t('`5`', '`5`'),
            t('—', '—'),
            t('`5`', '`5`'),
          ],
        },
        {
          cells: [
            t('`S1`', '`S1`'),
            t('Producer', 'Producer'),
            t('`register1 = register1 + 1`', '`register1 = register1 + 1`'),
            t('`6`', '`6`'),
            t('—', '—'),
            t('`5`', '`5`'),
          ],
        },
        {
          cells: [
            t('`S2`', '`S2`'),
            t('Consumer (context switch)', 'Consumer (بعد context switch)'),
            t('`register2 = counter`', '`register2 = counter`'),
            t('`6`', '`6`'),
            t('`5`', '`5`'),
            t('`5`', '`5`'),
          ],
        },
        {
          cells: [
            t('`S3`', '`S3`'),
            t('Consumer', 'Consumer'),
            t('`register2 = register2 - 1`', '`register2 = register2 - 1`'),
            t('`6`', '`6`'),
            t('`4`', '`4`'),
            t('`5`', '`5`'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('`S4`', '`S4`'),
            t('Producer', 'Producer'),
            t('`counter = register1`', '`counter = register1`'),
            t('`6`', '`6`'),
            t('`4`', '`4`'),
            t('`6`', '`6`'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('`S5`', '`S5`'),
            t('Consumer', 'Consumer'),
            t('`counter = register2`', '`counter = register2`'),
            t('`6`', '`6`'),
            t('`4`', '`4`'),
            t('`4` (wrong — expected `5`)', '`4` (غلط، المفروض `5`)'),
          ],
        },
      ],
      caption: t('One increment plus one decrement on `counter = 5` should leave `5`, yet interleaving produces `4` (or `6` if `S4` and `S5` are swapped) because the second store silently overwrites the first.', 'زيادة واحدة ونقص واحد على `counter = 5` المفروض يرجّعوه `5`. بس التداخل طلّع `4` (أو `6` لو `S4` و `S5` اتعكسوا)، لأن الكتابة التانية مسحت الأولى.'),
    },
    {
      kind: 'visual',
      id: 'race-condition',
      title: t('Interactive simulator: watch counter = 5 become 4 or 6', 'جرّب: `counter = 5` بيبقى `4` أو `6`'),
      caption: t('Compare the interleaved `S0–S5` schedule and swapped `S4/S5` schedule against clean atomic execution.', 'قارن `S0–S5` العادي، و `S4` و `S5` معكوسين، والتنفيذ واحد ورا التاني، وشوف الترتيب بيفرق إزاي.'),
    },

    part(
      t('The critical-section problem', 'مشكلة الـ critical section'),
      t('The account example shows what we need: while one process is changing the shared data, nobody else may touch it. The part of the code that touches shared data is the **critical section**. Each of the n processes `{p0, p1, ..., p(n-1)}` has its own critical section, and the rest of its code is safe. So we add code before it (ask permission) and after it (say you have left).', 'مثال الحساب بيقول إحنا محتاجين إيه: طول ما process بتعدّل في الـ shared data، محدش تاني يلمسها. الجزء من الـ code اللي بيلمس الـ shared data هو الـ **critical section**. كل واحدة من الـ n processes `{p0, p1, ..., p(n-1)}` ليها critical section، وباقي الـ code بتاعها آمن. فبنحط code قبله (نستأذن) و code بعده (نقول إننا خرجنا).'),
    ),
    {
      kind: 'code',
      title: 'General structure of process Pi',
      language: 'c',
      code: `do {
    /* 1. entry section     -- request permission to enter critical section */

        /* 2. critical section -- change common variables, update table, write file */

    /* 3. exit section      -- signal exit and release access */

        /* 4. remainder section -- all other non-shared code */
} while (true);`,
      caption: t('When one process is executing in its **critical section**, no other process is allowed to execute in its critical section. The critical-section problem is to design a protocol that processes use to cooperate: ==each process must request permission to enter its critical section in the `entry section`==, followed by the `critical section`, `exit section`, and `remainder section`.', 'لو process جوه الـ **critical section** بتاعها، مفيش process تانية تدخل الـ critical section بتاعها. محتاجين protocol: ==كل process لازم تستأذن في الـ `entry section`==، وبعدين `critical section`، وبعدين `exit section`، وبعدين `remainder section`.'),
      trap: t('Permission to enter the critical section is ALWAYS requested in the ==entry section== — NEVER in the exit section (the exit section releases access after leaving).', 'الاستئذان دايمًا في الـ ==entry section==، مش الـ exit section (دي بتقول إننا خرجنا).'),
    },

    part(
      t('Three requirements for a valid solution', 'الـ 3 شروط لأي حل صح'),
      t('Think of a single bathroom in a house. One person inside at a time (**mutual exclusion**). If it is empty and somebody wants it, they must not be kept out for no reason (**progress**). And nobody should wait forever while others go in again and again (**bounded waiting**). We assume that each process runs at a nonzero speed, but we assume nothing about who is faster.', 'تخيل حمّام واحد في البيت. شخص واحد بس جوه (**mutual exclusion**). لو فاضي وحد عايزه، مينفعش يفضل بره من غير سبب (**progress**). ومحدش يستنى للأبد وغيره داخل خارج كل شوية (**bounded waiting**). وبنفترض إن كل process بتشتغل بسرعة أكبر من صفر، بس مبنفترضش مين أسرع من مين.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      intro: t('A valid solution to the critical-section problem must satisfy ==ALL THREE== requirements simultaneously — satisfying only one (or "at least one") is NOT sufficient:', 'أي حل صح لازم يحقق ==الـ 3 شروط كلهم مع بعض==. شرط واحد أو "واحد على الأقل" مش كفاية:'),
      items: [
        {
          icon: 'lock',
          tag: 'Requirement 1 · essential',
          title: 'Mutual Exclusion',
          body: t('If process `Pi` is executing in its critical section, then ==no other processes can be executing in their critical sections==. Mutual exclusion is essential to solve the critical-section problem.', 'لو `Pi` جوه الـ critical section، ==مفيش process تانية تبقى جوه الـ critical section بتاعها== في نفس الوقت.'),
          tone: 'rose',
        },
        {
          icon: 'play',
          tag: 'Requirement 2 · no deadlock',
          title: 'Progress',
          body: t('If no process is executing in its critical section and some processes wish to enter, ==only processes not in their remainder sections can participate== in deciding who enters next, and **the selection of the process that will enter next cannot be postponed indefinitely**.', 'لو محدش جوه وفيه ناس عايزة تدخل، ==اللي مش في الـ remainder section بس بيشتركوا في القرار==، و**القرار مينفعش يتأجل للأبد**.'),
          tone: 'teal',
        },
        {
          icon: 'hourglass',
          tag: 'Requirement 3 · no starvation',
          title: 'Bounded Waiting',
          body: t('A **bound (limit)** must exist on the number of times that other processes are allowed to enter their critical sections after a process has made a request to enter its critical section and before that request is granted.', 'لازم يبقى فيه **حد (bound)** لعدد المرات اللي غيرك يدخل فيها بعد ما طلبت تدخل وقبل ما ياخدوا بالهم منك.'),
          tone: 'amber',
        },
      ],
      trap: t('Two key distinctions: (1) Every valid solution must satisfy **all three** requirements together (not "only bounded waiting" and not "at least one of three"). (2) ==Priority inversion== is **NOT** a critical-section requirement — it is a scheduling problem where a lower-priority process holds a lock needed by a higher-priority process.', 'حاجتين مهمين: (1) الحل الصح لازم يحقق **الـ 3 شروط** (مش واحد ولا "واحد على الأقل"). (2) الـ ==priority inversion== **مش** من شروط الـ critical section، دي مشكلة scheduling: process أولويتها قليلة ماسكة lock محتاجاه واحدة أولويتها أعلى.'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Sharpening Progress vs Bounded Waiting', 'الفرق بين Progress و Bounded Waiting'),
      body: t('**Progress** guarantees the critical section never stalls when it is free (no deadlock — processes sitting in their remainder section cannot block willing entrants). **Bounded Waiting** guarantees fairness under contention (no starvation — a waiting process cannot be bypassed infinitely many times).', 'الـ **progress** يعني لو الـ CS فاضية حد هيدخل، واللي في الـ remainder ميعطّلش حد. الـ **bounded waiting** يعني مفيش حد معيّن هيفضل مستني للأبد (starvation)، حتى لو فيه زحمة على طول.'),
    },

    {
      kind: 'recap',
      items: [
        t('Concurrent access to shared data may cause **data inconsistency** — a **race condition** where the outcome depends on execution order; illustrated by the **producer–consumer** shared `counter`.', 'الوصول للـ shared data مع بعض ممكن يعمل **data inconsistency** (**race condition**: حسب الترتيب)، ومثالها `counter` في الـ **producer–consumer**.'),
        t('`counter++` and `counter--` each compile to 3 CPU instructions (`load → add/sub → store`); interleaving `S0–S5` turns `5` into `4` (or `6`).', '`counter++` و `counter--` كل واحدة 3 instructions، والتداخل `S0–S5` بيخلّي `5` تبقى `4` (أو `6`).'),
        t('Process structure: `entry section → critical section → exit section → remainder section`; each process must **request permission** in the **entry section**.', 'شكل الـ process: `entry section` ← `critical section` ← `exit section` ← `remainder section`. والاستئذان دايمًا في الـ **entry section**.'),
        t('A valid solution must satisfy **ALL THREE** requirements simultaneously: **Mutual Exclusion** (essential), **Progress**, and **Bounded Waiting** — **Priority Inversion** is NOT a requirement.', 'الحل الصح بيحقق **الـ 3 شروط**: **Mutual Exclusion** و **Progress** و **Bounded Waiting**. والـ **priority inversion** مش شرط.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Race condition', definition: t('Concurrent access and manipulation of shared data where the final outcome depends on the exact order of execution.', 'كذا process بتوصل لنفس الـ data وتعدّلها مع بعض، والنتيجة بتعتمد على مين نفّذ الأول.') },
    { term: 'Critical section', definition: t('Code segment where a process modifies shared variables, updates a table, or writes a file.', 'الـ code اللي الـ process بتعدّل فيه shared variables أو tables أو files.') },
    { term: 'Entry section', definition: t('Code segment where a process requests permission to enter its critical section.', 'الـ code اللي الـ process بتطلب فيه إذن تدخل الـ critical section.') },
    { term: 'Mutual exclusion', definition: t('Essential requirement: at most one process executes in its critical section at a time.', 'شرط أساسي: process واحدة بالكتير في الـ critical section في أي لحظة.') },
    { term: 'Progress', definition: t('When CS is free, only non-remainder processes participate in selection, which cannot be postponed indefinitely.', 'لو الـ CS فاضية، اللي مش في الـ remainder بس يشتركوا في القرار، والقرار مينفعش يتأجل للأبد.') },
    { term: 'Bounded waiting', definition: t('A finite upper bound exists on how many times others enter CS after a request is made and before it is granted.', 'فيه حد لعدد المرات اللي غيرك يدخل فيها بعد ما طلبت وقبل ما تدخل.') },
  ],
}
