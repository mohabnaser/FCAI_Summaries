import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Race conditions, critical-section structure, kernel preemption, and the three requirements. */
export const criticalSection: Section = {
  id: 'c5-critical-section',
  chapterId: 'chapter-5',
  order: 1,
  kicker: 'Lesson 01',
  title: 'Race Conditions & the Critical-Section Problem',
  shortTitle: 'Critical Section',
  examWeight: 'high',
  tldr: t(
    'Concurrent access to shared data causes data inconsistency (a race condition) because operations like counter++ split into multiple CPU instructions. Every critical-section solution wraps shared-data updates in entry/exit sections and must satisfy ALL THREE requirements: Mutual Exclusion, Progress, and Bounded Waiting.',
    'الوصول المتزامن للبيانات المشتركة بيسبب data inconsistency (حالة race condition) لأن عملية زي `counter++` بتتقسم لعدة تعليمات على الـ CPU. وأي حل لمشكلة الـ critical section لازم يطلب الإذن في الـ entry section ويحقق الشروط التلاتة معًا: الـ Mutual Exclusion، والـ Progress، والـ Bounded Waiting.',
  ),
  summary: t(
    'Why concurrent access corrupts shared data, a step-by-step S0–S5 race-condition trace on counter++ vs counter--, the four-section process skeleton, preemptive vs nonpreemptive kernels, and precise definitions of mutual exclusion, progress, and bounded waiting.',
    'ليه الوصول المتزامن بيفسد البيانات المشتركة، وتتبع خطوة بخطوة `S0–S5` للـ race condition بين `counter++` و`counter--`، والهيكل الرباعي للـ process، والفرق بين الـ preemptive والـ nonpreemptive kernels، والتعريف الدقيق للشروط التلاتة.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-c5-critical-section',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Processes execute **concurrently** and may be interrupted at any point while partially executed. ==Concurrent access to shared data may result in data inconsistency==, so maintaining consistency requires mechanisms that guarantee the **orderly execution of cooperating processes**.',
        'الـ processes ممكن تشتغل **في نفس الوقت (concurrently)** وممكن تتقاطع في أي لحظة وهي لسه مخلصتش تنفيذها. وعشان ==الوصول المتزامن للبيانات المشتركة ممكن يسبب data inconsistency==، بنحتاج آليات تضمن **التنفيذ المرتب للـ cooperating processes**.',
      ),
    },

    part(t('Shared counter & race condition', 'الـ Counter المشترك والـ Race Condition'), t('One line of C compiles into three machine instructions on the CPU.', 'سطر C واحد بيتترجم إلى 3 تعليمات منفصلة على مستوى الـ CPU.')),
    {
      kind: 'code',
      title: 'Producer & consumer sharing counter (fills all BUFFER_SIZE slots)',
      language: 'c',
      code: `/* shared: int counter = 0; */

/* Producer */
while (true) {
    /* produce an item in next_produced */
    while (counter == BUFFER_SIZE)
        ;   /* do nothing -- buffer full */
    buffer[in] = next_produced;
    in = (in + 1) % BUFFER_SIZE;
    counter++;
}

/* Consumer */
while (true) {
    while (counter == 0)
        ;   /* do nothing -- buffer empty */
    next_consumed = buffer[out];
    out = (out + 1) % BUFFER_SIZE;
    counter--;
    /* consume the item in next_consumed */
}`,
      caption: t(
        'Adding `counter` lets us use **all** `BUFFER_SIZE` slots: the producer produces a new item and runs `counter++`, while the consumer consumes an item and runs `counter--`. Both work cleanly in isolation — but fail when interleaved.',
        'إضافة `counter` بتخلّينا نستغل **كل** خانات `BUFFER_SIZE`: الـ producer ينتج عنصر جديد ويزوّد `counter++`، والـ consumer يستهلك عنصر وينقّص `counter--`. كل واحد شغّال صح لوحده، لكن لما يتداخلوا الداتا بتبوظ.',
      ),
    },
    {
      kind: 'versus',
      title: t('Machine-level breakdown of counter++ and counter--', 'تفكيك `counter++` و`counter--` على مستوى تعليمات الـ CPU'),
      left: { title: 'counter++ (Producer)', icon: 'plus', tone: 'cyan', tagline: t('Uses CPU register1', 'يستخدم register1 على الـ CPU') },
      right: { title: 'counter-- (Consumer)', icon: 'x', tone: 'rose', tagline: t('Uses CPU register2', 'يستخدم register2 على الـ CPU') },
      rows: [
        {
          aspect: t('1. Load', '1. القراءة (Load)'),
          left: t('`register1 = counter` (read shared value)', 'قراءة القيمة المشتركة في `register1 = counter`'),
          right: t('`register2 = counter` (read shared value)', 'قراءة القيمة المشتركة في `register2 = counter`'),
        },
        {
          aspect: t('2. Update', '2. التعديل (Update)'),
          left: t('`register1 = register1 + 1` (increment locally)', 'زيادة القيمة محليًا `register1 = register1 + 1`'),
          right: t('`register2 = register2 - 1` (decrement locally)', 'إنقاص القيمة محليًا `register2 = register2 - 1`'),
        },
        {
          aspect: t('3. Store', '3. الكتابة (Store)'),
          left: t('`counter = register1` (write back to memory)', 'كتابة الناتج في الذاكرة `counter = register1`'),
          right: t('`counter = register2` (write back to memory)', 'كتابة الناتج في الذاكرة `counter = register2`'),
        },
      ],
      verdict: t(
        'A ==race condition== occurs when several processes access and manipulate the same shared data concurrently and **the outcome depends on the particular order** in which the accesses take place.',
        'الـ ==race condition== بتحصل لما أكتر من process يوصلوا ويعدلوا نفس البيانات المشتركة في نفس الوقت، بحيث **النتيجة النهائية تعتمد على ترتيب التنفيذ بالظبط**.',
      ),
    },
    {
      kind: 'trace',
      title: t('Step-by-step interleaving trace: counter = 5 becomes 4', 'تتبّع التداخل خطوة بخطوة: إزاي `counter = 5` بتنتهي `4`'),
      headers: [
        t('Step', 'الخطوة'),
        t('Process', 'الـ Process'),
        t('Machine instruction', 'تعليمة الـ CPU'),
        t('register1', 'قيمة register1'),
        t('register2', 'قيمة register2'),
        t('counter', 'قيمة counter'),
      ],
      rows: [
        {
          cells: [
            t('`S0`', 'الخطوة `S0`'),
            t('Producer', 'الـ Producer'),
            t('`register1 = counter`', 'يقرأ `register1 = counter`'),
            t('`5`', 'أصبحت `5`'),
            t('—', 'غير محددة'),
            t('`5`', 'لا تزال `5`'),
          ],
        },
        {
          cells: [
            t('`S1`', 'الخطوة `S1`'),
            t('Producer', 'الـ Producer'),
            t('`register1 = register1 + 1`', 'يزوّد `register1 = register1 + 1`'),
            t('`6`', 'أصبحت `6`'),
            t('—', 'غير محددة'),
            t('`5`', 'لا تزال `5`'),
          ],
        },
        {
          cells: [
            t('`S2`', 'الخطوة `S2`'),
            t('Consumer (context switch)', 'الـ Consumer (بعد context switch)'),
            t('`register2 = counter`', 'يقرأ القيمة القديمة `register2 = counter`'),
            t('`6`', 'محفوظة `6`'),
            t('`5`', 'أصبحت `5`'),
            t('`5`', 'لا تزال `5`'),
          ],
        },
        {
          cells: [
            t('`S3`', 'الخطوة `S3`'),
            t('Consumer', 'الـ Consumer'),
            t('`register2 = register2 - 1`', 'ينقّص `register2 = register2 - 1`'),
            t('`6`', 'محفوظة `6`'),
            t('`4`', 'أصبحت `4`'),
            t('`5`', 'لا تزال `5`'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('`S4`', 'الخطوة `S4`'),
            t('Producer', 'الـ Producer'),
            t('`counter = register1`', 'يكتب `counter = register1`'),
            t('`6`', 'قيمتها `6`'),
            t('`4`', 'قيمتها `4`'),
            t('`6`', 'تتغير إلى `6`'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('`S5`', 'الخطوة `S5`'),
            t('Consumer', 'الـ Consumer'),
            t('`counter = register2`', 'يكتب `counter = register2` (يمسح تعديل الـ Producer!)'),
            t('`6`', 'قيمتها `6`'),
            t('`4`', 'قيمتها `4`'),
            t('`4` (wrong! should be `5`)', '`4` (نتيجة غلط! المفروض `5`)'),
          ],
        },
      ],
      caption: t(
        'One increment + one decrement on `counter = 5` should leave `5`, yet interleaving produces `4` (or `6` if `S4` and `S5` are reversed) because the last writer silently overwrites the first.',
        'زيادة واحدة ونقصان واحد على `counter = 5` المفروض يرجّعوا `5`، لكن التداخل طلّع `4` (ولو بدّلنا `S4` مع `S5` هيطلع `6`) لأن آخر واحد كتب مسح تعديل الأول.',
      ),
    },
    {
      kind: 'visual',
      id: 'race-condition',
      title: t('Interactive simulator: watch counter = 5 become 4', 'محاكي تفاعلي: شوف `counter = 5` وهي بتتحوّل إلى `4`'),
      caption: t(
        'Compare the interleaved `S0–S5` schedule against clean sequential execution.',
        'قارن التداخل `S0–S5` بالتنفيذ المتسلسل السليم عشان تشوف ليه الترتيب غيّر النتيجة.',
      ),
    },

    part(t('The critical-section problem & kernel preemption', 'مشكلة الـ Critical Section والـ Kernel Preemption'), t('n processes {P0, P1, ..., Pn-1}, each with a critical section touching shared data.', 'عندنا `n` processes كل واحدة فيها جزء كود بيتعامل مع بيانات مشتركة.')),
    {
      kind: 'code',
      title: 'General structure of process Pi',
      language: 'c',
      code: `do {
    /* 1. entry section     -- ask permission to enter the critical section */

        /* 2. critical section -- change shared variables, tables, files    */

    /* 3. exit section      -- release access / signal leaving              */

        /* 4. remainder section -- all other non-shared code                */
} while (true);`,
      caption: t(
        'When one process executes in its **critical section**, no other process may execute in its critical section. The critical-section problem is to design a cooperation protocol for the `entry` and `exit` sections.',
        'لما process تكون شغّالة في الـ **critical section** بتاعها، ممنوع أي process تانية تدخل الـ critical section بتاعها. ومشكلة الـ critical section هي تصميم بروتوكول للتعاون في الـ `entry` والـ `exit` sections.',
      ),
      trap: t(
        'Exact exam wording: each process ==must ask permission to enter the critical section in the entry section== — NEVER in the exit section (the exit section releases permission so waiting processes can enter).',
        'صياغة الامتحان بالنص: كل process لازم ==تطلب الإذن للدخول في الـ entry section== — أبدًا مش في الـ exit section (لأن الـ exit section وظيفته تحرير الدخول بعد الخروج).',
      ),
    },
    {
      kind: 'versus',
      title: t('Critical sections inside the OS: Preemptive vs Nonpreemptive kernels', 'الـ Critical Sections داخل الـ OS: مقارنة الـ Preemptive والـ Nonpreemptive Kernels'),
      left: { title: 'Nonpreemptive kernel', icon: 'shield', tone: 'teal', tagline: t('Runs until exit, block, or yield', 'بيكمّل لحد ما يخرج أو يقف أو يتنازل') },
      right: { title: 'Preemptive kernel', icon: 'zap', tone: 'amber', tagline: t('Can be preempted in kernel mode', 'ممكن يتقاطع وهو في kernel mode') },
      rows: [
        {
          aspect: t('Kernel race conditions', 'الـ Race conditions في الـ Kernel'),
          left: t('Essentially **free of race conditions** on kernel data structures (only one process is active in kernel mode at a time).', '**خالي تقريبًا من الـ race conditions** على بيانات الـ kernel (لأن process واحدة بس بتكون نشطة في kernel mode في نفس اللحظة).'),
          right: t('Must be **carefully synchronized** (especially on SMP multiprocessors) because two kernel-mode processes can race.', 'لازم يتصمّم بـ **synchronization دقيق جدًا** (خصوصًا على الـ multiprocessors) لمنع تداخل البيانات.'),
        },
        {
          aspect: t('Responsiveness', 'الاستجابة'),
          left: t('Less responsive for real-time tasks.', 'استجابته أبطأ للتطبيقات الحساسة للوقت (real-time).'),
          right: t('**More responsive** and better suited for **real-time programming**.', '**أسرع في الاستجابة** وأنسب بكتير لبرامج الـ **real-time**.'),
        },
      ],
    },

    part(t('Three requirements for a valid solution', 'الشروط التلاتة لأي حل صحيح')),
    {
      kind: 'cards',
      columns: 3,
      intro: t('Every valid solution to the critical-section problem must satisfy **all three** requirements simultaneously (assuming every process executes at **nonzero speed**, with **no assumption about relative speeds**):', 'أي حل صحيح لمشكلة الـ critical section لازم يحقق **الشروط التلاتة معًا** (بافتراض إن كل process بتشتغل بـ **سرعة غير صفرية** **وبدون أي افتراض عن السرعات النسبية**):'),
      items: [
        {
          icon: 'lock',
          tag: 'Requirement 1',
          title: 'Mutual exclusion',
          body: t(
            'If process `Pi` is executing in its critical section, then ==no other processes can be executing in their critical sections==.',
            'لو الـ process `Pi` بتنفّذ في الـ critical section بتاعها، ==ممنوع أي process تانية تنفّذ في الـ critical section بتاعها== في نفس الوقت.',
          ),
          tone: 'rose',
        },
        {
          icon: 'play',
          tag: 'Requirement 2 · no deadlock',
          title: 'Progress',
          body: t(
            'If no process is in its critical section and some wish to enter, ==only processes NOT executing in their remainder sections can participate== in deciding who enters next, and **this selection cannot be postponed indefinitely**.',
            'لو مفيش ولا process داخل الـ critical section وفيه processes عايزة تدخل، ==الـ processes اللي مش في الـ remainder section بس هي اللي تشارك في القرار==، **ومينفعش الاختيار يتأجّل للأبد**.',
          ),
          tone: 'teal',
        },
        {
          icon: 'hourglass',
          tag: 'Requirement 3 · no starvation',
          title: 'Bounded waiting',
          body: t(
            'There exists a **bound (limit)** on the number of times other processes are allowed to enter their critical sections after a process has made a request to enter and before that request is granted.',
            'لازم يكون فيه **حد أقصى (bound)** لعدد المرات اللي غيرك يدخلوا فيها الـ critical section بعد ما تطلب الدخول وقبل ما طلبك يتقبل.',
          ),
          tone: 'amber',
        },
      ],
      trap: t(
        'Two high-yield exam traps: (1) A solution must satisfy ==ALL THREE== requirements — claiming it needs "only bounded waiting" is FALSE. (2) ==Priority inversion== is **NOT** a critical-section requirement — it is a scheduling **problem** where a low-priority process holds a lock needed by a high-priority process.',
        'فخّين تقال في الفاينل: (1) الحل لازم يحقق ==التلات شروط معًا== — فجملة "يكفي bounded waiting فقط" غلط. (2) ==Priority inversion== **ليس** شرطًا من شروط الـ critical section؛ دي **مشكلة scheduling** بتحصل لما process أولويتها قليلة تمسك lock محتاجاه process أولويتها أعلى.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Sharpening Progress vs Bounded Waiting', 'الفرق الحاد بين الـ Progress والـ Bounded Waiting'),
      body: t(
        '**Progress = no deadlock / no stalling when the CS is free** (nobody in remainder section can block willing processes from entering). **Bounded Waiting = no starvation** (even when the CS is busy and competitive, one unlucky waiting process cannot be overtaken forever).',
        '**الـ Progress يعني منع الـ deadlock والجمود لما الـ CS يكون فاضي** (محدش في الـ remainder section يعطّل اللي عايز يدخل). أما **الـ Bounded Waiting فيعني منع الـ starvation** (حتى لو الـ CS زحمة، محدش يفضل مستني للأبد وغيره بيدخلوا قبله).',
      ),
    },

    {
      kind: 'exam',
      title: t('Final exam radar: definitions & requirement traps', 'رادار الفاينل: التعريفات وفخاخ الشروط'),
      body: t(
        'Six final-exam items test the exact textbook wording of this lesson: what concurrent access to shared data causes, naming the race-condition scenario, where permission is requested in the four-section structure, defining mutual exclusion, checking whether a single requirement is sufficient, and spotting an imposter among the three critical-section requirements.',
        'ست أسئلة فاينل بتختبر الصياغات الدقيقة في الدرس ده: نتيجة الوصول المتزامن للبيانات المشتركة، وتسمية حالة الـ race condition، ومكان طلب الإذن في هيكل الـ process، وتعريف الـ mutual exclusion، وهل شرط واحد يكفي للحل، واكتشاف الاختيار الدخيل اللي مش من شروط الـ critical section.',
      ),
      refs: [
        'c5-race-condition',
        'c5-concurrent-access-tf',
        'c5-entry-section-tf',
        'c5-only-bounded-waiting-tf',
        'c5-mutual-exclusion',
        'c5-not-a-requirement',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Concurrent access to shared data may cause **data inconsistency** — a **race condition** where the result depends on execution order.', 'الوصول المتزامن للبيانات المشتركة قد يسبب **data inconsistency** — وهي حالة **race condition** النتيجة فيها بتعتمد على ترتيب التنفيذ.'),
        t('`counter++` and `counter--` each take 3 CPU steps (`load → update → store`); interleaving `S0–S5` turns `5` into `4` (or `6`).', 'كل من `counter++` و`counter--` بتتنفّذ في 3 خطوات على الـ CPU؛ وتداخل `S0–S5` بيطلع `4` (أو `6`) بدل `5`.'),
        t('Process skeleton: `entry section → critical section → exit section → remainder section`; permission is requested in `entry`.', 'هيكل الـ process بالترتيب: `entry → critical → exit → remainder`؛ وطلب الإذن دايمًا في الـ `entry section`.'),
        t('All 3 requirements required: **Mutual Exclusion** (≤1 inside), **Progress** (only non-remainder participate, no deadlock), **Bounded Waiting** (finite wait, no starvation).', 'لازم التلات شروط معًا: **Mutual Exclusion** (واحدة بالكتير جوه)، و**Progress** (مفيش تأجيل للأبد)، و**Bounded Waiting** (مفيش starvation).'),
        t('Priority inversion is a scheduling problem, NOT a critical-section requirement.', 'الـ priority inversion مشكلة scheduling وليست شرطًا من شروط الـ critical section.'),
      ],
    },
  ],
  examFocus: [
    t('Concurrent access to shared data may cause data inconsistency (race condition); processes ask permission in the entry section.', 'الوصول المتزامن للداتا المشتركة يسبب data inconsistency (race condition)؛ وكل process تطلب الإذن في الـ entry section.'),
    t('A valid solution must meet ALL THREE requirements: mutual exclusion, progress, and bounded waiting — priority inversion is NOT a requirement.', 'الحل الصحيح لازم يحقق التلات شروط معًا: الـ mutual exclusion والـ progress والـ bounded waiting — والـ priority inversion ليس شرطًا.'),
  ],
  keyTerms: [
    { term: 'Race condition', definition: t('Concurrent access to shared data where the final outcome depends on the exact order of execution.', 'وصول متزامن لبيانات مشتركة بتعتمد فيه النتيجة النهائية على ترتيب التنفيذ بالظبط.') },
    { term: 'Critical section', definition: t('Code segment where a process modifies shared variables, tables, or files.', 'جزء الكود اللي الـ process بتعدّل فيه بيانات أو جداول أو ملفات مشتركة.') },
    { term: 'Entry section', definition: t('Code segment where a process requests permission to enter its critical section.', 'جزء الكود اللي الـ process بتطلب فيه الإذن للدخول إلى الـ critical section.') },
    { term: 'Mutual exclusion', definition: t('At most one process executes in its critical section at any given time.', 'وجود process واحدة بالكتير داخل الـ critical section في أي لحظة.') },
    { term: 'Progress', definition: t('When CS is free, only non-remainder processes decide who enters next, without indefinite postponement.', 'لما الـ CS يكون فاضي، الـ processes اللي مش في الـ remainder بس هي اللي تقرر مين يدخل بدون تأجيل للأبد.') },
    { term: 'Bounded waiting', definition: t('A finite upper bound on how many times others enter before a waiting process’s request is granted.', 'حد أقصى محدود لعدد مرات دخول الآخرين قبل تلبية طلب الـ process المنتظرة.') },
  ],
}
