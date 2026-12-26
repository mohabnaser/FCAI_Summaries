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
  tldr: t(
    'MLQ permanently assigns processes to separate queues (by memory size, priority, or type) with per-queue algorithms — fixed priority between queues can ==starve== lower queues, while varying quantum sizes across levels gives interactive jobs fast response and batch jobs low overhead. ==MLFQ== lets processes **move between queues** (enabling aging). Multiple CPUs enable ==load sharing==; SMP with private queues needs ==load balancing== (push/pull migration) balanced against processor affinity and NUMA locality.',
    'توزّع `MLQ` العمليات بشكل دائم على طوابير منفصلة (حسب حجم الذاكرة أو الأولوية أو النوع) ولكل طابور خوارزميته — والأولوية الثابتة قد تسبب ==starvation==، كما أن تنويع أحجام الـ quantum بين المستويات يمنح المهام التفاعلية استجابة سريعة ومهام الـ batch كفاءة عالية. أما ==MLFQ== فتسمح بـ **انتقال العمليات بين الطوابير** (وتنفيذ الـ aging). وتتيح المعالجات المتعددة ==load sharing==، وتحتاج `SMP` ذات الطوابير الخاصة إلى ==load balancing== مع مراعاة الـ affinity وذاكرة NUMA.',
  ),
  summary: t(
    'Multilevel Queues (permanent queues, per-queue algorithms, fixed priority vs time slicing, why quantum sizes vary by level) and Multilevel Feedback Queues (dynamic movement, 5 parameters, Q0/Q1/Q2 example); then Multiple-Processor Scheduling: load sharing, homogeneous processors, AMP vs SMP, processor affinity, NUMA locality, and push/pull load balancing.',
    'الطوابير متعددة المستويات (`MLQ`: الطوابير الدائمة، الأولوية الثابتة مقابل التقسيم الزمني، وفائدة اختلاف أحجام الـ quantum بين المستويات) و `MLFQ` (الانتقال بين الطوابير ومعاملاتها الخمسة ومثال `Q0/Q1/Q2`)؛ ثم جدولة متعددة المعالجات: `load sharing`، المعالجات المتجانسة، `AMP` مقابل `SMP`، الـ `processor affinity`، و `NUMA`، وموازنة الحمل بالـ `push` و `pull`.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-c6-multilevel',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Real systems run sharply different workloads simultaneously — interactive tasks needing immediate response alongside long background batch jobs. Partitioning the ready queue into **multiple queues** lets each class run the scheduling algorithm and time-quantum size best suited to it.',
        'تشغّل الأنظمة الحقيقية أحمالًا متباينة في آن واحد — مهام تفاعلية تحتاج استجابة فورية إلى جانب مهام `batch` طويلة. تقسيم طابور الجاهزين إلى **طوابير متعددة** يتيح لكل فئة العمل بالخوارزمية وحجم الشريحة الأنسب لها.',
      ),
    },

    part(
      t('Multilevel queue (MLQ)', 'الطوابير متعددة المستويات (Multilevel Queue)'),
      t('Permanent queues assigned by process attributes, each running its own algorithm.', 'طوابير دائمة يتحدد موقع العملية فيها حسب خصائصها، ولكل طابور خوارزميته المستقلة.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Foreground (interactive)', icon: 'keyboard', tone: 'cyan', tagline: t('Needs fast interactive response', 'تحتاج استجابة تفاعلية سريعة') },
      right: { title: 'Background (batch)', icon: 'archive', tone: 'violet', tagline: t('Needs high CPU efficiency', 'تحتاج كفاءة معالجة عالية') },
      rows: [
        {
          aspect: t('Queue algorithm', 'خوارزمية الطابور'),
          left: t('==Round Robin (RR)==', 'خوارزمية ==Round Robin (RR)=='),
          right: t('==FCFS==', 'خوارزمية ==FCFS=='),
        },
        {
          aspect: t('Assignment rule', 'قاعدة التعيين'),
          left: t('**Permanently assigned** based on ==memory size, process priority, or process type==.', 'تُعيَّن **بشكل دائم** بناءً على ==حجم الذاكرة أو أولوية العملية أو نوعها==.'),
          right: t('**Permanently assigned** — processes never move between queues in plain MLQ.', 'تُعيَّن **بشكل دائم** — لا تنتقل العمليات بين الطوابير في `MLQ` العادية.'),
        },
      ],
      verdict: t(
        'Why use MLQ over a single queue? Processes are permanently classified by attributes (memory size, priority, type), and **each queue applies its own scheduling algorithm**.',
        'سبب استخدام `MLQ` بدل طابور واحد: تصنيف العمليات دائمًا حسب خصائصها (حجم الذاكرة أو الأولوية أو النوع)، وتطبيق **خوارزمية مستقلة لكل طابور**.',
      ),
    },
    {
      kind: 'cards',
      columns: 2,
      intro: t('Scheduling must also decide how CPU time is allocated **between** the queues:', 'يجب أيضًا تحديد كيفية توزيع وقت المعالج **بين** الطوابير نفسها:'),
      items: [
        {
          icon: 'trending',
          tag: 'policy 1',
          title: 'Fixed-priority scheduling',
          body: t(
            'Serve all processes from foreground before any background process runs. ==Possibility of starvation==: lower-priority queues wait indefinitely while higher queues stay busy.',
            'خدمة جميع عمليات الـ `foreground` قبل تشغيل أي عملية `background`. يعرض الطوابير الدنيا لـ ==احتمال starvation== طالما الطوابير العليا مشغولة.',
          ),
          tone: 'rose',
        },
        {
          icon: 'split',
          tag: 'policy 2',
          title: 'Time slicing between queues',
          body: t(
            'Each queue receives a guaranteed share of CPU time — for example, **80% to foreground in RR** and **20% to background in FCFS** — eliminating starvation.',
            'يحصل كل طابور على حصة زمنية مضمونة — مثلًا **80% للـ foreground بالـ RR** و **20% للـ background بالـ FCFS** — مما يمنع الـ starvation.',
          ),
          tone: 'teal',
        },
      ],
      trap: t(
        'A multilevel queue using **fixed priority** between queues **can suffer from starvation**! Time slicing prevents it — and in plain MLQ, processes **cannot** move between queues.',
        'تعاني الـ `multilevel queue` ذات **الأولوية الثابتة** من **احتمال starvation**، ويمنعها التقسيم الزمني — وفي `MLQ` العادية **لا يمكن** للعملية الانتقال بين الطوابير.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Advantage of different time-quantum sizes across levels', 'فائدة اختلاف أحجام الـ Time Quantum بين مستويات الطوابير'),
      body: t(
        'Processes needing **frequent servicing** (such as **interactive** or I/O-bound processes) are placed in higher-priority queues with a ==smaller time quantum== so they get quick CPU turns and **low response time**. Processes needing **less frequent servicing** (long **CPU-bound / batch** processes) are placed in lower-priority queues with a ==larger time quantum== so they execute longer bursts per turn with **fewer context switches** and higher CPU efficiency.',
        'العمليات التي تحتاج **خدمة متكررة** (كالعمليات **التفاعلية** و `I/O-bound`) توضع في طوابير أعلى ذات ==time quantum صغير== لضمان سرعة الاستجابة (`low response time`). أما العمليات الطويلة (`CPU-bound / batch`) فتوضع في طوابير أدنى ذات ==time quantum أكبر== لتقليل عدد تبديلات السياق (`context-switch overhead`) ورفع كفاءة المعالج.',
      ),
    },
    {
      kind: 'layers',
      title: t('Five-level priority queue hierarchy', 'التدرج الهرمي لخمسة مستويات أولوية'),
      axis: { top: 'highest priority', bottom: 'lowest priority' },
      layers: [
        { label: 'System processes', icon: 'settings', tone: 'rose' },
        { label: 'Interactive processes', icon: 'keyboard', tone: 'amber' },
        { label: 'Interactive editing processes', icon: 'file', tone: 'cyan' },
        { label: 'Batch processes', icon: 'archive', tone: 'violet' },
        { label: 'Student processes', icon: 'users', tone: 'teal' },
      ],
      caption: t(
        'Under fixed priority, each level runs only when every queue above it is empty.',
        'تحت الأولوية الثابتة لا يعمل أي مستوى إلا بعد فراغ جميع الطوابير الأعلى منه.',
      ),
    },

    part(
      t('Multilevel feedback queue (MLFQ)', 'الطوابير متعددة المستويات بالتغذية الراجعة (MLFQ)'),
      t('Processes move dynamically between queues based on observed CPU burst behavior.', 'تنتقل العمليات ديناميكيًا بين الطوابير تبعًا لسلوكها الفعلي على المعالج.'),
    ),
    {
      kind: 'definition',
      term: 'Multilevel feedback queue (MLFQ)',
      definition: t(
        'A multilevel scheduling algorithm in which ==a process can move between the various queues==. ==Aging== can be implemented this way by promoting processes that wait too long in a lower-priority queue.',
        'خوارزمية جدولة متعددة الطوابير تسمح للعملية بـ ==الانتقال بين الطوابير المختلفة==، ويمكن تنفيذ ==aging== عبر ترقية العمليات التي طال انتظارها في طابور أدنى.',
      ),
    },
    {
      kind: 'table',
      caption: t('The five parameters defining an MLFQ scheduler', 'المعاملات الخمسة التي تعرّف خوارزمية MLFQ'),
      headers: [
        t('Parameter', 'المعامل'),
        t('What it determines', 'ما الذي يحدده'),
        t('Three-queue example', 'مثال الطوابير الثلاثة'),
      ],
      rows: [
        [t('Number of queues', 'عدد الطوابير'), t('How many priority levels exist', 'عدد مستويات الأولوية'), t('3 queues (`Q0, Q1, Q2`)', '3 طوابير (`Q0, Q1, Q2`)')],
        [t('Scheduling algorithm per queue', 'خوارزمية كل طابور'), t('Policy inside each queue', 'سياسة الجدولة داخل كل مستوى'), t('`Q0`: RR 8 · `Q1`: RR 16 · `Q2`: FCFS', '`Q0`: RR 8 · `Q1`: RR 16 · `Q2`: FCFS')],
        [t('Upgrade method', 'قاعدة الترقية'), t('When to upgrade (promote) a process', 'متى تُرقّى عملية لطابور أعلى'), t('Promote long-waiting `Q2` jobs (aging)', 'ترقية عمليات `Q2` المنتظرة طويلًا (aging)')],
        [t('Demotion method', 'قاعدة الهبوط'), t('When to demote a process', 'متى تُخفض عملية لطابور أدنى'), t('Demote if unfinished after `8 ms` (`Q0`) or `16 ms` (`Q1`)', 'الهبوط إذا لم تنتهِ بعد `8 ms` في `Q0` أو `16 ms` في `Q1`')],
        [t('Entry queue method', 'طابور الدخول'), t('Which queue a process enters when needing service', 'أي طابور تدخله العملية عند طلب الخدمة'), t('All new jobs enter `Q0`', 'تدخل جميع العمليات الجديدة إلى `Q0`')],
      ],
    },
    {
      kind: 'layers',
      title: t('Three-queue MLFQ cascade (`Q0 → Q1 → Q2`)', 'تدرج الـ MLFQ بثلاثة طوابير (`Q0 → Q1 → Q2`)'),
      layers: [
        {
          label: 'Q0 — RR, time quantum = 8 ms (served FCFS)',
          tone: 'cyan',
          detail: t(
            'A new job enters `Q0`, which is **served FCFS**. When it gains the CPU it receives **8 ms**; if it does not finish, it is moved to `Q1`.',
            'تدخل العملية الجديدة إلى `Q0` (وتُخدم بترتيب FCFS) لتحصل على **8 ms**؛ وإذا لم تنتهِ تنتقل إلى `Q1`.',
          ),
        },
        {
          label: 'Q1 — RR, time quantum = 16 ms (served FCFS)',
          tone: 'violet',
          detail: t(
            'Served **only when `Q0` is empty** (again served FCFS) and receives **16 additional ms**. If still incomplete, it is preempted and moved to `Q2`.',
            'تُخدم **فقط عند فراغ `Q0`** (بترتيب FCFS) وتحصل على **16 ms إضافية**؛ وإذا لم تنتهِ تُقاطَع وتُنقل إلى `Q2`.',
          ),
        },
        {
          label: 'Q2 — FCFS',
          tone: 'amber',
          detail: t(
            'Runs **only when both `Q0` and `Q1` are empty**. Long CPU-bound jobs execute here with larger turns and no quantum slicing; aging may upgrade waiting jobs.',
            'تعمل **فقط عند فراغ `Q0` و `Q1` معًا**. تُنفَّذ هنا العمليات الطويلة دون تقسيم متكرر، مع إمكانية الترقية عبر الـ aging.',
          ),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'mlfq-sim',
      title: t('Interactive simulator: MLQ policies & MLFQ cascade', 'محاكي تفاعلي: سياسات MLQ وتدرّج MLFQ'),
      caption: t(
        'Compare MLQ fixed-priority starvation vs 80/20 time slicing, then step through the `Q0 (8) → Q1 (16) → Q2 (FCFS)` MLFQ cascade.',
        'قارن في `MLQ` بين الـ starvation مع الأولوية الثابتة والتقسيم الزمني `80/20`، ثم تتبّع هبوط العمليات في `MLFQ`.',
      ),
    },

    part(
      t('Multiple-processor scheduling', 'جدولة الأنظمة متعددة المعالجات'),
      t('Load sharing, homogeneous processors, AMP vs SMP, processor affinity, NUMA, and load balancing.', 'مشاركة الحمل (`load sharing`)، المعالجات المتجانسة، AMP مقابل SMP، الـ affinity، ذاكرة NUMA، وموازنة الحمل.'),
    ),
    {
      kind: 'lead',
      text: t(
        'With multiple CPUs, ==load sharing== becomes possible, but CPU scheduling becomes significantly more complex. Assuming **homogeneous processors** (any processor can run any process in the ready queue), systems choose between asymmetric and symmetric designs.',
        'مع تعدد المعالجات تصبح ==مشاركة الحمل (`load sharing`)== ممكنة، لكن جدولة المعالج تصبح أكثر تعقيدًا. وبافتراض **معالجات متجانسة (`homogeneous processors`)** — حيث يمكن لأي معالج تشغيل أي عملية في طابور الجاهزين — تختار الأنظمة بين التصميم غير المتماثل والمتماثل.',
      ),
    },
    {
      kind: 'versus',
      left: { title: 'Asymmetric multiprocessing', icon: 'server', tone: 'violet', tagline: t('One master CPU accesses system structures', 'معالج master واحد يدير هياكل النظام') },
      right: { title: 'Symmetric multiprocessing (SMP)', icon: 'boxes', tone: 'cyan', tagline: t('Each processor is self-scheduling', 'كل معالج يجدول نفسه بنفسه') },
      rows: [
        {
          aspect: t('System data structures', 'هياكل بيانات النظام'),
          left: t('Only **one master processor** accesses system data structures (no kernel lock sharing).', '**معالج master واحد فقط** يصل لهياكل بيانات النظام (دون تعقيد مشاركة الأقفال).'),
          right: t('Every processor accesses scheduling structures using proper synchronization.', 'يصل كل معالج لهياكل الجدولة مع ضبط التزامن.'),
        },
        {
          aspect: t('Other CPUs', 'باقي المعالجات'),
          left: t('Execute **user code only**.', 'تنفّذ **كود المستخدم فقط**.'),
          right: t('**Self-scheduling** from a common ready queue or private per-CPU ready queues.', '**تجدول نفسها ذاتيًا** من طابور مشترك أو طابور خاص لكل معالج.'),
        },
        {
          aspect: t('Prevalence', 'الشيوع'),
          left: t('Simpler, but master can bottleneck.', 'أبسط، لكن المعالج الرئيسي قد يصبح عنق زجاجة.'),
          right: t('==Currently, most common== across modern operating systems.', '==الأكثر شيوعًا حاليًا== في أنظمة التشغيل الحديثة.'),
        },
      ],
    },
    {
      kind: 'definition',
      term: 'Load balancing',
      definition: t(
        'Attempts to keep the workload ==evenly distributed across all processors== on an SMP system. It is **necessary only when each processor has its own private queue** of ready processes (unnecessary with a single common ready queue).',
        'محاولة إبقاء الحمل ==موزعًا بالتساوي على جميع المعالجات== في أنظمة SMP، وهو **ضروري فقط عندما يمتلك كل معالج طابورًا خاصًا به** (وغير لازم عند وجود طابور مشترك واحد).',
      ),
      detail: t(
        'Implemented via **Push migration** (a periodic task checks each processor’s load and pushes tasks from an overloaded CPU to less-busy CPUs) and **Pull migration** (an idle processor pulls a waiting task from a busy processor).',
        'يُنفَّذ بطريقتين: **Push migration** (مهمة دورية تفحص الحمل وتدفع المهام من المعالج المزدحم إلى الأقل ازدحامًا) و **Pull migration** (يسحب المعالج الفارغ مهمة منتظرة من معالج مشغول).',
      ),
      trap: t(
        'Load balancing often **counteracts processor affinity**: migrating a process balances CPU load, but loses the warm cache state built on its previous processor.',
        'غالبًا ما **يتعارض توزيع الحمل مع الـ processor affinity**: فنقل العملية يوازن الحمل لكنه يفقد البيانات الدافئة المخزّنة في الـ cache على المعالج السابق.',
      ),
    },
    {
      kind: 'cards',
      columns: 3,
      title: t('Processor affinity & NUMA', 'الـ Processor Affinity وذاكرة NUMA'),
      items: [
        {
          icon: 'link',
          tag: 'soft vs hard',
          title: 'Processor affinity',
          body: t(
            'A process has affinity for the CPU it runs on (warm cache). **Soft affinity**: OS tries to keep it there but may migrate it. **Hard affinity**: restricts allowed CPUs (variations include **processor sets**).',
            'تميل العملية للبقاء على المعالج الذي يحتفظ ببياناتها في الـ cache. **Soft affinity**: محاولة دون إلزام. **Hard affinity**: تقييد صارم على معالجات محددة (ومن صوره **processor sets**).',
          ),
          tone: 'cyan',
        },
        {
          icon: 'memory',
          tag: 'locality',
          title: 'NUMA architecture',
          body: t(
            'In **Non-Uniform Memory Access (NUMA)**, a CPU accesses its **local memory fast** and another node’s **remote memory slowly** — memory-placement algorithms therefore consider processor affinity.',
            'في معمارية **NUMA** يصل المعالج إلى **ذاكرته المحلية بسرعة** وإلى **ذاكرة عقدة أخرى ببطء**؛ لذا تراعي خوارزميات تخصيص الذاكرة مبدأ الـ `affinity`.',
          ),
          tone: 'violet',
        },
        {
          icon: 'boxes',
          tag: 'homogeneous',
          title: 'Homogeneous processors',
          body: t(
            'When all CPUs are identical, **any processor can run any process** in the ready queue — enabling flexible **load sharing**.',
            'عندما تتطابق المعالجات يمكن **لأي معالج تشغيل أي عملية** في طابور الجاهزين، مما يتيح **مشاركة الحمل (`load sharing`)** بمرونة.',
          ),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'multiprocessor-lab',
      title: t('Interactive lab: AMP, SMP queues, Push/Pull migration & NUMA', 'معمل تفاعلي: AMP و SMP ونقل المهام Push/Pull وذاكرة NUMA'),
      caption: t(
        'Test Push and Pull migration on private SMP queues, see why Hard Affinity pins a process, and compare NUMA local vs remote memory paths.',
        'جرّب `Push` و `Pull migration` على طوابير SMP الخاصة، ولاحظ تثبيت الـ `Hard Affinity`، وقارن مسار الذاكرة المحلية والبعيدة في `NUMA`.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('MLQ: permanent queues (memory size, priority, type), per-queue algorithms; fixed priority can ==starve== lower queues, whereas `80/20` time slicing prevents starvation.', 'خوارزمية `MLQ`: طوابير دائمة لكل منها خوارزمية؛ الأولوية الثابتة قد تسبب ==starvation== بينما التقسيم الزمني (`80/20`) يمنعها.'),
        t('Varying quantum sizes across levels gives interactive queues **smaller `q`** (fast response) and batch queues **larger `q`** (low context-switch overhead).', 'تنويع أحجام الـ quantum يمنح الطوابير التفاعلية **`q` أصغر** لاستجابة سريعة وطوابير الـ batch **`q` أكبر** لتقليل تبديلات السياق.'),
        t('==MLFQ== lets processes **move between queues** (`Q0 RR 8 → Q1 RR 16 → Q2 FCFS`) and implements **aging**.', 'تسمح ==MLFQ== بـ **انتقال العمليات بين الطوابير** وتنفيذ الـ **aging**.'),
        t('Multiple CPUs enable ==load sharing==; **SMP** is most common, and private queues require ==load balancing== (`push` & `pull` migration) balanced with **processor affinity** and **NUMA**.', 'تتيح المعالجات المتعددة ==load sharing==؛ ونظام `SMP` هو الأشهر، وتحتاج الطوابير الخاصة إلى ==load balancing== مع مراعاة الـ `affinity` و `NUMA`.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Multilevel queue', definition: t('Ready queue partitioned into permanent queues, each with its own scheduling algorithm.', 'تقسيم طابور الجاهزين إلى طوابير دائمة، لكل منها خوارزمية جدولة مستقلة.') },
    { term: 'Multilevel feedback queue', definition: t('Multilevel scheduler allowing processes to move between queues (supporting aging).', 'جدولة متعددة الطوابير تسمح بانتقال العمليات بينها ديناميكيًا لتنفيذ الـ aging.') },
    { term: 'Load sharing', definition: t('Distributing process execution across multiple CPUs in a multiprocessor system.', 'مشاركة تنفيذ العمليات عبر عدة معالجات في النظام متعدد المعالجات.') },
    { term: 'Homogeneous processors', definition: t('Identical CPUs where any processor can run any process in the ready queue.', 'معالجات متطابقة يمكن لأي منها تشغيل أي عملية في طابور الجاهزين.') },
    { term: 'SMP', definition: t('Symmetric multiprocessing: every processor is self-scheduling from a common or private queue.', 'تعدد المعالجات المتماثل: كل معالج يجدول نفسه من طابور مشترك أو خاص.') },
    { term: 'Processor affinity', definition: t('Tendency for a process to stay on the CPU holding its warm cache (soft or hard; processor sets).', 'ميل العملية للبقاء على المعالج المحتفظ ببياناتها في الـ cache (`soft` أو `hard` أو `processor sets`).') },
    { term: 'NUMA', definition: t('Non-Uniform Memory Access: fast local memory access vs slow remote node memory access.', 'وصول غير منتظم للذاكرة: وصول سريع للذاكرة المحلية وبطيء لذاكرة العقد البعيدة.') },
    { term: 'Push / pull migration', definition: t('Load balancing: periodic task pushes tasks off overloaded CPUs; idle CPU pulls waiting tasks.', 'موازنة الحمل: مهمة دورية تدفع المهام من معالج مزدحم، أو معالج فارغ يسحب مهمة منتظرة.') },
  ],
}
