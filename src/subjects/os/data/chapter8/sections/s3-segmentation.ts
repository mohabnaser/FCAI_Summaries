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
    'Instead of forcing a program into one giant contiguous block, segmentation splits it the way programmers actually think — into named logical segments (Main, Stack, Data, Subroutines) translated from 2D <s, d> to 1D RAM via a segment table.',
    'بدل ما البرنامج يكون block واحدة متصلة، الـ Segmentation بيقسّمه زي ما المبرمج شايفه بالظبط: أجزاء منطقية مستقلة (Main, Stack, Data, Subroutines)، كل جزء ليه مكان في الـ RAM وعنوانه بقى رقمين <s, d> بيترجمهم الـ Segment Table.',
  ),
  tldr: t(
    '**Segmentation** supports the **user view** of memory (in contrast to **Paging**, which supports the **system view**) and maps **2D `<s, d>` → 1D `base + d`** via a **segment table** (`base` = start in RAM, `limit` = **segment length**). **STBR** = table’s location in RAM; **STLR** = **number of segments** (`s < STLR`). Eliminates **internal** fragmentation & makes sharing **reentrant** modules easy, but **external** fragmentation still exists.',
    'الـ **Segmentation** بيدعم الـ **user view** (عكس الـ **Paging** اللي بيدعم الـ **system view**) وبيحوّل عنوان ثنائي **`<s, d>`** لعنوان فعلي **`base + d`** عبر **segment table** (`base` = البداية، `limit` = **الطول**). **STBR** = مكان الجدول، **STLR** = **عدد الـ segments** (`s < STLR`). بيلغي الـ **internal** وبيسهّل مشاركة الـ **reentrant code**، بس الـ **external** لسه موجودة.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Programmers don’t think of a program as a raw byte stream `0..N` — they build logical pieces (**main program**, **subroutines**, **stack**, **data**, **symbol table**). **Segmentation** supports this **user (programmer) view** of memory — whereas **Paging** (next lesson) supports the **system (hardware) view**.',
        'المبرمج مبيشوفش البرنامج كـ array طويلة من `0` لـ `N` — هو شايفه أجزاء منطقية مستقلة (**Main**، **Subroutines**، **Stack**، **Data**، **Symbol Table**). الـ **Segmentation** بيدعم رؤية المبرمج (**user view**)، على عكس الـ **Paging** (الدرس الجاي) اللي بيدعم رؤية النظام (**system view**).',
      ),
    },

    part(
      t('1 · Logical Address <s, d>, Segment Table & STBR vs. STLR', '1 · العنوان (s, d) وجدول الـ Segment Table والفرق بين STBR و STLR'),
      t(
        'Because each segment sits in its own place in RAM, one address number isn’t enough anymore. The CPU now generates a **2D address `<s, d>`**: **`s`** = which segment, **`d`** (offset) = how far inside that segment. A **Segment Table** stores each segment’s `(base, limit)`.',
        'عشان كل Segment بقى في مكان لوحده في الـ RAM، رقم واحد مبقاش كفاية! العنوان بقى رقمين **`<s, d>`**: **`s`** = رقم الـ segment، و **`d`** (الـ offset) = المسافة من بدايته. وكل segment ليه صف في الـ **Segment Table** فيه `(base, limit)`.',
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
            'Maps **2D logical `<s, d>` → 1D physical** RAM address:\n• **Base:** starting physical address of the segment.\n• **Limit:** **segment length** (NOT the end address!).\nAlso holds validation & `R/W/X` protection bits.',
            'بيحوّل العنوان **`<s, d>`** لعنوان حقيقي في الـ RAM:\n• **Base:** بداية الـ segment في الـ RAM.\n• **Limit:** **طول الـ segment** (مش عنوان النهاية!).\nومعاه bits للحماية (`R/W/X`).',
          ),
          chips: ['base = start', 'limit = length', 'check: d < limit'],
        },
        {
          icon: 'cpu',
          tone: 'violet',
          title: 'STBR vs. STLR (Remember B & L!)',
          body: t(
            '• **STBR** (Segment-Table **B**ase Register) → **location** of the segment table in RAM.\n• **STLR** (Segment-Table **L**ength Register) → **number of segments** used by the process.\nIf `STLR = 5`, legal segments are `0, 1, 2, 3, 4` (`s < STLR`).',
            '• **STBR** (حرف **B** = Base) ← **مكان** الـ Segment Table في الـ RAM.\n• **STLR** (حرف **L** = Length) ← **عدد الـ segments** بتاعة الـ process.\nمثلًا لو `STLR = 5` فالأرقام المسموحة `0, 1, 2, 3, 4` (`s < STLR`).',
          ),
          chips: ['B = Base (location)', 'L = Length (# segments)', 's < STLR'],
        },
      ],
      trap: t(
        'Never swap **STBR** and **STLR**, and remember: 2D logical → 1D physical mapping is done by a **segment table** (NOT a page table!).',
        'متلخبطش بين **STBR** (المكان) و **STLR** (العدد)، وافتكر إن تحويل `<s, d>` الثنائي لـ 1D بيتم بالـ **segment table** (مش بالـ page table!).',
      ),
    },
    {
      kind: 'flow',
      title: t('4-Step Hardware Check — Worked Example: <s, d> = <2, 53>', 'الخطوات الأربع بالترتيب — مثال عملي: (s = 2, d = 53)'),
      steps: [
        {
          icon: 'shield',
          tone: 'violet',
          label: '1. Check s < STLR',
          detail: t('Is `2 < 5`? **Yes ✓** (if `s ≥ STLR`, immediate **Trap**!).', 'هل `2 < 5`؟ **أيوه ✓** (وإلا **Trap** فورًا!).'),
        },
        {
          icon: 'list',
          tone: 'cyan',
          label: '2. Read Segment Table[2]',
          detail: t('Row `2` (`main program`) gives **`base = 4300`**, **`limit = 400`**.', 'صف `2` ← **`base = 4300`** و **`limit = 400`**.'),
        },
        {
          icon: 'alert',
          tone: 'amber',
          label: '3. Check d < limit',
          detail: t('Is `53 < 400`? **Yes ✓** (if `d ≥ limit`, **Trap: addressing error**!).', 'هل `53 < 400`؟ **أيوه ✓** (وإلا **Trap**!).'),
        },
        {
          icon: 'check',
          tone: 'teal',
          label: '4. Physical = base + d',
          detail: t('`4300 + 53 = 4353` → access physical RAM address **`4353`**!', '`4300 + 53 = 4353` ← العنوان الفعلي في الـ RAM!'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'segmentation-translator',
      title: t('Interactive segmentation hardware & 5-segment translator', 'جرّب ترجمة العناوين (s, d) على 5 segments بنفسك'),
    },

    part(
      t('2 · Pure Segmentation: 2 Big Wins & 1 Big Catch', '2 · مميزات وعيوب الـ Pure Segmentation (ميزتان وعيب واحد)'),
      t(
        'Everything about pure segmentation follows from two facts: each segment is a complete logical unit, and segments have **different lengths**.',
        'كل مميزات وعيوب الـ pure segmentation (من غير paging) تقدر تستنتجها من حاجتين: كل segment وحدة منطقية كاملة، وأطوالهم **مختلفة**.',
      ),
    ),
    {
      kind: 'compare',
      left: {
        title: '2 Big Wins',
        points: [
          t(
            '**Zero Internal Fragmentation:** every segment is allocated to its **exact length**, so no bytes are wasted inside the segment.',
            '**مفيش Internal Fragmentation:** كل segment بياخد طوله بالظبط، فمفيش مساحة بتضيع جواه.',
          ),
          t(
            '**Easy Code Sharing (Reentrant):** if 3 processes use the same **reentrant** library (code that never modifies itself), all 3 simply point **one segment-table entry** to the same `base/limit` with read/execute protection.',
            '**مشاركة الكود سهلة جدًا (`Reentrant`):** لو 3 processes محتاجين نفس الـ library (كود **reentrant** مبيغيّرش نفسه)، التلاتة يشاوروا بـ **صف واحد** في الجدول على نفس الـ segment.',
          ),
        ],
      },
      right: {
        title: '1 Big Catch',
        points: [
          t(
            '**External Fragmentation Still Exists:** because segments have **variable sizes**, placing and freeing them still leaves scattered holes in RAM — the exact dynamic storage problem from Lesson 02!',
            '**الـ External Fragmentation لسه موجودة:** لأن الـ segments أحجامها **مختلفة**، فدخولها وخروجها لسه بيسيب holes صغيرة ومتفرقة في الـ RAM!',
          ),
          t(
            '**Harder Virtual-Memory Swapping:** moving variable-sized segments in/out of disk fragments both RAM and backing store (which is why Lesson 04 introduces **Paging**!).',
            '**أصعب في الـ Virtual Memory:** نقل مقاطع بأحجام مختلفة من وإلى الـ disk بيعمل fragmentation (وده اللي هيحله **Paging** في الدرس الجاي!).',
          ),
        ],
      },
    },
    {
      kind: 'recap',
      items: [
        t('**Segmentation** supports the **user view** (while **Paging** supports the **system view**) and translates 2D `<s, d>` into 1D `base + d` via a **segment table**.', '**Segmentation** بيدعم الـ **user view** (بينما **Paging** بيدعم الـ **system view**) وبيحوّل `<s, d>` إلى `base + d` عبر **segment table**.'),
        t('**STBR** = table location in RAM; **STLR** = number of segments (`s < STLR`); **limit** = segment length (`d < limit`).', '**STBR** = مكان الجدول، **STLR** = عدد الـ segments (`s < STLR`)، **limit** = طول الـ segment (`d < limit`).'),
        t('Pure segmentation kills **internal** fragmentation and makes **reentrant code sharing** easy, but keeps **external** fragmentation.', 'بيلغي الـ **internal** وبيسهّل مشاركة الـ **reentrant code**، بس لسه عنده **external fragmentation**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Segmentation', definition: t('Memory-management scheme supporting the user/programmer view of memory as a collection of variable-sized logical segments.', 'أسلوب لإدارة الـ memory بيدعم رؤية المبرمج: البرنامج متقسم segments منطقية بأطوال مختلفة.') },
    { term: 'Segment table', definition: t('Maps two-dimensional logical addresses <s, d> to one-dimensional physical addresses using (base, limit) entries.', 'جدول بيحوّل العنوان الثنائي <s, d> لعنوان فعلي 1D باستخدام (base, limit).') },
    { term: 'STBR', definition: t('Segment-Table Base Register: points to the segment table’s location in memory.', 'register بيشاور على مكان الـ segment table في الـ RAM.') },
    { term: 'STLR', definition: t('Segment-Table Length Register: indicates the number of segments used by a process (legal iff s < STLR).', 'register فيه عدد الـ segments بتاعة الـ process (شرط الصحة: s < STLR).') },
  ],
}
