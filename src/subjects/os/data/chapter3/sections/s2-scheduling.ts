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
  tldr: t('Processes migrate among **job**, **ready**, and **device** queues under three schedulers: **long-term** (infrequent, controls **degree of multiprogramming** & process mix), **short-term** (milliseconds, allocates CPU from ready queue), and **medium-term** (swapping). A **context switch** saves/reloads PCB state (PC & registers) and is **pure overhead**.', 'الـ processes بتتنقل بين الـ **job** والـ **ready** والـ **device queues**، وفيه 3 schedulers: **long-term** (نادرًا، وبيتحكم في الـ **degree of multiprogramming** والخليط)، و **short-term** (كل milliseconds، بيدّي الـ CPU من الـ ready queue)، و **medium-term** (الـ swapping). والـ **context switch** بيحفظ ويرجّع الـ context في الـ PCB، وهو **pure overhead**.'),
  summary: t('Scheduling queues (job, ready, device), the queueing diagram and swapping loop, long-/short-/medium-term schedulers, degree of multiprogramming, I/O-bound vs CPU-bound process mix, and context switching.', 'الـ scheduling queues، والـ queueing diagram والـ swapping، ومقارنة الـ 3 schedulers، والـ degree of multiprogramming، والـ I/O-bound والـ CPU-bound، والـ context switch وتكلفته.'),
  estimatedMinutes: 16,
  quizId: 'quiz-c3-scheduling',
  blocks: [
    {
      kind: 'lead',
      text: t('Process scheduling aims to **maximize CPU use** and **quickly switch processes onto the CPU** for time sharing. The **process scheduler** selects among available processes for next execution on the CPU, while processes **migrate among the various scheduling queues** over their lifetime.', 'هدف الـ process scheduling إننا **نستغل الـ CPU لأقصى حد** ونبدّل بسرعة بين الـ processes في الـ time sharing. الـ **process scheduler** بيختار مين اللي بعده، والـ **processes بتتنقل بين الـ queues** طول حياتها.'),
    },

    part(
      t('Scheduling queues & queueing diagram', 'الـ scheduling queues والـ queueing diagram'),
      t('Many processes want the same CPU and the same devices, so they stand in lines. A line is a **queue**, stored as a linked list of PCBs with `head` and `tail` pointers (empty queues point to null). A process is not copied from one queue to another; only its PCB moves. Which queue it is in tells you what it is waiting for.', 'processes كتير عايزة نفس الـ CPU ونفس الـ devices، فبيقفوا في طوابير. الطابور هو **queue** متخزن كـ linked list من الـ PCBs، وليه `head` و `tail` (ولو فاضي بيشاوروا على null). الـ process نفسها مبتتنسخش من queue للتانية، الـ PCB بتاعها بس اللي بيتنقل. ولو عرفت هي في أنهي queue، تعرف هي مستنية إيه.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'users',
          tag: 'all processes',
          title: 'Job queue',
          body: t('Set of **all processes in the system**.', '**كل الـ processes اللي في النظام**.'),
          tone: 'violet',
        },
        {
          icon: 'hourglass',
          tag: 'state: ready',
          title: 'Ready queue',
          body: t('Set of all processes **residing in main memory**, ready and waiting to execute.', 'الـ processes اللي **في الـ main memory** وجاهزة ومستنية تاخد الـ CPU.'),
          tone: 'amber',
        },
        {
          icon: 'disk',
          tag: 'state: waiting',
          title: 'Device queues',
          body: t('Set of processes **waiting for an I/O device** — each device maintains its own queue.', 'الـ processes اللي **مستنية I/O device معيّن**، وكل device ليه queue خاصة بيه.'),
          tone: 'rose',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'queueing-context-sim',
      title: t('Interactive scheduling workbench: queues, mix & context switch', 'جرّب: الـ queues والـ process mix والـ context switch'),
      caption: t('Explore the queueing diagram (including the medium-term swapping loop), tune the I/O-bound vs CPU-bound mix meter, and step through a `P0 ↔ P1` context switch.', 'امشي مع الـ queueing diagram (ومعاه الـ swapping)، وجرّب توازن الـ I/O والـ CPU، وامشي مع الـ context switch بين `P0` و `P1`.'),
    },
    {
      kind: 'table',
      caption: t('Queueing diagram branches: rectangles represent queues/events, circles/ovals represent resources/occurrences', 'الـ queueing diagram: المستطيل = queue أو event، والدايرة = resource أو حاجة حصلت'),
      headers: [t('Event after CPU dispatch', 'بعد ما خدت الـ CPU حصل إيه'), t('Path taken', 'راحت فين'), t('Return destination', 'بترجع فين')],
      rows: [
        [t('**I/O request**', '**I/O request**'), t('`I/O queue` → served by `I/O` device', 'بتدخل `I/O queue` وبعدين الـ `I/O` بيخدمها'), t('Back to **Ready queue**', 'ترجع للـ **Ready queue**')],
        [t('**Time slice (quantum) expired**', '**الـ time slice (quantum) خلص**'), t('Preempted by timer interrupt — one reason a process is transferred off the CPU', 'الـ timer interrupt بياخد منها الـ CPU'), t('Directly back to **Ready queue**', 'على طول للـ **Ready queue**')],
        [t('**Fork a child**', '**Fork a child**'), t('The parent waits while `child executes` (it called `wait()`; `fork()` alone does not block it)', 'الـ parent بيستنى والـ `child executes` (لأنه نادى `wait()`، إنما `fork()` لوحدها مبتوقفوش)'), t('Back to **Ready queue**', 'ترجع للـ **Ready queue**')],
        [t('**Wait for an interrupt**', '**Wait for an interrupt**'), t('Removed from CPU until `interrupt occurs`', 'بتسيب الـ CPU لحد ما الـ interrupt يحصل (`interrupt occurs`)'), t('Back to **Ready queue**', 'ترجع للـ **Ready queue**')],
        [t('**Swap out** (medium-term)', '**Swap out** (medium-term)'), t('`partially executed swapped-out processes` → `swap in`', 'بتروح على الـ disk شوية وبعدين ترجع (`swap in`)'), t('Back to **Ready queue**', 'ترجع للـ **Ready queue**')],
      ],
    },

    part(
      t('The three schedulers', 'الـ 3 schedulers'),
      t('Someone must decide who moves next. There are three decisions, so there are three **schedulers**: who enters memory (**long-term**), who gets the CPU now (**short-term**), and who leaves memory for a while (**medium-term**). To tell them apart, look at their role, how often they run, and how they affect the number of processes in memory.', 'لازم حد يقرر مين عليه الدور. وفيه 3 قرارات، يبقى 3 **schedulers**: مين يدخل الـ memory (**long-term**)، ومين ياخد الـ CPU دلوقتي (**short-term**)، ومين يخرج من الـ memory شوية (**medium-term**). عشان تفرّق بينهم بص على: دوره إيه، بيشتغل كل قد إيه، وبيأثر إزاي على عدد الـ processes في الـ memory.'),
    ),
    {
      kind: 'definition',
      term: 'Degree of multiprogramming',
      definition: t('The ==number of processes currently in main memory==. Controlled by the **long-term scheduler** (admitting new processes) and decreased when needed by the **medium-term scheduler** (swapping).', 'هو ==عدد الـ processes اللي في الـ main memory دلوقتي==. الـ **long-term scheduler** بيتحكم فيه (لما يدخّل processes)، والـ **medium-term** بيقلله (بالـ swapping).'),
    },
    {
      kind: 'table',
      caption: t('Comparison of Long-term, Short-term, and Medium-term schedulers', 'مقارنة الـ long-term والـ short-term والـ medium-term'),
      headers: [
        t('Scheduler', 'الـ scheduler'),
        t('Decision & Role', 'بيقرر إيه'),
        t('Frequency & Speed', 'كل قد إيه'),
        t('Degree of multiprogramming', 'تأثيره على الـ degree'),
      ],
      rows: [
        [
          t('**Long-term** (Job scheduler)', '**Long-term** (Job scheduler)'),
          t('Selects which processes should be **brought into the ready queue** and aims for a good process mix.', 'بيختار أنهي processes **تدخل الـ ready queue**، وبيحاول يعمل خليط كويس.'),
          t('**Very infrequently** (seconds, minutes) — may be slow; ==may need to be invoked only when a process leaves the system==.', '**نادرًا جدًا** (ثواني أو دقايق) وممكن يبقى بطيء، ==وممكن ميشتغلش غير لما process تخرج من النظام==.'),
          t('==Controls== the degree of multiprogramming.', '==بيتحكم== في الـ degree of multiprogramming.'),
        ],
        [
          t('**Short-term** (CPU scheduler)', '**Short-term** (CPU scheduler)'),
          t('Selects which process in the **ready queue** executes next and **allocates the CPU**. Sometimes the **only** scheduler in a system.', 'بيختار مين من الـ **ready queue** اللي عليها الدور و**يدّيها الـ CPU**. وأحيانًا بيبقى الـ scheduler الوحيد.'),
          t('**Very frequently** (**milliseconds**) — ==must be fast==.', '**كتير جدًا** (**milliseconds**)، ==ولازم يبقى سريع==.'),
          t('Does not change it directly.', 'مبيغيّرهوش مباشرة.'),
        ],
        [
          t('**Medium-term** (Swapper)', '**Medium-term** (Swapper)'),
          t('Removes partially executed processes from memory to disk (**swap out**) and later reloads them (**swap in**) to continue execution.', 'بيخرّج processes اشتغلت شوية من الـ memory للـ disk (**swap out**) وبعدين يرجّعها (**swap in**).'),
          t('Intermediate (between long- and short-term).', 'في النص بين الاتنين.'),
          t('==Decreases== the degree of multiprogramming via **swapping**.', '==بيقلل== الـ degree of multiprogramming بالـ **swapping**.'),
        ],
      ],
      trap: t('The ==primary distinction== between short-term and long-term schedulers is **frequency of execution** (milliseconds vs seconds/minutes). Keep roles exact: **short-term** picks from the **ready queue** for the CPU; **long-term** controls the **degree of multiprogramming**; **medium-term** performs **swapping**.', 'الفرق ==الأساسي== بين الـ short-term والـ long-term هو **بيشتغلوا كل قد إيه (frequency of execution)**: milliseconds وثواني/دقايق. والـ **short-term** بيختار من الـ **ready queue** للـ CPU، والـ **long-term** بيتحكم في الـ **degree of multiprogramming**، والـ **medium-term** بيعمل الـ **swapping**.'),
    },

    part(
      t('I/O-bound vs CPU-bound & process mix', 'الـ I/O-bound والـ CPU-bound والـ process mix'),
      t('A **CPU burst** is the time a process uses the CPU before it stops to wait for I/O. A text editor computes a little, then waits for you: many short bursts. A video encoder computes for a long time: few long bursts. If all processes were of one kind, either the CPU or the devices would be idle, so the long-term scheduler tries to mix them.', 'الـ **CPU burst** هو الوقت اللي الـ process بتستخدم فيه الـ CPU قبل ما تقف تستنى I/O. الـ text editor بيحسب حاجة بسيطة وبعدين يستناك: bursts كتير وقصيرة. وبرنامج تحويل الفيديو بيحسب كتير: bursts قليلة وطويلة. لو كل الـ processes من نوع واحد، يا الـ CPU هيقعد فاضي يا الـ devices. عشان كده الـ long-term scheduler بيحاول يخلطهم.'),
    ),
    {
      kind: 'versus',
      left: { title: 'I/O-bound process', icon: 'disk', tone: 'rose', tagline: t('Spends more time doing I/O than computations', 'وقتها في الـ I/O أكتر من الحسابات') },
      right: { title: 'CPU-bound process', icon: 'cpu', tone: 'amber', tagline: t('Spends more time doing computations than I/O', 'وقتها في الحسابات أكتر من الـ I/O') },
      rows: [
        {
          aspect: t('CPU-burst pattern', 'شكل الـ CPU bursts'),
          left: t('==Many short CPU bursts==', '==CPU bursts كتير وقصيرة=='),
          right: t('==Few very long CPU bursts==', '==CPU bursts قليلة وطويلة جدًا=='),
        },
        {
          aspect: t('If ALL processes are this kind', 'لو كل الـ processes من النوع ده'),
          left: t('**Ready queue is almost always empty**; short-term scheduler has **little to do**; CPU sits underutilized.', 'الـ **ready queue تقريبًا فاضية دايمًا**، والـ short-term scheduler مش لاقي شغل، والـ CPU مش مستغل.'),
          right: t('**I/O waiting queues stay almost empty**; devices go unused while the ready queue stays congested.', 'الـ **I/O queues تقريبًا فاضية** والـ devices مش شغّالة، والـ ready queue زحمة.'),
        },
      ],
      verdict: t('The long-term scheduler strives for a **good process mix** of both types so neither the CPU nor I/O devices sit idle — it does **not** select more CPU-bound than I/O-bound processes.', 'الـ long-term scheduler بيحاول يعمل **good process mix** عشان الـ CPU والـ I/O devices يفضلوا شغّالين. ومفيش قاعدة إن نوع أهم من التاني.'),
      trap: t('Both I/O-bound and CPU-bound processes are defined by their ==CPU bursts== (**many short CPU bursts** vs **few very long CPU bursts**) — never "I/O bursts".', 'النوعين بيتعرّفوا بالـ ==CPU bursts== (**كتير وقصيرة** أو **قليلة وطويلة جدًا**)، مش بحاجة اسمها "I/O bursts".'),
    },

    part(
      t('Context switch', 'الـ context switch'),
      t('Moving the CPU from one process to another is like changing the player on one game console: save the first player’s game, then load the second player’s. The saved game is the **context**, and it is kept in the PCB. During the change nobody is playing, so the time is lost. It is also called a process switch or task switch.', 'نقل الـ CPU من process للتانية زي لما اتنين بيلعبوا على جهاز واحد: لازم تعمل save للأول وبعدين load للتاني. الـ save ده هو الـ **context**، ومكانه في الـ PCB. ووقت التبديل محدش بيلعب، يعني وقت ضايع. واسمه كمان process switch أو task switch.'),
    ),
    {
      kind: 'flow',
      title: t('Actions taken by the kernel during a context switch (`P0 → P1`)', 'الـ kernel بيعمل إيه في الـ context switch (`P0 → P1`)'),
      steps: [
        { icon: 'play', label: 'P0 executing', detail: t('Process `P0` executes on the CPU while `P1` is idle.', 'الـ `P0` شغّالة على الـ CPU و `P1` واقفة (idle).'), tone: 'cyan' },
        { icon: 'bell', label: 'Interrupt or system call', detail: t('Control transfers to the operating-system kernel.', 'التحكم بيروح للـ OS kernel.'), tone: 'amber' },
        { icon: 'archive', label: 'Save state into PCB0', detail: t('Kernel saves `P0`’s state (CPU registers, program counter, process state, memory allocation) into `PCB0`.', 'الـ kernel بيحفظ حالة `P0` (الـ CPU registers والـ program counter والـ process state والـ memory allocation) في `PCB0`.'), tone: 'violet' },
        { icon: 'refresh', label: 'Reload state from PCB1', detail: t('Kernel restores `P1`’s saved state from `PCB1` and performs architecture-specific actions (such as flushing data/instruction caches).', 'الـ kernel بيرجّع حالة `P1` من `PCB1`، وبيعمل خطوات خاصة بالـ architecture (زي flush للـ data/instruction caches).'), tone: 'teal' },
        { icon: 'play', label: 'P1 executing', detail: t('`P1` resumes execution on the CPU while `P0` waits idle.', 'الـ `P1` بتكمّل على الـ CPU و `P0` بقت idle.'), tone: 'cyan' },
      ],
    },
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'archive',
          title: 'What must be saved in the PCB',
          body: t('The context is represented in the **PCB** — principally ==CPU registers, program counter, and memory-allocation state==, alongside architecture-specific actions such as flushing data/instruction caches. Hardware address-translation caches outside the PCB (such as the **TLB**, studied in Memory Management) ==need NOT be saved== into the PCB.', 'الـ context بيتحفظ في الـ **PCB**: ==الـ CPU registers والـ program counter والـ memory allocation==، ومعاهم خطوات خاصة بالـ architecture زي flush للـ caches. أما الـ hardware caches زي الـ **TLB** (في الـ memory management) ==مش لازم تتحفظ== في الـ PCB.'),
          tone: 'violet',
        },
        {
          icon: 'hourglass',
          title: 'Pure overhead & synonyms',
          body: t('Context-switch time is ==pure overhead== — the system does **no useful work while switching**. The more complex the OS and the PCB, the **longer** the context switch. Common synonyms: **context switch, process switch, task switch**.', 'وقت الـ context switch ==pure overhead==: النظام مبيعملش فيه أي شغل مفيد. وبيزيد كل ما الـ OS والـ PCB بقوا أعقد. وأساميه: **context switch** و **process switch** و **task switch**.'),
          tone: 'rose',
        },
        {
          icon: 'chip',
          title: 'Hardware-support dependency',
          body: t('Context-switch time is **dependent on hardware support** (for example, CPUs with multiple register sets can switch contexts much faster than copying every register to memory).', 'الوقت **بيعتمد على دعم الـ hardware** (زي CPU فيه كذا register set فالتبديل أسرع).'),
          tone: 'teal',
        },
      ],
      trap: t('During a context switch, **general-purpose registers** and the **program counter** MUST be saved into the PCB, whereas the ==Translation Lookaside Buffer (TLB)== need NOT be saved into the PCB.', 'في الـ context switch **لازم نحفظ الـ registers والـ program counter** في الـ PCB، والـ ==Translation Lookaside Buffer (TLB)== مش لازم.'),
    },

    {
      kind: 'recap',
      items: [
        t('Three queues (linked lists of PCBs): job queue (all processes), ready queue (in RAM, ready for CPU), device queues (waiting for a specific I/O device).', '3 queues (linked lists من PCBs): job queue (كل الـ processes)، و ready queue (في الـ memory ومستنية CPU)، و device queues (مستنية I/O device).'),
        t('Long-term (s–min): admits into ready queue, controls degree of multiprogramming (may run only when a process leaves), balances process mix.', 'الـ long-term (ثواني–دقايق): بيدخّل للـ ready queue، وبيتحكم في الـ degree of multiprogramming، وبيعمل خليط كويس، وممكن يشتغل بس لما process تخرج.'),
        t('Short-term (ms, must be fast): picks next process from ready queue for CPU. Medium-term: swaps processes out/in to decrease degree.', 'الـ short-term (ms ولازم سريع): من الـ ready queue للـ CPU. والـ medium-term: الـ swapping.'),
        t('I/O-bound = many short CPU bursts; CPU-bound = few very long CPU bursts; primary scheduler difference = frequency of execution.', 'I/O-bound = CPU bursts كتير وقصيرة. CPU-bound = قليلة وطويلة جدًا. والفرق الأساسي بين الـ schedulers هو frequency of execution.'),
        t('Context switch (= process/task switch): saves old state into PCB0, reloads PCB1 (PC & registers, not TLB); pure overhead dependent on OS/PCB complexity and hardware support.', 'الـ context switch (= process/task switch): نحفظ القديمة في PCB0 ونحمّل PCB1 (الـ PC والـ registers، مش الـ TLB). pure overhead.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Degree of multiprogramming', definition: t('The number of processes currently residing in main memory.', 'عدد الـ processes اللي في الـ main memory دلوقتي.') },
    { term: 'Ready queue', definition: t('Linked list of PCBs for processes in main memory ready and waiting for the CPU.', 'linked list من الـ PCBs للـ processes اللي في الـ memory وجاهزة للـ CPU.') },
    { term: 'Long-term scheduler', definition: t('Job scheduler that admits processes into the ready queue and controls the degree of multiprogramming.', 'الـ job scheduler: بيدخّل processes للـ ready queue وبيتحكم في الـ degree of multiprogramming.') },
    { term: 'Short-term scheduler', definition: t('CPU scheduler invoked in milliseconds to select the next process from the ready queue and allocate the CPU.', 'الـ CPU scheduler السريع (milliseconds): بيختار process من الـ ready queue ويدّيها الـ CPU.') },
    { term: 'Medium-term scheduler', definition: t('Decreases the degree of multiprogramming by swapping partially executed processes out to disk and back in.', 'بيقلل الـ degree of multiprogramming بالـ swapping بين الـ memory والـ disk.') },
    { term: 'Context switch', definition: t('Saving the current process’s state into its PCB and reloading the next process’s state; pure overhead.', 'نحفظ حالة الـ process الحالية في الـ PCB ونحمّل حالة اللي بعدها؛ pure overhead.') },
  ],
}
