import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

const workload = [
  { id: 'P1', arrival: 0, burst: 10 },
  { id: 'P2', arrival: 0, burst: 29 },
  { id: 'P3', arrival: 0, burst: 3 },
  { id: 'P4', arrival: 0, burst: 7 },
  { id: 'P5', arrival: 0, burst: 12 },
]

/** Algorithm evaluation (deterministic, queueing + Little's law, simulation, implementation) and the multi-algorithm lab. */
export const evaluation: Section = {
  id: 'c6-evaluation',
  chapterId: 'chapter-6',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Evaluating Scheduling Algorithms & Multi-Algorithm Lab',
  shortTitle: 'Evaluation & Lab',
  tldr: t(
    'Selecting a CPU-scheduling algorithm starts by **defining the criteria**, then comparing candidates with four methods: **Deterministic modeling** (exact on one fixed workload), **Queueing models** (probabilistic server network & Little’s law `n = λ × W`), **Simulation** (programmed model + trace tapes), and **Implementation** (the ==only completely accurate== method, at high cost and risk).',
    'يبدأ اختيار خوارزمية جدولة المعالج بـ **تحديد المعايير أولًا**، ثم تقييم المرشحين بإحدى الأربع طرق: **Deterministic modeling** (دقيقة لحالة ثابتة واحدة)، و **Queueing models** (شبكة servers احتمالية وقانون Little `n = λ × W`)، و **Simulation** (نموذج برمجي مع `trace tapes`)، و **Implementation** (الطريقة ==الوحيدة الدقيقة تمامًا== لكن بتكلفة ومخاطرة عالية).',
  ),
  summary: t(
    'How to select a scheduling algorithm for an operating system: define selection criteria first, then evaluate candidate algorithms via deterministic modeling, queueing models (with Little’s formula), simulation (with trace tapes), or live implementation — paired with the full multi-algorithm scheduling lab.',
    'كيفية اختيار خوارزمية جدولة لنظام تشغيل: تحديد المعايير أولًا، ثم تقييم الخوارزميات عبر النمذجة الحتمية، ونماذج الصفوف (قانون Little)، والمحاكاة (`trace tapes`)، والتنفيذ الفعلي — مع معمل الجدولة المتكامل لجميع الخوارزميات.',
  ),
  estimatedMinutes: 16,
  quizId: 'quiz-c6-evaluation',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Selecting a CPU-scheduling algorithm for a particular OS is difficult because many algorithms exist, each with its own parameters. ==First define the criteria== (for example: maximize CPU utilization subject to response time `< 1 s`), ==then evaluate== candidate algorithms using one of four methods.',
        'يُعد اختيار خوارزمية جدولة لنظام تشغيل أمرًا صعبًا لتعدد الخوارزميات ومعاملاتها. لذلك ==نحدد المعايير أولًا== (مثل تعظيم استغلال الـ CPU مع بقاء زمن الاستجابة أقل من ثانية)، ==ثم نقيّم== الخوارزميات بإحدى الأربع طرق التالية.',
      ),
    },
    {
      kind: 'cards',
      columns: 4,
      items: [
        { icon: 'list', tag: 'method 1', title: 'Deterministic modeling', body: t('Analytic evaluation on one fixed workload.', 'تقييم تحليلي دقيق على workload واحدة ثابتة.'), tone: 'cyan' },
        { icon: 'network', tag: 'method 2', title: 'Queueing models', body: t('Probabilistic server network & Little’s law.', 'شبكة servers احتمالية وقانون Little.'), tone: 'violet' },
        { icon: 'refresh', tag: 'method 3', title: 'Simulation', body: t('Programmed model + random/trace-tape input.', 'نموذج برمجي يُشغَّل بتوزيعات أو trace tapes.'), tone: 'teal' },
        { icon: 'server', tag: 'method 4', title: 'Implementation', body: t('Code into a real OS and measure live.', 'برمجة داخل OS حقيقي وقياس الأداء الفعلي.'), tone: 'amber' },
      ],
    },

    part(
      t('1 · Deterministic modeling', '1 · النمذجة الحتمية (Deterministic Modeling)'),
      t('Analytic evaluation on a particular predetermined workload.', 'تقييم تحليلي مباشر على workload محددة ومعروفة مسبقًا.'),
    ),
    {
      kind: 'definition',
      term: 'Deterministic modeling',
      definition: t(
        'A type of ==analytic evaluation== that takes a **particular predetermined workload** and defines the exact performance of each algorithm for that workload.',
        'نوع من الـ ==analytic evaluation== يأخذ **workload محددة ومعروفة مسبقًا** ويحسب الأداء الدقيق لكل خوارزمية عليها.',
      ),
      trap: t(
        'Deterministic modeling evaluates **one exact, fixed workload** — NOT probability distributions (probabilistic burst and arrival distributions belong to **queueing models**).',
        'تعتمد النمذجة الحتمية على **workload واحدة ثابتة ومعروفة بدقة** — لا على توزيعات احتمالية (فالتوزيعات الاحتمالية تخص **queueing models**).',
      ),
    },
    {
      kind: 'gantt',
      title: t('Five-process workload at `t = 0` — FCFS', 'مجموعة من 5 عمليات عند `t = 0` — خوارزمية FCFS'),
      algorithm: 'fcfs',
      processes: workload,
      caption: t('Average waiting time = **28 ms**.', 'متوسط زمن الانتظار = **28 ms**.'),
    },
    {
      kind: 'gantt',
      title: t('Same workload — non-preemptive SJF', 'نفس المجموعة — خوارزمية SJF غير الاستباقية'),
      algorithm: 'sjf',
      processes: workload,
      caption: t('Average waiting time = **13 ms** — less than half of FCFS.', 'متوسط زمن الانتظار = **13 ms** — أقل من نصف FCFS.'),
    },
    {
      kind: 'gantt',
      title: t('Same workload — RR with `q = 10`', 'نفس المجموعة — خوارزمية RR بقيمة `q = 10`'),
      algorithm: 'rr',
      quantum: 10,
      processes: workload,
      caption: t('Average waiting time = **23 ms**. Simple and fast, but requires exact input numbers and applies only to that workload.', 'متوسط زمن الانتظار = **23 ms**. بسيطة وسريعة، لكنها تتطلب أرقامًا دقيقة وتنطبق على هذه الحالة فقط.'),
    },

    part(
      t('2 · Queueing models & Little’s formula', '2 · نماذج الصفوف وقانون Little'),
      t('Model arrivals and CPU/I/O bursts probabilistically as a network of servers.', 'تمثيل الوصول وأطوال الـ bursts احتماليًا كشبكة من الـ servers.'),
    ),
    {
      kind: 'lead',
      text: t(
        'Normally there is no static set of processes to use for deterministic modeling. **Queueing-network analysis** measures or estimates CPU and I/O burst distributions probabilistically (commonly **exponential**, described by their mean) and models the computer as a **network of servers**, each with a queue of waiting processes. Knowing arrival and service rates yields utilization, average queue length, and average waiting time.',
        'لا تتوفر عادةً مجموعة عمليات ثابتة للنمذجة الحتمية؛ لذا تصف **نماذج الصفوف (`Queueing models`)** معدلات الوصول وفترات الـ CPU والـ I/O احتماليًا (غالبًا توزيع **exponential** يُعرَّف بمتوسطه)، وتمثّل الكمبيوتر كـ **شبكة من الـ servers** لكل منها طابور انتظار، لنحسب منها الاستغلال ومتوسط طول الطابور ومتوسط الانتظار.',
      ),
    },
    {
      kind: 'formula',
      title: t('Little’s formula (all three forms)', 'قانون Little (بصوره الثلاث)'),
      formulas: [
        {
          expr: 'n = λ × W',
          label: t('Average queue length (`n`) = average arrival rate (`λ`) × average wait (`W`)', 'متوسط طول الطابور (`n`) = متوسط معدل الوصول (`λ`) × متوسط الانتظار (`W`)'),
          note: t('In steady state, processes leaving the queue must equal processes arriving.', 'في حالة الاستقرار (`steady state`) يتساوى معدل المغادرة مع معدل الوصول.'),
        },
        {
          expr: 'W = n / λ',
          label: t('Average waiting time in the queue', 'متوسط زمن الانتظار في الطابور'),
          note: t('Worked example: `λ = 7 proc/s`, `n = 14 processes` → `W = 14 / 7 = 2 seconds`.', 'مثال: `λ = 7 proc/s` و `n = 14` يعطي `W = 14 / 7 = 2 s`.'),
        },
        {
          expr: 'λ = n / W',
          label: t('Average arrival rate into the queue', 'متوسط معدل وصول العمليات إلى الطابور'),
        },
      ],
      trap: t(
        'Little’s formula is valid in steady state for ==ANY scheduling algorithm== and ==ANY arrival distribution== — not just FCFS.',
        'يصح قانون Little في حالة الاستقرار مع ==أي خوارزمية جدولة== ومع ==أي توزيع وصول== — وليس مع FCFS فقط.',
      ),
    },

    part(
      t('3 · Simulation & 4 · Implementation', '3 · المحاكاة و 4 · التنفيذ الفعلي'),
      t('From programmed models driven by trace tapes to live OS measurement.', 'من النماذج البرمجية المعتمدة على الـ trace tapes إلى القياس المباشر داخل نظام تشغيل حقيقي.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        { icon: 'boxes', title: 'Programmed model', body: t('Queueing analysis is limited because complex distributions must be simplified to remain **mathematically tractable**. **Simulation** programs a model of the system with data structures and a **clock variable**.', 'تتقيد نماذج الصفوف بضرورة بقاء التوزيعات **قابلة للتحليل الرياضي**؛ لذا تبني **المحاكاة (`Simulation`)** نموذجًا برمجيًا بهياكل بيانات و**متغير ساعة (`clock`)**.'), tone: 'cyan' },
        { icon: 'database', title: 'Simulation inputs', body: t('Driven by a **random-number generator** (according to probabilities), **mathematical or empirical distributions**, or **trace tapes** recording real event sequences (`CPU 10, I/O 213, CPU 12, I/O 112, CPU 2, I/O 147, CPU 173`).', 'تُغذَّى بـ **مولّد أرقام عشوائية** وفق احتمالات، أو توزيعات **رياضية أو تجريبية**، أو **trace tapes** تسجّل تسلسل أحداث حقيقية (`CPU 10, I/O 213, CPU 12, I/O 112, CPU 2, I/O 147, CPU 173`).'), tone: 'violet' },
        { icon: 'server', title: 'Implementation', body: t('The ==only completely accurate== method: code the scheduler into a real OS and test under real workloads. High coding cost, user-reaction risk, and shifting environments — eased by tunable schedulers and APIs letting **system managers** modify process or thread priorities.', 'الطريقة ==الوحيدة الدقيقة تمامًا==: برمجة الخوارزمية داخل نظام تشغيل حقيقي وقياسها. تكلفتها ومخاطرتها عالية والبيئة تتغير — وتخفّفها الأنظمة المرنة وواجهات API التي تتيح لمديري النظام تعديل أولويات العمليات أو الخيوط.'), tone: 'amber' },
      ],
    },
    {
      kind: 'visual',
      id: 'evaluation-workbench',
      title: t('Interactive workbench: Little’s formula & simulation spectrum', 'ورشة التقييم التفاعلية: قانون Little ومقياس طرق التقييم'),
      caption: t(
        'Adjust `λ`, `n`, and `W` in Little’s formula (`n = λ × W`), then inspect the recorded trace-tape replay and the accuracy-vs-cost trade-off across all four methods.',
        'عدّل `λ` و `n` و `W` في قانون Little (`n = λ × W`)، ثم استعرض تشغيل الـ `trace tape` ومقارنة الدقة مقابل التكلفة للطرق الأربع.',
      ),
    },
    {
      kind: 'table',
      caption: t('Comparison of the four CPU-scheduling evaluation methods', 'مقارنة شاملة لطرق تقييم خوارزميات الجدولة الأربع'),
      headers: [
        t('Method', 'الطريقة'),
        t('How it works', 'آلية العمل'),
        t('Advantages', 'المميزات'),
        t('Disadvantages', 'العيوب'),
      ],
      rows: [
        [
          t('**1. Deterministic modeling**', '**1. النمذجة الحتمية**'),
          t('Analytic calculation (Gantt charts) on one predetermined workload.', 'حساب تحليلي (مخططات Gantt) على workload محددة مسبقًا.'),
          t('==Simple and fast==; yields exact numbers that are easy to compare across algorithms.', '==بسيطة وسريعة== وتعطي أرقامًا دقيقة سهلة المقارنة.'),
          t('Requires **exact input numbers**; answers apply **only to that specific workload**.', 'تتطلب **أرقام مدخلات دقيقة**، وتنطبق نتائجها **على تلك الحالة فقط**.'),
        ],
        [
          t('**2. Queueing models**', '**2. نماذج الصفوف**'),
          t('Probabilistic arrival & burst distributions; server network; Little’s `n = λ × W`.', 'توزيعات احتمالية للوصول والـ bursts؛ شبكة servers؛ وقانون Little `n = λ × W`.'),
          t('Compares algorithms mathematically **without coding or running** them; Little’s law is general.', 'تقارن الخوارزميات رياضيًا **دون برمجة أو تشغيل**؛ وقانون Little عام.'),
          t('Only **approximations**; realistic algorithms/distributions are hard to analyze and often simplified unrealistically.', 'نتائج **تقريبية فقط**؛ وتحليل الخوارزميات المعقدة رياضيًا صعب وغالبًا يعتمد تبسيطات غير واقعية.'),
        ],
        [
          t('**3. Simulation**', '**3. المحاكاة**'),
          t('Programmed system model with clock variable driven by distributions or **trace tapes**.', 'نموذج برمجي بمتغير ساعة يعمل بتوزيعات أو **trace tapes** حقيقية.'),
          t('==More accurate== than queueing models; trace tapes compare algorithms fairly on the **same real input**.', '==أكثر دقة== من نماذج الصفوف؛ وتتيح الـ `trace tapes` مقارنة عادلة على **نفس المدخل الحقيقي**.'),
          t('**Expensive** in computation and storage; more detail yields higher accuracy but requires more computer time; still only a model.', '**مكلفة** في وقت الحساب ومساحة التخزين؛ وكلما زادت التفاصيل زاد الوقت المطلوب وتظل نموذجًا.'),
        ],
        [
          t('**4. Implementation**', '**4. التنفيذ الفعلي**'),
          t('Code the scheduler into a real OS and evaluate it in production.', 'برمجة الخوارزمية داخل نظام تشغيل حقيقي وتقييمها تحت حمل فعلي.'),
          t('The ==only completely accurate== method; flexible APIs allow site-specific tuning.', 'الطريقة ==الوحيدة الدقيقة تمامًا==؛ ويمكن ضبطها عبر واجهات API مرنة.'),
          t('**High cost and high risk** (coding, OS modification, user reaction); **environment changes** over time.', '**تكلفة ومخاطرة عالية** (برمجة وتعديل النظام وردود فعل المستخدمين)؛ **والبيئة تتغير** بمرور الوقت.'),
        ],
      ],
      trap: t(
        'Always open any comparison of evaluation methods with the first step: **define the selection criteria, then evaluate candidate algorithms using these four methods**.',
        'ابدأ أي مقارنة بين طرق التقييم بالخطوة الأولى: **تحديد معايير الاختيار أولًا، ثم تقييم الخوارزميات بالطرق الأربع**.',
      ),
    },

    part(
      t('Multi-algorithm scheduling lab', 'معمل الجدولة متعدد الخوارزميات'),
      t('Compare FCFS, SJF, SRTF, Priority, and Round Robin side by side on any workload.', 'قارن خوارزميات FCFS و SJF و SRTF و Priority و Round Robin جنبًا إلى جنب على أي مجموعة عمليات.'),
    ),
    {
      kind: 'visual',
      id: 'scheduling-lab',
      title: t('Full multi-algorithm scheduling lab', 'معمل الجدولة الكامل لجميع الخوارزميات'),
      caption: t(
        'Step through any algorithm individually or click **Compare all** to see synchronized Gantt charts, waiting/turnaround/response averages, CPU utilization, and context-switch counts together.',
        'تتبّع أي خوارزمية منفردة أو اضغط **Compare all** لعرض مخططات Gantt المتوازية ومتوسطات الانتظار والدورة والاستجابة واستغلال المعالج معًا.',
      ),
    },
    {
      kind: 'checklist',
      title: t('Verification checklist for every scheduling calculation', 'قائمة تحقق سريعة لأي مسألة جدولة'),
      items: [
        t('At every decision point, only processes with `arrival ≤ t` were considered.', 'عند كل نقطة قرار، أُدرجت العمليات التي وصلت فقط (`arrival ≤ t`).'),
        t('Preemptive algorithms re-checked at every arrival (SRTF using strict `<` on remaining time).', 'في الخوارزميات الاستباقية أُعيد الفحص عند كل وصول (و `SRTF` بشرط `<` الصارم على المتبقي).'),
        t('Ties broken by arrival order (FCFS); RR same-instant tie rule stated clearly.', 'كُسر التعادل بأسبقية الوصول (`FCFS`)، وحُدّدت قاعدة تعادل نفس اللحظة في `RR`.'),
        t('Every slice boundary is labelled; RR occurrence count checked with `⌈Bi / q⌉`.', 'كُتبت جميع حدود الشرائح، وتم التحقق من عدد شرائح RR عبر `⌈Bi / q⌉`.'),
        t('Computed `Turnaround = F − A` and `Waiting = F − (A + B)`; zero negative waiting times.', 'حُسب `Turnaround = F − A` و `Waiting = F − (A + B)` دون أي قيمة سالبة.'),
        t('On the same workload, the algorithm with minimum average WT **always** has minimum average TAT too (total burst is constant).', 'على نفس الـ workload، الخوارزمية صاحبة أقل متوسط `WT` هي **دائمًا** صاحبة أقل متوسط `TAT` لثبات مجموع الـ bursts.'),
      ],
    },
    {
      kind: 'recap',
      items: [
        t('First define the **selection criteria**, then evaluate candidates using the four methods.', 'ابدأ بتحديد **معايير الاختيار**، ثم قيّم الخوارزميات المرشحة بالطرق الأربع.'),
        t('Deterministic modeling: one fixed workload, exact numbers (`FCFS 28`, `SJF 13`, `RR(10) 23 ms`), limited generalization.', 'النمذجة الحتمية: workload ثابتة وأرقام دقيقة (`FCFS 28` و `SJF 13` و `RR(10) 23 ms`)، لكنها لا تُعمَّم.'),
        t('Queueing models: probabilistic server network; Little’s formula `n = λ × W` (`14 / 7 = 2 s`) holds for any algorithm and arrival distribution.', 'نماذج الصفوف: شبكة servers احتمالية؛ وقانون Little `n = λ × W` يصح لأي خوارزمية وأي توزيع وصول.'),
        t('Simulation: programmed model + clock variable + random/empirical/**trace-tape** input; accurate yet expensive.', 'المحاكاة: نموذج برمجي + متغير ساعة + مدخلات عشوائية أو **trace tapes**؛ أدق لكنها مكلفة.'),
        t('Implementation: the ==only completely accurate== method, with high cost/risk and changing environments.', 'التنفيذ الفعلي: الطريقة ==الوحيدة الدقيقة تمامًا==، مع تكلفة ومخاطرة عالية وتغير البيئة بمرور الوقت.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Deterministic modeling', definition: t('Analytic evaluation computing exact performance on one predetermined workload.', 'تقييم تحليلي يحسب الأداء الدقيق على workload محددة مسبقًا.') },
    { term: 'Queueing model', definition: t('Models the computer probabilistically as a network of servers with waiting queues.', 'تمثيل احتمالي للحاسوب كشبكة من الـ servers لكل منها طابور انتظار.') },
    { term: 'Little’s formula', definition: t('`n = λ × W` in steady state, valid for any scheduling algorithm and arrival distribution.', 'المعادلة `n = λ × W` في حالة الاستقرار، صالحة لأي خوارزمية جدولة وأي توزيع وصول.') },
    { term: 'Simulation', definition: t('A programmed system model with a clock variable driven by distributions or trace tapes.', 'نموذج برمجي للنظام بمتغير ساعة يعمل بتوزيعات احتمالية أو trace tapes.') },
    { term: 'Trace tape', definition: t('A recording of real system events replayed across candidate scheduling simulations.', 'تسجيل لأحداث تشغيل حقيقية يُعاد تشغيله لمقارنة الخوارزميات داخل المحاكاة.') },
  ],
}
