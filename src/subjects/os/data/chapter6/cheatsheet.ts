import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })
const raw = (en: string): LText => ({ en })

export const chapter6CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c6-formulas-basics',
    title: '5 Master Formulas, Dispatcher & Decision Points',
    titleAr: 'المعادلات الـ 5 الأساسية والـ Dispatcher ونقاط القرار',
    subtitle: 'Maximize Util & Throughput · Minimize TAT, WT & RT · 4 switching triggers',
    subtitleAr: 'تعظيم الاستغلال والإنتاجية · تقليل أزمنة التنفيذ والانتظار والاستجابة',
    span: 'full',
    tone: 'cyan',
    examBadge: '🔥 4/4 Finals · 11 Qs',
    formulas: [
      {
        expr: 'CPU Util = (Busy Time / Total Time) × 100%',
        label: t('**Maximize** CPU Utilization', '**تعظيم** استغلال الـ CPU'),
      },
      {
        expr: 'Throughput = Completed Processes / Total Time',
        label: t('**Maximize** Throughput', '**تعظيم** الإنتاجية (Throughput)'),
      },
      {
        expr: 'TAT = Finish − Arrival',
        label: t('**Minimize** Turnaround Time', '**تقليل** زمن الدورة الكلي (TAT)'),
      },
      {
        expr: 'WT = TAT − Burst = Finish − Arrival − Burst',
        label: t('**Minimize** Waiting Time', '**تقليل** زمن الانتظار (WT)'),
        note: t('Works for ALL algorithms (preemptive & nonpreemptive)', 'تشتغل مع كل الخوارزميات (preemptive / nonpreemptive)'),
      },
      {
        expr: 'RT = First Start − Arrival',
        label: t('**Minimize** Response Time', '**تقليل** زمن أول استجابة (RT)'),
        note: t('Ends at FIRST response, NOT full output', 'ينتهي عند أول رد مش عند اكتمال الـ output'),
      },
    ],
    table: {
      headers: ['Decision Point', 'Transition', 'Scheduling Mode', 'Why'],
      rows: [
        [raw('**#1**'), raw('`running → waiting`'), t('**Nonpreemptive**', '**غير استباقي (Nonpreemptive)**'), t('Process voluntarily yields CPU (I/O request or `wait()`).', 'الـ process تترك الـ CPU بنفسها لانتظار I/O أو `wait()`.')],
        [raw('**#4**'), raw('`running → terminated`'), t('**Nonpreemptive**', '**غير استباقي (Nonpreemptive)**'), t('Process finishes execution — no choice but to pick another.', 'الـ process انتهت تمامًا فلا مفر من اختيار غيرها.')],
        [raw('**#2**'), raw('`running → ready`'), t('**Preemptive**', '**استباقي (Preemptive)**'), t('Interrupt / time-slice expiry forces a runnable process off CPU.', 'انتهاء الـ quantum أو interrupt يسحب الـ CPU من process قابلة للتشغيل.')],
        [raw('**#3**'), raw('`waiting → ready`'), t('**Preemptive**', '**استباقي (Preemptive)**'), t('Newly ready process (higher priority / shorter burst) can preempt the running one.', 'عملية أصبحت جاهزة (بأولوية أعلى أو burst أقصر) تقدر تسحب الـ CPU من الجارية.')],
      ],
    },
    points: [
      t(
        '**CPU–I/O burst cycle:** execution alternates CPU bursts and I/O bursts; most bursts are short (I/O-bound). **Short-term scheduler** picks from ready queue; **Dispatcher** gives CPU control (switch context, switch to user mode, jump to PC). ==Dispatch latency== = time to stop one process and start another.',
        '**دورة CPU–I/O:** التنفيذ يتبادل بين الـ CPU والـ I/O وأغلب الـ bursts قصيرة. الـ **Short-term scheduler** يختار العملية، والـ **Dispatcher** يسلمها الـ CPU (تبديل السياق، الرجوع لـ user mode، والقفز للـ PC). والـ ==Dispatch latency== هو وقت إيقاف عملية وتشغيل الأخرى.',
      ),
    ],
    traps: [
      t(
        '==CRITICAL CALCULATION TRAP:== `FirstStart − Arrival` equals Waiting Time **ONLY in nonpreemptive** schedules! In **SRTF and Round Robin**, `FirstStart − Arrival` is **Response Time**, NOT Waiting Time — always calculate ==`WT = Finish − Arrival − Burst`==!',
        '==فخ حسابي قاتل:== قانون `FirstStart − Arrival` يساوي الـ Waiting Time **في الـ nonpreemptive بس**! في **SRTF / Round Robin** ده بيدّي **Response Time** مش Waiting Time — احسب دايمًا ==`WT = Finish − Arrival − Burst`==!',
      ),
    ],
  },
  {
    id: 'c6-algorithms-matrix',
    title: '7 CPU Scheduling Algorithms — Master Matrix',
    titleAr: 'المصفوفة الشاملة لخوارزميات الجدولة الـ 7',
    subtitle: 'Preemption · Selection rule & tie-break · Strength · Exam trap',
    subtitleAr: 'مقارنة شاملة لكل خوارزميات الجدولة وقواعد التعادل والأفخاخ',
    span: 'full',
    tone: 'amber',
    examBadge: '🔥 #1 Course Topic · 26 Qs',
    table: {
      headers: ['Algorithm', 'Preemptive?', 'Rule & Tie-Break', 'Key Strength', 'Exam Trap'],
      rows: [
        [
          raw('**FCFS**'),
          t('No', 'لا'),
          t('FIFO arrival order', 'ترتيب الوصول (FIFO)'),
          t('Simple; zero starvation', 'بسيط وبلا starvation'),
          t('==Convoy effect== (short stuck behind long) — **NEVER starvation**!', '==Convoy effect== (القصير يتعطل ورا الطويل) — **لا يسبب starvation أبدًا**!'),
        ],
        [
          raw('**SJF**'),
          t('No', 'لا'),
          t('Shortest next CPU burst; FCFS tie', 'أقصر CPU burst قادم؛ التعادل بـ FCFS'),
          t('==Optimal== min avg WT (nonpreemptive)', '==الأمثل== لأقل متوسط WT غير استباقي'),
          t('Next burst unknown (must predict); **long jobs can starve**.', 'الـ burst القادم مجهول؛ **والعمليات الطويلة قد تتعرض لـ starvation**.'),
        ],
        [
          raw('**SRTF**'),
          t('Yes', 'نعم'),
          t('Shortest ==remaining== burst; strict `<` only', 'أقصر زمن ==متبقي==؛ استبدال عند `<` فقط'),
          t('==Optimal== min avg WT overall', '==الأمثل== لأقل متوسط WT إجمالًا'),
          t('==Strict `<`:== `new_burst == remaining` does **NOT** preempt!', '==شرط `<` الصارم:== لو الجديد يساوي المتبقي **لا يحدث preemption**!'),
        ],
        [
          raw('**Priority**'),
          t('Both', 'الاثنان'),
          t('Highest priority (usually smallest # — verify exam note!)', 'أعلى أولوية (غالبًا أصغر رقم — راجع نص السؤال!)'),
          t('Models urgency; SJF = inverse predicted burst', 'يعبر عن الأهمية؛ والـ SJF حالة خاصة بمعكوس الـ burst'),
          t('**Starvation** of low priority → cured by ==Aging==.', 'يسبب **Starvation** للأولوية الأقل — يُعالج بـ ==Aging==.'),
        ],
        [
          raw('**Round Robin (RR)**'),
          t('Yes (`q`)', 'نعم (`q`)'),
          t('FIFO + quantum `q` (10–100 ms); expired → tail of ready queue', 'FIFO مع زمن `q` (10–100 ms)؛ عند الانتهاء ترجع لآخر الطابور'),
          t('Best ==response time==; built for time-sharing', 'أفضل ==response time== ومصمم للـ time-sharing'),
          t('Large `q → FCFS`; at same-`t` tie, ==state tie rule== (arrival-first vs preempted-first)!', 'لو `q` كبير يصبح **FCFS**؛ وعند تعادل نفس اللحظة ==اذكر قاعدة التعادل==!'),
        ],
        [
          raw('**MLQ**'),
          t('Fixed / slice', 'ثابت / حصص'),
          t('**Permanent** queues (by memory, priority, type): FG = RR, BG = FCFS', 'طوابير **ثابتة** (حسب الذاكرة أو الأولوية أو النوع): أمامي RR وخلفي FCFS'),
          t('Clean separation of process classes', 'فصل واضح لفئات العمليات'),
          t('Fixed priority between queues can ==starve== lower queues (or use 80/20 time slice).', 'الأولوية الثابتة بين الطوابير قد تسبب ==starvation== للخلفية (أو تقسيم 80/20).'),
        ],
        [
          raw('**MLFQ**'),
          t('Yes', 'نعم'),
          t('Processes **move between queues** (e.g., `Q0: RR 8 → Q1: RR 16 → Q2: FCFS`)', 'العمليات **تنتقل بين الطوابير** (مثل `Q0: RR 8 → Q1: RR 16 → Q2: FCFS`)'),
          t('Auto-favors I/O-bound; built-in ==aging== prevents starvation', 'يميز الـ I/O-bound تلقائيًا ويمنع الـ starvation بالـ ==aging=='),
          t('Most general & complex (5 tuning parameters: queues, algos, promote, demote, entry).', 'الأعم والأعقد في الضبط (5 معاملات تصميم).'),
        ],
      ],
    },
  },
  {
    id: 'c6-prediction-rr-bounds',
    title: 'Burst Prediction & Round-Robin Sizing',
    titleAr: 'توقع الـ Burst وضبط Quantum الـ Round Robin',
    subtitle: 'Exponential averaging · Quantum limits & trade-offs',
    subtitleAr: 'المتوسط الأسي لتوقع الـ burst · حدود زمن الانتظار في RR',
    span: 'half',
    tone: 'violet',
    formulas: [
      {
        expr: 'τ(n+1) = α · t(n) + (1 − α) · τ(n)',
        label: t('Exponential averaging (next burst prediction)', 'المتوسط الأسي لتوقع الـ CPU burst القادم'),
        note: t('`α = 0` → `τ(n)` (history only) · `α = 1` → `t(n)` (last burst only) · typical `α = ½`', '`α = 0` يعتمد على التاريخ فقط · `α = 1` آخر burst فقط · المعتاد `α = ½`'),
      },
      {
        expr: 'RR Max Wait ≤ (n − 1) · q',
        label: t('Each of `n` ready processes gets `1/n` CPU in chunks `≤ q`', 'كل عملية من `n` تأخذ `1/n` من الـ CPU في شرائح `≤ q`'),
      },
    ],
    points: [
      t(
        '**Quantum `q` sizing:** `q` too **large** → degenerates into **FCFS** (`RR(∞) = FCFS`). `q` too **small** → excessive **context-switch overhead**. Rule of thumb: ==80% of CPU bursts should be shorter than `q`==.',
        '**اختيار قيمة `q`:** لو `q` كبير جدًا يتحول لـ **FCFS**؛ ولو صغير جدًا يزود **overhead الـ context switches**. القاعدة العملية: ==80% من الـ CPU bursts تكون أقصر من `q`==.',
      ),
      t(
        '**SJF vs RR trade-off:** RR has higher (worse) average turnaround than SJF, but significantly **better response time**.',
        '**المقارنة بين SJF و RR:** الـ RR عنده turnaround أسوأ من الـ SJF، لكنه أفضل بكتير في الـ **response time**.',
      ),
    ],
  },
  {
    id: 'c6-multiprocessor',
    title: 'Multiprocessor Scheduling & Load Balancing',
    titleAr: 'جدولة المعالجات المتعددة وتوزيع الحمل',
    subtitle: 'SMP · Affinity · NUMA · Push vs Pull migration',
    subtitleAr: 'الـ SMP والـ Affinity والـ NUMA ونقل العمليات Push و Pull',
    span: 'half',
    tone: 'lime',
    examBadge: '4 Final Qs',
    points: [
      t(
        '**Asymmetric vs SMP:** Asymmetric uses **one master** processor for all scheduling decisions. **SMP (Symmetric Multiprocessing)** is the most common: each processor is **self-scheduling** from either a **common** ready queue or **private** per-CPU queues.',
        '**Asymmetric مقابل SMP:** في Asymmetric يوجد **master واحد** للجدولة. أما **SMP** (الأشهر) فكل معالج يجدول نفسه (**self-scheduling**) من طابور مشترك أو طوابير خاصة لكل معالج.',
      ),
      t(
        '**Processor Affinity:** keeps a process on the same CPU to preserve warm cache. **Soft affinity** = OS tries to keep it on the same CPU; **Hard affinity** = strictly restricts allowed CPUs (e.g., Linux **processor sets**). **NUMA:** local memory access is fast, remote memory is slow.',
        '**الـ Processor Affinity:** إبقاء الـ process على نفس الـ CPU للحفاظ على الـ cache. الـ **Soft** محاولة من النظام، والـ **Hard** إلزام صارم (عبر **processor sets**). وفي **NUMA** الذاكرة المحلية أسرع من البعيدة.',
      ),
      t(
        '**Load Balancing** (needed specifically with **private per-CPU queues**): ==Push migration== periodically checks load and moves tasks from an overloaded CPU to a less busy one; ==Pull migration== happens when an idle CPU pulls a waiting task from a busy CPU.',
        '**توزيع الحمل (Load Balancing)** — ضروري مع **الطوابير الخاصة لكل CPU**: الـ ==Push migration== ينقل المهام دوريًا من المعالج المضغوط للأخف؛ والـ ==Pull migration== المعالج الفارغ يسحب مهمة من معالج مشغول.',
      ),
    ],
    traps: [
      t(
        'Load balancing can **counteract processor affinity** (moving a task invalidates its warm cache), and is unnecessary when all CPUs pull from one **common** ready queue.',
        'توزيع الحمل قد **يتعارض مع الـ processor affinity** (لأن نقل الـ process يضيع الـ cache الدافئ)، ولا نحتاجه لو كل المعالجات تسحب من طابور مشترك واحد.',
      ),
    ],
  },
  {
    id: 'c6-evaluation',
    title: '4 Algorithm Evaluation Methods & Little’s Law',
    titleAr: 'طرق تقييم الخوارزميات الـ 4 وقانون Little',
    subtitle: 'First define criteria · Then evaluate with one of four methods',
    subtitleAr: 'قالب إجابة الـ 10 درجات في الفاينل مع قانون Little',
    span: 'full',
    tone: 'teal',
    examBadge: '📝 10-Mark Essay · 2/4 Finals',
    formulas: [
      {
        expr: 'n = λ × W',
        label: t('**Little’s Formula** — valid for ==any== scheduling algorithm & arrival distribution', '**قانون Little** — صالح لأي ==خوارزمية جدولة وأي توزيع وصول=='),
        note: t('`n` = avg queue length · `λ` = avg arrival rate · `W` = avg waiting time', '`n` متوسط طول الطابور · `λ` معدل الوصول · `W` متوسط زمن الانتظار'),
      },
      {
        expr: 'W = n / λ     |     λ = n / W',
        label: t('Rearranged forms (always verify matching time units!)', 'الصور المعاد ترتيبها (تأكد دايمًا من تطابق وحدات الزمن!)'),
        note: t('Example: `n = 14`, `λ = 7/s` → `W = 14 / 7 = 2 s`', 'مثال: لو `n = 14` و`λ = 7/s` فـ `W = 14 / 7 = 2 s`'),
      },
    ],
    table: {
      headers: ['Method', 'How It Works', 'Key Advantage (Pro)', 'Key Limitation (Con)'],
      rows: [
        [
          raw('**1. Deterministic Modeling**'),
          t('Evaluates algorithms analytically on a fixed predetermined workload.', 'يحسب أداء الخوارزميات تحليليًا على workload ثابتة ومحددة مسبقًا.'),
          t('Simple, fast, and yields **exact** numbers for direct comparison.', 'بسيط وسريع ويعطي أرقامًا **دقيقة** للمقارنة.'),
          t('Results apply ==only to that specific workload== — cannot generalize.', 'النتائج تخص ==تلك الـ workload فقط== ولا يمكن تعميمها.'),
        ],
        [
          raw('**2. Queueing Models**'),
          t('Models CPU & I/O as queues using arrival/service probability distributions (`Little’s Law`).', 'يمثل الـ CPU والـ I/O كطوابير بتوزيعات احتمالية (وقانون Little).'),
          t('No need to code or run the scheduler; compares systems mathematically.', 'لا يحتاج برمجة أو تشغيل حقيقي؛ مقارنة رياضية سريعة.'),
          t('Handles limited distributions & independent assumptions → often only ==approximations==.', 'توزيعات محدودة وافتراضات مثالية فنتائجه مجرد ==تقريبات==.'),
        ],
        [
          raw('**3. Simulation**'),
          t('Programs a software model of the system driven by random distributions or real ==trace tapes==.', 'يبني محاكاة برمجية للنظام باستخدام توزيعات عشوائية أو ==trace tapes== حقيقية.'),
          t('Much **more accurate** than queueing models; trace tapes compare algorithms on identical real inputs.', '**أدق** من نماذج الطوابير، والـ trace tapes تقارن الخوارزميات على نفس المدخلات الحقيقية.'),
          t('Expensive to design/code, slow to run (hours of CPU time), and trace tapes need huge storage.', 'مكلفة في البرمجة وبطيئة في التشغيل، والـ trace tapes تحتاج مساحة تخزين ضخمة.'),
        ],
        [
          raw('**4. Implementation**'),
          t('Codes the actual scheduler into a real OS and measures performance in production.', 'يبرمج الخوارزمية فعليًا داخل نظام تشغيل حقيقي ويقيس أداءها الواقعي.'),
          t('==Completely accurate== — evaluates the algorithm under real operating conditions.', '==دقة كاملة 100%== تحت ظروف التشغيل الحقيقية.'),
          t('**High cost and risk** to code & deploy; user behavior and environment keep changing.', '**تكلفة ومخاطرة عالية** في التطوير والتعديل؛ وسلوك المستخدمين والبيئة متغيران.'),
        ],
      ],
    },
  },
]

