import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 5: Single-processor, multiprocessor (AMP/SMP), multi-core, UMA/NUMA, and clustered systems. */
export const systemArchitecture: Section = {
  id: 'system-architecture',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Computer-System Architecture',
  shortTitle: 'System Architecture',
  examWeight: 'light',
  summary: t(
    'Three scales of parallel hardware — multiple processors sharing memory, multiple cores on one chip, and separate computers linked in a cluster — plus the three core advantages of multiprocessors.',
    'تلات مستويات من الـ hardware المتوازي — كذا processor بيشاركوا memory واحدة، وكذا core على chip واحدة، وكمبيوترات كاملة متوصلة في cluster — مع المميزات التلاتة للـ multiprocessors.',
  ),
  tldr: t(
    '==Multiprocessor systems== connect two or more processors in close communication **sharing the computer bus, and usually the clock, memory, and peripheral devices** (AMP or SMP); **multi-core** places multiple cores on one chip, and **clustered systems** link independent machines via a SAN for high availability.',
    'أنظمة الـ ==multiprocessors== بتضم اتنين processors أو أكتر في تواصل مباشر **وبيشاركوا الـ bus وغالبًا الـ clock والـ memory والـ peripherals** (سواء AMP أو SMP)؛ والـ **multi-core** بيحط كذا core على chip واحدة، والـ **clusters** بتربط أجهزة كاملة عبر SAN عشان الـ high availability.',
  ),
  estimatedMinutes: 12,
  quizId: 'quiz-system-architecture',
  blocks: [
    part(
      t('Single-processor & multiprocessor systems', 'الأنظمة أحادية المعالج ومتعددة المعالجات'),
      t(
        'Most systems run one general-purpose processor (from PDAs to mainframes), and almost all also include **special-purpose processors** — small dedicated processors inside disk controllers, keyboards, or GPUs that run a limited instruction set and do not execute user processes. Alongside them, **multiprocessor systems** (also called **parallel** or **multicore** systems) dominate modern computing.',
        'معظم الأنظمة فيها general-purpose processor واحد (من الـ PDAs لحد الـ mainframes)، وتقريبًا كلها فيها كمان **special-purpose processors** — معالجات مخصصة صغيرة جوه الـ disk controllers أو الكيبورد أو كروت الشاشة بتنفّذ أوامر محددة ومش بتشغّل user processes. وجنبها بقت الـ **multiprocessor systems** (واسمها برضه **parallel** أو **multicore** systems) هي الأساس الحديث.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Multiprocessor system',
      definition: t(
        'A system with two or more processors in close communication, ==sharing the computer bus — and usually the clock, memory, and peripheral devices==.',
        'نظام فيه اتنين processors أو أكتر في تواصل مباشر، ==وبيشاركوا الـ computer bus وغالبًا الـ clock والـ memory والـ peripheral devices==.',
      ),
      detail: t(
        'Also known as **parallel systems** or **multicore systems**.',
        'ومعروفة كمان باسم **parallel systems** أو **multicore systems**.',
      ),
      trap: t(
        'Exam trap: multiprocessors **share** the bus, clock, memory, and peripherals — they do **NOT** give each processor a separate clock, memory, and peripherals!',
        'فخ امتحان: الـ multiprocessors **بتشارك** الـ bus والـ clock والـ memory والـ peripherals — **مش** بتدي كل processor ساعة وذاكرة وأجهزة منفصلة!',
      ),
    },
    {
      kind: 'cards',
      title: t('Three advantages — T · E · R (Throughput · Economy · Reliability)', 'المميزات التلاتة — T · E · R (الأداء · التوفير · الاعتمادية)'),
      columns: 3,
      items: [
        {
          icon: 'trending',
          tag: 'T',
          title: 'Increased throughput',
          body: t(
            'More work completed in less time (N processors yield slightly less than N× speedup because of coordination overhead).',
            'إنجاز شغل أكتر في نفس الوقت (N معالجات بتدي أقل شوية من N× سرعة بسبب تكلفة التنسيق).',
          ),
          tone: 'cyan',
        },
        {
          icon: 'coins',
          tag: 'E',
          title: 'Economy of scale',
          body: t(
            'Processors **share** peripherals, mass storage, and power supplies — cheaper than buying multiple independent single-processor machines.',
            'المعالجات **بتشارك** الـ peripherals والتخزين والكهربا — فبتبقى أوفر من شراء عدة أجهزة مستقلة.',
          ),
          tone: 'amber',
        },
        {
          icon: 'shield',
          tag: 'R',
          title: 'Increased reliability',
          body: t(
            'If one CPU fails, the system keeps running: ==graceful degradation== (continues at reduced capacity proportional to surviving hardware) or ==fault tolerance== (continues full operation despite a failure).',
            'لو معالج تعطل فالنظام بيكمل: ==graceful degradation== (يكمل بقدرة أقل على قد الـ hardware السليم) أو ==fault tolerance== (يكمل بكامل قدرته رغم العطل).',
          ),
          tone: 'teal',
        },
      ],
      trap: t(
        'Adding processors **increases** reliability (never decreases it) because work is spread across CPUs and a single CPU failure will not halt the machine.',
        'زيادة عدد الـ processors **بترفع** الـ reliability (عمرها ما تقللها) لأن الشغل متوزّع وعطل معالج واحد ما بيوقفش النظام.',
      ),
    },
    {
      kind: 'visual',
      id: 'multiprocessor',
      title: t('Architecture explorer: AMP, SMP, dual-core, cluster', 'مستكشف المعماريات: الـ AMP والـ SMP والـ dual-core والـ cluster'),
      caption: t(
        'In the SMP tab, disable CPUs one by one to watch graceful degradation in action — throughput drops, but the system stays alive.',
        'في تبويب الـ SMP، عطّل الـ CPUs واحد ورا التاني عشان تشوف الـ graceful degradation عمليًا — الأداء بيقل لكن النظام بيفضل شغّال.',
      ),
    },
    {
      kind: 'versus',
      title: t('Two types of multiprocessing: AMP vs SMP', 'نوعي الـ multiprocessing: AMP مقابل SMP'),
      left: { title: 'Asymmetric multiprocessing (AMP)', icon: 'list', tone: 'amber', tagline: t('Boss–worker roles: each processor has a fixed task', 'علاقة boss مع workers: لكل معالج مهمة محددة') },
      right: { title: 'Symmetric multiprocessing (SMP)', icon: 'boxes', tone: 'cyan', tagline: t('All processors are equal peers', 'كل المعالجات متساويين (peers)') },
      rows: [
        { aspect: t('Roles', 'الأدوار'), left: t('One boss processor controls the system and assigns specific tasks to worker processors', 'معالج رئيسي (boss) بيتحكم في النظام ويوزّع مهام معيّنة على باقي المعالجات'), right: t('Every processor performs **all tasks**, including running the OS', 'كل معالج بينفّذ **كل المهام** بما فيها شغل نظام التشغيل') },
        { aspect: t('Memory', 'الذاكرة'), left: t('Shared physical memory over the common bus', 'ذاكرة فيزيائية مشتركة عبر الـ common bus'), right: t('One shared physical memory accessed by all CPUs', 'ذاكرة فيزيائية واحدة مشتركة بين كل الـ CPUs') },
        { aspect: t('Per CPU', 'لكل معالج'), left: t('Executes only its assigned task from the boss', 'بينفّذ فقط المهمة اللي حددها له الـ boss'), right: t('Has its own **registers** and **cache**, and schedules processes independently', 'عنده **registers** مع **cache** خاصين بيه، وبيجدول الـ processes باستقلالية') },
      ],
    },

    part(
      t('Multi-core chips, UMA, NUMA & blade servers', 'معالجات الـ Multi-core والـ UMA والـ NUMA والـ Blade servers'),
      t(
        'Putting multiple cores on one silicon chip delivers faster on-chip communication and lower power than separate processor chips.',
        'وضع أكتر من core على شريحة واحدة بيدّي تواصل أسرع جوه الشريحة واستهلاك طاقة أقل مقارنة بعدة chips منفصلة.',
      ),
    ),
    {
      kind: 'versus',
      title: t('Multi-chip multiprocessor vs Multi-core chip', 'Multiprocessor متعدد الشرائح مقابل Multi-core'),
      left: { title: 'Multi-chip multiprocessor', icon: 'cpu', tone: 'violet', tagline: t('Multiple chips, each with a single core', 'عدة chips، كل شريحة فيها core واحد') },
      right: { title: 'Multi-core chip', icon: 'chip', tone: 'cyan', tagline: t('Multiple CPU cores on a single chip', 'عدة CPU cores على شريحة واحدة') },
      rows: [
        { aspect: t('Hardware layout', 'التصميم والتجميع'), left: t('Separate physical processor chips on the board', 'شرائح معالجات منفصلة على اللوحة الأم'), right: t('Multiple cores integrated on **one chip** (e.g., dual-core)', 'أكتر من core مدمجين على **شريحة واحدة** (زي الـ dual-core)') },
        { aspect: t('Per core / CPU', 'موارد كل وحدة'), left: t('Private registers + cache per chip; shared memory', 'Registers مع cache خاصين بكل chip؛ مع memory مشتركة'), right: t('Private registers + cache per core; shared memory', 'Registers مع cache خاصين بكل core؛ مع memory مشتركة') },
        { aspect: t('Communication', 'التواصل'), left: t('Off-chip across the bus — slower', 'بين شرائح مختلفة عبر الـ bus — أبطأ'), right: t('On-chip — faster and more power-efficient', 'داخل نفس الشريحة — أسرع وأوفر في الطاقة') },
        { aspect: t('Classification', 'التصنيف'), left: t('A multiprocessor system', 'يُعد نظام multiprocessor'), right: t('**Also** a multiprocessor — the OS sees each core as a CPU', 'يُعد **كمان** multiprocessor — لأن الـ OS شايف كل core كـ CPU') },
      ],
    },
    {
      kind: 'cards',
      title: t('Memory-access models & high-density servers', 'نماذج الوصول للذاكرة والـ Blade servers'),
      columns: 3,
      items: [
        {
          icon: 'scale',
          title: 'UMA',
          tag: 'Uniform Memory Access',
          body: t('Every CPU reaches any RAM address in the **exact same access time**.', 'كل CPU بيوصل لأي عنوان في الـ RAM في **نفس زمن الوصول بالظبط**.'),
          tone: 'teal',
        },
        {
          icon: 'split',
          title: 'NUMA',
          tag: 'Non-Uniform Memory Access',
          body: t('Access to **local** RAM is faster than access to **remote** RAM attached to another CPU.', 'الوصول للـ **local RAM** أسرع من الوصول للـ **remote RAM** المربوطة بـ CPU تاني.'),
          tone: 'violet',
        },
        {
          icon: 'server',
          title: 'Blade servers',
          tag: 'one chassis',
          body: t('A **single chassis holding multiple independent multiprocessor systems**, unlike one box containing all chips together.', '**هيكل واحد (chassis) شايل عدة أنظمة multiprocessor مستقلة**، عكس جهاز واحد مجمع فيه كل الشرائح.'),
          tone: 'amber',
        },
      ],
    },

    part(
      t('Clustered systems', 'الأنظمة العنقودية (Clustered Systems)'),
      t(
        'Like multiprocessors, but built from **multiple independent computer systems working together** — usually sharing storage over a **storage-area network (SAN)** for **high availability**.',
        'تشبه الـ multiprocessors لكنها تتكون من **عدة أجهزة كمبيوتر كاملة ومستقلة بتشتغل مع بعض** — وغالبًا بتشارك التخزين عبر **storage-area network (SAN)** عشان توفّر **high availability**.',
      ),
    ),
    {
      kind: 'versus',
      title: t('Asymmetric vs Symmetric clustering', 'الـ Asymmetric مقابل Symmetric clustering'),
      left: { title: 'Asymmetric clustering', icon: 'eye', tone: 'amber', tagline: t('One machine waits in **hot-standby mode**', 'جهاز واحد شغّال والآخر في وضع **hot-standby**') },
      right: { title: 'Symmetric clustering', icon: 'users', tone: 'teal', tagline: t('Multiple nodes run apps and **monitor each other**', 'عدة nodes بتشغّل تطبيقات **وتراقب بعضها**') },
      rows: [
        { aspect: t('Normal operation', 'التشغيل الطبيعي'), left: t('One node runs applications while the standby node only monitors it', 'Node واحدة بتشغّل التطبيقات بينما الـ standby بتراقبها بس'), right: t('All nodes run applications concurrently and monitor one another', 'كل الـ nodes بتشغّل التطبيقات في نفس الوقت وبتراقب بعض') },
        { aspect: t('On node failure', 'عند تعطل node'), left: t('The hot-standby node immediately takes over as active server', 'جهاز الـ hot-standby بيستلم الشغل فورًا مكانها'), right: t('Surviving nodes absorb the failed node’s workload', 'الـ nodes السليمة بتشيل شغل الـ node اللي وقعت') },
        { aspect: t('Hardware efficiency', 'استغلال العتاد'), left: t('Standby hardware sits idle until a failure happens', 'جهاز الـ standby قاعد فاضي لحد ما يحصل عطل'), right: t('All hardware is utilized continuously', 'كل الـ hardware مستغل طول الوقت') },
      ],
      verdict: t(
        '**Naming shortcut across both architectures:** **Asymmetric** always means unequal roles (boss/worker in AMP; active/hot-standby in clusters), while **Symmetric** always means equal peers (all CPUs run the OS in SMP; all nodes run apps and monitor each other in symmetric clusters).',
        '**قاعدة التسمية الموحّدة في المعماريتين:** كلمة **Asymmetric** دايمًا معناها أدوار غير متساوية (boss/worker في AMP، أو active/hot-standby في الـ clusters)، أما **Symmetric** فمعناها كل الوحدات متساوية (كل الـ CPUs بتشغّل الـ OS في SMP، وكل الـ nodes بتشغّل تطبيقات وتراقب بعض في الـ symmetric clusters).',
      ),
    },
    {
      kind: 'cards',
      title: t('Key cluster components', 'مكونات مهمة في الـ Clustered systems'),
      columns: 3,
      items: [
        { icon: 'database', title: 'SAN', tag: 'Storage-Area Network', body: t('Shared centralized storage reachable by every node in the cluster.', 'وحدة تخزين مشتركة متوصلة بكل الـ nodes في الـ cluster.'), tone: 'violet' },
        { icon: 'gauge', title: 'HPC clusters', tag: 'High-Performance Computing', body: t('Built for raw speed — **applications must be written to use parallelization**.', 'مصممة للسرعة العالية — **والتطبيقات لازم تتكتب بطريقة تدعم الـ parallelization**.'), tone: 'cyan' },
        { icon: 'lock', title: 'DLM', tag: 'Distributed Lock Manager', body: t('Coordinates access across nodes **to avoid conflicting operations** on shared data.', 'بينسّق الوصول بين الـ nodes **عشان يمنع العمليات المتعارضة** على البيانات المشتركة.'), tone: 'rose' },
      ],
    },
    {
      kind: 'exam',
      title: t('Final-exam radar: what multiprocessors share', 'رادار الفاينل: الموارد المشتركة في الـ multiprocessors'),
      body: t(
        'The past final item here tests a T/F twist on **what multiprocessors share** (bus, clock, memory, and peripheral devices vs “separate” ones). Also keep the three advantages (throughput, economy, reliability), AMP vs SMP, and multi-core vs cluster crisp.',
        'سؤال الفاينل هنا بيختبر صح وغلط على **إيه اللي الـ multiprocessors بتشاركه** (الـ bus والـ clock والـ memory والـ peripherals مقابل «منفصلين»). وخلي كمان المميزات التلاتة والفرق بين الـ AMP والـ SMP والـ multi-core والـ cluster جاهزين في دماغك.',
      ),
      refs: ['s3-multiprocessor-tf'],
    },
    {
      kind: 'recap',
      items: [
        t('==Multiprocessors== have 2+ processors in close communication **sharing bus, clock, memory, and peripherals**.', 'الـ ==multiprocessors== فيها معالجين أو أكتر متواصلين عن قرب **وبيشاركوا الـ bus والـ clock والـ memory والـ peripherals**.'),
        t('Three advantages (T·E·R): increased **throughput**, **economy of scale**, increased **reliability** (**graceful degradation** or **fault tolerance**).', 'المميزات التلاتة (T·E·R): زيادة الـ **throughput**، والـ **economy of scale**، وزيادة الـ **reliability** (**graceful degradation** أو **fault tolerance**).'),
        t('**Asymmetric** = unequal roles (AMP boss/worker; cluster hot-standby); **Symmetric** = equal peers (SMP; all cluster nodes active).', '**Asymmetric** = أدوار غير متساوية (boss/worker في AMP أو hot-standby في الـ cluster)؛ أما **Symmetric** فمعناها وحدات متساوية (SMP أو كل الـ nodes نشطة).'),
        t('**Multi-core** = multiple cores on one chip (private registers + cache per core); memory access is **UMA** (uniform) or **NUMA** (local faster than remote).', '**Multi-core** = عدة cores على شريحة واحدة (لكل core registers مع cache خاصين)؛ والوصول للذاكرة إما **UMA** أو **NUMA**.'),
        t('**Clustered systems** link full computers over a **SAN** for **high availability**; may add **HPC** (parallel apps) and **DLM** (prevent conflicts).', 'الـ **clustered systems** بتربط أجهزة كاملة عبر **SAN** لرفع الـ **high availability**؛ وممكن تشمل الـ **HPC** والـ **DLM**.'),
      ],
    },
  ],
  examFocus: [
    t('Remember the exact shared set: multiprocessors **share** the bus, clock, memory, and peripheral devices (never “separate”).', 'احفظ القاعدة الذهبية: الـ multiprocessors **بتشارك** الـ bus والـ clock والـ memory والـ peripherals (مش منفصلين).'),
    t('Distinguish **graceful degradation** (survives at lower speed) from **fault tolerance** (survives at full operation).', 'فرّق بين **graceful degradation** (يكمل بقدرة أقل) والـ **fault tolerance** (يكمل بكامل الكفاءة رغم العطل).'),
    t('Know the three scales: multi-chip MP vs **multi-core** (one chip) vs **cluster** (separate computers + SAN).', 'ميّز المستويات التلاتة: multi-chip MP مقابل **multi-core** (شريحة واحدة) مقابل **cluster** (أجهزة مستقلة + SAN).'),
  ],
  keyTerms: [
    { term: 'Multiprocessor system', definition: t('Two or more processors in close communication sharing the bus, clock, memory, and peripherals.', 'معالجين أو أكتر في تواصل قريب بيشاركوا الـ bus والـ clock والـ memory والـ peripherals.') },
    { term: 'Graceful degradation', definition: t('Continuing operation at reduced capacity proportional to surviving hardware after a failure.', 'استمرار عمل النظام بقدرة أقل تتناسب مع الـ hardware السليم بعد تعطل جزء.') },
    { term: 'Fault tolerance', definition: t('Continuing full operation despite the failure of a hardware component.', 'استمرار عمل النظام بكامل قدرته رغم تعطل أحد مكونات الـ hardware.') },
    { term: 'SMP', definition: t('Symmetric multiprocessing: equal peer processors sharing one memory, each with private registers and cache.', 'معالجات متساوية (peers) بتشارك memory واحدة، ولكل واحد registers مع cache خاصين بيه.') },
    { term: 'Multi-core', definition: t('Multiple CPU cores integrated onto a single physical chip.', 'عدة CPU cores مدمجين على شريحة فيزيائية واحدة.') },
    { term: 'NUMA', definition: t('Non-uniform memory access where local memory is faster than remote memory.', 'وصول غير متجانس للذاكرة حيث الـ local memory أسرع من الـ remote memory.') },
    { term: 'Clustered system', definition: t('Multiple independent computers working together over shared storage (SAN) for high availability.', 'عدة أجهزة مستقلة بتشتغل معًا فوق تخزين مشترك (SAN) لتوفير high availability.') },
  ],
}
