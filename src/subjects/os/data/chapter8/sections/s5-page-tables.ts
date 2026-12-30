import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section5PageTables: Section = {
  id: 'c8-page-tables',
  chapterId: 'chapter-8',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Page Table Structures & Comparing All Three Schemes',
  shortTitle: 'Page Tables & Compare',
  estimatedMinutes: 15,
  quizId: 'quiz-c8-page-tables',
  summary: t(
    'Why flat page tables explode in size (4 MB per process on 32-bit, ~16 PB on 64-bit), how Hierarchical, Hashed, and Inverted page tables shrink them, and the master side-by-side comparison of Contiguous, Segmentation, and Paging.',
    'ليه الـ Page Table العادي بيتضخم جدًا (`4 MB` لكل process على `32-bit`!)، إزاي الـ 3 حلول البديلة (`Hierarchical` و `Hashed` و `Inverted`) بتصغّره ببساطة، والمقارنة النهائية الشاملة بين Contiguous و Segmentation و Paging.',
  ),
  tldr: t(
    'Flat page table (`32-bit, 4 KB` → `2^20 × 4 B = 4 MB` per process!). **3 alternatives:** **Hierarchical** (outer + inner tables, skip unused regions), **Hashed** (`>32-bit`, hash `p` into linked chains of `(p, frame, next)`), **Inverted** (1 global table with 1 `<pid, p>` row per physical frame → **decreases RAM, increases search time**, harder sharing). **Segmentation** wins **reentrant sharing**; **Paging** wins **virtual memory**.',
    'الـ Page Table العادي ضخم جدًا (`4 MB` لكل process على `32-bit`!). **3 بدائل:** **Hierarchical** (جدول خارجي يشاور على جداول داخلية، فالمناطق الفاضية ملهاش جدول)، **Hashed** (فوق `32-bit`، بنعمل `hash(p)` ونمشي في linked chain)، و **Inverted** (جدول واحد للنظام كله، صف `<pid, p>` لكل physical frame ← **يوفّر RAM بس يبطّئ البحث** ويصعّب الـ sharing). الـ **Segmentation** أسهل في **الـ sharing**، والـ **Paging** أسهل في **الـ virtual memory**.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Why do we need smarter page tables? Do the quick math on a `32-bit` CPU with `4 KB` (`2^12`) pages: total pages = `2^32 ÷ 2^12 = 2^20` (≈ 1 million rows). At `4 bytes` per row, **every single process** needs **`4 MB`** of RAM just for its page table (and on `64-bit` it reaches **`~16 PB`**)!',
        'ليه محتاجين أشكال بديلة للـ Page Table؟ احسبها على `32-bit` مع page حجمها `4 KB (2^12)`: عدد الـ pages = `2^32 ÷ 2^12 = 2^20` (مليون صف!). لو الصف `4 bytes` يبقى **كل process محتاجة `4 MB`** للـ Page Table بس (وعلى `64-bit` يوصل `~16 PB`!).',
      ),
    },

    part(
      t('1 · The 3 Alternative Page-Table Structures', '1 · الـ 3 حلول لتصغير الـ Page Table'),
      t(
        'A normal page table reserves a row for **every possible page**, even ones the process never uses. Each structure below attacks that waste in a clean, distinct way:',
        'مشكلة الجدول العادي إنه بيحجز صف **لكل page ممكنة** حتى اللي البرنامج مش بيستخدمها! شوف كل حل من التلاتة بيعالجها إزاي خطوة بخطوة:',
      ),
    ),
    {
      kind: 'steps',
      title: t('Three compact ways to structure a page table', 'الثلاث طرق البديلة ببساطة'),
      steps: [
        {
          title: t('Hierarchical (Multilevel) Paging — "Page the Page Table"', '1. Hierarchical (Multilevel) Paging — تقسيم الجدول لمستويات'),
          body: t(
            'Split the page table into an **Outer Table (`p1`)** pointing to smaller **Inner Tables (`p2`)** (e.g., 32-bit with `1 KB` pages: **`[p1: 12 | p2: 10 | d: 10]`**).\n• **Why it saves RAM:** if a region of the address space is unused, we **don’t allocate an inner table for it at all**!\n• **Limit on 64-bit:** even a 3-level split `[32 | 10 | 10 | 12]` leaves a huge outer table and costs **4 memory accesses**.',
            'بدل جدول واحد ضخم، بنعمل **Outer Table (`p1`)** يشاور على **Inner Tables (`p2`)** (مثال `32-bit` مع `1 KB` page: **`[p1: 12 | p2: 10 | d: 10]`**).\n• **الفايدة:** لو جزء من الـ address space مش مستخدم، **مش بنعمله Inner Table أصلاً** فنوفر RAM!\n• **المشكلة في `64-bit`:** حتى 3 مستويات `[32 | 10 | 10 | 12]` لسه بتسيب جدول خارجي ضخم ومحتاجة **4 memory accesses**.',
          ),
        },
        {
          title: t('Hashed Page Tables — Best for > 32-Bit Address Spaces', '2. Hashed Page Tables — مثالية لأنظمة أكبر من 32-bit'),
          body: t(
            'Feed the virtual page number `p` into a **hash function** that jumps straight to a bucket holding a **linked chain**.\n• Each chain node stores **3 fields**: **(1) virtual page #**, **(2) mapped physical frame #**, **(3) pointer to the next node**.\n• Walk the short chain until `p` matches and grab frame `f`.',
            'منتشرة لما العناوين تكون **أكبر من `32-bit`**. بندخّل رقم الـ page `p` في **Hash Function** توصّلنا لـ **linked chain**.\n• كل node فيها **3 حاجات**: **(1) رقم الـ virtual page**، **(2) رقم الـ physical frame**، **(3) pointer للـ node اللي بعدها**.\n• نمشي في الـ chain لحد ما نلاقي `p` وناخد الـ frame `f`.',
          ),
        },
        {
          title: t('Inverted Page Table — One Global Table for the Whole System', '3. Inverted Page Table — جدول واحد بس للنظام كله!'),
          body: t(
            'Flip the normal idea upside down: instead of one table per process (one row per page), keep **ONE global table** with **one row `<pid, p>` per physical frame** (the row index *is* the frame number!).\n• **Win:** **decreases RAM** needed for page tables dramatically (depends on RAM frames, not # of processes).\n• **Trade-offs:** **increases search time** (mitigated via hash table + TLB) and makes **shared memory harder** because each physical frame stores only one virtual mapping.',
            'عكس الجدول العادي تمامًا: بدل جدول لكل process، بنعمل **جدول واحد للنظام كله** فيه **صف واحد `<pid, p>` لكل Physical Frame** في الـ RAM!\n• **الميزة:** **يقلّل الـ RAM** المطلوبة للجداول جدًا (حجمه ثابت على قد الـ frames).\n• **العيوب:** **بيزوّد وقت البحث** (بنخففه بـ hash + TLB)، و**الـ sharing أصعب** لأن كل frame متسجل فيه عنوان virtual واحد بس.',
          ),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'page-table-architect',
      title: t('Interactive explorer: Hierarchical, Hashed & Inverted page tables', 'شوف التلات أشكال بالرسم (Hierarchical و Hashed و Inverted)'),
    },

    part(
      t('2 · Master Comparison: Contiguous vs. Pure Segmentation vs. Pure Paging', '2 · المقارنة النهائية الشاملة: Contiguous مقابل Segmentation مقابل Paging'),
      t(
        'You don’t need to memorize this table blindly — derive every row from **block shape**: variable sizes leave gaps *outside* (external frag); equal fixed sizes leave waste *inside* the last piece (internal frag).',
        'تقدر تستنتج الجدول ده كله بالفهم من **شكل الحتت**: الأحجام المختلفة (`Contiguous / Segmentation`) بتسيب فراغات **بره** (`External`)، والأحجام المتساوية (`Paging`) بتسيب فراغ **جوه** آخر حتة بس (`Internal`).',
      ),
    ),
    {
      kind: 'table',
      headers: [
        t('Criterion', 'المقارنة'),
        t('Contiguous Allocation', 'Contiguous'),
        t('Pure Segmentation', 'Segmentation'),
        t('Pure Paging', 'Paging'),
      ],
      rows: [
        [
          t('**How RAM is split**', '**تقسيم الذاكرة**'),
          t('1 unbroken block per process', 'Block واحدة متصلة'),
          t('Variable-sized logical segments', 'Segments بأحجام مختلفة'),
          t('Equal fixed-sized pages & frames', 'Pages و Frames متساوية'),
        ],
        [
          t('**External fragmentation**', '**External Fragmentation**'),
          t('**Yes** (scattered holes)', '**أيوه** (holes متفرقة)'),
          t('**Yes** (variable segment lengths)', '**أيوه** (أطوال مختلفة)'),
          t('**No** (all frames equal)', '**لأ** (الـ frames متساوية)'),
        ],
        [
          t('**Internal fragmentation**', '**Internal Fragmentation**'),
          t('**No** (variable-partition)', '**لأ** (مع التقسيم المتغير)'),
          t('**No** (exact segment size)', '**لأ** (بحجم المقطع بالظبط)'),
          t('**Yes** (last frame, avg `½` frame)', '**أيوه** (آخر frame، المتوسط `½`)'),
        ],
        [
          t('**Sharing reentrant code**', '**مشاركة الكود (`reentrant`)**'),
          t('**Very difficult**', '**صعبة جدًا**'),
          t('**Easy** (1 segment entry)', '**الأسهل** (صف واحد في الجدول)'),
          t('**Moderate / Supported** (multiple page entries)', '**ممكنة / متوسطة** (عدة صفحات)'),
        ],
        [
          t('**Virtual memory readiness**', '**سهولة الـ Virtual Memory**'),
          t('Hardest (whole-process swap)', 'الأصعب (swap للعملية كلها)'),
          t('**Harder** (variable sizes fragment RAM & disk)', '**أصعب** (أحجام متغيرة تعمل fragmentation)'),
          t('**Easiest** (any page fits any free frame)', '**الأسهل** (أي page تدخل أي frame فاضي)'),
        ],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Two Classic "Why?" Comparisons in 2 Lines', 'إجابة أشهر سؤالين "ليه؟" في سطرين بالظبط'),
      body: t(
        '• **Why is sharing a reentrant module easier in Segmentation than Paging?** Because the whole module is **one logical segment** shared via **one segment-table entry** (in paging, it spans multiple pages and can mix with private data on boundary pages).\n• **Why is Virtual Memory easier in Paging than Segmentation?** Because all pages and frames have the **exact same fixed size**, so any incoming page fits into any free frame with **zero external fragmentation** (whereas variable-sized segments fragment both RAM and backing store).',
        '• **ليه مشاركة الـ Reentrant Code أسهل في Segmentation عن Paging؟** لأن الـ module كله بيبقى **Segment واحد مستقل** ← كل process تشاور عليه بـ **صف واحد** في الجدول (عكس الـ Paging اللي بيقسّمه على كذا page ممكن تختلط بـ private data).\n• **وليه الـ Virtual Memory أسهل في Paging عن Segmentation؟** لأن كل الـ pages والـ frames **بنفس الحجم بالظبط** ← أي page تيجي من الـ disk تدخل أي frame فاضي فورًا من غير **External Fragmentation**.',
      ),
    },
    {
      kind: 'visual',
      id: 'translation-compare-studio',
      title: t('Side-by-side hardware address-translation studio (Contiguous, Paging, Segmentation)', 'قارن دوائر الترجمة التلاتة جنب بعض (Contiguous و Paging و Segmentation)'),
    },
    {
      kind: 'recap',
      items: [
        t('**3 compact page tables:** **Hierarchical** (outer/inner, skips unused regions), **Hashed** (`>32-bit` chains), **Inverted** (1 `<pid, p>` row per physical frame → **less RAM, slower search**, harder sharing).', '**3 بدائل للـ Page Table:** **Hierarchical** (خارجي وداخلي)، **Hashed** (`>32-bit`)، و **Inverted** (صف لكل frame ← **RAM أقل وبحث أبطأ** و sharing أصعب).'),
        t('**Pure Paging:** NO external frag, HAS internal frag, **easiest for virtual memory**.', '**Pure Paging:** مفيش external، فيه internal، و**الأسهل للـ virtual memory**.'),
        t('**Pure Segmentation:** NO internal frag, HAS external frag, **easiest for sharing reentrant modules**.', '**Pure Segmentation:** مفيش internal، فيه external، و**الأسهل لمشاركة الـ reentrant code**.'),
        t('**3 quick conversion examples:** Contiguous `14000 + 346 = 14346` · Paging (`4 B` pages, `f=6`, `5 → 6×4+1 = 25`) · Segmentation (`<2, 53> → 4300 + 53 = 4353`).', '**3 أمثلة تحويل سريعة:** Contiguous (`14000 + 346 = 14346`) · Paging (`6 × 4 + 1 = 25`) · Segmentation (`4300 + 53 = 4353`).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Hierarchical paging', definition: t('Multilevel page table ("paging the page table") splitting logical page number into outer and inner indices so unused regions need no inner tables.', 'تقسيم الـ Page Table لمستويات (خارجي وداخلي) عشان المناطق غير المستخدمة متاخدش memory.') },
    { term: 'Hashed page table', definition: t('Page-table structure for >32-bit address spaces hashing virtual page numbers into linked chains of (p, frame, next).', 'بنية للعناوين الأكبر من 32-bit بتحوّل رقم الـ page بدالة hash لـ linked chain من (page, frame, next).') },
    { term: 'Inverted page table', definition: t('Single global table with one <pid, p> entry per physical frame; saves memory but increases search time and complicates sharing.', 'جدول واحد للنظام كله فيه صف <pid, p> لكل physical frame؛ يوفّر RAM بس يزوّد وقت البحث ويصعّب الـ sharing.') },
  ],
}
