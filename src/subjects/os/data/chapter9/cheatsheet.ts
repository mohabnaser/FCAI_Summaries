import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })

export const chapter9CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c9-cs-demand-cow',
    title: 'Virtual Memory, Demand Paging, EAT & Copy-on-Write',
    titleAr: 'الذاكرة الافتراضية، Demand Paging، زمن EAT، و Copy-on-Write',
    subtitle: 'Lazy swapper · valid–invalid bit · 6-step fault · EAT formula · COW & zero-fill-on-demand',
    subtitleAr: 'المبدّل الكسول · بت Valid–Invalid · خطوات الـ Page Fault · معادلة EAT · تقنية COW',
    span: 'full',
    tone: 'cyan',
    formulas: [
      {
        expr: 'EAT = (1 − p) × ma + p × (fault overhead + swap out + swap in)',
        label: t('**Demand Paging Effective Access Time (0 ≤ p ≤ 1)**', '**زمن الوصول الفعلي في Demand Paging**'),
        note: t('At ma = 200 ns, fault = 8 ms: p = 0.001 → 8.2 µs (40× slowdown); <10% loss requires p < 1/400,000.', 'عند ma=200ns وخطأ 8ms: خطأ كل 1,000 يبطئ 40 ضعفًا؛ ولأقل من 10% نحتاج أقل من خطأ كل 400,000 وصول.'),
      },
      {
        expr: 'Valid–Invalid Bit: v = memory-resident (no fault)  |  i = not in RAM ⇒ Page Fault (trap)',
        label: t('**Page-Table Valid–Invalid vs. Dirty Bit**', '**الفرق بين بت Valid–Invalid و Dirty Bit**'),
        note: t('Dirty (modify) bit = 1 means modified → only dirty victims are written back to disk (cuts transfer overhead).', 'بت Dirty يحدّد هل عُدِّلت الصفحة؛ فتُكتب للقرص عند الطرد فقط إذا كانت معدَّلة لتقليل عبء النقل.'),
      },
    ],
    points: [
      t(
        '**Virtual memory** separates user logical memory from physical memory → allows **programs larger than physical RAM**, higher CPU utilization & **system throughput**, and less load/swap I/O.',
        '**الذاكرة الافتراضية** تفصل المنطقي عن الفيزيائي ← تشغيل **برامج أكبر من RAM**، ورفع استغلال المعالج و**إنتاجية النظام (`throughput`)** وتقليل الـ I/O.',
      ),
      t(
        '**Demand paging & Lazy swapper (pager):** brings a page into memory **only when needed**; non-resident pages live in **swap space** (faster than file-system I/O; stores **anonymous memory** like heap/stack).',
        '**Demand paging و Lazy swapper:** يجلب الصفحة للذاكرة **عند الحاجة فقط**؛ وتُحفظ الصفحات غير المقيمة في **swap space** (الأسرع من نظام الملفات وتخزّن **anonymous memory**).',
      ),
      t(
        '**Page-fault handling:** triggered by a **software interrupt (trap)** when bit = `i`; OS **performs a context switch** while waiting on disk I/O, updates PTE to `v`, and **restarts the exact instruction**.',
        '**معالجة الـ Page Fault:** عبر **software interrupt (`trap`)** عند البت `i`؛ ويجري النظام **`context switch`** أثناء انتظار القرص ثم يضبط البت إلى `v` و**يعيد تشغيل التعليمة**.',
      ),
      t(
        '**Copy-on-Write (COW):** parent and child **share pages until a write occurs** → efficient memory usage during process creation (`fork`/`vfork`). **Zero-fill-on-demand** frames are zeroed **BEFORE** allocation (never *while* allocating).',
        '**Copy-on-Write:** يتشارك الأب والابن الصفحات **حتى حدوث كتابة** ← إنشاء عمليات أكفأ. وإطارات **zero-fill-on-demand** تُصفَّر **قبل (`before`)** التخصيص.',
      ),
    ],
  },
  {
    id: 'c9-cs-replacement',
    title: 'Page Replacement Algorithms, Ranking & Belady’s Anomaly',
    titleAr: 'خوارزميات استبدال الصفحات، الترتيب، وظاهرة Belady',
    subtitle: 'Faults vs. replacements · FIFO · OPT · LRU · Clock / Enhanced Second-Chance · LFU / MFU',
    subtitleAr: 'الفرق بين الأخطاء والاستبدالات · FIFO · OPT · LRU · Clock والمحسَّنة · خوارزميات العدّ',
    span: 'full',
    tone: 'amber',
    formulas: [
      {
        expr: 'Page Replacements = Page Faults − Initial Empty Frames Filled',
        label: t('**Page Faults vs. Page Replacements**', '**الفرق الحاسم بين Page Faults و Page Replacements**'),
        note: t('First unique pages into empty frames cause faults, NOT replacements! (3f FIFO: 15 faults → 12 replacements).', 'أول صفحات تملأ الإطارات الفارغة تُحسب faults وليست replacements! (FIFO بـ 3 إطارات: 15 خطأ = 12 استبدالًا).'),
      },
      {
        expr: 'Enhanced Second-Chance Order:  (0,0)  <  (0,1)  <  (1,0)  <  (1,1)   [pair = (ref, mod)]',
        label: t('**Enhanced Second-Chance 4-Class Victim Priority**', '**أولوية الضحية في Enhanced Second-Chance**'),
        note: t('Uses reference bit and modify bit in concert — prefers (0,0) unused & clean to avoid disk write-outs.', 'تجمع بتّي المرجع والتعديل معًا وتفضّل `(0,0)` غير المستخدمة والنظيفة لتجنّب الكتابة للقرص.'),
      },
    ],
    table: {
      headers: [
        t('Rank (Best→Worst)', 'الترتيب'),
        t('Algorithm', 'الخوارزمية'),
        t('Victim Rule', 'قاعدة اختيار الضحية'),
        t('Belady’s Anomaly', 'ظاهرة Belady'),
      ],
      rows: [
        [t('**1**', '**1**'), t('**Optimal (OPT)**', '**Optimal (المثلى)**'), t('Farthest next future use (benchmark)', 'أبعد استخدام مستقبلي (معيار نظري)'), t('**No**', '**لا**')],
        [t('**2**', '**2**'), t('**LRU**', '**LRU**'), t('Oldest last use (Counter search / Stack 6 ptrs)', 'أقدم آخر استخدام (Counter / Stack)'), t('**No**', '**لا**')],
        [t('**3**', '**3**'), t('**Second-Chance (Clock)**', '**Second-Chance (Clock)**'), t('Circular FIFO + ref bit (`1→0 & keep`, `0→evict`)', 'FIFO دائري + بت مرجع (`1→0` وتبقى)'), t('**Yes**', '**نعم**')],
        [t('**4**', '**4**'), t('**FIFO**', '**FIFO**'), t('Oldest loaded page (`1,2,3,4,1,2,5,1,2,3,4,5`: 3f=9 → 4f=10)', 'أقدم صفحة دخلت (`3f=9 → 4f=10`)'), t('**Yes**', '**نعم**')],
      ],
    },
    points: [
      t(
        '**Counting & Buffering:** **LFU** evicts smallest reference count; **MFU** evicts largest count. **Page-buffering** keeps a free-frame pool, flushes dirty pages when disk is idle, and reclaims undamaged frames.',
        '**العدّ والتخزين المؤقت:** **LFU** تطرد الأقل عدًّا، و **MFU** تطرد الأكبر عدًّا. و **Page-buffering** يحتفظ بمجمّع إطارات حرة ويكتب المعدَّل عند الخمول ويستعيد غير الممسوح.',
      ),
    ],
  },
  {
    id: 'c9-cs-alloc-thrash',
    title: 'Frame Allocation, Global vs. Local & Thrashing Control',
    titleAr: 'تخصيص الإطارات، الاستبدال العام/المحلي، وعلاج الـ Thrashing',
    subtitle: 'Minimum frames · Equal & Proportional formulas · Global vs. Local · Working Set · PFF',
    subtitleAr: 'الحد الأدنى · التساوي والتناسب · Global مقابل Local · نموذج Working Set · وحدود PFF',
    span: 'full',
    tone: 'teal',
    formulas: [
      {
        expr: 'Equal: a_i = m / n   |   Proportional: S = Σ s_i ,  a_i = (s_i / S) × m',
        label: t('**Fixed Frame Allocation (Equal & Proportional)**', '**التخصيص الثابت للإطارات (المتساوي والنسبي)**'),
        note: t('Equal: 100 / 5 = 20 each. Proportional: m=128, s1=30, s2=215 → a1=16, a2=112. Min frames = architecture (IBM 370 = 6).', 'متساوي: `100/5 = 20`. نسبي: `m=128, s1=30, s2=215 → a1=16, a2=112`. الحد الأدنى تفرضه المعمارية (`IBM 370 = 6`).'),
      },
      {
        expr: 'D = Σ WSS_i   |   D > m  ⇒  Thrashing  →  Suspend / Swap Out Process',
        label: t('**Working-Set Model & Thrashing Elimination**', '**نموذج الـ Working Set والقضاء على الـ Thrashing**'),
        note: t('PFF (with local replacement): rate > upper bound → +1 frame; rate < lower bound → −1 frame.', 'في PFF مع local replacement: فوق الحد الأعلى ← إضافة إطار؛ وتحت الحد الأدنى ← سحب إطار.'),
      },
    ],
    points: [
      t(
        '**Global vs. Local Replacement:** **Global** selects a victim from **all frames** (higher throughput, variable process timing, more common). **Local** selects **only from the process’s own allocated frames** (consistent timing, isolates thrashing).',
        '**Global مقابل Local:** **Global** يختار الضحية من **كل الإطارات** (إنتاجية أعلى وأشيع)، بينما **Local** يختار **من إطارات العملية نفسها فقط** (أداء ثابت ويعزل الـ thrashing).',
      ),
      t(
        '**Thrashing vs. Swapping:** **Thrashing** = excessive page faults from **too few frames** (more time paging than executing → **decreases CPU utilization**). **Swapping** = moving whole processes in/out to control multiprogramming.',
        '**Thrashing مقابل Swapping:** الـ **Thrashing** أخطاء صفحات مفرطة لنقص الإطارات (**يخفّض استغلال المعالج**)، بينما الـ **Swapping** نقل عمليات كاملة للتحكم بدرجة التعدد.',
      ),
      t(
        '**Detect & Cure Thrashing:** Detect via low CPU util + high paging I/O, `D > m`, or high PFF; cure by **reducing degree of multiprogramming** (suspend/swap out a process) and limiting spread with local/priority replacement.',
        '**كشف وعلاج Thrashing:** يُكشَف بهبوط استغلال المعالج مع ارتفاع القرص أو `D > m` أو PFF؛ ويُعالَج بـ **تقليل درجة التعدد** (تعليق/إخراج عملية) مع الاستبدال المحلي.',
      ),
    ],
  },
]

