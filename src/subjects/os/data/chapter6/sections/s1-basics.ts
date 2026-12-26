import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Basic concepts, the CPU scheduler and its decision points, the dispatcher, and the five criteria. */
export const basics: Section = {
  id: 'c6-basics',
  chapterId: 'chapter-6',
  order: 1,
  kicker: 'Lesson 01',
  title: 'CPU Scheduling Basics & Criteria',
  shortTitle: 'Basics & Criteria',
  tldr: t(
    'CPU scheduling keeps the processor busy whenever a process waits for I/O (==maximum CPU utilization==). Master the 4 decision points (`1 & 4` nonpreemptive; `2 & 3` preemptive), ==dispatch latency==, and all 5 scheduling formulas — especially `Waiting = Finish − (Arrival + Burst)`.',
    'تحافظ جدولة المعالج (`CPU scheduling`) على إبقاء الـ CPU مشغولًا كلما توقفت عملية لانتظار I/O لتحقيق ==أقصى CPU utilization==. أتقن نقاط القرار الأربع (`1 و 4` nonpreemptive؛ و `2 و 3` preemptive)، وتعريف ==dispatch latency==، ومعادلات المعايير الخمسة — وأهمها `Waiting = Finish − (Arrival + Burst)`.',
  ),
  summary: t(
    'Why multiprogrammed systems need a CPU scheduler: the CPU–I/O burst cycle, the short-term scheduler and its four decision points (preemptive vs nonpreemptive), the dispatcher and dispatch latency, and the five scheduling criteria with their exact formulas.',
    'أساسيات جدولة المعالج: دورة الـ CPU–I/O burst، والـ short-term scheduler ونقاط اتخاذ القرار الأربع (`preemptive` مقابل `nonpreemptive`)، والـ dispatcher وزمن الـ `dispatch latency`، ومعايير التقييم الخمسة ومعادلاتها الدقيقة.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-c6-basics',
  crossRefQuestionIds: ['c3-io-bound-bursts', 'c3-ready-queue-selection', 's4-response-fill', 'c1-response-long-tf'],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'With multiprogramming, several processes reside in memory while a single CPU executes only **one** at a time. Whenever the running process waits (typically for I/O), the OS switches the CPU to another ready process so the processor stays productive — obtaining ==maximum CPU utilization==. Selecting **which** ready process gets the CPU next is **CPU scheduling**, the basis of multiprogrammed operating systems.',
        'في أنظمة الـ `multiprogramming` تقيم عدة عمليات في الذاكرة معًا، لكن المعالج الواحد ينفّذ **عملية واحدة فقط** في اللحظة. وعندما تنتظر العملية الجارية (غالبًا لعملية I/O)، ينقل نظام التشغيل المعالج إلى عملية جاهزة أخرى لتحقيق ==أقصى CPU utilization==. واختيار العملية التالية هو جوهر **جدولة المعالج (`CPU scheduling`)**.',
      ),
    },

    part(
      t('The CPU–I/O burst cycle', 'دورة الـ CPU–I/O burst'),
      t('Every process alternates between CPU execution and I/O wait.', 'يتناوب تنفيذ كل عملية بين العمل على المعالج وانتظار الإدخال والإخراج.'),
    ),
    {
      kind: 'flow',
      title: t('Alternating sequence of CPU and I/O bursts', 'تسلسل متناوب من الـ CPU bursts والـ I/O bursts'),
      steps: [
        { icon: 'cpu', label: 'CPU burst', detail: t('`load store`, `add store`, `read from file`', 'عمليات مثل `load store` و `add store` وقراءة ملف'), tone: 'cyan' },
        { icon: 'hourglass', label: 'I/O burst', detail: t('wait for I/O completion', 'انتظار اكتمال عملية الـ I/O'), tone: 'violet' },
        { icon: 'cpu', label: 'CPU burst', detail: t('`store increment`, `index`, `write to file`', 'تخزين، زيادة فهرس، وكتابة في ملف'), tone: 'cyan' },
        { icon: 'hourglass', label: 'I/O burst', detail: t('wait for I/O completion', 'انتظار اكتمال عملية الـ I/O'), tone: 'violet' },
        { icon: 'repeat', label: 'Repeat → Exit', detail: t('cycle repeats until the final CPU burst terminates the process', 'تتكرر الدورة حتى ينهي آخر `CPU burst` العملية'), tone: 'teal' },
      ],
      caption: t(
        'Process execution consists of a **cycle of CPU execution and I/O wait**: a **CPU burst** followed by an **I/O burst**. The distribution of CPU-burst durations is of main concern in scheduler design.',
        'يتكون تنفيذ أي عملية من **دورة متبادلة من تنفيذ المعالج وانتظار I/O**: يتبع كل **CPU burst** فترة **I/O burst**. ويُعد توزيع أطوال الـ CPU bursts العامل الأساسي في تصميم الخوارزميات.',
      ),
    },
    {
      kind: 'visual',
      id: 'cpu-io-bursts',
      title: t('Histogram of CPU-burst durations & multiprogramming overlap', 'توزيع أطوال الـ CPU bursts وتداخل الـ Multiprogramming'),
      caption: t(
        'Most CPU bursts are ==very short==, with only a few long bursts in the tail. An **I/O-bound** program has many very short CPU bursts; a **CPU-bound** program has a few very long CPU bursts.',
        'معظم الـ CPU bursts تكون ==قصيرة جدًا==، مع عدد قليل من الـ bursts الطويلة في الذيل. للبرنامج الـ **I/O-bound** عدد كبير من الـ CPU bursts القصيرة جدًا، بينما للـ **CPU-bound** عدد قليل وطويل جدًا.',
      ),
    },

    part(
      t('The CPU scheduler & four decision points', 'الـ CPU Scheduler ونقاط اتخاذ القرار الأربع'),
      t('Who chooses the next process, and the four state transitions where scheduling may happen.', 'من يختار العملية التالية، والانتقالات الأربع التي قد يُتَّخذ عندها قرار الجدولة.'),
    ),
    {
      kind: 'definition',
      term: 'Short-term scheduler (CPU scheduler)',
      definition: t(
        'Selects from among the processes in the ==ready queue== and allocates the CPU to one of them.',
        'يختار عملية من بين العمليات الموجودة في الـ ==ready queue== ويخصص لها المعالج.',
      ),
      detail: t(
        'The ready queue may be ordered in various ways — FIFO queue, priority queue, tree, or unordered linked list. That ordering defines the scheduling policy.',
        'يمكن تنظيم الـ `ready queue` بطرق متعددة (طابور FIFO، أو طابور أولويات، أو شجرة، أو قائمة مترابطة)، وهذا التنظيم هو ما يحدد سياسة الجدولة.',
      ),
    },
    {
      kind: 'visual',
      id: 'decision-points',
      title: t('The four CPU-scheduling decision points', 'نقاط اتخاذ قرار جدولة المعالج الأربع'),
      caption: t(
        'Toggle between nonpreemptive and preemptive modes, and click each numbered transition to inspect whether the scheduler runs.',
        'بدّل بين وضعي `nonpreemptive` و `preemptive`، واضغط على كل انتقال مرقّم لمعرفة هل يُستدعى الـ scheduler عنده.',
      ),
    },
    {
      kind: 'table',
      caption: t('Decision points matrix: Nonpreemptive (`1 & 4`) vs Preemptive (`1, 2, 3 & 4`)', 'مصفوفة نقاط القرار: Nonpreemptive (`1 و 4`) مقابل Preemptive (`1 و 2 و 3 و 4`)'),
      headers: [
        t('#', 'رقم'),
        t('State transition', 'انتقال الحالة'),
        t('Typical trigger', 'السبب المعتاد'),
        t('Mode & explanation', 'النوع والتوضيح'),
      ],
      rows: [
        [
          t('1'),
          t('`running → waiting`', 'من `running` إلى `waiting`'),
          t('I/O request or `wait()` for a child', 'طلب I/O أو استدعاء `wait()`'),
          t('==Nonpreemptive== — the process leaves the CPU voluntarily; the OS must pick a new process.', '==Nonpreemptive== — تترك العملية المعالج طوعيًا، فلا بد من اختيار أخرى.'),
        ],
        [
          t('2'),
          t('`running → ready`', 'من `running` إلى `ready`'),
          t('Interrupt (e.g., time quantum expired)', 'مقاطعة (`interrupt`) مثل انتهاء الشريحة الزمنية'),
          t('==Preemptive== — a logically runnable process is temporarily suspended and returned to ready.', '==Preemptive== — تُوقف عملية قابلة للتشغيل مؤقتًا وتُعاد إلى حالة `ready`.'),
        ],
        [
          t('3'),
          t('`waiting → ready`', 'من `waiting` إلى `ready`'),
          t('I/O or event completion', 'اكتمال الـ I/O أو الحدث المنتظر'),
          t('==Preemptive== — the newly ready process may preempt the currently running process if it has higher priority or a shorter burst.', '==Preemptive== — قد تقاطع العملية التي أصبحت جاهزة العملية الجارية إذا كانت أعلى أولوية أو أقصر زمنًا.'),
        ],
        [
          t('4'),
          t('`running → terminated`', 'من `running` إلى `terminated`'),
          t('Process terminates (`exit()`)', 'انتهاء العملية (`exit()`)'),
          t('==Nonpreemptive== — execution has finished, so the CPU is free and another process must be chosen.', '==Nonpreemptive== — انتهى التنفيذ وأصبح المعالج فارغًا، فيجب اختيار عملية جديدة.'),
        ],
      ],
      trap: t(
        'Transition `1 (running → waiting)` is **nonpreemptive** because the running process yields the CPU voluntarily. Only transitions **2** (`running → ready`) and **3** (`waiting → ready`) are preemptive.',
        'الانتقال `1 (running → waiting)` يُعد **nonpreemptive** لأن العملية تترك المعالج بنفسها. حالتا الـ `preemptive` فقط هما **2** (`running → ready`) و **3** (`waiting → ready`).',
      ),
    },
    {
      kind: 'cards',
      columns: 2,
      title: t('Nonpreemptive vs Preemptive scheduling', 'المقارنة بين Nonpreemptive و Preemptive'),
      items: [
        {
          icon: 'lock',
          tag: 'cases 1 & 4 only',
          title: 'Nonpreemptive scheduling',
          body: t(
            'Once the CPU is allocated to a process, it keeps the CPU until it blocks for I/O or terminates. Simple and predictable. Examples: FCFS, nonpreemptive SJF, nonpreemptive Priority.',
            'بمجرد تخصيص المعالج لعملية تحتفظ به حتى تطلب I/O أو تنتهي. بسيطة ومستقرة. أمثلة: `FCFS`، و `SJF` غير الاستباقي، و `Priority` غير الاستباقي.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'zap',
          tag: 'all 4 cases',
          title: 'Preemptive scheduling',
          body: t(
            'Allows a ==logically runnable process== to be interrupted mid-execution, taking the CPU away and allocating it to another process. More responsive, used in SRTF, preemptive Priority, and Round Robin.',
            'تسمح بمقاطعة ==عملية قابلة للتشغيل== في منتصف تنفيذها وسحب المعالج منها لتخصيصه لعملية أخرى. أسرع استجابةً، وتُستخدم في `SRTF` و `Priority` الاستباقي و `Round Robin`.',
          ),
          tone: 'amber',
        },
      ],
      trap: t(
        '**Preemption design considerations:** the kernel must coordinate **access to shared data**, handle preemption **while in kernel mode**, and protect **interrupts occurring during crucial OS activities**.',
        '**اعتبارات تصميم الـ preemption:** يجب تنسيق **الوصول للبيانات المشتركة**، والتعامل مع المقاطعة **أثناء kernel mode**، وحماية **الـ interrupts خلال العمليات الحرجة للنظام**.',
      ),
    },

    part(
      t('The dispatcher & dispatch latency', 'الـ Dispatcher وزمن Dispatch Latency'),
      t('The short-term scheduler selects the next process; the dispatcher transfers CPU control to it.', 'يختار الـ short-term scheduler العملية التالية؛ ويتولى الـ dispatcher تسليمها المعالج فعليًا.'),
    ),
    {
      kind: 'definition',
      term: 'Dispatcher & dispatch latency',
      definition: t(
        'The **dispatcher** module gives control of the CPU to the process selected by the short-term scheduler — involving **switching context**, **switching to user mode**, and **jumping to the proper location** in the user program to restart it. **Dispatch latency** is the time it takes for the dispatcher to ==stop one process and start another running==.',
        'وحدة الـ **dispatcher** هي المسؤولة عن تسليم التحكم في المعالج للعملية المختارة، وتشمل: **تبديل السياق (`switching context`)**، و **الانتقال إلى `user mode`**، و **القفز للموقع الصحيح** في برنامج المستخدم لاستئنافه. أما ==dispatch latency== فهو الزمن الذي يستغرقه الـ dispatcher لإيقاف عملية وتشغيل أخرى.',
      ),
    },
    {
      kind: 'visual',
      id: 'dispatch-criteria',
      title: t('Dispatcher handover & preemptive metric anatomy', 'تسليم الـ Dispatcher وتشريح معايير القياس'),
      caption: t(
        'Use the first tab to trace the three dispatcher operations inside dispatch latency; use the second tab to see why `FirstStart − Arrival` is Response Time (`RT`), not Waiting Time (`WT`), whenever preemption occurs.',
        'استعرض في التبويب الأول خطوات الـ dispatcher الثلاث داخل `dispatch latency`، وفي التبويب الثاني شاهد لماذا يمثل `FirstStart − Arrival` زمن الاستجابة (`RT`) لا زمن الانتظار (`WT`) عند حدوث مقاطعة.',
      ),
    },

    part(
      t('Scheduling criteria & core formulas', 'معايير الجدولة والمعادلات الأساسية'),
      t('Five metrics that evaluate every scheduling algorithm and their exact formulas.', 'خمسة معايير لتقييم أي خوارزمية جدولة مع معادلاتها الدقيقة.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        { icon: 'gauge', tag: 'maximize ↑', title: 'CPU utilization', body: t('Keep the CPU as **busy** as possible.', 'إبقاء المعالج **مشغولًا** لأكبر نسبة ممكنة من الوقت.'), tone: 'cyan' },
        { icon: 'trending', tag: 'maximize ↑', title: 'Throughput', body: t('Number of processes that **complete execution per time unit**.', 'عدد العمليات التي **تكمل تنفيذها في وحدة الزمن**.'), tone: 'cyan' },
        { icon: 'clock', tag: 'minimize ↓', title: 'Turnaround time', body: t('Amount of time to execute a particular process: **arrival to completion**.', 'إجمالي الزمن لتنفيذ عملية معينة: من **الوصول حتى الاكتمال**.'), tone: 'amber' },
        { icon: 'hourglass', tag: 'minimize ↓', title: 'Waiting time', body: t('Total time a process has been waiting **in the ready queue** (excludes I/O wait).', 'إجمالي الزمن الذي قضته العملية منتظرة **في الـ ready queue** فقط (لا يشمل انتظار I/O).'), tone: 'amber' },
        { icon: 'zap', tag: 'minimize ↓', title: 'Response time', body: t('Time from request submission until the ==first response== is produced, **not output** (key in time-sharing).', 'الزمن من تقديم الطلب حتى إنتاج ==أول استجابة==، **وليس اكتمال المخرجات** (جوهري في الـ time-sharing).'), tone: 'amber' },
      ],
      trap: t(
        'Do not confuse **throughput** (processes completed per unit time) with **response time** (time until the first user interaction/response). And **turnaround time** runs to final completion, whereas **response time** ends at the first response.',
        'لا تخلط بين **الـ throughput** (عدد العمليات المنتهية في وحدة الزمن) وبين **الـ response time** (الزمن حتى أول استجابة للمستخدم). كما أن الـ **turnaround** يمتد حتى الانتهاء الكامل، بينما الـ **response** يتوقف عند أول استجابة.',
      ),
    },
    {
      kind: 'formula',
      title: t('All five scheduling formulas', 'معادلات الجدولة الخمس'),
      formulas: [
        {
          expr: 'CPU Utilization = (Busy Time / Total Time) × 100%',
          label: t('Maximize ↑ · percentage of time the CPU executes processes', 'تعظيم ↑ · نسبة الوقت الذي ينفّذ فيه المعالج عمليات فعلية'),
        },
        {
          expr: 'Throughput = Completed Processes / Total Time',
          label: t('Maximize ↑ · completed processes per time unit', 'تعظيم ↑ · عدد العمليات المكتملة في وحدة الزمن'),
        },
        {
          expr: 'Turnaround = Finish − Arrival',
          label: t('Minimize ↓ · total time in the system (`TAT`)', 'تقليل ↓ · إجمالي الوقت داخل النظام (`TAT`)'),
        },
        {
          expr: 'Waiting = Finish − (Arrival + Burst) = Turnaround − Burst',
          label: t('Minimize ↓ · total time spent waiting in the ready queue (`WT`)', 'تقليل ↓ · إجمالي زمن الانتظار في طابور الجاهزين (`WT`)'),
          note: t('Exact for ALL algorithms (both nonpreemptive and preemptive); never negative.', 'دقيقة لكل الخوارزميات (الاستباقية وغير الاستباقية) ولا تكون سالبة أبدًا.'),
        },
        {
          expr: 'Response = FirstStart − Arrival',
          label: t('Minimize ↓ · delay until first CPU execution / response (`RT`)', 'تقليل ↓ · التأخير حتى أول بدء تنفيذ على المعالج (`RT`)'),
        },
      ],
      trap: t(
        '`FirstStart − Arrival` equals Waiting Time **ONLY in nonpreemptive scheduling**! In preemptive algorithms (SRTF, RR), a process waits again after preemption, so always compute ==`Waiting = Finish − (Arrival + Burst)`==.',
        'تساوي معادلة `FirstStart − Arrival` زمن الانتظار **في الجدولة غير الاستباقية فقط**! أما في الخوارزميات الاستباقية (`SRTF` و `RR`) فتنتظر العملية مجددًا بعد المقاطعة، لذا احسب دائمًا ==`Waiting = Finish − (Arrival + Burst)`==.',
      ),
    },
    {
      kind: 'steps',
      title: t('Five-step method for solving any scheduling table', 'منهجية من 5 خطوات لحل أي جدول جدولة بدقة'),
      steps: [
        {
          title: t('Lock the rules', 'ثبّت قواعد المسألة'),
          body: t(
            'Note whether the algorithm is preemptive, check the priority convention (`smallest # = highest` unless stated otherwise), the quantum `q`, and any context-switch overhead.',
            'حدد هل الخوارزمية استباقية أم لا، وتأكد من قاعدة الأولوية (**أصغر رقم = أعلى أولوية** ما لم يُذكر خلاف ذلك)، وقيمة `q`، وأي زمن `context switch`.',
          ),
        },
        {
          title: t('Filter by arrival at time `t`', 'رشّح العمليات الواصلة عند `t`'),
          body: t(
            'At every decision point, consider **only unfinished processes** with `arrival ≤ t`.',
            'عند كل نقطة قرار، اختر فقط من بين العمليات غير المنتهية التي وصلت بالفعل (`arrival ≤ t`).',
          ),
        },
        {
          title: t('Draw the Gantt chart with every boundary time', 'ارسم الـ Gantt Chart بجميع أوقات الحدود'),
          body: t(
            'Label the exact start and end time of every slice. Preemptive algorithms re-check at every arrival; RR re-checks at every quantum expiry.',
            'سجّل وقت البداية والنهاية تحت كل شريحة. تراجع الخوارزميات الاستباقية قرارها عند كل وصول جديد، بينما تراجع RR عند نهاية كل quantum.',
          ),
        },
        {
          title: t('Compute `Turnaround` and `Waiting` per process', 'احسب `Turnaround` و `Waiting` لكل عملية'),
          body: t(
            'Read each process’s final Finish time `F`, then compute `Turnaround = F − A` and `Waiting = F − (A + B)`. Verify no waiting time is negative.',
            'اقرأ زمن الانتهاء النهائي `F` لكل عملية، ثم احسب `Turnaround = F − A` و `Waiting = F − (A + B)`، وتأكد من عدم وجود أي قيمة سالبة.',
          ),
        },
        {
          title: t('Verify the finish boundary & compute averages', 'تحقق من وقت النهاية واحسب المتوسطات'),
          body: t(
            'With no idle gaps or context-switch overhead, the chart ends at `first arrival + Σ bursts`. Divide each column sum by `n` for averages.',
            'دون فترات خمول أو زمن تبديل سياق، ينتهي المخطط عند **أول وصول + مجموع الـ bursts**. ثم اقسم مجموع كل عمود على `n` لحساب المتوسط.',
          ),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Objective of CPU scheduling: ==maximize CPU utilization== via multiprogramming.', 'هدف جدولة المعالج: ==تعظيم استغلال الـ CPU== عبر تعدد البرامج.'),
        t('Process execution alternates **CPU bursts** and **I/O bursts**; I/O-bound programs have many short CPU bursts.', 'يتناوب تنفيذ العملية بين **CPU bursts** و **I/O bursts**؛ وبرامج الـ I/O-bound لها عدد كبير من الـ bursts القصيرة.'),
        t('Decision points `1 (running → waiting)` and `4 (terminated)` are **nonpreemptive**; `2 (running → ready)` and `3 (waiting → ready)` are **preemptive**.', 'نقطتا القرار `1 (running → waiting)` و `4 (terminated)` غير استباقيتين؛ بينما `2 (running → ready)` و `3 (waiting → ready)` استباقيتان.'),
        t('Dispatcher handles context switch, user mode, and jump to PC; its overhead is ==dispatch latency==.', 'يتولى الـ dispatcher تبديل السياق والانتقال لـ user mode والقفز للـ PC؛ وزمنه هو ==dispatch latency==.'),
        t('Maximize CPU utilization & throughput; minimize turnaround (`F − A`), waiting (`F − (A + B)`), and response (`FirstStart − A`).', 'نعظّم الاستغلال والإنتاجية، ونقلّل `Turnaround = F − A` و `Waiting = F − (A + B)` و `Response = FirstStart − A`.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'CPU burst', definition: t('A period during which a process executes instructions on the CPU.', 'فترة تنفّذ فيها العملية تعليمات على المعالج.') },
    { term: 'I/O burst', definition: t('A period during which a process waits for an I/O operation.', 'فترة تنتظر فيها العملية اكتمال عملية إدخال أو إخراج.') },
    { term: 'Short-term scheduler', definition: t('Selects a process from the ready queue and allocates the CPU to it.', 'يختار عملية من طابور الجاهزين ويخصص لها المعالج.') },
    { term: 'Preemptive scheduling', definition: t('Allows interrupting a logically runnable process to give the CPU to another.', 'إيقاف مؤقت لعملية قابلة للتشغيل لإعطاء المعالج لعملية أخرى.') },
    { term: 'Dispatcher', definition: t('Transfers CPU control to the selected process: context switch, user mode, jump.', 'يسلّم التحكم بالمعالج للعملية المختارة: تبديل السياق، وضع المستخدم، والقفز للـ PC.') },
    { term: 'Dispatch latency', definition: t('Time taken by the dispatcher to stop one process and start another running.', 'الزمن الذي يستغرقه الـ dispatcher لإيقاف عملية وتشغيل أخرى.') },
    { term: 'Turnaround time', definition: t('Total time from submission (arrival) to completion: `Finish − Arrival`.', 'إجمالي الوقت من الوصول حتى الانتهاء الكامل: `Finish − Arrival`.') },
    { term: 'Waiting time', definition: t('Total time spent waiting in the ready queue: `Finish − (Arrival + Burst)`.', 'إجمالي الوقت الذي قضته العملية في طابور الجاهزين: `Finish − (Arrival + Burst)`.') },
    { term: 'Response time', definition: t('Time from submission until the first response is produced: `FirstStart − Arrival`.', 'الزمن من تقديم الطلب حتى أول استجابة: `FirstStart − Arrival`.') },
  ],
}
