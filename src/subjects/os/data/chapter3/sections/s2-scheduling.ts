import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 3, Lesson 2: scheduling queues, queueing diagram, 3 schedulers, process mix, and context switch. */
export const scheduling: Section = {
  id: 'c3-scheduling',
  chapterId: 'chapter-3',
  order: 2,
  kicker: 'Lesson 02',
  title: 'Process Scheduling & Context Switch',
  shortTitle: 'Scheduling & Context Switch',
  tldr: t(
    'Processes migrate among **job**, **ready**, and **device** queues under three schedulers: **long-term** (infrequent, controls **degree of multiprogramming** & process mix), **short-term** (milliseconds, allocates CPU from ready queue), and **medium-term** (swapping). A **context switch** saves/reloads PCB state (PC & registers) and is **pure overhead**.',
    'تتنقل العمليات بين طوابير **job** و**ready** و**device** تحت إدارة 3 مجدولات: **long-term** (نادر التشغيل، يتحكم في **degree of multiprogramming** وتوازن العمليات)، و**short-term** (كل milliseconds لتخصيص الـ CPU من الـ ready queue)، و**medium-term** (للتبديل بالـ swapping). والـ **context switch** يحفظ ويعيد تحميل سياق الـ PCB وهو **pure overhead**.',
  ),
  summary: t(
    'Scheduling queues (job, ready, device), the queueing diagram and swapping loop, long-/short-/medium-term schedulers, degree of multiprogramming, I/O-bound vs CPU-bound process mix, and context switching.',
    'طوابير الجدولة الثلاثة، ومخطط الطوابير ومسار الـ swapping، ومقارنة الـ schedulers الثلاثة، ودرجة تعدد البرمجة، وتوازن عمليات I/O-bound مع CPU-bound، وآلية وتكلفة الـ context switch.',
  ),
  estimatedMinutes: 16,
  quizId: 'quiz-c3-scheduling',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Process scheduling aims to **maximize CPU use** and **quickly switch processes onto the CPU** for time sharing. The **process scheduler** selects among available processes for next execution on the CPU, while processes **migrate among the various scheduling queues** over their lifetime.',
        'يهدف الـ process scheduling إلى **تعظيم استغلال الـ CPU** والتبديل السريع بين العمليات في أنظمة الـ time sharing. ويختار الـ **process scheduler** العملية التالية للتنفيذ، بينما **تتنقل العمليات بين طوابير الجدولة المختلفة** طوال دورة حياتها.',
      ),
    },

    part(
      t('Scheduling queues & queueing diagram', 'طوابير الجدولة ومخطط انتقال العمليات'),
      t('Each queue is stored as a linked list of PCBs with `head` and `tail` pointers (empty queues point to null).', 'كل طابور عبارة عن قائمة متصلة (linked list) من الـ PCBs لها مؤشرا `head` و`tail`.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'users',
          tag: 'all processes',
          title: 'Job queue',
          body: t('Set of **all processes in the system**.', 'مجموعة **جميع العمليات الموجودة في النظام**.'),
          tone: 'violet',
        },
        {
          icon: 'hourglass',
          tag: 'state: ready',
          title: 'Ready queue',
          body: t('Set of all processes **residing in main memory**, ready and waiting to execute.', 'العمليات الموجودة في **الذاكرة الرئيسية** وجاهزة وتنتظر دورها على الـ CPU.'),
          tone: 'amber',
        },
        {
          icon: 'disk',
          tag: 'state: waiting',
          title: 'Device queues',
          body: t('Set of processes **waiting for an I/O device** — each device maintains its own queue.', 'العمليات المنتظرة **جهاز I/O معيّنًا** — ولكل جهاز طابوره الخاص.'),
          tone: 'rose',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'queueing-context-sim',
      title: t('Interactive scheduling workbench: queues, mix & context switch', 'معمل الجدولة التفاعلي: الطوابير، وتوازن العمليات، وتبديل السياق'),
      caption: t(
        'Explore the queueing diagram (including the medium-term swapping loop), tune the I/O-bound vs CPU-bound mix meter, and step through a `P0 ↔ P1` context switch.',
        'استكشف مخطط الطوابير (مع خيار مسار الـ swapping)، وجرّب مؤشر توازن عمليات I/O و CPU، وتتبّع خطوات تبديل السياق بين `P0` و`P1`.',
      ),
    },
    {
      kind: 'table',
      caption: t('Queueing diagram branches: rectangles represent queues/events, circles/ovals represent resources/occurrences', 'مسارات مخطط الطوابير: المستطيلات تمثل الطوابير/الأحداث، والدوائر تمثل الموارد/وقوع الحدث'),
      headers: [t('Event after CPU dispatch', 'الحدث بعد التشغيل على الـ CPU'), t('Path taken', 'المسار'), t('Return destination', 'وجهة العودة')],
      rows: [
        [t('**I/O request**', '**طلب I/O**'), t('`I/O queue` → served by `I/O` device', 'يدخل `I/O queue` ثم يخدمه جهاز `I/O`'), t('Back to **Ready queue**', 'يعود إلى **Ready queue**')],
        [t('**Time slice (quantum) expired**', '**انتهاء الشريحة الزمنية (quantum)**'), t('Preempted by timer interrupt — one reason a process is transferred off the CPU', 'يُسحَب الـ CPU بمقاطعة المؤقت — أحد أسباب نقل العملية من الـ CPU'), t('Directly back to **Ready queue**', 'يعود مباشرة إلى **Ready queue**')],
        [t('**Fork a child**', '**إنشاء عملية ابنة**'), t('Waits while `child executes`', 'ينتظر أثناء تنفيذ الابن (`child executes`)'), t('Back to **Ready queue**', 'يعود إلى **Ready queue**')],
        [t('**Wait for an interrupt**', '**انتظار مقاطعة**'), t('Removed from CPU until `interrupt occurs`', 'يخرج من الـ CPU حتى وقوع المقاطعة (`interrupt occurs`)'), t('Back to **Ready queue**', 'يعود إلى **Ready queue**')],
        [t('**Swap out** (medium-term)', '**إخراج للقرص (Swapping)**'), t('`partially executed swapped-out processes` → `swap in`', 'يُحفظ مؤقتًا على القرص ثم يُعاد إدخاله (`swap in`)'), t('Back to **Ready queue**', 'يعود إلى **Ready queue**')],
      ],
    },

    part(
      t('The three schedulers', 'المجدولات الثلاثة (Schedulers)'),
      t('Distinguished by their role, execution frequency, and impact on the degree of multiprogramming.', 'تتمايز في الوظيفة ومعدل التكرار وتأثيرها في درجة تعدد البرمجة.'),
    ),
    {
      kind: 'definition',
      term: 'Degree of multiprogramming',
      definition: t(
        'The ==number of processes currently in main memory==. Controlled by the **long-term scheduler** (admitting new processes) and decreased when needed by the **medium-term scheduler** (swapping).',
        'هو ==عدد العمليات الموجودة حاليًا في الذاكرة الرئيسية==؛ يتحكم فيه الـ **long-term scheduler** (عبر قبول عمليات جديدة)، ويقلله الـ **medium-term scheduler** عند الحاجة (عبر الـ swapping).',
      ),
    },
    {
      kind: 'table',
      caption: t('Comparison of Long-term, Short-term, and Medium-term schedulers', 'مقارنة بين الـ Long-term والـ Short-term والـ Medium-term schedulers'),
      headers: [
        t('Scheduler', 'المجدول'),
        t('Decision & Role', 'الدور والقرار'),
        t('Frequency & Speed', 'التكرار والسرعة'),
        t('Degree of multiprogramming', 'الأثر على الـ Degree'),
      ],
      rows: [
        [
          t('**Long-term** (Job scheduler)', '**Long-term** (Job scheduler)'),
          t('Selects which processes should be **brought into the ready queue** and aims for a good process mix.', 'يختار العمليات التي **تدخل الـ ready queue** ويسعى لتوازن جيد في خليط العمليات.'),
          t('**Very infrequently** (seconds, minutes) — may be slow; ==may need to be invoked only when a process leaves the system==.', '**نادر التشغيل** (ثوانٍ أو دقائق) ويمكن أن يكون بطيئًا؛ ==وقد لا يُستدعى إلا عند خروج عملية من النظام==.'),
          t('==Controls== the degree of multiprogramming.', '==يتحكم== في الـ degree of multiprogramming.'),
        ],
        [
          t('**Short-term** (CPU scheduler)', '**Short-term** (CPU scheduler)'),
          t('Selects which process in the **ready queue** executes next and **allocates the CPU**. Sometimes the **only** scheduler in a system.', 'يختار العملية التالية من الـ **ready queue** و**يخصّص لها الـ CPU**. وقد يكون المجدول الوحيد في بعض الأنظمة.'),
          t('**Very frequently** (**milliseconds**) — ==must be fast==.', '**متكرر جدًا** (**milliseconds**) — ==ويجب أن يكون سريعًا جدًا==.'),
          t('Does not change it directly.', 'لا يغيّر العدد في الذاكرة مباشرة.'),
        ],
        [
          t('**Medium-term** (Swapper)', '**Medium-term** (Swapper)'),
          t('Removes partially executed processes from memory to disk (**swap out**) and later reloads them (**swap in**) to continue execution.', 'يُخرج عمليات منفّذة جزئيًا من الذاكرة إلى القرص (**swap out**) ثم يعيد تحميلها لاحقًا (**swap in**).'),
          t('Intermediate (between long- and short-term).', 'متوسط التكرار بين المجدولين.'),
          t('==Decreases== the degree of multiprogramming via **swapping**.', '==يقلل== الـ degree of multiprogramming عبر الـ **swapping**.'),
        ],
      ],
      trap: t(
        'The ==primary distinction== between short-term and long-term schedulers is **frequency of execution** (milliseconds vs seconds/minutes). Keep roles exact: **short-term** picks from the **ready queue** for the CPU; **long-term** controls the **degree of multiprogramming**; **medium-term** performs **swapping**.',
        'الفرق ==الأساسي== بين الـ short-term والـ long-term هو **معدل تكرار التشغيل (frequency of execution)** (milliseconds مقابل ثوانٍ/دقائق). وثبّت الأدوار: الـ **short-term** يختار من الـ **ready queue** للـ CPU، والـ **long-term** يتحكم في الـ **degree of multiprogramming**، والـ **medium-term** ينفّذ الـ **swapping**.',
      ),
    },

    part(
      t('I/O-bound vs CPU-bound & process mix', 'عمليات I/O-bound مقابل CPU-bound وتوازن الخليط'),
      t('Why the long-term scheduler strives for a good mix of both process types.', 'لماذا يسعى الـ long-term scheduler لخليط متوازن من النوعين.'),
    ),
    {
      kind: 'versus',
      left: { title: 'I/O-bound process', icon: 'disk', tone: 'rose', tagline: t('Spends more time doing I/O than computations', 'تقضي وقتًا أطول في الـ I/O من الحسابات') },
      right: { title: 'CPU-bound process', icon: 'cpu', tone: 'amber', tagline: t('Spends more time doing computations than I/O', 'تقضي وقتًا أطول في الحسابات من الـ I/O') },
      rows: [
        {
          aspect: t('CPU-burst pattern', 'نمط الـ CPU bursts'),
          left: t('==Many short CPU bursts==', '==CPU bursts كثيرة وقصيرة=='),
          right: t('==Few very long CPU bursts==', '==CPU bursts قليلة وطويلة جدًا=='),
        },
        {
          aspect: t('If ALL processes are this kind', 'إذا كانت كل العمليات من هذا النوع'),
          left: t('**Ready queue is almost always empty**; short-term scheduler has **little to do**; CPU sits underutilized.', 'الـ **ready queue تكون شبه فارغة دائمًا**، فلا يجد الـ short-term scheduler عملاً كافيًا ويظل الـ CPU غير مستغل.'),
          right: t('**I/O waiting queues stay almost empty**; devices go unused while the ready queue stays congested.', 'طوابير الـ **I/O تظل شبه فارغة** (الأجهزة عاطلة) بينما يزدحم الـ ready queue.'),
        },
      ],
      verdict: t(
        'The long-term scheduler strives for a **good process mix** of both types so neither the CPU nor I/O devices sit idle — it does **not** select more CPU-bound than I/O-bound processes.',
        'يسعى الـ long-term scheduler إلى **خليط متوازن (good process mix)** من النوعين لتشغيل الـ CPU وأجهزة الـ I/O معًا بكفاءة — ولا توجد قاعدة لتفضيل CPU-bound على I/O-bound.',
      ),
      trap: t(
        'Both I/O-bound and CPU-bound processes are defined by their ==CPU bursts== (**many short CPU bursts** vs **few very long CPU bursts**) — never "I/O bursts".',
        'كلا النوعين I/O-bound و CPU-bound يُعرَّفان بطبيعة الـ ==CPU bursts== (**كثيرة وقصيرة** مقابل **قليلة وطويلة جدًا**) — وليس "I/O bursts".',
      ),
    },

    part(
      t('Context switch', 'تبديل السياق — Context Switch'),
      t('Switching the CPU from one process to another (also called a process switch or task switch).', 'نقل الـ CPU من عملية إلى أخرى (ويُعرف أيضًا بـ process switch أو task switch).'),
    ),
    {
      kind: 'flow',
      title: t('Actions taken by the kernel during a context switch (`P0 → P1`)', 'الخطوات التي ينفّذها الـ kernel أثناء الـ Context Switch (`P0 → P1`)'),
      steps: [
        { icon: 'play', label: 'P0 executing', detail: t('Process `P0` executes on the CPU while `P1` is idle.', 'العملية `P0` تعمل على الـ CPU بينما `P1` متوقفة (idle).'), tone: 'cyan' },
        { icon: 'bell', label: 'Interrupt or system call', detail: t('Control transfers to the operating-system kernel.', 'ينتقل التحكم إلى الـ OS kernel.'), tone: 'amber' },
        { icon: 'archive', label: 'Save state into PCB0', detail: t('Kernel saves `P0`’s state (CPU registers, program counter, process state, memory allocation) into `PCB0`.', 'يحفظ الـ kernel حالة `P0` (الـ CPU registers والـ program counter وحالة العملية وتخصيص الذاكرة) داخل `PCB0`.'), tone: 'violet' },
        { icon: 'refresh', label: 'Reload state from PCB1', detail: t('Kernel restores `P1`’s saved state from `PCB1` and performs architecture-specific actions (such as flushing data/instruction caches).', 'يستعيد الـ kernel حالة `P1` من `PCB1` وينفّذ خطوات معتمدة على المعمارية (مثل تفريغ data/instruction caches).'), tone: 'teal' },
        { icon: 'play', label: 'P1 executing', detail: t('`P1` resumes execution on the CPU while `P0` waits idle.', 'تستأنف العملية `P1` التنفيذ على الـ CPU وتصبح `P0` متوقفة.'), tone: 'cyan' },
      ],
    },
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'archive',
          title: 'What must be saved in the PCB',
          body: t(
            'The context is represented in the **PCB** — principally ==CPU registers, program counter, and memory-allocation state==, alongside architecture-specific actions such as flushing data/instruction caches. Hardware address-translation caches outside the PCB (such as the **TLB**, studied in Memory Management) ==need NOT be saved== into the PCB.',
            'يُحفَظ سياق العملية داخل الـ **PCB** — وأهمه ==الـ CPU registers والـ program counter ومعلومات تخصيص الذاكرة==، مع خطوات تعتمد على المعمارية مثل تفريغ الـ data/instruction caches. أما الـ caches الخاصة بالعتاد خارج الـ PCB مثل **TLB** (تُشرح في إدارة الذاكرة) ==فلا يلزم حفظها== داخل الـ PCB.',
          ),
          tone: 'violet',
        },
        {
          icon: 'hourglass',
          title: 'Pure overhead & synonyms',
          body: t(
            'Context-switch time is ==pure overhead== — the system does **no useful work while switching**. The more complex the OS and the PCB, the **longer** the context switch. Common synonyms: **context switch, process switch, task switch**.',
            'زمن الـ context switch هو ==overhead خالص (pure overhead)== لا يُنجَز فيه أي عمل مفيد، ويزداد كلما زاد تعقيد الـ OS والـ PCB. ومرادفاته الشائعة: **context switch** و**process switch** و**task switch**.',
          ),
          tone: 'rose',
        },
        {
          icon: 'chip',
          title: 'Hardware-support dependency',
          body: t(
            'Context-switch time is **dependent on hardware support** (for example, CPUs with multiple register sets can switch contexts much faster than copying every register to memory).',
            'يعتمد زمن التبديل بدرجة كبيرة على **دعم الـ hardware** (مثل وجود عدة مجموعات registers لتسريع التبديل).',
          ),
          tone: 'teal',
        },
      ],
      trap: t(
        'During a context switch, **general-purpose registers** and the **program counter** MUST be saved into the PCB, whereas the ==Translation Lookaside Buffer (TLB)== need NOT be saved into the PCB.',
        'أثناء الـ context switch يجب حفظ الـ **registers** والـ **program counter** داخل الـ PCB، بينما لا يلزم حفظ ==Translation Lookaside Buffer (TLB)== داخل الـ PCB.',
      ),
    },

    {
      kind: 'recap',
      items: [
        t('Three queues (linked lists of PCBs): job queue (all processes), ready queue (in RAM, ready for CPU), device queues (waiting for a specific I/O device).', 'ثلاثة طوابير (قوائم PCBs): job queue (كل العمليات)، وready queue (في الذاكرة بانتظار الـ CPU)، وdevice queues (بانتظار جهاز I/O).'),
        t('Long-term (s–min): admits into ready queue, controls degree of multiprogramming (may run only when a process leaves), balances process mix.', 'الـ Long-term (ثوانٍ–دقائق): يدخل العمليات للـ ready queue، يتحكم في degree of multiprogramming (قد يعمل فقط عند خروج عملية)، ويوازن الخليط.'),
        t('Short-term (ms, must be fast): picks next process from ready queue for CPU. Medium-term: swaps processes out/in to decrease degree.', 'الـ Short-term (مللي ثانية، سريع جدًا): يختار من الـ ready queue للـ CPU. والـ Medium-term: ينفّذ swapping لتقليل الضغط.'),
        t('I/O-bound = many short CPU bursts; CPU-bound = few very long CPU bursts; primary scheduler difference = frequency of execution.', 'الـ I/O-bound: CPU bursts كثيرة وقصيرة؛ والـ CPU-bound: قليلة وطويلة جدًا؛ والفرق الأساسي بين المجدولين هو frequency of execution.'),
        t('Context switch (= process/task switch): saves old state into PCB0, reloads PCB1 (PC & registers, not TLB); pure overhead dependent on OS/PCB complexity and hardware support.', 'الـ Context switch (= process/task switch): يحفظ حالة القديمة في PCB0 ويحمّل PCB1 (الـ PC والـ registers وليس TLB)؛ وهو pure overhead.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Degree of multiprogramming', definition: t('The number of processes currently residing in main memory.', 'عدد العمليات الموجودة حاليًا في الذاكرة الرئيسية.') },
    { term: 'Ready queue', definition: t('Linked list of PCBs for processes in main memory ready and waiting for the CPU.', 'قائمة متصلة من الـ PCBs للعمليات الموجودة في الذاكرة والجاهزة للـ CPU.') },
    { term: 'Long-term scheduler', definition: t('Job scheduler that admits processes into the ready queue and controls the degree of multiprogramming.', 'مجدول المهام الذي يُدخل العمليات للـ ready queue ويتحكم في درجة تعدد البرمجة.') },
    { term: 'Short-term scheduler', definition: t('CPU scheduler invoked in milliseconds to select the next process from the ready queue and allocate the CPU.', 'مجدول الـ CPU السريع (milliseconds) الذي يختار العملية التالية من الـ ready queue ويخصّص لها الـ CPU.') },
    { term: 'Medium-term scheduler', definition: t('Decreases the degree of multiprogramming by swapping partially executed processes out to disk and back in.', 'يقلل درجة تعدد البرمجة عبر عمل swapping للعمليات المنفّذة جزئيًا بين الذاكرة والقرص.') },
    { term: 'Context switch', definition: t('Saving the current process’s state into its PCB and reloading the next process’s state; pure overhead.', 'حفظ حالة العملية الحالية في الـ PCB وتحميل حالة العملية التالية؛ وهو overhead خالص.') },
  ],
}
