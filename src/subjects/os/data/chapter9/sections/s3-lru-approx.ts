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
  summary: t('Exact LRU requires expensive per-reference hardware, so real operating systems approximate it using a single reference bit — powering Second-Chance (Clock), 4-class Enhanced Second-Chance, counting variants, and page buffering.', 'الـ LRU بالظبط محتاج hardware غالي مع كل reference، فالـ OS بيقرّبه بـ **reference bit** واحدة. ومنها الـ **Second-Chance (Clock)**، والـ **Enhanced Second-Chance** بـ 4 classes، والـ counting algorithms، والـ **page buffering**.'),
  tldr: t('**Second-Chance (Clock)** is FIFO + a **reference bit** in a **circular queue**: if `ref = 1`, clear to `0`, **leave the page in memory**, and advance the pointer; if `ref = 0`, replace it. **Enhanced Second-Chance** combines `(reference, modify)` in concert into 4 priority classes: `(0,0) < (0,1) < (1,0) < (1,1)`. **Master fault-rate ranking (best → worst):** `Optimal → LRU → Second-Chance → FIFO` — and **BOTH FIFO & Second-Chance suffer Belady’s Anomaly** (OPT & LRU do not).', 'الـ **Second-Chance (Clock)** هو FIFO ومعاه **reference bit** في **circular queue**: لو `ref = 1` نخليها `0` و**نسيب الـ page في الـ memory** ونروح للي بعدها، ولو `ref = 0` نطردها. الـ **Enhanced Second-Chance** بيستخدم `(reference, modify)` في 4 classes: `(0,0) < (0,1) < (1,0) < (1,1)`. **الترتيب المتوقع من الأحسن:** `Optimal → LRU → Second-Chance → FIFO`. والـ **FIFO والـ Second-Chance الاتنين** ممكن فيهم **Belady’s Anomaly**.'),
  blocks: [
    {
      kind: 'lead',
      text: t('Most CPUs do not provide full LRU counter or stack hardware — they provide just one **reference bit** per page (initially `0`, automatically set to `1` by hardware whenever the page is referenced). That single bit is enough to approximate LRU cleanly.', 'معظم الـ CPUs مفيهاش hardware كامل للـ LRU. فيه bit واحدة لكل page اسمها **reference bit** (بتبدأ `0` والـ hardware بيخليها `1` مع أي استخدام). والـ bit دي كفاية نقرّب بيها الـ LRU.'),
    },

    part(
      t('Second-Chance (Clock) & Enhanced Second-Chance', 'الـ Second-Chance (Clock) والـ Enhanced Second-Chance'),
      t('Exact LRU is expensive, but most hardware gives us one cheap thing: a **reference bit** that becomes `1` when a page is used. It tells us that the page was used, but not *when*. So combine it with FIFO: put the pages in a circle with a hand like a clock. The hand asks each page: were you used since I last passed? If yes (`1`), you stay but lose your `1`. If no (`0`), you leave. In these examples a new page enters with `ref = 1`.', 'الـ LRU بالظبط غالي، بس معظم الـ hardware بيدّينا حاجة رخيصة: **reference bit** بتبقى `1` لما الـ page تتستخدم. بتقول إنها اتستخدمت، بس مش *إمتى*. فنخلطها بالـ FIFO: حط الـ pages في دايرة وعليها عقرب زي الساعة. العقرب بيسأل كل page: اتستخدمتي من آخر مرة عدّيت عليكي؟ لو أيوه (`1`) تفضل بس الـ `1` بتاعها يتشال. ولو لأ (`0`) تمشي. وفي الأمثلة هنا الـ page الجديدة بتدخل بـ `ref = 1`.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'refresh',
          tone: 'cyan',
          title: 'Second-Chance (Clock) Rule',
          body: t('Inspect the frame at the **clock pointer** in a circular buffer:\n• If **`ref = 0`** → **replace** this page immediately and advance pointer.\n• If **`ref = 1`** → give it a second chance: **leave the page in memory**, set **`ref = 0`**, and advance to the next frame.\n*(Degenerates to pure FIFO if all bits are `1`.)*', 'بص على الـ frame اللي عليه العقرب:\n• لو **`ref = 0`** ← **اطرد** الـ page دي وحرّك العقرب.\n• لو **`ref = 1`** ← اديها فرصة تانية: **سيبها في الـ memory**، وخلّي **`ref = 0`**، وروح للي بعدها.'),
          chips: ['Circular buffer (Clock)', 'ref=1 → set 0 & keep', 'ref=0 → evict'],
        },
        {
          icon: 'layers',
          tone: 'violet',
          title: 'Enhanced Second-Chance `(ref, mod)`',
          body: t('Uses the **reference bit and modify (dirty) bit in concert** as an ordered pair `(ref, mod)`, replacing the first page in the **lowest non-empty class** to prefer clean pages that avoid disk write-outs:\n1. `(0, 0)` — best victim (unused & clean)\n2. `(0, 1)` — unused but dirty (needs write-out)\n3. `(1, 0)` — recently used & clean\n4. `(1, 1)` — worst victim (recently used & dirty)', 'بيستخدم **الـ reference bit والـ modify bit مع بعض** `(ref, mod)`، وبيطرد أول page في **أقل class فيه حد**، عشان نفضّل الـ clean ومنكتبش على الـ disk:\n1. `(0, 0)`: أحسن victim (متستخدمتش و clean)\n2. `(0, 1)`: متستخدمتش بس dirty (لازم تتكتب)\n3. `(1, 0)`: اتستخدمت قريب و clean\n4. `(1, 1)`: أسوأ victim (اتستخدمت و dirty)'),
          chips: ['(ref, mod) in concert', '(0,0) < (0,1) < (1,0) < (1,1)'],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'clock-second-chance',
      title: t('Interactive Clock (Second-Chance) hand & Enhanced (ref, mod) victim selector', 'جرّب الـ Clock والـ 4 classes'),
    },

    part(
      t('Master Algorithm Comparison: Ranking & Belady’s Anomaly', 'مقارنة الـ algorithms: الترتيب و Belady’s Anomaly'),
      t('You now know four algorithms, so put them in order. This is the order we **expect** on normal programs, not a rule for every string: only Optimal is guaranteed to be first. The second question is Belady’s Anomaly: can more frames give more faults? In a **stack algorithm** (Optimal and LRU) the pages kept with 3 frames are always among those kept with 4, so it cannot happen.', 'دلوقتي معاك 4 algorithms، فخلينا نرتبهم. ده الترتيب **المتوقع** مع البرامج العادية، مش قاعدة لكل string: الـ Optimal بس هو اللي مضمون الأول. والسؤال التاني عن الـ Belady’s Anomaly: ممكن frames أكتر تعمل faults أكتر؟ في الـ **stack algorithm** (Optimal و LRU) الـ pages اللي موجودة مع 3 frames دايمًا موجودة مع 4، فمستحيل يحصل.'),
    ),
    {
      kind: 'table',
      caption: t('Expected fault-rate ranking ("perfect" → "bad") and Belady’s Anomaly membership', 'الترتيب المتوقع من الأحسن للأسوأ، ومين فيه Belady’s Anomaly'),
      headers: [
        t('Rank', 'الترتيب'),
        t('Algorithm', 'الـ algorithm'),
        t('Selection Rule', 'بيطرد مين'),
        t('Belady’s Anomaly?', 'فيه Belady؟'),
      ],
      rows: [
        [t('**1 (Best)**', '**1 (الأحسن)**'), t('**Optimal (OPT)**', '**Optimal (OPT)**'), t('Longest time until next future use', 'اللي هنحتاجها بعد أطول وقت'), t('**No** (stack algorithm)', '**لأ** (stack algorithm)')],
        [t('**2**', '**2**'), t('**LRU**', '**LRU**'), t('Longest time since last past use', 'اللي متستخدمتش من أطول وقت'), t('**No** (stack algorithm)', '**لأ** (stack algorithm)')],
        [t('**3**', '**3**'), t('**Second-Chance (Clock)**', '**Second-Chance (Clock)**'), t('FIFO + 1-bit reference check', 'FIFO ومعاه reference bit'), t('**Yes** (not a stack algorithm)', '**أيوه** (مش stack algorithm)')],
        [t('**4 (Worst)**', '**4 (الأسوأ)**'), t('**FIFO**', '**FIFO**'), t('Oldest loaded page in memory', 'أقدم page دخلت'), t('**Yes** (`3f=9 → 4f=10`)', '**أيوه** (`3f=9 → 4f=10`)')],
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Subtle Proof Point: Second-Chance ALSO Suffers Belady’s Anomaly!', 'خد بالك: الـ Second-Chance (Clock) كمان فيه Belady’s Anomaly!'),
      body: t('Students often remember only FIFO, yet **both FIFO and Second-Chance (Clock)** suffer from Belady’s Anomaly because neither satisfies the stack inclusion property. Only **Optimal** and **LRU** are guaranteed immune.', 'ناس كتير بتفتكر الـ FIFO بس وبتنسى إن **الـ FIFO والـ Second-Chance (Clock) الاتنين** ممكن فيهم Belady’s Anomaly. اللي مفيهمش هما **Optimal** و **LRU** بس.'),
    },

    part(
      t('Counting Algorithms (LFU / MFU) & Page-Buffering', 'الـ counting algorithms (LFU / MFU) والـ page buffering'),
      t('Two more ideas complete the picture. The first is to **count** how many times each page was used instead of asking when; it is rarely used in practice. The second does not choose the victim at all: **page buffering** keeps a few frames ready in advance, so the process does not have to wait while the victim is written to the disk.', 'فيه فكرتين كمان. الأولى إننا **نعدّ** كل page اتستخدمت كام مرة بدل ما نسأل إمتى، ودي نادرًا ما بتتستخدم. والتانية مش بتختار الـ victim أصلًا: الـ **page buffering** بيخلّي شوية frames جاهزين من الأول، فالـ process متستناش لحد ما الـ victim تتكتب على الـ disk.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'scale',
          tone: 'amber',
          title: 'Counting Algorithms: LFU vs. MFU',
          body: t('Maintain a reference count per page (uncommon & poor OPT approximation):\n• **LFU (Least Frequently Used):** replaces page with **smallest count** (flaw: heavily used startup pages linger forever unless counts decay).\n• **MFU (Most Frequently Used):** replaces page with **largest count** (assumes smallest-count page was just loaded and has yet to be used).', 'counter لكل page (مش منتشرين):\n• **LFU:** بيطرد **أقل عدد استخدام** (عيبه إن page اتستخدمت كتير في الأول ممكن تفضل من غير لازمة).\n• **MFU:** بيطرد **أكبر عدد استخدام** (على أساس إن اللي عددها قليل لسه داخلة وهنحتاجها).'),
          chips: ['LFU = smallest count', 'MFU = largest count'],
        },
        {
          icon: 'database',
          tone: 'teal',
          title: 'Page-Buffering (3 Add-On Optimizations)',
          body: t('Used *in addition* to a replacement algorithm:\n1. Keep a **pool of free frames** so incoming pages load immediately before victim write-out finishes.\n2. Keep a **list of modified pages** and flush them to disk whenever the paging device is idle.\n3. Keep **free-frame contents undamaged** with page IDs so a prematurely evicted page can be reclaimed without disk I/O.', 'بنزوّدها على أي replacement algorithm:\n1. **free frames جاهزين** عشان الـ page تتحمّل على طول من غير ما نستنى الـ victim تتكتب.\n2. **ليستة modified pages** نكتبها على الـ disk لما يفضى.\n3. نسيب محتوى الـ free frames **من غير ما نمسحه**، فلو الـ page اتطلبت تاني قبل ما الـ frame يتستخدم نرجّعها على طول.'),
          chips: ['Free-frame pool', 'Idle dirty flush', 'Reclaim undamaged frames'],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Second-Chance (Clock)** approximates LRU in a **circular buffer** using a reference bit (`ref = 1 → set 0 & keep`; `ref = 0 → evict`).', 'الـ **Second-Chance (Clock)** بيقرّب الـ LRU بـ **circular queue** و reference bit: `1` ← خليها `0` وسيبها، و `0` ← اطردها.'),
        t('**Enhanced Second-Chance** pairs `(reference, modify)` in concert: `(0,0) < (0,1) < (1,0) < (1,1)`.', 'الـ **Enhanced Second-Chance** بيستخدم `(reference, modify)` مع بعض: `(0,0) < (0,1) < (1,0) < (1,1)`.'),
        t('Expected fault-rate ranking: **`Optimal → LRU → Second-Chance → FIFO`**. Belady’s Anomaly affects **FIFO & Second-Chance** only.', 'الترتيب المتوقع: **`Optimal → LRU → Second-Chance → FIFO`**. والـ Belady’s Anomaly في الـ **FIFO والـ Second-Chance** بس.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Reference bit', definition: t('Hardware bit per page table entry set to `1` whenever the page is referenced; foundation of LRU approximation.', 'bit الـ hardware بيخليها `1` مع كل استخدام للـ page.') },
    { term: 'Second-Chance (Clock) algorithm', definition: t('Circular-buffer FIFO replacement enhanced with a reference bit: `ref=1` clears to `0` and stays resident; `ref=0` is replaced.', 'FIFO في circular queue ومعاه reference bit: الـ `1` تبقى `0` والـ page تفضل، والـ `0` تتطرد.') },
    { term: 'Enhanced Second-Chance', definition: t('Improves Clock by using `(reference, modify)` bits in concert across 4 priority classes `(0,0) < (0,1) < (1,0) < (1,1)`.', 'بيستخدم الـ reference bit والـ modify bit مع بعض في 4 classes.') },
    { term: 'LFU / MFU', definition: t('Counting algorithms replacing the page with the smallest (LFU) or largest (MFU) reference count.', 'الـ LFU بيطرد أقل عدد استخدام، والـ MFU أكبر عدد.') },
    { term: 'Page buffering', definition: t('Keeping a pool of free frames, flushing modified pages during disk idle time, and reclaiming undamaged evicted frames.', 'free frames جاهزة، وكتابة الـ modified pages لما الـ disk يفضى، وممكن نرجّع page لسه محتواها موجود.') },
  ],
}
