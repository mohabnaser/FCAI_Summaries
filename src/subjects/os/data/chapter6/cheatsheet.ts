import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter6CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c6-formulas-basics',
    title: '5 Master Formulas, Dispatcher & Decision Points',
    titleAr: 'الـ 5 معادلات والـ dispatcher والـ decision points',
    subtitle: 'Maximize Utilization & Throughput · Minimize TAT, WT & RT · 4 switching triggers',
    subtitleAr: 'الـ utilization والـ throughput يزيدوا · الـ turnaround والـ waiting والـ response يقلّوا',
    span: 'full',
    tone: 'cyan',
    formulas: [
      {
        expr: 'CPU Util = (Busy Time / Total Time) × 100%',
        label: t('**Maximize** CPU Utilization', 'الـ CPU utilization **يزيد**'),
      },
      {
        expr: 'Throughput = Completed Processes / Total Time',
        label: t('**Maximize** Throughput', 'الـ throughput **يزيد**'),
      },
      {
        expr: 'Turnaround = Finish − Arrival',
        label: t('**Minimize** Turnaround Time (`TAT`)', 'الـ turnaround time (`TAT`) **يقل**'),
      },
      {
        expr: 'Waiting = Finish − (Arrival + Burst) = TAT − Burst',
        label: t('**Minimize** Waiting Time (`WT`)', 'الـ waiting time (`WT`) **يقل**'),
        note: t('Exact for ALL algorithms (both preemptive and nonpreemptive)', 'صح مع كل الـ algorithms (preemptive و nonpreemptive)'),
      },
      {
        expr: 'Response = FirstStart − Arrival',
        label: t('**Minimize** Response Time (`RT`)', 'الـ response time (`RT`) **يقل**'),
        note: t('Ends at FIRST response, NOT final output', 'لحد أول رد، مش آخر output'),
      },
    ],
    table: {
      headers: [
        t('Decision Point', 'الـ decision point'),
        t('Transition', 'الانتقال'),
        t('Scheduling Mode', 'النوع'),
        t('Why', 'ليه'),
      ],
      rows: [
        [raw('**#1**'), raw('`running → waiting`'), t('**Nonpreemptive**', '**Nonpreemptive**'), t('Process voluntarily yields CPU (I/O request or `wait()`).', 'سابت الـ CPU لوحدها (I/O أو `wait()`).')],
        [raw('**#4**'), raw('`running → terminated`'), t('**Nonpreemptive**', '**Nonpreemptive**'), t('Process completes execution — CPU is free.', 'خلصت والـ CPU فضي.')],
        [raw('**#2**'), raw('`running → ready`'), t('**Preemptive**', '**Preemptive**'), t('Interrupt / quantum expiry suspends a runnable process.', 'interrupt أو الـ quantum خلص، ووقفنا واحدة كانت تقدر تكمّل.')],
        [raw('**#3**'), raw('`waiting → ready`'), t('**Preemptive**', '**Preemptive**'), t('Newly ready process may preempt the running process.', 'اللي بقت ready ممكن تقطع اللي شغّالة.')],
      ],
    },
    points: [
      t(
        '**CPU–I/O burst cycle:** execution alternates CPU bursts and I/O bursts; most CPU bursts are short (I/O-bound). **Short-term scheduler** picks from the ready queue; **Dispatcher** transfers CPU control (switch context, switch to user mode, jump to PC). ==Dispatch latency== = time to stop one process and start another running.',
        '**الـ CPU–I/O cycle:** الـ process بتتنقل بين CPU bursts و I/O bursts، ومعظم الـ CPU bursts قصيرة. الـ **short-term scheduler** بيختار، والـ **dispatcher** بيسلّم الـ CPU (context switch و user mode و jump للـ PC). والـ ==dispatch latency== هو وقت إيقاف process وتشغيل التانية.',
      ),
    ],
    traps: [
      t(
        '==CRITICAL FORMULA TRAP:== `FirstStart − Arrival` equals Waiting Time **ONLY in nonpreemptive** schedules! In **SRTF and Round Robin**, `FirstStart − Arrival` is **Response Time**, NOT Waiting Time — always compute ==`Waiting = Finish − (Arrival + Burst)`==.',
        'الـ `FirstStart − Arrival` بيساوي الـ waiting time **في الـ nonpreemptive بس**! في الـ **SRTF والـ Round Robin** ده الـ **response time**. فدايمًا ==`Waiting = Finish − (Arrival + Burst)`==.',
      ),
    ],
  },
  {
    id: 'c6-algorithms-matrix',
    title: '7 CPU Scheduling Algorithms — Master Matrix',
    titleAr: 'الـ 7 algorithms في جدول',
    subtitle: 'Preemption · Selection rule & tie-break · Key strength · Pitfall',
    subtitleAr: 'مقارنة الـ algorithms والقواعد لو متساويين والمشاكل',
    span: 'full',
    tone: 'amber',
    table: {
      headers: [
        t('Algorithm', 'الـ algorithm'),
        t('Preemptive?', 'Preemptive؟'),
        t('Rule & Tie-Break', 'القاعدة، ولو متساويين'),
        t('Key Strength', 'أهم ميزة'),
        t('Key Pitfall', 'خد بالك من'),
      ],
      rows: [
        [
          raw('**FCFS**'),
          t('No', 'لأ'),
          t('FIFO arrival order', 'ترتيب الوصول (FIFO)'),
          t('Simple; zero starvation', 'بسيط ومفيش starvation'),
          t('==Convoy effect== (short stuck behind long) — **NEVER starvation**.', '==Convoy effect== (القصير ورا الطويل)، **مش starvation أبدًا**.'),
        ],
        [
          raw('**SJF**'),
          t('No', 'لأ'),
          t('Shortest next CPU burst; FCFS tie', 'أقصر next CPU burst، والمتساوي بـ FCFS'),
          t('==Optimal== min avg WT (nonpreemptive)', '==Optimal==: أقل average WT (nonpreemptive)'),
          t('Next burst unknown (ask user or predict); **long jobs can starve**.', 'الـ burst الجاي مش معروف (نسأل أو نتوقع)، و**الطويلة ممكن starvation**.'),
        ],
        [
          raw('**SRTF**'),
          t('Yes', 'أيوه'),
          t('Shortest ==remaining== burst; strict `<` only', 'أقل وقت ==باقي==، وبشرط `<` بس'),
          t('==Optimal== min avg WT overall', '==Optimal==: أقل average WT في المجمل'),
          t('==Strict `<`:== `new_burst == remaining` does **NOT** preempt; no convoy effect.', '==شرط `<`:== لو `new_burst == remaining` **مفيش** preemption. ومفيش convoy effect.'),
        ],
        [
          raw('**Priority**'),
          t('Both', 'الاتنين'),
          t('Highest priority (default: smallest `#`)', 'أعلى priority (في العادي أصغر رقم)'),
          t('Models urgency; SJF = inverse predicted burst (`1 / τ`)', 'بتعبّر عن الأهمية، والـ SJF = معكوس الـ burst المتوقع (`1 / τ`)'),
          t('**Starvation** of low priority → cured by ==Aging==.', '**Starvation** للـ priority القليلة، والحل ==Aging==.'),
        ],
        [
          raw('**Round Robin (RR)**'),
          t('Yes (`q`)', 'أيوه (`q`)'),
          t('FIFO + quantum `q` (10–100 ms); expired → tail of ready queue', 'FIFO ومعاه quantum `q` (10–100 ms)، واللي وقته يخلص يروح آخر الـ ready queue'),
          t('Best ==response time==; built for time-sharing', 'أحسن ==response time==، ومعمول للـ time-sharing'),
          t('Large `q → FCFS`; small `q` cuts efficiency; state same-`t` tie rule.', '`q` كبير → FCFS، و `q` صغير الكفاءة تقل، واكتب القاعدة لو في نفس اللحظة.'),
        ],
        [
          raw('**MLQ**'),
          t('Fixed / slice', 'fixed أو time slice'),
          t('**Permanent** queues (memory, priority, type): FG = RR, BG = FCFS', 'queues **ثابتة** (memory أو priority أو type): الـ FG بـ RR والـ BG بـ FCFS'),
          t('Clean class separation; smaller `q` top, larger `q` bottom', 'كل نوع لوحده، `q` صغير فوق وكبير تحت'),
          t('Fixed priority between queues can ==starve== lower queues (or `80/20` time slice).', 'الـ fixed priority ممكن يعمل ==starvation== للي تحت (أو نستخدم `80/20` time slice).'),
        ],
        [
          raw('**MLFQ**'),
          t('Yes', 'أيوه'),
          t('Processes **move between queues** (`Q0: RR 8 → Q1: RR 16 → Q2: FCFS`)', 'الـ processes **بتتنقل بين الـ queues** (`Q0: RR 8 → Q1: RR 16 → Q2: FCFS`)'),
          t('Auto-favors short/I/O-bound; implements ==aging==', 'بيفضّل القصيرة والـ I/O-bound لوحده، وبيعمل ==aging=='),
          t('Most general & complex (5 tuning parameters).', 'الأعم والأصعب (5 parameters).'),
        ],
      ],
    },
  },
  {
    id: 'c6-prediction-rr-bounds',
    title: 'Burst Prediction & Round-Robin Sizing',
    titleAr: 'توقع الـ burst واختيار الـ quantum',
    subtitle: 'Exponential averaging · Occurrence count · Quantum limits',
    subtitleAr: 'الـ exponential averaging · عدد المرات في الـ RR · أقصى انتظار',
    span: 'half',
    tone: 'violet',
    formulas: [
      {
        expr: 'τ(n+1) = α · t(n) + (1 − α) · τ(n)',
        label: t('Exponential averaging (next burst prediction)', 'الـ exponential averaging (نتوقع الـ burst الجاي)'),
        note: t('`α = 0` → `τ(n)` (ignores recent) · `α = 1` → `t(n)` (last burst only) · common `α = ½`', '`α = 0` → `τ(n)` (آخر burst مش فارق) · `α = 1` → `t(n)` (آخر burst بس) · المشهور `α = ½`'),
      },
      {
        expr: 'Occurrences = ⌈Bi / q⌉   |   Max Wait ≤ (n − 1) · q',
        label: t('RR slices per process (`⌈Bi / q⌉`) and max wait bound (`1/n` CPU share)', 'عدد المرات لكل process في الـ RR (`⌈Bi / q⌉`) وأقصى انتظار (`1/n` من الـ CPU)'),
      },
    ],
    points: [
      t(
        '**Quantum `q` sizing:** `q` too **large** → degenerates into **FCFS** (`RR(∞) = FCFS`). Decreasing `q` too far → excessive **context-switch overhead** (**decreases** efficiency). Rule of thumb: ==80% of CPU bursts should be shorter than `q`==.',
        '**اختيار `q`:** كبير أوي → **FCFS**. صغير أوي → **context switches كتير** والكفاءة **تقل**. القاعدة: ==80% من الـ CPU bursts يبقوا أقصر من `q`==.',
      ),
      t(
        '**SJF vs RR trade-off:** RR has higher average turnaround than SJF, but significantly **better response time**.',
        '**الـ SJF والـ RR:** الـ average turnaround في الـ RR أعلى، بس الـ **response time** أحسن بكتير.',
      ),
    ],
  },
  {
    id: 'c6-multiprocessor',
    title: 'Multiprocessor Scheduling & Load Balancing',
    titleAr: 'الـ multiple processors والـ load balancing',
    subtitle: 'Load sharing · Homogeneous · SMP · Affinity · NUMA · Push vs Pull',
    subtitleAr: 'load sharing · SMP · affinity · NUMA · push و pull',
    span: 'half',
    tone: 'lime',
    points: [
      t(
        '**Load sharing & homogeneous processors:** multiple CPUs enable ==load sharing==; with **homogeneous processors**, any CPU can run any ready process. **Asymmetric (AMP)** uses one master CPU; **SMP** (most common) has self-scheduling CPUs with a common or private queue.',
        '**الـ load sharing والـ homogeneous processors:** كذا CPU = ==load sharing==، ولو زي بعض أي واحد يشغّل أي process. الـ **AMP** فيه master واحد بيعمل الـ scheduling، والـ **SMP** (الأكثر انتشارًا) كل CPU لنفسه من queue مشتركة أو خاصة.',
      ),
      t(
        '**Processor Affinity & NUMA:** keeps a process on the same CPU for warm cache. **Soft affinity** = OS tries; **Hard affinity** = strict CPU restriction (variations include **processor sets**). In **NUMA**, local memory access is fast and remote access is slow.',
        '**الـ affinity والـ NUMA:** نسيب الـ process على نفس الـ CPU عشان الـ cache. الـ **Soft** بنحاول، والـ **Hard** مبتتنقلش (ومنها **processor sets**). وفي الـ **NUMA** الـ local memory سريعة والبعيدة بطيئة.',
      ),
      t(
        '**Load Balancing** (necessary only with **private per-CPU queues**): ==Push migration== periodically moves tasks off overloaded CPUs; ==Pull migration== has an idle CPU pull a waiting task from a busy CPU.',
        '**الـ load balancing** محتاجينه بس مع **private queues**: الـ ==push migration== task بتنقل من الـ CPU الزحمة، والـ ==pull migration== الـ CPU الفاضي بيسحب task من واحد مشغول.',
      ),
    ],
    traps: [
      t(
        'Load balancing can **counteract processor affinity** (migrating invalidates warm cache), and is unnecessary with a single **common** ready queue.',
        'الـ load balancing **ممكن يبقى عكس الـ processor affinity** (بنخسر الـ cache)، ومش محتاجينه لو فيه queue مشتركة واحدة.',
      ),
    ],
  },
  {
    id: 'c6-evaluation',
    title: '4 Algorithm Evaluation Methods & Little’s Law',
    titleAr: '4 طرق للتقييم و Little’s formula',
    subtitle: 'First define criteria · Then evaluate with one of four methods',
    subtitleAr: 'نحدد الـ criteria الأول وبعدين نقيّم',
    span: 'full',
    tone: 'teal',
    formulas: [
      {
        expr: 'n = λ × W',
        label: t('**Little’s Formula** — valid in steady state for ==any== scheduling algorithm & arrival distribution', '**Little’s formula**: في الـ steady state مع ==أي== scheduling algorithm و arrival distribution'),
        note: t('`n` = avg queue length · `λ` = avg arrival rate · `W` = avg waiting time', '`n` = متوسط طول الـ queue · `λ` = متوسط الـ arrival rate · `W` = متوسط الـ waiting time'),
      },
      {
        expr: 'W = n / λ     |     λ = n / W',
        label: t('Rearranged forms (verify matching time units)', 'الأشكال التانية (خد بالك من وحدة الوقت)'),
        note: t('Example: `n = 14`, `λ = 7/s` → `W = 14 / 7 = 2 s`', 'مثال: `n = 14` و `λ = 7/s` → `W = 14 / 7 = 2 s`'),
      },
    ],
    table: {
      headers: [
        t('Method', 'الطريقة'),
        t('How It Works', 'بتشتغل إزاي'),
        t('Advantage', 'الميزة'),
        t('Disadvantage', 'العيب'),
      ],
      rows: [
        [
          raw('**1. Deterministic Modeling**'),
          t('Analytic calculation on one predetermined workload.', 'حساب على workload واحدة معروفة.'),
          t('Simple, fast, and yields **exact** numbers for direct comparison.', 'سهلة وسريعة وبتدّي أرقام **بالظبط** نقارنها.'),
          t('Requires exact input; results apply ==only to that specific workload==.', 'محتاجة input دقيق، والنتيجة ==للـ workload دي بس==.'),
        ],
        [
          raw('**2. Queueing Models**'),
          t('Probabilistic server network (`Little’s Law`).', 'شبكة servers بالاحتمالات (`Little’s Law`).'),
          t('Compares algorithms mathematically without coding or running them.', 'بتقارن بالرياضة من غير code ولا تشغيل.'),
          t('Limited mathematically tractable distributions → often only ==approximations==.', 'الـ distributions اللي نعرف نحسبها محدودة → غالبًا ==تقريبية==.'),
        ],
        [
          raw('**3. Simulation**'),
          t('Programmed model + clock variable driven by distributions or ==trace tapes==.', 'برنامج + clock بيشتغل بـ distributions أو ==trace tapes==.'),
          t('**More accurate** than queueing; trace tapes compare algorithms on identical real inputs.', '**أدق** من الـ queueing، والـ trace tapes بتقارن على نفس الـ input الحقيقي.'),
          t('Expensive in compute time & storage; more detail costs more CPU time; still a model.', 'غالية في الوقت والتخزين، وكل ما التفاصيل تزيد الوقت يزيد، ولسه model.'),
        ],
        [
          raw('**4. Implementation**'),
          t('Code the scheduler into a real OS and measure under live workloads.', 'نكتب الـ scheduler في OS حقيقي ونقيس.'),
          t('The ==only completely accurate== method; tunable via priority APIs.', '==الوحيدة الدقيقة تمامًا==، وينفع نظبطها بـ priority APIs.'),
          t('**High cost and risk** (coding, OS changes, user reactions); shifting environment.', '**غالية وخطرة** (code وتعديل الـ OS ورد فعل الناس)، والبيئة بتتغير.'),
        ],
      ],
    },
  },
]

