import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })

export const chapter8CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c8-cs-binding-mmu',
    title: 'Address Binding, MMU & Dynamic Loading / Linking',
    titleAr: 'ربط العناوين، وحدة الـ MMU، والتحميل والربط الديناميكي',
    subtitle: 'Base/limit protection · logical vs. physical · compile/load/execution binding · swapping',
    subtitleAr: 'حماية Base/Limit · المنطقي مقابل الفيزيائي · مراحل الربط الثلاث · الـ Swapping',
    span: 'full',
    tone: 'cyan',
    formulas: [
      {
        expr: 'base ≤ addr < base + limit   |   logical < limit ⇒ relocation + logical',
        label: t('**Hardware Protection & MMU Relocation**', '**حماية العتاد وترجمة الـ MMU**'),
        note: t('Fail addr ≥ base → immediate trap (never checks limit!)', 'فشل addr ≥ base ← trap فوري دون فحص الـ limit!'),
      },
      {
        expr: 'Logical (CPU) == Physical (RAM)  [Compile / Load]   vs   Logical ≠ Physical  [Execution]',
        label: t('**Logical vs. Physical Address Space**', '**الفضاء المنطقي مقابل الفيزيائي**'),
        note: t('User programs see ONLY logical addresses; MMU maps logical → physical at runtime.', 'برنامج المستخدم يرى المنطقي فقط؛ وتترجم الـ `MMU` من منطقي إلى فيزيائي.'),
      },
    ],
    points: [
      t(
        '**3 Binding Times:** Compile time (`absolute code`), Load time (`relocatable code`), Execution time (`MMU hardware` — required for compaction and swapping to a new address).',
        '**مراحل الربط الثلاث:** وقت الترجمة (`absolute code`)، وقت التحميل (`relocatable code`)، ووقت التنفيذ (`MMU` — شرط للـ compaction والـ swapping لموقع جديد).',
      ),
      t(
        '**Dynamic loading:** loads routines only when called (`unused routine is never loaded`; no special OS support). **Dynamic linking:** defers library linking to **execution time** via a **stub** (`shared libraries`).',
        '**Dynamic loading:** لا يحمّل الدوال غير المستخدمة (دون دعم خاص من النظام). **Dynamic linking:** يؤجّل ربط المكتبات لوقت **التنفيذ** عبر **stub** (`shared libraries`).',
      ),
      t(
        '**Swapping:** moves process temporarily to **backing store**; **major cost = transfer time** (`100 MB` out+in @ `50 MB/s` = `4000 ms`). Never swap with pending I/O without kernel **double buffering**. Mobile: **Android** terminates apps; **iOS** asks apps to release memory.',
        '**Swapping:** ينقل العملية مؤقتًا للـ **backing store** وأكبر تكلفته هي **زمن النقل (`transfer time`)**. لا تبدّل مع I/O معلق دون **double buffering**. والهواتف: **Android** يُنهي التطبيقات، و **iOS** يطلب التحرير.',
      ),
    ],
  },
  {
    id: 'c8-cs-contiguous-frag',
    title: 'Contiguous Allocation, Fit Strategies & Fragmentation',
    titleAr: 'التخصيص المتصل، استراتيجيات التسكين، والتجزئة',
    subtitle: 'First-fit · Best-fit · Worst-fit · 50-percent rule · compaction',
    subtitleAr: 'مقارنة First-fit و Best-fit و Worst-fit · قاعدة 50% · الـ Compaction',
    tone: 'amber',
    formulas: [
      {
        expr: 'First-fit: 1st hole ≥ n  |  Best-fit: smallest hole ≥ n  |  Worst-fit: largest hole',
        label: t('**Dynamic Storage Allocation**', '**تخصيص الفجوات الديناميكي**'),
        note: t('Best-fit yields smallest leftover hole; First-fit & Best-fit beat Worst-fit; ALL 3 suffer external fragmentation.', 'Best-fit يعطي أصغر فجوة متبقية؛ والجميع يعاني من التجزئة الخارجية.'),
      },
      {
        expr: '50-Percent Rule: N allocated → 0.5N lost ⇒ 1/3 of RAM unusable',
        label: t('**External Fragmentation Loss (First-fit)**', '**قاعدة الـ 50% (التجزئة الخارجية)**'),
        note: t('1/3 of total memory is unusable — NOT 50% of memory!', 'ثلث الذاكرة (1/3) غير مستغل — وليس 50% من الذاكرة!'),
      },
    ],
    points: [
      t(
        '**External fragmentation:** enough total free memory exists, but it is **not contiguous** (many small holes) → reduced by **compaction** (execution-time binding only) or **paging**.',
        '**التجزئة الخارجية:** المساحة الحرة الإجمالية كافية لكنها **غير متصلة** ← تُقلَّل بالـ **compaction** (مع ربط وقت التنفيذ فقط) أو بالـ **paging**.',
      ),
      t(
        '**Internal fragmentation:** allocated partition/frame is **larger than requested**; unused space inside is wasted (compaction NEVER fixes internal fragmentation).',
        '**التجزئة الداخلية:** المساحة المخصصة **أكبر من المطلوب** والباقي بالداخل مهدر (الـ compaction لا يعالج الداخلية أبدًا).',
      ),
    ],
  },
  {
    id: 'c8-cs-paging-seg',
    title: 'Paging, TLB, Segmentation & Page-Table Structures',
    titleAr: 'الـ Paging والـ TLB والـ Segmentation وهياكل جدول الصفحات',
    subtitle: 'Power-of-2 bit math · EAT with TLB · STBR vs. STLR · 3-way comparison · compact page tables',
    subtitleAr: 'حساب البتّات · زمن الوصول الفعلي EAT · الفرق بين STBR و STLR · المقارنة الثلاثية · الهياكل البديلة',
    span: 'full',
    tone: 'teal',
    formulas: [
      {
        expr: 'Page = 2^d  ⇒  Logical = log2(pages) + d  |  Physical = log2(frames) + d',
        label: t('**Paging Bit-Splitting**', '**تقسيم بتّات الـ Paging**'),
        note: t('Max user pages = Total frames − ⌈Kernel / Page size⌉. Avg internal frag = ½ frame.', 'أقصى صفحات للمستخدم = الإطارات − إطارات النواة. متوسط التجزئة الداخلية = نصف إطار.'),
      },
      {
        expr: 'EAT = (m + ε)α + (2m + ε)(1 − α) = 2m + ε − mα',
        label: t('**TLB Effective Access Time (EAT)**', '**زمن الوصول الفعلي مع الـ TLB**'),
        note: t('Solves paging’s 2-memory-access problem. At m = 100 ns, ε = 20 ns: α = 80% → 140 ns; α = 99% → 121 ns.', 'يحل مشكلة الوصول المزدوج. عند m=100ns و ε=20ns: 80% ← 140ns و 99% ← 121ns.'),
      },
      {
        expr: 's < STLR  &  d < limit  ⇒  physical = base + d',
        label: t('**Segmentation Hardware Check**', '**فحص عتاد الـ Segmentation**'),
        note: t('STBR = segment table location in RAM; STLR = number of segments; limit = segment length.', 'STBR = موقع جدول المقاطع؛ STLR = عدد المقاطع؛ limit = طول المقطع.'),
      },
    ],
    table: {
      headers: [
        t('Scheme', 'الأسلوب'),
        t('Ext. Frag', 'تجزئة خارجية'),
        t('Int. Frag', 'تجزئة داخلية'),
        t('Code Sharing', 'مشاركة الكود'),
        t('Translation Circuit', 'دائرة الترجمة'),
      ],
      rows: [
        [
          t('**Contiguous**', '**المتصل**'),
          t('Yes', 'نعم'),
          t('No (var)', 'لا (متغير)'),
          t('Very difficult', 'صعبة جدًا'),
          t('`L < limit` → `reloc + L`', '`L < limit` ثم `reloc + L`'),
        ],
        [
          t('**Segmentation**', '**التقطيع**'),
          t('Yes', 'نعم'),
          t('No', 'لا'),
          t('**Easy** (1 segment entry)', '**سهلة** (مدخل مقطع واحد)'),
          t('`SegTable[s]`, `d < L` → `base + d`', 'جدول المقاطع ← `base + d`'),
        ],
        [
          t('**Paging**', '**التصفّح**'),
          t('**No**', '**لا**'),
          t('Yes (last frame)', 'نعم (آخر إطار)'),
          t('Supported (reentrant)', 'ممكنة (`reentrant`)'),
          t('`PT[p] → f` ⇒ `(f, d)`', '`PT[p] → f` ← `(f, d)`'),
        ],
      ],
    },
    points: [
      t(
        '**3 Compact Page-Table Structures:** **Hierarchical** (2-level `12|10|10` for 32-bit; 64-bit 3-level needs 4 accesses), **Hashed** (`>32-bit` linked collision chains `(p, r, next)`), **Inverted** (one `<pid, p>` entry per physical frame → **decreases RAM, increases search time**, harder sharing).',
        '**الهياكل الثلاثة لجدول الصفحات:** **Hierarchical** (متعدد المستويات)، **Hashed** (لأكثر من `32-bit`)، و **Inverted** (مدخل لكل إطار فيزيائي ← **يقلّل الذاكرة ويزيد زمن البحث** ويُصعّب المشاركة).',
      ),
    ],
  },
]

