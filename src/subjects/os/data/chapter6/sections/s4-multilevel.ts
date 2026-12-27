import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Multilevel queue, multilevel feedback queue, multiple-processor scheduling, NUMA, and load balancing. */
export const multilevel: Section = {
  id: 'c6-multilevel',
  chapterId: 'chapter-6',
  order: 4,
  kicker: 'Lesson 04',
  title: 'Multilevel Queues & Multiple-Processor Scheduling',
  shortTitle: 'Multilevel & Multiprocessor',
  tldr: t('MLQ permanently assigns processes to separate queues (by memory size, priority, or type) with per-queue algorithms — fixed priority between queues can ==starve== lower queues, while varying quantum sizes across levels gives interactive jobs fast response and batch jobs low overhead. ==MLFQ== lets processes **move between queues** (enabling aging). Multiple CPUs enable ==load sharing==; SMP with private queues needs ==load balancing== (push/pull migration) balanced against processor affinity and NUMA locality.', 'الـ MLQ بيحط كل process في queue ثابتة (حسب الـ memory size أو الـ priority أو النوع)، وكل queue ليها algorithm. الـ fixed priority ممكن يعمل ==starvation==، واختلاف الـ quantum بين الـ queues بيدّي الـ interactive رد سريع والـ batch كفاءة. الـ ==MLFQ== بيسمح إن الـ **processes تتنقل بين الـ queues** (وده بيعمل aging). ومع كذا CPU عندنا ==load sharing==، والـ `SMP` بـ private queues محتاج ==load balancing== مع الـ affinity والـ NUMA.'),
  summary: t('Multilevel Queues (permanent queues, per-queue algorithms, fixed priority vs time slicing, why quantum sizes vary by level) and Multilevel Feedback Queues (dynamic movement, 5 parameters, Q0/Q1/Q2 example); then Multiple-Processor Scheduling: load sharing, homogeneous processors, AMP vs SMP, processor affinity, NUMA locality, and push/pull load balancing.', 'الـ `MLQ` (queues ثابتة، و fixed priority أو time slice، وفايدة اختلاف الـ quantum) والـ `MLFQ` (الانتقال بين الـ queues والـ 5 parameters ومثال `Q0/Q1/Q2`). وبعدين multiple-processor scheduling: `load sharing` و homogeneous processors و `AMP` و `SMP` و `processor affinity` و `NUMA` و load balancing بـ `push` و `pull`.'),
  estimatedMinutes: 15,
  quizId: 'quiz-c6-multilevel',
  blocks: [
    {
      kind: 'lead',
      text: t('Real systems run sharply different workloads simultaneously — interactive tasks needing immediate response alongside long background batch jobs. Partitioning the ready queue into **multiple queues** lets each class run the scheduling algorithm and time-quantum size best suited to it.', 'الأنظمة الحقيقية فيها أنواع شغل مختلفة: interactive محتاجة رد على طول، و batch طويلة. لو قسمنا الـ ready queue لـ **كذا queue** كل نوع ياخد الـ algorithm والـ quantum اللي يناسبه.'),
    },

    part(
      t('Multilevel queue (MLQ)', 'الـ Multilevel queue (MLQ)'),
      t('One algorithm cannot suit everyone: a person typing needs a quick answer, while a night report needs efficiency. So divide the ready queue into several queues, one per kind of process, each with its own algorithm, like separate counters in a bank. **Foreground** means interactive and **background** (batch) means work nobody is watching. Here a process stays in its queue **permanently**.', 'algorithm واحد مش هيناسب الكل: اللي بيكتب عايز رد سريع، والتقرير اللي بيشتغل بالليل عايز كفاءة. فبنقسم الـ ready queue لكذا queue، كل نوع لوحده وليه algorithm، زي الشبابيك المختلفة في البنك. الـ **foreground** يعني interactive، والـ **background** (batch) يعني شغل محدش قاعد قدامه. وهنا الـ process بتفضل في الـ queue بتاعتها **على طول**.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Foreground (interactive)', icon: 'keyboard', tone: 'cyan', tagline: t('Needs fast interactive response', 'محتاجة رد سريع') },
      right: { title: 'Background (batch)', icon: 'archive', tone: 'violet', tagline: t('Needs high CPU efficiency', 'محتاجة كفاءة عالية') },
      rows: [
        {
          aspect: t('Queue algorithm', 'الـ algorithm'),
          left: t('==Round Robin (RR)==', '==Round Robin (RR)=='),
          right: t('==FCFS==', '==FCFS=='),
        },
        {
          aspect: t('Assignment rule', 'بتدخل الـ queue إزاي'),
          left: t('**Permanently assigned** based on ==memory size, process priority, or process type==.', '**بشكل دائم (permanently)** حسب ==memory size أو process priority أو process type==.'),
          right: t('**Permanently assigned** — processes never move between queues in plain MLQ.', '**بشكل دائم**: في الـ `MLQ` العادية مفيش انتقال بين الـ queues.'),
        },
      ],
      verdict: t('Why use MLQ over a single queue? Processes are permanently classified by attributes (memory size, priority, type), and **each queue applies its own scheduling algorithm**.', 'ليه `MLQ` بدل queue واحدة: نصنّف الـ processes بشكل دائم (memory size أو priority أو type)، و**كل queue ليها algorithm خاص بيها**.'),
    },
    {
      kind: 'cards',
      columns: 2,
      intro: t('Scheduling must also decide how CPU time is allocated **between** the queues:', 'ولازم كمان نقرر الـ CPU هيتوزع **بين** الـ queues إزاي:'),
      items: [
        {
          icon: 'trending',
          tag: 'policy 1',
          title: 'Fixed-priority scheduling',
          body: t('Serve all processes from foreground before any background process runs. ==Possibility of starvation==: lower-priority queues wait indefinitely while higher queues stay busy.', 'نخلّص كل الـ `foreground` قبل أي `background`. اللي تحت ==ممكن يحصلها starvation== طول ما اللي فوق مشغولة.'),
          tone: 'rose',
        },
        {
          icon: 'split',
          tag: 'policy 2',
          title: 'Time slicing between queues',
          body: t('Each queue receives a guaranteed share of CPU time — for example, **80% to foreground in RR** and **20% to background in FCFS** — eliminating starvation.', 'كل queue ليها نسبة مضمونة من الـ CPU، زي **80% للـ foreground بـ RR** و **20% للـ background بـ FCFS**، وده بيمنع الـ starvation.'),
          tone: 'teal',
        },
      ],
      trap: t('A multilevel queue using **fixed priority** between queues **can suffer from starvation**! Time slicing prevents it — and in plain MLQ, processes **cannot** move between queues.', 'الـ multilevel queue بـ **fixed priority** ممكن يعمل **starvation**، والـ time slice بيمنعه. وفي الـ `MLQ` العادية الـ process **مبتقدرش** تنقل من queue للتانية.'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Advantage of different time-quantum sizes across levels', 'ليه الـ time quantum يختلف من queue للتانية؟'),
      body: t('Processes needing **frequent servicing** (such as **interactive** or I/O-bound processes) are placed in higher-priority queues with a ==smaller time quantum== so they get quick CPU turns and **low response time**. Processes needing **less frequent servicing** (long **CPU-bound / batch** processes) are placed in lower-priority queues with a ==larger time quantum== so they execute longer bursts per turn with **fewer context switches** and higher CPU efficiency.', 'الـ processes اللي محتاجة **خدمة كتير** (**interactive** و `I/O-bound`) بنحطها فوق بـ ==quantum صغير== عشان الرد يبقى سريع (`low response time`). والطويلة (`CPU-bound / batch`) تحت بـ ==quantum كبير== عشان الـ context switches تقل والكفاءة تزيد.'),
    },
    {
      kind: 'layers',
      title: t('Five-level priority queue hierarchy', '5 مستويات priority'),
      axis: { top: 'highest priority', bottom: 'lowest priority' },
      layers: [
        { label: 'System processes', icon: 'settings', tone: 'rose' },
        { label: 'Interactive processes', icon: 'keyboard', tone: 'amber' },
        { label: 'Interactive editing processes', icon: 'file', tone: 'cyan' },
        { label: 'Batch processes', icon: 'archive', tone: 'violet' },
        { label: 'Student processes', icon: 'users', tone: 'teal' },
      ],
      caption: t('Under fixed priority, each level runs only when every queue above it is empty.', 'في الـ fixed priority، مفيش مستوى بيشتغل غير لما كل اللي فوقه يفضوا.'),
    },

    part(
      t('Multilevel feedback queue (MLFQ)', 'الـ Multilevel feedback queue (MLFQ)'),
      t('In MLQ we had to know the kind of each process in advance. MLFQ learns it by watching: everyone starts at the top with a short quantum. A process that finishes quickly is probably interactive; one that uses its whole quantum needs a lot of CPU, so it is moved down to a queue with longer turns. The word **feedback** means that the behaviour changes the place.', 'في الـ MLQ كان لازم نعرف نوع الـ process من الأول. الـ MLFQ بيعرفه بالمراقبة: كله بيبدأ من فوق بـ quantum صغير. اللي يخلص بسرعة غالبًا interactive، واللي يستهلك الـ quantum كله محتاج CPU كتير، فبننزّله queue تحت دورها أطول. وكلمة **feedback** معناها إن تصرّف الـ process هو اللي بيغيّر مكانها.'),
    ),
    {
      kind: 'definition',
      term: 'Multilevel feedback queue (MLFQ)',
      definition: t('A multilevel scheduling algorithm in which ==a process can move between the various queues==. ==Aging== can be implemented this way by promoting processes that wait too long in a lower-priority queue.', 'الـ algorithm ده بيسمح للـ process ==تتنقل بين الـ queues==، وبيعمل ==aging== بإننا نطلّع اللي استنت كتير تحت.'),
    },
    {
      kind: 'table',
      caption: t('The five parameters defining an MLFQ scheduler', 'الـ 5 parameters بتوع الـ MLFQ'),
      headers: [
        t('Parameter', 'الـ parameter'),
        t('What it determines', 'بيحدد إيه'),
        t('Three-queue example', 'في المثال'),
      ],
      rows: [
        [t('Number of queues', 'عدد الـ queues'), t('How many priority levels exist', 'كام مستوى priority'), t('3 queues (`Q0, Q1, Q2`)', '3 queues (`Q0, Q1, Q2`)')],
        [t('Scheduling algorithm per queue', 'الـ algorithm لكل queue'), t('Policy inside each queue', 'كل queue بتشتغل إزاي'), t('`Q0`: RR 8 · `Q1`: RR 16 · `Q2`: FCFS', '`Q0`: RR 8 · `Q1`: RR 16 · `Q2`: FCFS')],
        [t('Upgrade method', 'طريقة الـ upgrade'), t('When to upgrade (promote) a process', 'إمتى نطلّع process لفوق'), t('Promote long-waiting `Q2` jobs (aging)', 'نطلّع اللي استنت كتير في `Q2` (aging)')],
        [t('Demotion method', 'طريقة الـ demotion'), t('When to demote a process', 'إمتى ننزّل process لتحت'), t('Demote if unfinished after `8 ms` (`Q0`) or `16 ms` (`Q1`)', 'لو مخلصتش بعد `8 ms` في `Q0` أو `16 ms` في `Q1`')],
        [t('Entry queue method', 'بتدخل فين'), t('Which queue a process enters when needing service', 'الـ process بتدخل أنهي queue لما تحتاج CPU'), t('All new jobs enter `Q0`', 'كل الجديد بيدخل `Q0`')],
      ],
    },
    {
      kind: 'layers',
      title: t('Three-queue MLFQ cascade (`Q0 → Q1 → Q2`)', 'مثال بـ 3 queues (`Q0 → Q1 → Q2`)'),
      layers: [
        {
          label: 'Q0 — RR, time quantum = 8 ms (served FCFS)',
          tone: 'cyan',
          detail: t('A new job enters `Q0`, which is **served FCFS**. When it gains the CPU it receives **8 ms**; if it does not finish, it is moved to `Q1`.', 'الـ job الجديدة بتدخل `Q0` (بترتيب FCFS) وتاخد **8 ms**. لو مخلصتش تنزل `Q1`.'),
        },
        {
          label: 'Q1 — RR, time quantum = 16 ms (served FCFS)',
          tone: 'violet',
          detail: t('Served **only when `Q0` is empty** (again served FCFS) and receives **16 additional ms**. If still incomplete, it is preempted and moved to `Q2`.', 'بتشتغل **بس لما `Q0` تفضى** (بترتيب FCFS) وتاخد **16 ms كمان**. لو لسه مخلصتش تتقطع وتنزل `Q2`.'),
        },
        {
          label: 'Q2 — FCFS',
          tone: 'amber',
          detail: t('Runs **only when both `Q0` and `Q1` are empty**. Long CPU-bound jobs execute here with larger turns and no quantum slicing; aging may upgrade waiting jobs.', 'بتشتغل **بس لما `Q0` و `Q1` يفضوا**. الـ jobs الطويلة بتشتغل هنا من غير تقطيع كتير، والـ aging ممكن يطلّعها.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'mlfq-sim',
      title: t('Interactive simulator: MLQ policies & MLFQ cascade', 'جرّب MLQ و MLFQ'),
      caption: t('Compare MLQ fixed-priority starvation vs 80/20 time slicing, then step through the `Q0 (8) → Q1 (16) → Q2 (FCFS)` MLFQ cascade.', 'في الـ `MLQ` قارن الـ starvation مع fixed priority وتقسيم `80/20`، وبعدين شوف الـ jobs بتنزل في الـ `MLFQ`.'),
    },

    part(
      t('Multiple-processor scheduling', 'الـ multiple-processor scheduling'),
      t('With several CPUs, more work is done at once, but new questions appear: who decides, one CPU for all or each for itself? Is there one queue or one per CPU? And if a process moves to another CPU, the data it had in the old CPU’s **cache** is lost. **Homogeneous** means that the CPUs are identical, so any of them can run any process.', 'لما يبقى عندنا كذا CPU الشغل بيخلص أسرع، بس بتظهر أسئلة جديدة: مين بيقرر، CPU واحد للكل ولا كل واحد لنفسه؟ queue واحدة ولا واحدة لكل CPU؟ ولو process اتنقلت لـ CPU تاني، البيانات اللي كانت في الـ **cache** بتاع القديم ضاعت. و **homogeneous** يعني الـ CPUs زي بعض، فأي واحد يشغّل أي process.'),
    ),
    {
      kind: 'lead',
      text: t('With multiple CPUs, ==load sharing== becomes possible, but CPU scheduling becomes significantly more complex. Assuming **homogeneous processors** (any processor can run any process in the ready queue), systems choose between asymmetric and symmetric designs.', 'مع كذا CPU ينفع ==load sharing==، بس الـ scheduling بيبقى أصعب. لو الـ processors **homogeneous** (أي واحد يشغّل أي process من الـ ready queue)، النظام بيختار بين asymmetric و symmetric.'),
    },
    {
      kind: 'versus',
      left: { title: 'Asymmetric multiprocessing', icon: 'server', tone: 'violet', tagline: t('One master CPU accesses system structures', 'master CPU واحد هو اللي بيلمس بيانات النظام') },
      right: { title: 'Symmetric multiprocessing (SMP)', icon: 'boxes', tone: 'cyan', tagline: t('Each processor is self-scheduling', 'كل processor بيعمل scheduling لنفسه') },
      rows: [
        {
          aspect: t('System data structures', 'الـ system data structures'),
          left: t('Only **one master processor** accesses system data structures (no kernel lock sharing).', '**master واحد بس** بيوصلها (فمش محتاجين locks على الـ sharing).'),
          right: t('Every processor accesses scheduling structures using proper synchronization.', 'كل processor بيوصلها، ومحتاجين synchronization.'),
        },
        {
          aspect: t('Other CPUs', 'باقي الـ CPUs'),
          left: t('Execute **user code only**.', 'بتشغّل **user code بس**.'),
          right: t('**Self-scheduling** from a common ready queue or private per-CPU ready queues.', '**self-scheduling** من queue مشتركة أو queue خاصة لكل CPU.'),
        },
        {
          aspect: t('Prevalence', 'الانتشار'),
          left: t('Simpler, but master can bottleneck.', 'أبسط، بس الـ master ممكن يبقى bottleneck.'),
          right: t('==Currently, most common== across modern operating systems.', '==الأكثر انتشارًا دلوقتي== في الأنظمة الحديثة.'),
        },
      ],
    },
    {
      kind: 'definition',
      term: 'Load balancing',
      definition: t('Attempts to keep the workload ==evenly distributed across all processors== on an SMP system. It is **necessary only when each processor has its own private queue** of ready processes (unnecessary with a single common ready queue).', 'بنحاول نخلّي الشغل ==متوزع بالتساوي على كل الـ CPUs== في الـ SMP. ومحتاجينه **بس لو كل CPU ليه queue خاصة** (مع queue مشتركة مش محتاجينه).'),
      detail: t('Implemented via **Push migration** (a periodic task checks each processor’s load and pushes tasks from an overloaded CPU to less-busy CPUs) and **Pull migration** (an idle processor pulls a waiting task from a busy processor).', 'بطريقتين: **Push migration** (task بتراجع كل شوية وتنقل شغل من الـ CPU الزحمة) و **Pull migration** (الـ CPU الفاضي بيسحب task مستنية من واحد مشغول).'),
      trap: t('Load balancing often **counteracts processor affinity**: migrating a process balances CPU load, but loses the warm cache state built on its previous processor.', 'الـ load balancing غالبًا **عكس الـ processor affinity**: لما ننقل process الحمل بيتوازن، بس بنخسر البيانات اللي كانت في cache الـ CPU القديم.'),
    },
    {
      kind: 'cards',
      columns: 3,
      title: t('Processor affinity & NUMA', 'الـ processor affinity والـ NUMA'),
      items: [
        {
          icon: 'link',
          tag: 'soft vs hard',
          title: 'Processor affinity',
          body: t('A process has affinity for the CPU it runs on (warm cache). **Soft affinity**: OS tries to keep it there but may migrate it. **Hard affinity**: restricts allowed CPUs (variations include **processor sets**).', 'الـ process بتحب تفضل على الـ CPU اللي الـ cache بتاعه فيه بياناتها. **Soft affinity**: بنحاول بس مش أكيد. **Hard affinity**: مش بتتنقل خالص (ومنها **processor sets**).'),
          tone: 'cyan',
        },
        {
          icon: 'memory',
          tag: 'locality',
          title: 'NUMA architecture',
          body: t('In **Non-Uniform Memory Access (NUMA)**, a CPU accesses its **local memory fast** and another node’s **remote memory slowly** — memory-placement algorithms therefore consider processor affinity.', 'في الـ **NUMA** الـ CPU بيوصل للـ **local memory بسرعة** وللـ **memory عند node تانية ببطء**. فوإحنا بنحجز memory بناخد بالنا من الـ affinity.'),
          tone: 'violet',
        },
        {
          icon: 'boxes',
          tag: 'homogeneous',
          title: 'Homogeneous processors',
          body: t('When all CPUs are identical, **any processor can run any process** in the ready queue — enabling flexible **load sharing**.', 'لو كل الـ CPUs زي بعض، **أي واحد يشغّل أي process** من الـ ready queue، وده بيسهّل الـ **load sharing**.'),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'multiprocessor-lab',
      title: t('Interactive lab: AMP, SMP queues, Push/Pull migration & NUMA', 'جرّب AMP و SMP و Push/Pull و NUMA'),
      caption: t('Test Push and Pull migration on private SMP queues, see why Hard Affinity pins a process, and compare NUMA local vs remote memory paths.', 'جرّب `Push` و `Pull migration` على private queues، وشوف الـ `Hard Affinity` بتثبّت process، وقارن local و remote memory في الـ `NUMA`.'),
    },
    {
      kind: 'recap',
      items: [
        t('MLQ: permanent queues (memory size, priority, type), per-queue algorithms; fixed priority can ==starve== lower queues, whereas `80/20` time slicing prevents starvation.', 'الـ `MLQ`: queues ثابتة (memory أو priority أو type) وكل واحدة ليها algorithm. الـ fixed priority ممكن يعمل ==starvation== والـ time slice (`80/20`) بيمنعه.'),
        t('Varying quantum sizes across levels gives interactive queues **smaller `q`** (fast response) and batch queues **larger `q`** (low context-switch overhead).', 'اختلاف الـ quantum: الـ interactive فوق بـ **`q` صغير** عشان رد سريع، والـ batch تحت بـ **`q` كبير** عشان switches أقل.'),
        t('==MLFQ== lets processes **move between queues** (`Q0 RR 8 → Q1 RR 16 → Q2 FCFS`) and implements **aging**.', 'الـ ==MLFQ== بيخلّي الـ processes **تتنقل بين الـ queues** وبيعمل **aging**.'),
        t('Multiple CPUs enable ==load sharing==; **SMP** is most common, and private queues require ==load balancing== (`push` & `pull` migration) balanced with **processor affinity** and **NUMA**.', 'كذا CPU = ==load sharing==. الـ `SMP` الأكثر انتشارًا، والـ private queues محتاجة ==load balancing== مع الـ affinity والـ NUMA.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Multilevel queue', definition: t('Ready queue partitioned into permanent queues, each with its own scheduling algorithm.', 'الـ ready queue متقسمة queues ثابتة، وكل واحدة ليها algorithm.') },
    { term: 'Multilevel feedback queue', definition: t('Multilevel scheduler allowing processes to move between queues (supporting aging).', 'كذا queue والـ processes بتتنقل بينهم، وده بيسمح بالـ aging.') },
    { term: 'Load sharing', definition: t('Distributing process execution across multiple CPUs in a multiprocessor system.', 'نوزّع الشغل على كذا CPU.') },
    { term: 'Homogeneous processors', definition: t('Identical CPUs where any processor can run any process in the ready queue.', 'CPUs زي بعض، أي واحد يشغّل أي process من الـ ready queue.') },
    { term: 'SMP', definition: t('Symmetric multiprocessing: every processor is self-scheduling from a common or private queue.', 'كل CPU بيعمل scheduling لنفسه من queue مشتركة أو خاصة بيه.') },
    { term: 'Processor affinity', definition: t('Tendency for a process to stay on the CPU holding its warm cache (soft or hard; processor sets).', 'الـ process بتحب تفضل على الـ CPU اللي الـ cache بتاعه فيه بياناتها (`soft` أو `hard` أو `processor sets`).') },
    { term: 'NUMA', definition: t('Non-Uniform Memory Access: fast local memory access vs slow remote node memory access.', 'الـ memory القريبة من الـ CPU سريعة، واللي عند node تانية بطيئة.') },
    { term: 'Push / pull migration', definition: t('Load balancing: periodic task pushes tasks off overloaded CPUs; idle CPU pulls waiting tasks.', 'push: task بتنقل من CPU زحمة. pull: CPU فاضي بيسحب task مستنية.') },
  ],
}