export const chapter6HighYieldTraps: LText[] = [
  t(
    'Main scheduling objective = ==maximize CPU utilization==; **dispatch latency** = time to stop one process and start another running.',
    'هدف الـ CPU scheduling هو ==أقصى CPU utilization==. والـ **dispatch latency** هو وقت إيقاف process وتشغيل التانية.',
  ),
  t(
    '**Response time** stops at the ==first response== (not output); **throughput** is completed processes per time unit; **turnaround** is arrival to completion.',
    'الـ **response time** لحد ==أول رد== (مش الـ output)، والـ **throughput** كام process خلصت في وقت معيّن، والـ **turnaround** من الوصول لحد ما تخلص.',
  ),
  t(
    'Decision points `#1 (running → waiting)` and `#4 (terminated)` are **nonpreemptive**; `#2 (running → ready)` and `#3 (waiting → ready)` are **preemptive**.',
    'الـ `#1 (running → waiting)` والـ `#4 (terminated)` **nonpreemptive**، والـ `#2 (running → ready)` والـ `#3 (waiting → ready)` **preemptive**.',
  ),
  t(
    '**FCFS** suffers from ==convoy effect== and **never starves**; **SJF / SRTF** minimizes average waiting time (no convoy effect) but **can starve** long jobs.',
    'الـ **FCFS** عنده ==convoy effect== مش starvation. والـ **SJF / SRTF** بيدّوا أقل average waiting time، بس ممكن starvation للطويلة.',
  ),
  t(
    'In **SRTF**, preempt ONLY when `new_burst < remaining_time` (==strict `<`==) — an equal tie does **not** preempt.',
    'الـ **SRTF** بيقطع بس لو `new_burst < remaining_time` (==أصغر `<`==)، ولو متساويين لأ.',
  ),
  t(
    '**Starvation** (indefinite blocking) is the problem → ==Aging== (gradually increasing priority) is the solution.',
    'الـ **starvation** هي المشكلة، والحل ==aging== (نرفع الـ priority مع الوقت).',
  ),
  t(
    '**Round Robin** with large `q` becomes ==FCFS==; decreasing `q` too much **decreases efficiency**; check slices with `⌈Bi / q⌉` and state your same-`t` tie rule.',
    'الـ **Round Robin** مع `q` كبير = ==FCFS==، ولو قللت `q` **الكفاءة تقل**. اتأكد من عدد المرات بـ `⌈Bi / q⌉`، واكتب القاعدة لو في نفس اللحظة.',
  ),
  t(
    '**MLQ** has permanent queues (fixed priority can starve; smaller `q` top / larger `q` bottom); **MLFQ** moves processes dynamically; **SMP** private queues require ==load balancing==.',
    'الـ **MLQ** فيها queues ثابتة (والـ fixed priority ممكن starvation)، والـ **MLFQ** فيها انتقال، والـ private queues في الـ **SMP** محتاجة ==load balancing==.',
  ),
]
