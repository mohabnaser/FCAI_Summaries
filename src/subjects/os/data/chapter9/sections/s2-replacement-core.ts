import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section2ReplacementCore: Section = {
  id: 'c9-replacement-core',
  chapterId: 'chapter-9',
  order: 2,
  kicker: 'Lesson 02',
  title: 'Page Replacement, Dirty Bit & Core Algorithms (FIFO, OPT, LRU)',
  shortTitle: 'FIFO, OPT & LRU',
  estimatedMinutes: 22,
  quizId: 'quiz-c9-replacement-core',
  summary: t(
    'When physical RAM has zero free frames left, the OS evicts a victim page to make room — using a modify (dirty) bit to skip clean write-backs and choosing victims via FIFO, Optimal, or Least Recently Used (LRU).',
    'عند امتلاء كل إطارات الذاكرة الفيزيائية، يختار نظام التشغيل صفحة ضحية (`victim`) لإخلائها — مستخدمًا بت التعديل (`dirty bit`) لتجنب كتابة الصفحات غير المعدَّلة، ومطبقًا خوارزميات **FIFO** و **Optimal** و **LRU**.',
  ),
  tldr: t(
    '**Valid bit** = in memory vs. **Dirty (modify) bit** = modified (reduces page-transfer overhead by skipping disk write-backs for clean victims). **Critical distinction:** `Page Replacements = Page Faults − Initial Empty Frames`! **FIFO** evicts the oldest loaded page and suffers **Belady’s Anomaly** (more frames → more faults: `3f = 9` vs `4f = 10` on `1,2,3,4,1,2,5,1,2,3,4,5`). **Optimal (OPT)** evicts the page unused longest in the future (benchmark only). **LRU** evicts the least recently used page (Counter = table search; Stack = doubly linked list with 6 pointer updates).',
    'بت **`Valid`** يحدّد وجود الصفحة في RAM، وبت **`Dirty`** يحدّد تعديلها لتقليل تكلفة النقل للقرص. **فرق جوهري:** `Replacements = Faults − k` (بعد طرح الإطارات الفارغة الأولى)! خوارزمية **FIFO** تطرد أقدم صفحة وتُصاب بـ **Belady’s Anomaly** (زيادة الإطارات تزيد الأخطاء!). **Optimal** تطرد الأبعد استخدامًا مستقبلًا (معيار نظري)، و **LRU** تطرد الأقدم استخدامًا (تُنفَّذ بالـ Counter أو بالـ Stack بـ 6 تعديلات مؤشرات).',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'If demand paging keeps loading pages until **no free frame remains**, over-allocation breaks execution unless the page-fault handler can **evict an existing victim page**. Page replacement completes the separation between huge logical virtual memory and finite physical RAM.',
        'عندما يواصل Demand Paging تحميل الصفحات حتى تنفد الإطارات الحرة تمامًا، يمنع **استبدال الصفحات (`Page Replacement`)** التخصيص الزائد (`over-allocation`) باختيار صفحة ضحية لإخراجها — وبذلك يكتمل الفصل الحقيقي بين الذاكرة المنطقية الكبيرة والذاكرة الفيزيائية المحدودة.',
      ),
    },

    part(
      t('Valid Bit vs. Modify (Dirty) Bit & the 4-Step Replacement Cycle', 'بت Valid مقابل Dirty Bit ودورة الاستبدال ذات الأربع خطوات'),
      t(
        'Evicting a victim normally doubles I/O cost (swap victim out + swap desired page in). Hardware cuts that overhead roughly in half with a single **modify (dirty) bit** per page-table entry.',
        'إخراج ضحية يضاعف تكلفة القرص (كتابة الضحية + قراءة الجديدة)، لذا يخفض العتاد هذه التكلفة باستخدام بت واحد للتعديل (**modify / dirty bit**) في كل مدخل بجدول الصفحات.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Valid–Invalid Bit', icon: 'check', tone: 'cyan', tagline: t('Is the page currently in RAM?', 'هل الصفحة موجودة حاليًا في RAM؟') },
      right: { title: 'Modify (Dirty) Bit', icon: 'settings', tone: 'amber', tagline: t('Has the page been written since load?', 'هل عُدِّلت الصفحة منذ تحميلها؟') },
      rows: [
        {
          aspect: t('What it indicates', 'ماذا يحدّد؟'),
          left: t('`v` = page is **in memory (resident)**; `i` = page is **not in memory** (or illegal).', '`v` = الصفحة **في الذاكرة**؛ `i` = الصفحة **غير موجودة في الذاكرة** (أو غير قانونية).'),
          right: t('`1` = page has been **modified** in RAM; `0` = page is **clean** (identical to disk copy).', '`1` = الصفحة **تعدّلت** في الذاكرة؛ `0` = **نظيفة** (مطابقة لنسخة القرص).'),
        },
        {
          aspect: t('Role on page fault', 'دوره عند الـ Page Fault'),
          left: t('Triggers the page fault when `i`; set to `i` on the evicted victim and `v` on the incoming page.', 'يطلق الـ page fault عند `i`؛ ويُضبط إلى `i` للضحية المُخرَجة و`v` للصفحة الجديدة.'),
          right: t('**Reduces page-transfer overhead:** ONLY modified (`dirty = 1`) victims are written back to disk; clean victims are simply overwritten.', '**يقلّل عبء نقل الصفحات:** الضحية المُعدَّلة (`dirty = 1`) فقط تُكتب للقرص؛ أما النظيفة فيُكتب فوقها مباشرةً.'),
        },
      ],
    },
    {
      kind: 'flow',
      steps: [
        {
          icon: 'search',
          tone: 'cyan',
          label: '1. Locate on Disk',
          detail: t('Find the location of the desired page on secondary storage (swap space).', 'حدّد موقع الصفحة المطلوبة على القرص الثانوي (`swap space`).'),
        },
        {
          icon: 'layers',
          tone: 'amber',
          label: '2. Find Free Frame or Victim',
          detail: t('Use a free frame if available; otherwise run the **page-replacement algorithm** to pick a **victim frame** (write victim to disk ONLY if `dirty = 1`, mark victim PTE invalid `i`).', 'استخدم إطارًا حرًا إن وُجد؛ وإلا اختر **victim frame** (واكتبه للقرص فقط إذا كان `dirty = 1` ثم اجعل مدخله `i`).'),
        },
        {
          icon: 'disk',
          tone: 'teal',
          label: '3. Load & Update Tables',
          detail: t('Bring the desired page into the freed frame and update the page table (`frame # | v`) and frame table.', 'اجلب الصفحة المطلوبة للإطار الفارغ وحدّث جدول الصفحات (`frame # | v`) وجدول الإطارات.'),
        },
        {
          icon: 'play',
          tone: 'violet',
          label: '4. Restart Instruction',
          detail: t('Resume the process by restarting the exact instruction that trapped.', 'استأنف العملية بإعادة تشغيل نفس التعليمة التي سبّبت المقاطعة.'),
        },
      ],
    },

    part(
      t('Reference Strings & Page Faults vs. Page Replacements', 'سلاسل المراجع والفرق الحاسم بين Page Faults و Page Replacements'),
      t(
        'Algorithms are evaluated on a **reference string** of page numbers (consecutive duplicate accesses to the same resident page are hits and do not fault). Always read the exact metric requested!',
        'تُقاس الخوارزميات على **سلسلة مراجع (`reference string`)** لأرقام الصفحات (التكرار المتتالي لنفس الصفحة هو Hit ولا يسبب خطأ). وانتبه دائمًا للفرق الدقيق بين المقياسين:',
      ),
    ),
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Page Faults vs. Page Replacements — Never Confuse Them!', 'Page Faults مقابل Page Replacements — لا تخلط بينهما أبدًا!'),
      body: t(
        'When frames start **initially empty**, loading the first unique pages causes **page faults** (miss → disk read), NOT **page replacements** (nothing was evicted!). Once all `k` frames are full, every subsequent fault evicts a resident victim:\n\n**`Page Replacements = Page Faults − Initial Empty Frames Filled`**\n\nExample: `FIFO` on `7,0,1,2,0,3,...` with `3` empty frames produces **`15` page faults**, but **`15 − 3 = 12` page replacements**!',
        'عندما تبدأ الإطارات **فارغة**، تحميل أول صفحات مختلفة يسبّب **page faults** لكنه **لا يُعدّ page replacements** (لم يُطرَد أي شيء!). بعد امتلاء الإطارات الـ `k`، كل خطأ لاحق يطرد صفحة قائمة:\n\n**`Page Replacements = Page Faults − k`** (حيث `k` = عدد الإطارات الفارغة المملوءة أولًا)\n\nمثال: `FIFO` بـ `3` إطارات يعطي **`15` page faults** لكن **`15 − 3 = 12` page replacements**!',
      ),
    },

    part(
      t('The Three Core Replacement Algorithms: FIFO, Optimal (OPT) & LRU', 'الخوارزميات الأساسية الثلاث: FIFO و Optimal و LRU'),
      t(
        'All three respond to a fault when memory is full by selecting a victim according to a completely different view of time: arrival time, future time, or recent past.',
        'تختار كل خوارزمية الضحية بناءً على منظور مختلف للزمن: وقت الوصول (`FIFO`)، أو المستقبل (`OPT`)، أو الماضي القريب (`LRU`).',
      ),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'clock',
          tone: 'amber',
          title: 'FIFO (First-In, First-Out)',
          body: t(
            'Replaces the **oldest loaded page** (front of a FIFO queue), ignoring how frequently or recently it was used. Simple to implement, highest fault rate (`15` faults on the classic 3-frame trace), and suffers from **Belady’s Anomaly**.',
            'تطرد **أقدم صفحة دخلت الذاكرة** بغضّ النظر عن تكرار استخدامها. سهلة التنفيذ لكنها الأعلى أخطاءً (`15` خطأ في المثال الكلاسيكي) وتُصاب بـ **Belady’s Anomaly**.',
          ),
          chips: ['Oldest arrival', 'Belady’s Anomaly!', '3f → 15 faults'],
        },
        {
          icon: 'target',
          tone: 'teal',
          title: 'Optimal (OPT / MIN)',
          body: t(
            'Replaces the page that **will not be used for the longest period of time** in the future. Guarantees the **lowest possible page-fault rate** (`9` faults) and NEVER suffers Belady’s Anomaly — impossible in practice (cannot read the future), used as a **benchmark**.',
            'تطرد الصفحة التي **لن تُستخدم لأطول فترة مستقبلًا**. تضمن **أقل عدد ممكن من الأخطاء** (`9` أخطاء) ولا تصاب بـ Belady — مستحيلة عمليًا وتُستخدم كـ **معيار قياس (`benchmark`)**.',
          ),
          chips: ['Farthest future use', 'Lowest faults (9)', 'Benchmark only'],
        },
        {
          icon: 'hourglass',
          tone: 'cyan',
          title: 'LRU (Least Recently Used)',
          body: t(
            'Uses recent past to approximate the future: replaces the page that **has not been used for the longest period of time**. Much better than FIFO (`12` faults), worse than OPT, and **never suffers Belady’s Anomaly** (it is a stack algorithm).',
            'تعتمد على الماضي القريب لتقريب المستقبل: تطرد الصفحة التي **لم تُستخدم لأطول مدة**. أفضل من FIFO (`12` خطأ)، أضعف قليلًا من OPT، و**لا تُصاب أبدًا بـ Belady’s Anomaly**.',
          ),
          chips: ['Oldest last-use', 'No Belady anomaly', '3f → 12 faults'],
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'misconception',
      title: t('Belady’s Anomaly: More Frames → MORE Page Faults!', 'ظاهرة Belady’s Anomaly: إطارات أكثر ← أخطاء صفحات أكثر!'),
      body: t(
        'Intuitively, adding physical frames should always reduce (or keep equal) page faults. Under **FIFO**, that intuition breaks: on the 12-reference string **`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`** (or `A, B, C, D, A, B, E, A, B, C, D, E`), **3 frames give `9` faults**, while **4 frames jump to `10` faults**! Try switching between `3` and `4` frames in the live lab below to see it happen step-by-step.',
        'بديهيًا، زيادة الإطارات يفترض أن تقلّل الأخطاء. لكن مع **FIFO** تنهار هذه البديهية: على السلسلة **`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`** (أو `A..E`)، **`3` إطارات تعطي `9` أخطاء** بينما **`4` إطارات تقفز إلى `10` أخطاء**! جرّب التبديل بين `3` و`4` إطارات في المختبر التفاعلي أدناه.',
      ),
    },
    {
      kind: 'visual',
      id: 'page-replacement-lab',
      title: t('Interactive FIFO / LRU / OPT Simulator (Faults, Replacements & Belady’s Anomaly)', 'محاكي استبدال الصفحات التفاعلي (FIFO / LRU / OPT وظاهرة Belady)'),
    },

    part(
      t('Implementing Exact LRU: Counters vs. Stack', 'كيف تُنفَّذ LRU بدقة: العدادات مقابل المكدس'),
      t(
        'Exact LRU needs hardware assistance to record recency on **every single memory reference** — not just on page faults.',
        'تحتاج LRU الدقيقة إلى دعم عتادي لتحديث ترتيب الاستخدام عند **كل وصول للذاكرة** وليس فقط عند الـ page fault.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Counter Implementation', icon: 'clock', tone: 'cyan', tagline: t('Time-of-use field per PTE', 'حقل وقت آخر استخدام لكل مدخل') },
      right: { title: 'Stack Implementation', icon: 'layers', tone: 'violet', tagline: t('Doubly linked list with head & tail', 'قائمة مرتبطة مزدوجة برأس وذيل') },
      rows: [
        {
          aspect: t('On every reference', 'عند كل مرجع'),
          left: t('Copy the logical CPU clock into the page entry’s `time-of-use` field (requires an extra memory write and clock overflow handling).', 'يُنسخ عداد الساعة في حقل `time-of-use` داخل جدول الصفحات (يتطلب كتابة إضافية ومعالجة طفح العداد).'),
          right: t('Remove the referenced page from the middle and move it to the **top** (MRU) — **6 pointer changes** in the worst case.', 'تُزال الصفحة من موقعها وتُنقَل إلى **القمة** (`MRU`) — ويتطلب ذلك **تعديل 6 مؤشرات** في أسوأ حالة.'),
        },
        {
          aspect: t('On replacement (fault)', 'عند اختيار الضحية'),
          left: t('Must **search the entire page table** to find the smallest `time-of-use` value.', 'يجب **البحث في جدول الصفحات بالكامل** لإيجاد أصغر قيمة `time-of-use`.'),
          right: t('**No search needed!** The LRU victim is always waiting at the **bottom (tail)** of the stack.', '**لا حاجة لأي بحث!** الصفحة الضحية (`LRU`) تكون دائمًا جاهزة في **قاع (`tail`)** المكدس.'),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Valid bit** tells if a page is in RAM; **dirty (modify) bit** tells if it was modified so clean victims skip disk writes.', 'بت **`Valid`** يحدّد وجود الصفحة في RAM؛ وبت **`Dirty`** يحدّد تعديلها لتجنّب كتابة النظيف للقرص.'),
        t('Always distinguish **Page Faults** from **Page Replacements** (`Replacements = Faults − Initial Empty Frames`).', 'فرّق دائمًا بين **Page Faults** و **Page Replacements** (`Replacements = Faults − k` بعد طرح الإطارات الفارغة الأولى).'),
        t('**FIFO** is simplest but suffers **Belady’s Anomaly**; **OPT** is the unimplementable lower-bound benchmark; **LRU** is strong and Belady-free but expensive to implement exactly.', '**FIFO** أبسط لكنها تعاني من **Belady**؛ و **OPT** معيار نظري؛ و **LRU** قوية وخالية من Belady لكن تنفيذها الدقيق مكلف.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Modify (Dirty) bit', definition: t('Page-table bit set when a page is written; only dirty victims are written back to disk on replacement.', 'بت في جدول الصفحات يُضبط عند الكتابة، ولا يُكتب للقرص عند الاستبدال إلا الصفحات المعدَّلة فقط.') },
    { term: 'Victim frame', definition: t('An occupied physical frame chosen by the page-replacement algorithm to be evicted when no free frame exists.', 'إطار مشغول تختاره خوارزمية الاستبدال لإخلائه عند عدم توفر إطار فارغ.') },
    { term: 'Reference string', definition: t('Sequence of page numbers referenced by a process used to evaluate page-replacement algorithms.', 'تسلسل أرقام الصفحات المطلوبة من العملية لتقييم خوارزميات الاستبدال.') },
    { term: 'Page replacement vs. Page fault', definition: t('A fault loads any missing page; a replacement occurs only when a fault must evict an already-occupied frame (`Faults − Initial Empty Frames`).', 'الخطأ يحمّل أي صفحة غائبة، بينما الاستبدال يحدث فقط عند طرد صفحة موجودة بالفعل.') },
    { term: 'Belady’s Anomaly', definition: t('Paradoxical behavior (seen in FIFO and Second-Chance) where increasing allocated frames can increase the number of page faults.', 'ظاهرة مفارِقة (تحدث في FIFO و Second-Chance) حيث قد تؤدي زيادة الإطارات إلى زيادة أخطاء الصفحات.') },
    { term: 'Optimal (OPT) replacement', definition: t('Replaces the page that will not be used for the longest period in the future; lowest fault rate, used only as a benchmark.', 'استبدال الصفحة الأبعد استخدامًا في المستقبل؛ أقل أخطاء ممكنة وتُستخدم كمعيار قياس فقط.') },
    { term: 'LRU replacement', definition: t('Replaces the page that has not been used for the longest period in the past; never suffers Belady’s anomaly.', 'استبدال الصفحة التي لم تُستخدم لأطول فترة في الماضي؛ لا تعاني من ظاهرة Belady.') },
  ],
}
