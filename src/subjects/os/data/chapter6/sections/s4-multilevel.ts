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
  examWeight: 'core',
  tldr: t(
    'MLQ partitions processes permanently by attributes (memory size, priority, type) so each queue runs its own algorithm — fixed priority between queues can ==starve== lower queues. ==MLFQ== lets processes move between queues (supporting aging). On SMP with private queues, ==load balancing== (push/pull migration) trades off against processor affinity and NUMA locality.',
    'الـ MLQ تقسّم العمليات بشكل دائم حسب خصائصها (حجم الذاكرة أو الأولوية أو النوع) بحيث لكل queue خوارزميتها — والأولوية الثابتة بين الـ queues قد تسبب ==starvation==. أما ==MLFQ== فتسمح بانتقال العمليات بين الـ queues (لتنفيذ aging). وفي SMP ذات الـ private queues نحتاج ==load balancing== (بـ push و pull migration) مع موازنته ضد processor affinity و NUMA.',
  ),
  summary: t(
    'Combining algorithms with Multilevel Queues (permanent queues, each with its own policy, fixed priority vs time slicing) and Multilevel Feedback Queues (dynamic movement, 5 design parameters, and the Q0/Q1/Q2 example); then Multiprocessor Scheduling: AMP vs SMP, common vs private ready queues, processor affinity, NUMA locality, and push/pull load balancing.',
    'دمج الخوارزميات في الـ Multilevel Queue (queues دائمة، لكل منها خوارزمية، وبينها أولوية ثابتة أو تقسيم زمني) والـ Multilevel Feedback Queue (حركة ديناميكية بين الـ queues و 5 معايير تصميم ومثال `Q0 / Q1 / Q2`)؛ ثم جدولة متعددة المعالجات: AMP مقابل SMP، الطابور المشترك مقابل الخاص، الـ processor affinity، محلية ذاكرة NUMA، وموازنة الحمل بالـ push والـ pull migration.',
  ),
  estimatedMinutes: 14,
  quizId: 'quiz-c6-multilevel',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Real systems run sharply different workloads at once — interactive editors alongside overnight batch jobs. Rather than forcing one policy on every process, partition the ready queue into **several queues** and match each class of work to the algorithm it needs.',
        'الأنظمة الحقيقية بتشغّل أنواع شغل مختلفة جدًا في نفس الوقت — محررات تفاعلية جنب مهام batch طويلة. بدل ما نفرض خوارزمية واحدة على الكل، بنقسّم الـ ready queue لـ **عدة queues** وندّي كل فئة الخوارزمية الأنسب لها.',
      ),
    },

    part(
      t('Multilevel queue (MLQ)', 'خوارزمية Multilevel Queue (MLQ)'),
      t('Permanent queues assigned by process attributes, each running its own algorithm.', 'طوابير دائمة يتحدد مكان العملية فيها حسب خصائصها، ولكل طابور خوارزميته الخاصة.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Foreground (interactive)', icon: 'keyboard', tone: 'cyan', tagline: t('Needs fast response', 'تحتاج استجابة سريعة') },
      right: { title: 'Background (batch)', icon: 'archive', tone: 'violet', tagline: t('Needs steady throughput', 'تحتاج throughput مستقر') },
      rows: [
        {
          aspect: t('Queue algorithm', 'خوارزمية الطابور'),
          left: t('==Round Robin (RR)==', 'خوارزمية ==Round Robin (RR)=='),
          right: t('==FCFS==', 'خوارزمية ==FCFS=='),
        },
        {
          aspect: t('Assignment rule', 'معيار التوزيع'),
          left: t('**Permanently assigned** by ==memory size, process priority, or process type==', 'تُعيَّن **بشكل دائم** حسب ==حجم الذاكرة أو أولوية العملية أو نوعها=='),
          right: t('**Permanently assigned** — processes never switch queues in plain MLQ', 'تُعيَّن **بشكل دائم** — ولا تنتقل العمليات بين الطوابير في MLQ العادية'),
        },
      ],
      verdict: t(
        'Two key reasons to use MLQ: processes are grouped permanently by attributes (memory size, priority, type), and **each queue runs its own scheduling algorithm**.',
        'سببان أساسيان لاستخدام MLQ: تصنيف العمليات بشكل دائم حسب خصائصها (حجم الذاكرة أو الأولوية أو النوع)، وإعطاء **كل queue خوارزمية scheduling مستقلة**.',
      ),
    },
    {
      kind: 'cards',
      columns: 2,
      intro: t('Scheduling must also decide how CPU time is divided **between** the queues:', 'ولازم نحدد كمان إزاي يتوزع وقت الـ CPU **بين** الطوابير نفسها:'),
      items: [
        {
          icon: 'trending',
          tag: 'policy 1',
          title: 'Fixed-priority scheduling',
          body: t(
            'Serve all foreground jobs before any background job runs. ==Possibility of starvation==: background processes never run while foreground work keeps arriving.',
            'خدمة كل عمليات الـ foreground قبل تشغيل أي عملية background. فيها ==احتمال starvation==: الـ background قد لا تعمل أبدًا طالما تصل مهام foreground.',
          ),
          tone: 'rose',
        },
        {
          icon: 'split',
          tag: 'policy 2',
          title: 'Time slicing between queues',
          body: t(
            'Give each queue a guaranteed share of CPU time — e.g., **80% to foreground (RR)** and **20% to background (FCFS)** — preventing starvation.',
            'إعطاء كل queue نسبة مضمونة من وقت الـ CPU — مثلًا **80% للـ foreground بالـ RR** و **20% للـ background بالـ FCFS** — مما يمنع الـ starvation.',
          ),
          tone: 'teal',
        },
      ],
      trap: t(
        'A multilevel queue with **fixed priority** between queues **CAN suffer from starvation**! Only time slicing prevents it — and in plain MLQ, processes **cannot** move between queues.',
        'خوارزمية الـ multilevel queue ذات الـ **fixed priority** بين الطوابير **ممكن تعاني من starvation**! فقط الـ time slicing يمنعها — وفي MLQ العادية **لا يمكن** للعمليات الانتقال بين الطوابير.',
      ),
    },
    {
      kind: 'layers',
      title: t('Five-level priority queue hierarchy', 'التدرج الهرمي لخمس مستويات أولوية'),
      axis: { top: 'highest priority', bottom: 'lowest priority' },
      layers: [
        { label: 'System processes', icon: 'settings', tone: 'rose' },
        { label: 'Interactive processes', icon: 'keyboard', tone: 'amber' },
        { label: 'Interactive editing processes', icon: 'file', tone: 'cyan' },
        { label: 'Batch processes', icon: 'archive', tone: 'violet' },
        { label: 'Student processes', icon: 'users', tone: 'teal' },
      ],
      caption: t(
        'Under fixed priority, a batch process runs only when all three queues above it are empty, and a student process only when all four higher queues are empty.',
        'مع الأولوية الثابتة، عملية الـ batch لا تعمل إلا عندما تفرغ الطوابير الثلاثة فوقها، وعملية الـ student لا تعمل إلا بعد فراغ الأربعة جميعًا.',
      ),
    },

    part(
      t('Multilevel feedback queue (MLFQ)', 'خوارزمية Multilevel Feedback Queue (MLFQ)'),
      t('Processes move dynamically between queues based on observed CPU behavior.', 'العمليات تتنقل ديناميكيًا بين الطوابير بناءً على سلوكها الفعلي على الـ CPU.'),
    ),
    {
      kind: 'definition',
      term: 'Multilevel feedback queue (MLFQ)',
      definition: t(
        'A multilevel scheduler in which ==a process can move between the various queues==. Promoting a process that waits too long in a lower queue naturally implements ==aging==.',
        'جدولة متعددة المستويات تسمح للعملية بـ ==الانتقال بين الطوابير المختلفة==. وترقية عملية طال انتظارها في طابور سفلي تنفّذ آلية الـ ==aging== تلقائيًا.',
      ),
    },
    {
      kind: 'table',
      caption: t('The five design parameters of an MLFQ scheduler', 'المعايير الخمسة لتصميم خوارزمية MLFQ'),
      headers: [
        t('Parameter', 'المعيار'),
        t('What it determines', 'ما الذي يحدده'),
        t('3-queue example', 'مثال التلات طوابير'),
      ],
      rows: [
        [t('Number of queues', 'عدد الطوابير'), t('How many priority levels exist', 'عدد مستويات الأولوية'), t('3 queues (`Q0, Q1, Q2`)', '3 طوابير (`Q0, Q1, Q2`)')],
        [t('Algorithm per queue', 'خوارزمية كل طابور'), t('Scheduling policy inside each level', 'سياسة الجدولة داخل كل مستوى'), t('`Q0`: RR 8 · `Q1`: RR 16 · `Q2`: FCFS', '`Q0` بالـ RR (8) · `Q1` بالـ RR (16) · `Q2` بالـ FCFS')],
        [t('Upgrade rule', 'قاعدة الترقية'), t('When to promote a process to a higher queue', 'متى نرقّي عملية لطابور أعلى'), t('Promote long-waiting `Q2` jobs (aging)', 'ترقية عمليات `Q2` بعد انتظار طويل (aging)')],
        [t('Demotion rule', 'قاعدة الهبوط'), t('When to demote a process to a lower queue', 'متى ننزّل عملية لطابور أقل'), t('Exceeds `8 ms` in `Q0` or `16 ms` in `Q1`', 'إذا تجاوزت `8 ms` في `Q0` أو `16 ms` في `Q1`')],
        [t('Entry queue rule', 'طابور الدخول'), t('Which queue a process enters when requesting service', 'أي طابور تدخله العملية عند طلب الخدمة'), t('All new jobs enter top queue `Q0`', 'كل العمليات الجديدة تدخل `Q0` الأعلى')],
      ],
    },
    {
      kind: 'layers',
      title: t('The classic three-queue MLFQ (`Q0 → Q1 → Q2`)', 'المثال القياسي لـ MLFQ بثلاثة طوابير (`Q0 → Q1 → Q2`)'),
      layers: [
        {
          label: 'Q0 — RR, quantum = 8 ms',
          tone: 'cyan',
          detail: t(
            'Every new job enters here and gets **one 8 ms slice**. Short / I/O-bound bursts that finish or yield within 8 ms stay at top priority; unfinished jobs demote to `Q1`.',
            'كل عملية جديدة تدخل هنا وتأخذ **شريحة 8 ms واحدة**. العمليات القصيرة أو الـ I/O-bound التي تنتهي أو تطلب I/O خلال 8 ms تظل في أعلى أولوية؛ أما من لم تنتهِ فتنزل إلى `Q1`.',
          ),
        },
        {
          label: 'Q1 — RR, quantum = 16 ms',
          tone: 'violet',
          detail: t(
            'Runs **only while Q0 is empty** (a new arrival in `Q0` preempts `Q1`). Gets an extra **16 ms**; if still unfinished, preempted and demoted to `Q2`.',
            'تعمل **فقط عندما يفرغ Q0** (وصول عملية جديدة في `Q0` يقاطع `Q1`). تأخذ **16 ms** إضافية؛ وإذا لم تنتهِ تُقاطَع وتنزل إلى `Q2`.',
          ),
        },
        {
          label: 'Q2 — FCFS (with optional aging)',
          tone: 'amber',
          detail: t(
            'Runs **only when both Q0 and Q1 are empty**. Long CPU-bound jobs settle here; **aging** can promote long-waiting `Q2` jobs upward to prevent starvation.',
            'تعمل **فقط عند فراغ Q0 و Q1 معًا**. تستقر هنا العمليات الطويلة الـ CPU-bound؛ ويمكن تطبيق **aging** لترقيتها ومنع الـ starvation.',
          ),
        },
      ],
      caption: t(
        'MLFQ automatically separates interactive jobs (which finish inside `Q0`) from long CPU-bound jobs (which sink to `Q2`) without knowing burst lengths in advance.',
        'خوارزمية MLFQ تفصل تلقائيًا بين المهام التفاعلية القصيرة (التي تنتهي داخل `Q0`) والمهام الطويلة (التي تهبط إلى `Q2`) دون معرفة طول الـ burst مسبقًا.',
      ),
    },
    {
      kind: 'visual',
      id: 'mlfq-sim',
      title: t('Trace three jobs through the MLFQ levels', 'تتبّع ثلاث عمليات عبر مستويات الـ MLFQ'),
      caption: t(
        'Watch how short bursts complete in `Q0` while longer bursts step down to `Q1` and `Q2`, and notice that lower queues pause whenever a higher queue has ready work.',
        'راقب كيف تنتهي الـ bursts القصيرة في `Q0` بينما تهبط الأطول إلى `Q1` و `Q2`، ولاحظ أن أي طابور سفلي يتوقف بمجرد وجود عمل في طابور أعلى.',
      ),
    },

    part(
      t('Multiple-processor scheduling', 'جدولة الأنظمة متعددة المعالجات'),
      t('AMP vs SMP, common vs private queues, NUMA locality, and load balancing.', 'مقارنة AMP و SMP، والطابور المشترك مقابل الخاص، وذاكرة NUMA، وموازنة الحمل.'),
    ),
    {
      kind: 'lead',
      text: t(
        'Scheduling becomes significantly more complex with multiple CPUs. Assuming **homogeneous processors** (any processor can run any process), the OS must choose how processors coordinate scheduling and keep workloads balanced.',
        'الجدولة بتصبح أعقد بوضوح مع وجود أكثر من CPU. بافتراض **homogeneous processors** (أي معالج يقدر يشغّل أي عملية)، لازم الـ OS يحدد إزاي المعالجات تنسّق الجدولة وتوزّع الحمل بكفاءة.',
      ),
    },
    {
      kind: 'versus',
      left: { title: 'Asymmetric multiprocessing', icon: 'server', tone: 'violet', tagline: t('One master server handles all scheduling', 'معالج رئيسي (master) واحد يدير كل الجدولة') },
      right: { title: 'Symmetric multiprocessing (SMP)', icon: 'boxes', tone: 'cyan', tagline: t('Every processor is self-scheduling', 'كل معالج يجدول نفسه بنفسه') },
      rows: [
        {
          aspect: t('System data structures', 'هياكل بيانات النظام'),
          left: t('Accessed by **only one master CPU** — eliminates data-sharing locks', 'يصل لها **معالج master واحد فقط** — بلا تعارض على البيانات المشتركة'),
          right: t('Every CPU accesses scheduling structures (needs careful synchronization)', 'كل معالج يصل لهياكل الجدولة (يتطلب تزامنًا دقيقًا)'),
        },
        {
          aspect: t('Other CPUs', 'باقي المعالجات'),
          left: t('Execute **user code only**', 'تنفّذ **كود المستخدم فقط**'),
          right: t('**Self-schedule** from a common ready queue or private per-CPU queues', '**تجدول نفسها** من طابور مشترك أو طابور خاص لكل معالج'),
        },
        {
          aspect: t('Adoption', 'الانتشار'),
          left: t('Simple, but the single master becomes a bottleneck', 'بسيط لكن المعالج الرئيسي يصبح عنق زجاجة'),
          right: t('==Most common== in modern operating systems (Windows, Linux, macOS)', '==الأكثر شيوعًا== في كل أنظمة التشغيل الحديثة'),
        },
      ],
      trap: t(
        'In **Asymmetric** multiprocessing only the master touches system data structures; in ==SMP== every CPU is self-scheduling.',
        'في الـ **Asymmetric** المعالج الرئيسي فقط يتعامل مع هياكل النظام؛ أما في ==SMP== فكل معالج يجدول نفسه بنفسه.',
      ),
    },
    {
      kind: 'compare',
      left: {
        title: 'SMP: Common Ready Queue',
        points: [
          t('All CPUs pull from **one shared ready queue** — naturally balanced.', 'كل المعالجات تسحب من **طابور مشترك واحد** — فالحمل متوازن تلقائيًا.'),
          t('Requires **locking** so two CPUs never select the same process (race condition / lock contention).', 'يحتاج **أقفال تزامن (locking)** حتى لا يختار معالجان نفس العملية (تزاحم على القفل).'),
        ],
      },
      right: {
        title: 'SMP: Private Ready Queues (most common)',
        points: [
          t('Each CPU has its **own private queue** — fast, low lock contention, better cache reuse.', 'لكل معالج **طابور خاص به** — أسرع وبلا تزاحم وأفضل لاستغلال الـ cache.'),
          t('Queues can grow uneven, making ==load balancing== essential so no CPU sits idle while another is overloaded.', 'قد يتفاوت طول الطوابير، مما يجعل ==load balancing== ضروريًا حتى لا يجلس معالج فارغًا بينما غيره مزدحم.'),
        ],
      },
    },
    {
      kind: 'definition',
      term: 'Load balancing',
      definition: t(
        'Keeping the workload ==evenly distributed across all processors== in an SMP system — specifically needed when each processor maintains its **own private ready queue**.',
        'إبقاء الحمل ==موزعًا بالتساوي على كل المعالجات== في أنظمة SMP — وهو ضروري تحديدًا عندما يمتلك كل معالج **private ready queue خاصة به**.',
      ),
    },
    {
      kind: 'versus',
      left: { title: 'Push migration', icon: 'send', tone: 'amber', tagline: t('Periodic task pushes excess work away', 'مهمة دورية تنقل الحمل الزائد') },
      right: { title: 'Pull migration', icon: 'inbox', tone: 'teal', tagline: t('Idle processor pulls waiting work in', 'معالج فارغ يسحب مهمة منتظرة') },
      rows: [
        {
          aspect: t('Who initiates', 'من يبدأ الإجراء'),
          left: t('A **periodic system task** checks the load on every processor', '**مهمة دورية** بتفحص الحمل على كل معالج بانتظام'),
          right: t('The **idle processor** itself', 'المعالج **الفاضي** نفسه'),
        },
        {
          aspect: t('Action', 'الإجراء'),
          left: t('Moves processes from an **overloaded** CPU to less-busy CPUs', 'تنقل عمليات من معالج **عليه ضغط** إلى معالجات أقل ازدحامًا'),
          right: t('Pulls a **waiting** process from a busy processor’s queue', 'يسحب عملية **منتظرة** من طابور معالج مشغول'),
        },
      ],
      verdict: t(
        'Load balancing directly opposes **processor affinity**: migrating a process balances CPU load, but invalidates its warm cache on the original processor.',
        'موازنة الحمل (load balancing) تتعارض مع الـ **processor affinity**: نقل العملية يوازن الحمل لكنه يضيّع بياناتها الجاهزة في الـ cache على المعالج الأصلي.',
      ),
    },
    {
      kind: 'versus',
      title: t('NUMA (Non-Uniform Memory Access) locality', 'محلية الذاكرة في أنظمة NUMA'),
      left: { title: 'Local memory access', icon: 'zap', tone: 'teal', tagline: t('CPU accesses its own node’s RAM', 'المعالج يصل لذاكرة العقدة الخاصة به') },
      right: { title: 'Remote memory access', icon: 'hourglass', tone: 'rose', tagline: t('CPU crosses interconnect to another node', 'المعالج يعبر الوصلة لذاكرة عقدة أخرى') },
      rows: [
        {
          aspect: t('Speed', 'السرعة'),
          left: t('==Fast access== — directly attached to the processor', '==وصول سريع== — متصلة مباشرة بالمعالج'),
          right: t('==Slow access== — extra latency across the interconnect', '==وصول بطيء== — تأخير إضافي عبر وصلة الربط'),
        },
        {
          aspect: t('OS scheduling impact', 'تأثيره على الجدولة'),
          left: t('Keep a process on the CPU closest to its allocated memory', 'أبقِ العملية على المعالج الأقرب لذاكرتها المخصصة'),
          right: t('Memory-placement algorithms coordinate with **processor affinity** to avoid remote traffic', 'خوارزميات وضع الذاكرة تراعي الـ **processor affinity** لتجنب الوصول البعيد'),
        },
      ],
    },
    {
      kind: 'details',
      title: t('Processor affinity variations (Soft, Hard & Processor Sets)', 'أنواع الـ Processor Affinity (Soft و Hard و Processor Sets)'),
      badge: 'SMP taxonomy',
      blocks: [
        {
          kind: 'cards',
          columns: 3,
          items: [
            {
              icon: 'link',
              tag: 'why it matters',
              title: 'Processor affinity',
              body: t(
                'A process builds up warm cache lines on the CPU where it runs, so it has an affinity to stay on that same processor.',
                'العملية بتجمع بياناتها في الـ cache بتاع المعالج اللي شغالة عليه، عشان كده بتميل تفضل على نفس المعالج.',
              ),
              tone: 'cyan',
            },
            {
              icon: 'shield',
              tag: 'soft vs hard',
              title: 'Soft vs hard affinity',
              body: t(
                '**Soft affinity**: the OS **attempts** to keep a process on the same CPU, but may migrate it. **Hard affinity**: the process is restricted to run only on a specific CPU (or subset).',
                '**Soft affinity**: الـ OS بيحاول يبقيها على نفس المعالج لكن يقدر ينقلها. **Hard affinity**: العملية مقيّدة بالعمل على معالج محدد أو مجموعة محددة فقط.',
              ),
              tone: 'violet',
            },
            {
              icon: 'boxes',
              tag: 'grouping',
              title: 'Processor sets',
              body: t(
                'Some OSes partition CPUs into **processor sets** and bind processes to run exclusively inside an assigned set.',
                'بعض أنظمة التشغيل تقسّم المعالجات إلى **processor sets** وتسمح للعملية بالعمل داخل المجموعة المخصصة لها فقط.',
              ),
              tone: 'teal',
            },
          ],
        },
      ],
    },
    {
      kind: 'exam',
      title: t('Exam radar: MLQ vs MLFQ & multiprocessor challenges', 'رادار الفاينل: الفرق بين MLQ و MLFQ وتحدي تعدد المعالجات'),
      body: t(
        'Four final-exam items test this lesson: a T/F on **starvation in multilevel queues**, a fill-in on **which algorithm lets processes move between queues**, an MCQ on **why multilevel queues are used over a single queue**, and an MCQ on **a core challenge of multiprocessor scheduling**.',
        'أربع أسئلة فاينل بتختبر الدرس ده: سؤال صح وغلط عن **إمكانية الـ starvation في الـ multilevel queue**، وسؤال أكمل عن **الخوارزمية التي تسمح بانتقال العملية بين الطوابير**، وسؤال اختياري عن **سبب استخدام multilevel queue بدل طابور واحد**، وسؤال اختياري عن **تحدٍّ أساسي في جدولة الأنظمة متعددة المعالجات**.',
      ),
      refs: ['c6-mlq-starvation-tf', 'c6-mlfq-fill', 'c6-mlq-reason', 'c6-multiprocessor-challenge'],
    },
    {
      kind: 'recap',
      items: [
        t('MLQ: permanent queues assigned by memory size, priority, or type — each queue runs its own algorithm (e.g. foreground RR, background FCFS).', 'خوارزمية MLQ: طوابير دائمة حسب حجم الذاكرة أو الأولوية أو النوع — ولكل طابور خوارزميته الخاصة.'),
        t('Between MLQ queues: fixed priority (can cause ==starvation==) or time slicing (`80% / 20%`).', 'الجدولة بين طوابير MLQ: إما أولوية ثابتة (ممكن تسبب ==starvation==) أو تقسيم زمني (`80% / 20%`).'),
        t('==MLFQ==: processes move between queues (`Q0 RR 8 → Q1 RR 16 → Q2 FCFS`); supports aging.', 'خوارزمية ==MLFQ==: العمليات تنتقل بين الطوابير (`Q0 RR 8 → Q1 RR 16 → Q2 FCFS`) وتدعم الـ aging.'),
        t('AMP = one master CPU; ==SMP== = self-scheduling CPUs (most common). Private queues need ==load balancing== (push & pull migration).', 'نظام AMP له معالج رئيسي واحد؛ أما ==SMP== فكل معالج يجدول نفسه (الأشهر). والطوابير الخاصة تحتاج ==load balancing== عبر push و pull migration.'),
        t('NUMA: local memory is fast, remote memory is slow — combine affinity with memory placement.', 'في أنظمة NUMA: الذاكرة المحلية سريعة والبعيدة بطيئة — لذا نراعي الـ affinity مع وضع الذاكرة.'),
      ],
    },
  ],
  examFocus: [
    t('Fixed-priority MLQ can starve lower queues; time slicing prevents starvation.', 'الـ MLQ بالأولوية الثابتة قد تسبب starvation للطوابير السفلى؛ والتقسيم الزمني يمنعها.'),
    t('Only MLFQ lets processes move between queues.', 'خوارزمية MLFQ فقط هي التي تسمح بانتقال العمليات بين الطوابير.'),
    t('Multiprocessor SMP with private queues requires load balancing (push and pull migration).', 'أنظمة SMP ذات الطوابير الخاصة تتطلب load balancing عبر push و pull migration.'),
  ],
  keyTerms: [
    { term: 'Multilevel queue', definition: t('Ready queue partitioned into permanent queues, each with its own scheduling algorithm.', 'تقسيم الـ ready queue لطوابير دائمة، لكل منها خوارزمية جدولة مستقلة.') },
    { term: 'Multilevel feedback queue', definition: t('A multilevel queue where processes dynamically move between queues (enabling aging).', 'جدولة متعددة الطوابير تسمح بانتقال العمليات بينها ديناميكيًا لتنفيذ الـ aging.') },
    { term: 'SMP', definition: t('Symmetric multiprocessing: every processor is self-scheduling with a common or private queue.', 'تعدد المعالجات المتماثل: كل معالج يجدول نفسه من طابور مشترك أو خاص.') },
    { term: 'Processor affinity', definition: t('Tendency for a process to remain on the processor whose cache holds its data (soft or hard).', 'ميل العملية للبقاء على نفس المعالج الذي يحتفظ ببياناتها في الـ cache (بنوعيها soft و hard).') },
    { term: 'NUMA', definition: t('Non-Uniform Memory Access: local node memory is fast, remote node memory is slow.', 'وصول غير منتظم للذاكرة: الذاكرة المحلية سريعة والبعيدة أبطأ.') },
    { term: 'Push / pull migration', definition: t('Load balancing: periodic task pushes tasks off busy CPUs; idle CPU pulls waiting tasks.', 'موازنة الحمل: مهمة دورية تدفع المهام من المعالج المزدحم، أو معالج فاضٍ يسحب مهمة منتظرة.') },
  ],
}
