import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter6CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c6-formulas-basics',
    title: '5 Master Formulas, Dispatcher & Decision Points',
    titleAr: 'المعادلات الـ 5 الأساسية والـ Dispatcher ونقاط القرار',
    subtitle: 'Maximize Utilization & Throughput · Minimize TAT, WT & RT · 4 switching triggers',
    subtitleAr: 'تعظيم الاستغلال والإنتاجية · تقليل أزمنة التنفيذ والانتظار والاستجابة',
    span: 'full',
    tone: 'cyan',
    formulas: [
      {
        expr: 'CPU Util = (Busy Time / Total Time) × 100%',
        label: t('**Maximize** CPU Utilization', '**تعظيم** استغلال المعالج'),
      },
      {
        expr: 'Throughput = Completed Processes / Total Time',
        label: t('**Maximize** Throughput', '**تعظيم** الإنتاجية (`Throughput`)'),
      },
      {
        expr: 'Turnaround = Finish − Arrival',
        label: t('**Minimize** Turnaround Time (`TAT`)', '**تقليل** زمن الدورة الكلي (`TAT`)'),
      },
      {
        expr: 'Waiting = Finish − (Arrival + Burst) = TAT − Burst',
        label: t('**Minimize** Waiting Time (`WT`)', '**تقليل** زمن الانتظار (`WT`)'),
        note: t('Exact for ALL algorithms (both preemptive and nonpreemptive)', 'دقيقة لكل الخوارزميات (الاستباقية وغير الاستباقية)'),
      },
      {
        expr: 'Response = FirstStart − Arrival',
        label: t('**Minimize** Response Time (`RT`)', '**تقليل** زمن أول استجابة (`RT`)'),
        note: t('Ends at FIRST response, NOT final output', 'ينتهي عند أول استجابة وليس عند اكتمال المخرجات'),
      },
    ],
    table: {
      headers: [
        t('Decision Point', 'نقطة القرار'),
        t('Transition', 'الانتقال'),
        t('Scheduling Mode', 'نوع الجدولة'),
        t('Why', 'السبب'),
      ],
      rows: [
        [raw('**#1**'), raw('`running → waiting`'), t('**Nonpreemptive**', '**غير استباقي (`Nonpreemptive`)**'), t('Process voluntarily yields CPU (I/O request or `wait()`).', 'تترك العملية المعالج طوعيًا لطلب I/O أو `wait()`.')],
        [raw('**#4**'), raw('`running → terminated`'), t('**Nonpreemptive**', '**غير استباقي (`Nonpreemptive`)**'), t('Process completes execution — CPU is free.', 'انتهت العملية تمامًا وأصبح المعالج فارغًا.')],
        [raw('**#2**'), raw('`running → ready`'), t('**Preemptive**', '**استباقي (`Preemptive`)**'), t('Interrupt / quantum expiry suspends a runnable process.', 'مقاطعة أو انتهاء الشريحة يوقف عملية قابلة للتشغيل.')],
        [raw('**#3**'), raw('`waiting → ready`'), t('**Preemptive**', '**استباقي (`Preemptive`)**'), t('Newly ready process may preempt the running process.', 'عملية أصبحت جاهزة قد تقاطع العملية الجارية.')],
      ],
    },
    points: [
      t(
        '**CPU–I/O burst cycle:** execution alternates CPU bursts and I/O bursts; most CPU bursts are short (I/O-bound). **Short-term scheduler** picks from the ready queue; **Dispatcher** transfers CPU control (switch context, switch to user mode, jump to PC). ==Dispatch latency== = time to stop one process and start another running.',
        '**دورة CPU–I/O:** يتناوب التنفيذ بين الـ CPU والـ I/O ومعظم الـ bursts قصيرة. يختار **Short-term scheduler** العملية، ويسلمها **Dispatcher** المعالج (تبديل السياق، وضع المستخدم، والقفز للـ PC). والـ ==Dispatch latency== هو زمن إيقاف عملية وتشغيل أخرى.',
      ),
    ],
    traps: [
      t(
        '==CRITICAL FORMULA TRAP:== `FirstStart − Arrival` equals Waiting Time **ONLY in nonpreemptive** schedules! In **SRTF and Round Robin**, `FirstStart − Arrival` is **Response Time**, NOT Waiting Time — always compute ==`Waiting = Finish − (Arrival + Burst)`==.',
        '==تنبيه حسابي مهم:== تساوي معادلة `FirstStart − Arrival` زمن الانتظار **في الجدولة غير الاستباقية فقط**! في **SRTF و Round Robin** تعطي **Response Time** لا Waiting Time — احسب دائمًا ==`Waiting = Finish − (Arrival + Burst)`==.',
      ),
    ],
  },
  {
    id: 'c6-algorithms-matrix',
    title: '7 CPU Scheduling Algorithms — Master Matrix',
    titleAr: 'المصفوفة الشاملة لخوارزميات الجدولة الـ 7',
    subtitle: 'Preemption · Selection rule & tie-break · Key strength · Pitfall',
    subtitleAr: 'مقارنة شاملة لكل خوارزميات الجدولة وقواعد التعادل ونقاط الحذر',
    span: 'full',
    tone: 'amber',
    table: {
      headers: [
        t('Algorithm', 'الخوارزمية'),
        t('Preemptive?', 'استباقية؟'),
        t('Rule & Tie-Break', 'القاعدة وكسر التعادل'),
        t('Key Strength', 'الميزة الأساسية'),
        t('Key Pitfall', 'نقطة الحذر'),
      ],
      rows: [
        [
          raw('**FCFS**'),
          t('No', 'لا'),
          t('FIFO arrival order', 'ترتيب الوصول (`FIFO`)'),
          t('Simple; zero starvation', 'بسيطة وخالية من الـ starvation'),
          t('==Convoy effect== (short stuck behind long) — **NEVER starvation**.', '==Convoy effect== (القصير خلف الطويل) — **لا تسبب starvation أبدًا**.'),
        ],
        [
          raw('**SJF**'),
          t('No', 'لا'),
          t('Shortest next CPU burst; FCFS tie', 'أقصر CPU burst قادم؛ التعادل بـ FCFS'),
          t('==Optimal== min avg WT (nonpreemptive)', '==المثلى== لأقل متوسط WT غير استباقي'),
          t('Next burst unknown (ask user or predict); **long jobs can starve**.', 'الـ burst القادم مجهول؛ **والعمليات الطويلة قد تتعرض للـ starvation**.'),
        ],
        [
          raw('**SRTF**'),
          t('Yes', 'نعم'),
          t('Shortest ==remaining== burst; strict `<` only', 'أقصر زمن ==متبقٍ==؛ مقاطعة عند `<` فقط'),
          t('==Optimal== min avg WT overall', '==المثلى== لأقل متوسط WT إجمالًا'),
          t('==Strict `<`:== `new_burst == remaining` does **NOT** preempt; no convoy effect.', '==شرط `<` الصارم:== عند التساوي **لا تحدث مقاطعة**؛ ولا تسبب convoy effect.'),
        ],
        [
          raw('**Priority**'),
          t('Both', 'الاثنان'),
          t('Highest priority (default: smallest `#`)', 'أعلى أولوية (الافتراضي: أصغر رقم)'),
          t('Models urgency; SJF = inverse predicted burst (`1 / τ`)', 'تعبّر عن الأهمية؛ و `SJF` هي معكوس الـ burst المتوقع'),
          t('**Starvation** of low priority → cured by ==Aging==.', 'تسبب **Starvation** للأولوية المنخفضة — يُعالج بـ ==Aging==.'),
        ],
        [
          raw('**Round Robin (RR)**'),
          t('Yes (`q`)', 'نعم (`q`)'),
          t('FIFO + quantum `q` (10–100 ms); expired → tail of ready queue', 'FIFO مع شريحة `q` (10–100 ms)؛ عند الانتهاء تعود لآخر الطابور'),
          t('Best ==response time==; built for time-sharing', 'أفضل ==response time== ومصممة للمشاركة الزمنية'),
          t('Large `q → FCFS`; small `q` cuts efficiency; state same-`t` tie rule.', 'كِبر `q` يحولها لـ **FCFS**؛ صِغر `q` يخفض الكفاءة؛ اذكر قاعدة التعادل.'),
        ],
        [
          raw('**MLQ**'),
          t('Fixed / slice', 'ثابت / حصص'),
          t('**Permanent** queues (memory, priority, type): FG = RR, BG = FCFS', 'طوابير **دائمة** (الذاكرة، الأولوية، النوع): أمامي RR وخلفي FCFS'),
          t('Clean class separation; smaller `q` top, larger `q` bottom', 'فصل واضح للفئات؛ `q` أصغر للأعلى و `q` أكبر للأدنى'),
          t('Fixed priority between queues can ==starve== lower queues (or `80/20` time slice).', 'الأولوية الثابتة قد تسبب ==starvation== (أو تقسيم زمني `80/20`).'),
        ],
        [
          raw('**MLFQ**'),
          t('Yes', 'نعم'),
          t('Processes **move between queues** (`Q0: RR 8 → Q1: RR 16 → Q2: FCFS`)', 'تنتقل العمليات **بين الطوابير** (`Q0: RR 8 → Q1: RR 16 → Q2: FCFS`)'),
          t('Auto-favors short/I/O-bound; implements ==aging==', 'تميّز المهام القصيرة تلقائيًا وتنفّذ الـ ==aging=='),
          t('Most general & complex (5 tuning parameters).', 'الأعم والأكثر تعقيدًا في الضبط (5 معاملات).'),
        ],
      ],
    },
  },
  {
    id: 'c6-prediction-rr-bounds',
    title: 'Burst Prediction & Round-Robin Sizing',
    titleAr: 'تقدير الـ Burst وضبط شريحة Round Robin',
    subtitle: 'Exponential averaging · Occurrence count · Quantum limits',
    subtitleAr: 'المتوسط الأسي · عدد الشرائح · حدود زمن الانتظار في RR',
    span: 'half',
    tone: 'violet',
    formulas: [
      {
        expr: 'τ(n+1) = α · t(n) + (1 − α) · τ(n)',
        label: t('Exponential averaging (next burst prediction)', 'المتوسط الأسي لتقدير الـ CPU burst القادم'),
        note: t('`α = 0` → `τ(n)` (ignores recent) · `α = 1` → `t(n)` (last burst only) · common `α = ½`', '`α = 0` يتجاهل الحديث · `α = 1` آخر burst فقط · الشائع `α = ½`'),
      },
      {
        expr: 'Occurrences = ⌈Bi / q⌉   |   Max Wait ≤ (n − 1) · q',
        label: t('RR slices per process (`⌈Bi / q⌉`) and max wait bound (`1/n` CPU share)', 'عدد شرائح كل عملية (`⌈Bi / q⌉`) وحد الانتظار الأقصى (`1/n` من المعالج)'),
      },
    ],
    points: [
      t(
        '**Quantum `q` sizing:** `q` too **large** → degenerates into **FCFS** (`RR(∞) = FCFS`). Decreasing `q` too far → excessive **context-switch overhead** (**decreases** efficiency). Rule of thumb: ==80% of CPU bursts should be shorter than `q`==.',
        '**ضبط قيمة `q`:** كِبر `q` يحولها إلى **FCFS**؛ وتقليل `q` بإفراط يرفع **overhead تبديل السياق** و**يخفض** الكفاءة. القاعدة العملية: ==80% من الـ CPU bursts تكون أقصر من `q`==.',
      ),
      t(
        '**SJF vs RR trade-off:** RR has higher average turnaround than SJF, but significantly **better response time**.',
        '**المقارنة بين SJF و RR:** متوسط الـ turnaround في RR أعلى من SJF، لكنها أفضل بكثير في الـ **response time**.',
      ),
    ],
  },
  {
    id: 'c6-multiprocessor',
    title: 'Multiprocessor Scheduling & Load Balancing',
    titleAr: 'جدولة المعالجات المتعددة وتوزيع الحمل',
    subtitle: 'Load sharing · Homogeneous · SMP · Affinity · NUMA · Push vs Pull',
    subtitleAr: 'مشاركة الحمل · التجانس · SMP · الـ Affinity · NUMA · Push و Pull',
    span: 'half',
    tone: 'lime',
    points: [
      t(
        '**Load sharing & homogeneous processors:** multiple CPUs enable ==load sharing==; with **homogeneous processors**, any CPU can run any ready process. **Asymmetric (AMP)** uses one master CPU; **SMP** (most common) has self-scheduling CPUs with a common or private queue.',
        '**مشاركة الحمل والمعالجات المتجانسة:** تتيح المعالجات المتعددة ==load sharing==؛ ومع **homogeneous processors** يشغّل أي معالج أي عملية جاهزة. وفي **AMP** يدير master واحد الجدولة، أما **SMP** (الأشهر) فكل معالج يجدول نفسه من طابور مشترك أو طوابير خاصة.',
      ),
      t(
        '**Processor Affinity & NUMA:** keeps a process on the same CPU for warm cache. **Soft affinity** = OS tries; **Hard affinity** = strict CPU restriction (variations include **processor sets**). In **NUMA**, local memory access is fast and remote access is slow.',
        '**الـ Processor Affinity و NUMA:** إبقاء العملية على نفس المعالج لحفظ الـ cache. الـ **Soft** محاولة دون إلزام، والـ **Hard** تقييد صارم (ومن صوره **processor sets**). وفي **NUMA** الذاكرة المحلية سريعة والبعيدة بطيئة.',
      ),
      t(
        '**Load Balancing** (necessary only with **private per-CPU queues**): ==Push migration== periodically moves tasks off overloaded CPUs; ==Pull migration== has an idle CPU pull a waiting task from a busy CPU.',
        '**توزيع الحمل (`Load Balancing`)** — ضروري فقط مع **الطوابير الخاصة**: الـ ==Push migration== يدفع المهام دوريًا من المعالج المزدحم، والـ ==Pull migration== يسحب فيه المعالج الفارغ مهمة من معالج مشغول.',
      ),
    ],
    traps: [
      t(
        'Load balancing can **counteract processor affinity** (migrating invalidates warm cache), and is unnecessary with a single **common** ready queue.',
        'قد **يتعارض توزيع الحمل مع الـ processor affinity** (لأن النقل يفقد الـ cache الدافئ)، ولا نحتاجه مع طابور مشترك واحد.',
      ),
    ],
  },
  {
    id: 'c6-evaluation',
    title: '4 Algorithm Evaluation Methods & Little’s Law',
    titleAr: 'طرق تقييم الخوارزميات الـ 4 وقانون Little',
    subtitle: 'First define criteria · Then evaluate with one of four methods',
    subtitleAr: 'حدد المعايير أولًا ثم قيّم بإحدى الطرق الأربع مع قانون Little',
    span: 'full',
    tone: 'teal',
    formulas: [
      {
        expr: 'n = λ × W',
        label: t('**Little’s Formula** — valid in steady state for ==any== scheduling algorithm & arrival distribution', '**قانون Little** — صالح في حالة الاستقرار لأي ==خوارزمية جدولة وأي توزيع وصول=='),
        note: t('`n` = avg queue length · `λ` = avg arrival rate · `W` = avg waiting time', '`n` متوسط طول الطابور · `λ` معدل الوصول · `W` متوسط زمن الانتظار'),
      },
      {
        expr: 'W = n / λ     |     λ = n / W',
        label: t('Rearranged forms (verify matching time units)', 'الصور المعاد ترتيبها (تحقق من تطابق وحدات الزمن)'),
        note: t('Example: `n = 14`, `λ = 7/s` → `W = 14 / 7 = 2 s`', 'مثال: `n = 14` و `λ = 7/s` يعطي `W = 14 / 7 = 2 s`'),
      },
    ],
    table: {
      headers: [
        t('Method', 'الطريقة'),
        t('How It Works', 'آلية العمل'),
        t('Advantage', 'الميزة'),
        t('Disadvantage', 'العيب'),
      ],
      rows: [
        [
          raw('**1. Deterministic Modeling**'),
          t('Analytic calculation on one predetermined workload.', 'حساب تحليلي على workload محددة مسبقًا.'),
          t('Simple, fast, and yields **exact** numbers for direct comparison.', 'بسيطة وسريعة وتعطي أرقامًا **دقيقة** للمقارنة.'),
          t('Requires exact input; results apply ==only to that specific workload==.', 'تتطلب مدخلات دقيقة وتنطبق ==على تلك الحالة فقط==.'),
        ],
        [
          raw('**2. Queueing Models**'),
          t('Probabilistic server network (`Little’s Law`).', 'شبكة servers احتمالية (وقانون Little).'),
          t('Compares algorithms mathematically without coding or running them.', 'مقارنة رياضية دون برمجة أو تشغيل.'),
          t('Limited mathematically tractable distributions → often only ==approximations==.', 'توزيعات محدودة قابلة للتحليل الرياضي فنتائجها مجرد ==تقريبات==.'),
        ],
        [
          raw('**3. Simulation**'),
          t('Programmed model + clock variable driven by distributions or ==trace tapes==.', 'نموذج برمجي بمتغير ساعة يعمل بتوزيعات أو ==trace tapes==.'),
          t('**More accurate** than queueing; trace tapes compare algorithms on identical real inputs.', '**أدق** من نماذج الصفوف وتقارن على نفس المدخلات الحقيقية.'),
          t('Expensive in compute time & storage; more detail costs more CPU time; still a model.', 'مكلفة في الحساب والتخزين وتظل مجرد نموذج.'),
        ],
        [
          raw('**4. Implementation**'),
          t('Code the scheduler into a real OS and measure under live workloads.', 'برمجة الخوارزمية داخل نظام تشغيل حقيقي وقياسها واقعيًا.'),
          t('The ==only completely accurate== method; tunable via priority APIs.', 'الطريقة ==الوحيدة الدقيقة تمامًا== مع إمكانية الضبط بالـ APIs.'),
          t('**High cost and risk** (coding, OS changes, user reactions); shifting environment.', '**تكلفة ومخاطرة عالية** وتغيّر مستمر في بيئة الاستخدام.'),
        ],
      ],
    },
  },
]

