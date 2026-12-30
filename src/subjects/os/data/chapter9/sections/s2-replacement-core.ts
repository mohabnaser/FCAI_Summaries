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
    'Master the #1 skill of Virtual Memory: tracing FIFO, LRU, and Optimal step by step, separating Page Faults from Page Replacements, proving Belady’s Anomaly, and using the Dirty Bit to skip useless disk writes.',
    'أتقن أهم مهارة في الشابتر: تتبّع **FIFO و LRU و Optimal** خطوة بخطوة بسهولة، الفرق الحاسم بين **Page Faults** و **Page Replacements**، فهم **Belady’s Anomaly**، ودور الـ **Dirty Bit** في توفير الكتابة على الـ disk.',
  ),
  tldr: t(
    'All replacement algorithms follow one table method — only the **victim rule** changes: **FIFO** = oldest arrival (hits change nothing; suffers **Belady’s Anomaly**: `3f=9 → 4f=10`); **LRU** = look **LEFT** for farthest last use (hits refresh!; NO Belady); **Optimal (OPT)** = look **RIGHT** for farthest future use (guaranteed lowest faults; benchmark only; NO Belady). **Golden count rule:** **`Page Replacements = Page Faults − Initial Empty Frames`**. **Dirty (modify) bit** skips disk write-backs for clean victims.',
    'كل الـ algorithms بتتحل بنفس الجدول — الفرق بس في **قاعدة اختيار الـ Victim**: **FIFO** = الأقدم دخولًا (الـ hit مبيغيّرش حاجة؛ فيه **Belady**: `3f=9 ← 4f=10`)؛ **LRU** = بص **شمال** على الأقدم استخدامًا (الـ hit بيجدّدها!؛ مفيش Belady)؛ **Optimal** = بص **يمين** على الأبعد مستقبلًا (الأقل دايمًا؛ للمقارنة بس؛ مفيش Belady). **قاعدة العدد:** **`Replacements = Faults − k`** (الـ `k` الفاضية في الأول). والـ **Dirty Bit** بيمنع كتابة الـ clean victim على الـ disk.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Picture **3 spots on your desk** and **7 textbooks** you need in order. Once all 3 spots are full and you need a 4th book, one book must go back to the shelf (the **victim**). Which one? The one you put down **first** (**FIFO**), the one you haven’t opened **longest** (**LRU**), or the one you won’t need for the **longest time ahead** (**Optimal**)?',
        'تخيّل عندك **3 أماكن بس على مكتبك** ومحتاج **7 كتب** بالترتيب. أول ما الـ 3 أماكن يتمِلوا وتحتاج كتاب رابع، لازم ترجّع كتاب للرف (**victim**). هترجّع أنهي؟ اللي جبته **الأول** (**FIFO**)، ولا اللي بقالك كتير **مفتحتوش** (**LRU**)، ولا اللي **مش هتحتاجه قدام** لأطول وقت (**Optimal**)? دي كل فكرة الـ **Page Replacement**!',
      ),
    },

    part(
      t('1 · One Universal Method + The 3 Victim Rules (FIFO, LRU, OPT)', '1 · طريقة حل واحدة للكل + قواعد اختيار الـ Victim التلاتة'),
      t(
        'Given a **reference string** (sequence of requested page numbers) and `k` frames: **(1)** Fill empty frames first (each fill is a **Fault**, NOT a replacement). **(2)** If the requested page is already in a frame, it’s a **Hit**. **(3)** If it’s missing and all frames are full, it’s a **Fault + Replacement** — pick the victim using one single line:',
        'لما يديك **reference string** (ترتيب الـ pages المطلوبة) و `k` frames: **(1)** املا الـ frames الفاضية الأول (كل واحدة = **Fault** بس مش replacement). **(2)** لو الـ page موجودة أصلًا ← **Hit**. **(3)** لو مش موجودة وكله مليان ← **Fault + Replacement**، واختار الـ victim بالقاعدة دي:',
      ),
    ),
    {
      kind: 'table',
      caption: t(
        'Compare only 3 rules — always verify Hits + Faults = Total References! Optimal tie-breaker: if two pages in RAM never appear again, evict either (by convention, oldest/FIFO) — total faults stay identical.',
        'احفظ الـ 3 قواعد دول بس — واتأكد دايمًا إن Hits + Faults = طول الـ string! وفي الـ Optimal: لو صفحتين في الـ RAM مش هيظهروا تاني خالص، اطرد أي واحدة فيهم (الأقدم مثلًا) — إجمالي الـ faults مش هيتغير.',
      ),
      headers: [
        t('Algorithm', 'الطريقة'),
        t('Who gets evicted (Victim)?', 'نطرد مين (Victim)؟'),
        t('What happens on a HIT?', 'لو حصل HIT؟'),
        t('Belady’s Anomaly?', 'فيه Belady؟'),
      ],
      rows: [
        [
          t('**FIFO**', '**FIFO**'),
          t('**Oldest arrival** in RAM (ignore how often it was used)', '**أقدم page دخلت** الـ RAM (ميبصش اتستخدمت تاني ولا لأ)'),
          t('**Nothing changes** (keeps original entry order!)', '**ولا حاجة تتغير** (ترتيب الدخول ثابت!)'),
          t('**Yes!** (`3f=9 → 4f=10`)', '**أيوه!** (`3f=9 ← 4f=10`)'),
        ],
        [
          t('**LRU**', '**LRU**'),
          t('Look **LEFT**: page whose **last use** is farthest in the past', 'بص **شمال (اللي فات)**: أبعد page متستخدمتش'),
          t('**Refreshes!** Page becomes Most Recently Used', '**بتتجدّد فورًا!** تبقى أحدث page اتستخدمت'),
          t('**No** (stack algorithm)', '**لأ** (stack algorithm)'),
        ],
        [
          t('**Optimal (OPT)**', '**Optimal (OPT)**'),
          t('Look **RIGHT**: page whose **next use** is farthest away (or **never returns**!)', 'بص **يمين (اللي جاي)**: أبعد page هنحتاجها (أو **مش هتيجي تاني**!)'),
          t('**Nothing changes**', '**ولا حاجة تتغير**'),
          t('**No** (guaranteed lowest faults!)', '**لأ** (أقل faults مضمونة — للمقارنة بس)'),
        ],
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Page Faults vs. Page Replacements — Never Confuse Them!', 'القاعدة الذهبية: Page Faults غير Page Replacements!'),
      body: t(
        'Loading the first unique pages into **empty frames** causes **Page Faults** (disk reads), NOT **Page Replacements** (nobody was evicted!). Once all `k` frames are full, every fault evicts a resident victim:\n• **`Page Replacements = Page Faults − Initial Empty Frames Filled`**\n• Example (`3` empty frames, `FIFO`): **`15` Page Faults** → **`15 − 3 = 12` Page Replacements**!\n• **Fast self-check:** `Hits + Page Faults` MUST always equal the length of the reference string.',
        'ملء الـ frames **الفاضية في الأول** بيتحسب **Page Faults** (جبناها من الـ disk)، بس **مش Page Replacements** (محدش اتطرد!). بعد ما الـ `k` frames يتملوا، كل fault بيطرد page:\n• **`Page Replacements = Page Faults − k`** (الـ `k` = عدد الـ frames الفاضية اللي اتملت الأول)\n• مثال (`3` frames فاضية مع `FIFO`): **`15` Page Faults** ← **`15 − 3 = 12` Page Replacements**!\n• **تأكيد سريع:** لازم دايمًا `Hits + Faults` = عدد الأرقام في الـ string.',
      ),
    },

    part(
      t('2 · Step-by-Step Worked Trace: Watch FIFO, LRU & OPT Split!', '2 · تتبّع عملي خطوة بخطوة: شوف لحظة افتراق FIFO و LRU و OPT!'),
      t(
        'Trace the first **10 pivotal steps** of the classic 3-frame string **`7, 0, 1, 2, 0, 3, 0, 4, 2, 3`** (out of 20 references total). Focus on **Step 6** (where LRU beats FIFO) and **Step 8** (where Optimal beats LRU):',
        'تابع أول **10 خطوات حاسمة** من أشهر مثال بـ 3 frames (**`7, 0, 1, 2, 0, 3, 0, 4, 2, 3`** من أصل 20 رقم). ركّز على **خطوة 6** (أول لحظة الـ LRU يكسب فيها FIFO) و**خطوة 8** (أول لحظة الـ OPT يكسب فيها LRU):',
      ),
    ),
    {
      kind: 'trace',
      title: t('Side-by-Side Trace (3 empty frames): 7, 0, 1, 2, 0, 3, 0, 4, 2, 3 …', 'مقارنة خطوة بخطوة (3 frames فاضية): 7, 0, 1, 2, 0, 3, 0, 4, 2, 3 …'),
      headers: [
        t('Step · Ref', 'الخطوة · الرقم'),
        t('FIFO (oldest entry)', 'FIFO (الأقدم دخولًا)'),
        t('LRU (look left)', 'LRU (بص شمال)'),
        t('Optimal (look right)', 'OPT (بص يمين)'),
      ],
      rows: [
        {
          cells: [
            t('`1–3` · `7, 0, 1`', '`1–3` · `7, 0, 1`'),
            t('`[7, 0, 1]` (**3 cold faults**)', '`[7, 0, 1]` (**3 faults** ملء الفاضي)'),
            t('`[7, 0, 1]` (**3 cold faults**)', '`[7, 0, 1]` (**3 faults** ملء الفاضي)'),
            t('`[7, 0, 1]` (**3 cold faults**)', '`[7, 0, 1]` (**3 faults** ملء الفاضي)'),
          ],
        },
        {
          cells: [
            t('`4` · `2`', '`4` · `2`'),
            t('`[2, 0, 1]` **F** (out `7`)', '`[2, 0, 1]` **F** (طرد `7`)'),
            t('`[2, 0, 1]` **F** (out `7`)', '`[2, 0, 1]` **F** (طرد `7`)'),
            t('`[2, 0, 1]` **F** (out `7`: farthest!)', '`[2, 0, 1]` **F** (طرد `7`: الأبعد!)'),
          ],
        },
        {
          cells: [
            t('`5` · `0`', '`5` · `0`'),
            t('`[2, 0, 1]` **HIT** *(order unchanged!)*', '`[2, 0, 1]` **HIT** (الترتيب متغيّرش!)'),
            t('`[2, 0, 1]` **HIT** *(0 is now newest!)*', '`[2, 0, 1]` **HIT** (`0` بقت أحدث واحدة!)'),
            t('`[2, 0, 1]` **HIT**', '`[2, 0, 1]` **HIT**'),
          ],
        },
        {
          cells: [
            t('**`6` · `3` (Split #1!)**', '**`6` · `3` (أول فرق!)**'),
            t('`[2, 3, 1]` **F** (out **`0`** — oldest entry!)', '`[2, 3, 1]` **F** (طرد **`0`** لأنها أقدم دخول!)'),
            t('`[2, 0, 3]` **F** (out **`1`** — step 3!)', '`[2, 0, 3]` **F** (طرد **`1`** — أبعد استخدام!)'),
            t('`[2, 0, 3]` **F** (out **`1`** — farthest!)', '`[2, 0, 3]` **F** (طرد **`1`** — أبعد مستقبلًا!)'),
          ],
          highlight: true,
        },
        {
          cells: [
            t('`7` · `0`', '`7` · `0`'),
            t('`[2, 3, 0]` **F** (just evicted `0`!)', '`[2, 3, 0]` **F** (لسه طارد `0` وندم!)'),
            t('`[2, 0, 3]` **HIT ✓** (`0` was kept!)', '`[2, 0, 3]` **HIT ✓** (`0` لسه موجودة!)'),
            t('`[2, 0, 3]` **HIT ✓**', '`[2, 0, 3]` **HIT ✓**'),
          ],
        },
        {
          cells: [
            t('**`8` · `4` (Split #2!)**', '**`8` · `4` (تاني فرق!)**'),
            t('`[4, 3, 0]` **F** (out `2`)', '`[4, 3, 0]` **F** (طرد `2`)'),
            t('`[4, 0, 3]` **F** (out **`2`** — step 4)', '`[4, 0, 3]` **F** (طرد **`2`** — خطوة 4)'),
            t('`[2, 4, 3]` **F** (out **`0`** → saves `2, 3`!)', '`[2, 4, 3]` **F** (طرد **`0`** ← ساب `2` و `3`!)'),
          ],
          highlight: true,
        },
        {
          cells: [
            t('`9–10` · `2, 3`', '`9–10` · `2, 3`'),
            t('2 faults (`[4, 2, 3]`)', '2 faults (`[4, 2, 3]`)'),
            t('2 faults (`[4, 3, 2]`)', '2 faults (`[4, 3, 2]`)'),
            t('**2 HITS ✓✓** (`[2, 4, 3]`)', '**2 HITS ✓✓** (`[2, 4, 3]`)'),
          ],
        },
        {
          cells: [
            t('**Full 20-ref Total**', '**إجمالي الـ 20 رقم كاملين**'),
            t('**`15` faults** (`12` repl.)', '**`15` faults** (`12` repl.)'),
            t('**`12` faults** (`9` repl.)', '**`12` faults** (`9` repl.)'),
            t('**`9` faults** (`6` repl.)', '**`9` faults** (`6` repl.)'),
          ],
          highlight: true,
        },
      ],
    },
    {
      kind: 'visual',
      id: 'page-replacement-lab',
      title: t('Interactive FIFO / LRU / OPT Simulator (Faults, Replacements & Belady’s Anomaly)', 'جرّب FIFO و LRU و OPT وشوف كل الأرقام والـ Belady’s Anomaly بنفسك'),
    },

    part(
      t('3 · Belady’s Anomaly & Why Stack Algorithms Never Break', '3 · لغز Belady’s Anomaly وليه الـ LRU و OPT محصّنين منه'),
      t(
        'Common sense says: "More RAM frames = fewer (or equal) page faults." Under **FIFO**, common sense breaks — and knowing *why* LRU never breaks takes just one sentence!',
        'المنطق بيقول: «frames أكتر في الـ RAM = page faults أقل (أو زي ما هي)». مع **FIFO** المنطق ده بينكسر — وتفسير ليه **LRU و OPT** عمرهم ما بينكسروا بيتفهم في سطر واحد!',
      ),
    ),
    {
      kind: 'callout',
      tone: 'misconception',
      title: t('Belady’s Anomaly: More Frames → MORE Faults (And a Subtle Ranking Warning!)', 'Belady’s Anomaly: frames أكتر ← faults أكتر (وتنبيه مهم جدًا!)'),
      body: t(
        '• **The classic proof:** On **`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`** (or `A, B, C, D, A, B, E, A, B, C, D, E`), **FIFO with `3` frames** gives **`9` faults**, while **FIFO with `4` frames** jumps to **`10` faults**! (With 4 frames, loading `5` kicks out `1` right before `1, 2` return — causing a domino chain of misses!)\n• **Why LRU & OPT can NEVER suffer Belady (Stack Algorithms):** The `3` most recently used pages are **ALWAYS a subset** of the `4` most recently used pages — so every hit with `n` frames stays a hit with `n + 1` frames!\n• **Watch out:** LRU is *usually* better than FIFO, **not on every single string** — on this exact 3-frame string, **LRU gets `10` faults while FIFO gets `9`**! Only **Optimal** is guaranteed lowest every time; always trace!',
        '• **المثال الأشهر:** على **`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`** (أو `A..E`)، الـ **FIFO بـ `3` frames** يعمل **`9` faults**، لكن بـ **`4` frames** ينط لـ **`10` faults**! (مع 4 frames، دخول `5` بيطرد `1` قبل ما ترجع مباشرة فتبدأ سلسلة faults ورا بعض!)\n• **ليه LRU و OPT مستحيل يحصل فيهم Belady (Stack Algorithms)؟** لأن أحدث `3` pages اتستخدموا **دايمًا جوه** أحدث `4` pages — فمستحيل تزويد frame يضيّع hit كان موجود!\n• **خد بالك:** الـ LRU *غالبًا* أحسن من FIFO بس **مش في كل string** — في نفس المثال ده بـ 3 frames، **LRU جاب `10` و FIFO جاب `9`**! الـ **Optimal** بس هو المضمون الأقل دايمًا؛ فتتبّع بإيدك!',
      ),
    },

    part(
      t('4 · Modify (Dirty) Bit: Skipping Useless Disk Writes', '4 · الـ Dirty Bit: إزاي بنوفّر الكتابة على الـ Disk؟'),
      t(
        'Once you pick a **victim** frame, one smart bit cuts your disk traffic in half — and explains why real CPUs need a cheaper LRU approximation in the next lesson:',
        'أول ما تختار الـ **victim**، في bit ذكية بتوفّر نص شغل الـ disk في ثانية:',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Valid–Invalid Bit', icon: 'check', tone: 'cyan', tagline: t('Is the page currently in RAM?', 'الـ page في الـ RAM دلوقتي؟') },
      right: { title: 'Modify (Dirty) Bit', icon: 'settings', tone: 'amber', tagline: t('Was the page written since load?', 'اتعدّلت بعد ما اتحمّلت؟') },
      rows: [
        {
          aspect: t('Meaning', 'المعنى'),
          left: t('`v` = in RAM; `i` = not in RAM (triggers page fault).', '`v` = في الـ RAM؛ `i` = مش في الـ RAM (تعمل page fault).'),
          right: t('`1` = **dirty** (modified in RAM); `0` = **clean** (matches disk copy).', '`1` = **dirty** (اتعدّلت في الـ RAM)؛ `0` = **clean** (مطابقة لنسخة الـ disk).'),
        },
        {
          aspect: t('Disk cost on eviction', 'تكلفة الطرد على الـ disk'),
          left: t('Evicted victim becomes `i`; new loaded page becomes `v` → restart instruction.', 'الـ victim تبقى `i` والـ page الجديدة `v` ← ونعيد الـ instruction.'),
          right: t('**Clean victim (`0`):** overwrite directly (`8 ms` read only!). **Dirty victim (`1`):** write back first (`16 ms` write + read). Cuts page-transfer overhead dramatically!', '**Clean (`0`):** نكتب فوقها فورًا (`8 ms` قراءة بس!). **Dirty (`1`):** لازم نرجّعها الـ disk الأول (`16 ms` كتابة + قراءة). فبيوفّر وقت نقل ضخم!'),
        },
      ],
      trap: t(
        '**Why approximate LRU next?** Exact LRU needs a timestamp write + full table search (**Counter**) or 6 pointer updates on every memory access (**Stack**) — too costly for hardware, so Lesson 03 uses just **1 reference bit**!',
        '**ليه هنقرّب الـ LRU في الدرس الجاي؟** لأن تنفيذ الـ LRU بالحرف محتاج كتابة وقت وتدوير كامل (**Counter**) أو 6 تعديلات pointers مع كل access (**Stack**) — ففي الدرس 03 بنستخدم **reference bit واحدة** بس!',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('**Victim rules:** **FIFO** = oldest entry (hits ignore); **LRU** = look left (hits refresh!); **OPT** = look right (benchmark).', '**قواعد الـ Victim:** **FIFO** = أقدم دخول؛ **LRU** = بص شمال (والـ hit يجدّد!)؛ **OPT** = بص يمين (للمقارنة بس).'),
        t('**`Page Replacements = Page Faults − Initial Empty Frames`** — always verify `Hits + Faults = string length`.', '**`Replacements = Faults − k`** — واتأكد دايمًا إن `Hits + Faults` = طول الـ string.'),
        t('**Belady’s Anomaly** hits **FIFO** (`3f=9 → 4f=10`), NEVER stack algorithms (**LRU & OPT**).', '**Belady’s Anomaly** في الـ **FIFO** (`3f=9 ← 4f=10`) ومستحيل في الـ stack algorithms (**LRU و OPT**).'),
        t('**Dirty (modify) bit** skips disk write-backs for clean victims (`8 ms` vs `16 ms`).', 'الـ **Dirty Bit** بيوفّر كتابة الـ clean victims على الـ disk (`8 ms` بدل `16 ms`).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Modify (Dirty) bit', definition: t('Page-table bit set when a page is written; only dirty victims are written back to disk on replacement.', 'بت تبقى `1` لما الـ page تتعدل؛ والـ dirty بس اللي بترجع تتكتب على الـ disk.') },
    { term: 'Victim frame', definition: t('An occupied physical frame chosen by the page-replacement algorithm to be evicted when no free frame exists.', 'الـ frame المليان اللي اخترنا نطرد صفحته لما مفيش free frame.') },
    { term: 'Reference string', definition: t('Sequence of page numbers referenced by a process used to evaluate page-replacement algorithms.', 'ترتيب أرقام الـ pages اللي الـ process بتطلبها.') },
    { term: 'Page replacement vs. Page fault', definition: t('A fault loads any missing page; a replacement occurs only when a fault must evict an already-occupied frame (`Faults − Initial Empty Frames`).', 'الـ fault = page مش موجودة؛ الـ replacement = طردنا page قديمة مكانها (`Faults − k`).') },
    { term: 'Belady’s Anomaly', definition: t('Paradoxical behavior (seen in FIFO and Second-Chance) where increasing allocated frames can increase the number of page faults.', 'ظاهرة في FIFO و Second-Chance: تزويد عدد الـ frames ممكن يزوّد عدد الـ page faults.') },
    { term: 'Optimal (OPT) replacement', definition: t('Replaces the page that will not be used for the longest period in the future; lowest fault rate, used only as a benchmark.', 'يطرد الـ page اللي هنحتاجها بعد أطول وقت قدام؛ أقل faults ممكنة (للمقارنة بس).') },
    { term: 'LRU replacement', definition: t('Replaces the page that has not been used for the longest period in the past; never suffers Belady’s anomaly.', 'يطرد الـ page اللي بقالها أطول وقت متستخدمتش؛ مفيهوش Belady.') },
  ],
}
