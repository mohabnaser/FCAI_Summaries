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
  tldr: t('Selecting a CPU-scheduling algorithm starts by **defining the criteria**, then comparing candidates with four methods: **Deterministic modeling** (exact on one fixed workload), **Queueing models** (probabilistic server network & Little’s law `n = λ × W`), **Simulation** (programmed model + trace tapes), and **Implementation** (the ==only completely accurate== method, at high cost and risk).', 'عشان نختار CPU-scheduling algorithm، **نحدد الـ criteria الأول**، وبعدين نقيّم بـ 4 طرق: **Deterministic modeling** (بالظبط على workload واحدة)، و **Queueing models** (شبكة servers و Little’s formula `n = λ × W`)، و **Simulation** (برنامج و `trace tapes`)، و **Implementation** (==الوحيدة الدقيقة تمامًا== بس غالية وخطرة).'),
  summary: t('How to select a scheduling algorithm for an operating system: define selection criteria first, then evaluate candidate algorithms via deterministic modeling, queueing models (with Little’s formula), simulation (with trace tapes), or live implementation — paired with the full multi-algorithm scheduling lab.', 'إزاي نختار scheduling algorithm لـ OS: نحدد الـ criteria، وبعدين deterministic modeling أو queueing models (Little’s formula) أو simulation (`trace tapes`) أو implementation. ومعاهم المعمل الكامل لكل الـ algorithms.'),
  estimatedMinutes: 16,
  quizId: 'quiz-c6-evaluation',
  blocks: [
    {
      kind: 'lead',
      text: t('Selecting a CPU-scheduling algorithm for a particular OS is difficult because many algorithms exist, each with its own parameters. ==First define the criteria== (for example: maximize CPU utilization subject to response time `< 1 s`), ==then evaluate== candidate algorithms using one of four methods.', 'اختيار الـ algorithm صعب لأن فيه algorithms و parameters كتير. فـ==الأول نحدد الـ criteria== (زي أقصى CPU utilization والـ response time أقل من ثانية)، ==وبعدين نقيّم== بـ 4 طرق.'),
    },
    {
      kind: 'cards',
      columns: 4,
      items: [
        { icon: 'list', tag: 'method 1', title: 'Deterministic modeling', body: t('Analytic evaluation on one fixed workload.', 'حساب دقيق على workload واحدة ثابتة.'), tone: 'cyan' },
        { icon: 'network', tag: 'method 2', title: 'Queueing models', body: t('Probabilistic server network & Little’s law.', 'شبكة servers بالاحتمالات و Little’s formula.'), tone: 'violet' },
        { icon: 'refresh', tag: 'method 3', title: 'Simulation', body: t('Programmed model + random/trace-tape input.', 'برنامج بيشتغل بأرقام عشوائية أو trace tapes.'), tone: 'teal' },
        { icon: 'server', tag: 'method 4', title: 'Implementation', body: t('Code into a real OS and measure live.', 'نكتبه في OS حقيقي ونقيس.'), tone: 'amber' },
      ],
    },

    part(
      t('1 · Deterministic modeling', '1 · Deterministic modeling'),
      t('The first way is what you do on paper: take **one specific set of processes** with known arrival and burst times, draw the chart for each algorithm, and compare the averages. **Workload** means the set of processes the system must run. **Deterministic** means that nothing is random, so the answer is exact, but only for these numbers.', 'أول طريقة هي اللي بتعملها على الورق: خد **مجموعة processes معيّنة** عارف الـ arrival والـ burst بتوعها، وارسم لكل algorithm، وقارن المتوسطات. الـ **workload** هو مجموعة الـ processes اللي النظام هيشغّلها. و **deterministic** يعني مفيش حاجة عشوائية، فالإجابة بالظبط، بس للأرقام دي بس.'),
    ),
    {
      kind: 'definition',
      term: 'Deterministic modeling',
      definition: t('A type of ==analytic evaluation== that takes a **particular predetermined workload** and defines the exact performance of each algorithm for that workload.', 'نوع من الـ ==analytic evaluation==: بياخد **workload معروفة من الأول** ويحسب أداء كل algorithm عليها بالظبط.'),
      trap: t('Deterministic modeling evaluates **one exact, fixed workload** — NOT probability distributions (probabilistic burst and arrival distributions belong to **queueing models**).', 'الـ deterministic modeling بيشتغل على **workload واحدة ثابتة ومعروفة**، مش probability distributions (دي بتاعة الـ **queueing models**).'),
    },
    {
      kind: 'gantt',
      title: t('Five-process workload at `t = 0` — FCFS', '5 processes عند `t = 0`، بالـ FCFS'),
      algorithm: 'fcfs',
      processes: workload,
      caption: t('Average waiting time = **28 ms**.', 'الـ average waiting = **28 ms**.'),
    },
    {
      kind: 'gantt',
      title: t('Same workload — non-preemptive SJF', 'نفس الـ workload بالـ nonpreemptive SJF'),
      algorithm: 'sjf',
      processes: workload,
      caption: t('Average waiting time = **13 ms** — less than half of FCFS.', 'الـ average waiting = **13 ms**، أقل من نص الـ FCFS.'),
    },
    {
      kind: 'gantt',
      title: t('Same workload — RR with `q = 10`', 'نفس الـ workload بالـ RR و `q = 10`'),
      algorithm: 'rr',
      quantum: 10,
      processes: workload,
      caption: t('Average waiting time = **23 ms**. Simple and fast, but requires exact input numbers and applies only to that workload.', 'الـ average waiting = **23 ms**. الطريقة سهلة وسريعة، بس محتاجة أرقام بالظبط ونتيجتها للحالة دي بس.'),
    },

    part(
      t('2 · Queueing models & Little’s formula', '2 · Queueing models و Little’s formula'),
      t('In real life you do not know which processes will arrive, but you may know averages, such as seven per second. So the computer is described as **servers** (CPU, disk) with lines in front of them, and probability gives the averages. **Steady state** means that as many leave as arrive, so the line does not keep growing. Little’s formula connects the line length, the arrival rate and the waiting time.', 'في الحقيقة إنت مش عارف أنهي processes هتوصل، بس ممكن تعرف متوسطات، زي 7 في الثانية. فبنوصف الكمبيوتر كأنه **servers** (الـ CPU والـ disk) وقدام كل واحد طابور، والاحتمالات بتدّينا المتوسطات. و **steady state** يعني اللي بيخرج قد اللي بيدخل، فالطابور مش بيفضل يكبر. ومعادلة Little بتربط طول الطابور ومعدل الوصول ووقت الانتظار.'),
    ),
    {
      kind: 'lead',
      text: t('Normally there is no static set of processes to use for deterministic modeling. **Queueing-network analysis** measures or estimates CPU and I/O burst distributions probabilistically (commonly **exponential**, described by their mean) and models the computer as a **network of servers**, each with a queue of waiting processes. Knowing arrival and service rates yields utilization, average queue length, and average waiting time.', 'في العادي مفيش مجموعة processes ثابتة نحسب عليها. فالـ **queueing models** بتوصف الـ arrivals والـ CPU والـ I/O bursts بالاحتمالات (غالبًا **exponential** بمتوسط معيّن)، والكمبيوتر **شبكة servers** وكل واحد ليه queue. ومنها نحسب الـ utilization ومتوسط طول الـ queue ومتوسط الـ waiting time.'),
    },
    {
      kind: 'formula',
      title: t('Little’s formula (all three forms)', 'الـ Little’s formula (الـ 3 أشكال)'),
      formulas: [
        {
          expr: 'n = λ × W',
          label: t('Average queue length (`n`) = average arrival rate (`λ`) × average wait (`W`)', 'متوسط طول الـ queue (`n`) = متوسط الـ arrival rate (`λ`) × متوسط الـ waiting time (`W`)'),
          note: t('In steady state, processes leaving the queue must equal processes arriving.', 'في الـ `steady state` اللي بيخرج من الـ queue قد اللي بيدخل.'),
        },
        {
          expr: 'W = n / λ',
          label: t('Average waiting time in the queue', 'متوسط الـ waiting time في الـ queue'),
          note: t('Worked example: `λ = 7 proc/s`, `n = 14 processes` → `W = 14 / 7 = 2 seconds`.', 'مثال: `λ = 7 proc/s` و `n = 14` → `W = 14 / 7 = 2 s`.'),
        },
        {
          expr: 'λ = n / W',
          label: t('Average arrival rate into the queue', 'متوسط الـ arrival rate'),
        },
      ],
      trap: t('Little’s formula is valid in steady state for ==ANY scheduling algorithm== and ==ANY arrival distribution== — not just FCFS.', 'الـ Little’s formula في الـ steady state صح مع ==أي scheduling algorithm== و==أي arrival distribution==، مش الـ FCFS بس.'),
    },

    part(
      t('3 · Simulation & 4 · Implementation', '3 · Simulation و 4 · Implementation'),
      t('If the mathematics is too simple for a real system, write a program that imitates the system: a **simulation**. It can use random numbers or a **trace tape**, which is a recording of what really happened on a real computer. And if you want complete certainty, put the algorithm in a real OS and measure it, which is the most expensive way.', 'لو الحسابات أبسط من إنها توصف نظام حقيقي، اكتب برنامج بيقلّد النظام: ده الـ **simulation**. ممكن يستخدم أرقام عشوائية، أو **trace tape** وهو تسجيل للي حصل فعلًا على جهاز حقيقي. ولو عايز تتأكد 100%، حط الـ algorithm في OS حقيقي وقيسه، ودي أغلى طريقة.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        { icon: 'boxes', title: 'Programmed model', body: t('Queueing analysis is limited because complex distributions must be simplified to remain **mathematically tractable**. **Simulation** programs a model of the system with data structures and a **clock variable**.', 'الـ queueing models محتاجة distributions **ينفع نحسبها بالرياضة**. فالـ **simulation** بيبني نموذج للنظام: برنامج فيه data structures و **clock variable**.'), tone: 'cyan' },
        { icon: 'database', title: 'Simulation inputs', body: t('Driven by a **random-number generator** (according to probabilities), **mathematical or empirical distributions**, or **trace tapes** recording real event sequences (`CPU 10, I/O 213, CPU 12, I/O 112, CPU 2, I/O 147, CPU 173`).', 'بيشتغل بـ **random-number generator** حسب احتمالات، أو distributions **رياضية أو من تجارب**، أو **trace tapes** مسجّلة أحداث حقيقية (`CPU 10, I/O 213, CPU 12, I/O 112, CPU 2, I/O 147, CPU 173`).'), tone: 'violet' },
        { icon: 'server', title: 'Implementation', body: t('The ==only completely accurate== method: code the scheduler into a real OS and test under real workloads. High coding cost, user-reaction risk, and shifting environments — eased by tunable schedulers and APIs letting **system managers** modify process or thread priorities.', '==الطريقة الوحيدة الدقيقة تمامًا==: نكتب الـ algorithm في OS حقيقي ونقيس. غالية وخطرة والبيئة بتتغير. وبيسهّلها الأنظمة المرنة والـ APIs اللي بتعدّل الـ priority بتاعة process أو thread.'), tone: 'amber' },
      ],
    },
    {
      kind: 'visual',
      id: 'evaluation-workbench',
      title: t('Interactive workbench: Little’s formula & simulation spectrum', 'جرّب Little’s formula وقارن الـ 4 طرق'),
      caption: t('Adjust `λ`, `n`, and `W` in Little’s formula (`n = λ × W`), then inspect the recorded trace-tape replay and the accuracy-vs-cost trade-off across all four methods.', 'غيّر `λ` و `n` و `W` في `n = λ × W`، وبعدين شغّل الـ `trace tape` وقارن الدقة والتكلفة للـ 4 طرق.'),
    },
    {
      kind: 'table',
      caption: t('Comparison of the four CPU-scheduling evaluation methods', 'مقارنة الـ 4 طرق'),
      headers: [
        t('Method', 'الطريقة'),
        t('How it works', 'بتشتغل إزاي'),
        t('Advantages', 'المميزات'),
        t('Disadvantages', 'العيوب'),
      ],
      rows: [
        [
          t('**1. Deterministic modeling**', '**1. Deterministic modeling**'),
          t('Analytic calculation (Gantt charts) on one predetermined workload.', 'حساب (Gantt charts) على workload واحدة معروفة.'),
          t('==Simple and fast==; yields exact numbers that are easy to compare across algorithms.', '==سهلة وسريعة== وبتدّي أرقام بالظبط سهل نقارنها.'),
          t('Requires **exact input numbers**; answers apply **only to that specific workload**.', 'محتاجة **أرقام دقيقة**، والنتيجة **للحالة دي بس**.'),
        ],
        [
          t('**2. Queueing models**', '**2. Queueing models**'),
          t('Probabilistic arrival & burst distributions; server network; Little’s `n = λ × W`.', 'الـ arrivals والـ bursts بالاحتمالات، شبكة servers، و `n = λ × W`.'),
          t('Compares algorithms mathematically **without coding or running** them; Little’s law is general.', 'بتقارن بالرياضة **من غير ما نكتب code أو نشغّل**، و Little’s formula عامة.'),
          t('Only **approximations**; realistic algorithms/distributions are hard to analyze and often simplified unrealistically.', '**تقريبية بس**، والـ algorithms المعقدة صعب نحسبها وغالبًا بنفترض حاجات مش واقعية.'),
        ],
        [
          t('**3. Simulation**', '**3. Simulation**'),
          t('Programmed system model with clock variable driven by distributions or **trace tapes**.', 'برنامج فيه clock بيشتغل بـ distributions أو **trace tapes** حقيقية.'),
          t('==More accurate== than queueing models; trace tapes compare algorithms fairly on the **same real input**.', '==أدق== من الـ queueing models، والـ trace tapes بتقارن الـ algorithms على **نفس الـ input الحقيقي**.'),
          t('**Expensive** in computation and storage; more detail yields higher accuracy but requires more computer time; still only a model.', '**غالية** في وقت الحساب والتخزين، وكل ما تزوّد تفاصيل تاخد وقت أكتر، ولسه مجرد model.'),
        ],
        [
          t('**4. Implementation**', '**4. Implementation**'),
          t('Code the scheduler into a real OS and evaluate it in production.', 'نكتب الـ scheduler في OS حقيقي ونقيسه وهو شغّال.'),
          t('The ==only completely accurate== method; flexible APIs allow site-specific tuning.', '==الوحيدة الدقيقة تمامًا==، وينفع نظبطها بـ APIs.'),
          t('**High cost and high risk** (coding, OS modification, user reaction); **environment changes** over time.', '**غالية وخطرة** (كتابة الـ code وتعديل الـ OS ورد فعل المستخدمين)، و**البيئة بتتغير** مع الوقت.'),
        ],
      ],
      trap: t('Always open any comparison of evaluation methods with the first step: **define the selection criteria, then evaluate candidate algorithms using these four methods**.', 'ابدأ أي مقارنة بأول خطوة: **نحدد الـ criteria الأول، وبعدين نقيّم بالـ 4 طرق**.'),
    },

    part(
      t('Multi-algorithm scheduling lab', 'المعمل الكامل'),
      t('Now use everything together. The lab runs any algorithm on the same processes, so you can see how the order, the averages and the CPU utilization change. Try to work out the next step in your head before you press Next, and use the checklist below for every problem you solve.', 'دلوقتي استخدم كل حاجة مع بعض. المعمل بيشغّل أي algorithm على نفس الـ processes، فتشوف الترتيب والمتوسطات والـ CPU utilization بيتغيروا إزاي. حاول تعرف الخطوة الجاية في دماغك قبل ما تدوس Next، وراجع على الـ checklist اللي تحت في كل مسألة تحلها.'),
    ),
    {
      kind: 'visual',
      id: 'scheduling-lab',
      title: t('Full multi-algorithm scheduling lab', 'كل الـ algorithms في مكان واحد'),
      caption: t('Step through any algorithm individually or click **Compare all** to see synchronized Gantt charts, waiting/turnaround/response averages, CPU utilization, and context-switch counts together.', 'امشي مع أي algorithm لوحده، أو دوس **Compare all** تشوف الـ Gantt charts جنب بعض ومتوسطات الـ waiting والـ turnaround والـ response والـ CPU utilization.'),
    },
    {
      kind: 'checklist',
      title: t('Verification checklist for every scheduling calculation', 'راجع على دي في أي مسألة'),
      items: [
        t('At every decision point, only processes with `arrival ≤ t` were considered.', 'عند كل decision point، اخترت من اللي وصلوا بس (`arrival ≤ t`).'),
        t('Preemptive algorithms re-checked at every arrival (SRTF using strict `<` on remaining time).', 'في الـ preemptive راجعت مع كل process جديدة (والـ `SRTF` بشرط `<` على الباقي).'),
        t('Ties broken by arrival order (FCFS); RR same-instant tie rule stated clearly.', 'لو متساويين مشيت بترتيب الوصول (`FCFS`)، وفي الـ `RR` كتبت القاعدة لو في نفس اللحظة.'),
        t('Every slice boundary is labelled; RR occurrence count checked with `⌈Bi / q⌉`.', 'كتبت كل الأوقات على الرسم، وعدد المرات في الـ RR = `⌈Bi / q⌉`.'),
        t('Computed `Turnaround = F − A` and `Waiting = F − (A + B)`; zero negative waiting times.', 'حسبت `Turnaround = F − A` و `Waiting = F − (A + B)` ومفيش سالب.'),
        t('On the same workload, the algorithm with minimum average WT **always** has minimum average TAT too (total burst is constant).', 'على نفس الـ workload، اللي عنده أقل average `WT` **دايمًا** عنده أقل average `TAT`، لأن مجموع الـ bursts ثابت.'),
      ],
    },
    {
      kind: 'recap',
      items: [
        t('First define the **selection criteria**, then evaluate candidates using the four methods.', 'الأول حدد الـ **criteria**، وبعدين قيّم بالـ 4 طرق.'),
        t('Deterministic modeling: one fixed workload, exact numbers (`FCFS 28`, `SJF 13`, `RR(10) 23 ms`), limited generalization.', 'الـ deterministic modeling: workload واحدة وأرقام بالظبط (`FCFS 28` و `SJF 13` و `RR(10) 23 ms`)، بس للحالة دي بس.'),
        t('Queueing models: probabilistic server network; Little’s formula `n = λ × W` (`14 / 7 = 2 s`) holds for any algorithm and arrival distribution.', 'الـ queueing models: شبكة servers بالاحتمالات، و Little’s formula `n = λ × W` مع أي algorithm وأي arrival distribution.'),
        t('Simulation: programmed model + clock variable + random/empirical/**trace-tape** input; accurate yet expensive.', 'الـ simulation: برنامج + clock + أرقام عشوائية أو **trace tapes**. أدق بس غالي.'),
        t('Implementation: the ==only completely accurate== method, with high cost/risk and changing environments.', 'الـ implementation: ==الوحيدة الدقيقة تمامًا==، بس غالية وخطرة والبيئة بتتغير.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Deterministic modeling', definition: t('Analytic evaluation computing exact performance on one predetermined workload.', 'بنحسب الأداء بالظبط على workload واحدة معروفة.') },
    { term: 'Queueing model', definition: t('Models the computer probabilistically as a network of servers with waiting queues.', 'الكمبيوتر كأنه شبكة servers وكل واحد ليه queue، وبنستخدم احتمالات.') },
    { term: 'Little’s formula', definition: t('`n = λ × W` in steady state, valid for any scheduling algorithm and arrival distribution.', '`n = λ × W` في الـ steady state، ومع أي scheduling algorithm وأي arrival distribution.') },
    { term: 'Simulation', definition: t('A programmed system model with a clock variable driven by distributions or trace tapes.', 'برنامج بيقلّد النظام وفيه clock، وبيشتغل بأرقام عشوائية أو trace tapes.') },
    { term: 'Trace tape', definition: t('A recording of real system events replayed across candidate scheduling simulations.', 'تسجيل لأحداث حصلت فعلًا، بنشغّله تاني عشان نقارن الـ algorithms.') },
  ],
}
