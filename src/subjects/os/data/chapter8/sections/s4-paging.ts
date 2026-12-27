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
  summary: t('Paging breaks physical RAM into equal-sized frames and logical memory into matching pages — completely eliminating external fragmentation, turning address translation into pure bit extraction, and accelerating lookups with an associative TLB.', 'الـ paging بيقسّم الـ RAM لـ frames متساوية والـ logical memory لـ pages بنفس الحجم. فالـ external fragmentation بتختفي، والترجمة بتبقى مجرد قص bits، والـ TLB بيسرّع الموضوع.'),
  tldr: t('**Paging** uses fixed `2^n` **pages & frames**: **eliminates external fragmentation**, keeps **internal fragmentation** in the last frame (`avg ½ frame`). Logical bits `= p + d`, Physical `= f + d`. The **TLB** solves paging’s **double-memory-access** problem (`EAT = (m+ε)α + (2m+ε)(1−α)`), and per-process page tables isolate memory strictly.', 'الـ **paging** بيستخدم **pages و frames** حجمها ثابت `2^n`: **بيلغي الـ external fragmentation** وبيسيب **internal** في آخر frame (في المتوسط `½` frame). الـ logical bits `= p + d` والـ physical `= f + d`. الـ **TLB** بيحل مشكلة الـ **double memory access** (`EAT = (m+ε)α + (2m+ε)(1−α)`)، وكل process ليها page table بيعزلها عن غيرها.'),
  blocks: [
    {
      kind: 'lead',
      text: t('Contiguous allocation and pure segmentation both stumble on the same flaw: **variable-sized blocks create external fragmentation**. **Paging** removes that flaw in one stroke by slicing both logical and physical memory into **fixed-size chunks**.', 'الـ contiguous allocation والـ pure segmentation عندهم نفس العيب: **الـ blocks المختلفة في الحجم بتعمل external fragmentation**. الـ **paging** بيحلها مرة واحدة: بيقسّم الـ logical والـ physical memory لـ **حتت حجمها ثابت**.'),
    },

    part(
      t('Pages, frames, power-of-2 math & internal fragmentation', 'الـ pages والـ frames وحساب الـ bits والـ internal fragmentation'),
      t('A **page** is a fixed-size piece of the process, and a **frame** is a place of the same size in RAM. The **page table** says which frame holds each page. So an address has two parts: the page number `p`, which is translated to a frame, and the offset `d` inside the page, which never changes. For bit problems you only need powers of 2: `log2(8) = 3`, because `2^3 = 8`.', 'الـ **page** حتة من الـ process حجمها ثابت، والـ **frame** مكان في الـ RAM بنفس الحجم. والـ **page table** بيقول كل page في أنهي frame. فالعنوان جزئين: رقم الـ page وهو `p`، وده بيتحوّل لـ frame، والـ offset وهو `d` جوه الـ page، وده مبيتغيرش. وفي مسائل الـ bits محتاج powers of 2 بس: `log2(8) = 3` لأن `2^3 = 8`.'),
    ),
    {
      kind: 'formula',
      title: t('Paging bit-width & fragmentation formulas', 'معادلات الـ bits والـ fragmentation'),
      formulas: [
        {
          expr: 'Page size = Frame size = 2^n bytes  ⇒  offset d = n bits',
          label: t('Why page sizes are always powers of 2', 'ليه حجم الـ page دايمًا power of 2'),
          note: t('Splitting into (p, d) is pure bit extraction — zero division or modulo hardware needed!', 'تقسيم العنوان لـ `(p, d)` مجرد قص bits، من غير أي hardware للقسمة.'),
        },
        {
          expr: 'Logical bits = log2(pages) + n  |  Physical bits = log2(frames) + n',
          label: t('Logical & physical address widths', 'عدد الـ bits في الـ logical والـ physical address'),
          note: t('Offset d is identical in both logical and physical addresses; only p translates to frame f.', 'الـ offset `d` واحد في الاتنين، والـ `p` بس هو اللي بيتحوّل لـ frame `f`.'),
        },
        {
          expr: 'Max user pages = Total frames − ⌈Kernel size / Page size⌉',
          label: t('Maximum pages available to a user process', 'أقصى عدد pages لـ user process'),
          note: t('Example: 64 KB RAM / 16 frames = 4 KB pages; 12 KB kernel uses 3 frames → 16 − 3 = 13 pages.', 'مثال: `64 KB` RAM على `16` frame = pages حجمها `4 KB`. الـ kernel حجمه `12 KB` بياخد `3` frames ← `16 − 3 = 13` page.'),
        },
        {
          expr: 'Internal frag = unused bytes inside allocated frames (avg = ½ frame)',
          label: t('Internal fragmentation in paging', 'الـ internal fragmentation في الـ paging'),
          note: t('72,766 B with 2,048 B pages = 35 full + 1,086 B (36 frames) → 2,048 − 1,086 = 962 B wasted.', '`72,766 B` مع pages حجمها `2,048 B` = `35` كاملين + `1,086 B` (يعني `36` frame) ← بيضيع `2,048 − 1,086 = 962 B`.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'paging-bit-lab',
      title: t('Interactive paging bit-splitter & 32-byte hardware translator', 'جرّب تقسيم الـ bits وترجمة العناوين'),
    },

    part(
      t('Page table in memory, the double-access problem & the TLB', 'الـ page table في الـ memory ومشكلة الـ double access والـ TLB'),
      t('Every address must be translated using the page table. A tiny table can fit in CPU registers (the DEC PDP-11 needed only 8 entries), but modern tables are large and must stay in **RAM**. So reading one byte means going to RAM twice: once for the table and once for the data. A **cache** is a small fast memory for recently used information, and the **TLB** is a cache for translations.', 'كل عنوان لازم يتترجم بالـ page table. الجدول الصغير جدًا ممكن يتحط في الـ CPU registers (الـ DEC PDP-11 كان محتاج 8 entries بس)، إنما الجداول دلوقتي كبيرة ولازم تقعد في الـ **RAM**. فعشان تقرا byte واحدة بتروح الـ RAM مرتين: مرة للجدول ومرة للـ data. الـ **cache** memory صغيرة وسريعة للحاجات اللي لسه مستخدمة قريب، والـ **TLB** هو cache للترجمات.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'memory',
          tone: 'amber',
          title: 'PTBR, PTLR & Double Memory Access',
          body: t('When the page table lives in main memory, **PTBR** (Page-Table Base Register) points to it and **PTLR** stores its length. Every instruction or data fetch now costs **two memory accesses**: one to read the page table, one to read the actual data.', 'لما الـ page table يبقى في الـ main memory، الـ **PTBR** (Page-Table Base Register) بيشاور عليه والـ **PTLR** فيه طوله. فكل access بقى محتاج **مرتين memory**: مرة تقرا الـ page table ومرة تقرا الـ data.'),
          chips: ['PTBR', 'PTLR', '2 RAM accesses'],
        },
        {
          icon: 'zap',
          tone: 'cyan',
          title: 'TLB (Translation Look-Aside Buffer)',
          body: t('A small, ultra-fast associative cache storing recently translated `(page # → frame #)` pairs searched in **parallel**. A **TLB hit** gets `f` immediately (`1` RAM access); a **TLB miss** reads the page table in RAM (`2` RAM accesses) and caches the entry. On a context switch, the TLB does not need to be saved (only flushed/reloaded as needed).', 'cache صغيرة وسريعة جدًا و associative، فيها آخر ترجمات `(page # → frame #)` وبتدوّر فيهم كلهم **في نفس اللحظة**. لو **TLB hit** بناخد `f` على طول (مرة RAM واحدة). لو **TLB miss** بنقرا الـ page table من الـ RAM (مرتين RAM) ونخزّن الترجمة. ومع الـ context switch مش لازم نحفظ الـ TLB (بيتعمله flush أو reload حسب الحاجة).'),
          chips: ['Associative parallel lookup', 'TLB hit / TLB miss'],
        },
      ],
    },
    {
      kind: 'formula',
      title: t('TLB Effective Access Time (EAT)', 'الـ Effective Access Time (EAT) مع الـ TLB'),
      formulas: [
        {
          expr: 'EAT = (m + ε)α + (2m + ε)(1 − α) = 2m + ε − mα',
          label: t('Hit ratio α, memory access time m, TLB lookup time ε', 'الـ `α` هي الـ hit ratio، والـ `m` وقت الـ memory access، والـ `ε` وقت الـ TLB lookup'),
          note: t('With m = 100 ns, ε = 20 ns: α = 80% → 140 ns; α = 99% → 121 ns (vs 200 ns without TLB).', 'لو `m = 100 ns` و `ε = 20 ns`: مع `α = 80%` يطلع `140 ns`، ومع `α = 99%` يطلع `121 ns` (بدل `200 ns` من غير TLB).'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'tlb-eat-lab',
      title: t('Interactive TLB hit/miss hardware flow & EAT calculator', 'اتفرج على الـ hit والـ miss واحسب الـ EAT'),
    },

    part(
      t('Memory protection, process isolation & shared pages', 'الـ protection وعزل الـ processes والـ shared pages'),
      t('Each process has its **own** page table, and only the OS can write in it. A process can reach only the frames listed there. That one fact gives protection, because another process’s frames are not listed, and sharing, because the OS can list the same frame in two tables. **Reentrant** code never changes itself, so it is safe to share.', 'كل process ليها page table **خاص بيها**، والـ OS بس هو اللي بيكتب فيه. والـ process متقدرش توصل غير للـ frames المكتوبة فيه. ومن هنا جت الـ protection، لأن frames الـ processes التانية مش مكتوبة عندها، والـ sharing، لأن الـ OS يقدر يكتب نفس الـ frame في جدولين. والـ **reentrant** code مبيغيّرش نفسه، فمشاركته آمنة.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'lock',
          tone: 'teal',
          title: 'Why a Process Cannot Access Unowned Memory',
          body: t('Every logical address passes exclusively through the **process’s own page table**, which maps **only frames owned by that process**. Each entry carries protection bits (`R/W`) and a **valid–invalid bit** (`v` = legal in address space, `i` = illegal → kernel trap), reinforced by `PTLR`. A process has no way to address another process’s frames.', 'كل logical address بيعدّي على **الـ page table بتاع الـ process نفسها**، وفيه **الـ frames بتاعتها هي بس**. وكل entry فيها protection bits (`R/W`) و **valid–invalid bit** (الـ `v` = جوه الـ address space بتاعها، والـ `i` = illegal ← trap)، ومعاهم الـ `PTLR`. فمفيش طريقة توصل بيها لـ frames بتاعة process تانية.'),
        },
        {
          icon: 'users',
          tone: 'violet',
          title: 'Shared Pages (Reentrant Code)',
          body: t('One copy of read-only **reentrant** code (e.g., text editor `ed1, ed2, ed3`) can be mapped into multiple processes’ page tables pointing to the **same physical frames** (`3, 4, 6`), while each process keeps its own **private data** (`data1, data2, data3`) in separate frames — cutting RAM usage in half (`6` frames instead of `12`).', 'نسخة واحدة من **reentrant** code (زي text editor فيه `ed1, ed2, ed3`) ممكن تظهر في page tables بتاعة كذا process وتشاور على **نفس الـ frames** (`3, 4, 6`)، وكل process ليها **private data** (`data1, data2, data3`) في frames لوحدها. فبنستخدم نص الـ RAM (`6` frames بدل `12`).'),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Paging** divides RAM into fixed **frames** and logical space into **pages** (`2^n` bytes) — **no external fragmentation**, but **internal fragmentation** inside the last frame.', 'الـ **paging** بيقسّم الـ RAM لـ **frames** والـ logical space لـ **pages** (`2^n` bytes): **مفيش external fragmentation**، بس فيه **internal** في آخر frame.'),
        t('Logical bits `= log2(pages) + log2(pageSize)`; Physical bits `= log2(frames) + log2(pageSize)`.', 'الـ logical bits `= log2(pages) + log2(pageSize)`، والـ physical bits `= log2(frames) + log2(pageSize)`.'),
        t('**TLB** solves paging’s **double memory access** problem; `EAT = (m + ε)α + (2m + ε)(1 − α)`.', 'الـ **TLB** بيحل مشكلة الـ **double memory access**: `EAT = (m + ε)α + (2m + ε)(1 − α)`.'),
        t('Page-table isolation + `valid/invalid` bits stop any process from touching memory it does not own.', 'الـ page table الخاص بكل process ومعاه الـ `valid/invalid` bits بيمنعوا أي process تلمس memory مش بتاعتها.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Paging', definition: t('Noncontiguous memory-management scheme dividing physical memory into fixed-sized frames and logical memory into equal-sized pages.', 'طريقة مش متصلة بتقسم الـ physical memory لـ frames ثابتة والـ logical memory لـ pages بنفس الحجم.') },
    { term: 'Page table', definition: t('Per-process table translating logical page numbers p into physical frame numbers f.', 'جدول لكل process بيحوّل رقم الـ page لرقم الـ frame.') },
    { term: 'TLB', definition: t('Translation Look-Aside Buffer: fast associative cache of recent page-to-frame translations solving the double memory-access problem.', 'Translation Look-Aside Buffer: cache صغيرة وسريعة و associative فيها آخر ترجمات من page لـ frame.') },
    { term: 'TLB miss', definition: t('Condition when a page number is not found in the TLB, requiring a lookup in the main-memory page table.', 'رقم الـ page مش موجود في الـ TLB، فلازم نقرا الـ page table من الـ memory.') },
    { term: 'Valid-invalid bit', definition: t('Bit on each page-table entry indicating whether the page belongs to the process’s legal logical address space.', 'bit في كل entry بتقول الـ page جوه الـ logical address space بتاع الـ process ولا لأ.') },
    { term: 'Reentrant code', definition: t('Read-only, non-self-modifying code that can be safely shared across multiple processes.', 'code read-only مبيغيّرش نفسه، فينفع كذا process تشترك فيه.') },
  ],
}
