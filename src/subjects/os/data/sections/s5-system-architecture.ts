import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 5: Single-processor, multiprocessor (AMP/SMP), multi-core, UMA/NUMA, and clustered systems. */
export const systemArchitecture: Section = {
  id: 'system-architecture',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Computer-System Architecture',
  shortTitle: 'System Architecture',
  summary: t(
    'Three scales of parallel hardware: multiprocessors sharing bus and memory (AMP vs SMP), multi-core chips with faster on-chip communication, and clustered systems linked over a SAN.',
    'تلات مستويات من الـ hardware المتوازي: الـ multiprocessors اللي بتشارك الـ bus والذاكرة (AMP وSMP)، والـ multi-core الأسرع داخل الشريحة، والـ clustered systems المربوطة عبر SAN.',
  ),
  tldr: t(
    '==Multiprocessors== link 2+ CPUs **sharing the bus, clock, memory, and peripherals** (3 advantages: throughput, economy of scale, reliability; 2 types: AMP & **SMP**, the most common); ==multi-core== places cores on one chip for faster on-chip efficiency, and ==clusters== link full computers via a SAN.',
    'الـ ==multiprocessors== بتضم معالجين أو أكتر **بيشاركوا الـ bus والـ clock والـ memory والـ peripherals** (3 مميزات: الأداء والتوفير والاعتمادية؛ ونوعين: AMP و**SMP** الأكثر شيوعًا)؛ والـ ==multi-core== أسرع وأكفأ لتواصله داخل نفس الشريحة، والـ ==clusters== بتربط أجهزة كاملة عبر SAN.',
  ),
  estimatedMinutes: 11,
  quizId: 'quiz-system-architecture',
  blocks: [
    part(
      t('Single-processor & multiprocessor systems', 'الأنظمة أحادية ومتعددة المعالجات'),
      t(
        'Most systems have one general-purpose processor plus **special-purpose processors** (e.g., disk, keyboard, or graphics controllers running limited instruction sets without user processes). Today, **multiprocessor systems** (also called **parallel** or **multicore** systems) dominate computing.',
        'معظم الأنظمة فيها general-purpose processor واحد ومعاه **special-purpose processors** (مثل متحكمات القرص والكيبورد وكروت الشاشة بمجموعة أوامر محدودة). واليوم بقت أنظمة الـ **multiprocessor** (وتُسمّى أيضًا **parallel** أو **multicore**) هي السائدة.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Multiprocessor system',
      definition: t(
        'Two or more processors in close communication, ==sharing the computer bus — and usually the clock, memory, and peripheral devices==.',
        'معالجان أو أكتر في تواصل مباشر، ==وبيشاركوا الـ computer bus وغالبًا الـ clock والـ memory والـ peripheral devices==.',
      ),
      trap: t(
        'Multiprocessors **share** the bus, clock, memory, and peripherals — they do **NOT** have separate clocks, memories, and peripherals.',
        'الـ multiprocessors **بتشارك** الـ bus والـ clock والـ memory والـ peripherals — **مش** منفصلين لكل معالج.',
      ),
    },
    {
      kind: 'cards',
      title: t('Three advantages — T · E · R', 'المميزات التلاتة للـ Multiprocessors'),
      columns: 3,
      items: [
        {
          icon: 'trending',
          tag: '1 · Throughput',
          title: 'Increased throughput',
          body: t(
            'More work completed in less time (speedup with N CPUs is slightly less than N× due to coordination overhead).',
            'إنجاز شغل أكتر في وقت أقل (الزيادة أقل قليلًا من N× بسبب تكلفة التنسيق).',
          ),
          tone: 'cyan',
        },
        {
          icon: 'coins',
          tag: '2 · Cost',
          title: 'Economy of scale',
          body: t(
            'Costs less than multiple single-processor machines because CPUs **share peripherals, mass storage, and power supplies**.',
            'أوفر من شراء عدة أجهزة مستقلة لأن المعالجات **بتشارك الـ peripherals والتخزين ومصدر الكهربا**.',
          ),
          tone: 'amber',
        },
        {
          icon: 'shield',
          tag: '3 · Reliability',
          title: 'Increased reliability',
          body: t(
            'Failure of one CPU will not halt the system, only slow it down: ==graceful degradation== (reduced capacity) or ==fault tolerance== (full operation despite failure).',
            'تعطل معالج واحد لا يوقف النظام بل يبطّئه فقط: ==graceful degradation== (استمرار بقدرة أقل) أو ==fault tolerance== (استمرار بكامل القدرة).',
          ),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'multiprocessor',
      title: t('Architecture explorer: AMP, SMP, dual-core & clusters', 'مستكشف المعماريات: AMP وSMP وdual-core والـ clusters'),
      caption: t(
        'In the SMP tab, disable CPUs one by one to see graceful degradation in action.',
        'في تبويب الـ SMP، عطّل الـ CPUs واحد ورا التاني وشوف الـ graceful degradation عمليًا.',
      ),
    },
    {
      kind: 'versus',
      title: t('Two types of multiprocessor systems: AMP vs SMP', 'نوعا الـ Multiprocessor: AMP مقابل SMP'),
      left: { title: 'Asymmetric (AMP)', icon: 'list', tone: 'amber', tagline: t('Boss–worker: each processor has a specific task', 'علاقة boss وworkers: لكل معالج مهمة محددة') },
      right: { title: 'Symmetric (SMP) — Most common', icon: 'boxes', tone: 'cyan', tagline: t('All processors are peers performing all OS tasks', 'الأكثر شيوعًا: كل المعالجات متساويين (peers)') },
      rows: [
        { aspect: t('Control model', 'نموذج التحكم'), left: t('One **boss** processor controls and schedules work for **worker** processors', 'معالج رئيسي (**boss**) يتحكم ويوزّع المهام على باقي المعالجات (**workers**)'), right: t('**No boss–worker** relationship; every processor performs **all tasks** within the OS', '**مفيش boss–worker**؛ كل معالج بينفّذ **كل مهام** نظام التشغيل') },
        { aspect: t('Per-CPU hardware', 'موارد كل معالج'), left: t('Shared physical memory over common bus', 'ذاكرة فيزيائية مشتركة عبر الـ bus'), right: t('Private **registers** and **cache** per CPU, sharing one physical memory', 'لكل معالج **registers** و**cache** خاصين بيه فوق ذاكرة مشتركة') },
        { aspect: t('Usage today', 'الانتشار اليوم'), left: t('Less common', 'أقل شيوعًا'), right: t('==The most common== multiple-processor design', '==الأكثر شيوعًا== في الأنظمة الحديثة') },
      ],
      trap: t(
        'The **most common** multiprocessor design is ==Symmetric Multiprocessing (SMP)== — not asymmetric multiprocessing.',
        'النظام **الأكثر شيوعًا** هو ==Symmetric Multiprocessing (SMP)== — مش الـ asymmetric.',
      ),
    },

    part(
      t('Multi-core vs Multiprocessor, UMA/NUMA & Blades', 'الـ Multi-core مقابل الـ Multiprocessor والـ UMA/NUMA'),
      t(
        'Placing multiple computing cores on a **single silicon chip** is called **multicore** — and it is **more efficient** than multiple single-core chips because **on-chip communication is faster than between-chip communication** (and uses much less power).',
        'دمج أكتر من core على **شريحة سيليكون واحدة** اسمه **multicore** — وهو **أكفأ** من عدة شرائح منفصلة لأن **التواصل جوه نفس الشريحة أسرع من التواصل بين شرائح مختلفة** واستهلاكه للطاقة أقل.',
      ),
    ),
    {
      kind: 'versus',
      title: t('Multiple single-core chips vs Multi-core chip', 'عدة شرائح منفصلة مقابل شريحة Multi-core'),
      left: { title: 'Multi-chip multiprocessor', icon: 'cpu', tone: 'violet', tagline: t('Separate single-core chips on the board', 'شرائح منفصلة، كل شريحة فيها core واحد') },
      right: { title: 'Multi-core chip (More efficient)', icon: 'chip', tone: 'cyan', tagline: t('Multiple computing cores on ==one single chip==', 'عدة cores على ==شريحة واحدة== (أكثر كفاءة)') },
      rows: [
        { aspect: t('Physical layout', 'البنية الفيزيائية'), left: t('Multiple separate processor chips', 'عدة شرائح معالجات منفصلة'), right: t('Multiple cores integrated onto **one chip** (e.g., dual-core)', 'أكتر من core مدمجين على **شريحة واحدة**') },
        { aspect: t('Communication', 'التواصل'), left: t('Between-chip communication across the board — **slower**', 'تواصل بين شرائح مختلفة عبر اللوحة — **أبطأ**'), right: t('**On-chip communication — faster** and lower power', '**تواصل داخل الشريحة — أسرع** وأوفر في الطاقة') },
        { aspect: t('Efficiency', 'الكفاءة'), left: t('Lower efficiency per watt and higher latency', 'كفاءة أقل وزمن تواصل أكبر'), right: t('==More efficient== than multiple single-core chips', '==أكثر كفاءة== من الشرائح أحادية النواة المتعددة') },
      ],
    },
    {
      kind: 'cards',
      title: t('Memory access & high-density servers', 'نماذج الوصول للذاكرة والـ Blade servers'),
      columns: 3,
      items: [
        { icon: 'scale', title: 'UMA', tag: 'Uniform Memory Access', body: t('Every CPU accesses any RAM location in the **same time**.', 'كل CPU بيوصل لأي مكان في الـ RAM في **نفس الزمن**.'), tone: 'teal' },
        { icon: 'split', title: 'NUMA', tag: 'Non-Uniform Memory Access', body: t('**Local** RAM access is faster than **remote** RAM attached to another CPU.', 'الوصول للـ **local RAM** أسرع من الـ **remote RAM** المربوطة بـ CPU تاني.'), tone: 'violet' },
        { icon: 'server', title: 'Blade servers', tag: 'Single chassis', body: t('**Multiple independent multiprocessor systems** housed inside one chassis.', '**عدة أنظمة multiprocessor مستقلة** متجمّعة جوه هيكل واحد (chassis).'), tone: 'amber' },
      ],
    },

    part(
      t('Clustered systems', 'الأنظمة العنقودية (Clustered Systems)'),
      t(
        'Gather **multiple independent computers working together** — usually sharing storage over a **storage-area network (SAN)** to deliver **high availability** (service survives failures).',
        'تجمع **عدة أجهزة كمبيوتر مستقلة بتشتغل مع بعض** — وغالبًا بتشارك التخزين عبر **storage-area network (SAN)** لتحقيق **high availability**.',
      ),
    ),
    {
      kind: 'versus',
      title: t('Asymmetric vs Symmetric clustering', 'الـ Asymmetric مقابل Symmetric clustering'),
      left: { title: 'Asymmetric clustering', icon: 'eye', tone: 'amber', tagline: t('One machine in **hot-standby mode**', 'جهاز نشط والآخر في وضع **hot-standby**') },
      right: { title: 'Symmetric clustering', icon: 'users', tone: 'teal', tagline: t('Multiple nodes run apps & **monitor each other**', 'كل الـ nodes بتشغّل تطبيقات **وتراقب بعضها**') },
      rows: [
        { aspect: t('Normal state', 'التشغيل العادي'), left: t('Active node runs apps; standby only monitors it', 'جهاز يشغّل التطبيقات وجهاز الـ standby بيراقبه بس'), right: t('All nodes run apps and monitor one another', 'كل الـ nodes شغّالة وتراقب بعض بالتوازي') },
        { aspect: t('On failure', 'عند العطل'), left: t('Hot-standby takes over immediately', 'جهاز الـ hot-standby يستلم الشغل فورًا'), right: t('Surviving nodes absorb the workload', 'الـ nodes السليمة تتحمل الشغل') },
      ],
      verdict: t(
        '**Unified naming cue:** **Asymmetric** = unequal roles (AMP boss/worker · cluster hot-standby); **Symmetric** = equal peers (SMP · all cluster nodes active). Clusters also enable **HPC** (apps written for parallelization) and use a **DLM (Distributed Lock Manager)** to prevent conflicting operations.',
        '**قاعدة التسمية الموحّدة:** **Asymmetric** تعني أدوار غير متساوية (boss/worker في AMP أو hot-standby في الـ cluster)؛ أما **Symmetric** فتعني الكل متساويين (SMP أو كل الـ nodes نشطة). وكمان الـ clusters بتدعم الـ **HPC** (تطبيقات متوازية) وبتستخدم **DLM** لمنع تعارض العمليات.',
      ),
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
    { term: 'Multiprocessor system', definition: t('Two or more processors sharing the bus, clock, memory, and peripherals.', 'معالجان أو أكتر بيشاركوا الـ bus والـ clock والـ memory والـ peripherals.') },
    { term: 'SMP', definition: t('Symmetric multiprocessing: most common type where all processors are equal peers running all OS tasks.', 'النوع الأكثر شيوعًا: كل المعالجات متساوية (peers) وتنفّذ كل مهام الـ OS.') },
    { term: 'AMP', definition: t('Asymmetric multiprocessing: boss–worker model where each processor has a specific assigned task.', 'نموذج boss–worker حيث يُخصّص لكل معالج مهمة محددة.') },
    { term: 'Multi-core', definition: t('Multiple computing cores on one chip; faster on-chip communication than multi-chip systems.', 'عدة cores على شريحة واحدة؛ تواصلها داخل الشريحة أسرع وأكفأ.') },
    { term: 'Graceful degradation', definition: t('Surviving a hardware failure at reduced capacity proportional to remaining hardware.', 'استمرار النظام بعد عطل بقدرة أقل تتناسب مع الـ hardware السليم.') },
    { term: 'Fault tolerance', definition: t('Continuing full operation despite a hardware failure.', 'استمرار النظام بكامل كفاءته رغم عطل أحد المكونات.') },
    { term: 'Clustered system', definition: t('Independent computers linked over shared storage (SAN) for high availability.', 'أجهزة مستقلة مربوطة بتخزين مشترك (SAN) لتحقيق high availability.') },
  ],
}
