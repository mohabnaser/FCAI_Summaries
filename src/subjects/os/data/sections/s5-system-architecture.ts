import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 5: Single-processor, multiprocessor (AMP/SMP), multi-core, UMA/NUMA, and clustered systems. */
export const systemArchitecture: Section = {
  id: 'system-architecture',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Computer-System Architecture',
  shortTitle: 'System Architecture',
  summary: t('Three scales of parallel hardware: multiprocessors sharing bus and memory (AMP vs SMP), multi-core chips with faster on-chip communication, and clustered systems linked over a SAN.', '3 مستويات من الـ parallel hardware: الـ multiprocessors اللي بتشارك الـ bus والـ memory (AMP و SMP)، والـ multi-core اللي التواصل جواه أسرع، والـ clustered systems المتوصلة بـ SAN.'),
  tldr: t(
    '==Multiprocessors== link 2+ CPUs **sharing the bus, clock, memory, and peripherals** (3 advantages: throughput, economy of scale, reliability; 2 types: AMP & **SMP**, the most common); ==multi-core== places cores on one chip for faster on-chip efficiency, and ==clusters== link full computers via a SAN.',
    'الـ ==multiprocessors== بتضم معالجين أو أكتر **بيشاركوا الـ bus والـ clock والـ memory والـ peripherals** (3 مميزات: الأداء والتوفير والاعتمادية؛ ونوعين: AMP و**SMP** الأكثر شيوعًا)؛ والـ ==multi-core== أسرع وأكفأ لتواصله داخل نفس الشريحة، والـ ==clusters== بتربط أجهزة كاملة عبر SAN.',
  ),
  estimatedMinutes: 11,
  quizId: 'quiz-system-architecture',
  blocks: [
    part(
      t('Single-processor & multiprocessor systems', 'الأنظمة أحادية ومتعددة المعالجات'),
      t('A **general-purpose processor** runs any user program. Most systems have one, plus **special-purpose processors** (disk, keyboard, or graphics controllers) that run a limited set of instructions and no user processes. To get more work done we add more general-purpose CPUs: a **multiprocessor system** (also called **parallel** or **multicore**). **Throughput** means the amount of work finished per unit of time.', 'الـ **general-purpose processor** بيشغّل أي برنامج مستخدم. معظم الأنظمة فيها واحد، ومعاه **special-purpose processors** (زي controllers الـ disk والكيبورد والشاشة) بتنفّذ أوامر محدودة ومبتشغّلش user processes. وعشان نخلّص شغل أكتر بنزوّد CPUs: ده الـ **multiprocessor system** (واسمه كمان **parallel** أو **multicore**). والـ **throughput** يعني كمية الشغل اللي بتخلص في وقت معيّن.'),
    ),
    {
      kind: 'definition',
      term: 'Multiprocessor system',
      definition: t('Two or more processors in close communication, ==sharing the computer bus — and usually the clock, memory, and peripheral devices==.', 'اتنين processors أو أكتر شغّالين مع بعض، ==بيشتركوا في الـ computer bus، وأحيانًا الـ clock والـ memory والـ peripheral devices==.'),
      trap: t(
        'Multiprocessors **share** the bus, clock, memory, and peripherals — they do **NOT** have separate clocks, memories, and peripherals.',
        'الـ multiprocessors **بتشارك** الـ bus والـ clock والـ memory والـ peripherals — **مش** منفصلين لكل معالج.',
      ),
    },
    {
      kind: 'cards',
      title: t('Three advantages — T · E · R', '3 مميزات للـ multiprocessors'),
      columns: 3,
      items: [
        {
          icon: 'trending',
          tag: '1 · Throughput',
          title: 'Increased throughput',
          body: t('More work completed in less time (speedup with N CPUs is slightly less than N× due to coordination overhead).', 'شغل أكتر في وقت أقل (الزيادة أقل من N مرة، لأن التنسيق بينهم بياخد وقت).'),
          tone: 'cyan',
        },
        {
          icon: 'coins',
          tag: '2 · Cost',
          title: 'Economy of scale',
          body: t('Costs less than multiple single-processor machines because CPUs **share peripherals, mass storage, and power supplies**.', 'أرخص من كذا جهاز منفصل، لأن الـ processors **بتشترك في الـ peripherals والتخزين والـ power supply**.'),
          tone: 'amber',
        },
        {
          icon: 'shield',
          tag: '3 · Reliability',
          title: 'Increased reliability',
          body: t('Failure of one CPU will not halt the system, only slow it down: ==graceful degradation== (reduced capacity) or ==fault tolerance== (full operation despite failure).', 'لو CPU واحد وقع، الجهاز مش هيقف، هيبطأ بس: ==graceful degradation== (يكمّل بقدرة أقل) أو ==fault tolerance== (يكمّل بكل قدرته).'),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'multiprocessor',
      title: t('Architecture explorer: AMP, SMP, dual-core & clusters', 'مستكشف المعماريات: AMP وSMP وdual-core والـ clusters'),
      caption: t('In the SMP tab, disable CPUs one by one to see graceful degradation in action.', 'في الـ SMP، اقفل الـ CPUs واحد ورا التاني وشوف الـ graceful degradation.'),
    },
    {
      kind: 'versus',
      title: t('Two types of multiprocessor systems: AMP vs SMP', 'نوعين الـ multiprocessor: AMP و SMP'),
      left: { title: 'Asymmetric (AMP)', icon: 'list', tone: 'amber', tagline: t('Boss–worker: each processor has a specific task', 'boss و workers: كل processor ليه مهمة معيّنة') },
      right: { title: 'Symmetric (SMP) — Most common', icon: 'boxes', tone: 'cyan', tagline: t('All processors are peers performing all OS tasks', 'الأكثر انتشارًا: كل الـ processors زي بعض (peers)') },
      rows: [
        { aspect: t('Control model', 'مين بيتحكم؟'), left: t('One **boss** processor controls and schedules work for **worker** processors', 'processor واحد **boss** بيتحكم ويوزّع الشغل على الـ **workers**'), right: t('**No boss–worker** relationship; every processor performs **all tasks** within the OS', '**مفيش boss و workers**، كل processor بيعمل **كل مهام** الـ OS') },
        { aspect: t('Per-CPU hardware', 'الـ hardware بتاع كل CPU'), left: t('Private **registers** and **cache** per CPU, sharing one physical memory', 'كل CPU ليه **registers** و **cache** خاصين بيه، والـ memory مشتركة'), right: t('The same: private **registers** and **cache**, shared memory', 'نفس الكلام: **registers** و **cache** خاصين، والـ memory مشتركة') },
        { aspect: t('Usage today', 'الانتشار اليوم'), left: t('Less common', 'أقل شيوعًا'), right: t('==The most common== multiple-processor design', '==الأكثر شيوعًا== في الأنظمة الحديثة') },
      ],
      trap: t(
        'The **most common** multiprocessor design is ==Symmetric Multiprocessing (SMP)== — not asymmetric multiprocessing.',
        'النظام **الأكثر شيوعًا** هو ==Symmetric Multiprocessing (SMP)== — مش الـ asymmetric.',
      ),
    },

    part(
      t('Multi-core vs Multiprocessor, UMA/NUMA & Blades', 'الـ Multi-core مقابل الـ Multiprocessor والـ UMA/NUMA'),
      t('A **core** is the part of a processor that executes instructions, and a **chip** is the piece of silicon that carries it. Several CPUs can be on separate chips or on one. Putting multiple cores on a **single chip** is called **multicore**. It is **more efficient** because **on-chip communication is faster than between-chip communication**, and it uses much less power. So multicore is a multiprocessor built on one chip.', 'الـ **core** هو الجزء اللي بينفّذ الأوامر، والـ **chip** هي الشريحة اللي شايلاه. الـ CPUs ممكن تبقى على chips منفصلة أو على واحدة. لو كذا core على **chip واحدة** ده اسمه **multicore**. وهو **أكفأ** لأن **التواصل جوه نفس الـ chip أسرع من التواصل بين chips مختلفة**، وبيستهلك طاقة أقل. يعني الـ multicore هو multiprocessor على chip واحدة.'),
    ),
    {
      kind: 'versus',
      title: t('Multiple single-core chips vs Multi-core chip', 'chips منفصلة ولا chip واحدة multi-core'),
      left: { title: 'Multi-chip multiprocessor', icon: 'cpu', tone: 'violet', tagline: t('Separate single-core chips on the board', 'كل chip فيها core واحد') },
      right: { title: 'Multi-core chip (More efficient)', icon: 'chip', tone: 'cyan', tagline: t('Multiple computing cores on ==one single chip==', 'كذا core على ==chip واحدة== (أكفأ)') },
      rows: [
        { aspect: t('Physical layout', 'الشكل الفعلي'), left: t('Multiple separate processor chips', 'كذا processor chip منفصلين'), right: t('Multiple cores integrated onto **one chip** (e.g., dual-core)', 'كذا core على **chip واحدة**') },
        { aspect: t('Communication', 'التواصل'), left: t('Between-chip communication across the board — **slower**', 'بين chips مختلفة على الـ motherboard: **أبطأ**'), right: t('**On-chip communication — faster** and lower power', '**جوه نفس الـ chip: أسرع** وطاقة أقل') },
        { aspect: t('Efficiency', 'الكفاءة'), left: t('Lower efficiency per watt and higher latency', 'كفاءة أقل، والتواصل بياخد وقت أطول'), right: t('==More efficient== than multiple single-core chips', '==أكفأ== من كذا chip كل واحدة فيها core واحد') },
      ],
    },
    {
      kind: 'cards',
      title: t('Memory access & high-density servers', 'نماذج الوصول للذاكرة والـ Blade servers'),
      columns: 3,
      items: [
        { icon: 'scale', title: 'UMA', tag: 'Uniform Memory Access', body: t('Every CPU accesses any RAM location in the **same time**.', 'كل CPU بيوصل لأي مكان في الـ RAM في **نفس الزمن**.'), tone: 'teal' },
        { icon: 'split', title: 'NUMA', tag: 'Non-Uniform Memory Access', body: t('**Local** RAM access is faster than **remote** RAM attached to another CPU.', 'الوصول للـ **local RAM** أسرع من الـ **remote RAM** المربوطة بـ CPU تاني.'), tone: 'violet' },
        { icon: 'server', title: 'Blade servers', tag: 'Single chassis', body: t('**Multiple independent multiprocessor systems** housed inside one chassis.', '**كذا multiprocessor system مستقل** في chassis واحد.'), tone: 'amber' },
      ],
    },

    part(
      t('Clustered systems', 'الـ Clustered Systems'),
      t('In a multiprocessor, several CPUs share one computer. In a cluster, **multiple independent computers work together**, each with its own CPU and memory, usually sharing storage over a **storage-area network (SAN)**. The main goal is **high availability**: if one computer fails, the service continues on another.', 'في الـ multiprocessor، كذا CPU جوه جهاز واحد. في الـ cluster، **كذا جهاز مستقل بيشتغلوا مع بعض**، وكل جهاز ليه الـ CPU والـ memory بتوعه، وغالبًا بيشتركوا في التخزين عن طريق **storage-area network (SAN)**. والهدف الأساسي هو الـ **high availability**: لو جهاز وقع، الخدمة تكمّل على جهاز تاني.'),
    ),
    {
      kind: 'versus',
      title: t('Asymmetric vs Symmetric clustering', 'الـ Asymmetric مقابل Symmetric clustering'),
      left: { title: 'Asymmetric clustering', icon: 'eye', tone: 'amber', tagline: t('One machine in **hot-standby mode**', 'جهاز شغّال والتاني **hot-standby**') },
      right: { title: 'Symmetric clustering', icon: 'users', tone: 'teal', tagline: t('Multiple nodes run apps & **monitor each other**', 'كل الـ nodes بتشغّل تطبيقات **وتراقب بعضها**') },
      rows: [
        { aspect: t('Normal state', 'التشغيل العادي'), left: t('Active node runs apps; standby only monitors it', 'جهاز بيشغّل الـ apps، والـ standby بيراقبه بس'), right: t('All nodes run apps and monitor one another', 'كل الـ nodes شغّالة وتراقب بعض بالتوازي') },
        { aspect: t('On failure', 'لو جهاز وقع'), left: t('Hot-standby takes over immediately', 'الـ hot-standby بيستلم الشغل على طول'), right: t('Surviving nodes absorb the workload', 'الـ nodes السليمة بتشيل الشغل') },
      ],
      verdict: t('**Unified naming cue:** **Asymmetric** = unequal roles (AMP boss/worker · cluster hot-standby); **Symmetric** = equal peers (SMP · all cluster nodes active). Clusters also enable **HPC** (apps written for parallelization) and use a **DLM (Distributed Lock Manager)** to prevent conflicting operations.', '**قاعدة للأسماء:** **Asymmetric** يعني الأدوار مش متساوية (boss/worker في الـ AMP، أو hot-standby في الـ cluster). و**Symmetric** يعني الكل متساوي (SMP، أو كل الـ nodes شغّالة). وكمان الـ clusters بتدعم **HPC** (applications متوازية) وبتستخدم **DLM** عشان تمنع تعارض العمليات.'),
    },
    {
      kind: 'recap',
      items: [
        t('==Multiprocessors== share bus, clock, memory, and peripherals; 3 advantages: **throughput, economy of scale, reliability** (graceful degradation / fault tolerance).', 'الـ ==multiprocessors== بتشارك الـ bus والـ clock والـ memory والـ peripherals؛ ومميزاتها: **الأداء، التوفير، الاعتمادية**.'),
        t('2 types: **AMP** (boss–worker) and ==SMP== (all equal peers — **most common**).', 'النوعان: **AMP** (boss وworkers) و==SMP== (الكل متساويين — **الأكثر شيوعًا**).'),
        t('==Multi-core== puts multiple cores on one chip — **more efficient** than multiple single-core chips because **on-chip communication is faster**.', 'الـ ==multi-core== بيحط كذا core على شريحة واحدة — **أكثر كفاءة** لأن **التواصل جوه الشريحة أسرع**.'),
        t('**Clusters** join independent machines via a **SAN** for high availability (Asymmetric hot-standby vs Symmetric monitoring; HPC & DLM).', 'الـ **clusters** بتربط أجهزة مستقلة عبر **SAN** للـ high availability (Asymmetric مقابل Symmetric، مع HPC وDLM).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Multiprocessor system', definition: t('Two or more processors sharing the bus, clock, memory, and peripherals.', 'اتنين CPUs أو أكتر بيشتركوا في الـ bus والـ clock والـ memory والـ peripherals.') },
    { term: 'SMP', definition: t('Symmetric multiprocessing: most common type where all processors are equal peers running all OS tasks.', 'الأكثر انتشارًا: كل الـ processors زي بعض (peers) وبيعملوا كل مهام الـ OS.') },
    { term: 'AMP', definition: t('Asymmetric multiprocessing: boss–worker model where each processor has a specific assigned task.', 'boss و workers: كل processor ليه مهمة معيّنة.') },
    { term: 'Multi-core', definition: t('Multiple computing cores on one chip; faster on-chip communication than multi-chip systems.', 'كذا core على chip واحدة؛ التواصل جواها أسرع وأكفأ.') },
    { term: 'Graceful degradation', definition: t('Surviving a hardware failure at reduced capacity proportional to remaining hardware.', 'النظام بيكمّل بعد العطل بقدرة أقل، على قد الـ hardware السليم.') },
    { term: 'Fault tolerance', definition: t('Continuing full operation despite a hardware failure.', 'النظام بيكمّل بكل قدرته حتى لو جزء منه وقع.') },
    { term: 'Clustered system', definition: t('Independent computers linked over shared storage (SAN) for high availability.', 'أجهزة مستقلة متوصلة بتخزين مشترك (SAN) عشان الـ high availability.') },
  ],
}
