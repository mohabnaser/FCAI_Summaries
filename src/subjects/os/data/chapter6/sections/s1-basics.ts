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
  tldr: t('CPU scheduling keeps the processor busy whenever a process waits for I/O (==maximum CPU utilization==). Master the 4 decision points (`1 & 4` nonpreemptive; `2 & 3` preemptive), ==dispatch latency==, and all 5 scheduling formulas — especially `Waiting = Finish − (Arrival + Burst)`.', 'الـ CPU scheduling بيخلّي الـ CPU مشغول لما process تقف تستنى I/O، والهدف ==أقصى CPU utilization==. اعرف الـ 4 decision points (`1 و 4` nonpreemptive، و `2 و 3` preemptive)، ومعنى ==dispatch latency==، والـ 5 معادلات، وأهمهم `Waiting = Finish − (Arrival + Burst)`.'),
  summary: t('Why multiprogrammed systems need a CPU scheduler: the CPU–I/O burst cycle, the short-term scheduler and its four decision points (preemptive vs nonpreemptive), the dispatcher and dispatch latency, and the five scheduling criteria with their exact formulas.', 'ليه محتاجين scheduling، والـ CPU–I/O burst cycle، والـ short-term scheduler والـ 4 decision points (`preemptive` و `nonpreemptive`)، والـ dispatcher والـ `dispatch latency`، والـ 5 criteria ومعادلاتهم.'),
  estimatedMinutes: 15,
  quizId: 'quiz-c6-basics',
  crossRefQuestionIds: ['c3-io-bound-bursts', 'c3-ready-queue-selection', 's4-response-fill', 'c1-response-long-tf'],
  blocks: [
    {
      kind: 'lead',
      text: t('With multiprogramming, several processes reside in memory while a single CPU executes only **one** at a time. Whenever the running process waits (typically for I/O), the OS switches the CPU to another ready process so the processor stays productive — obtaining ==maximum CPU utilization==. Selecting **which** ready process gets the CPU next is **CPU scheduling**, the basis of multiprogrammed operating systems.', 'في الـ `multiprogramming` فيه كذا process في الـ memory، بس الـ CPU بيشغّل **واحدة بس** في المرة. لما اللي شغّالة تستنى (غالبًا I/O)، الـ OS بيدّي الـ CPU لواحدة تانية ready عشان نوصل لـ ==أقصى CPU utilization==. واختيار مين اللي بعدها هو الـ **CPU scheduling**.'),
    },

    part(
      t('The CPU–I/O burst cycle', 'الـ CPU–I/O burst cycle'),
      t('A **burst** is a period of doing one thing without stopping. A program uses the CPU for a while (**CPU burst**), then waits for the disk, network or keyboard (**I/O burst**), and repeats. So every process alternates between CPU execution and I/O wait. The waiting periods are the reason scheduling exists: while one process waits, another can use the CPU.', 'الـ **burst** هو فترة بتعمل فيها حاجة واحدة من غير ما تقف. البرنامج بيستخدم الـ CPU شوية (**CPU burst**)، وبعدين يستنى الـ disk أو الـ network أو الكيبورد (**I/O burst**)، ويعيد. وفترات الانتظار دي هي سبب وجود الـ scheduling: طول ما واحدة مستنية، التانية تستخدم الـ CPU.'),
    ),
    {
      kind: 'flow',
      title: t('Alternating sequence of CPU and I/O bursts', 'CPU burst وبعدها I/O burst وهكذا'),
      steps: [
        { icon: 'cpu', label: 'CPU burst', detail: t('`load store`, `add store`, `read from file`', '`load store` و `add store` و read من file'), tone: 'cyan' },
        { icon: 'hourglass', label: 'I/O burst', detail: t('wait for I/O completion', 'مستنية الـ I/O يخلص'), tone: 'violet' },
        { icon: 'cpu', label: 'CPU burst', detail: t('`store increment`, `index`, `write to file`', '`store increment` و `index` و write في file'), tone: 'cyan' },
        { icon: 'hourglass', label: 'I/O burst', detail: t('wait for I/O completion', 'مستنية الـ I/O يخلص'), tone: 'violet' },
        { icon: 'repeat', label: 'Repeat → Exit', detail: t('cycle repeats until the final CPU burst terminates the process', 'وبتتعاد لحد ما آخر CPU burst ينهي الـ process'), tone: 'teal' },
      ],
      caption: t('Process execution consists of a **cycle of CPU execution and I/O wait**: a **CPU burst** followed by an **I/O burst**. The distribution of CPU-burst durations is of main concern in scheduler design.', 'أي process هي **cycle من CPU execution و I/O wait**: كل **CPU burst** بعده **I/O burst**. وأطوال الـ CPU bursts هي أهم حاجة وإحنا بنختار الـ algorithm.'),
    },
    {
      kind: 'visual',
      id: 'cpu-io-bursts',
      title: t('Histogram of CPU-burst durations & multiprogramming overlap', 'أطوال الـ CPU bursts، والـ multiprogramming'),
      caption: t('Most CPU bursts are ==very short==, with only a few long bursts in the tail. An **I/O-bound** program has many very short CPU bursts; a **CPU-bound** program has a few very long CPU bursts.', 'معظم الـ CPU bursts ==قصيرة جدًا==، وفيه شوية طوال. البرنامج الـ **I/O-bound** عنده CPU bursts كتير وقصيرة جدًا، والـ **CPU-bound** عنده قليلة وطويلة جدًا.'),
    },

    part(
      t('The CPU scheduler & four decision points', 'الـ CPU scheduler والـ 4 decision points'),
      t('From Chapter 3: **ready** means only the CPU is missing, and **waiting** means waiting for I/O or an event. A scheduling decision can happen only when a process changes state. Ask one question at each change: did the process **leave the CPU by itself**, or was the CPU **taken from it**? If it left by itself the decision is **nonpreemptive**; if the CPU can be taken from a process that could continue, it is **preemptive**.', 'من Chapter 3: الـ **ready** ناقصها الـ CPU بس، والـ **waiting** مستنية I/O أو event. قرار الـ scheduling بيحصل بس لما process تغيّر الـ state بتاعتها. وعند كل تغيير اسأل سؤال واحد: الـ process **سابت الـ CPU لوحدها**، ولا **اتاخد منها**؟ لو سابته لوحدها يبقى **nonpreemptive**، ولو ممكن ناخده من واحدة كانت تقدر تكمّل يبقى **preemptive**.'),
    ),
    {
      kind: 'definition',
      term: 'Short-term scheduler (CPU scheduler)',
      definition: t('Selects from among the processes in the ==ready queue== and allocates the CPU to one of them.', 'بيختار من الـ processes اللي في الـ ==ready queue== ويدّيها الـ CPU.'),
      detail: t('The ready queue may be ordered in various ways — FIFO queue, priority queue, tree, or unordered linked list. That ordering defines the scheduling policy.', 'الـ ready queue ممكن تترتب بكذا طريقة (FIFO أو priority queue أو tree أو linked list)، والترتيب ده هو اللي بيحدد الـ algorithm.'),
    },
    {
      kind: 'visual',
      id: 'decision-points',
      title: t('The four CPU-scheduling decision points', 'الـ 4 decision points'),
      caption: t('Toggle between nonpreemptive and preemptive modes, and click each numbered transition to inspect whether the scheduler runs.', 'بدّل بين nonpreemptive و preemptive، ودوس على كل انتقال وشوف الـ scheduler هيشتغل عنده ولا لأ.'),
    },
    {
      kind: 'table',
      caption: t('Decision points matrix: Nonpreemptive (`1 & 4`) vs Preemptive (`1, 2, 3 & 4`)', 'الـ 4 decision points: nonpreemptive (`1 و 4`) و preemptive (`1 و 2 و 3 و 4`)'),
      headers: [
        t('#', 'رقم'),
        t('State transition', 'الانتقال'),
        t('Typical trigger', 'بيحصل لما'),
        t('Mode & explanation', 'النوع وليه'),
      ],
      rows: [
        [
          t('1'),
          t('`running → waiting`', 'من `running` لـ `waiting`'),
          t('I/O request or `wait()` for a child', 'طلبت I/O أو نادت `wait()` تستنى child'),
          t('==Nonpreemptive== — the process leaves the CPU voluntarily; the OS must pick a new process.', '==Nonpreemptive==: سابت الـ CPU لوحدها، فلازم نختار غيرها.'),
        ],
        [
          t('2'),
          t('`running → ready`', 'من `running` لـ `ready`'),
          t('Interrupt (e.g., time quantum expired)', 'interrupt (زي الـ quantum خلص)'),
          t('==Preemptive== — a logically runnable process is temporarily suspended and returned to ready.', '==Preemptive==: كانت تقدر تكمّل، بس وقفناها ورجعت ready.'),
        ],
        [
          t('3'),
          t('`waiting → ready`', 'من `waiting` لـ `ready`'),
          t('I/O or event completion', 'الـ I/O أو الـ event خلص'),
          t('==Preemptive== — the newly ready process may preempt the currently running process if it has higher priority or a shorter burst.', '==Preemptive==: اللي بقت ready ممكن تاخد الـ CPU من اللي شغّالة، لو أولويتها أعلى أو أقصر.'),
        ],
        [
          t('4'),
          t('`running → terminated`', 'من `running` لـ `terminated`'),
          t('Process terminates (`exit()`)', 'خلصت (`exit()`)'),
          t('==Nonpreemptive== — execution has finished, so the CPU is free and another process must be chosen.', '==Nonpreemptive==: خلصت والـ CPU فاضي، فلازم نختار غيرها.'),
        ],
      ],
      trap: t('Transition `1 (running → waiting)` is **nonpreemptive** because the running process yields the CPU voluntarily. Only transitions **2** (`running → ready`) and **3** (`waiting → ready`) are preemptive.', 'الانتقال `1 (running → waiting)` هو **nonpreemptive** لأن الـ process هي اللي سابت الـ CPU. الـ preemptive هما بس **2** (`running → ready`) و **3** (`waiting → ready`).'),
    },
    {
      kind: 'cards',
      columns: 2,
      title: t('Nonpreemptive vs Preemptive scheduling', 'الـ nonpreemptive والـ preemptive'),
      items: [
        {
          icon: 'lock',
          tag: 'cases 1 & 4 only',
          title: 'Nonpreemptive scheduling',
          body: t('Once the CPU is allocated to a process, it keeps the CPU until it blocks for I/O or terminates. Simple and predictable. Examples: FCFS, nonpreemptive SJF, nonpreemptive Priority.', 'أول ما process تاخد الـ CPU بتفضل ماسكاه لحد ما تطلب I/O أو تخلص. سهلة. زي `FCFS` و `SJF` و nonpreemptive `Priority`.'),
          tone: 'cyan',
        },
        {
          icon: 'zap',
          tag: 'all 4 cases',
          title: 'Preemptive scheduling',
          body: t('Allows a ==logically runnable process== to be interrupted mid-execution, taking the CPU away and allocating it to another process. More responsive, used in SRTF, preemptive Priority, and Round Robin.', 'ينفع ناخد الـ CPU من ==process لسه تقدر تكمّل== ونديه لغيرها. الرد أسرع، وبنستخدمها في `SRTF` و preemptive `Priority` و `Round Robin`.'),
          tone: 'amber',
        },
      ],
      trap: t('**Preemption design considerations:** the kernel must coordinate **access to shared data**, handle preemption **while in kernel mode**, and protect **interrupts occurring during crucial OS activities**.', '**حاجات لازم ناخد بالنا منها في الـ preemption:** الوصول للـ **shared data**، والقطع والـ process **في الـ kernel mode**، والـ **interrupts وقت الشغل المهم بتاع الـ OS**.'),
    },

    part(
      t('The dispatcher & dispatch latency', 'الـ dispatcher والـ dispatch latency'),
      t('Choosing a process and starting it are two different jobs. The **short-term scheduler** is the one who decides; the **dispatcher** is the one who carries out the decision. The dispatcher’s work takes time and does nothing useful for the user, so we want it to be very short.', 'إنك تختار process حاجة، وإنك تشغّلها حاجة تانية. الـ **short-term scheduler** هو اللي بيقرر، والـ **dispatcher** هو اللي بينفّذ القرار. وشغل الـ dispatcher بياخد وقت ومبيفيدش المستخدم في حاجة، فعايزينه قصير جدًا.'),
    ),
    {
      kind: 'definition',
      term: 'Dispatcher & dispatch latency',
      definition: t('The **dispatcher** module gives control of the CPU to the process selected by the short-term scheduler — involving **switching context**, **switching to user mode**, and **jumping to the proper location** in the user program to restart it. **Dispatch latency** is the time it takes for the dispatcher to ==stop one process and start another running==.', 'الـ **dispatcher** بيسلّم الـ CPU للـ process اللي الـ short-term scheduler اختارها، وبيعمل 3 حاجات: **context switch**، و **switch لـ user mode**، و **jump للمكان الصح** في البرنامج عشان يكمّل. والـ ==dispatch latency== هو الوقت اللي بياخده عشان يوقف process ويشغّل التانية.'),
    },
    {
      kind: 'visual',
      id: 'dispatch-criteria',
      title: t('Dispatcher handover & preemptive metric anatomy', 'الـ dispatcher خطوة بخطوة، والـ criteria على الرسم'),
      caption: t('Use the first tab to trace the three dispatcher operations inside dispatch latency; use the second tab to see why `FirstStart − Arrival` is Response Time (`RT`), not Waiting Time (`WT`), whenever preemption occurs.', 'في أول tab شوف الـ 3 خطوات جوه الـ `dispatch latency`. وفي التانية شوف ليه `FirstStart − Arrival` هو الـ response time (`RT`) مش الـ waiting time (`WT`) لو حصل preemption.'),
    },

    part(
      t('Scheduling criteria & core formulas', 'الـ scheduling criteria والمعادلات'),
      t('To say that one algorithm is better, we need numbers. For each process you know when it arrived (**Arrival**), how long it needs the CPU (**Burst**), and from the chart when it finished (**Finish**). Everything else comes from these. A **Gantt chart** is a line of time that shows which process has the CPU at each moment.', 'عشان نقول إن algorithm أحسن من التاني محتاجين أرقام. لكل process إنت عارف وصلت إمتى (**Arrival**)، ومحتاجة CPU قد إيه (**Burst**)، ومن الرسمة خلصت إمتى (**Finish**). وكل الباقي بيطلع من التلاتة دول. والـ **Gantt chart** خط وقت بيوريك مين معاه الـ CPU في كل لحظة.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        { icon: 'gauge', tag: 'maximize ↑', title: 'CPU utilization', body: t('Keep the CPU as **busy** as possible.', 'الـ CPU يفضل **مشغول** على قد ما نقدر.'), tone: 'cyan' },
        { icon: 'trending', tag: 'maximize ↑', title: 'Throughput', body: t('Number of processes that **complete execution per time unit**.', 'كام process **بتخلص في وقت معيّن**.'), tone: 'cyan' },
        { icon: 'clock', tag: 'minimize ↓', title: 'Turnaround time', body: t('Amount of time to execute a particular process: **arrival to completion**.', 'كل الوقت بتاع process معيّنة: من **ما وصلت لحد ما خلصت**.'), tone: 'amber' },
        { icon: 'hourglass', tag: 'minimize ↓', title: 'Waiting time', body: t('Total time a process has been waiting **in the ready queue** (excludes I/O wait).', 'كل الوقت اللي قضته مستنية **في الـ ready queue** بس (مش انتظار الـ I/O).'), tone: 'amber' },
        { icon: 'zap', tag: 'minimize ↓', title: 'Response time', body: t('Time from request submission until the ==first response== is produced, **not output** (key in time-sharing).', 'من الطلب لحد ==أول رد==، **مش لحد ما الـ output يخلص** (مهم في الـ time-sharing).'), tone: 'amber' },
      ],
      trap: t('Do not confuse **throughput** (processes completed per unit time) with **response time** (time until the first user interaction/response). And **turnaround time** runs to final completion, whereas **response time** ends at the first response.', 'متلخبطش بين الـ **throughput** (كام process خلصت في وقت معيّن) والـ **response time** (لحد أول رد). والـ **turnaround** لحد ما تخلص خالص، والـ **response** لحد أول رد بس.'),
    },
    {
      kind: 'formula',
      title: t('All five scheduling formulas', 'الـ 5 معادلات'),
      formulas: [
        {
          expr: 'CPU Utilization = (Busy Time / Total Time) × 100%',
          label: t('Maximize ↑ · percentage of time the CPU executes processes', 'عايزينه يزيد ↑ · نسبة الوقت اللي الـ CPU شغّال فيه processes'),
        },
        {
          expr: 'Throughput = Completed Processes / Total Time',
          label: t('Maximize ↑ · completed processes per time unit', 'عايزينه يزيد ↑ · كام process خلصت في وقت معيّن'),
        },
        {
          expr: 'Turnaround = Finish − Arrival',
          label: t('Minimize ↓ · total time in the system (`TAT`)', 'عايزينه يقل ↓ · كل الوقت في النظام (`TAT`)'),
        },
        {
          expr: 'Waiting = Finish − (Arrival + Burst) = Turnaround − Burst',
          label: t('Minimize ↓ · total time spent waiting in the ready queue (`WT`)', 'عايزينه يقل ↓ · كل الوقت في الـ ready queue (`WT`)'),
          note: t('Exact for ALL algorithms (both nonpreemptive and preemptive); never negative.', 'صح مع كل الـ algorithms (preemptive و nonpreemptive)، وعمرها ما تطلع سالب.'),
        },
        {
          expr: 'Response = FirstStart − Arrival',
          label: t('Minimize ↓ · delay until first CPU execution / response (`RT`)', 'عايزينه يقل ↓ · الوقت لحد أول مرة خدت الـ CPU (`RT`)'),
        },
      ],
      trap: t('`FirstStart − Arrival` equals Waiting Time **ONLY in nonpreemptive scheduling**! In preemptive algorithms (SRTF, RR), a process waits again after preemption, so always compute ==`Waiting = Finish − (Arrival + Burst)`==.', 'الـ `FirstStart − Arrival` بيساوي الـ waiting time **في الـ nonpreemptive بس**! في الـ preemptive (`SRTF` و `RR`) الـ process بتستنى تاني بعد ما تتقطع، فدايمًا استخدم ==`Waiting = Finish − (Arrival + Burst)`==.'),
    },
    {
      kind: 'steps',
      title: t('Five-step method for solving any scheduling table', '5 خطوات تحل بيهم أي مسألة scheduling'),
      steps: [
        {
          title: t('Lock the rules', 'حدد القواعد'),
          body: t('Note whether the algorithm is preemptive, check the priority convention (`smallest # = highest` unless stated otherwise), the quantum `q`, and any context-switch overhead.', 'preemptive ولا لأ؟ الـ priority اتجاهها إيه (**أصغر رقم = أعلى priority** إلا لو المسألة قالت غير كده)؟ الـ `q` كام؟ وفيه context-switch time؟'),
        },
        {
          title: t('Filter by arrival at time `t`', 'شوف مين وصل عند `t`'),
          body: t('At every decision point, consider **only unfinished processes** with `arrival ≤ t`.', 'عند كل decision point، اختار بس من اللي وصلوا ولسه مخلصوش (`arrival ≤ t`).'),
        },
        {
          title: t('Draw the Gantt chart with every boundary time', 'ارسم الـ Gantt chart واكتب كل الأوقات'),
          body: t('Label the exact start and end time of every slice. Preemptive algorithms re-check at every arrival; RR re-checks at every quantum expiry.', 'اكتب البداية والنهاية تحت كل جزء. الـ preemptive بيراجع مع كل process جديدة، والـ RR بيراجع آخر كل quantum.'),
        },
        {
          title: t('Compute `Turnaround` and `Waiting` per process', 'احسب `Turnaround` و `Waiting` لكل process'),
          body: t('Read each process’s final Finish time `F`, then compute `Turnaround = F − A` and `Waiting = F − (A + B)`. Verify no waiting time is negative.', 'هات آخر وقت خلصت فيه `F`، وبعدين `Turnaround = F − A` و `Waiting = F − (A + B)`. ولو طلع سالب يبقى فيه غلط.'),
        },
        {
          title: t('Verify the finish boundary & compute averages', 'راجع آخر وقت واحسب المتوسط'),
          body: t('With no idle gaps or context-switch overhead, the chart ends at `first arrival + Σ bursts`. Divide each column sum by `n` for averages.', 'من غير idle ومن غير context switch، الرسم بيخلص عند **أول arrival + مجموع الـ bursts**. وبعدين اقسم مجموع كل عمود على `n`.'),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Objective of CPU scheduling: ==maximize CPU utilization== via multiprogramming.', 'هدف الـ CPU scheduling: ==أقصى CPU utilization== بالـ multiprogramming.'),
        t('Process execution alternates **CPU bursts** and **I/O bursts**; I/O-bound programs have many short CPU bursts.', 'الـ process بتتنقل بين **CPU bursts** و **I/O bursts**. والـ I/O-bound عنده CPU bursts كتير وقصيرة.'),
        t('Decision points `1 (running → waiting)` and `4 (terminated)` are **nonpreemptive**; `2 (running → ready)` and `3 (waiting → ready)` are **preemptive**.', 'الـ decision points `1 (running → waiting)` و `4 (terminated)` nonpreemptive، و `2 (running → ready)` و `3 (waiting → ready)` preemptive.'),
        t('Dispatcher handles context switch, user mode, and jump to PC; its overhead is ==dispatch latency==.', 'الـ dispatcher: context switch و user mode و jump للـ PC، ووقته اسمه ==dispatch latency==.'),
        t('Maximize CPU utilization & throughput; minimize turnaround (`F − A`), waiting (`F − (A + B)`), and response (`FirstStart − A`).', 'عايزين الـ CPU utilization والـ throughput يزيدوا، و `Turnaround = F − A` و `Waiting = F − (A + B)` و `Response = FirstStart − A` يقلّوا.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'CPU burst', definition: t('A period during which a process executes instructions on the CPU.', 'وقت الـ process بتستخدم فيه الـ CPU.') },
    { term: 'I/O burst', definition: t('A period during which a process waits for an I/O operation.', 'وقت الـ process مستنية فيه I/O يخلص.') },
    { term: 'Short-term scheduler', definition: t('Selects a process from the ready queue and allocates the CPU to it.', 'بيختار process من الـ ready queue ويدّيها الـ CPU.') },
    { term: 'Preemptive scheduling', definition: t('Allows interrupting a logically runnable process to give the CPU to another.', 'ينفع ناخد الـ CPU من process لسه قادرة تكمّل ونديه لغيرها.') },
    { term: 'Dispatcher', definition: t('Transfers CPU control to the selected process: context switch, user mode, jump.', 'بيسلّم الـ CPU للـ process اللي اتختارت: context switch، و user mode، و jump للـ PC.') },
    { term: 'Dispatch latency', definition: t('Time taken by the dispatcher to stop one process and start another running.', 'الوقت اللي الـ dispatcher بياخده عشان يوقف process ويشغّل التانية.') },
    { term: 'Turnaround time', definition: t('Total time from submission (arrival) to completion: `Finish − Arrival`.', 'من ساعة ما وصلت لحد ما خلصت خالص: `Finish − Arrival`.') },
    { term: 'Waiting time', definition: t('Total time spent waiting in the ready queue: `Finish − (Arrival + Burst)`.', 'كل الوقت اللي قضته في الـ ready queue: `Finish − (Arrival + Burst)`.') },
    { term: 'Response time', definition: t('Time from submission until the first response is produced: `FirstStart − Arrival`.', 'من الطلب لحد أول رد: `FirstStart − Arrival`.') },
  ],
}
