import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

const workload = [
  { id: 'P1', arrival: 0, burst: 10 },
  { id: 'P2', arrival: 0, burst: 29 },
  { id: 'P3', arrival: 0, burst: 3 },
  { id: 'P4', arrival: 0, burst: 7 },
  { id: 'P5', arrival: 0, burst: 12 },
]

/** Algorithm evaluation (deterministic, queueing + Little's law, simulation, implementation) and the final exam workshop. */
export const evaluation: Section = {
  id: 'c6-evaluation',
  chapterId: 'chapter-6',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Evaluating Algorithms & Final Exam Workshop',
  shortTitle: 'Evaluation & Workshop',
  examWeight: 'high',
  tldr: t(
    'This lesson backs a ==10-mark final essay== in 2/4 papers! First define selection criteria, then compare the 4 methods (**Deterministic modeling, Queueing models + Little’s law (n = λ × W), Simulation, Implementation**) with pros, cons, and best use cases — plus a full workshop for multi-algorithm Gantt problems.',
    'الدرس ده عليه ==سؤال مقال بـ 10 درجات== في امتحانين من أصل أربعة! أولًا حدد معايير الاختيار، ثم قارن الأربع طرق (**Deterministic modeling، و Queueing models مع قانون Little (n = λ × W)، و Simulation، و Implementation**) بميزة وعيب ومتى نستخدم كل طريقة — مع ورشة متكاملة لمسائل الفاينل.',
  ),
  summary: t(
    'How to select a scheduling algorithm for a real OS: define the criteria first, then evaluate using deterministic modeling, queueing models (Little’s formula in all three forms), simulation (trace tapes), or real implementation — condensed into the 10-mark essay template, followed by the full multi-algorithm exam problem workshop.',
    'إزاي تختار خوارزمية جدولة لنظام تشغيل حقيقي: حدد المعايير أولًا، ثم قيّم بالطرق الأربع (Deterministic modeling، و Queueing models مع قانون Little بصوره الثلاث، و Simulation عبر trace tapes، و Implementation الحقيقي) في جدول جاهز لإجابة مقال الـ 10 درجات، متبوعًا بورشة حل مسائل الفاينل.',
  ),
  estimatedMinutes: 16,
  quizId: 'quiz-c6-evaluation',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'How do you pick a CPU-scheduling algorithm for an OS when dozens exist, each with tunable parameters? ==First define the criteria== (for example: maximize CPU utilization subject to response time `< 1 s`), ==then evaluate== candidate algorithms using one of four methods.',
        'إزاي تختار خوارزمية CPU scheduling لنظام تشغيل وسط عشرات الخوارزميات والـ parameters؟ ==حدد المعايير أولًا== (مثلًا: تعظيم الـ CPU utilization بشرط بقاء الـ response time أقل من ثانية)، ==ثم قيّم== الخوارزميات المرشحة بإحدى الأربع طرق التالية.',
      ),
    },
    {
      kind: 'cards',
      columns: 4,
      items: [
        { icon: 'list', tag: 'method 1', title: 'Deterministic modeling', body: t('Exact math on one fixed workload.', 'حسابات دقيقة على workload واحدة ثابتة.'), tone: 'cyan' },
        { icon: 'network', tag: 'method 2', title: 'Queueing models', body: t('Probabilities & Little’s law.', 'احتمالات ومعادلات مثل قانون Little.'), tone: 'violet' },
        { icon: 'refresh', tag: 'method 3', title: 'Simulation', body: t('Programmed model + trace tapes.', 'نموذج مبرمج يُشغَّل بـ trace tapes.'), tone: 'teal' },
        { icon: 'server', tag: 'method 4', title: 'Implementation', body: t('Code into a real OS and measure.', 'تنفيذ فعلي داخل OS حقيقي وقياس الأداء.'), tone: 'amber' },
      ],
    },

    part(
      t('1 · Deterministic modeling', '1 · النمذجة الحتمية (Deterministic Modeling)'),
      t('Analytic evaluation on a specific predetermined workload.', 'تقييم تحليلي مباشر على workload محددة ومعروفة مسبقًا.'),
    ),
    {
      kind: 'definition',
      term: 'Deterministic modeling',
      definition: t(
        'A form of ==analytic evaluation== that takes a **particular predetermined workload** and computes the exact performance of each candidate algorithm on that workload.',
        'نوع من الـ ==analytic evaluation== يأخذ **workload محددة ومعروفة مسبقًا** ويحسب الأداء الدقيق لكل خوارزمية مرشحة عليها.',
      ),
      trap: t(
        'Deterministic modeling uses **one fixed, exact workload** — NOT probability distributions (probabilistic arrival and burst distributions belong to **queueing models**).',
        'الـ Deterministic modeling بيعتمد على **workload واحدة ثابتة ومعروفة بدقة** — وليس توزيعات احتمالية (الاحتمالات تخص **queueing models** فقط).',
      ),
    },
    {
      kind: 'gantt',
      title: t('Five-process workload at `t = 0` — FCFS', 'نفس الـ 5 عمليات عند `t = 0` — خوارزمية FCFS'),
      algorithm: 'fcfs',
      processes: workload,
      caption: t('Average waiting time = **28 ms**.', 'متوسط الـ waiting time = **28 ms**.'),
    },
    {
      kind: 'gantt',
      title: t('Same workload — non-preemptive SJF', 'نفس الـ workload — خوارزمية SJF غير القابلة للمقاطعة'),
      algorithm: 'sjf',
      processes: workload,
      caption: t('Average waiting time = **13 ms** — less than half of FCFS.', 'متوسط الـ waiting time = **13 ms** — أقل من نصف FCFS.'),
    },
    {
      kind: 'gantt',
      title: t('Same workload — RR with `q = 10`', 'نفس الـ workload — خوارزمية RR بقيمة `q = 10`'),
      algorithm: 'rr',
      quantum: 10,
      processes: workload,
      caption: t('Average waiting time = **23 ms**. Simple and exact — yet valid only for this exact input set.', 'متوسط الـ waiting time = **23 ms**. بسيطة ودقيقة — لكنها تخص هذه المجموعة فقط.'),
    },

    part(
      t('2 · Queueing models & Little’s law', '2 · نماذج الصفوف وقانون Little'),
      t('Model arrivals and bursts probabilistically as a network of servers with queues.', 'تمثيل الوصول والـ bursts بالاحتمالات كشبكة من الـ servers ولكل منها طابور.'),
    ),
    {
      kind: 'lead',
      text: t(
        'Real systems rarely repeat one fixed workload. Queueing-network analysis describes **process arrivals and CPU/I/O bursts probabilistically** (commonly exponential, summarized by their mean) and models the computer as a **network of servers**, each with its own queue. From arrival and service rates, you compute utilization, average queue length, and average waiting time.',
        'الأنظمة الحقيقية نادرًا ما تكرر نفس الـ workload الثابتة. لذلك يصف تحليل الـ queueing models **وصول العمليات وأطوال الـ CPU/I/O bursts بالاحتمالات** (غالبًا توزيع exponential يُختصر بمتوسطه)، ويمثّل الكمبيوتر كـ **شبكة servers** لكل منها طابور انتظار. وبمعلومية معدلات الوصول والخدمة نحسب الـ utilization ومتوسط طول الطابور ومتوسط الانتظار.',
      ),
    },
    {
      kind: 'formula',
      title: t('Little’s formula (all three forms)', 'قانون Little (بصوره الثلاث)'),
      formulas: [
        {
          expr: 'n = λ × W',
          label: t('Average queue length (`n`) = arrival rate (`λ`) × average wait (`W`)', 'متوسط طول الطابور (`n`) = معدل الوصول (`λ`) × متوسط وقت الانتظار (`W`)'),
          note: t('Units check: `(proc / s) × s = processes`.', 'التحقق من الوحدات: `(proc/s) × s = proc` (تُختصر الثانية مع الثانية).'),
        },
        {
          expr: 'W = n / λ',
          label: t('Average waiting time in the queue', 'متوسط وقت الانتظار داخل الطابور'),
          note: t('Lecture example: `λ = 7 proc/s`, `n = 14 processes` → `W = 14 / 7 = 2 s`.', 'مثال المحاضرة: `λ = 7 proc/s` مع `n = 14` يعطي `W = 14 / 7 = 2 s` (ثانيتان).'),
        },
        {
          expr: 'λ = n / W',
          label: t('Average arrival rate into the queue', 'متوسط معدل وصول العمليات للطابور'),
          note: t('Holds in steady state (departure rate = arrival rate).', 'صالح في حالة الـ steady state (معدل الخروج = معدل الدخول).'),
        },
      ],
      trap: t(
        'Little’s formula is valid in **steady state** for ==ANY scheduling algorithm== and ==ANY arrival distribution== — NOT just FCFS!',
        'قانون Little صحيح في حالة الـ **steady state** مع ==أي خوارزمية scheduling== ومع ==أي arrival distribution== — وليس لـ FCFS فقط!',
      ),
    },

    part(
      t('3 · Simulation', '3 · المحاكاة (Simulation)'),
      t('A programmed model of the system driven by random distributions or recorded trace tapes.', 'نموذج برمجي للنظام يعمل بتوزيعات عشوائية أو بسجلات حقيقية تُسمى trace tapes.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        { icon: 'boxes', title: 'Programmed model', body: t('**Data structures** represent system components; a software **variable** acts as the clock.', 'تمثّل الـ **data structures** مكونات النظام الأساسية، ويعمل **متغير برمجي** كساعة النظام (`clock`).'), tone: 'cyan' },
        { icon: 'gauge', title: 'Performance stats', body: t('As the clock advances, the simulator records statistics (utilization, waiting, turnaround).', 'مع تقدم الساعة، يجمع المحاكي إحصائيات الأداء مثل الانتظار والـ utilization والـ turnaround.'), tone: 'violet' },
        { icon: 'database', title: 'Input sources', body: t('**Random numbers** by probability, **mathematical or empirical** distributions, or **trace tapes** of real executions.', '**أرقام عشوائية** وفق احتمالات، أو توزيعات **رياضية أو تجريبية**، أو **trace tapes** مسجلة من تنفيذ حقيقي.'), tone: 'teal' },
      ],
    },
    {
      kind: 'flow',
      title: t('Evaluating schedulers with a trace tape', 'تقييم الخوارزميات باستخدام trace tape'),
      steps: [
        { icon: 'cpu', label: 'Actual execution', detail: t('monitor a real system running real workloads', 'مراقبة نظام حقيقي أثناء تشغيل أحمال حقيقية'), tone: 'cyan' },
        { icon: 'tape', label: 'Trace tape', detail: t('record exact burst stream: `CPU 10 · I/O 213 · CPU 12 · I/O 112 · CPU 2 …`', 'تسجيل تسلسل الأحداث الفعلي: `CPU 10 · I/O 213 · CPU 12 · I/O 112 · CPU 2 …`'), tone: 'violet' },
        { icon: 'split', label: 'Replay simulations', detail: t('feed the exact same trace into FCFS, SJF, and RR (`q = 14`)', 'إعادة تشغيل نفس التسجيل على FCFS و SJF و RR (`q = 14`)'), tone: 'teal' },
        { icon: 'gauge', label: 'Compare stats', detail: t('produce fair, directly comparable metrics per algorithm', 'الحصول على إحصائيات قابلة للمقارنة المباشرة بين الخوارزميات'), tone: 'amber' },
      ],
      trap: t(
        'Simulation is more accurate than queueing models (and trace tapes ensure fair comparison), **but it is still only a model** — only ==Implementation== is completely accurate!',
        'الـ Simulation أدق من الـ queueing models (والـ trace tapes تضمن مقارنة عادلة)، **لكنها تظل مجرد نموذج** — فقط الـ ==Implementation== هو الدقيق تمامًا!',
      ),
    },

    part(
      t('4 · Implementation & the 10-mark essay matrix', '4 · التنفيذ الفعلي وجدول إجابة مقال الـ 10 درجات'),
      t('The only completely accurate method — and all four evaluation methods side by side.', 'الطريقة الوحيدة الدقيقة تمامًا — ومقارنة الأربع طرق في قالب جاهز للامتحان.'),
    ),
    {
      kind: 'lead',
      text: t(
        '**Implementation** codes the candidate algorithm directly into a real OS and measures real users — the ==only completely accurate== method. Its drawbacks are high coding/testing cost, risky user reactions, and a **changing environment** (users adapt their behavior to the new scheduler). Modern OSes mitigate this with **flexible, tunable schedulers** and APIs that let admins adjust process/thread priorities per site.',
        'الـ **Implementation** يعني كتابة الخوارزمية فعليًا داخل نظام تشغيل حقيقي واختبارها مع مستخدمين حقيقيين — وهو الطريقة ==الوحيدة الدقيقة تمامًا==. عيوبه هي التكلفة العالية، مخاطرة رد فعل المستخدمين، **وتغيّر البيئة** (لأن المستخدمين يكيّفون برامجهم مع الـ scheduler الجديد). وتقلل الأنظمة الحديثة من المشكلة عبر **schedulers مرنة قابلة للضبط** و APIs لتعديل الأولويات حسب طبيعة الاستخدام.',
      ),
    },
    {
      kind: 'table',
      caption: t('Master 4-method evaluation table — your 10-mark Final Essay template', 'الجدول الشامل لأربع طرق التقييم — قالب إجابة سؤال المقال (10 درجات)'),
      headers: [
        t('Method', 'الطريقة'),
        t('How it works', 'كيف تعمل'),
        t('Advantages', 'المميزات'),
        t('Disadvantages', 'العيوب'),
        t('Best used when', 'أفضل استخدام لها'),
      ],
      rows: [
        [
          t('**Deterministic modeling**', '**النمذجة الحتمية** (`Deterministic`)'),
          t('Analytic calculation (Gantt charts) on one predetermined workload.', 'حساب تحليلي (Gantt charts) على workload محددة مسبقًا.'),
          t('==Simple, fast==, produces exact numbers that are easy to compare; reveals trends across many cases.', '==بسيطة وسريعة==، وتعطي أرقامًا دقيقة سهلة المقارنة وتُظهر الاتجاهات مع تكرار الأمثلة.'),
          t('Requires **exact input numbers**; results apply **only to that specific workload**.', 'تتطلب **أرقام مدخلات دقيقة**؛ ونتائجها تنطبق **على هذه الحالة فقط**.'),
          t('Quick textbook/exam comparisons or repeated fixed workloads.', 'المقارنات السريعة أو الأنظمة ذات الأحمال الثابتة المتكررة.'),
        ],
        [
          t('**Queueing models**', '**نماذج الصفوف** (`Queueing`)'),
          t('Probabilistic arrival & burst distributions; network of servers; Little’s `n = λ × W`.', 'توزيعات احتمالية للوصول والـ bursts؛ شبكة servers؛ وقانون Little `n = λ × W`.'),
          t('Evaluates algorithms **mathematically without running code**; Little’s formula is completely general.', 'تحليل **رياضي دون تشغيل أو برمجة**؛ وقانون Little عام لأي خوارزمية.'),
          t('Only **approximations**; complex algorithms/distributions are hard to analyze and often **unrealistic**.', 'نتائج **تقريبية فقط**؛ والخوارزميات المعقدة صعبة رياضيًا فالتبسيطات قد تكون **غير واقعية**.'),
          t('Early capacity planning when exact traces do not yet exist.', 'التخطيط المبدئي للقدرة عندما لا تتوفر سجلات تشغيل فعلية.'),
        ],
        [
          t('**Simulation**', '**المحاكاة** (`Simulation`)'),
          t('Programmed system model with a clock variable driven by random distributions or **trace tapes**.', 'نموذج برمجي بمتغير ساعة يعمل بأرقام عشوائية أو **trace tapes** حقيقية.'),
          t('==More accurate== than queueing; can model any algorithm; trace tapes compare on the **same real input**.', '==أكثر دقة== من نماذج الصفوف؛ تمثّل أي خوارزمية؛ والـ trace tapes تقارن على **نفس المدخل الحقيقي**.'),
          t('**Expensive** to write and run (high CPU time & large trace storage); more detail = higher cost; still a model.', '**مكلفة** في البرمجة ووقت الحساب ومساحة تخزين الـ traces؛ وزيادة الدقة ترفع التكلفة وتظل مجرد نموذج.'),
          t('Comparing complex schedulers realistically before modifying a live kernel.', 'مقارنة خوارزميات معقدة بواقعية قبل تعديل kernel فعلي.'),
        ],
        [
          t('**Implementation**', '**التنفيذ الفعلي** (`Implementation`)'),
          t('Code the scheduler into a real OS and measure it under live user workloads.', 'برمجة الخوارزمية داخل OS حقيقي وقياس أدائها تحت حمل مستخدمين حقيقيين.'),
          t('The ==only completely accurate== evaluation; flexible APIs allow site-specific tuning.', 'التقييم ==الوحيد الدقيق تمامًا==؛ مع إمكانية الضبط المرن عبر الـ APIs.'),
          t('**High cost and high risk** (coding, OS changes, user reactions); **environment changes** over time.', '**تكلفة ومخاطرة عالية** (برمجة وتعديل OS وردود فعل المستخدمين)؛ **والبيئة تتغير** بمرور الوقت.'),
          t('Final production validation after narrowing candidates via simulation.', 'التحقق النهائي في بيئة الإنتاج بعد حصر الخيارات بالمحاكاة.'),
        ],
      ],
      trap: t(
        'Essay opening line worth easy marks: always start by stating **"First define the selection criteria, then evaluate candidates with these four methods."**',
        'جملة افتتاحية مضمونة الدرجات في المقال: ابدأ دائمًا بكتابة **"أولًا نحدد معايير الاختيار (define the criteria)، ثم نقيّم المرشحين بهذه الطرق الأربع."**',
      ),
    },

    part(
      t('Final exam problem workshop', 'ورشة حل مسائل الفاينل'),
      t('Every past-exam process set and algorithm side by side — plus your pre-submission audit checklist.', 'كل مجموعات مسائل الفاينل والخوارزميات جنبًا إلى جنب — مع قائمة مراجعة قبل التسليم.'),
    ),
    {
      kind: 'visual',
      id: 'scheduling-lab',
      title: t('Full multi-algorithm scheduling lab', 'معمل الجدولة الكامل لجميع الخوارزميات'),
      caption: t(
        'Load any past-exam table, step through each algorithm, or click **Compare all** to run deterministic modeling across FCFS, SJF, SRTF, Priority, and RR at once (including the RR tie-rule switch).',
        'حمّل أي جدول من امتحانات الفاينل السابقة، امشِ في القرارات خطوة بخطوة، أو اضغط **Compare all** لتطبيق الـ deterministic modeling على كل الخوارزميات دفعة واحدة (مع مفتاح قاعدة التعادل في RR).',
      ),
    },
    {
      kind: 'checklist',
      title: t('Pre-submission checklist for every scheduling problem', 'قائمة مراجعة سريعة قبل تسليم أي مسألة scheduling'),
      items: [
        t('At every decision point, only processes with `arrival ≤ t` were considered.', 'عند كل نقطة قرار، تم إدراج العمليات التي وصلت فقط (`arrival ≤ t`).'),
        t('Preemptive algorithms were re-checked at every arrival (SRTF using strict `<` on remaining time).', 'في الخوارزميات الـ preemptive تم الفحص عند كل وصول (و SRTF بشرط `<` الصارم على الوقت المتبقي).'),
        t('Ties broken by FCFS arrival order; RR same-instant tie rule stated in one clear sentence.', 'تم كسر التعادل بترتيب الوصول (FCFS)، وكُتبت قاعدة التعادل في نفس اللحظة لـ RR بوضوح.'),
        t('Every slice boundary is written under the Gantt chart, ending at `first arrival + Σ bursts` (+ any idle gaps).', 'كل أوقات الحدود مكتوبة أسفل الـ Gantt chart، والنهاية تساوي أول وصول + مجموع الـ bursts (`first arrival + Σ bursts`) بالإضافة لأي فترات idle.'),
        t('Computed `TAT = F − A` and `WT = TAT − B` for every process; zero negative waiting times.', 'تم حساب `TAT = F − A` ثم `WT = TAT − B` لكل عملية، ولا يوجد أي وقت انتظار سالب.'),
        t('Same workload insight: the algorithm with minimum average WT **always** has minimum average TAT too (bursts are constant).', 'ملاحظة لنفس الـ workload: الخوارزمية صاحبة أقل متوسط `WT` هي **دائمًا** صاحبة أقل متوسط `TAT` لأن الـ bursts ثابتة.'),
      ],
    },
    {
      kind: 'exam',
      title: t('Exam radar: the 10-mark evaluation essay & 4-algorithm calculation', 'رادار الفاينل: مقال التقييم (10 درجات) ومسألة الأربع خوارزميات'),
      body: t(
        'Five high-value final-exam items: the **four evaluation methods essay** (appears in two distinct finals, worth up to 10 marks — describe all four methods with pros and cons), plus a four-part **deterministic modeling problem** (Undated B Q6a–d) asking for four Gantt charts (FCFS, preemptive SJF, non-preemptive priority, RR `q = 3`), every turnaround time, every waiting time, and which algorithm minimizes each average.',
        'خمسة أسئلة فاينل عالية الوزن: **مقال طرق التقييم الأربع** (جاء في امتحانين مختلفين حتى 10 درجات — وصف الطرق الأربع بمميزاتها وعيوبها)، ومسألة **deterministic modeling** من أربعة أجزاء (Undated B Q6a–d) تطلب 4 رسومات Gantt (FCFS و SJF القابل للمقاطعة و Priority غير القابل للمقاطعة و RR بقيمة `q = 3`)، ثم كل أوقات الـ turnaround والـ waiting، وتحديد الخوارزمية صاحبة أقل متوسط.',
      ),
      refs: ['c6-evaluation-essay', 'c6-b-gantt', 'c6-b-turnaround', 'c6-b-waiting', 'c6-b-minimum'],
    },
    {
      kind: 'recap',
      items: [
        t('Always start by defining the **selection criteria**, then evaluate candidates.', 'ابدأ دائمًا بتحديد **معايير الاختيار**، ثم قيّم الخوارزميات المرشحة.'),
        t('Deterministic modeling: one fixed workload, exact numbers (`FCFS 28`, `SJF 13`, `RR(10) 23 ms`), limited scope.', 'النمذجة الحتمية: workload ثابتة وأرقام دقيقة (`FCFS 28` و `SJF 13` و `RR(10) 23 ms`) لكنها خاصة بحالتها فقط.'),
        t('Queueing models: probabilistic network of servers; Little’s law `n = λ × W` (`14 / 7 = 2 s`) holds for any algorithm.', 'نماذج الصفوف: شبكة servers احتمالية؛ وقانون Little `n = λ × W` (`14 / 7 = 2 s`) يصح لأي خوارزمية.'),
        t('Simulation: programmed model + clock variable + random/empirical/**trace-tape** input; accurate yet expensive.', 'المحاكاة: نموذج برمجي + متغير ساعة + مدخل عشوائي أو تجريبي أو **trace tape**؛ دقيقة لكنها مكلفة.'),
        t('Implementation: the ==only completely accurate== evaluation, but high cost/risk and changing environments.', 'التنفيذ الفعلي: التقييم ==الوحيد الدقيق تمامًا==، لكنه عالي التكلفة والمخاطرة والبيئة تتغير مع الوقت.'),
      ],
    },
  ],
  examFocus: [
    t('Know all 4 evaluation methods with at least one advantage and one disadvantage each.', 'أتقن الطرق الأربع للتقييم بميزة واحدة وعيب واحد على الأقل لكل طريقة.'),
    t('Little’s formula `n = λ × W` holds in steady state for any algorithm and arrival distribution.', 'قانون Little `n = λ × W` يصح في حالة الـ steady state لأي خوارزمية وأي توزيع وصول.'),
    t('On one fixed workload, minimum average WT and minimum average TAT always belong to the same algorithm.', 'على نفس الـ workload الثابتة، أقل متوسط WT وأقل متوسط TAT يكونان دائمًا لنفس الخوارزمية.'),
  ],
  keyTerms: [
    { term: 'Deterministic modeling', definition: t('Analytic evaluation computing exact performance on one predetermined workload.', 'تقييم تحليلي يحسب الأداء الدقيق على workload واحدة محددة مسبقًا.') },
    { term: 'Queueing model', definition: t('Models the computer probabilistically as a network of servers with waiting queues.', 'تمثيل احتمالي للنظام كشبكة من الـ servers لكل منها طابور انتظار.') },
    { term: 'Little’s formula', definition: t('`n = λ × W` in steady state, valid for any scheduling algorithm and arrival distribution.', '`n = λ × W` في حالة الاستقرار، ويصح لأي خوارزمية جدولة وأي توزيع وصول.') },
    { term: 'Simulation', definition: t('A programmed system model with a clock variable driven by distributions or trace tapes.', 'نموذج برمجي للنظام بمتغير ساعة يعمل بتوزيعات احتمالية أو trace tapes.') },
    { term: 'Trace tape', definition: t('A recording of real system events replayed across candidate scheduling simulations.', 'تسجيل لأحداث تشغيل حقيقية يُعاد تشغيله لمقارنة الخوارزميات داخل المحاكاة.') },
  ],
}
