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
  tldr: t(
    'Concurrent access to shared data may cause **data inconsistency** — a **race condition** where the result depends on execution order (illustrated by the producer–consumer shared `counter`). Every critical-section protocol requests permission in its **entry section** and must satisfy **ALL THREE** requirements: **Mutual Exclusion**, **Progress**, and **Bounded Waiting**.',
    'الوصول المتزامن للبيانات المشتركة قد يسبّب **data inconsistency** (حالة **race condition** تتوقف فيها النتيجة على ترتيب التنفيذ، ويوضّحها مثال `counter` في الـ producer–consumer). وكل بروتوكول للـ critical section يطلب الإذن في الـ **entry section** ويجب أن يحقق **الشروط الثلاثة معًا**: **Mutual Exclusion** و **Progress** و **Bounded Waiting**.',
  ),
  summary: t(
    'Concurrent execution and data inconsistency, why the producer–consumer problem illustrates the need for synchronization, the S0–S5 race-condition trace on counter++ vs counter--, the four-section process skeleton, and the three mandatory critical-section requirements.',
    'التنفيذ المتزامن وتضارب البيانات، ولماذا يوضّح مثال producer–consumer الحاجة إلى الـ synchronization، وتتبع `S0–S5` لحالة الـ race condition بين `counter++` و `counter--`، وهيكل العملية الرباعي، والشروط الثلاثة الإلزامية لأي حل.',
  ),
  estimatedMinutes: 14,
  quizId: 'quiz-c5-critical-section',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Processes can execute **concurrently** and may be interrupted at any time, only partially completing execution. ==Concurrent access to shared data may result in data inconsistency==, so maintaining data consistency requires mechanisms that ensure the **orderly execution of cooperating processes**. The classic **producer–consumer problem** is the primary example that illustrates this need for synchronization.',
        'تعمل العمليات **بالتزامن (concurrently)** ويمكن مقاطعتها في أي لحظة قبل اكتمال تنفيذها. وبما أن ==الوصول المتزامن للبيانات المشتركة قد يؤدي إلى تضارب البيانات (data inconsistency)==، نحتاج إلى آليات تضمن **التنفيذ المنظم للعمليات المتعاونة (cooperating processes)**؛ وتُعد مسألة **producer–consumer** المثال الأشهر الذي يوضّح الحاجة إلى الـ synchronization.',
      ),
    },

    part(
      t('Shared counter & race condition', 'الـ Counter المشترك وحالة الـ Race Condition'),
      t('Filling all BUFFER_SIZE slots introduces a shared integer counter — whose updates compile into three separate CPU instructions.', 'استغلال كل خانات BUFFER_SIZE يتطلب عدّادًا مشتركًا `counter` تنقسم تعديلاته إلى ثلاث تعليمات منفصلة على الـ CPU.'),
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
      caption: t(
        'To fill **all** `BUFFER_SIZE` buffers (rather than leaving one sentinel slot empty), we maintain an integer `counter` initialized to `0`: incremented by the producer and decremented by the consumer. Both loops work alone — but corrupt `counter` when interleaved.',
        'لاستغلال **جميع** خانات `BUFFER_SIZE` (بدلاً من ترك خانة فارغة)، نستخدم المتغير `counter` بقيمة ابتدائية `0`: يرفعه الـ producer ويخفضه الـ consumer. كل منهما سليم بمفرده، لكنه يُفسد `counter` عند التداخل.',
      ),
    },
    {
      kind: 'versus',
      title: t('Machine-level breakdown of counter++ and counter--', 'تفكيك `counter++` و `counter--` على مستوى تعليمات الـ CPU'),
      left: { title: 'counter++ (Producer)', icon: 'plus', tone: 'cyan', tagline: t('Uses CPU register1', 'يستخدم السجل register1') },
      right: { title: 'counter-- (Consumer)', icon: 'x', tone: 'rose', tagline: t('Uses CPU register2', 'يستخدم السجل register2') },
      rows: [
        {
          aspect: t('1. Load', '1. القراءة (Load)'),
          left: t('`register1 = counter`', 'قراءة القيمة المشتركة: `register1 = counter`'),
          right: t('`register2 = counter`', 'قراءة القيمة المشتركة: `register2 = counter`'),
        },
        {
          aspect: t('2. Update', '2. التعديل (Update)'),
          left: t('`register1 = register1 + 1`', 'الزيادة محليًا: `register1 = register1 + 1`'),
          right: t('`register2 = register2 - 1`', 'الإنقاص محليًا: `register2 = register2 - 1`'),
        },
        {
          aspect: t('3. Store', '3. الكتابة (Store)'),
          left: t('`counter = register1`', 'الكتابة للذاكرة: `counter = register1`'),
          right: t('`counter = register2`', 'الكتابة للذاكرة: `counter = register2`'),
        },
      ],
      verdict: t(
        'A ==race condition== is a situation where several processes access and manipulate the same shared data concurrently and **the outcome of the execution depends on the particular order** in which the access takes place.',
        'الـ ==race condition== هي موقف تتشارك فيه عدة عمليات الوصول إلى البيانات نفسها وتعديلها بالتزامن، فتعتمد **النتيجة النهائية على الترتيب الدقيق** لتنفيذ هذه الوصولات.',
      ),
    },
    {
      kind: 'trace',
      title: t('Step-by-step interleaving trace: counter = 5 becomes 4', 'تتبّع التداخل خطوة بخطوة: كيف تصبح `counter = 5` تساوي `4`'),
      headers: [
        t('Step', 'الخطوة'),
        t('Process', 'العملية'),
        t('Machine instruction', 'تعليمة المعالج'),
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
            t('Consumer (context switch)', 'Consumer (بعد تبديل السياق)'),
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
            t('`4` (wrong — expected `5`)', '`4` (خطأ — المتوقع `5`)'),
          ],
        },
      ],
      caption: t(
        'One increment plus one decrement on `counter = 5` should leave `5`, yet interleaving produces `4` (or `6` if `S4` and `S5` are swapped) because the second store silently overwrites the first.',
        'زيادة واحدة وإنقاص واحد على `counter = 5` يجب أن يبقيا القيمة `5`، لكن التداخل أنتج `4` (أو `6` عند عكس `S4` و `S5`) لأن الكتابة الثانية مسحت الأولى.',
      ),
    },
    {
      kind: 'visual',
      id: 'race-condition',
      title: t('Interactive simulator: watch counter = 5 become 4 or 6', 'محاكي تفاعلي: شاهد تحوّل `counter = 5` إلى `4` أو `6`'),
      caption: t(
        'Compare the interleaved `S0–S5` schedule and swapped `S4/S5` schedule against clean atomic execution.',
        'قارن التداخل `S0–S5` وعكس `S4` و `S5` بالتنفيذ المتسلسل السليم لتفهم أثر الترتيب.',
      ),
    },

    part(
      t('The critical-section problem', 'مشكلة الـ Critical Section'),
      t('A system of n processes {p0, p1, ..., p(n-1)}, each containing a segment of code that accesses shared resources.', 'نظام من `n` عمليات، لكل منها جزء كود يتعامل مع موارد أو متغيرات مشتركة.'),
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
      caption: t(
        'When one process is executing in its **critical section**, no other process is allowed to execute in its critical section. The critical-section problem is to design a protocol that processes use to cooperate: ==each process must request permission to enter its critical section in the `entry section`==, followed by the `critical section`, `exit section`, and `remainder section`.',
        'عندما تنفّذ عملية داخل الـ **critical section** الخاص بها، يُمنع على أي عملية أخرى الدخول إلى الـ critical section الخاص بها. وتهدف المشكلة إلى تصميم بروتوكول تعاون: ==يجب على كل عملية طلب الإذن للدخول في الـ `entry section`==، يليه الـ `critical section` ثم الـ `exit section` ثم الـ `remainder section`.',
      ),
      trap: t(
        'Permission to enter the critical section is ALWAYS requested in the ==entry section== — NEVER in the exit section (the exit section releases access after leaving).',
        'طلب الإذن لدخول الـ critical section يحدث دائمًا في الـ ==entry section== — وليس أبدًا في الـ exit section الذي يحرّر الدخول بعد الخروج.',
      ),
    },

    part(
      t('Three requirements for a valid solution', 'الشروط الثلاثة الإلزامية لأي حل صحيح'),
      t('Assumptions: each process executes at a nonzero speed, with no assumption concerning the relative speed of the n processes.', 'الافتراضات: كل عملية تعمل بسرعة غير صفرية، دون أي افتراض حول السرعات النسبية بين العمليات.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      intro: t(
        'A valid solution to the critical-section problem must satisfy ==ALL THREE== requirements simultaneously — satisfying only one (or "at least one") is NOT sufficient:',
        'أي حل صحيح لمشكلة الـ critical section يجب أن يحقق ==الشروط الثلاثة جميعها معًا== — ولا يكفي تحقق شرط واحد أو "شرط واحد على الأقل":',
      ),
      items: [
        {
          icon: 'lock',
          tag: 'Requirement 1 · essential',
          title: 'Mutual Exclusion',
          body: t(
            'If process `Pi` is executing in its critical section, then ==no other processes can be executing in their critical sections==. Mutual exclusion is essential to solve the critical-section problem.',
            'إذا كانت العملية `Pi` تعمل داخل الـ critical section الخاص بها، ==فلا يمكن لأي عملية أخرى العمل داخل الـ critical section الخاص بها== في اللحظة نفسها.',
          ),
          tone: 'rose',
        },
        {
          icon: 'play',
          tag: 'Requirement 2 · no deadlock',
          title: 'Progress',
          body: t(
            'If no process is executing in its critical section and some processes wish to enter, ==only processes not in their remainder sections can participate== in deciding who enters next, and **the selection of the process that will enter next cannot be postponed indefinitely**.',
            'إذا لم تكن أي عملية داخل الـ critical section وهناك عمليات راغبة في الدخول، ==فقط العمليات التي ليست في الـ remainder section تشارك في الاختيار==، **ولا يجوز تأجيل الاختيار إلى ما لا نهاية**.',
          ),
          tone: 'teal',
        },
        {
          icon: 'hourglass',
          tag: 'Requirement 3 · no starvation',
          title: 'Bounded Waiting',
          body: t(
            'A **bound (limit)** must exist on the number of times that other processes are allowed to enter their critical sections after a process has made a request to enter its critical section and before that request is granted.',
            'يجب وجود **حد أقصى (bound)** لعدد المرات التي يُسمح فيها للعمليات الأخرى بدخول الـ critical section بعد تقديم عملية ما لطلب الدخول وقبل الموافقة عليه.',
          ),
          tone: 'amber',
        },
      ],
      trap: t(
        'Two key distinctions: (1) Every valid solution must satisfy **all three** requirements together (not "only bounded waiting" and not "at least one of three"). (2) ==Priority inversion== is **NOT** a critical-section requirement — it is a scheduling problem where a lower-priority process holds a lock needed by a higher-priority process.',
        'تنبيهان أساسيان: (1) الحل الصحيح يجب أن يحقق **الشروط الثلاثة معًا** (وليس شرطًا واحدًا أو "واحدًا على الأقل"). (2) ==Priority inversion== **ليس** من شروط الـ critical section، بل هو مشكلة جدولة تُمسك فيها عملية منخفضة الأولوية بقفل تحتاجه عملية أعلى أولوية.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Sharpening Progress vs Bounded Waiting', 'الفرق الدقيق بين Progress و Bounded Waiting'),
      body: t(
        '**Progress** guarantees the critical section never stalls when it is free (no deadlock — processes sitting in their remainder section cannot block willing entrants). **Bounded Waiting** guarantees fairness under contention (no starvation — a waiting process cannot be bypassed infinitely many times).',
        'شرط **Progress** يضمن عدم الجمود عندما يكون الـ CS فارغًا (لا يمكن لعملية في الـ remainder تعطيل الراغبين في الدخول). أما **Bounded Waiting** فيضمن عدم الحرمان (starvation) حتى مع وجود تنافس مستمر.',
      ),
    },

    {
      kind: 'recap',
      items: [
        t('Concurrent access to shared data may cause **data inconsistency** — a **race condition** where the outcome depends on execution order; illustrated by the **producer–consumer** shared `counter`.', 'الوصول المتزامن للبيانات المشتركة قد يسبب **data inconsistency** (حالة **race condition** تتوقف على ترتيب التنفيذ)، ويوضّحها مثال `counter` في الـ **producer–consumer**.'),
        t('`counter++` and `counter--` each compile to 3 CPU instructions (`load → add/sub → store`); interleaving `S0–S5` turns `5` into `4` (or `6`).', 'كل من `counter++` و `counter--` تنقسم لثلاث تعليمات على المعالج؛ وتداخل `S0–S5` يحوّل `5` إلى `4` (أو `6`).'),
        t('Process structure: `entry section → critical section → exit section → remainder section`; each process must **request permission** in the **entry section**.', 'هيكل العملية: `entry` ثم `critical` ثم `exit` ثم `remainder`؛ وطلب الإذن دائمًا في الـ **entry section**.'),
        t('A valid solution must satisfy **ALL THREE** requirements simultaneously: **Mutual Exclusion** (essential), **Progress**, and **Bounded Waiting** — **Priority Inversion** is NOT a requirement.', 'الحل الصحيح يحقق **الشروط الثلاثة معًا**: **Mutual Exclusion** و **Progress** و **Bounded Waiting** — أما **Priority Inversion** فليس شرطًا.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Race condition', definition: t('Concurrent access and manipulation of shared data where the final outcome depends on the exact order of execution.', 'وصول وتعديل متزامن لبيانات مشتركة تعتمد فيه النتيجة النهائية على الترتيب الدقيق للتنفيذ.') },
    { term: 'Critical section', definition: t('Code segment where a process modifies shared variables, updates a table, or writes a file.', 'جزء الكود الذي تعدّل فيه العملية متغيرات مشتركة أو جداول أو ملفات.') },
    { term: 'Entry section', definition: t('Code segment where a process requests permission to enter its critical section.', 'جزء الكود الذي تطلب فيه العملية الإذن للدخول إلى الـ critical section.') },
    { term: 'Mutual exclusion', definition: t('Essential requirement: at most one process executes in its critical section at a time.', 'شرط أساسي: وجود عملية واحدة على الأكثر داخل الـ critical section في أي لحظة.') },
    { term: 'Progress', definition: t('When CS is free, only non-remainder processes participate in selection, which cannot be postponed indefinitely.', 'عند فراغ الـ CS، تشارك العمليات خارج الـ remainder فقط في القرار دون تأجيل إلى الأبد.') },
    { term: 'Bounded waiting', definition: t('A finite upper bound exists on how many times others enter CS after a request is made and before it is granted.', 'وجود حد أقصى محدود لعدد مرات دخول الآخرين بعد طلب عملية معينة وقبل تلبية طلبها.') },
  ],
}
