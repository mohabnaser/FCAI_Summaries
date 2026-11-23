import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 3: Storage structure, storage hierarchy, caching, data migration, and cache coherency. */
export const storageCaching: Section = {
  id: 'storage-caching',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Storage Structure, Hierarchy & Caching',
  shortTitle: 'Storage & Caching',
  examWeight: 'core',
  summary: t(
    'Why computers need a storage pyramid: main memory is the only large storage the CPU accesses directly, caching temporarily copies active data upward, and multiprocessors must enforce cache coherency.',
    'ليه الكمبيوتر محتاج هرم تخزين: الـ main memory هي الوسط الكبير الوحيد اللي الـ CPU بيوصله مباشرة، والـ caching بينسخ البيانات النشطة مؤقتًا لمستوى أسرع، والـ multiprocessors لازم تضمن cache coherency.',
  ),
  tldr: t(
    '==Main memory== is the **only large** storage medium the CPU accesses directly; storage is tiered by speed, cost, and volatility, while ==caching== temporarily copies in-use data from slower to faster storage — requiring hardware **cache coherency** across CPUs.',
    'الـ ==main memory== هي الوسط التخزيني **الكبير الوحيد** اللي الـ CPU بيوصله مباشرة؛ وأنظمة التخزين مترتبة حسب السرعة والتكلفة والـ volatility، والـ ==caching== بينسخ البيانات المستخدمة مؤقتًا لمستوى أسرع — وده بيحتاج **cache coherency** في الـ hardware بين الـ CPUs.',
  ),
  estimatedMinutes: 14,
  quizId: 'quiz-storage-caching',
  blocks: [
    part(
      t('Storage structure: direct vs secondary storage', 'بنية التخزين: الـ main memory والـ secondary storage'),
      t(
        'Registers and CPU caches are also accessed directly by the CPU, **but they are tiny** — that is why **main memory** is defined as the ==only large== storage media the CPU can access directly.',
        'الـ registers والـ CPU cache برضه الـ CPU بيوصلهم مباشرة، **لكن حجمهم صغير جدًا** — وعشان كده الـ **main memory** هي الوسط التخزيني ==الكبير الوحيد (only large)== اللي الـ CPU بيوصله مباشرة.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Main memory', icon: 'memory', tone: 'teal', tagline: t('Where programs must live to execute', 'المكان اللي البرامج لازم تدخله عشان تتنفّذ') },
      right: { title: 'Secondary storage', icon: 'disk', tone: 'violet', tagline: t('Large nonvolatile extension of main memory', 'امتداد كبير غير متطاير للـ main memory') },
      rows: [
        { aspect: t('CPU access', 'وصول الـ CPU'), left: t('The ==only large storage== the CPU can access **directly**', 'الوسط التخزيني ==الكبير الوحيد== اللي الـ CPU بيوصله **مباشرة**'), right: t('**Indirect** — data must first be copied into main memory', '**غير مباشر** — البيانات لازم تتنقل للـ main memory الأول') },
        { aspect: t('Access method', 'طريقة الوصول'), left: t('**Random access** (any address in constant time)', '**وصول عشوائي (random access)** لأي عنوان في نفس الزمن'), right: t('Depends on device (disk, SSD, optical, tape)', 'تعتمد على نوع الجهاز (disk أو SSD أو optical أو tape)') },
        { aspect: t('Volatility', 'التطاير'), left: t('Typically **volatile** — lost when power turns off', 'غالبًا **متطايرة (volatile)** — بتضيع لما الكهربا تفصل'), right: t('**Nonvolatile** — retains data without power', '**ثابتة (nonvolatile)** — بتحتفظ بالبيانات بدون كهربا') },
        { aspect: t('Capacity', 'السعة'), left: t('Smaller (GBs)', 'أصغر (بالجيجابايت)'), right: t('**Large** storage capacity (TBs)', 'سعة تخزين **كبيرة** (بالتيرابايت)') },
      ],
      trap: t(
        'The CPU **cannot** execute instructions straight from disk or SSD — every instruction and data item must be loaded into ==main memory== first.',
        'الـ CPU **مبيقدرش** ينفّذ instructions مباشرة من الـ disk أو الـ SSD — لازم الكود والبيانات يتحمّلوا في الـ ==main memory== الأول.',
      ),
    },
    {
      kind: 'cards',
      title: t('Nonvolatile storage tiers: magnetic, solid-state & tertiary', 'أنواع التخزين غير المتطاير: المغناطيسي والـ SSD والـ tertiary'),
      columns: 3,
      items: [
        {
          icon: 'disk',
          title: 'Magnetic disks',
          tag: 'secondary',
          body: t(
            'Rigid metal or glass **platters** coated with magnetic material; each surface divides logically into **tracks**, subdivided into **sectors**. The **disk controller** manages the logical interaction with the computer.',
            '**أقراص صلبة (platters)** معدنية أو زجاجية متغطية بمادة مغناطيسية؛ كل سطح متقسّم منطقيًا إلى **tracks**، وكل track متقسّم إلى **sectors**، والـ **disk controller** بينظّم التعامل المنطقي مع الكمبيوتر.',
          ),
          chips: ['platters', 'tracks', 'sectors', 'disk controller'],
          tone: 'violet',
        },
        {
          icon: 'zap',
          title: 'Solid-state disks (SSD)',
          tag: 'secondary',
          body: t(
            '**Faster than magnetic disks**, built with flash-memory technologies, nonvolatile, and increasingly popular.',
            '**أسرع من الـ magnetic disks**، مبنية بتقنيات الـ flash memory، ثابتة (nonvolatile)، وانتشارها بيزيد باستمرار.',
          ),
          chips: ['faster', 'flash memory', 'nonvolatile'],
          tone: 'cyan',
        },
        {
          icon: 'tape',
          title: 'Optical disks & magnetic tapes',
          tag: 'tertiary',
          body: t(
            'Slower, cheaper archival media at the base of the hierarchy — used for backups and long-term storage.',
            'وسائط أبطأ وأرخص في قاعدة هرم التخزين — بتُستخدم للنسخ الاحتياطي والأرشفة طويلة المدى.',
          ),
          chips: ['optical disk', 'magnetic tape', 'archival'],
          tone: 'amber',
        },
      ],
    },

    part(
      t('The storage hierarchy', 'هرم التخزين (Storage Hierarchy)'),
      t(
        'Storage systems are organized in a hierarchy by **speed, cost, and volatility** — moving down means slower, larger, and cheaper per byte.',
        'أنظمة التخزين مترتبة في هرم حسب **السرعة والتكلفة والـ volatility** — كل ما تنزل لتحت التخزين يبقى أبطأ وأكبر وأرخص لكل byte.',
      ),
    ),
    {
      kind: 'visual',
      id: 'storage-pyramid',
      title: t('Storage-device hierarchy: inspect each tier', 'هرم أجهزة التخزين: استكشف كل مستوى'),
      caption: t(
        'Top to bottom: registers, cache, main memory (volatile above the dashed line), then SSD, magnetic disk, optical disk, and magnetic tapes (nonvolatile).',
        'من فوق لتحت: الـ registers والـ cache والـ main memory (متطايرة فوق الخط المتقطع)، وتحتها الـ SSD والـ magnetic disk والـ optical disk والـ magnetic tapes (غير متطايرة).',
      ),
    },
    {
      kind: 'table',
      caption: t(
        'Five-level storage hierarchy comparison (representative textbook-era figures; main memory uses CMOS DRAM, though some lecture notes print SRAM).',
        'مقارنة المستويات الخمسة لهرم التخزين (أرقام تمثيلية من عصر الكتاب؛ الـ main memory بتستخدم CMOS DRAM رغم وجود خطأ مطبعي SRAM في بعض النسخ).',
      ),
      headers: [
        t('Level', 'المستوى'),
        t('Name', 'الاسم'),
        t('Typical size', 'الحجم المعتاد'),
        t('Technology', 'التقنية'),
        t('Access (ns)', 'زمن الوصول (ns)'),
        t('Bandwidth (MB/s)', 'معدل النقل (MB/s)'),
        t('Managed by', 'الجهة المُديرة'),
        t('Backed by', 'المستوى الداعم'),
      ],
      rows: [
        [t('1'), t('Registers', 'المسجّلات (Registers)'), t('< 1 KB'), t('Multi-port custom CMOS', 'CMOS مخصص متعدد المنافذ'), t('0.25 – 0.5'), t('20,000 – 100,000'), t('Compiler', 'المترجم (Compiler)'), t('Cache', 'الـ Cache')],
        [t('2'), t('Cache', 'الذاكرة المخبّأة (Cache)'), t('< 16 MB'), t('On-/off-chip CMOS SRAM', 'CMOS SRAM داخل أو خارج الشريحة'), t('0.5 – 25'), t('5,000 – 10,000'), t('Hardware', 'العتاد (Hardware)'), t('Main memory', 'الـ Main memory')],
        [t('3'), t('Main memory', 'الذاكرة الرئيسية (RAM)'), t('< 64 GB'), t('CMOS DRAM', 'شرائح CMOS DRAM'), t('80 – 250'), t('1,000 – 5,000'), t('Operating system', 'نظام التشغيل (OS)'), t('Disk', 'القرص (Disk)')],
        [t('4'), t('Solid-state disk', 'قرص SSD'), t('< 1 TB'), t('Flash memory', 'ذاكرة Flash'), t('25,000 – 50,000'), t('500'), t('Operating system', 'نظام التشغيل (OS)'), t('Disk', 'القرص (Disk)')],
        [t('5'), t('Magnetic disk', 'القرص المغناطيسي'), t('< 10 TB'), t('Magnetic platters', 'أقراص مغناطيسية'), t('5,000,000'), t('20 – 150'), t('Operating system', 'نظام التشغيل (OS)'), t('Disk or tape', 'قرص أو شريط (Tape)')],
      ],
      trap: t(
        'Watch the **Managed by** column: **registers** → compiler, **CPU cache** → ==hardware== (NOT the OS!), and **main memory down to disk** → operating system.',
        'ركّز في عمود **الجهة المُديرة**: الـ **registers** بيديرها الـ compiler، والـ **CPU cache** بيديره الـ ==hardware== (مش الـ OS!)، ومن أول الـ **main memory** لتحت بيديرهم نظام التشغيل.',
      ),
    },

    part(
      t('Caching & cache management', 'الـ Caching وإدارة الـ cache'),
      t(
        'An important performance principle applied across hardware, the operating system, and application software.',
        'مبدأ أداء جوهري بيتطبّق على تلات مستويات: في الـ hardware ونظام التشغيل والـ software.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Caching',
      definition: t(
        '==Copying== information that is **in use** from a **slower** storage system into a **faster** storage system **temporarily**.',
        '==نسخ== المعلومات **المستخدمة حاليًا** من تخزين **أبطأ** إلى تخزين **أسرع** بشكل **مؤقت**.',
      ),
      detail: t(
        'Main memory itself can be viewed as a cache for secondary storage. Because a cache is always **smaller** than the storage it caches, choosing the right **cache size** and **replacement policy** greatly increases performance.',
        'الـ main memory نفسها بتتعتبر cache للـ secondary storage. ولأن الـ cache دايمًا **أصغر** من التخزين اللي وراه، فاختيار **حجم الـ cache (cache size)** **وسياسة الاستبدال (replacement policy)** بيفرق جدًا في الأداء.',
      ),
      trap: t(
        'Caching **copies** data temporarily — it does NOT move or erase the original from the slower level.',
        'الـ caching **بينسخ** البيانات مؤقتًا — مش بينقلها أو يمسح الأصل من المستوى الأبطأ.',
      ),
    },
    {
      kind: 'cards',
      title: t('Caching at three levels (H/W, OS, S/W)', 'أمثلة الـ caching على التلات مستويات'),
      columns: 3,
      items: [
        {
          icon: 'chip',
          tag: 'H/W',
          title: 'Hardware level',
          body: t('CPU L1/L2/L3 caches store hot RAM lines automatically in fast SRAM.', 'الـ L1/L2/L3 caches جوه الـ CPU بتخزّن سطور الـ RAM المتكررة في SRAM سريعة تلقائيًا.'),
          tone: 'cyan',
        },
        {
          icon: 'layers',
          tag: 'OS',
          title: 'Operating-system level',
          body: t('Main memory acts as a buffer/page cache for frequently accessed disk blocks.', 'الـ main memory بتشتغل كـ buffer/page cache للـ disk blocks اللي بتتطلب كتير.'),
          tone: 'teal',
        },
        {
          icon: 'globe',
          tag: 'S/W',
          title: 'Software level',
          body: t('Web browsers cache pages/images locally; databases cache hot query results.', 'المتصفحات بتخزّن الصفحات والصور محليًا، وقواعد البيانات بتخزّن نتائج الاستعلامات المتكررة.'),
          tone: 'violet',
        },
      ],
    },
    {
      kind: 'flow',
      title: t('Cache lookup: hit, miss & replacement', 'خطوات البحث في الـ cache: الـ hit والـ miss والاستبدال'),
      steps: [
        { icon: 'search', label: 'Check cache first', detail: t('The faster storage is always checked first.', 'النظام بيفحص التخزين الأسرع (الـ cache) الأول.'), tone: 'cyan' },
        { icon: 'check', label: 'Hit → use directly', detail: t('If present, data is used **directly from the cache** (fast).', 'لو موجودة، بتُستخدم **مباشرة من الـ cache** بسرعة.'), tone: 'teal' },
        { icon: 'refresh', label: 'Miss → copy & use', detail: t('If absent, data is **copied into the cache** and used there.', 'لو مش موجودة، **بتتنسخ للـ cache** وتُستخدم من هناك.'), tone: 'amber' },
        { icon: 'repeat', label: 'Full → evict', detail: t('When full, the **replacement policy** picks an entry to evict.', 'لما يتملي، الـ **replacement policy** بتختار عنصر يخرج مكانه.'), tone: 'rose' },
      ],
    },
    {
      kind: 'visual',
      id: 'cache-lookup',
      title: t('Cache simulator: compare replacement policies', 'محاكي الـ cache: قارن سياسات الاستبدال'),
      caption: t(
        'Run the exact same request sequence under LRU vs FIFO — notice how hit rate changes solely from the replacement policy.',
        'جرّب نفس سلسلة الطلبات تحت الـ LRU والـ FIFO — ولاحظ إزاي الـ hit rate بيتغير بسبب الـ replacement policy لوحدها.',
      ),
    },

    part(
      t('Data migration & cache coherency', 'انتقال البيانات وتزامن الـ cache'),
      t(
        'Movement between hierarchy levels can be **explicit** (directed by software/OS, like loading a disk file into RAM or a compiler loading a register) or **implicit** (handled automatically by hardware, like pulling RAM lines into CPU cache).',
        'حركة البيانات بين مستويات الهرم إما **صريحة (explicit)** بأمر من الـ software أو الـ OS (زي تحميل ملف من الـ disk للـ RAM)، أو **ضمنية (implicit)** بيعملها الـ hardware تلقائيًا (زي سحب البيانات من الـ RAM للـ CPU cache).',
      ),
    ),
    {
      kind: 'trace',
      title: t('Migration & staleness trace: incrementing integer A (`A = 5 → A++ = 6`)', 'تتبّع رحلة المتغيّر A وتحديثه (`A = 5 → A++ = 6`)'),
      headers: [
        t('Step', 'الخطوة'),
        t('Active Level', 'المستوى النشط'),
        t('Copies Across Hierarchy', 'النسخ عبر مستويات الهرم'),
        t('What Happened', 'إيه اللي حصل؟'),
      ],
      rows: [
        {
          cells: [
            t('1 · Initial', '1 · البداية'),
            t('Magnetic disk', 'القرص المغناطيسي (Disk)'),
            t('Disk = 5 (only copy)', 'الـ disk فيه 5 (النسخة الوحيدة)'),
            t('Integer A starts stored on disk', 'المتغيّر A متخزّن أصلًا على الـ disk'),
          ],
        },
        {
          cells: [
            t('2 · Load', '2 · التحميل'),
            t('Main memory', 'الـ Main memory'),
            t('Disk = 5 · RAM = 5', 'الـ disk = 5 والـ RAM = 5'),
            t('OS explicitly copies A from disk into RAM', 'الـ OS بينسخ A للـ RAM بشكل صريح (explicit)'),
          ],
        },
        {
          cells: [
            t('3 · Fetch', '3 · الجلب'),
            t('Cache & Register', 'الـ Cache والـ Register'),
            t('Disk = 5 · RAM = 5 · Cache = 5 · Reg = 5', 'الأربع مستويات فيهم نفس القيمة 5'),
            t('Hardware implicitly caches A and loads register', 'الـ hardware بينسخه تلقائيًا للـ cache والـ register (implicit)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('4 · Execute `A++`', '4 · تنفيذ `A++`'),
            t('CPU 0 Register', 'الـ Register في CPU 0'),
            t('Reg = **6 (latest)** · Cache / RAM / Disk = 5 (**stale!**)', 'الـ register بقى **6 (الأحدث)** والباقي لسه 5 (**قديم!**)'),
            t('Four copies exist — only register holds the newest value', 'أربع نسخ موجودة دلوقتي — والـ register بس فيه القيمة الصح'),
          ],
        },
        {
          cells: [
            t('5 · Coherency', '5 · التزامن'),
            t('All CPU caches', 'كل الـ CPU caches'),
            t('Hardware updates or invalidates `A = 5` on other CPUs', 'الـ hardware بيحدّث أو يلغي نسخة `A = 5` عند باقي الـ CPUs'),
            t('Multiprocessors enforce hardware ==cache coherency==', 'الـ multiprocessors بتضمن ==cache coherency== في الـ hardware'),
          ],
        },
      ],
      caption: t(
        'Once A is modified in a register, older copies sit in lower tiers and possibly in other CPUs’ caches.',
        'أول ما قيمة A تتعدل جوه الـ register، النسخ التانية بتبقى قديمة (stale) في المستويات الأبطأ أو في الـ caches بتاعة باقي الـ CPUs.',
      ),
    },
    {
      kind: 'cards',
      title: t('Consistency rules across three environments', 'قواعد التناسق في التلات بيئات'),
      columns: 3,
      items: [
        {
          icon: 'layers',
          tag: 'multitasking',
          title: 'Single CPU, many tasks',
          body: t('Must always use the **most recent value**, no matter which storage tier currently holds it.', 'لازم النظام يستخدم **أحدث قيمة** دايمًا، مهما كان المستوى اللي متخزنة فيه.'),
          tone: 'cyan',
        },
        {
          icon: 'cpu',
          tag: 'multiprocessor',
          title: 'Hardware cache coherency',
          body: t('Must provide ==cache coherency in hardware== so all CPUs see the most recent value in their caches.', 'لازم يوفّر ==cache coherency في الـ hardware== عشان كل الـ CPUs تشوف أحدث قيمة في الـ caches بتاعتها.'),
          tone: 'violet',
        },
        {
          icon: 'network',
          tag: 'distributed',
          title: 'Multiple machines',
          body: t('Even more complex because **several copies of a datum** can exist simultaneously on different computers.', 'أعقد بكتير لأن **نسخ متعددة من نفس البيان** ممكن تكون موجودة على أجهزة مختلفة في نفس الوقت.'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'exam',
      title: t('Final-exam radar: direct access & caching definition', 'رادار الفاينل: الوصول المباشر وتعريف الـ caching'),
      body: t(
        'Two final-exam checks sit here: a T/F statement on which large storage medium the processor accesses directly, and a fill-in matching the lecture’s exact definition of **caching** — lock in all four keywords: **copying · in use · slower to faster · temporarily**.',
        'سؤالين في الفاينل على السكشن ده: صح وغلط عن الوسط التخزيني الكبير الوحيد اللي الـ CPU بيوصله مباشرة، وأكمل على تعريف الـ **caching** — ثبّت الكلمات الأربع: **نسخ · مستخدمة · من أبطأ لأسرع · مؤقتًا**.',
      ),
      refs: ['s9-main-memory-tf', 's9-caching-fill'],
    },
    {
      kind: 'recap',
      items: [
        t('==Main memory== = only large storage the CPU accesses directly; random access and typically volatile.', 'الـ ==main memory== = الوسط التخزيني الكبير الوحيد اللي الـ CPU بيوصله مباشرة؛ random access وغالبًا متطايرة.'),
        t('Magnetic disks (`platters → tracks → sectors`) + faster SSDs + slower optical & tape tiers.', 'الأقراص المغناطيسية (`platters → tracks → sectors`)، والـ SSD الأسرع، والـ optical والـ tape للأرشفة.'),
        t('Hierarchy (speed, cost, volatility): `registers → cache → main memory → SSD → magnetic disk → optical → tape`.', 'هرم التخزين (السرعة والتكلفة والـ volatility): `registers → cache → main memory → SSD → magnetic disk → optical → tape`.'),
        t('==Caching== = copying in-use data from slower to faster storage temporarily; size and replacement policy drive performance.', 'الـ ==caching== = نسخ البيانات المستخدمة مؤقتًا من تخزين أبطأ لأسرع؛ والحجم وسياسة الاستبدال بيحددوا الأداء.'),
        t('Movement is explicit (software/OS) or implicit (hardware); multiprocessors require **hardware cache coherency**.', 'انتقال البيانات إما صريح (explicit) أو ضمني (implicit)؛ والـ multiprocessors بتحتاج **hardware cache coherency**.'),
      ],
    },
  ],
  examFocus: [
    t('Read carefully: **main memory** is the **only large** storage area the processor accesses directly (registers/cache are direct too, but tiny).', 'اقرا الجملة بدقة: الـ **main memory** هي الوسط التخزيني **الكبير الوحيد** اللي الـ processor بيوصله مباشرة.'),
    t('Caching fill-in trigger: copying information in use from slower to faster storage **temporarily**.', 'كلمات مفتاح أكمل الـ caching: نسخ معلومات مستخدمة من تخزين أبطأ لأسرع **بشكل مؤقت**.'),
    t('Hierarchy managers: compiler (registers), hardware (cache), OS (main memory, SSD, magnetic disk).', 'مين بيدير كل مستوى: الـ compiler للـ registers، والـ hardware للـ cache، والـ OS من أول الـ main memory لتحت.'),
  ],
  keyTerms: [
    { term: 'Main memory', definition: t('Only large storage medium the CPU accesses directly; random access, typically volatile.', 'الوسط التخزيني الكبير الوحيد اللي الـ CPU بيوصله مباشرة؛ random access وغالبًا volatile.') },
    { term: 'Secondary storage', definition: t('Extension of main memory providing large nonvolatile storage capacity.', 'امتداد للـ main memory بيوفّر سعة تخزين كبيرة غير متطايرة.') },
    { term: 'Track / sector', definition: t('Logical concentric rings (tracks) on a disk platter, subdivided into sectors.', 'حلقات منطقية (tracks) على سطح القرص، وكل حلقة متقسّمة إلى sectors.') },
    { term: 'Caching', definition: t('Temporarily copying in-use information from slower to faster storage.', 'نسخ المعلومات المستخدمة مؤقتًا من تخزين أبطأ إلى تخزين أسرع.') },
    { term: 'Replacement policy', definition: t('Rule deciding which entry to evict when a full cache needs space.', 'القاعدة اللي بتحدد أنهي عنصر يخرج لما الـ cache يتملي.') },
    { term: 'Cache coherency', definition: t('Hardware mechanism ensuring all CPUs see the most recent value of shared data.', 'آلية في الـ hardware تضمن إن كل الـ CPUs تشوف أحدث قيمة للبيانات المشتركة.') },
  ],
}
