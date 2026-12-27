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
  summary: t('A flat page table takes 4 MB on a 32-bit system and about 16 PB on a 64-bit one (4 KB pages, 4-byte entries). Learn the three compact alternatives — Hierarchical, Hashed, and Inverted — and master comparing Contiguous, Segmentation, and Paging side by side.', 'الـ page table العادي بياخد 4 MB على 32-bit، وحوالي 16 PB على 64-bit (مع pages حجمها 4 KB و entries حجمها 4 bytes). هنا البدائل التلاتة: Hierarchical و Hashed و Inverted، وبعدين مقارنة الـ contiguous والـ segmentation والـ paging جنب بعض.'),
  tldr: t('Shrink huge flat page tables (`4 MB` on 32-bit) using **Hierarchical** (`p1|p2|d`), **Hashed** (`>32-bit` chains), or **Inverted** (one `<pid, p>` per physical frame → **less RAM, slower search**, harder sharing). Sharing **reentrant** modules is easiest in **segmentation**; **virtual memory** is easiest in **paging**.', 'بنصغّر الـ page tables الضخمة (`4 MB` على 32-bit) بـ **Hierarchical** (`p1|p2|d`)، أو **Hashed** (chains لأكتر من `32-bit`)، أو **Inverted** (صف `<pid, p>` لكل frame ← **RAM أقل وتدوير أبطأ** و sharing أصعب). مشاركة الـ **reentrant** modules أسهل مع الـ **segmentation**، والـ **virtual memory** أسهل مع الـ **paging**.'),
  blocks: [
    {
      kind: 'lead',
      text: t('On a `32-bit` CPU with `4 KB` (`2^12`) pages, a single flat page table contains `2^20` (`≈ 1 million`) entries. At `4 bytes` per entry, **every single process** would require **`4 MB`** of contiguous RAM just for its page table! Three architectures solve this scaling problem.', 'على CPU نوعه `32-bit` مع pages حجمها `4 KB` (`2^12`)، الـ page table فيه `2^20` entry (حوالي مليون). لو الـ entry فيها `4 bytes`، يبقى **كل process** محتاجة **`4 MB`** متصلين في الـ RAM للـ page table بس! وفيه 3 طرق بتحل المشكلة دي.'),
    },

    part(
      t('Three alternative page-table structures', '3 أشكال بديلة للـ page table'),
      t('The normal page table has a row for **every possible page**, even pages the process never uses. That is why it is huge. Each structure below avoids this differently: divide the table and keep only the used parts, use a **hash table** (a function turns the page number into a position to search), or keep one row per **frame** instead of per page.', 'الـ page table العادي فيه صف **لكل page ممكنة**، حتى اللي الـ process عمرها ما هتستخدمها، وعشان كده حجمه ضخم. كل structure من اللي جايين بيحل ده بطريقة: نقسّم الجدول ونخلّي المستخدم منه بس، أو نستخدم **hash table** (function بتحوّل رقم الـ page لمكان ندوّر فيه)، أو نعمل صف لكل **frame** بدل كل page.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'layers',
          tone: 'cyan',
          title: '1. Hierarchical (Multilevel) Paging',
          body: t('Break the logical address space into multiple page tables ("page the page table"). On `32-bit` with `1 KB` pages: **`[p1: 12 | p2: 10 | d: 10]`** — `p1` indexes the outer table, `p2` indexes the inner page. On `64-bit` (`4 KB` pages), 3 levels `[32 | 10 | 10 | 12]` still leave a huge outer table and need **4 memory accesses**.', 'بنقسّم الـ page table نفسه لكذا جدول ("page the page table"). في الـ `32-bit` مع pages حجمها `1 KB`: **`[p1: 12 | p2: 10 | d: 10]`**، الـ `p1` للـ outer table والـ `p2` للـ inner. في الـ `64-bit` (مع pages حجمها `4 KB`)، حتى 3 levels `[32 | 10 | 10 | 12]` بيسيبوا outer table ضخم ومحتاجين **4 memory accesses**.'),
          chips: ['2-level (32-bit)', 'p1 | p2 | d', 'Too deep for 64-bit'],
        },
        {
          icon: 'database',
          tone: 'violet',
          title: '2. Hashed Page Tables',
          body: t('Common for address spaces **`> 32 bits`**. The virtual page number `p` is hashed into a hash table whose buckets hold linked chains. Each node contains 3 fields: **(1) virtual page #**, **(2) mapped frame #**, **(3) pointer to next node**. Walk the chain until `p` matches to get frame `r`.', 'منتشرة لما العناوين **أكبر من `32 bits`**. رقم الـ page `p` بيتعمله hash ويوصّلنا لـ chain. كل node فيها 3 حاجات: **(1) virtual page #** و **(2) frame #** و **(3) pointer للـ node اللي بعدها**. بنمشي في الـ chain لحد ما نلاقي `p` وناخد الـ frame `r`.'),
          chips: ['> 32-bit spaces', 'Hash(p) + chain', '3-field node'],
        },
        {
          icon: 'search',
          tone: 'amber',
          title: '3. Inverted Page Table',
          body: t('Instead of one page table per process, keep **one global entry per physical frame** storing **`<pid, p>`**. **Decreases memory** needed for page tables, **but increases search time** on a reference (mitigated via a hash table + TLB). Makes **shared memory hard** because each physical frame maps to only one virtual address.', 'بدل page table لكل process، بنعمل **صف واحد لكل physical frame** في النظام كله، جواه **`<pid, p>`**. **بيقلل الـ memory** بتاعة الجداول **بس بيزوّد وقت التدوير** (والـ hash table والـ TLB بيخففوه). و**مشاركة الـ memory صعبة** لأن كل frame ليه virtual address واحد بس.'),
          chips: ['1 entry / physical frame', 'Less RAM · Slower search', 'Hard sharing'],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'page-table-architect',
      title: t('Interactive explorer: Hierarchical, Hashed & Inverted page tables', 'اتفرج على Hierarchical و Hashed و Inverted'),
    },

    part(
      t('Master comparison: Contiguous vs. Pure Segmentation vs. Pure Paging', 'مقارنة: Contiguous و Pure Segmentation و Pure Paging'),
      t('You can work out this whole table from the shape of the pieces. Contiguous: **one block** per process. Segmentation: pieces of **different lengths**, each a complete unit. Paging: **equal** pieces. Different sizes leave gaps outside; equal sizes leave space unused inside the last piece. **Virtual memory** (next chapter) means running a process while only part of it is in RAM.', 'تقدر تستنتج الجدول ده كله من شكل الحتت. الـ contiguous: **حتة واحدة** لكل process. الـ segmentation: حتت **أطوالها مختلفة** وكل واحدة وحدة كاملة. الـ paging: حتت **متساوية**. الأحجام المختلفة بتسيب فراغات بره، والمتساوية بتسيب فراغ جوه آخر حتة. والـ **virtual memory** (الـ chapter الجاي) معناها إن الـ process تشتغل وجزء منها بس في الـ RAM.'),
    ),
    {
      kind: 'table',
      headers: [
        t('Criterion', 'المقارنة'),
        t('Contiguous Allocation', 'Contiguous'),
        t('Pure Segmentation', 'Segmentation لوحده'),
        t('Pure Paging', 'Paging لوحده'),
      ],
      rows: [
        [
          t('**External fragmentation**', '**External fragmentation**'),
          t('**Yes** (severe variable holes)', '**أيوه** (holes بأحجام مختلفة)'),
          t('**Yes** (variable segment lengths)', '**أيوه** (segments بأطوال مختلفة)'),
          t('**No** (fixed-size frames)', '**لأ** (frames حجمها ثابت)'),
        ],
        [
          t('**Internal fragmentation**', '**Internal fragmentation**'),
          t('**No** (variable-partition)', '**لأ** (مع الـ variable partitions)'),
          t('**No** (exact logical segment size)', '**لأ** (الـ segment بحجمه بالظبط)'),
          t('**Yes** (last frame, avg `½` frame)', '**أيوه** (آخر frame، في المتوسط `½` frame)'),
        ],
        [
          t('**Sharing code (reentrant)**', '**مشاركة الـ code (reentrant)**'),
          t('**Very difficult** (single unbroken block)', '**صعبة جدًا** (حتة واحدة متصلة)'),
          t('**Easy** (1 segment entry + protection bits)', '**سهلة** (صف واحد + protection bits)'),
          t('**Supported / Moderate** (multiple page entries, page-boundary alignment)', '**ممكنة / متوسطة** (كذا صف، ولازم الـ code يمشي مع حدود الـ pages)'),
        ],
        [
          t('**Virtual memory readiness**', '**الـ virtual memory**'),
          t('Whole-process swapping only', 'swapping للـ process كلها بس'),
          t('**Harder** (variable segments cause RAM & disk fragmentation)', '**أصعب** (الأطوال المختلفة بتعمل fragmentation في الـ RAM والـ disk)'),
          t('**Easiest** (uniform fixed pages swap cleanly into any free frame)', '**الأسهل** (أي page تدخل أي frame فاضي)'),
        ],
      ],
      caption: t('Notice why segmentation wins at **sharing a reentrant module** (one logical segment = one table entry), while paging wins at **virtual memory** (fixed-size pages fit any free frame with zero external fragmentation).', 'لاحظ إن الـ segmentation بيكسب في **مشاركة reentrant module** (segment واحد = صف واحد)، والـ paging بيكسب في الـ **virtual memory** (الـ pages المتساوية بتدخل أي frame فاضي من غير external fragmentation).'),
    },
    {
      kind: 'visual',
      id: 'translation-compare-studio',
      title: t('Side-by-side hardware address-translation studio (Contiguous, Paging, Segmentation)', 'التلات دواير جنب بعض (Contiguous و Paging و Segmentation)'),
    },
    {
      kind: 'recap',
      items: [
        t('Three compact page-table structures: **Hierarchical** (multilevel `p1|p2|d`), **Hashed** (`>32-bit` linked chains), and **Inverted** (one `<pid, p>` entry per physical frame).', '3 أشكال للـ page table: **Hierarchical** (كذا level، `p1|p2|d`)، و **Hashed** (chains لأكتر من `32-bit`)، و **Inverted** (صف `<pid, p>` لكل frame).'),
        t('**Inverted page tables** reduce page-table RAM usage but increase lookup time and complicate sharing.', 'الـ **inverted page table** بيوفّر RAM بس بيزوّد وقت التدوير وبيصعّب الـ sharing.'),
        t('**Pure Paging**: no external frag, has internal frag, easiest for virtual memory. **Pure Segmentation**: no internal frag, has external frag, easiest for sharing reentrant modules.', 'الـ **paging**: مفيش external، فيه internal، والأسهل للـ virtual memory. الـ **segmentation**: مفيش internal، فيه external، والأسهل لمشاركة الـ reentrant modules.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Hierarchical paging', definition: t('Multilevel page table ("paging the page table") splitting logical page number into outer and inner indices.', 'page table على كذا level، بيقسم رقم الـ page لـ index خارجي و index داخلي.') },
    { term: 'Hashed page table', definition: t('Page-table structure for >32-bit address spaces hashing virtual page numbers into linked chains of (p, frame, next).', 'structure للعناوين الأكبر من 32-bit: رقم الـ page بيتعمله hash ويوصّلك لـ chain من nodes فيها (page, frame, next).') },
    { term: 'Inverted page table', definition: t('Single global table with one <pid, p> entry per physical frame; saves memory but increases search time and complicates sharing.', 'جدول واحد للنظام كله فيه entry <pid, p> لكل frame. بيوفّر memory بس بيزوّد وقت التدوير ويصعّب الـ sharing.') },
  ],
}