export const chapter6HighYieldTraps: LText[] = [
  t(
    'Main scheduling objective = ==maximize CPU utilization==; **dispatch latency** = time to stop one process and start another running.',
    'الهدف الأساسي للجدولة هو ==أقصى استغلال للـ CPU==؛ والـ **dispatch latency** هو زمن إيقاف عملية وتشغيل أخرى.',
  ),
  t(
    '**Response time** stops at the ==first response== (not output); **throughput** is completed processes per time unit; **turnaround** is arrival to completion.',
    'ينتهي **Response time** عند ==أول استجابة== (لا المخرجات)؛ و**throughput** عدد العمليات المنتهية في وحدة الزمن؛ و**turnaround** من الوصول حتى الانتهاء.',
  ),
  t(
    'Decision points `#1 (running → waiting)` and `#4 (terminated)` are **nonpreemptive**; `#2 (running → ready)` and `#3 (waiting → ready)` are **preemptive**.',
    'نقطتا القرار `#1 (running → waiting)` و `#4 (terminated)` **nonpreemptive**؛ بينما `#2 (running → ready)` و `#3 (waiting → ready)` **preemptive**.',
  ),
  t(
    '**FCFS** suffers from ==convoy effect== and **never starves**; **SJF / SRTF** minimizes average waiting time (no convoy effect) but **can starve** long jobs.',
    'تعاني **FCFS** من ==convoy effect== ولا تسبب starvation؛ أما **SJF / SRTF** فتحقق أقل متوسط انتظار (بلا convoy effect) لكن قد تسبب starvation للطويلة.',
  ),
  t(
    'In **SRTF**, preempt ONLY when `new_burst < remaining_time` (==strict `<`==) — an equal tie does **not** preempt.',
    'في **SRTF** تحدث المقاطعة فقط عند `new_burst < remaining_time` (==أصغر تمامًا `<`==) — والتساوي لا يسبب مقاطعة.',
  ),
  t(
    '**Starvation** (indefinite blocking) is the problem → ==Aging== (gradually increasing priority) is the solution.',
    'الـ **Starvation** (الحرمان الدائم) هو المشكلة، وحله هو ==Aging== (رفع الأولوية تدريجيًا مع الزمن).',
  ),
  t(
    '**Round Robin** with large `q` becomes ==FCFS==; decreasing `q` too much **decreases efficiency**; check slices with `⌈Bi / q⌉` and state your same-`t` tie rule.',
    'تتحول **Round Robin** عند كِبر `q` إلى ==FCFS==؛ وتقليل `q` **يخفض الكفاءة**؛ تحقق من الشرائح بـ `⌈Bi / q⌉` واذكر قاعدة التعادل.',
  ),
  t(
    '**MLQ** has permanent queues (fixed priority can starve; smaller `q` top / larger `q` bottom); **MLFQ** moves processes dynamically; **SMP** private queues require ==load balancing==.',
    'في **MLQ** الطوابير دائمة (الأولوية الثابتة قد تسبب starvation)؛ وفي **MLFQ** تنتقل العمليات ديناميكيًا؛ وطوابير **SMP** الخاصة تحتاج ==load balancing==.',
  ),
]
