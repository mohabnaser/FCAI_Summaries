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
  examWeight: 'high',
  tldr: t(
    'CPU scheduling keeps the processor busy whenever a process blocks for I/O (==maximum CPU utilization==). Know the 4 decision points (1 & 4 nonpreemptive; 2 & 3 preemptive), ==dispatch latency==, and all 5 scheduling formulas — especially `WT = F − A − B`.',
    'جدولة المعالج (CPU scheduling) بتحافظ على الـ CPU مشغول كل ما عملية تقف تستنى I/O (==أقصى CPU utilization==). لازم تتقن الأربع نقط للقرار (1 و 4 nonpreemptive؛ و 2 و 3 preemptive)، وتعريف ==dispatch latency==، ومعادلات المعايير الخمسة — وأهمهم `WT = F − A − B`.',
  ),
  summary: t(
    'Why the CPU needs a scheduler: the CPU–I/O burst cycle, the short-term scheduler and the four decision points (preemptive vs nonpreemptive), the dispatcher and dispatch latency, and the five scheduling criteria with every exam formula.',
    'ليه الـ CPU محتاج scheduler: دورة الـ CPU–I/O burst، والـ short-term scheduler والأربع نقط اللي بياخد فيها قرار (preemptive ولا nonpreemptive)، والـ dispatcher والـ dispatch latency، والخمس معايير ومعادلاتهم في كل مسائل الفاينل.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-c6-basics',
  crossRefQuestionIds: ['c3-io-bound-bursts', 'c3-ready-queue-selection', 's4-response-fill'],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'With multiprogramming several processes sit in memory, yet a single CPU executes only **one** at a time. Whenever the running process waits (usually for I/O), the OS switches the CPU to another ready process so the processor never sits idle — achieving ==maximum CPU utilization==. Choosing **which** ready process gets the CPU next is **CPU scheduling**, the foundation of every multiprogrammed OS.',
        'في الـ multiprogramming بتكون فيه كذا process في الـ memory، لكن الـ CPU الواحد بينفّذ **عملية واحدة بس** في نفس اللحظة. أول ما العملية الشغالة تقف تستنى (غالبًا I/O)، الـ OS بيدّي الـ CPU لعملية جاهزة تانية عشان الـ CPU ما يقعدش فاضي — وده بيحقق ==أقصى CPU utilization==. اختيار **أنهي** process جاهزة تاخد الـ CPU بعد كده هو الـ **CPU scheduling**، وهو أساس أي نظام multiprogramming.',
      ),
    },

    part(
      t('The CPU–I/O burst cycle', 'دورة الـ CPU–I/O burst'),
      t('Every process alternates between computing on the CPU and waiting for I/O.', 'كل process بتبدّل باستمرار بين تنفيذ على الـ CPU وانتظار لـ I/O.'),
    ),
    {
      kind: 'flow',
      title: t('One process from start to exit', 'رحلة process واحدة من البداية حتى الإنهاء'),
      steps: [
        { icon: 'cpu', label: 'CPU burst', detail: t('load, store, add, read from file', 'عمليات حسابية مثل `load`, `store`, `add` وقراءة من ملف'), tone: 'cyan' },
        { icon: 'hourglass', label: 'I/O burst', detail: t('wait for I/O completion', 'انتظار انتهاء عملية الـ I/O'), tone: 'violet' },
        { icon: 'cpu', label: 'CPU burst', detail: t('store, increment index, write to file', 'تخزين، زيادة عدّاد، وكتابة في ملف'), tone: 'cyan' },
        { icon: 'hourglass', label: 'I/O burst', detail: t('wait for I/O completion', 'انتظار انتهاء عملية الـ I/O'), tone: 'violet' },
        { icon: 'repeat', label: 'Repeat → Exit', detail: t('the cycle repeats until the final CPU burst ends with exit', 'الدورة تتكرر حتى ينتهي آخر CPU burst باستدعاء `exit()`'), tone: 'teal' },
      ],
      caption: t(
        'Process execution is an alternating cycle of **CPU execution** (CPU burst) and **I/O wait** (I/O burst).',
        'تنفيذ أي process عبارة عن دورة متبادلة بين **تنفيذ على الـ CPU** (CPU burst) **وانتظار للـ I/O** (I/O burst).',
      ),
    },
    {
      kind: 'visual',
      id: 'cpu-io-bursts',
      title: t('Distribution of CPU-burst lengths', 'توزيع أطوال الـ CPU bursts'),
      caption: t(
        'The distribution of CPU-burst lengths drives scheduler design: there are ==very many short bursts== and very few long ones. An **I/O-bound** program has many very short CPU bursts; a **CPU-bound** program has a few very long CPU bursts.',
        'توزيع أطوال الـ CPU bursts هو الأساس في تصميم أي scheduler: فيه ==bursts قصيرة كتير جدًا== وطويلة قليلة جدًا. البرنامج الـ **I/O-bound** عنده CPU bursts قصيرة كتير جدًا؛ أما الـ **CPU-bound** فعنده عدد قليل من الـ CPU bursts الطويلة.',
      ),
    },

    part(
      t('The CPU scheduler & decision points', 'الـ CPU scheduler ونقط اتخاذ القرار'),
      t('Who picks the next process, and the four moments a scheduling decision can occur.', 'مين بيختار العملية الجاية، والأربع لحظات اللي ممكن يتاخد فيها قرار scheduling.'),
    ),
    {
      kind: 'definition',
      term: 'Short-term scheduler (CPU scheduler)',
      definition: t(
        'Selects one of the processes waiting in the ==ready queue== and allocates the CPU to it.',
        'بيختار عملية من العمليات الجاهزة في الـ ==ready queue== ويخصص لها الـ CPU.',
      ),
      detail: t(
        'The ready queue does not have to be FIFO: it can be a priority queue, a tree, or a linked list ordered by arrival, priority, or burst length. That ordering **is** the scheduling algorithm.',
        'الـ ready queue مش لازم تكون FIFO: ممكن تترتب بالأولوية أو بطول الـ burst أو بترتيب الوصول. وطريقة الترتيب دي **هي نفسها** خوارزمية الـ scheduling.',
      ),
    },
    {
      kind: 'visual',
      id: 'decision-points',
      title: t('The four scheduling decision points', 'الأربع نقط لاتخاذ قرار الـ scheduling'),
      caption: t(
        'A scheduling decision can occur on four transitions. Toggle between nonpreemptive and preemptive modes to see which arrows wake the scheduler.',
        'قرار الـ scheduling ممكن يحصل عند 4 انتقالات لحالة العملية. بدّل بين الوضعين وشوف أنهي أسهم بتشغّل الـ scheduler.',
      ),
    },
    {
      kind: 'table',
      caption: t('Decision points matrix: Nonpreemptive (1 & 4) vs Preemptive (1, 2, 3 & 4)', 'مصفوفة نقط القرار: Nonpreemptive (1 و 4) مقابل Preemptive (كل الأربع حالات)'),
      headers: [
        t('#', 'رقم'),
        t('State transition', 'انتقال الحالة'),
        t('Typical trigger', 'السبب المعتاد'),
        t('Kind & why', 'النوع والسبب'),
      ],
      rows: [
        [
          t('1'),
          t('`running → waiting`', 'من `running` إلى `waiting`'),
          t('I/O request or `wait()` for a child', 'طلب I/O أو `wait()` لـ child process'),
          t('==Nonpreemptive== — the process voluntarily leaves the CPU; the OS must pick another.', '==Nonpreemptive== — العملية سابت الـ CPU بنفسها، فلازم الـ OS يختار غيرها.'),
        ],
        [
          t('2'),
          t('`running → ready`', 'من `running` إلى `ready`'),
          t('Timer interrupt (quantum expired)', 'مقاطعة timer (انتهاء الـ quantum)'),
          t('==Preemptive== — a runnable process is forced off the CPU and returned to ready.', '==Preemptive== — عملية لسه تقدر تشتغل اتشالت من على الـ CPU غصب عنها ورجعت `ready`.'),
        ],
        [
          t('3'),
          t('`waiting → ready`', 'من `waiting` إلى `ready`'),
          t('I/O or event completion', 'انتهاء الـ I/O أو الحدث المنتظر'),
          t('==Preemptive== — the newly ready process may have higher priority or a shorter burst than the running process and immediately take the CPU.', '==Preemptive== — العملية اللي بقت جاهزة ممكن تكون أعلى أولوية أو أقصر من الشغالة حاليًا، فيقدر الـ scheduler يوقف الشغالة ويدّيها الـ CPU فورًا.'),
        ],
        [
          t('4'),
          t('`running → terminated`', 'إنهاء العملية (`terminated`)'),
          t('`exit()` finishes execution', 'استدعاء `exit()` لإنهاء التنفيذ'),
          t('==Nonpreemptive== — the process finished, so the CPU is free and a new choice is required.', '==Nonpreemptive== — العملية خلصت والـ CPU فضي، فلازم اختيار عملية جديدة.'),
        ],
      ],
      trap: t(
        '`running → waiting` is **nonpreemptive** (the process gave up the CPU itself). Only cases **2** (`running → ready`) and **3** (`waiting → ready`) are preemptive!',
        'انتقال `running → waiting` يعتبر **nonpreemptive** لأن العملية سابت الـ CPU بنفسها. حالات الـ preemptive فقط هي **2** (`running → ready`) و **3** (`waiting → ready`)!',
      ),
    },
    {
      kind: 'cards',
      columns: 2,
      title: t('Nonpreemptive vs Preemptive scheduling', 'الفرق بين Nonpreemptive و Preemptive'),
      items: [
        {
          icon: 'lock',
          tag: 'cases 1 & 4 only',
          title: 'Nonpreemptive scheduling',
          body: t(
            'Once a process gets the CPU, it keeps it until it blocks or terminates. **Simple and predictable**, needs no timer preemption. Examples: FCFS, nonpreemptive SJF, nonpreemptive Priority.',
            'بمجرد ما العملية تاخد الـ CPU بتفضل ماسكاه لحد ما تستنى I/O أو تخلص. **بسيط وسهل التوقع** ومش محتاج timer للمقاطعة. أمثلة: FCFS والـ SJF والـ Priority غير القابلين للمقاطعة.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'zap',
          tag: 'all 4 cases',
          title: 'Preemptive scheduling',
          body: t(
            'Temporarily suspends a ==logically runnable process== (using a **timer interrupt** or a higher-priority arrival). **More responsive** for short or urgent tasks. Examples: SRTF, preemptive Priority, Round Robin.',
            'يوقف مؤقتًا عملية ==لسه تقدر تشتغل منطقيًا== (بواسطة **timer interrupt** أو وصول عملية أهم). **استجابته أسرع** للمهام القصيرة أو العاجلة. أمثلة: SRTF والـ Priority القابل للمقاطعة والـ Round Robin.',
          ),
          tone: 'amber',
        },
      ],
      trap: t(
        '**Cost of preemption:** the OS must protect **shared data** (race conditions from Chapter 5), handle **preemption during kernel mode** (half-updated kernel structures), and guard **interrupts during crucial OS activities**.',
        '**تكلفة الـ preemption:** لازم الـ OS يحمي **الداتا المشتركة** (لتجنب الـ race conditions بتاعة Chapter 5)، ويتعامل بحذر مع **المقاطعة أثناء الـ kernel mode** (عشان ما يسيبش هياكل الـ kernel متعدّلة نصها)، ويؤمّن **الـ interrupts أثناء العمليات الحساسة**.',
      ),
    },

    part(
      t('The dispatcher', 'الـ Dispatcher'),
      t('The scheduler picks the winner; the dispatcher actually hands over the CPU.', 'الـ scheduler بيختار العملية الفايزة؛ أما الـ dispatcher فهو اللي بيسلّمها الـ CPU فعليًا.'),
    ),
    {
      kind: 'flow',
      title: t('The three jobs of the dispatcher module', 'المهام الثلاث للـ dispatcher module'),
      steps: [
        { icon: 'refresh', label: 'Switch context', detail: t('save the old process’s state and restore the new one’s', 'حفظ حالة العملية القديمة واسترجاع حالة العملية الجديدة'), tone: 'cyan' },
        { icon: 'user', label: 'Switch to user mode', detail: t('drop from kernel mode back to user mode', 'الانتقال من kernel mode إلى user mode'), tone: 'violet' },
        { icon: 'target', label: 'Jump to user PC', detail: t('jump to the proper location in the user program to restart it', 'القفز للمكان الصح في برنامج المستخدم لاستئناف التنفيذ'), tone: 'teal' },
      ],
      trap: t(
        'Do not swap the two roles: the **short-term scheduler** **chooses** which process runs next; the **dispatcher** **hands over** control of the CPU.',
        'ما تخلطش بين الدورين: الـ **short-term scheduler** هو اللي **بيختار** العملية الجاية؛ أما الـ **dispatcher** فهو اللي **بيسلّمها** التحكم في الـ CPU.',
      ),
    },
    {
      kind: 'definition',
      term: 'Dispatch latency',
      definition: t(
        'The time it takes for the dispatcher to ==stop one process and start another== running.',
        'الوقت اللي بياخده الـ dispatcher عشان ==يوقف عملية ويشغّل عملية تانية==.',
      ),
      detail: t(
        'Pure scheduling overhead — no user instructions run during it. It must be kept as small as possible, and a Round Robin quantum must be much larger than dispatch latency.',
        'ده overhead صافي — مفيش أي كود مفيد للمستخدم بيتنفذ خلاله. عشان كده لازم يكون أقل ما يمكن، ولازم الـ quantum في Round Robin يكون أكبر منه بكتير.',
      ),
    },

    part(
      t('Scheduling criteria & exam formulas', 'معايير الـ Scheduling ومعادلات الامتحان'),
      t('Five metrics that judge every algorithm — and the exact formulas for every calculation.', 'خمس مقاييس بنحكم بيها على أي خوارزمية — ومعادلاتها الدقيقة لكل مسائل الحساب.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        { icon: 'gauge', tag: 'maximize ↑', title: 'CPU utilization', body: t('Fraction of time the CPU is **busy** — keep the CPU as busy as possible.', 'نسبة الوقت اللي الـ CPU فيه **مشغول** — الهدف نخليه مشغول على قد ما نقدر.'), tone: 'cyan' },
        { icon: 'trending', tag: 'maximize ↑', title: 'Throughput', body: t('Number of processes that **complete** execution **per time unit**.', 'عدد العمليات اللي **بتخلص** تنفيذها **في وحدة الزمن**.'), tone: 'cyan' },
        { icon: 'clock', tag: 'minimize ↓', title: 'Turnaround time', body: t('Total time to execute a process: from **submission (arrival) to completion**.', 'إجمالي الوقت لتنفيذ العملية: من **لحظة التقديم (الوصول) حتى الانتهاء الكامل**.'), tone: 'amber' },
        { icon: 'hourglass', tag: 'minimize ↓', title: 'Waiting time', body: t('Total time a process spends waiting **in the ready queue** (excludes I/O wait).', 'إجمالي الوقت اللي قضته العملية منتظرة **في الـ ready queue** فقط (لا يشمل انتظار الـ I/O).'), tone: 'amber' },
        { icon: 'zap', tag: 'minimize ↓', title: 'Response time', body: t('From submission until the ==first response== is produced — crucial in time-sharing.', 'من لحظة التقديم حتى ظهور ==أول رد (first response)== — مهم جدًا في أنظمة الـ time-sharing.'), tone: 'amber' },
      ],
      trap: t(
        '**Response time** stops at the ==first response== (NOT when all output finishes — submission to completion is **turnaround time**). And **waiting time** counts ONLY ready-queue wait, never I/O wait.',
        'الـ **Response time** بيقف عند ==أول رد== (مش لما كل الـ output يخلص — من التقديم للاكتمال ده **turnaround time**). والـ **waiting time** بيحسب الانتظار في الـ ready queue فقط، مش وقت الـ I/O.',
      ),
    },
    {
      kind: 'compare',
      left: {
        title: 'Maximize ↑ (Work Output)',
        points: [
          t('**CPU utilization** — keep the processor busy.', '**CPU utilization** — خلّي المعالج مشغول لأقصى درجة.'),
          t('**Throughput** — complete more processes per unit time.', '**Throughput** — خلّص عدد عمليات أكتر في وحدة الزمن.'),
        ],
      },
      right: {
        title: 'Minimize ↓ (Process Delay)',
        points: [
          t('**Turnaround time** — finish each process faster.', '**Turnaround time** — خلّص كل عملية في إجمالي وقت أقل.'),
          t('**Waiting time** — spend less time idle in the ready queue.', '**Waiting time** — قلّل وقت الانتظار في الـ ready queue.'),
          t('**Response time** — produce the first response sooner.', '**Response time** — طلّع أول استجابة للمستخدم أسرع.'),
        ],
      },
    },
    {
      kind: 'formula',
      title: t('All 5 scheduling formulas', 'المعادلات الخمس للـ Scheduling'),
      formulas: [
        {
          expr: 'CPU Utilization = (Busy Time / Total Time) × 100%',
          label: t('Fraction of time the CPU is doing useful work', 'نسبة الوقت اللي الـ CPU مشغول فيه بشغل فعلي'),
          note: t('Maximize ↑ · 100% if there are zero idle gaps on the Gantt chart.', 'الهدف تعظيمها ↑ · تساوي 100% لو مفيش أي فترات idle في الـ Gantt chart.'),
        },
        {
          expr: 'Throughput = Completed Processes / Total Time',
          label: t('Processes completed per unit time', 'عدد العمليات المنتهية في وحدة الزمن'),
          note: t('Maximize ↑ · e.g., 4 processes finishing in 20 ms → 0.2 proc/ms.', 'الهدف تعظيمه ↑ · مثال: 4 عمليات خلصت في 20 ms يعني 0.2 عملية لكل ms.'),
        },
        {
          expr: 'TAT = Finish − Arrival',
          label: t('Turnaround time (total time in the system)', 'وقت الدورة الكاملة من الوصول حتى الانتهاء'),
          note: t('Minimize ↓ · Includes waiting + execution.', 'الهدف تقليله ↓ · يشمل وقت الانتظار بالإضافة لوقت التنفيذ.'),
        },
        {
          expr: 'WT = TAT − Burst = Finish − Arrival − Burst',
          label: t('Waiting time (time spent in the ready queue)', 'وقت الانتظار داخل الـ ready queue فقط'),
          note: t('Minimize ↓ · Never negative; works for ALL algorithms.', 'الهدف تقليله ↓ · مستحيل يكون بالسالب، ويشتغل مع كل الخوارزميات.'),
        },
        {
          expr: 'RT = FirstStart − Arrival',
          label: t('Response time (submission to first CPU start)', 'وقت الاستجابة من الوصول حتى أول تشغيل على الـ CPU'),
          note: t('Minimize ↓ · Average of any metric = Σ / n.', 'الهدف تقليله ↓ · متوسط أي مقياس = المجموع ÷ عدد العمليات `n`.'),
        },
      ],
      trap: t(
        '==Fatal exam trap:== `Start − Arrival` equals Waiting Time **ONLY in nonpreemptive schedules** (FCFS, nonpreemptive SJF/Priority). In preemptive schedules (SRTF, RR), a process gets preempted and waits again, so `FirstStart − Arrival` is **Response Time** — NOT Waiting Time! Always compute `WT = F − A − B`.',
        '==فخ قاتل في مسائل الفاينل:== معادلة `Start − Arrival` بتساوي الـ Waiting Time **فقط في الخوارزميات الـ nonpreemptive** (زي FCFS أو SJF غير القابل للمقاطعة). أما في الـ preemptive (زي SRTF أو RR) فالعملية بتتقاطع وتستنى تاني، فـ `FirstStart − Arrival` هو **Response Time** مش Waiting Time! استخدم دايمًا `WT = F − A − B`.',
      ),
    },
    {
      kind: 'steps',
      title: t('Five-step exam playbook for any scheduling problem', 'خطة من 5 خطوات لحل أي مسألة scheduling في الفاينل'),
      steps: [
        {
          title: t('Copy the table & lock the rule', 'انسخ الجدول وحدد القاعدة'),
          body: t(
            'Write down Process, Arrival, Burst (and Priority). Check whether the algorithm is preemptive, which priority direction applies, and the quantum `q`.',
            'اكتب العملية والـ arrival والـ burst (والـ priority لو موجودة). وتأكد: هل الخوارزمية preemptive؟ وأنهي رقم يعني أولوية أعلى؟ وما قيمة الـ quantum `q`؟',
          ),
        },
        {
          title: t('Filter by arrival at each time `t`', 'فلتر بالوصول عند كل لحظة `t`'),
          body: t(
            'At every decision point, list **only unfinished processes** with `arrival ≤ t`. A process cannot be picked before it arrives.',
            'عند كل نقطة قرار، اعرض **فقط العمليات اللي وصلت** (`arrival ≤ t`) ولسه مخلصتش. مستحيل تختار عملية قبل وقت وصولها.',
          ),
        },
        {
          title: t('Draw the Gantt chart with every boundary', 'ارسم الـ Gantt chart بكل أوقات الحدود'),
          body: t(
            'Write the exact start and end time under every slice. Preemptive algorithms re-check at **every arrival**; Round Robin re-checks at **every quantum expiry**.',
            'اكتب وقت البداية والنهاية تحت كل شريحة. الخوارزميات الـ preemptive بتراجع عند **كل وصول جديد**؛ والـ Round Robin بيراجع عند **نهاية كل quantum**.',
          ),
        },
        {
          title: t('Compute `TAT` and `WT` per process', 'احسب `TAT` و `WT` لكل عملية'),
          body: t(
            'Read each process’s final Finish time `F`, then compute `TAT = F − A` and `WT = TAT − B`. Double-check that no `WT` is negative.',
            'اقرأ وقت الانتهاء النهائي `F` لكل عملية، ثم احسب `TAT = F − A` و `WT = TAT − B`. وتأكد إن مفيش أي `WT` طالع بالسالب.',
          ),
        },
        {
          title: t('Average and sanity-check the end time', 'احسب المتوسط وراجع وقت النهاية'),
          body: t(
            'Divide each column sum by `n`. Sanity check: with no idle gaps, the Gantt chart must end at `first arrival + Σ bursts`.',
            'اقسم مجموع كل عمود على `n`. ومراجعة سريعة: لو مفيش فترات idle، لازم الـ Gantt chart ينتهي عند أول وصول + مجموع الـ bursts (`first arrival + Σ bursts`).',
          ),
        },
      ],
    },
    {
      kind: 'exam',
      title: t('Exam radar: definitions, decision points & criteria', 'رادار الفاينل: التعريفات ونقط القرار والمعايير'),
      body: t(
        'Eleven final-exam items hit this lesson across all four papers: two MCQs on the **main objective** of CPU scheduling, both an MCQ and a T/F on **dispatch latency**, three MCQs on **preemptive vs nonpreemptive** rules and decision points, one MCQ on the **response time** definition, plus three cross-referenced items on the **ready queue**, **I/O-bound CPU bursts**, and **time-sharing response time**.',
        'أحد عشر سؤال فاينل بيغطوا الدرس ده عبر الأربعة امتحانات: سؤالين MCQ على **الهدف الأساسي** للـ CPU scheduling، وسؤال MCQ وسؤال T/F على **dispatch latency**، وتلات أسئلة على الفرق بين **preemptive و nonpreemptive** ونقط القرار، وسؤال على تعريف **response time**، بالإضافة لتلات أسئلة مشتركة عن الـ **ready queue** والـ **I/O-bound bursts** ووقت الاستجابة في الـ **time-sharing**.',
      ),
      refs: [
        'c6-objective-2024',
        'c6-objective-2023',
        'c6-dispatch-latency',
        'c6-dispatcher-latency-tf',
        'c6-preemptive-difference',
        'c6-preemptive-definition',
        'c6-preemptive-cases',
        'c6-response-time',
        'c3-ready-queue-selection',
        'c3-io-bound-bursts',
        's4-response-fill',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Main goal: ==maximize CPU utilization== — switch to another ready process whenever one waits.', 'الهدف الأساسي: ==تعظيم الـ CPU utilization== — شغّل عملية جاهزة تانية أول ما الحالية تستنى I/O.'),
        t('CPU–I/O burst cycle: most CPU bursts are short (I/O-bound = many very short CPU bursts).', 'دورة CPU–I/O burst: أغلب الـ CPU bursts قصيرة (البرامج الـ I/O-bound عندها bursts قصيرة كتير جدًا).'),
        t('Decision points: `1 (running → waiting)` and `4 (exit)` are nonpreemptive; `2 (running → ready)` and `3 (waiting → ready)` are preemptive.', 'نقط القرار: الحالة 1 (`running → waiting`) والحالة 4 (`exit`) تعتبر nonpreemptive؛ أما 2 (`running → ready`) و 3 (`waiting → ready`) فتعتبر preemptive.'),
        t('Short-term scheduler chooses from the ready queue; dispatcher does context switch, user mode, and jump (overhead = ==dispatch latency==).', 'الـ short-term scheduler بيختار من الـ ready queue؛ والـ dispatcher بيعمل context switch و user mode و jump (وتكلفته اسمها ==dispatch latency==).'),
        t('Maximize Utilization & Throughput; minimize Turnaround, Waiting & Response. Always use `WT = F − A − B`.', 'عظّم Utilization و Throughput؛ وقلّل Turnaround و Waiting و Response. واستخدم دايمًا `WT = F − A − B`.'),
      ],
    },
  ],
  examFocus: [
    t('Main objective = maximize CPU utilization (allocate CPU time according to criteria).', 'الهدف الأساسي = تعظيم الـ CPU utilization وتوزيع وقت المعالج حسب المعايير.'),
    t('Dispatch latency = time to stop one process and start another.', 'الـ Dispatch latency = الوقت اللازم لإيقاف عملية وتشغيل أخرى.'),
    t('Preemptive interrupts a runnable process (timer / arrival); Response ends at first response, Turnaround at completion.', 'الـ Preemptive يقاطع عملية قابلة للتشغيل؛ والـ Response ينتهي عند أول رد، أما الـ Turnaround فعند الاكتمال.'),
  ],
  keyTerms: [
    { term: 'CPU burst', definition: t('A period during which a process executes instructions on the CPU.', 'فترة تنفّذ فيها العملية تعليمات على الـ CPU.') },
    { term: 'I/O burst', definition: t('A period during which a process waits for an I/O operation.', 'فترة تنتظر فيها العملية انتهاء عملية I/O.') },
    { term: 'Short-term scheduler', definition: t('Selects a process from the ready queue and allocates the CPU to it.', 'يختار عملية من الـ ready queue ويخصص لها الـ CPU.') },
    { term: 'Preemptive scheduling', definition: t('Temporarily suspends a logically runnable process to give the CPU to another.', 'إيقاف مؤقت لعملية قابلة للتشغيل لإعطاء الـ CPU لعملية أخرى.') },
    { term: 'Dispatcher', definition: t('Hands CPU control to the chosen process: context switch, user mode, jump.', 'يسلّم التحكم في الـ CPU للعملية المختارة: تبديل السياق، وضع المستخدم، والقفز لبداية التنفيذ.') },
    { term: 'Dispatch latency', definition: t('Time taken by the dispatcher to stop one process and start another.', 'الوقت الذي يستغرقه الـ dispatcher لإيقاف عملية وتشغيل أخرى.') },
    { term: 'Turnaround time', definition: t('Total time from submission (arrival) to completion: `F − A`.', 'إجمالي الوقت من التقديم (الوصول) حتى الانتهاء: `F − A`.') },
    { term: 'Waiting time', definition: t('Total time spent waiting in the ready queue: `TAT − B = F − A − B`.', 'إجمالي الوقت الذي قضته العملية في الـ ready queue: `TAT − B = F − A − B`.') },
    { term: 'Response time', definition: t('Time from submission until the first response is produced: `FirstStart − A`.', 'الوقت من التقديم حتى ظهور أول استجابة: `FirstStart − A`.') },
  ],
}
