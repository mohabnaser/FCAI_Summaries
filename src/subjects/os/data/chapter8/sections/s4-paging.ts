import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section4Paging: Section = {
  id: 'c8-paging',
  chapterId: 'chapter-8',
  order: 4,
  kicker: 'Lesson 04',
  title: 'Paging, Bit-Splitting, TLB & Protection',
  shortTitle: 'Paging & TLB',
  estimatedMinutes: 20,
  quizId: 'quiz-c8-paging',
  crossRefQuestionIds: ['c3-context-switch-tlb'],
  summary: t(
    'Paging eliminates external fragmentation completely by slicing RAM and processes into equal-sized frames and pages — turning address translation into instant bit splitting, speeding up double memory accesses with a TLB, and isolating processes cleanly.',
    'الـ Paging بيقضي على الـ External Fragmentation نهائيًا بتقطيع الـ RAM والبرنامج لقطع متساوية (Frames و Pages) — فحساب العناوين يبقى فصل bits سريع، والـ TLB يحل مشكلة الوصول للـ RAM مرتين، وكل process تبقى معزولة تمامًا.',
  ),
  tldr: t(
    '**Paging** uses equal `2^n` **pages & frames**: **eliminates external fragmentation**, keeps **internal fragmentation** only in the last frame (`avg ½ frame`). Logical bits = **`p + d`**, Physical bits = **`f + d`** (`d` never changes!). **TLB** solves paging’s **2-RAM-access** problem (`Hit = 1 access`, `Miss = 2 accesses`, `EAT = (m+ε)α + (2m+ε)(1−α)`). Per-process page tables guarantee strict isolation.',
    'الـ **Paging** بيستخدم **pages و frames** متساوية (`2^n`): **يلغي الـ external fragmentation** ويسيب **internal** في آخر frame بس (المتوسط `½` frame). بتّات الـ Logical = **`p + d`** والـ Physical = **`f + d`** (والـ `d` مبيتغيرش!). الـ **TLB** يحل مشكلة الوصول للـ RAM مرتين (`Hit = 1`، `Miss = 2`، `EAT = (m+ε)α + (2m+ε)(1−α)`). وكل process ليها page table يعزلها تمامًا.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Contiguous allocation and segmentation both suffered **external fragmentation** because blocks had **different sizes**. **Paging** (the **system view** of memory) kills that problem in one move: slice both logical memory (**pages**) and physical RAM (**frames**) into **exact equal-sized chunks**.',
        'الـ Contiguous والـ Segmentation الاتنين وقعوا في **External Fragmentation** بسبب اختلاف الأحجام. الـ **Paging** (اللي بيمثّل الـ **system view**) بيحلها بضربة واحدة: قطّع البرنامج لـ **Pages** والـ RAM لـ **Frames** **كلهم نفس الحجم بالظبط**.',
      ),
    },

    part(
      t('1 · Pages, Frames & Internal Fragmentation', '1 · الـ Pages والـ Frames والـ Internal Fragmentation'),
      t(
        'Every **page** fits into any free **frame** (frames do NOT need to be contiguous!), and the **Page Table** records which frame holds each page. Look at the simple trade-off:',
        'كل **Page** بتتحط في أي **Frame** فاضي (ومش لازم الـ frames تكون جنب بعضها!)، والـ **Page Table** بيسجّل كل page قاعدة في أنهي frame. النتيجة واضحة جدًا:',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'check',
          tone: 'teal',
          title: 'Zero External Fragmentation',
          body: t(
            'Because every frame is the **exact same size** as a page, any free frame can hold any incoming page — scattered holes never strand memory.',
            'لأن كل الـ frames قد بعض بالظبط، أي frame فاضي يكفي أي page — فمفيش **External Fragmentation** نهائيًا.',
          ),
          chips: ['Page size == Frame size', 'No external frag'],
        },
        {
          icon: 'package',
          tone: 'amber',
          title: 'Internal Fragmentation (Last Frame Only)',
          body: t(
            'Unused space **within allocated frames** occurs in the last frame only. Example: a `10 KB` process on `4 KB` pages needs `3` pages (`12 KB`) → **`2 KB` wasted**! Average internal fragmentation = **`½` frame** (book case: `72,766 B / 2,048 B = 36` frames → `962 B` wasted).',
            'مساحة ضايعة **جوه آخر frame مخصّص** بس. مثال بسيط: process محتاجة `10 KB` وحجم الـ page `4 KB` ← هتاخد `3` pages (`12 KB`) ← يضيع **`2 KB`** في آخر frame! والمتوسط **`½` frame** (ومثال الكتاب: `72,766 B` على `2,048 B` = `36` frame ← يضيع `962 B`).',
          ),
          chips: ['Last frame waste', 'Avg = ½ frame'],
        },
      ],
    },

    part(
      t('2 · Address Translation & Bit Calculations (Step by Step)', '2 · ترجمة العنوان ومسائل حساب الـ Bits خطوة بخطوة'),
      t(
        'Every logical address splits into two parts — **page number (`p`)** and **page offset (`d`)**: `p` translates via the Page Table into frame number **`f`**, while **`d` never changes** → **`(f, d)`**. Because page size is always a **power of 2 (`2^n`)**, the low `n` bits are **`d`** and the high bits are **`p`** — instant bit slicing with **zero division or modulo hardware**!',
        'العنوان المنطقي بيتقسم لجزئين: **رقم الصفحة (`p`)** و**الإزاحة (`page offset d`)** — الـ `p` بيتحوّل عبر الـ Page Table لرقم الـ frame (**`f`**)، لكن الـ **`d` مبيتغيرش** ← **`(f, d)`**. ولأن حجم الصفحة قوة للعدد 2 (`2^n`)، آخر `n` bits هما `d` والباقي `p` — فصل فوري **من غير أي دايرة قسمة أو باقي قسمة**!',
      ),
    ),
    {
      kind: 'trace',
      title: t('Worked Bit Problems: (A) 8 pages × 2 KB, 64 frames  |  (B) 64 KB RAM / 16 frames, 12 KB kernel', 'مسألتين محلولتين خطوة بخطوة: (أ) 8 pages × 2 KB و 64 frames  |  (ب) RAM 64 KB على 16 frame و kernel 12 KB'),
      headers: [
        t('Step', 'الخطوة'),
        t('Case A: 8 pages × 2 KB, 64 frames', 'مثال أ: 8 pages × 2 KB و 64 frames'),
        t('Case B: 64 KB / 16 frames, 12 KB kernel', 'مثال ب: 64 KB على 16 frame و 12 KB kernel'),
      ],
      rows: [
        {
          cells: [
            t('**1. Offset `d`** (`log2(page size)`)', '**1. الإزاحة `d`** (`log2` لحجم الصفحة)'),
            t('`2 KB = 2048 = 2^11` ⇒ **`d = 11 bits`**', '`2 KB = 2048 = 2^11` ← **`d = 11 bits`**'),
            t('`Page = 64 KB ÷ 16 = 4 KB = 2^12` ⇒ **`d = 12 bits`**', '`Page = 64 KB ÷ 16 = 4 KB = 2^12` ← **`d = 12 bits`**'),
          ],
        },
        {
          cells: [
            t('**2. Logical bits / Kernel frames**', '**2. المنطقي / إطارات الـ Kernel**'),
            t('`8 pages = 2^3` ⇒ `p = 3` ⇒ **`3 + 11 = 14 bits`** *(ignore `64` frames!)*', '`8 = 2^3` صفحات ← `p = 3` ← **`3 + 11 = 14 bits`** *(سيب الـ `64` frames هنا!)*'),
            t('Kernel needs `12 KB ÷ 4 KB = 3` frames', 'الـ kernel ياخد `12 KB ÷ 4 KB = 3` frames'),
          ],
          highlight: true,
        },
        {
          cells: [
            t('**3. Physical bits / Max user pages**', '**3. الفيزيائي / أقصى صفحات للمستخدم**'),
            t('`64 frames = 2^6` ⇒ `f = 6` ⇒ **`6 + 11 = 17 bits`**', '`64 = 2^6` إطار ← `f = 6` ← **`6 + 11 = 17 bits`**'),
            t('Remaining: `16 − 3` ⇒ **`13 pages`** max (and `16` physical bits)', 'المتبقي: `16 − 3` ← **`13 pages`** بالكتير (والفيزيائي `16 bits`)'),
          ],
          highlight: true,
        },
      ],
    },
    {
      kind: 'formula',
      title: t('Paging Translation & Bit-Width Formulas', 'ملخص معادلات الترجمة والـ Bits في الـ Paging'),
      formulas: [
        {
          expr: 'p = addr ÷ page_size ,  d = addr mod page_size   →   physical = f × page_size + d',
          label: t('Worked numeric conversion (`4`-byte pages, logical = `5`, `PageTable[1] = 6`):', 'مثال تحويل رقمي (حجم الصفحة `4 B`، المنطقي `5`، `PageTable[1] = 6`):'),
          note: t(
            '`p = 5 ÷ 4 = 1`, `d = 5 mod 4 = 1`, `f = 6` → **`physical = 6 × 4 + 1 = 25`** (same as `[f | d]`).',
            '`p = 5 ÷ 4 = 1` و `d = 5 mod 4 = 1` و `f = 6` ← **`6 × 4 + 1 = 25`** (نفس دمج `[f | d]`).',
          ),
        },
        {
          expr: 'Logical bits = log2(pages) + d   |   Physical bits = log2(frames) + d',
          label: t('Where `page size = 2^d` (bytes OR words: `1024 words = 2^10` ⇒ `d = 10`!)', 'حيث `page size = 2^d` (للـ bytes أو الـ words: `1024 words = 2^10` ← `d = 10`!)'),
          note: t(
            'Max user pages in RAM = `Total frames` − `⌈Kernel / Page⌉`.',
            'أقصى صفحات للمستخدم في الـ RAM = `Total frames` − `⌈Kernel / Page⌉`.',
          ),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'paging-bit-lab',
      title: t('Interactive paging bit-splitter & 32-byte hardware translator', 'جرّب حاسبة الـ Bits وترجمة العناوين بنفسك'),
    },

    part(
      t('3 · Double Memory Access & the TLB', '3 · مشكلة الوصول للـ RAM مرتين وحلّها بالـ TLB'),
      t(
        'Modern page tables are large and must sit in **main memory** (pointed to by **PTBR**, length in **PTLR**). That creates a big slowdown: reading 1 byte now takes **2 RAM accesses** (1 for the Page Table + 1 for the data). The cure is the **TLB** — a tiny, super-fast associative cache that **caches logical-to-physical (`page → frame`) translations** searched in parallel.',
        'الـ Page Table كبير فبيقعد في الـ **RAM** (يشاور عليه **PTBR** وطوله في **PTLR**). المشكلة؟ عشان تقرا byte واحدة، لازم تروح الـ RAM **مرتين** (مرة تجيب الـ frame من الـ Page Table، ومرة تجيب الـ data!). الحل هو **TLB**: cache صغيرة وسريعة جدًا **بتخزّن ترجمات الـ logical إلى physical (`page → frame`)** وتدوّر فيهم كلهم في نفس اللحظة.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'TLB Hit', icon: 'zap', tone: 'teal', tagline: t('Translation found in TLB', 'الترجمة موجودة في الـ TLB') },
      right: { title: 'TLB Miss', icon: 'memory', tone: 'amber', tagline: t('Page # not in TLB', 'رقم الـ page مش موجود في الـ TLB') },
      rows: [
        {
          aspect: t('Path', 'المسار'),
          left: t('`TLB → Frame f immediately → RAM Data`', '`TLB` ← `Frame f` فورًا ← قراءة الـ Data من RAM'),
          right: t('`TLB → Page Table in RAM → RAM Data` (then cache entry in TLB)', '`TLB` ← `Page Table` في RAM ← قراءة الـ Data (وتتخزّن في الـ TLB)'),
        },
        {
          aspect: t('RAM Accesses & Cost', 'عدد مرات الـ RAM والتكلفة'),
          left: t('**1 RAM access** → time = `m + ε`', '**مرة واحدة RAM** ← الوقت = `m + ε`'),
          right: t('**2 RAM accesses** → time = `2m + ε`', '**مرتين RAM** ← الوقت = `2m + ε`'),
        },
      ],
      trap: t(
        'On a context switch between processes, the **TLB does NOT need to be saved** (it is simply flushed/reloaded as needed).',
        'عند الـ context switch بين عمليتين، **مش لازم نحفظ محتوى الـ TLB** (بيتعمله flush ويتملّى تاني حسب الحاجة).',
      ),
    },
    {
      kind: 'formula',
      title: t('TLB Effective Access Time (EAT)', 'معادلة متوسط وقت الوصول (EAT) مع الـ TLB'),
      formulas: [
        {
          expr: 'EAT = (m + ε)α + (2m + ε)(1 − α)',
          label: t('`m` = RAM access time · `ε` = TLB lookup time · `α` = TLB hit ratio', '`m` = وقت الـ RAM · `ε` = وقت الـ TLB · `α` = نسبة النجاح (Hit Ratio)'),
          note: t(
            'Example (`m = 100 ns, ε = 20 ns, α = 80% = 0.8`): `EAT = (120)(0.8) + (220)(0.2) = 96 + 44 = 140 ns` (`α = 99% → 121 ns`, vs `200 ns` without TLB!).',
            'مثال (`m = 100 ns, ε = 20 ns, α = 80%`): `EAT = 120(0.8) + 220(0.2) = 96 + 44 = 140 ns` (ومع `99%` ينزل لـ `121 ns` بدل `200 ns` بدون TLB).',
          ),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'tlb-eat-lab',
      title: t('Interactive TLB hit/miss hardware flow & EAT calculator', 'اتفرج على الـ TLB Hit/Miss واحسب الـ EAT بنفسك'),
    },

    part(
      t('4 · Memory Protection & Shared Pages', '4 · الحماية (Protection) والصفحات المشتركة (Shared Pages)'),
      t(
        'Each process has its **own** Page Table maintained exclusively by the OS — that single design gives both **strict isolation** and **safe code sharing**.',
        'كل process ليها **Page Table خاص بيها** مفيش غير الـ OS يكتب فيه — والفكرة البسيطة دي بتدينا الحماية والمشاركة معًا:',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'lock',
          tone: 'teal',
          title: 'Why a Process Cannot Access Unowned RAM',
          body: t(
            'Every logical address must go through the **process’s own page table**, which lists **only frames owned by that process**. Each row carries `R/W` bits and a **valid–invalid bit** (`v` = legal, `i` = illegal → trap), backed by `PTLR`.',
            'كل عنوان لازم يعدّي على **الـ Page Table بتاع الـ process نفسها**، واللي مفيهوش غير الـ frames بتاعتها بس! وكل صف فيه بت **`valid–invalid`** (`v` قانوني، `i` ← trap) ومعاهم `PTLR`.',
          ),
          chips: ['Own page table', 'valid (v) / invalid (i)', 'R/W bits'],
        },
        {
          icon: 'users',
          tone: 'violet',
          title: 'Shared Pages (Reentrant Code)',
          body: t(
            'If 3 processes run the same read-only **reentrant** editor (`ed1, ed2, ed3`), their page tables point to the **same physical frames** (`3, 4, 6`) for code, while each keeps its own **private data** frames → **`6` frames instead of `12`**!',
            'لو 3 processes مشغّلين نفس الـ text editor (**reentrant code** مبيغيّرش نفسه)، جداولهم بتشاور على **نفس الـ frames** للكود، وكل process تفضل ليها الـ **private data** بتاعتها ← **`6` frames بدل `12`**!',
          ),
          chips: ['Reentrant code only', 'Private data stays separate'],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Paging** slices RAM into equal **frames** and processes into equal **pages** (`2^n`) → **zero external fragmentation**, **internal fragmentation** in last frame (`avg ½ frame`).', '**Paging** = frames و pages متساوية (`2^n`) ← **مفيش external**، فيه **internal** في آخر frame بس.'),
        t('Bit widths: `d = log2(page size)` stays unchanged; **Logical = `p + d`**; **Physical = `f + d`**.', 'حساب الـ bits: الـ `d` ثابت في الاتنين؛ **Logical = `p + d`** و **Physical = `f + d`**.'),
        t('**TLB** solves the 2-RAM-access penalty: **Hit = 1 access**, **Miss = 2 accesses**, `EAT = (m+ε)α + (2m+ε)(1−α)`.', 'الـ **TLB** بيحل الوصول للـ RAM مرتين: **Hit = 1** و **Miss = 2**، ومعادلته `EAT = (m+ε)α + (2m+ε)(1−α)`.'),
        t('Per-process Page Tables + `valid/invalid` bits isolate memory; **reentrant code** can share frames safely.', 'الـ Page Table الخاص بكل process يعزلها تمامًا، والـ **reentrant code** ينفع يتشارك بأمان.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Paging', definition: t('Noncontiguous memory-management scheme dividing physical memory into fixed-sized frames and logical memory into equal-sized pages.', 'طريقة مش متصلة بتقسّم الـ RAM لـ frames ثابتة والـ logical memory لـ pages بنفس الحجم.') },
    { term: 'Page table', definition: t('Per-process table translating logical page numbers p into physical frame numbers f.', 'جدول لكل process بيحوّل رقم الـ page (p) لرقم الـ frame (f).') },
    { term: 'TLB', definition: t('Translation Look-Aside Buffer: fast associative cache of recent page-to-frame translations solving the double memory-access problem.', 'cache صغيرة وسريعة جدًا فيها آخر ترجمات من page لـ frame لحل مشكلة الوصول للـ RAM مرتين.') },
    { term: 'TLB miss', definition: t('Condition when a page number is not found in the TLB, requiring a lookup in the main-memory page table.', 'رقم الـ page مش موجود في الـ TLB فنضطر نقرا الـ Page Table من الـ RAM.') },
    { term: 'Valid-invalid bit', definition: t('Bit on each page-table entry indicating whether the page belongs to the process’s legal logical address space.', 'بت في كل صف بجدول الصفحات بتحدد هل الـ page قانونية ضمن مساحة الـ process ولا لأ.') },
    { term: 'Reentrant code', definition: t('Read-only, non-self-modifying code that can be safely shared across multiple processes.', 'كود للقراءة فقط مبيغيّرش نفسه وقت التشغيل، فينفع كذا process يشاركوه بأمان.') },
  ],
}
