import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Scheduling queues, queueing diagram, the three schedulers, process mix, and context switch. */
export const scheduling: Section = {
  id: 'c3-scheduling',
  chapterId: 'chapter-3',
  order: 2,
  kicker: 'Lesson 02',
  title: 'Process Scheduling & Context Switch',
  shortTitle: 'Scheduling & Context Switch',
  examWeight: 'high',
  tldr: t(
    'Processes cycle among job, ready, and device queues under three schedulers (long-term controls degree of multiprogramming, short-term dispatches the CPU in milliseconds, medium-term swaps). Switching the CPU saves PC and registers in the PCB (never needing the TLB) — pure overhead.',
    'الـ processes بتتنقل بين الـ job والـ ready والـ device queues تحت إدارة 3 schedulers (الـ long-term بيتحكم في الـ degree of multiprogramming، والـ short-term بيشغّل الـ CPU كل milliseconds، والـ medium-term بيعمل swapping)، وتبديل الـ CPU (context switch) بيحفظ الـ PC والـ registers في الـ PCB بدون حاجة لحفظ الـ TLB وده overhead صافي.',
  ),
  summary: t(
    'How the OS keeps the CPU busy: job, ready, and device queues; the branching queueing diagram; long-, short-, and medium-term schedulers; degree of multiprogramming and I/O-bound vs CPU-bound process mix; and context switching (hardware register sets, TLB, and overhead).',
    'إزاي الـ OS بيستغل الـ CPU بأقصى كفاءة: الـ scheduling queues التلاتة، ومسارات الـ queueing diagram، ومقارنة الـ 3 schedulers، وتعريف الـ degree of multiprogramming وتوازن الـ I/O-bound مع الـ CPU-bound، وكل تفاصيل الـ context switch وتكلفته.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-c3-scheduling',
  crossRefQuestionIds: ['s4-degree-mcq'],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Process scheduling aims to **maximize CPU utilization** and **rapidly switch processes onto the CPU** for time sharing. The **process scheduler** selects among available processes for the next execution on the CPU.',
        'هدف الـ process scheduling هو **تعظيم استغلال الـ CPU** مع **التبديل السريع بين الـ processes** في أنظمة الـ time sharing. والـ **process scheduler** بيختار من الـ processes المتاحة مين يتنفّذ بعد كده على الـ CPU.',
      ),
    },

    part(t('Scheduling queues & queueing diagram', 'طوابير الجدولة ومسار الـ Process'), t('Each queue is a linked list of PCBs with head and tail pointers.', 'كل queue عبارة عن linked list من الـ PCBs ليها مؤشر head ومؤشر tail.')),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'users',
          tag: 'all processes',
          title: 'Job queue',
          body: t('Set of **all processes in the system**.', 'مجموعة **كل الـ processes الموجودة في النظام**.'),
          tone: 'violet',
        },
        {
          icon: 'hourglass',
          tag: 'state: ready',
          title: 'Ready queue',
          body: t('Processes **residing in main memory**, ready and waiting to execute on the CPU.', 'الـ processes الموجودة في **الـ main memory** وجاهزة ومستنية دورها على الـ CPU.'),
          tone: 'amber',
        },
        {
          icon: 'disk',
          tag: 'state: waiting',
          title: 'Device queues',
          body: t('Processes **waiting for a particular I/O device** — each device maintains its own queue.', 'الـ processes اللي **مستنية جهاز I/O معيّن** — ولكل جهاز queue خاصة بيه.'),
          tone: 'rose',
        },
      ],
    },
    {
      kind: 'table',
      caption: t('Branching queueing diagram: after dispatch from Ready queue → CPU, a process leaves the CPU via one of five branches', 'مخطط التفرع (Queueing Diagram): بعد ما الـ process تخرج من الـ Ready queue وتدخل الـ CPU، بتخرج منه عبر مسار من الخمسة دول'),
      headers: [t('Event on CPU', 'الحدث أثناء التشغيل'), t('Immediate branch', 'المسار المباشر'), t('Where it goes next', 'الخطوة التالية')],
      rows: [
        [t('**I/O request**', '**طلب I/O**'), t('Enters the **I/O device queue** → served by the I/O device', 'بتدخل الـ **I/O device queue** ثم يخدمها الجهاز'), t('Returns to **Ready queue** on I/O completion', 'بترجع إلى **Ready queue** عند اكتمال الـ I/O')],
        [t('**Time slice expired**', '**انتهاء الـ Time slice**'), t('Preempted by timer interrupt', 'الـ timer interrupt بيسحب منها الـ CPU'), t('Returns straight to **Ready queue**', 'بترجع فورًا إلى **Ready queue**')],
        [t('**Fork a child**', '**إنشاء ابن (`fork`)**'), t('Creates a child process and waits if needed', 'بتنشئ process ابن وممكن تستنى انتهاءها'), t('Returns to **Ready queue** once child finishes', 'بترجع إلى **Ready queue** لما الابن يخلص')],
        [t('**Wait for an interrupt**', '**انتظار interrupt**'), t('Blocks waiting for a specific interrupt/event', 'بتتوقف مستنية الـ interrupt أو الحدث'), t('Returns to **Ready queue** when interrupt occurs', 'بترجع إلى **Ready queue** عند حدوث الـ interrupt')],
        [t('**Process finishes**', '**انتهاء التنفيذ**'), t('Exits the queueing cycle', 'بتخرج من دائرة الطوابير بالكامل'), t('Resources deallocated (**Terminated**)', 'بيتم تحرير مواردها (**Terminated**)')],
      ],
    },

    part(t('The three schedulers', 'الـ Schedulers التلاتة'), t('Distinguished by what they decide and how often they run.', 'الفرق بينهم في نوع القرار وعدد مرات التشغيل.')),
    {
      kind: 'definition',
      term: 'Degree of multiprogramming',
      definition: t(
        'The ==number of processes currently residing in main memory==. Controlled by the **long-term scheduler** (admitting processes) and reduced when needed by the **medium-term scheduler** (swapping).',
        'هو ==عدد الـ processes الموجودة حاليًا في الـ main memory==. اللي بيتحكم فيه هو الـ **long-term scheduler** (عن طريق قبول processes جديدة)، واللي بيقلله عند الضغط هو الـ **medium-term scheduler** (عن طريق الـ swapping).',
      ),
    },
    {
      kind: 'table',
      caption: t('Unified comparison of Long-term, Short-term, and Medium-term schedulers', 'مقارنة شاملة بين الـ Long-term والـ Short-term والـ Medium-term schedulers'),
      headers: [
        t('Scheduler', 'الـ Scheduler'),
        t('Job & Decision', 'الوظيفة والقرار'),
        t('Frequency & Speed', 'التكرار والسرعة'),
        t('Multiprogramming role', 'أثره على الـ Degree'),
      ],
      rows: [
        [
          t('**Long-term** (Job scheduler)', '**الـ Long-term** (مجدول المهام — Job scheduler)'),
          t('Selects which processes are **brought into the ready queue** from disk; strives for a good process mix.', 'بيختار أنهي processes **تدخل الـ ready queue** من الـ disk، وبيحافظ على process mix متوازن.'),
          t('**Very infrequently** (seconds or minutes) — may be slow; ==may need to be invoked only when a process leaves the system==.', '**نادرًا جدًا** (ثواني أو دقائق) ومسموح يكون بطيء؛ ==وممكن ميحتاجش يشتغل غير لما process تخرج من النظام==.'),
          t('==Controls== the degree of multiprogramming.', '==بيتحكم== في الـ degree of multiprogramming.'),
        ],
        [
          t('**Short-term** (CPU scheduler)', '**الـ Short-term** (مجدول الـ CPU)'),
          t('Selects which process in the **ready queue** executes next and **allocates the CPU**. Sometimes the **only** scheduler in a time-sharing OS.', 'بيختار الـ process الجاية من **الـ ready queue** **وبيدّيها الـ CPU**. وساعات بيكون الـ scheduler الوحيد في أنظمة الـ time-sharing.'),
          t('**Very frequently** (every few **milliseconds**) — **must be extremely fast**.', '**متكرر جدًا** (كل بضع **milliseconds**) — ولازم يكون **سريع جدًا**.'),
          t('Does not change it directly.', 'لا يغيّر عدد الـ processes في الذاكرة مباشرة.'),
        ],
        [
          t('**Medium-term** (Swapper)', '**الـ Medium-term** (الـ Swapper)'),
          t('Removes partially executed processes from memory to disk (**swap out**) and later brings them back (**swap in**) to continue.', 'بيخرج processes متوقفة مؤقتًا من الذاكرة إلى الـ disk (**swap out**) ويرجّعها تاني (**swap in**) تكمّل تنفيذها.'),
          t('Intermediate (between long- and short-term).', 'متوسط التكرار بين الـ long-term والـ short-term.'),
          t('==Decreases== degree of multiprogramming when memory is overloaded.', '==بيقلل== الـ degree of multiprogramming لما الذاكرة تتزحم.'),
        ],
      ],
      trap: t(
        'The ==primary distinction== between short-term and long-term schedulers is **frequency of execution** (ms vs seconds/minutes). Also keep roles sharp: **ready queue + short-term scheduler** allocates the CPU; **long-term** admits into ready queue; **medium-term** handles swapping.',
        'الفرق ==الأساسي== بين الـ short-term والـ long-term هو **عدد مرات التشغيل (frequency of execution)** (milliseconds مقابل ثواني/دقائق). وماتخلطش الأدوار: الـ **short-term** بيختار من الـ **ready queue** ويدّي الـ CPU، والـ **long-term** بيدخّل الـ ready queue، والـ **medium-term** مسؤول عن الـ swapping.',
      ),
    },

    part(t('I/O-bound vs CPU-bound & process mix', 'الـ I/O-bound مقابل الـ CPU-bound وتوازن النظام'), t('Why the long-term scheduler strives for a good process mix.', 'ليه الـ long-term scheduler بيسعى لـ process mix متوازن.')),
    {
      kind: 'versus',
      left: { title: 'I/O-bound process', icon: 'disk', tone: 'rose', tagline: t('More time doing I/O than computing', 'وقت أطول في الـ I/O من الحساب') },
      right: { title: 'CPU-bound process', icon: 'cpu', tone: 'amber', tagline: t('More time computing than doing I/O', 'وقت أطول في الحساب من الـ I/O') },
      rows: [
        {
          aspect: t('CPU-burst pattern', 'نمط الـ CPU bursts'),
          left: t('==Many short CPU bursts==', '==CPU bursts كتيرة وقصيرة=='),
          right: t('==Few very long CPU bursts==', '==CPU bursts قليلة وطويلة جدًا=='),
        },
        {
          aspect: t('If ALL processes are this kind', 'لو كل الـ processes من النوع ده'),
          left: t('**Ready queue almost always empty**; short-term scheduler has **little** to do; CPU sits idle while devices stay busy.', 'الـ **ready queue بتكون فاضية تقريبًا دايمًا**؛ والـ short-term scheduler عنده **شغل قليل**؛ والـ CPU بيقعد فاضي والأجهزة مشغولة.'),
          right: t('**Ready queue almost always full**; device queues sit empty; I/O devices sit idle while CPU stays overloaded.', 'الـ **ready queue بتكون مليانة تقريبًا دايمًا**؛ وطوابير الأجهزة فاضية؛ وأجهزة الـ I/O عاطلة.'),
        },
      ],
      verdict: t(
        'Either extreme leaves hardware idle. The long-term scheduler aims for a **good process mix** so both the CPU and I/O devices stay busy — there is **no** rule to prefer CPU-bound over I/O-bound processes.',
        'أي طرف لوحده بيضيع موارد الجهاز. الـ long-term scheduler بيستهدف **process mix متوازن** عشان الـ CPU وأجهزة الـ I/O الاتنين يشتغلوا مع بعض — ومفيش أي قاعدة بتقول نفضّل الـ CPU-bound على الـ I/O-bound.',
      ),
      trap: t(
        'Classic MCQ trap: BOTH I/O-bound and CPU-bound processes are characterized by their ==CPU bursts== (many short CPU bursts vs few very long CPU bursts) — NEVER pick an option that says "I/O bursts"!',
        'فخ MCQ مشهور: النوعين `I/O-bound` و`CPU-bound` الاتنين متعرّفين بطول وعدد الـ ==CPU bursts== بتاعتهم (كتيرة وقصيرة مقابل قليلة وطويلة) — أوعى تختار اختيار بيقول "I/O bursts"!',
      ),
    },

    part(t('Context switch', 'تبديل السياق — Context Switch'), t('Also called a process switch or task switch.', 'بيتقال عليه برضه process switch أو task switch.')),
    {
      kind: 'flow',
      title: t('CPU switch from P0 to P1', 'تبديل الـ CPU من P0 إلى P1'),
      steps: [
        { icon: 'play', label: 'P0 executing', detail: t('P0 runs on the CPU; P1 is **idle** (not running on the CPU).', 'الـ P0 شغّالة على الـ CPU؛ والـ P1 **متوقفة (idle)** مش على الـ CPU.'), tone: 'cyan' },
        { icon: 'bell', label: 'Interrupt / syscall', detail: t('Control traps into the OS kernel.', 'التحكم بينتقل إلى الـ OS kernel.'), tone: 'amber' },
        { icon: 'archive', label: 'Save state → PCB0', detail: t('Save P0’s **program counter, CPU registers, and state** into `PCB0`.', 'حفظ الـ **program counter، والـ CPU registers، والحالة** الخاصة بـ P0 داخل `PCB0`.'), tone: 'violet' },
        { icon: 'refresh', label: 'Reload state from PCB1', detail: t('Load P1’s saved context from `PCB1`.', 'تحميل الـ context المحفوظ للـ P1 من داخل `PCB1`.'), tone: 'teal' },
        { icon: 'play', label: 'P1 executing', detail: t('P1 resumes on the CPU; P0 is now **idle** until switched back later.', 'الـ P1 بتكمّل تنفيذها على الـ CPU؛ والـ P0 دلوقتي **متوقفة (idle)** لحد دورها الجاي.'), tone: 'cyan' },
      ],
    },
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'archive',
          title: 'What is saved (and what is not)',
          body: t(
            'Saves the process context in its **PCB** — crucially the ==program counter and CPU registers==. The **TLB (Translation Lookaside Buffer)** is a hardware address-translation cache, so it ==need NOT be saved== into the PCB (it is simply flushed or tagged with process IDs).',
            'بيحفظ الـ context في الـ **PCB** — وأهمهم ==الـ program counter والـ CPU registers==. أما الـ **TLB (Translation Lookaside Buffer)** فهو cache في الـ hardware لترجمة العناوين، فـ ==مش لازم يتحفظ== في الـ PCB (الـ hardware بيمسحه أو بيعملّه tagging).',
          ),
          tone: 'violet',
        },
        {
          icon: 'hourglass',
          title: 'Pure overhead & synonyms',
          body: t(
            'Context-switch time is **pure overhead** — the system does **no useful work while switching**. More complex OS and PCB → longer switch. Accepted synonyms: ==context switch, process switch, task switch==.',
            'وقت الـ context switch هو **overhead صافي** — النظام **مبيعملش أي شغل مفيد أثناء التبديل**، وكل ما تعقيد الـ OS والـ PCB يزيد الوقت بيزيد. ومرادفاته المقبولة في الامتحان: ==الـ context switch، والـ process switch، والـ task switch==.',
          ),
          tone: 'rose',
        },
        {
          icon: 'chip',
          title: 'Hardware support (multiple register sets)',
          body: t(
            'Switch time depends heavily on **hardware support**. Some CPUs provide **multiple sets of registers** so switching contexts merely changes the active register-set pointer instead of copying every register to/from RAM.',
            'سرعة التبديل بتعتمد بقوة على **دعم الـ hardware**. بعض الـ processors فيها **multiple register sets** بتخلّي الـ context switch مجرد تغيير مؤشر للمجموعة النشطة بدل نسخ كل الـ registers من وإلى الذاكرة.',
          ),
          tone: 'teal',
        },
      ],
      trap: t(
        'Watch the "need NOT be saved" question: **registers** and **program counter** MUST be saved in the PCB; the ==Translation Lookaside Buffer (TLB)== does NOT need to be saved (it is flushed or hardware-tagged).',
        'انتبه لسؤال "إيه اللي مش لازم يتحفظ" في الـ context switch: الـ **registers** والـ **program counter** لازم يتحفظوا في الـ PCB؛ أما الـ ==Translation Lookaside Buffer (TLB)== فمش لازم يتحفظ لأنه cache في الـ hardware بيتم مسحه أو تمييزه بـ tags.',
      ),
    },

    {
      kind: 'exam',
      title: t('Final exam radar: highest-yield section in Chapter 3', 'رادار الفاينل: أكتر درس عليه أسئلة في Chapter 3'),
      body: t(
        'Twelve final-exam questions target four core pillars: (1) scheduler roles, frequency of execution, degree of multiprogramming, and when the long-term scheduler runs; (2) I/O-bound vs CPU-bound CPU-burst patterns and queue behavior when a mix is imbalanced (including an unscored review variant); (3) context-switch definition and synonyms; and (4) distinguishing PCB fields that must be saved from hardware caches like the TLB.',
        'اتناشر سؤال فاينل بيتركّزوا في أربع محاور: (1) أدوار الـ schedulers، والفرق في تكرار التشغيل، وتعريف الـ degree of multiprogramming، وإمتى يشتغل الـ long-term؛ (2) نمط الـ CPU bursts في الـ I/O-bound مقابل الـ CPU-bound وتأثير غياب التوازن على الـ ready queue؛ (3) تعريف الـ context switch ومرادفاته؛ (4) التفرقة بين ما يجب حفظه في الـ PCB وبين الـ TLB.',
      ),
      refs: [
        'c3-scheduler-frequency',
        'c3-ready-queue-selection',
        'c3-long-term-invoked-tf',
        'c3-cpu-bound-preference-tf',
        'c3-io-bound-ready-queue',
        'c3-cpu-bound-ready-queue',
        'c3-io-bound-bursts',
        'c3-context-switch-saves',
        'c3-context-switch-tlb',
        'c3-context-switch-fill',
        'c3-context-switch-names',
        's4-degree-mcq',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Queues: job (all processes), ready (in RAM, waiting for CPU), device (waiting for a specific I/O device).', 'الطوابير: طابور job (كل الـ processes)، وطابور ready (في الذاكرة مستنية الـ CPU)، وطابور device (مستنية جهاز I/O معيّن).'),
        t('Long-term: into ready queue, rare (s–min), controls degree of multiprogramming (may run only when a process leaves).', 'الـ Long-term: بيدخّل الـ ready queue، نادر التشغيل (ثواني–دقائق)، وبيتحكم في الـ degree of multiprogramming (وممكن يشتغل بس لما process تخرج).'),
        t('Short-term: ready queue → CPU, every few ms (must be fast). Medium-term: swapping to reduce degree.', 'الـ Short-term: بيختار من الـ ready queue للـ CPU كل كام ms ولازم يكون سريع. والـ Medium-term: بيعمل swapping لتقليل الضغط.'),
        t('I/O-bound = many short CPU bursts; CPU-bound = few very long CPU bursts; strive for a balanced mix.', 'الـ I/O-bound: CPU bursts كتيرة وقصيرة؛ والـ CPU-bound: CPU bursts قليلة وطويلة؛ والهدف mix متوازن.'),
        t('Context switch (= process/task switch): save PC & registers to PCB, load next PCB; TLB not saved; pure overhead sped up by multiple register sets.', 'الـ Context switch (أو process/task switch): حفظ الـ PC والـ registers في الـ PCB وتحميل الجديد؛ والـ TLB لا يُحفظ؛ وهو overhead صافي بيتسرّع بالـ multiple register sets.'),
      ],
    },
  ],
  examFocus: [
    t('Primary distinction between short-term and long-term schedulers: frequency of execution (ms vs seconds/minutes).', 'الفرق الأساسي بين الـ short-term والـ long-term هو تكرار التشغيل (frequency of execution).'),
    t('Short-term scheduler selects from the ready queue; long-term controls the degree of multiprogramming and aims for a balanced mix.', 'الـ short-term بيختار من الـ ready queue؛ والـ long-term بيتحكم في الـ degree of multiprogramming وبيوازن بين الـ I/O-bound والـ CPU-bound.'),
    t('Context switch saves PC and registers (not TLB), is pure overhead, and is also called a process switch or task switch.', 'الـ context switch بيحفظ الـ PC والـ registers (وليس الـ TLB)، وهو overhead صافي، وبيتسمى برضه process switch أو task switch.'),
  ],
  keyTerms: [
    { term: 'Degree of multiprogramming', definition: t('The number of processes currently residing in main memory.', 'عدد الـ processes الموجودة حاليًا في الـ main memory.') },
    { term: 'Ready queue', definition: t('Linked list of PCBs for processes in main memory ready to execute.', 'قائمة PCBs للـ processes الموجودة في الذاكرة وجاهزة للتنفيذ على الـ CPU.') },
    { term: 'Long-term scheduler', definition: t('Job scheduler that admits processes to the ready queue and controls the degree of multiprogramming.', 'الـ Job scheduler اللي بيدخّل الـ processes الـ ready queue وبيتحكم في الـ degree of multiprogramming.') },
    { term: 'Short-term scheduler', definition: t('CPU scheduler invoked in milliseconds to select the next process from the ready queue and allocate the CPU.', 'الـ CPU scheduler اللي بيشتغل كل milliseconds ليختار الـ process الجاية من الـ ready queue ويدّيها الـ CPU.') },
    { term: 'Medium-term scheduler', definition: t('Reduces the degree of multiprogramming by swapping processes out to disk and back in.', 'بيقلل الـ degree of multiprogramming عن طريق عمل swapping للـ processes من الذاكرة إلى الـ disk والعكس.') },
    { term: 'Context switch', definition: t('Saving the old process’s state to its PCB and loading the new process’s state; also called process or task switch.', 'حفظ حالة الـ process القديمة في الـ PCB بتاعها وتحميل حالة الجديدة؛ وبيتسمى برضه process switch أو task switch.') },
  ],
}
