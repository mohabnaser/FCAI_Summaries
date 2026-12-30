import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section3LruApprox: Section = {
  id: 'c9-lru-approx',
  chapterId: 'chapter-9',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Clock (Second-Chance), Enhanced Clock & Ranking',
  shortTitle: 'Clock & Ranking',
  estimatedMinutes: 14,
  quizId: 'quiz-c9-lru-approx',
  summary: t(
    'Because exact LRU hardware is too expensive, real OSs approximate it with ONE cheap reference bit — powering Second-Chance (Clock), 4-class Enhanced Second-Chance, expected rankings, and Belady’s Anomaly membership.',
    'عشان الـ LRU الحقيقي غالي في الـ hardware، الأنظمة بتقرّبه بـ **reference bit** واحدة رخيصة — وده أساس **Second-Chance (Clock)**، والـ **Enhanced Second-Chance** بـ 4 classes، والترتيب المتوقع ومين فيه Belady’s Anomaly.',
  ),
  tldr: t(
    '**Second-Chance (Clock)** = FIFO in a **circular buffer (queue)** + 1 **reference bit**: `ref = 1` → clear to `0`, **keep in RAM**, advance hand; `ref = 0` → **evict**! (All `1`s → degenerates to FIFO.) **Enhanced Second-Chance** checks `(ref, mod)` in concert: **`(0,0) < (0,1) < (1,0) < (1,1)`** (unused beats clean!). **Expected fault-rate ranking:** **`Optimal`** → **`LRU`** → **`Second-Chance`** → **`FIFO`** — and **BOTH FIFO & Second-Chance suffer Belady’s Anomaly**!',
    'الـ **Second-Chance (Clock)** = FIFO في **circular buffer (queue)** + **reference bit** واحدة: `ref = 1` ← صفّرها لـ `0` و**سيبها في الـ RAM** وحرّك العقرب؛ `ref = 0` ← **اطردها**! (لو كله `1` يتحوّل لـ FIFO عادي.) الـ **Enhanced Second-Chance** بيقارن `(ref, mod)` مع بعض: **`(0,0) < (0,1) < (1,0) < (1,1)`** (عدم الاستخدام أهم من النظافة!). **الترتيب المتوقع:** **`Optimal`** ← **`LRU`** ← **`Second-Chance`** ← **`FIFO`** — والـ **FIFO والـ Second-Chance الاتنين** فيهم **Belady’s Anomaly**!',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Recording an exact timestamp or moving 6 pointers on every single memory access is too costly. So CPUs give us **one cheap bit per page** — the **reference bit** (`0` initially, flipped to `1` by hardware whenever touched). It answers one simple question: *"Was this page touched since the clock hand last passed?"* If yes, give it a **second chance**!',
        'تسجيل وقت أو تعديل 6 pointers مع كل قراءة في الـ RAM غالي جدًا. فالـ CPU بيدّينا **bit واحدة رخيصة لكل page** اسمها **reference bit** (تبدأ `0` والـ hardware يقلبها `1` مع أي استخدام). وبتجاوب سؤال واحد: «الـ page دي اتلمست من آخر مرة العقرب عدّى عليها؟» لو أيوه ← اديها **فرصة تانية**!',
      ),
    },

    part(
      t('1 · Second-Chance (Clock) — Rule & Worked Trace', '1 · الـ Second-Chance (Clock): القاعدة ومثال عملي خطوة بخطوة'),
      t(
        'Arrange the frames in a **circular buffer (queue)** with a **clock hand** pointing to the next candidate. Whenever a fault needs a victim, inspect the frame at the hand (here new pages enter with `ref = 1`):',
        'رصّ الـ frames في **circular buffer (queue)** وعليها **عقرب ساعة** بيشاور على المرشّح الجاي. لما تحتاج victim، بص على الـ frame اللي عليه العقرب (وهنا الـ page الجديدة بتدخل بـ `ref = 1`):',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'refresh',
          tone: 'cyan',
          title: 'If `ref = 1` → Give a Second Chance!',
          body: t(
            'Do **NOT** evict it! Clear **`ref` from `1` → `0`**, **leave the page in RAM**, and move the clock hand to the next frame. (If ALL frames have `ref = 1`, the hand clears every bit in one full sweep and evicts the starting frame → degenerates to pure **FIFO**!)',
            '**متطردهاش!** صفّر **`ref` من `1` إلى `0`**، و**سيبها في الـ RAM**، وحرّك العقرب للي بعدها. (لو **كل الـ frames بـ `1`**، العقرب هيلف يصفّرهم كلهم ويطرد الأولى ← يتحوّل لـ **FIFO** عادي!)',
          ),
          chips: ['ref = 1 → set 0 & KEEP', 'All 1s = FIFO'],
        },
        {
          icon: 'alert',
          tone: 'rose',
          title: 'If `ref = 0` → Evict Immediately!',
          body: t(
            'Nobody touched this page since the last pass — **replace it** with the new page (loaded with `ref = 1`) and advance the clock hand one step forward.',
            'محدش لمس الـ page دي من آخر لفة ← **اطردها فورًا** وحط الجديدة مكانها (بـ `ref = 1`) وحرّك العقرب خطوة لقدام.',
          ),
          chips: ['ref = 0 → EVICT', 'Advance hand'],
        },
      ],
    },
    {
      kind: 'trace',
      title: t('Worked Clock Trace (3 frames): 2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2 → Clock 8 faults vs. FIFO 9!', 'تتبّع عملي للـ Clock (3 frames): شوف إزاي خطوة 11 أنقذت page الـ FIFO كان هيطردها!'),
      headers: [
        t('Steps · Ref', 'الخطوة · الرقم'),
        t('What the Clock hand does', 'العقرب بيعمل إيه؟'),
        t('Frames (page:ref) · Next hand', 'الـ Frames (page:ref) · العقرب الجاي'),
      ],
      rows: [
        {
          cells: [
            t('`1–4` · `2, 3, 2, 1`', '`1–4` · `2, 3, 2, 1`'),
            t('Fill empty frames (`3` faults; step `3` is hit on `2`)', 'ملء الفاضي (`3` faults؛ خطوة `3` كانت hit على `2`)'),
            t('`[2:1, 3:1, 1:1]` · Hand → `F1`', '`[2:1, 3:1, 1:1]` · العقرب عند `F1`'),
          ],
        },
        {
          cells: [
            t('`5` · `5` *(All 1s!)*', '`5` · `5` (كله 1!)'),
            t('All bits `1` → clears all 3 to `0`, wraps to `F1`, evicts `2` (FIFO fallback!)', 'كله `1` ← يصفّر الـ 3 ويرجع لـ `F1` يطرد `2` (زي FIFO!)'),
            t('`[5:1, 3:0, 1:0]` · Hand → `F2`', '`[5:1, 3:0, 1:0]` · العقرب عند `F2`'),
          ],
        },
        {
          cells: [
            t('`6–8` · `2, 4, 5`', '`6–8` · `2, 4, 5`'),
            t('`3:0` evicted by `2`; `1:0` evicted by `4`; `5` is **HIT**', 'طرد `3:0` لـ `2`؛ طرد `1:0` لـ `4`؛ و `5` **HIT**'),
            t('`[5:1, 2:1, 4:1]` · Hand → `F1`', '`[5:1, 2:1, 4:1]` · العقرب عند `F1`'),
          ],
        },
        {
          cells: [
            t('`9–10` · `3, 2`', '`9–10` · `3, 2`'),
            t('`9`: all `1` → evicts `5`; `10`: `2` is **HIT** (`2` flips back to **`1`**!)', '`9`: كله `1` ← طرد `5`؛ `10`: `2` **HIT** (فترجع **`1`**!)'),
            t('`[3:1, 2:1, 4:0]` · Hand → `F2`', '`[3:1, 2:1, 4:0]` · العقرب عند `F2`'),
          ],
        },
        {
          cells: [
            t('**`11` · `5` (The Save!)**', '**`11` · `5` (الإنقاذ!)**'),
            t('Hand hits `2:1` → **clears to `0` & KEEPS `2`!** Moves to `4:0` → **evicts `4`**!', 'العقرب لقى `2:1` ← **صفّرها وسابها!** راح لـ `4:0` ← **طرد `4`**!'),
            t('`[3:1, 2:0, 5:1]` · Hand → `F1`', '`[3:1, 2:0, 5:1]` · العقرب عند `F1`'),
          ],
          highlight: true,
        },
        {
          cells: [
            t('**`12` · `2`**', '**`12` · `2`**'),
            t('**HIT ✓!** (FIFO evicted `2` at step 11 and faulted here → Clock **`8`** vs FIFO **`9`**!)', '**HIT ✓!** (الـ FIFO طرد `2` وعمل fault هنا ← Clock **`8`** قصاد FIFO **`9`**!)'),
            t('`[3:1, 2:1, 5:1]` · Total = **`8` faults**', '`[3:1, 2:1, 5:1]` · الإجمالي = **`8` faults**'),
          ],
          highlight: true,
        },
      ],
    },

    part(
      t('2 · Enhanced Second-Chance (ref, mod) & Master Ranking', '2 · الـ Enhanced Second-Chance (ref, mod) والترتيب العام'),
      t(
        'Ask **two questions in strict order**: **(1) Used recently (`ref`)?** then **(2) Modified/dirty (`mod`)?** Combining both bits **in concert** as `(ref, mod)` gives **4 priority classes** — always evict the first page in the **lowest non-empty class**:',
        'اسأل **سؤالين بالترتيب**: **(1) اتستخدمت قريب (`ref`)؟** وبعدها **(2) اتعدّلت (`mod`)؟** لما ندمج الاتنين مع بعض كزوج **`(ref, mod)`** يطلع 4 classes — دايمًا نطرد أول page من **أقل class فيه حد**:',
      ),
    ),
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Quick 4-Page Test: (0,0) < (0,1) < (1,0) < (1,1)', 'اختبار سريع على 4 صفحات: الترتيب من (0,0) حتى (1,1)'),
      body: t(
        '• **Class 1 `(0, 0)`:** unused & clean — **BEST victim** (no disk write!).\n• **Class 2 `(0, 1)`:** unused & dirty — needs disk write, **still beats `(1, 0)`** because **not being used recently matters more!**\n• **Class 3 `(1, 0)`:** recently used & clean — likely needed again soon.\n• **Class 4 `(1, 1)`:** recently used & dirty — **WORST victim**.\n• **Example:** Among `P1(1,1)`, `P2(1,0)`, `P3(0,1)`, `P4(0,0)` → **`P4(0,0)`** leaves first. If `P4` flips to `(1,0)` → **`P3(0,1)`** leaves next!',
        '• **Class 1 `(0, 0)`:** متستخدمتش و clean — **أحسن victim** (مفيش كتابة على الـ disk!).\n• **Class 2 `(0, 1)`:** متستخدمتش بس dirty — هتتكتب، **ولسه تتطرد قبل `(1, 0)`** لأن **عدم الاستخدام أهم من إنها clean!**\n• **Class 3 `(1, 0)`:** اتستخدمت قريب و clean — غالبًا هنحتاجها تاني.\n• **Class 4 `(1, 1)`:** اتستخدمت و dirty — **أسوأ victim**.\n• **مثال:** بين `P1(1,1)` و `P2(1,0)` و `P3(0,1)` و `P4(0,0)` ← **`P4(0,0)`** تتطرد الأول؛ ولو `P4` بقت `(1,0)` ← **`P3(0,1)`** هي اللي تتطرد!',
      ),
    },
    {
      kind: 'visual',
      id: 'clock-second-chance',
      title: t('Interactive Clock (Second-Chance) hand & Enhanced (ref, mod) victim selector', 'جرّب تحريك عقرب الـ Clock واختيار الـ (ref, mod) بنفسك'),
    },
    {
      kind: 'table',
      caption: t('Expected fault-rate ranking (typical workload: Best → Worst) & Belady’s Anomaly', 'الترتيب المتوقع عادةً من الأحسن للأسوأ — ومين عنده Belady’s Anomaly'),
      headers: [
        t('Expected Rank', 'الترتيب المتوقع'),
        t('Algorithm', 'الطريقة'),
        t('Selection Rule', 'بيطرد مين'),
        t('Belady’s Anomaly?', 'فيه Belady؟'),
      ],
      rows: [
        [t('**1 (Best)**', '**1 (الأحسن)**'), t('**Optimal (OPT)**', '**Optimal (OPT)**'), t('Farthest future use (guaranteed best)', 'الأبعد استخدامًا في المستقبل (مضمون الأول)'), t('**No** (stack algorithm)', '**لأ** (stack algorithm)')],
        [t('**2**', '**2**'), t('**LRU**', '**LRU**'), t('Farthest past use', 'الأبعد استخدامًا في الماضي'), t('**No** (stack algorithm)', '**لأ** (stack algorithm)')],
        [t('**3**', '**3**'), t('**Second-Chance (Clock)**', '**Second-Chance (Clock)**'), t('Circular FIFO + 1-bit reference check', 'FIFO دائري + reference bit'), t('**Yes!** (NOT a stack algo)', '**أيوه!** (مش stack algo)')],
        [t('**4 (Worst)**', '**4 (الأسوأ)**'), t('**FIFO**', '**FIFO**'), t('Oldest loaded page', 'أقدم page دخلت'), t('**Yes!** (`3f=9 → 4f=10`)', '**أيوه!** (`3f=9 ← 4f=10`)')],
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Do Not Miss This: Second-Chance ALSO Suffers Belady’s Anomaly!', 'متنساش دي: الـ Second-Chance (Clock) كمان فيه Belady’s Anomaly!'),
      body: t(
        '• **Both FIFO and Second-Chance (Clock)** can suffer Belady’s Anomaly — only **Optimal** and **LRU** are guaranteed immune.\n• **Quick note on LFU (Least Frequently Used):** a separate counting scheme that evicts the page with the **smallest reference count** (rare in practice; do not confuse with LRU or Clock!).',
        '• **الـ FIFO والـ Second-Chance (Clock) الاتنين** ممكن يحصل فيهم Belady’s Anomaly — اللي محصّنين تمامًا هما **Optimal** و **LRU** بس.\n• **معلومة سريعة عن LFU (Least Frequently Used):** طريقة عدّ منفصلة بتطرد الصفحة ذات **أقل عدد استخدام** (نادرة عمليًا — متلخبطش بينها وبين LRU أو Clock!).',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('**Second-Chance (Clock):** circular FIFO + reference bit (`ref = 1 → set 0 & keep`; `ref = 0 → evict`; all `1`s = FIFO).', '**Second-Chance (Clock):** FIFO دائري + reference bit (`1` ← صفّرها وسيبها؛ `0` ← اطردها؛ كله `1` = FIFO).'),
        t('**Enhanced Second-Chance:** uses `(ref, mod)` in concert → **`(0,0) < (0,1) < (1,0) < (1,1)`**.', '**Enhanced Second-Chance:** `(ref, mod)` مع بعض ← **`(0,0) < (0,1) < (1,0) < (1,1)`**.'),
        t('Expected ranking: **`Optimal`** → **`LRU`** → **`Second-Chance`** → **`FIFO`**; Belady’s Anomaly affects **FIFO & Second-Chance** only.', 'الترتيب المتوقع: **`Optimal`** ← **`LRU`** ← **`Second-Chance`** ← **`FIFO`**؛ و Belady في **FIFO و Second-Chance** بس.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Reference bit', definition: t('Hardware bit per page table entry set to `1` whenever the page is referenced; foundation of LRU approximation.', 'بت الـ hardware بيخليها `1` مع كل استخدام للـ page.') },
    { term: 'Second-Chance (Clock) algorithm', definition: t('Circular-buffer FIFO replacement enhanced with a reference bit: `ref=1` clears to `0` and stays resident; `ref=0` is replaced.', 'FIFO في circular queue ومعاه reference bit: الـ `1` تتصفّر وتفضل، والـ `0` تتطرد.') },
    { term: 'Enhanced Second-Chance', definition: t('Improves Clock by using `(reference, modify)` bits in concert across 4 priority classes `(0,0) < (0,1) < (1,0) < (1,1)`.', 'بيستخدم الـ reference bit والـ modify bit مع بعض في 4 classes.') },
    { term: 'LFU / MFU', definition: t('Counting algorithms replacing the page with the smallest (LFU) or largest (MFU) reference count.', 'الـ LFU يطرد أقل عدد استخدام، والـ MFU يطرد أكبر عدد.') },
    { term: 'Page buffering', definition: t('Keeping a pool of free frames, flushing modified pages during disk idle time, and reclaiming undamaged evicted frames.', 'مخزون free frames جاهز، كتابة الـ dirty وقت فراغ الـ disk، واسترجاع الـ pages قبل ما يتمسح محتواها.') },
  ],
}
