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
    'Why computers stack fast-tiny memory above slow-huge disks: main memory is the only large direct CPU storage, caching copies hot data upward into faster tiers, and multiprocessors enforce hardware cache coherency.',
    'ليه الكمبيوتر بيبني هرم تخزين من السريع الصغير للبطيء الكبير: الـ main memory هي التخزين الكبير الوحيد اللي الـ CPU بيوصله مباشرة، والـ caching بينسخ البيانات المستخدمة لمستوى أسرع، والـ multiprocessors بتفرض hardware cache coherency.',
  ),
  tldr: t(
    '==Main memory== is the **only large** storage the CPU accesses directly (volatile, acting as a cache for secondary storage), while ==secondary storage== is **nonvolatile**; ==caching== temporarily copies in-use data into **faster** (never inexpensive) storage.',
    'الـ ==main memory== هي التخزين **الكبير الوحيد** اللي الـ CPU بيوصله مباشرة (متطايرة وبتشتغل كـ cache للـ secondary storage)، والـ ==secondary storage== **ثابتة (nonvolatile)**؛ والـ ==caching== بينسخ البيانات المستخدمة مؤقتًا لمستوى **أسرع** (مش أرخص).',
  ),
  estimatedMinutes: 10,
  quizId: 'quiz-storage-caching',
  blocks: [
    part(
      t('Main memory vs Secondary storage', 'الذاكرة الرئيسية مقابل التخزين الثانوي'),
      t(
        'Think of your **desk** vs your **bookshelf**. You can only read books sitting open on your desk (**main memory**), even though your desk clears out at the end of the day (**volatile**). Your bookshelf (**secondary storage**) is huge and keeps every book forever (**nonvolatile**), so whenever you want a book, you pull a copy onto your desk first.',
        'تخيّل **مكتبك** مقابل **مكتبة الأوضة**. مش بتعرف تذاكر إلا من الكتاب المفتوح على المكتب (**main memory**)، رغم إن المكتب بيفضى أول ما تقفل الجهاز (**volatile**). أما المكتبة (**secondary storage**) فهي كبيرة وبتحفظ الكتب دايمًا من غير كهربا (**nonvolatile**)، فعشان تقرا كتاب لازم تجيب نسخة منه على المكتب الأول.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Main memory (RAM)', icon: 'memory', tone: 'teal', tagline: t('Where programs must live to execute', 'المكان اللي لازم البرامج تتحمّل فيه عشان تتنفّذ') },
      right: { title: 'Secondary storage', icon: 'disk', tone: 'violet', tagline: t('Large ==nonvolatile== extension of main memory', 'امتداد كبير ==ثابت (nonvolatile)== للـ main memory') },
      rows: [
        {
          aspect: t('CPU access', 'وصول الـ CPU'),
          left: t('The ==only large storage== accessed **directly** by the CPU', 'التخزين ==الكبير الوحيد== اللي الـ CPU بيوصله **مباشرة**'),
          right: t('**Indirect** — data must be copied into RAM first', '**غير مباشر** — البيانات لازم تتنسخ للـ RAM الأول'),
        },
        {
          aspect: t('Access type', 'طريقة الوصول'),
          left: t('**Random access** (constant time to any byte)', '**وصول عشوائي (random access)** لأي عنوان في وقت ثابت'),
          right: t('Device-dependent: **SSD** (faster flash), **magnetic disk (HDD)**, optical, tape', 'حسب الجهاز: **SSD** (flash وأسرع)، **magnetic disk (HDD)**، أو optical أو tape'),
        },
        {
          aspect: t('Volatility', 'التطاير'),
          left: t('Typically **volatile** (lost when power is off)', 'غالبًا **متطايرة (volatile)** بتتمسح لما الكهربا تفصل'),
          right: t('==Nonvolatile== (retains data without power)', '==ثابتة (nonvolatile)== بتحفظ البيانات حتى والكهربا مقطوعة'),
        },
        {
          aspect: t('Relationship', 'العلاقة بينهم'),
          left: t('Viewed as a **cache for secondary storage**', 'تُعتبر **cache للـ secondary storage**'),
          right: t('Holds huge permanent data (terabytes)', 'بتشيل بيانات ضخمة بشكل دائم (تيرابايت)'),
        },
      ],
      trap: t(
        'Secondary storage is **nonvolatile** (never volatile) — and **main memory** is the **only large** storage the CPU accesses directly (acting as a cache for secondary storage).',
        'الـ secondary storage دايمًا **ثابتة (nonvolatile)** — مش volatile أبدًا! والـ **main memory** هي التخزين **الكبير الوحيد** اللي الـ CPU بيوصله مباشرة (وبتشتغل كـ cache للـ secondary storage).',
      ),
    },

    part(
      t('The storage hierarchy & where a file actually lives', 'هرم التخزين وفين الملف بيبقى موجود فعلًا'),
      t(
        'No single memory is ultra-fast, huge, and cheap at the same time. So computers arrange storage in a **hierarchy ordered by speed, cost, and volatility**. As you step down the pyramid: access gets **slower**, capacity gets **larger**, and cost per byte gets **lower**.',
        'مفيش ذاكرة واحدة سريعة جدًا وكبيرة جدًا ورخيصة في نفس الوقت. عشان كده الكمبيوتر بيرتّب وسائط التخزين في **هرم حسب السرعة والتكلفة والـ volatility**. كل ما تنزل لتحت: السرعة **أبطأ**، السعة **أكبر**، والتكلفة لكل byte **أقل**.',
      ),
    ),
    {
      kind: 'visual',
      id: 'storage-pyramid',
      title: t('Storage-device hierarchy: fastest to slowest', 'هرم أجهزة التخزين: من الأسرع للأبطأ'),
      caption: t(
        'Top-to-bottom speed order: Registers → Cache → Main memory → SSD → Magnetic disk → Optical disk → Magnetic tapes.',
        'الترتيب من الأسرع للأبطأ: Registers ← Cache ← Main memory ← SSD ← Magnetic disk ← Optical disk ← Magnetic tapes.',
      ),
    },
    {
      kind: 'table',
      caption: t(
        'Top five storage tiers — speed rank, volatility, and who manages each tier.',
        'أهم خمس مستويات في هرم التخزين: الترتيب من الأسرع للأبطأ، والـ volatility، ومين بيدير كل مستوى.',
      ),
      headers: [
        t('Rank (Fast → Slow)', 'الترتيب (الأسرع ← الأبطأ)'),
        t('Typical Size', 'الحجم المعتاد'),
        t('Access Time', 'زمن الوصول'),
        t('Volatile?', 'متطاير؟'),
        t('Managed By', 'مين بيديره'),
      ],
      rows: [
        [t('**1 · Registers**', '**1 · Registers**'), t('Under 1 KB', 'أقل من 1 KB'), t('0.25 – 0.5 ns'), t('Yes', 'نعم'), t('Compiler', 'الـ compiler')],
        [t('**2 · Cache (SRAM)**', '**2 · Cache (SRAM)**'), t('Under 16 MB', 'أقل من 16 MB'), t('0.5 – 25 ns'), t('Yes', 'نعم'), t('**Hardware**', 'الـ **hardware**')],
        [t('**3 · Main memory (DRAM)**', '**3 · Main memory**'), t('Under 64 GB', 'أقل من 64 GB'), t('80 – 250 ns'), t('Yes', 'نعم'), t('Operating system', 'الـ OS')],
        [t('**4 · Solid-state disk (SSD)**', '**4 · SSD**'), t('Under 1 TB', 'أقل من 1 TB'), t('25k – 50k ns'), t('No', 'لا'), t('Operating system', 'الـ OS')],
        [t('**5 · Magnetic disk (HDD)**', '**5 · Magnetic disk**'), t('Under 10 TB', 'أقل من 10 TB'), t('~5,000,000 ns'), t('No', 'لا'), t('Operating system', 'الـ OS')],
      ],
      trap: t(
        'Notice who manages each tier: **registers** → compiler, **CPU cache** → ==hardware== (not the OS), and **main memory down to disk** → operating system.',
        'خد بالك مين بيدير كل مستوى: الـ **registers** بيديرها الـ compiler، والـ **CPU cache** بيديره الـ ==hardware== (مش الـ OS)، ومن أول الـ **main memory** لتحت بيديرهم الـ OS.',
      ),
    },
    {
      kind: 'trace',
      title: t('Worked example: tracing report.pdf up the pyramid', 'مثال عملي: تتبّع ملف report.pdf وهو طالع في الهرم'),
      headers: [
        t('Stage', 'المرحلة'),
        t('Where report.pdf exists right now', 'فين نسخ الملف دلوقتي؟'),
        t('Who moved it?', 'مين اللي نقله؟'),
      ],
      rows: [
        {
          highlight: true,
          cells: [
            t('**1 · Sitting unopened**', '**1 · ملف مقفول لم يُفتح**'),
            t('**ONLY 1 level** — disk/SSD alone (zero copies in RAM or cache!)', '**مستوى واحد بس** — على الـ disk/SSD لوحده (مفيش أي نسخة في الـ RAM ولا الـ cache!)'),
            t('None (idle on disk)', 'محدش (قاعد على الـ disk)'),
          ],
        },
        {
          cells: [
            t('**2 · You double-click it**', '**2 · فتحته بالماوس**'),
            t('**2 levels** — original on disk + working copy in **RAM**', '**مستويين** — الأصل على الـ disk + نسخة شغّالة في الـ **RAM**'),
            t('**Explicit** (OS loads file)', '**Explicit** (الـ OS بيحمّله)'),
          ],
        },
        {
          cells: [
            t('**3 · CPU renders page 1**', '**3 · الـ CPU بيعرض صفحة 1**'),
            t('**4 levels** — disk + RAM + hot block in **CPU cache** + active word in **registers**', '**4 مستويات** — disk + RAM + الجزء السخن في الـ **CPU cache** + الرقم الحالي في الـ **registers**'),
            t('**Implicit** (hardware fetches automatically)', '**Implicit** (الـ hardware بينقله تلقائيًا)'),
          ],
        },
      ],
      trap: t(
        'A data item does **NOT** always sit in two or more storage levels at all times! Unused files live on **one level only** (disk) and are copied upward only when in use.',
        'البيانات **مش** شرط تكون موجودة في مستويين أو أكتر طول الوقت! أي ملف مقفول بيكون في **مستوى واحد بس** (الـ disk) وبيتنسخ لفوق وقت الاستخدام بس.',
      ),
    },

    part(
      t('Caching & hardware cache coherency', 'الـ Caching وتزامن الـ Cache بين المعالجات'),
      t(
        'Caching is the core speed trick of every layer: whenever data is **in use**, temporarily copy it into a **faster** (and more expensive) tier. Check the faster tier first — if it is there, that is a **hit**; if not, a **miss** pulls it up. Because a cache is small, **cache size** and **replacement policy** decide how often you hit.',
        'الـ caching هو حيلة السرعة في كل الطبقات: أي بيانات **شغّال عليها دلوقتي** بننسخها مؤقتًا لمستوى **أسرع** (وأغلى). ندوّر في الأسرع الأول — لو لقيناها يبقى **hit**، ولو ملقينهاش يبقى **miss** وننسخها لفوق. ولأن الـ cache صغير، فـ **حجم الـ cache** و**سياسة الاستبدال (replacement policy)** هم اللي بيحددوا الأداء.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Caching',
      definition: t(
        '==Temporarily copying== information that is **in use** from a **slower** storage system into a ==faster== storage system.',
        '==نسخ مؤقت== للمعلومات **المستخدمة حاليًا** من تخزين **أبطأ** إلى تخزين ==أسرع==.',
      ),
      trap: t(
        'Caching copies data into **faster** (more expensive) storage — **never** “inexpensive” storage!',
        'الـ caching بينسخ البيانات لتخزين **أسرع** (وأغلى) — **أبدًا مش** لتخزين رخيص (inexpensive)!',
      ),
    },
    {
      kind: 'visual',
      id: 'cache-lookup',
      title: t('Cache simulator: hit, miss & eviction', 'محاكي الـ cache: الـ hit والـ miss والاستبدال'),
      caption: t(
        'Watch how a small fast cache keeps recently used items handy and evicts older ones when full.',
        'شوف إزاي الـ cache الصغير بيحتفظ بالبيانات المستخدمة قريب ويطرد الأقدم لما يتملي.',
      ),
    },
    {
      kind: 'visual',
      id: 'cache-coherency',
      title: t('Data migration & hardware cache coherency', 'رحلة المتغيّر A وتزامن الـ cache بين الـ CPUs'),
      caption: t(
        'Run `A++` on CPU 0: the older copies become **stale**. In a multiprocessor, **hardware cache coherency** ensures every CPU sees the most recent value in its cache.',
        'نفّذ `A++` على CPU 0: النسخ التانية بتبقى قديمة (**stale**). في الـ multiprocessor لازم **hardware cache coherency** عشان كل الـ CPUs تشوف أحدث قيمة في الـ caches بتاعتها.',
      ),
    },
    {
      kind: 'details',
      badge: 'Optional details',
      title: t('Disk geometry & consistency across environments', 'تفاصيل إضافية: شكل الـ magnetic disk وتناسق البيانات'),
      blocks: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'disk',
              tag: 'Secondary media',
              title: 'Magnetic disks & SSDs',
              body: t(
                'A **magnetic disk (HDD)** uses spinning rigid **platters** divided into concentric **tracks**, subdivided into **sectors**, managed by a **disk controller**. **SSDs** use nonvolatile flash memory and are much faster; optical disks and magnetic tapes sit at the archival base.',
                'الـ **magnetic disk (HDD)** فيه **platters** مقسّمة لدواير اسمها **tracks**، وكل track مقسّم لـ **sectors** ويديرها **disk controller**. أما الـ **SSDs** فمبنية بـ flash memory وأسرع بكتير؛ والأقراص الضوئية والـ tape للأرشفة.',
              ),
              tone: 'violet',
            },
            {
              icon: 'network',
              tag: 'Three environments',
              title: 'Single-CPU vs Multiprocessor vs Distributed',
              body: t(
                '**Multitasking (1 CPU):** always return the newest copy regardless of tier. **Multiprocessor:** hardware enforces ==cache coherency== across CPU caches. **Distributed:** hardest, because copies of the same datum live on separate machines.',
                '**Single CPU:** دايمًا نرجّع أحدث نسخة مهما كان مستواها. **Multiprocessor:** الـ hardware يفرض ==cache coherency== بين الـ caches. **Distributed:** الأصعب لأن النسخ متوزعة على أجهزة مختلفة.',
              ),
              tone: 'cyan',
            },
          ],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t(
          '==Main memory== = only large storage the CPU accesses directly (volatile, acts as a cache for secondary storage); ==secondary storage== = large **nonvolatile** extension.',
          'الـ ==main memory== التخزين الكبير الوحيد اللي الـ CPU بيوصله مباشرة (متطايرة وبتشتغل كـ cache للـ secondary storage)؛ والـ ==secondary storage== امتداد كبير **ثابت (nonvolatile)**.',
        ),
        t(
          'Speed rank (fastest → slowest): **Registers** → **Cache** → **Main memory** → **SSD** → **Magnetic disk** → **Optical** → **Tape**.',
          'الترتيب من الأسرع للأبطأ: **Registers** ← **Cache** ← **Main memory** ← **SSD** ← **Magnetic disk** ← **Optical** ← **Tape**.',
        ),
        t(
          '==Caching== = temporarily copying in-use data from slower to **faster** (not inexpensive) storage; unused data lives on **1 level only** (disk).',
          'الـ ==caching== نسخ مؤقت للبيانات المستخدمة لمستوى **أسرع** (مش أرخص)؛ والملفات غير المستخدمة بتعيش في **مستوى واحد بس** (الـ disk).',
        ),
        t(
          'Multiprocessors enforce **hardware cache coherency** so no CPU reads a stale value from its own cache.',
          'الـ multiprocessors بتفرض **hardware cache coherency** عشان مفيش CPU يقرا قيمة قديمة (stale) من الـ cache بتاعه.',
        ),
      ],
    },
  ],
  keyTerms: [
    { term: 'Main memory', definition: t('Only large storage medium the CPU accesses directly; random access, typically volatile.', 'التخزين الكبير الوحيد اللي الـ CPU بيوصله مباشرة؛ random access وغالبًا volatile.') },
    { term: 'Secondary storage', definition: t('Extension of main memory providing large nonvolatile storage capacity.', 'امتداد للـ main memory، تخزين كبير وثابت (nonvolatile).') },
    { term: 'Caching', definition: t('Temporarily copying in-use information from slower to faster storage.', 'نسخ المعلومات المستخدمة مؤقتًا من تخزين أبطأ إلى تخزين أسرع.') },
    { term: 'Replacement policy', definition: t('Rule deciding which entry to evict when a full cache needs room.', 'القاعدة اللي بتحدد أنهي عنصر يخرج لما الـ cache يتملي.') },
    { term: 'Cache coherency', definition: t('Hardware mechanism ensuring all CPUs see the most recent value of shared data.', 'آلية في الـ hardware تضمن إن كل الـ CPUs تشوف أحدث قيمة في الـ caches بتاعتها.') },
  ],
}