export const chapter6HighYieldTraps: LText[] = [
  t(
    'Main scheduling objective = ==maximize CPU utilization==; **dispatch latency** = time to stop one process and start running another.',
    'الهدف الأساسي للجدولة هو ==أقصى استغلال للـ CPU==؛ والـ **dispatch latency** هو وقت إيقاف عملية وتشغيل الأخرى.',
  ),
  t(
    '**Response time** stops at the ==first response== (not full output); **turnaround time** runs from arrival to final completion.',
    'الـ **Response time** ينتهي عند ==أول استجابة== (مش اكتمال المخرجات)؛ بينما الـ **turnaround** من الوصول حتى الانتهاء الكامل.',
  ),
  t(
    'Decision points `#1 (run → wait)` and `#4 (terminate)` are **nonpreemptive**; `#2 (run → ready)` and `#3 (wait → ready)` are **preemptive**.',
    'نقطتا القرار `#1 (run → wait)` و`#4 (terminate)` **nonpreemptive**؛ بينما `#2 (run → ready)` و`#3 (wait → ready)` **preemptive**.',
  ),
  t(
    '**FCFS** suffers from ==convoy effect== and **never starves**; **SJF / SRTF** minimizes avg waiting time but **can starve** long jobs.',
    'خوارزمية **FCFS** فيها ==convoy effect== ولا تسبب starvation أبدًا؛ أما **SJF / SRTF** فالأمثل لمتوسط الانتظار لكن قد تسبب starvation للعمليات الطويلة.',
  ),
  t(
    'In **SRTF**, preempt ONLY when `new_burst < remaining_time` (==strict `<`==) — an equal tie does **not** preempt.',
    'في **SRTF** يحدث الاستبدال فقط عند `new_burst < remaining_time` (==أصغر تمامًا `<`==) — والتساوي لا يسبب preemption.',
  ),
  t(
    '**Starvation** (indefinite blocking) is the problem → ==Aging== (gradually increasing priority) is the solution.',
    'الـ **Starvation** (الحرمان الدائم) هو المشكلة، وحله هو ==Aging== (رفع الأولوية تدريجيًا مع الوقت).',
  ),
  t(
    '**Round Robin** with very large `q` becomes ==FCFS== (`RR(∞) = FCFS`); when arrival & preemption tie at the same `t`, **state your tie rule**.',
    'في **Round Robin** لو `q` كبير جدًا تتحول لـ ==FCFS==؛ وعند تزامن وصول جديد مع انتهاء quantum في نفس اللحظة، **اذكر قاعدة التعادل**.',
  ),
  t(
    '**MLQ** has permanent queues (fixed priority can starve background); **MLFQ** moves processes dynamically; **SMP** private queues require ==load balancing==.',
    'في **MLQ** الطوابير ثابتة وقد تسبب starvation؛ وفي **MLFQ** العمليات تتنقل ديناميكيًا؛ وفي **SMP** الطوابير الخاصة تحتاج ==load balancing==.',
  ),
]
