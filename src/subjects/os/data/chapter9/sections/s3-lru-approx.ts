import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section3LruApprox: Section = {
  id: 'c9-lru-approx',
  chapterId: 'chapter-9',
  order: 3,
  kicker: 'Lesson 03',
  title: 'LRU Approximations (Clock / Second-Chance), Counting & Buffering',
  shortTitle: 'Clock, Ranking & Buffering',
  estimatedMinutes: 15,
  quizId: 'quiz-c9-lru-approx',
  summary: t(
    'Exact LRU requires expensive per-reference hardware, so real operating systems approximate it using a single reference bit — powering Second-Chance (Clock), 4-class Enhanced Second-Chance, counting variants, and page buffering.',
    'تنفيذ LRU الدقيق مكلف عتاديًا عند كل وصول، لذلك تقرّبها أنظمة التشغيل ببت مرجع واحد (**Reference Bit**) — وهو أساس خوارزمية **Second-Chance (Clock)**، و **Enhanced Second-Chance** ذات الفئات الأربع، وخوارزميات العدّ، وتقنيات **Page Buffering**.',
  ),
  tldr: t(
    '**Second-Chance (Clock)** is FIFO + a **reference bit** in a **circular queue**: if `ref = 1`, clear to `0`, **leave the page in memory**, and advance the pointer; if `ref = 0`, replace it. **Enhanced Second-Chance** combines `(reference, modify)` in concert into 4 priority classes: `(0,0) < (0,1) < (1,0) < (1,1)`. **Master fault-rate ranking (best → worst):** `Optimal → LRU → Second-Chance → FIFO` — and **BOTH FIFO & Second-Chance suffer Belady’s Anomaly** (OPT & LRU do not).',
    'تعمل **Second-Chance (Clock)** كـ FIFO مع **reference bit** في **طابور دائري**: عند `ref = 1` تصفره إلى `0` و**تبقي الصفحة في الذاكرة** وتتحرك للتالية؛ وعند `ref = 0` تستبدلها. أما **Enhanced Second-Chance** فتدمج `(reference, modify)` في 4 فئات أولوية `(0,0) < (0,1) < (1,0) < (1,1)`. **الترتيب من الأفضل للأسوأ:** `Optimal → LRU → Second-Chance → FIFO` — و**كلٌّ من FIFO و Second-Chance** يعاني من **Belady’s Anomaly**.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Most CPUs do not provide full LRU counter or stack hardware — they provide just one **reference bit** per page (initially `0`, automatically set to `1` by hardware whenever the page is referenced). That single bit is enough to approximate LRU cleanly.',
        'معظم المعالجات لا توفّر عتادًا كاملًا للـ LRU، بل تكتفي ببت واحد لكل صفحة يُسمى **Reference Bit** (يبدأ `0` ويضبطه العتاد تلقائيًا إلى `1` عند أي مرجع). هذا البت الوحيد يكفي لتقريب LRU بكفاءة عالية.',
      ),
    },

    part(
      t('Second-Chance (Clock) & Enhanced Second-Chance', 'خوارزمية Second-Chance (Clock) ونسختها المحسَّنة'),
      t(
        'Because a raw reference bit cannot tell *which* referenced page was touched more recently, **Second-Chance** combines FIFO order with the reference bit inside a **circular queue** (the **Clock** algorithm).',
        'لأن الـ reference bit وحده لا يميّز ترتيب الصفحات المستخدمة، تدمج **Second-Chance** ترتيب FIFO مع الـ reference bit في **طابور دائري (`circular buffer`)** يُعرف بخوارزمية **Clock**.',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'refresh',
          tone: 'cyan',
          title: 'Second-Chance (Clock) Rule',
          body: t(
            'Inspect the frame at the **clock pointer** in a circular buffer:\n• If **`ref = 0`** → **replace** this page immediately and advance pointer.\n• If **`ref = 1`** → give it a second chance: **leave the page in memory**, set **`ref = 0`**, and advance to the next frame.\n*(Degenerates to pure FIFO if all bits are `1`.)*',
            'يفحص مؤشر الساعة الإطار الحالي في الحلقة الدائرية:\n• إذا كان **`ref = 0`** ← **استبدل** الصفحة فورًا وحرّك المؤشر.\n• إذا كان **`ref = 1`** ← امنحها فرصة ثانية: **أبقِها في الذاكرة**، صفّر **`ref = 0`**، وانتقل للتالي.',
          ),
          chips: ['Circular buffer (Clock)', 'ref=1 → set 0 & keep', 'ref=0 → evict'],
        },
        {
          icon: 'layers',
          tone: 'violet',
          title: 'Enhanced Second-Chance `(ref, mod)`',
          body: t(
            'Uses the **reference bit and modify (dirty) bit in concert** as an ordered pair `(ref, mod)`, replacing the first page in the **lowest non-empty class** to prefer clean pages that avoid disk write-outs:\n1. `(0, 0)` — best victim (unused & clean)\n2. `(0, 1)` — unused but dirty (needs write-out)\n3. `(1, 0)` — recently used & clean\n4. `(1, 1)` — worst victim (recently used & dirty)',
            'تستخدم **بت المرجع وبت التعديل معًا** كزوج مرتب `(ref, mod)` وتستبدل أول صفحة في **أدنى فئة غير فارغة** لتفضيل الصفحات النظيفة:\n1. `(0, 0)` — أفضل ضحية (غير مستخدمة ونظيفة)\n2. `(0, 1)` — غير مستخدمة لكنها معدَّلة\n3. `(1, 0)` — مستخدمة حديثًا ونظيفة\n4. `(1, 1)` — أسوأ ضحية (مستخدمة ومعدَّلة)',
          ),
          chips: ['(ref, mod) in concert', '(0,0) < (0,1) < (1,0) < (1,1)'],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'clock-second-chance',
      title: t('Interactive Clock (Second-Chance) hand & Enhanced (ref, mod) victim selector', 'محاكي مؤشر الساعة (Clock) ومصنّف الفئات الأربع (Enhanced Second-Chance)'),
    },

    part(
      t('Master Algorithm Comparison: Ranking & Belady’s Anomaly', 'المقارنة الشاملة: الترتيب حسب الأداء وظاهرة Belady'),
      t(
        'Compare all four classic replacement algorithms side-by-side by page-fault rate and stack-property immunity to Belady’s Anomaly.',
        'قارن الخوارزميات الأربع الأساسية جنبًا إلى جنب من حيث معدل أخطاء الصفحات ومدى تأثرها بظاهرة Belady.',
      ),
    ),
    {
      kind: 'table',
      caption: t('Fault-rate ranking ("perfect" → "bad") and Belady’s Anomaly membership', 'ترتيب الخوارزميات من الأفضل للأسوأ وموقف كلٍّ منها من ظاهرة Belady'),
      headers: [
        t('Rank', 'الترتيب'),
        t('Algorithm', 'الخوارزمية'),
        t('Selection Rule', 'قاعدة الاختيار'),
        t('Belady’s Anomaly?', 'تصاب بـ Belady؟'),
      ],
      rows: [
        [t('**1 (Best)**', '**1 (الأفضل)**'), t('**Optimal (OPT)**', '**Optimal**'), t('Longest time until next future use', 'أطول فترة حتى الاستخدام القادم'), t('**No** (stack algorithm)', '**لا** (خوارزمية stack)')],
        [t('**2**', '**2**'), t('**LRU**', '**LRU**'), t('Longest time since last past use', 'أطول فترة منذ آخر استخدام'), t('**No** (stack algorithm)', '**لا** (خوارزمية stack)')],
        [t('**3**', '**3**'), t('**Second-Chance (Clock)**', '**Second-Chance (Clock)**'), t('FIFO + 1-bit reference check', 'FIFO + فحص reference bit'), t('**Yes** (not a stack algorithm)', '**نعم** (ليست خوارزمية stack)')],
        [t('**4 (Worst)**', '**4 (الأسوأ)**'), t('**FIFO**', '**FIFO**'), t('Oldest loaded page in memory', 'أقدم صفحة دخلت الذاكرة'), t('**Yes** (`3f=9 → 4f=10`)', '**نعم** (`3f=9 → 4f=10`)')],
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Subtle Proof Point: Second-Chance ALSO Suffers Belady’s Anomaly!', 'تفصيلة دقيقة: Second-Chance (Clock) تعاني أيضًا من Belady’s Anomaly!'),
      body: t(
        'Students often remember only FIFO, yet **both FIFO and Second-Chance (Clock)** suffer from Belady’s Anomaly because neither satisfies the stack inclusion property. Only **Optimal** and **LRU** are guaranteed immune.',
        'كثير من الطلاب يذكرون FIFO فقط وينسون أن **كلًا من FIFO و Second-Chance (Clock)** يعاني من Belady’s Anomaly، بينما **Optimal** و **LRU** فقط محصّنتان ضدها تمامًا.',
      ),
    },

    part(
      t('Counting Algorithms (LFU / MFU) & Page-Buffering', 'خوارزميات العدّ (LFU / MFU) وتقنيات الـ Page Buffering'),
      t(
        'Two supplemental families round out real-world replacement design: frequency counters (rarely used) and free-frame buffering (widely paired with Clock/LRU).',
        'تُكمّل مجموعتان إضافيتان تصميم الاستبدال: خوارزميات العدّ (نادرًا ما تُستخدم عمليًا) وتقنيات الـ Page Buffering (تُضاف فوق الخوارزمية الأساسية).',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'scale',
          tone: 'amber',
          title: 'Counting Algorithms: LFU vs. MFU',
          body: t(
            'Maintain a reference count per page (uncommon & poor OPT approximation):\n• **LFU (Least Frequently Used):** replaces page with **smallest count** (flaw: heavily used startup pages linger forever unless counts decay).\n• **MFU (Most Frequently Used):** replaces page with **largest count** (assumes smallest-count page was just loaded and has yet to be used).',
            'تحتفظ بعدّاد مراجع لكل صفحة (غير شائعة):\n• **LFU:** تطرد الصفحة ذات **أقل عدد مراجع** (عيبها بقاء صفحات البداية الكثيفة طويلًا).\n• **MFU:** تطرد الصفحة ذات **أكبر عدد مراجع** (بافتراض أن الأقل عدًّا حُمِّلت للتو ولم تُستخدم بعد).',
          ),
          chips: ['LFU = smallest count', 'MFU = largest count'],
        },
        {
          icon: 'database',
          tone: 'teal',
          title: 'Page-Buffering (3 Add-On Optimizations)',
          body: t(
            'Used *in addition* to a replacement algorithm:\n1. Keep a **pool of free frames** so incoming pages load immediately before victim write-out finishes.\n2. Keep a **list of modified pages** and flush them to disk whenever the paging device is idle.\n3. Keep **free-frame contents undamaged** with page IDs so a prematurely evicted page can be reclaimed without disk I/O.',
            'تُضاف فوق خوارزمية الاستبدال الأساسية:\n1. الاحتفاظ بـ **مجمّع إطارات حرة** لتحميل الصفحة فورًا دون انتظار كتابة الضحية.\n2. الاحتفاظ بـ **قائمة صفحات معدَّلة** تُكتب للقرص عند خموله.\n3. إبقاء محتوى الإطارات الحرة **دون مسح** لاستعادتها فورًا إن طُلبت مجددًا قبل إعادة استخدامها.',
          ),
          chips: ['Free-frame pool', 'Idle dirty flush', 'Reclaim undamaged frames'],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Second-Chance (Clock)** approximates LRU in a **circular buffer** using a reference bit (`ref = 1 → set 0 & keep`; `ref = 0 → evict`).', 'تقرّب **Second-Chance (Clock)** خوارزمية LRU عبر **طابور دائري** وبت مرجع: عند `ref = 1` صفّره وأبقِها، وعند `ref = 0` استبدلها.'),
        t('**Enhanced Second-Chance** pairs `(reference, modify)` in concert: `(0,0) < (0,1) < (1,0) < (1,1)`.', 'تستخدم **Enhanced Second-Chance** الزوج `(reference, modify)` معًا بالترتيب `(0,0) < (0,1) < (1,0) < (1,1)`.'),
        t('Fault-rate ranking: **`Optimal → LRU → Second-Chance → FIFO`**. Belady’s Anomaly affects **FIFO & Second-Chance** only.', 'ترتيب الأداء: **`Optimal → LRU → Second-Chance → FIFO`**؛ وتُصاب **FIFO و Second-Chance** بـ Belady’s Anomaly.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Reference bit', definition: t('Hardware bit per page table entry set to `1` whenever the page is referenced; foundation of LRU approximation.', 'بت عتادي في جدول الصفحات يُضبط إلى `1` عند كل مرجع للصفحة وهو أساس تقريب LRU.') },
    { term: 'Second-Chance (Clock) algorithm', definition: t('Circular-buffer FIFO replacement enhanced with a reference bit: `ref=1` clears to `0` and stays resident; `ref=0` is replaced.', 'خوارزمية FIFO في طابور دائري مع بت مرجع: `1` يُصفَّر وتبقى الصفحة، و`0` تُستبدل.') },
    { term: 'Enhanced Second-Chance', definition: t('Improves Clock by using `(reference, modify)` bits in concert across 4 priority classes `(0,0) < (0,1) < (1,0) < (1,1)`.', 'تطوير لـ Clock يجمع بتّي المرجع والتعديل معًا في 4 فئات أولوية.') },
    { term: 'LFU / MFU', definition: t('Counting algorithms replacing the page with the smallest (LFU) or largest (MFU) reference count.', 'خوارزميات عدّ تطرد الصفحة ذات أقل عدد مراجع (`LFU`) أو أكبر عدد مراجع (`MFU`).') },
    { term: 'Page buffering', definition: t('Keeping a pool of free frames, flushing modified pages during disk idle time, and reclaiming undamaged evicted frames.', 'الاحتفاظ بمجمّع إطارات حرة وكتابة المعدَّل عند خمول القرص وإمكانية استعادة الإطارات غير الممسوحة.') },
  ],
}
