import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })

export const chapter8CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c8-cs-binding-mmu',
    title: 'Address Binding, MMU & Dynamic Loading / Linking',
    titleAr: 'الـ address binding والـ MMU والـ dynamic loading / linking',
    subtitle: 'Base/limit protection · logical vs. physical · compile/load/execution binding · swapping',
    subtitleAr: 'حماية base/limit · logical و physical · الـ 3 binding times · swapping',
    span: 'full',
    tone: 'cyan',
    formulas: [
      {
        expr: 'base ≤ addr < base + limit',
        label: t('**Model A: protection only**', '**Model A: حماية بس**'),
        note: t('The address is already physical and is not changed. If `addr < base`, trap at once without checking the limit.', 'العنوان physical أصلًا ومبيتغيرش. لو `addr < base` يبقى trap على طول من غير ما نبص على الـ limit.'),
      },
      {
        expr: 'logical < limit  ⇒  physical = relocation + logical',
        label: t('**Model B: MMU relocation + limit**', '**Model B: الـ MMU بالـ relocation والـ limit**'),
        note: t('Check first, then add. One check is enough because a logical address starts at 0.', 'قارن الأول وبعدين اجمع. مقارنة واحدة كفاية لأن الـ logical بيبدأ من 0.'),
      },
      {
        expr: 'Logical (CPU) == Physical (RAM)  [Compile / Load]   vs   Logical ≠ Physical  [Execution]',
        label: t('**Logical vs. Physical Address Space**', '**الـ logical والـ physical address space**'),
        note: t('User programs see ONLY logical addresses; MMU maps logical → physical at runtime.', 'البرنامج بيشوف الـ logical بس، والـ `MMU` بتحوّل من logical لـ physical وقت التشغيل.'),
      },
    ],
    points: [
      t(
        '**3 Binding Times:** Compile time (`absolute code`), Load time (`relocatable code`), Execution time (`MMU hardware` — required for compaction and swapping to a new address).',
        '**الـ 3 binding times:** الـ compile time (`absolute code`)، والـ load time (`relocatable code`)، والـ execution time (`MMU`، ولازم للـ compaction وللـ swapping في مكان جديد).',
      ),
      t(
        '**Dynamic loading:** loads routines only when called (`unused routine is never loaded`; no special OS support). **Dynamic linking:** defers library linking to **execution time** via a **stub** (`shared libraries`).',
        '**Dynamic loading:** الـ routine اللي محدش ناداها مبتتحملش (ومش محتاج دعم خاص من الـ OS). **Dynamic linking:** بيأجّل الـ linking بتاع الـ libraries لوقت الـ **execution** عن طريق **stub** (`shared libraries`)، ومحتاج الـ OS.',
      ),
      t(
        '**Swapping:** moves process temporarily to **backing store**; **major cost = transfer time** (`100 MB` out+in @ `50 MB/s` = `4000 ms`). Never swap with pending I/O without kernel **double buffering**. Mobile: **Android** terminates apps; **iOS** asks apps to release memory.',
        '**Swapping:** بينقل الـ process شوية للـ **backing store**، وأكبر تكلفته الـ **transfer time** (`100 MB` رايح جاي على `50 MB/s` = `4000 ms`). متعملش swap لـ process عندها pending I/O من غير **double buffering**. في الموبايل: **Android** بيقفل الـ apps، و**iOS** بيطلب منها تسيب memory.',
      ),
    ],
  },
  {
    id: 'c8-cs-contiguous-frag',
    title: 'Contiguous Allocation, Fit Strategies & Fragmentation',
    titleAr: 'الـ contiguous allocation والـ fit strategies والـ fragmentation',
    subtitle: 'First-fit · Best-fit · Worst-fit · 50-percent rule · compaction',
    subtitleAr: 'First-fit و Best-fit و Worst-fit · الـ 50-percent rule · compaction',
    tone: 'amber',
    formulas: [
      {
        expr: 'First-fit: 1st hole ≥ n  |  Best-fit: smallest hole ≥ n  |  Worst-fit: largest hole',
        label: t('**Dynamic Storage Allocation**', '**نختار أنهي hole**'),
        note: t('Best-fit yields smallest leftover hole; First-fit & Best-fit beat Worst-fit; ALL 3 suffer external fragmentation.', 'الـ Best-fit بيسيب أصغر باقي، والـ First-fit والـ Best-fit أحسن من الـ Worst-fit، والتلاتة عندهم external fragmentation.'),
      },
      {
        expr: '50-Percent Rule: N allocated → 0.5N lost ⇒ 1/3 of RAM unusable',
        label: t('**External Fragmentation Loss (First-fit)**', '**الـ 50-percent rule**'),
        note: t('1/3 of total memory is unusable — NOT 50% of memory!', 'تلت الـ memory هو اللي بيضيع، مش نصها.'),
      },
    ],
    points: [
      t(
        '**External fragmentation:** enough total free memory exists, but it is **not contiguous** (many small holes) → reduced by **compaction** (execution-time binding only) or **paging**.',
        '**External fragmentation:** مجموع المساحة الفاضية يكفي بس **مش متصلة** ← بنحلها بالـ **compaction** (مع execution-time binding بس) أو بالـ **paging**.',
      ),
      t(
        '**Internal fragmentation:** allocated partition/frame is **larger than requested**; unused space inside is wasted (compaction NEVER fixes internal fragmentation).',
        '**Internal fragmentation:** المساحة اللي اتاخدت **أكبر من المطلوب** والباقي جواها ضايع (الـ compaction مبيحلهاش).',
      ),
    ],
  },
  {
    id: 'c8-cs-paging-seg',
    title: 'Paging, TLB, Segmentation & Page-Table Structures',
    titleAr: 'الـ paging والـ TLB والـ segmentation وأنواع الـ page tables',
    subtitle: 'Power-of-2 bit math · EAT with TLB · STBR vs. STLR · 3-way comparison · compact page tables',
    subtitleAr: 'حساب الـ bits · الـ EAT · الفرق بين STBR و STLR · مقارنة التلات طرق · أنواع الـ page tables',
    span: 'full',
    tone: 'teal',
    formulas: [
      {
        expr: 'Page = 2^d  ⇒  Logical = log2(pages) + d  |  Physical = log2(frames) + d',
        label: t('**Paging Bit-Splitting**', '**تقسيم الـ bits في الـ paging**'),
        note: t('Max user pages = Total frames − ⌈Kernel / Page size⌉. Avg internal frag = ½ frame.', 'أقصى عدد user pages = كل الـ frames − frames الـ kernel (بالتقريب لفوق). ومتوسط الـ internal fragmentation نص frame.'),
      },
      {
        expr: 'EAT = (m + ε)α + (2m + ε)(1 − α) = 2m + ε − mα',
        label: t('**TLB Effective Access Time (EAT)**', '**الـ EAT مع الـ TLB**'),
        note: t('Solves paging’s 2-memory-access problem. At m = 100 ns, ε = 20 ns: α = 80% → 140 ns; α = 99% → 121 ns.', 'بيحل مشكلة الـ 2 memory accesses. لو m = 100 ns و ε = 20 ns: الـ 80% ← 140 ns، والـ 99% ← 121 ns.'),
      },
      {
        expr: 's < STLR  &  d < limit  ⇒  physical = base + d',
        label: t('**Segmentation Hardware Check**', '**مقارنات الـ segmentation**'),
        note: t('STBR = segment table location in RAM; STLR = number of segments; limit = segment length.', 'الـ STBR = مكان الـ segment table، والـ STLR = عدد الـ segments، والـ limit = طول الـ segment.'),
      },
    ],
    table: {
      headers: [
        t('Scheme', 'الطريقة'),
        t('Ext. Frag', 'External'),
        t('Int. Frag', 'Internal'),
        t('Code Sharing', 'مشاركة الـ code'),
        t('Translation Circuit', 'دايرة الترجمة'),
      ],
      rows: [
        [
          t('**Contiguous**', '**Contiguous**'),
          t('Yes', 'أيوه'),
          t('No (var)', 'لأ (variable)'),
          t('Very difficult', 'صعبة جدًا'),
          t('`L < limit` → `reloc + L`', '`L < limit` ثم `reloc + L`'),
        ],
        [
          t('**Segmentation**', '**Segmentation**'),
          t('Yes', 'أيوه'),
          t('No', 'لأ'),
          t('**Easy** (1 segment entry)', '**سهلة** (صف واحد)'),
          t('`SegTable[s]`, `d < limit` → `base + d`', '`SegTable[s]` و `d < limit` ← `base + d`'),
        ],
        [
          t('**Paging**', '**Paging**'),
          t('**No**', '**لأ**'),
          t('Yes (last frame)', 'أيوه (آخر frame)'),
          t('Supported (reentrant)', 'ممكنة (`reentrant`)'),
          t('`PT[p] → f` ⇒ `(f, d)`', '`PT[p] → f` ← `(f, d)`'),
        ],
      ],
    },
    points: [
      t(
        '**3 Compact Page-Table Structures:** **Hierarchical** (2-level `12|10|10` for 32-bit; 64-bit 3-level needs 4 accesses), **Hashed** (`>32-bit` linked collision chains `(p, r, next)`), **Inverted** (one `<pid, p>` entry per physical frame → **decreases RAM, increases search time**, harder sharing).',
        '**3 أنواع page tables:** الـ **Hierarchical** (كذا level: `12|10|10` للـ 32-bit، والـ 3 levels في الـ 64-bit محتاجة 4 accesses)، والـ **Hashed** (فوق `32-bit`، و chains فيها `(p, r, next)`)، والـ **Inverted** (entry واحدة `<pid, p>` لكل frame ← **memory أقل وتدوير أبطأ** و sharing أصعب).',
      ),
    ],
  },
]

