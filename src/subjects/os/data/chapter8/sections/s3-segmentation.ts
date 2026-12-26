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
  summary: t(
    'Segmentation abandons the single flat linear array in favor of how programmers actually think — a collection of named, variable-sized logical units (main program, functions, stack, symbol table, arrays) placed independently in physical RAM.',
    'يتخلى الـ Segmentation عن فكرة المصفوفة الخطية الواحدة ليعكس رؤية المبرمج الحقيقية: مجموعة من الوحدات المنطقية متغيرة الحجم (الدالة الرئيسية، المكدس، جدول الرموز، المصفوفات) تُخزَّن كلٌ منها مستقلةً في الذاكرة الفيزيائية.',
  ),
  tldr: t(
    '**Segmentation** supports the **user view** of memory and maps 2D `<s, d>` → 1D `base + d` via a **segment table** (`limit` = segment length). **STBR** points to the table’s location; **STLR** stores the number of segments (`s < STLR`). Eliminates **internal** fragmentation & makes sharing **reentrant** modules easy, but keeps **external** fragmentation.',
    'يدعم **الـ Segmentation** **رؤية المستخدم** للذاكرة ويحوّل `<s, d>` إلى `base + d` عبر **جدول المقاطع** (`limit` = طول المقطع). يشير **STBR** لموقع الجدول، ويحدّد **STLR** عدد المقاطع (`s < STLR`). يلغي التجزئة **الداخلية** ويسهّل مشاركة الكود، لكنه يُبقي **الخارجية**.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Programmers do not write programs as a raw byte stream `0..N` — they organize code into **main**, **subroutines**, a **stack**, a **symbol table**, and **arrays**. **Segmentation** makes each logical unit its own independently placed segment in physical memory.',
        'المبرمج لا يرى برنامجه كمصفوفة بايتات صمّاء، بل كمقاطع منطقية مستقلة (البرنامج الرئيسي، الدوال، الـ `stack`، جدول الرموز، المصفوفات). وهنا يعكس **الـ Segmentation** هذه الرؤية مباشرةً في عتاد الذاكرة.',
      ),
    },

    part(
      t('Segment table & hardware registers (STBR vs. STLR)', 'جدول المقاطع وسجلّات العتاد (STBR مقابل STLR)'),
      t(
        'Four pieces of hardware data govern every segmented address lookup — keep their roles razor-sharp.',
        'أربعة عناصر عتادية تحكم كل عملية ترجمة في الـ segmentation — احفظ دور كل عنصر بدقة.',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'list',
          tone: 'cyan',
          title: 'Segment Table Entry: (base, limit)',
          body: t(
            'Maps **2D logical `<s, d>` → 1D physical** address. **Base** holds the segment’s starting physical address; **limit** holds the **segment length** (NOT the end address!). Also carries a validation bit (`0 ⇒ illegal`) and `R/W/X` protection bits.',
            'يحوّل العنوان **ثنائي الأبعاد `<s, d>`** إلى عنوان فيزيائي **أحادي البعد**. يحفظ **base** عنوان البداية الفيزيائي، ويحفظ **limit** **طول المقطع** (وليس عنوان النهاية!)، مع بت الصلاحية وبتّات الحماية `R/W/X`.',
          ),
          chips: ['base = start addr', 'limit = length', 'd < limit'],
        },
        {
          icon: 'cpu',
          tone: 'violet',
          title: 'STBR vs. STLR',
          body: t(
            '**STBR (Segment-Table Base Register)** points to the **segment table’s location in memory**. **STLR (Segment-Table Length Register)** indicates the **number of segments** used by a process — segment number `s` is legal iff **`s < STLR`**.',
            '**STBR** يشير إلى **موقع جدول المقاطع** في الذاكرة. أما **STLR** فيحدّد **عدد المقاطع** المستخدمة للعملية — ويكون رقم المقطع `s` قانونيًا فقط إذا تحقق **`s < STLR`**.',
          ),
          chips: ['STBR → location', 'STLR → # of segments', 's < STLR'],
        },
      ],
      trap: t(
        'Do not swap **STBR** and **STLR**: **B**ase = memory **location** of the table; **L**ength = **number** of segments used by the process.',
        'لا تخلط بين **STBR** و **STLR**: حرف **B** يعني **موقع** الجدول في الذاكرة، وحرف **L** يعني **عدد** المقاطع المستخدمة للعملية.',
      ),
    },
    {
      kind: 'visual',
      id: 'segmentation-translator',
      title: t('Interactive segmentation hardware & 5-segment translator', 'دائرة الـ Segmentation التفاعلية ومترجم المقاطع الخمسة'),
    },

    part(
      t('Strengths & trade-offs of pure segmentation', 'نقاط القوة والضعف في الـ Segmentation الصافي'),
      t(
        'Why segmentation shines at sharing and protection, yet still struggles with physical allocation.',
        'لماذا يتفوّق الـ segmentation في المشاركة والحماية، لكنه يواجه مشكلة في تخصيص الذاكرة الفيزيائية.',
      ),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'link',
          tone: 'teal',
          title: 'Easy Reentrant Code Sharing',
          body: t(
            'An entire **reentrant module** (e.g., an editor or math library) forms **one logical segment**. Multiple processes share it via **one segment-table entry** pointing to the same `base/limit` with read-only/execute protection bits.',
            'الوحدة البرمجية القابلة للمشاركة (**reentrant module**) تكون **مقطعًا منطقيًا واحدًا**، فتتشاركها عدة عمليات عبر **مدخل واحد** في جدول المقاطع يشير لنفس الـ `base/limit` مع صلاحية القراءة والتنفيذ.',
          ),
        },
        {
          icon: 'check',
          tone: 'cyan',
          title: 'Zero Internal Fragmentation',
          body: t(
            'Because each segment is allocated to the **exact length** of its logical unit, pure segmentation **eliminates internal fragmentation**.',
            'لأن كل مقطع يُحجز **بالطول الدقيق** للوحدة المنطقية، فإن الـ segmentation الصافي **يلغي التجزئة الداخلية تمامًا**.',
          ),
        },
        {
          icon: 'alert',
          tone: 'rose',
          title: 'External Fragmentation Remains',
          body: t(
            'Because segments have **varying lengths**, placing them in RAM is still a **dynamic storage-allocation problem** — causing **external fragmentation** (and complicating virtual-memory swapping).',
            'بسبب **اختلاف أطوال المقاطع**، يظل تسكينها في الذاكرة مسألة تخصيص ديناميكي تسبّب **التجزئة الخارجية** (وتُصعّب تطبيق الذاكرة الافتراضية).',
          ),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Segmentation** supports the **user view** of memory and translates **2D `<s, d>`** into 1D physical addresses via a **segment table**.', 'يدعم **Segmentation** رؤية المستخدم ويحوّل `<s, d>` إلى عنوان فيزيائي عبر **جدول المقاطع**.'),
        t('**STBR** = table location in RAM; **STLR** = number of segments (`s < STLR`); each entry holds `base` and `limit` (segment length, checked via `d < limit`).', '**STBR** = موقع الجدول، **STLR** = عدد المقاطع (`s < STLR`)، والمدخل يحمل `base` و `limit` (طول المقطع ويُفحص بشرط `d < limit`).'),
        t('Pure segmentation eliminates **internal** fragmentation and makes **code sharing** effortless, but still suffers **external** fragmentation.', 'يلغي الـ segmentation التجزئة **الداخلية** ويسهّل **مشاركة الكود**، لكنه يعاني من التجزئة **الخارجية**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Segmentation', definition: t('Memory-management scheme supporting the user/programmer view of memory as a collection of variable-sized logical segments.', 'أسلوب إدارة ذاكرة يدعم رؤية المبرمج بتقسيم البرنامج إلى مقاطع منطقية متغيرة الحجم.') },
    { term: 'Segment table', definition: t('Maps two-dimensional logical addresses <s, d> to one-dimensional physical addresses using (base, limit) entries.', 'جدول يحوّل العنوان المنطقي ثنائي الأبعاد <s, d> إلى عنوان فيزيائي باستخدام (base, limit).') },
    { term: 'STBR', definition: t('Segment-Table Base Register: points to the segment table’s location in memory.', 'سجل يشير إلى موقع جدول المقاطع في الذاكرة.') },
    { term: 'STLR', definition: t('Segment-Table Length Register: indicates the number of segments used by a process (legal iff s < STLR).', 'سجل يحدّد عدد المقاطع التي تستخدمها العملية (يكون المقطع قانونيًا إذا كان s < STLR).') },
  ],
}