export const chapter8HighYieldTraps: LText[] = [
  t(
    '**`address < base` traps immediately:** Hardware does NOT proceed to check the limit register when the lower-bound check fails.',
    '**فشل `address < base` يطلق `trap` فورًا:** ولا ينتقل العتاد أبدًا لفحص الـ `limit register`.',
  ),
  t(
    '**MMU direction:** Maps **logical → physical** (never physical → logical), and user programs deal **only** with logical addresses.',
    '**اتجاه الـ MMU:** تترجم من **منطقي إلى فيزيائي** (وليس العكس)، وبرنامج المستخدم يرى المنطقي فقط.',
  ),
  t(
    '**Compaction fixes EXTERNAL fragmentation only** (never internal!) and works **only** with execution-time relocation.',
    '**الـ Compaction يعالج التجزئة الخارجية فقط** (لا الداخلية أبدًا) ويتطلب ربط **وقت التنفيذ**.',
  ),
  t(
    '**STBR vs. STLR:** `STBR` points to the segment table’s **location** in memory; `STLR` stores the **number of segments** (`s < STLR`).',
    '**STBR مقابل STLR:** الأول لموقع الجدول في الذاكرة، والثاني لعدد المقاطع (`s < STLR`).',
  ),
  t(
    '**Paging vs. Segmentation:** Paging eliminates **external** fragmentation (keeps internal); pure segmentation eliminates **internal** fragmentation (keeps external).',
    '**الـ Paging مقابل الـ Segmentation:** الأول يلغي الخارجية ويُبقي الداخلية، والثاني يلغي الداخلية ويُبقي الخارجية.',
  ),
  t(
    '**Inverted page table trade-off:** **Decreases** memory needed for page tables, **increases** search time (mitigated by hash table + TLB).',
    '**مقايضة الجدول المعكوس (`Inverted`):** **يقلّل** الذاكرة المطلوبة لجداول الصفحات لكنه **يزيد** زمن البحث.',
  ),
]
