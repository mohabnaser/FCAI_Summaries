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
    'Flat single-level page tables grow into megabytes on 32-bit systems and terabytes on 64-bit systems. Learn the three compact alternatives — Hierarchical, Hashed, and Inverted — and master comparing Contiguous, Segmentation, and Paging side by side.',
    'جداول الصفحات المسطحة تتضخم لميجابايتات على أنظمة 32-bit وتيرابايتات على 64-bit. هنا نتقن البدائل الثلاثة (الهرمي، بالـ Hash، والمعكوس) ونقارن بين التخصيص المتصل والـ Segmentation والـ Paging جنبًا إلى جنب.',
  ),
  tldr: t(
    'Shrink huge flat page tables (`4 MB` on 32-bit) using **Hierarchical** (`p1|p2|d`), **Hashed** (`>32-bit` chains), or **Inverted** (one `<pid, p>` per physical frame → **less RAM, slower search**, harder sharing). Sharing **reentrant** modules is easiest in **segmentation**; **virtual memory** is easiest in **paging**.',
    'لتقليص جداول الصفحات الضخمة (`4 MB` في `32-bit`) نستخدم **Hierarchical** أو **Hashed** أو **Inverted** (مدخل لكل إطار ← **ذاكرة أقل وبحث أبطأ** ومشاركة أصعب). مشاركة الـ **reentrant** أسهل في **الـ segmentation**، بينما **الذاكرة الافتراضية** أسهل في **الـ paging**.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'On a `32-bit` CPU with `4 KB` (`2^12`) pages, a single flat page table contains `2^20` (`≈ 1 million`) entries. At `4 bytes` per entry, **every single process** would require **`4 MB`** of contiguous RAM just for its page table! Three architectures solve this scaling problem.',
        'على معالج `32-bit` بصفحة `4 KB` (`2^12`)، يحتوي جدول الصفحات المسطح على `2^20` (مليون) مدخل × `4 B` = **`4 MB` لكل عملية**! لذلك ابتُكرت ثلاث هياكل بديلة.',
      ),
    },

    part(
      t('Three alternative page-table structures', 'ثلاث هياكل بديلة لجدول الصفحات'),
      t(
        'Understand how each structure trades memory footprint against lookup speed and address-space width.',
        'افهم كيف توازن كل بنية بين استهلاك الذاكرة وسرعة البحث وحجم فضاء العناوين.',
      ),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'layers',
          tone: 'cyan',
          title: '1. Hierarchical (Multilevel) Paging',
          body: t(
            'Break the logical address space into multiple page tables ("page the page table"). On `32-bit` with `1 KB` pages: **`[p1: 12 | p2: 10 | d: 10]`** — `p1` indexes the outer table, `p2` indexes the inner page. On `64-bit` (`4 KB` pages), 3 levels `[32 | 10 | 10 | 12]` still leave a huge outer table and need **4 memory accesses**.',
            'يقسّم جدول الصفحات نفسه لمستويات (جدول خارجي يشير لجداول داخلية). في `32-bit` مع صفحة `1 KB` يكون التقسيم **`[p1: 12 | p2: 10 | d: 10]`**. أما في `64-bit` فحتى 3 مستويات تظل ضخمة وتحتاج **4 وصولات للذاكرة**.',
          ),
          chips: ['2-level (32-bit)', 'p1 | p2 | d', 'Too deep for 64-bit'],
        },
        {
          icon: 'database',
          tone: 'violet',
          title: '2. Hashed Page Tables',
          body: t(
            'Common for address spaces **`> 32 bits`**. The virtual page number `p` is hashed into a hash table whose buckets hold linked chains. Each node contains 3 fields: **(1) virtual page #**, **(2) mapped frame #**, **(3) pointer to next node**. Walk the chain until `p` matches to get frame `r`.',
            'شائعة لأنظمة **`> 32-bit`**. يُحوَّل رقم الصفحة `p` بدالة `hash` لقائمة مترابطة تحتوي كل عقدة فيها على: **(1) رقم الصفحة الافتراضية**، **(2) رقم الإطار**، **(3) مؤشر للعقدة التالية**، ونبحث في السلسلة حتى نطابق `p`.',
          ),
          chips: ['> 32-bit spaces', 'Hash(p) + chain', '3-field node'],
        },
        {
          icon: 'search',
          tone: 'amber',
          title: '3. Inverted Page Table',
          body: t(
            'Instead of one page table per process, keep **one global entry per physical frame** storing **`<pid, p>`**. **Decreases memory** needed for page tables, **but increases search time** on a reference (mitigated via a hash table + TLB). Makes **shared memory hard** because each physical frame maps to only one virtual address.',
            'بدل جدول لكل عملية، نحتفظ بـ **مدخل واحد فقط لكل إطار فيزيائي** يحمل **`<pid, p>`**. **يقلّل الذاكرة** المطلوبة للجداول لكنه **يزيد زمن البحث** (يُخفَّف بالـ hash والـ TLB) ويُصعّب **مشاركة الذاكرة**.',
          ),
          chips: ['1 entry / physical frame', 'Less RAM · Slower search', 'Hard sharing'],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'page-table-architect',
      title: t('Interactive explorer: Hierarchical, Hashed & Inverted page tables', 'مستكشف تفاعلي لهياكل جدول الصفحات الثلاثة'),
    },

    part(
      t('Master comparison: Contiguous vs. Pure Segmentation vs. Pure Paging', 'المقارنة الشاملة: المتصل مقابل الـ Segmentation مقابل الـ Paging'),
      t(
        'Every memory-management scheme makes a clear engineering trade-off across fragmentation, code sharing, and virtual memory.',
        'كل أسلوب لإدارة الذاكرة يحمل مقايضة هندسية واضحة بين التجزئة ومشاركة الكود والذاكرة الافتراضية.',
      ),
    ),
    {
      kind: 'table',
      headers: [
        t('Criterion', 'معيار المقارنة'),
        t('Contiguous Allocation', 'التخصيص المتصل'),
        t('Pure Segmentation', 'Segmentation صافي'),
        t('Pure Paging', 'Paging صافي'),
      ],
      rows: [
        [
          t('**External fragmentation**', '**التجزئة الخارجية**'),
          t('**Yes** (severe variable holes)', '**نعم** (فجوات متفرقة)'),
          t('**Yes** (variable segment lengths)', '**نعم** (أطوال مقاطع متغيرة)'),
          t('**No** (fixed-size frames)', '**لا** (إطارات ثابتة الحجم)'),
        ],
        [
          t('**Internal fragmentation**', '**التجزئة الداخلية**'),
          t('**No** (variable-partition)', '**لا** (في التقسيم المتغير)'),
          t('**No** (exact logical segment size)', '**لا** (المقطع بالحجم الدقيق)'),
          t('**Yes** (last frame, avg `½` frame)', '**نعم** (الإطار الأخير، متوسط نصف إطار)'),
        ],
        [
          t('**Sharing code (reentrant)**', '**مشاركة الكود (`reentrant`)**'),
          t('**Very difficult** (single unbroken block)', '**صعبة جدًا** (كتلة متصلة واحدة)'),
          t('**Easy** (1 segment entry + protection bits)', '**سهلة جدًا** (مدخل مقطع واحد + حماية)'),
          t('**Supported / Moderate** (multiple page entries, page-boundary alignment)', '**ممكنة / متوسطة** (عدة مداخل + محاذاة حدود الصفحات)'),
        ],
        [
          t('**Virtual memory readiness**', '**سهولة الذاكرة الافتراضية**'),
          t('Whole-process swapping only', 'تبديل العملية كاملة فقط'),
          t('**Harder** (variable segments cause RAM & disk fragmentation)', '**أصعب** (مقاطع متغيرة تسبّب تجزئة في الذاكرة والقرص)'),
          t('**Easiest** (uniform fixed pages swap cleanly into any free frame)', '**الأسهل** (صفحات موحّدة تُنقل لأي إطار فارغ بلا تجزئة)'),
        ],
      ],
      caption: t(
        'Notice why segmentation wins at **sharing a reentrant module** (one logical segment = one table entry), while paging wins at **virtual memory** (fixed-size pages fit any free frame with zero external fragmentation).',
        'لاحظ لماذا يتفوّق الـ segmentation في **مشاركة وحدة reentrant** (مدخل جدول واحد للمقطع كله)، بينما يتفوّق الـ paging في **تطبيق الذاكرة الافتراضية** (صفحات ثابتة تدخل أي إطار فارغ بلا تجزئة خارجية).',
      ),
    },
    {
      kind: 'visual',
      id: 'translation-compare-studio',
      title: t('Side-by-side hardware address-translation studio (Contiguous, Paging, Segmentation)', 'استوديو مقارنة دوائر ترجمة العناوين الثلاث (المتصل، التصفّح، التقطيع)'),
    },
    {
      kind: 'recap',
      items: [
        t('Three compact page-table structures: **Hierarchical** (multilevel `p1|p2|d`), **Hashed** (`>32-bit` linked chains), and **Inverted** (one `<pid, p>` entry per physical frame).', 'الهياكل الثلاثة البديلة: **الهرمي (`Hierarchical`)**، **المبني على التجزئة (`Hashed`)**، و**المعكوس (`Inverted`)**.'),
        t('**Inverted page tables** reduce page-table RAM usage but increase lookup time and complicate sharing.', 'يقلّل **الجدول المعكوس** استهلاك الذاكرة لكنه يزيد زمن البحث ويُصعّب مشاركة الذاكرة.'),
        t('**Pure Paging**: no external frag, has internal frag, easiest for virtual memory. **Pure Segmentation**: no internal frag, has external frag, easiest for sharing reentrant modules.', '**Paging**: بلا تجزئة خارجية، لديه داخلية، الأسهل للذاكرة الافتراضية. **Segmentation**: بلا داخلية، لديه خارجية، الأسهل لمشاركة الكود.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Hierarchical paging', definition: t('Multilevel page table ("paging the page table") splitting logical page number into outer and inner indices.', 'جدول صفحات متعدد المستويات يقسّم رقم الصفحة إلى فهرس خارجي وداخلي.') },
    { term: 'Hashed page table', definition: t('Page-table structure for >32-bit address spaces hashing virtual page numbers into linked chains of (p, frame, next).', 'بنية لجدول الصفحات لأنظمة >32-bit تحوّل رقم الصفحة بدالة hash إلى قائمة مترابطة.') },
    { term: 'Inverted page table', definition: t('Single global table with one <pid, p> entry per physical frame; saves memory but increases search time and complicates sharing.', 'جدول عالمي واحد بمدخل <pid, p> لكل إطار فيزيائي؛ يوفّر الذاكرة لكنه يزيد زمن البحث.') },
  ],
}
