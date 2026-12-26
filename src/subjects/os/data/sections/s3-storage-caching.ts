import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 3: Storage structure, storage hierarchy, caching, data migration, and cache coherency. */
export const storageCaching: Section = {
  id: 'storage-caching',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Storage Structure, Hierarchy & Caching',
  shortTitle: 'Storage & Caching',
  summary: t(
    'Why computers rely on a storage pyramid: main memory is the only large storage the CPU accesses directly, caching temporarily copies hot data into faster tiers, and multiprocessors enforce hardware cache coherency.',
    'ليه الكمبيوتر بيعتمد على هرم تخزين: الـ main memory هي الوسط الكبير الوحيد اللي الـ CPU بيوصله مباشرة، والـ caching بينسخ البيانات النشطة مؤقتًا لمستوى أسرع، والـ multiprocessors بتضمن cache coherency في الـ hardware.',
  ),
  tldr: t(
    '==Main memory== is the **only large** storage the CPU accesses directly (volatile), while ==secondary storage== is its large **nonvolatile** extension; ==caching== temporarily copies in-use data into faster storage, requiring hardware **cache coherency** across CPUs.',
    'الـ ==main memory== هي الوسط التخزيني **الكبير الوحيد** اللي الـ CPU بيوصله مباشرة (متطايرة)، والـ ==secondary storage== امتداد كبير **غير متطاير** ليها؛ والـ ==caching== بينسخ البيانات المستخدمة مؤقتًا لمستوى أسرع، وده بيحتاج **cache coherency** بين الـ CPUs.',
  ),
  estimatedMinutes: 12,
  quizId: 'quiz-storage-caching',
  blocks: [
    part(
      t('Main memory vs secondary storage', 'الذاكرة الرئيسية مقابل التخزين الثانوي'),
      t(
        'Registers and CPU caches are also accessed directly by the CPU, but they are tiny — **main memory** is the ==only large== storage media the CPU can access directly.',
        'الـ registers والـ CPU cache برضه الـ CPU بيوصلهم مباشرة لكن حجمهم صغير جدًا — عشان كده الـ **main memory** هي الوسط التخزيني ==الكبير الوحيد (only large)== اللي الـ CPU بيوصله مباشرة.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Main memory (RAM)', icon: 'memory', tone: 'teal', tagline: t('Where programs must live to execute', 'المكان اللي لازم البرامج تتحمّل فيه عشان تتنفّذ') },
      right: { title: 'Secondary storage', icon: 'disk', tone: 'violet', tagline: t('Large ==nonvolatile== extension of main memory', 'امتداد كبير ==غير متطاير== للـ main memory') },
      rows: [
        { aspect: t('CPU access', 'وصول الـ CPU'), left: t('The ==only large storage== accessed **directly** by the CPU', 'الوسط التخزيني ==الكبير الوحيد== اللي الـ CPU بيوصله **مباشرة**'), right: t('**Indirect** — data must be copied into RAM first', '**غير مباشر** — البيانات لازم تتنسخ للـ RAM الأول') },
        { aspect: t('Access type', 'طريقة الوصول'), left: t('**Random access** (constant time to any address)', '**وصول عشوائي (random access)** لأي عنوان'), right: t('Device-dependent (magnetic disk, SSD, optical, tape)', 'حسب الجهاز (magnetic disk، أو SSD، أو optical، أو tape)') },
        { aspect: t('Volatility', 'التطاير'), left: t('Typically **volatile** (lost on power off)', 'غالبًا **متطايرة (volatile)** بتتمسح عند فصل الكهربا'), right: t('==Nonvolatile== (retains data without power)', '==ثابتة (nonvolatile)== بتحفظ البيانات بدون كهربا') },
        { aspect: t('Relationship', 'العلاقة'), left: t('Can be viewed as a **cache for secondary storage**', 'يمكن اعتبارها **cache للـ secondary storage**'), right: t('Provides **large nonvolatile** capacity (TBs)', 'توفّر سعة تخزين **كبيرة وغير متطايرة**') },
      ],
      trap: t(
        'Secondary storage is **nonvolatile** (never volatile) — and main memory itself acts as a **cache for secondary storage**.',
        'الـ secondary storage دايمًا **nonvolatile** (غير متطايرة أبدًا)، والـ main memory نفسها بتشتغل كـ **cache للـ secondary storage**.',
      ),
    },
    {
      kind: 'cards',
      title: t('Nonvolatile storage media', 'وسائط التخزين غير المتطايرة'),
      columns: 3,
      items: [
        {
          icon: 'disk',
          title: 'Magnetic disks',
          tag: 'secondary',
          body: t(
            'Rigid metal/glass **platters** divided logically into **tracks**, subdivided into **sectors**. Managed by a **disk controller**.',
            '**أقراص صلبة (platters)** مقسّمة منطقيًا إلى **tracks**، وكل track مقسّم إلى **sectors**، وبيديرها **disk controller**.',
          ),
          chips: ['platters', 'tracks', 'sectors'],
          tone: 'violet',
        },
        {
          icon: 'zap',
          title: 'Solid-state disks (SSD)',
          tag: 'secondary',
          body: t(
            '**Faster than magnetic disks**, built with flash memory, nonvolatile, and widely used.',
            '**أسرع من الـ magnetic disks**، مبنية بـ flash memory، ثابتة (nonvolatile)، وواسعة الانتشار.',
          ),
          chips: ['faster', 'flash memory', 'nonvolatile'],
          tone: 'cyan',
        },
        {
          icon: 'tape',
          title: 'Optical & magnetic tapes',
          tag: 'tertiary',
          body: t(
            'Slower, lower-cost archival storage at the base of the pyramid.',
            'وسائط أبطأ وأرخص في قاعدة الهرم للنسخ الاحتياطي والأرشفة.',
          ),
          chips: ['optical', 'tape', 'archival'],
          tone: 'amber',
        },
      ],
    },

    part(
      t('The storage hierarchy', 'هرم التخزين (Storage Hierarchy)'),
      t(
        'Organized by **speed, cost, and volatility** — moving down the pyramid means **slower access**, **larger capacity**, and **lower cost per byte**.',
        'مرتّب حسب **السرعة والتكلفة والـ volatility** — كل ما تنزل لتحت بيكون الوصول **أبطأ** والسعة **أكبر** والتكلفة **أقل**.',
      ),
    ),
    {
      kind: 'visual',
      id: 'storage-pyramid',
      title: t('Storage-device hierarchy: fastest to slowest', 'هرم أجهزة التخزين: من الأسرع للأبطأ'),
      caption: t(
        'Speed order (fastest → slowest): `Registers → Cache → Main memory → SSD → Magnetic disk → Optical disk → Magnetic tapes`.',
        'الترتيب من الأسرع للأبطأ: `Registers → Cache → Main memory → SSD → Magnetic disk → Optical disk → Magnetic tapes`.',
      ),
    },
    {
      kind: 'table',
      caption: t(
        'Five core storage tiers — speed, size, volatility, and who manages each tier.',
        'المستويات الخمسة الأساسية في هرم التخزين: السرعة، والحجم، والـ volatility، والجهة المُديرة.',
      ),
      headers: [
        t('Tier (Fast → Slow)', 'المستوى (الأسرع → الأبطأ)'),
        t('Typical Size', 'الحجم المعتاد'),
        t('Access Time', 'زمن الوصول'),
        t('Volatile?', 'متطاير؟'),
        t('Managed By', 'الجهة المُديرة'),
      ],
      rows: [
        [t('**1 · Registers**', '**1 · المسجّلات (Registers)**'), t('< 1 KB'), t('0.25 – 0.5 ns'), t('Yes', 'نعم'), t('Compiler', 'المترجم (Compiler)')],
        [t('**2 · Cache (SRAM)**', '**2 · الـ Cache (SRAM)**'), t('< 16 MB'), t('0.5 – 25 ns'), t('Yes', 'نعم'), t('**Hardware**', '**العتاد (Hardware)**')],
        [t('**3 · Main memory (DRAM)**', '**3 · الـ Main memory**'), t('< 64 GB'), t('80 – 250 ns'), t('Yes', 'نعم'), t('Operating system', 'نظام التشغيل (OS)')],
        [t('**4 · Solid-state disk (SSD)**', '**4 · القرص الصلب (SSD)**'), t('< 1 TB'), t('25k – 50k ns'), t('No', 'لا'), t('Operating system', 'نظام التشغيل (OS)')],
        [t('**5 · Magnetic disk (HDD)**', '**5 · القرص المغناطيسي**'), t('< 10 TB'), t('~5,000,000 ns'), t('No', 'لا'), t('Operating system', 'نظام التشغيل (OS)')],
      ],
      trap: t(
        'Notice who manages each tier: **registers** → compiler, **CPU cache** → ==hardware== (not the OS), and **main memory down to disk** → operating system.',
        'لاحظ مين بيدير كل مستوى: الـ **registers** بيديرها الـ compiler، والـ **CPU cache** بيديره الـ ==hardware== (مش الـ OS)، ومن أول الـ **main memory** لتحت بيديرهم الـ OS.',
      ),
    },

    part(
      t('Caching & cache management', 'الـ Caching وإدارة الـ cache'),
      t(
        'A core performance principle applied at three levels: **hardware** (CPU L1/L2/L3 caches), **operating system** (RAM caching disk blocks), and **software** (browser & database caches).',
        'مبدأ أداء جوهري بيتطبّق على تلات مستويات: الـ **hardware** (كاشات الـ CPU)، والـ **OS** (الـ RAM كـ cache للـ disk)، والـ **software** (كاش المتصفحات وقواعد البيانات).',
      ),
    ),
    {
      kind: 'definition',
      term: 'Caching',
      definition: t(
        '==Copying== information that is **in use** from a **slower** storage system into a ==faster== storage system **temporarily**.',
        '==نسخ== المعلومات **المستخدمة حاليًا** من تخزين **أبطأ** إلى تخزين ==أسرع== بشكل **مؤقت**.',
      ),
      detail: t(
        'When data is needed, the faster storage is checked first (**hit** → use directly; **miss** → copy into cache and use from there). Because a cache is always **smaller** than what it caches, **cache size** and **replacement policy** are key design choices.',
        'عند الحاجة لبيان، النظام يفحص المستوى الأسرع أولًا (**hit** → استخدام مباشر؛ **miss** → نسخه للـ cache ثم استخدامه). ولأن الـ cache دايمًا **أصغر** من التخزين الأبطأ، فاختيار **حجم الـ cache** و**سياسة الاستبدال (replacement policy)** قرار حاسم للأداء.',
      ),
      trap: t(
        'Caching copies data into **faster** (more expensive) storage — never “inexpensive” storage. And in a hierarchical storage system, a data item does **not** have to sit in two levels at all times: unused data lives on disk alone and is copied upward only when in use.',
        'الـ caching بينسخ البيانات لمستوى **أسرع** (وأغلى) — مش لتخزين رخيص! كمان في هرم التخزين مش شرط كل بيان يكون موجود في مستويين طول الوقت؛ البيان بيبدأ بنسخة واحدة على الـ disk وبيتنسخ لأعلى وقت الاستخدام بس.',
      ),
    },
    {
      kind: 'visual',
      id: 'cache-lookup',
      title: t('Cache simulator: LRU vs FIFO replacement', 'محاكي الـ cache: مقارنة سياسات الاستبدال'),
      caption: t(
        'LRU and FIFO are intuitive examples of replacement policies (formal page-replacement algorithms are studied later in Virtual Memory).',
        'الـ LRU والـ FIFO أمثلة توضيحية لسياسات الاستبدال (والخوارزميات التفصيلية لها شابترها المستقل في Virtual Memory).',
      ),
    },

    part(
      t('Data migration & cache coherency', 'انتقال البيانات وتزامن الـ cache'),
      t(
        'Data movement between levels is either **explicit** (directed by OS/compiler, e.g., disk → RAM) or **implicit** (handled automatically by hardware, e.g., RAM → CPU cache).',
        'حركة البيانات بين المستويات إما **صريحة (explicit)** بأمر من الـ OS أو الـ compiler، أو **ضمنية (implicit)** بيعملها الـ hardware تلقائيًا.',
      ),
    ),
    {
      kind: 'visual',
      id: 'cache-coherency',
      title: t('Migration of integer A & hardware cache coherency', 'رحلة المتغيّر A ومشكلة تزامن الـ cache'),
      caption: t(
        'Execute `A++` on CPU 0 and watch older copies in Cache, RAM, Disk, and CPU 1 turn stale until hardware coherency syncs them.',
        'نفّذ `A++` على CPU 0 وشوف إزاي النسخ القديمة في الـ Cache والـ RAM والـ Disk وCPU 1 بتبقى قديمة (stale) لحد ما الـ hardware coherency يحدّثها.',
      ),
    },
    {
      kind: 'cards',
      title: t('Consistency rules across three environments', 'قواعد تناسق البيانات في التلات بيئات'),
      columns: 3,
      items: [
        {
          icon: 'layers',
          tag: 'Multitasking',
          title: 'Single CPU, many tasks',
          body: t('Must always obtain the **most recent value**, no matter which storage tier holds it.', 'لازم النظام يستخدم **أحدث قيمة** دايمًا مهما كان المستوى اللي موجودة فيه.'),
          tone: 'cyan',
        },
        {
          icon: 'cpu',
          tag: 'Multiprocessor',
          title: 'Hardware cache coherency',
          body: t('Must enforce ==cache coherency in hardware== so all CPUs see the latest value in their caches.', 'لازم يوفّر ==cache coherency في الـ hardware== عشان كل الـ CPUs تشوف أحدث قيمة في الـ caches بتاعتها.'),
          tone: 'violet',
        },
        {
          icon: 'network',
          tag: 'Distributed',
          title: 'Multiple machines',
          body: t('Even harder because **several copies of a datum** can exist simultaneously across separate computers.', 'أعقد بكتير لأن **نسخ متعددة من نفس البيان** ممكن تكون موجودة على أجهزة مختلفة في نفس الوقت.'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('==Main memory== = only large storage accessed directly by CPU (volatile); ==secondary storage== = large **nonvolatile** extension.', 'الـ ==main memory== الوسط التخزيني الكبير الوحيد اللي الـ CPU بيوصله مباشرة (متطايرة)؛ والـ ==secondary storage== امتداد كبير **غير متطاير**.'),
        t('Fastest → slowest: `Registers → Cache → Main memory → SSD → Magnetic disk → Optical → Tape`.', 'من الأسرع للأبطأ: `Registers → Cache → Main memory → SSD → Magnetic disk → Optical → Tape`.'),
        t('==Caching== = temporarily copying in-use info from slower to **faster** storage (main memory acts as a cache for secondary storage).', 'الـ ==caching== نسخ مؤقت للبيانات المستخدمة من تخزين أبطأ لتخزين **أسرع** (والـ main memory بتشتغل كـ cache للـ secondary storage).'),
        t('Data moves explicitly (OS/compiler) or implicitly (hardware); multiprocessors enforce **hardware cache coherency**.', 'البيانات تتحرك بشكل explicit أو implicit؛ والـ multiprocessors بتضمن **hardware cache coherency**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Main memory', definition: t('Only large storage medium the CPU accesses directly; random access, typically volatile.', 'الوسط التخزيني الكبير الوحيد اللي الـ CPU بيوصله مباشرة؛ عشوائي الوصول وغالبًا متطاير.') },
    { term: 'Secondary storage', definition: t('Extension of main memory providing large nonvolatile storage capacity.', 'امتداد للـ main memory بيوفّر سعة تخزين كبيرة غير متطايرة.') },
    { term: 'Track / sector', definition: t('Concentric rings (tracks) on a disk platter, subdivided into sectors.', 'حلقات منطقية (tracks) على سطح القرص، مقسّمة إلى sectors.') },
    { term: 'Caching', definition: t('Temporarily copying in-use information from slower to faster storage.', 'نسخ المعلومات المستخدمة مؤقتًا من تخزين أبطأ إلى تخزين أسرع.') },
    { term: 'Replacement policy', definition: t('Rule deciding which entry to evict when a full cache needs room.', 'القاعدة اللي بتحدد أنهي عنصر يخرج لما الـ cache يتملي.') },
    { term: 'Cache coherency', definition: t('Hardware mechanism ensuring all CPUs see the most recent value of shared data.', 'آلية في الـ hardware تضمن إن كل الـ CPUs تشوف أحدث قيمة للبيانات المشتركة.') },
  ],
}