export const chapter8HighYieldTraps: LText[] = [
  t(
    '**`address < base` traps immediately:** Hardware does NOT proceed to check the limit register when the lower-bound check fails.',
    '**لو `address < base` يبقى trap على طول:** الـ hardware مبيكملش للـ `limit register`.',
  ),
  t(
    '**MMU direction:** Maps **logical → physical** (never physical → logical), and user programs deal **only** with logical addresses.',
    '**اتجاه الـ MMU:** من **logical لـ physical** مش العكس، والبرنامج بيشوف الـ logical بس.',
  ),
  t(
    '**Compaction fixes EXTERNAL fragmentation only** (never internal!) and works **only** with execution-time relocation.',
    '**الـ compaction بيحل الـ EXTERNAL بس** (مش الـ internal)، ومحتاج **execution-time** relocation.',
  ),
  t(
    '**STBR vs. STLR:** `STBR` points to the segment table’s **location** in memory; `STLR` stores the **number of segments** (`s < STLR`).',
    '**STBR و STLR:** الأول **مكان** الـ segment table، والتاني **عدد** الـ segments (`s < STLR`).',
  ),
  t(
    '**Paging vs. Segmentation:** Paging eliminates **external** fragmentation (keeps internal); pure segmentation eliminates **internal** fragmentation (keeps external).',
    '**Paging و Segmentation:** الأول بيلغي الـ **external** ويسيب الـ internal، والتاني بيلغي الـ **internal** ويسيب الـ external.',
  ),
  t(
    '**Inverted page table trade-off:** **Decreases** memory needed for page tables, **increases** search time (mitigated by hash table + TLB).',
    '**الـ inverted page table:** **بيقلل** الـ memory بتاعة الجداول بس **بيزوّد** وقت التدوير (والـ hash table والـ TLB بيخففوا ده).',
  ),
]