export const chapter9HighYieldTraps: LText[] = [
  t(
    '**Page Faults ≠ Page Replacements:** When starting with `k` empty frames, `Replacements = Faults − k` (initial cold fills are faults, not replacements).',
    '**Page Faults ≠ Page Replacements:** عند البدء بـ `k` إطارًا فارغًا فإن `Replacements = Faults − k` لأن الملء الأولي ليس استبدالًا.',
  ),
  t(
    '**Zero-fill-on-demand timing:** Pages are zeroed out **BEFORE** being allocated (erasing prior contents) — NOT *while* being allocated.',
    '**توقيت Zero-fill-on-demand:** تُصفَّر الصفحات **قبل (`before`)** تخصيصها لمحو المحتوى السابق — وليس *أثناء* التخصيص.',
  ),
  t(
    '**Page fault ≠ memory resident:** A page fault runs ONLY when the valid–invalid bit is **`i`** (NOT resident), triggers a **software interrupt**, and **DOES perform a context switch** during disk I/O.',
    '**الـ Page Fault لا يعمل للمقيمة في RAM:** بل فقط عند البت **`i`**، عبر **software interrupt**، و**يتضمن `context switch`** أثناء انتظار القرص.',
  ),
  t(
    '**Belady’s Anomaly hits BOTH FIFO and Second-Chance (Clock):** Only **Optimal** and **LRU** are guaranteed immune.',
    '**ظاهرة Belady تصيب FIFO و Second-Chance (Clock) معًا:** فقط **Optimal** و **LRU** محصّنتان ضدها.',
  ),
  t(
    '**Thrashing DECREASES CPU utilization** and occurs when a process has **too FEW** frames (never too many!).',
    '**الـ Thrashing يُخفض استغلال المعالج** ويحدث عند **نقص** الإطارات (وليس زيادتها أبدًا!).',
  ),
]
