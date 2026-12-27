import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section3Segmentation: Section = {
  id: 'c8-segmentation',
  chapterId: 'chapter-8',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Segmentation: The User View of Memory',
  shortTitle: 'Segmentation',
  estimatedMinutes: 12,
  quizId: 'quiz-c8-segmentation',
  summary: t('Segmentation abandons the single flat linear array in favor of how programmers actually think — a collection of named, variable-sized logical units (main program, functions, stack, symbol table, arrays) placed independently in physical RAM.', 'الـ segmentation بيسيب فكرة الـ array الواحدة الطويلة وبيمشي مع تفكير المبرمج: مجموعة وحدات منطقية ليها أسامي وأحجام مختلفة (main program و functions و stack و symbol table و arrays)، وكل واحدة بتتحط لوحدها في الـ RAM.'),
  tldr: t('**Segmentation** supports the **user view** of memory and maps 2D `<s, d>` → 1D `base + d` via a **segment table** (`limit` = segment length). **STBR** points to the table’s location; **STLR** stores the number of segments (`s < STLR`). Eliminates **internal** fragmentation & makes sharing **reentrant** modules easy, but keeps **external** fragmentation.', 'الـ **segmentation** بيدعم الـ **user view**، وبيحوّل `<s, d>` لـ `base + d` عن طريق **segment table** (الـ `limit` = طول الـ segment). الـ **STBR** بيشاور على مكان الجدول، والـ **STLR** فيه عدد الـ segments (`s < STLR`). بيلغي الـ **internal** fragmentation ومشاركة الـ **reentrant** modules سهلة، بس الـ **external** لسه موجودة.'),
  blocks: [
    {
      kind: 'lead',
      text: t('Programmers do not write programs as a raw byte stream `0..N` — they organize code into **main**, **subroutines**, a **stack**, a **symbol table**, and **arrays**. **Segmentation** makes each logical unit its own independently placed segment in physical memory.', 'المبرمج مبيكتبش البرنامج كـ bytes من `0` لـ `N`. هو شايفه **main** و **subroutines** و **stack** و **symbol table** و **arrays**. الـ **segmentation** بيخلّي كل وحدة segment بيتحط لوحده في الـ physical memory.'),
    },

    part(
      t('Segment table & hardware registers (STBR vs. STLR)', 'الـ segment table والـ registers بتوعه (STBR و STLR)'),
      t('Until now a process was one block with one base and one limit. In segmentation each part (code, stack, data) is placed separately, so each part needs its **own** base and limit. These pairs are kept in the **segment table**. The address also becomes two numbers `<s, d>`: `s` says which segment, and `d` (the **offset**) says how far inside it.', 'لحد دلوقتي الـ process كانت حتة واحدة وليها base و limit واحد. في الـ segmentation كل جزء (code و stack و data) بيتحط لوحده، فكل جزء محتاج base و limit **خاصين بيه**، ودول بيتحفظوا في الـ **segment table**. والعنوان نفسه بقى رقمين `<s, d>`: الـ `s` بيقول أنهي segment، والـ `d` (الـ **offset**) بيقول على بُعد قد إيه جواه.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'list',
          tone: 'cyan',
          title: 'Segment Table Entry: (base, limit)',
          body: t('Maps **2D logical `<s, d>` → 1D physical** address. **Base** holds the segment’s starting physical address; **limit** holds the **segment length** (NOT the end address!). Also carries a validation bit (`0 ⇒ illegal`) and `R/W/X` protection bits.', 'بيحوّل الـ logical **`<s, d>`** لـ **physical address** واحد. الـ **base** فيه بداية الـ segment في الـ RAM، والـ **limit** فيه **طول الـ segment** (مش عنوان النهاية!). ومعاهم validation bit (الـ `0` يعني illegal) و protection bits `R/W/X`.'),
          chips: ['base = start addr', 'limit = length', 'd < limit'],
        },
        {
          icon: 'cpu',
          tone: 'violet',
          title: 'STBR vs. STLR',
          body: t('**STBR (Segment-Table Base Register)** points to the **segment table’s location in memory**. **STLR (Segment-Table Length Register)** indicates the **number of segments** used by a process — segment number `s` is legal iff **`s < STLR`**.', 'الـ **STBR (Segment-Table Base Register)** بيشاور على **مكان الـ segment table في الـ memory**. الـ **STLR (Segment-Table Length Register)** فيه **عدد الـ segments** بتاعة الـ process، والـ `s` يبقى legal لو **`s < STLR`** بس.'),
          chips: ['STBR → location', 'STLR → # of segments', 's < STLR'],
        },
      ],
      trap: t('Do not swap **STBR** and **STLR**: **B**ase = memory **location** of the table; **L**ength = **number** of segments used by the process.', 'متلخبطش بين **STBR** و **STLR**: الـ **B** يعني base = **مكان** الجدول، والـ **L** يعني length = **عدد** الـ segments.'),
    },
    {
      kind: 'visual',
      id: 'segmentation-translator',
      title: t('Interactive segmentation hardware & 5-segment translator', 'جرّب ترجمة العناوين على 5 segments'),
    },

    part(
      t('Strengths & trade-offs of pure segmentation', 'مميزات وعيوب الـ pure segmentation'),
      t('Two facts explain everything below: a segment is a **complete logical unit**, and segments have **different lengths**. **Reentrant** code is code that never changes itself while running, so several processes can use one copy safely. **Pure** segmentation means segmentation alone, without paging.', 'فيه معلومتين بيفسّروا كل اللي جاي: الـ segment **وحدة منطقية كاملة**، والـ segments **أطوالها مختلفة**. الـ **reentrant** code هو code مبيغيّرش نفسه وهو شغال، فكذا process يقدروا يستخدموا نفس النسخة بأمان. و**pure** segmentation يعني segmentation لوحده من غير paging.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'link',
          tone: 'teal',
          title: 'Easy Reentrant Code Sharing',
          body: t('An entire **reentrant module** (e.g., an editor or math library) forms **one logical segment**. Multiple processes share it via **one segment-table entry** pointing to the same `base/limit` with read-only/execute protection bits.', 'الـ **reentrant module** كله (زي editor أو math library) بيبقى **segment واحد**. كذا process يشاركوه بـ **صف واحد** في الـ segment table بيشاور على نفس الـ `base/limit`، ومعاه protection bits للقراءة والتنفيذ بس.'),
        },
        {
          icon: 'check',
          tone: 'cyan',
          title: 'Zero Internal Fragmentation',
          body: t('Because each segment is allocated to the **exact length** of its logical unit, pure segmentation **eliminates internal fragmentation**.', 'كل segment بياخد **طوله بالظبط**، فالـ pure segmentation **بيلغي الـ internal fragmentation**.'),
        },
        {
          icon: 'alert',
          tone: 'rose',
          title: 'External Fragmentation Remains',
          body: t('Because segments have **varying lengths**, placing them in RAM is still a **dynamic storage-allocation problem** — causing **external fragmentation** (and complicating virtual-memory swapping).', 'الـ segments **أطوالها مختلفة**، فوضعها في الـ RAM لسه **dynamic storage-allocation problem**، وده بيعمل **external fragmentation** (وبيصعّب الـ swapping بتاع الـ virtual memory).'),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Segmentation** supports the **user view** of memory and translates **2D `<s, d>`** into 1D physical addresses via a **segment table**.', 'الـ **segmentation** بيدعم الـ **user view** وبيحوّل **`<s, d>`** لـ physical address عن طريق الـ **segment table**.'),
        t('**STBR** = table location in RAM; **STLR** = number of segments (`s < STLR`); each entry holds `base` and `limit` (segment length, checked via `d < limit`).', 'الـ **STBR** = مكان الجدول في الـ RAM. الـ **STLR** = عدد الـ segments (`s < STLR`). وكل صف فيه `base` و `limit` (طول الـ segment، وبنقارن `d < limit`).'),
        t('Pure segmentation eliminates **internal** fragmentation and makes **code sharing** effortless, but still suffers **external** fragmentation.', 'الـ pure segmentation بيلغي الـ **internal** fragmentation وبيسهّل **مشاركة الـ code**، بس لسه عنده **external** fragmentation.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Segmentation', definition: t('Memory-management scheme supporting the user/programmer view of memory as a collection of variable-sized logical segments.', 'طريقة إدارة memory بتدعم الـ user view: البرنامج مجموعة segments منطقية بأطوال مختلفة.') },
    { term: 'Segment table', definition: t('Maps two-dimensional logical addresses <s, d> to one-dimensional physical addresses using (base, limit) entries.', 'جدول بيحوّل الـ logical address <s, d> لـ physical address باستخدام (base, limit).') },
    { term: 'STBR', definition: t('Segment-Table Base Register: points to the segment table’s location in memory.', 'register بيشاور على مكان الـ segment table في الـ memory.') },
    { term: 'STLR', definition: t('Segment-Table Length Register: indicates the number of segments used by a process (legal iff s < STLR).', 'register فيه عدد الـ segments بتاعة الـ process (الـ s يبقى legal لو s < STLR).') },
  ],
}
