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
  summary: t('When physical RAM has zero free frames left, the OS evicts a victim page to make room — using a modify (dirty) bit to skip clean write-backs and choosing victims via FIFO, Optimal, or Least Recently Used (LRU).', 'لما كل الـ frames تتملي، الـ OS لازم يختار **victim** ويطردها. بنستخدم الـ **dirty bit** عشان منكتبش الـ pages اللي متعدّلتش، و algorithms زي **FIFO** و **Optimal** و **LRU**.'),
  tldr: t('**Valid bit** = in memory vs. **Dirty (modify) bit** = modified (reduces page-transfer overhead by skipping disk write-backs for clean victims). **Critical distinction:** `Page Replacements = Page Faults − Initial Empty Frames`! **FIFO** evicts the oldest loaded page and suffers **Belady’s Anomaly** (more frames → more faults: `3f = 9` vs `4f = 10` on `1,2,3,4,1,2,5,1,2,3,4,5`). **Optimal (OPT)** evicts the page unused longest in the future (benchmark only). **LRU** evicts the least recently used page (Counter = table search; Stack = doubly linked list with 6 pointer updates).', 'الـ **valid bit** بيقول الـ page في الـ RAM ولا لأ، والـ **dirty bit** بيقول اتعدّلت ولا لأ. **فرق مهم:** `Replacements = Faults − k` (الـ `k` هي الـ frames الفاضية في الأول)! الـ **FIFO** بيطرد الأقدم وممكن يحصل فيه **Belady’s Anomaly** (frames أكتر و faults أكتر!). الـ **Optimal** بيطرد اللي هنحتاجها بعد أطول وقت (للمقارنة بس). والـ **LRU** بيطرد اللي متستخدمتش من أطول وقت (بالـ counter، أو بالـ stack بـ 6 pointer changes).'),
  blocks: [
    {
      kind: 'lead',
      text: t('If demand paging keeps loading pages until **no free frame remains**, over-allocation breaks execution unless the page-fault handler can **evict an existing victim page**. Page replacement completes the separation between huge logical virtual memory and finite physical RAM.', 'لو الـ demand paging فضل يحمّل pages لحد ما الـ free frames تخلص، الـ **page replacement** بيختار victim يطردها، وكده مفيش `over-allocation`. وبكده الفصل بين الـ logical memory الكبيرة والـ physical الصغيرة يبقى كامل.'),
    },

    part(
      t('Valid Bit vs. Modify (Dirty) Bit & the 4-Step Replacement Cycle', 'الـ valid bit والـ dirty bit، والـ 4 خطوات بتوع الـ replacement'),
      t('Sometimes a new page is needed but every frame is full. Then we must remove one page, the **victim**. If the victim was changed in RAM, its copy on the disk is old, so we must write it back first; if it was not changed, we can simply overwrite it. One bit, the **modify (dirty) bit**, tells us which case it is, so we often save one of the two disk transfers.', 'أحيانًا محتاجين page جديدة وكل الـ frames مليانة. ساعتها لازم نشيل page، ودي اسمها الـ **victim**. لو الـ victim اتعدّلت في الـ RAM تبقى نسختها على الـ disk قديمة، فلازم نكتبها الأول. ولو متعدّلتش نكتب فوقها على طول. فيه bit واحدة، الـ **modify (dirty) bit**، بتقولنا أنهي حالة، فبنوفّر نقلة من الاتنين في أحيان كتير.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Valid–Invalid Bit', icon: 'check', tone: 'cyan', tagline: t('Is the page currently in RAM?', 'الـ page في الـ RAM دلوقتي؟') },
      right: { title: 'Modify (Dirty) Bit', icon: 'settings', tone: 'amber', tagline: t('Has the page been written since load?', 'الـ page اتعدّلت من ساعة ما اتحمّلت؟') },
      rows: [
        {
          aspect: t('What it indicates', 'بيقول إيه'),
          left: t('`v` = page is **in memory (resident)**; `i` = page is **not in memory** (or illegal).', '`v` = الـ page **في الـ memory**، و `i` = **مش في الـ memory** (أو مش مسموحة).'),
          right: t('`1` = page has been **modified** in RAM; `0` = page is **clean** (identical to disk copy).', '`1` = **اتعدّلت** في الـ RAM، و `0` = **clean** (زي نسخة الـ disk).'),
        },
        {
          aspect: t('Role on page fault', 'بيعمل إيه في الـ page fault'),
          left: t('Triggers the page fault when `i`; set to `i` on the evicted victim and `v` on the incoming page.', 'لو `i` بيحصل page fault. وبعدين الـ victim بتبقى `i` والجديدة `v`.'),
          right: t('**Reduces page-transfer overhead:** ONLY modified (`dirty = 1`) victims are written back to disk; clean victims are simply overwritten.', '**بيقلل النقل:** الـ victim الـ dirty (`1`) بس هي اللي بتتكتب على الـ disk، والـ clean بنكتب فوقها على طول.'),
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
          detail: t('Find the location of the desired page on secondary storage (swap space).', 'دوّر على الـ page المطلوبة على الـ disk (`swap space`).'),
        },
        {
          icon: 'layers',
          tone: 'amber',
          label: '2. Find Free Frame or Victim',
          detail: t('Use a free frame if available; otherwise run the **page-replacement algorithm** to pick a **victim frame** (write victim to disk ONLY if `dirty = 1`, mark victim PTE invalid `i`).', 'لو فيه free frame استخدمه. لو مفيش اختار **victim frame** (اكتبها على الـ disk بس لو `dirty = 1`، وخلّي الـ bit بتاعها `i`).'),
        },
        {
          icon: 'disk',
          tone: 'teal',
          label: '3. Load & Update Tables',
          detail: t('Bring the desired page into the freed frame and update the page table (`frame # | v`) and frame table.', 'هات الـ page المطلوبة في الـ frame الفاضي، وحدّث الـ page table (`frame # | v`) والـ frame table.'),
        },
        {
          icon: 'play',
          tone: 'violet',
          label: '4. Restart Instruction',
          detail: t('Resume the process by restarting the exact instruction that trapped.', 'كمّل الـ process: نفّذ نفس الـ instruction اللي عملت الـ page fault تاني.'),
        },
      ],
    },

    part(
      t('Reference Strings & Page Faults vs. Page Replacements', 'الـ reference string، والفرق بين page faults و page replacements'),
      t('To compare algorithms we give all of them the same list of requested pages, the **reference string**, for example `7, 0, 1, 2, 0`. For each number ask: is it already in a frame? If yes, it is a **hit**; if not, a **fault**. Asking for the same page twice in a row is always a hit the second time. Read the question carefully: it may ask for faults or for replacements, and they are different numbers.', 'عشان نقارن الـ algorithms بنديهم كلهم نفس ليستة الـ pages المطلوبة، الـ **reference string**، زي `7, 0, 1, 2, 0`. عند كل رقم اسأل: هو موجود في frame؟ لو أيوه يبقى **hit**، ولو لأ يبقى **fault**. ولو نفس الـ page اتطلبت مرتين ورا بعض، التانية دايمًا hit. واقرا المطلوب كويس: ممكن يبقى عايز الـ faults أو الـ replacements، ودول رقمين مختلفين.'),
    ),
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Page Faults vs. Page Replacements — Never Confuse Them!', 'الـ page faults غير الـ page replacements!'),
      body: t('When frames start **initially empty**, loading the first unique pages causes **page faults** (miss → disk read), NOT **page replacements** (nothing was evicted!). Once all `k` frames are full, every subsequent fault evicts a resident victim:\n\n**`Page Replacements = Page Faults − Initial Empty Frames Filled`**\n\nExample: `FIFO` on `7,0,1,2,0,3,...` with `3` empty frames produces **`15` page faults**, but **`15 − 3 = 12` page replacements**!', 'لو الـ frames بدأت **فاضية**، أول pages بتدخل بتعمل **page faults** بس **مش page replacements** (محدش اتطرد!). بعد ما الـ `k` frames يتملوا، كل fault بيطرد page:\n\n**`Page Replacements = Page Faults − k`** (الـ `k` = عدد الـ frames الفاضية اللي اتملت الأول)\n\nمثال: الـ `FIFO` بـ `3` frames عمل **`15` page faults** بس **`15 − 3 = 12` page replacements**!'),
    },

    part(
      t('The Three Core Replacement Algorithms: FIFO, Optimal (OPT) & LRU', 'الـ 3 algorithms: FIFO و Optimal و LRU'),
      t('To solve any problem, draw one column for each reference and one row for each frame. First fill the empty frames; each of these is a fault. After that, at every fault, choose the victim: **FIFO** removes the page that **entered** first, **LRU** the one **used** longest ago (look left), and **Optimal** the one that will be needed latest (look right; a page that never comes again goes first). On a hit, FIFO changes nothing, but LRU must remember the new use.', 'عشان تحل أي مسألة، ارسم عمود لكل رقم وصف لكل frame. الأول املا الـ frames الفاضية، وكل واحدة منهم fault. بعد كده مع كل fault اختار الـ victim: الـ **FIFO** بيشيل اللي **دخلت** الأول، والـ **LRU** اللي بقالها أطول وقت **متستخدمتش** (بص على اللي فات)، والـ **Optimal** اللي هنحتاجها بعد أطول وقت (بص على اللي جاي، ولو page مش هتيجي تاني شيلها هي). ولو hit: الـ FIFO مبيتغيرش فيه حاجة، بس الـ LRU لازم تسجّل إنها اتستخدمت دلوقتي.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'clock',
          tone: 'amber',
          title: 'FIFO (First-In, First-Out)',
          body: t('Replaces the **oldest loaded page** (front of a FIFO queue), ignoring how frequently or recently it was used. Simple to implement, usually has the most faults of the three (`15` on the classic 3-frame trace), and suffers from **Belady’s Anomaly**.', 'بيشيل **أقدم page دخلت**، ومبيبصش هي بتتستخدم كتير ولا لأ. سهل جدًا، بس غالبًا أكتر faults في التلاتة (`15` في المثال المشهور بـ 3 frames)، وممكن يحصل فيه **Belady’s Anomaly**.'),
          chips: ['Oldest arrival', 'Belady’s Anomaly!', '3f → 15 faults'],
        },
        {
          icon: 'target',
          tone: 'teal',
          title: 'Optimal (OPT / MIN)',
          body: t('Replaces the page that **will not be used for the longest period of time** in the future. Guarantees the **lowest possible page-fault rate** (`9` faults) and NEVER suffers Belady’s Anomaly — impossible in practice (cannot read the future), used as a **benchmark**.', 'بيشيل الـ page اللي **مش هنحتاجها لأطول وقت قدام**. بيضمن **أقل عدد page faults ممكن** (`9`) ومفيهوش Belady’s Anomaly أبدًا. بس مستحيل في الحقيقة (محدش يعرف المستقبل)، فبنستخدمه كـ **benchmark** للمقارنة.'),
          chips: ['Farthest future use', 'Lowest faults (9)', 'Benchmark only'],
        },
        {
          icon: 'hourglass',
          tone: 'cyan',
          title: 'LRU (Least Recently Used)',
          body: t('Uses the recent past to guess the future: replaces the page that **has not been used for the longest period of time**. **Usually** better than FIFO (`12` faults here) but not on every string: on `1,2,3,4,1,2,5,1,2,3,4,5` with 3 frames, LRU has 10 and FIFO 9. Never better than OPT, and **never suffers Belady’s Anomaly** (it is a **stack algorithm**: the pages kept with `n` frames are always also kept with `n + 1`).', 'بيتوقع المستقبل من اللي فات: بيشيل الـ page اللي **بقالها أطول وقت متستخدمتش**. **غالبًا** أحسن من الـ FIFO (`12` هنا) بس مش دايمًا: على `1,2,3,4,1,2,5,1,2,3,4,5` بـ 3 frames الـ LRU عمل 10 والـ FIFO عمل 9. عمره ما بيبقى أحسن من الـ OPT، و**مفيهوش Belady’s Anomaly أبدًا** (لأنه **stack algorithm**: الـ pages اللي بتبقى موجودة مع `n` frames بتبقى موجودة برضه مع `n + 1`).'),
          chips: ['Oldest last-use', 'No Belady anomaly', '3f → 12 faults'],
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'misconception',
      title: t('Belady’s Anomaly: More Frames → MORE Page Faults!', 'الـ Belady’s Anomaly: frames أكتر ← faults أكتر!'),
      body: t('Intuitively, adding physical frames should always reduce (or keep equal) page faults. Under **FIFO**, that intuition breaks: on the 12-reference string **`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`** (or `A, B, C, D, A, B, E, A, B, C, D, E`), **3 frames give `9` faults**, while **4 frames jump to `10` faults**! Try switching between `3` and `4` frames in the live lab below to see it happen step-by-step.', 'المنطقي إن frames أكتر يعني faults أقل. بس في الـ **FIFO** ده مش دايمًا صح: على **`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`** (أو `A..E`)، **`3` frames عملوا `9` faults** و**`4` frames عملوا `10`**! بدّل بين `3` و `4` في المعمل اللي تحت.'),
    },
    {
      kind: 'visual',
      id: 'page-replacement-lab',
      title: t('Interactive FIFO / LRU / OPT Simulator (Faults, Replacements & Belady’s Anomaly)', 'جرّب FIFO و LRU و OPT والـ Belady’s Anomaly'),
    },

    part(
      t('Implementing Exact LRU: Counters vs. Stack', 'الـ LRU بيتعمل إزاي: counters أو stack'),
      t('LRU is easy on paper because you can look back at the whole list. A real computer makes millions of references per second and must know, at any moment, which page is the oldest. So something must be recorded on **every single memory reference**, not only at faults. There are two ways to do it: write the time of use, or keep the pages in order.', 'الـ LRU سهل على الورق لأنك شايف الليستة كلها. الكمبيوتر الحقيقي بيعمل ملايين الـ references في الثانية، ولازم يعرف في أي لحظة أنهي page هي الأقدم. فلازم نسجّل حاجة مع **كل memory reference**، مش مع الـ faults بس. وفيه طريقتين: نكتب وقت الاستخدام، أو نخلّي الـ pages مترتبة.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Counter Implementation', icon: 'clock', tone: 'cyan', tagline: t('Time-of-use field per PTE', 'وقت آخر استخدام لكل page') },
      right: { title: 'Stack Implementation', icon: 'layers', tone: 'violet', tagline: t('Doubly linked list with head & tail', 'doubly linked list ليها head و tail') },
      rows: [
        {
          aspect: t('On every reference', 'مع كل reference'),
          left: t('Copy the logical CPU clock into the page entry’s `time-of-use` field (requires an extra memory write and clock overflow handling).', 'بنكتب الـ clock في الـ `time-of-use` بتاع الـ page (كتابة زيادة، ولازم نتعامل مع الـ clock overflow).'),
          right: t('Remove the referenced page from the middle and move it to the **top** (MRU) — **6 pointer changes** in the worst case.', 'بنشيل الـ page من مكانها ونحطها **فوق** (MRU)، وده في أسوأ حالة **6 pointer changes**.'),
        },
        {
          aspect: t('On replacement (fault)', 'لما نحتاج victim'),
          left: t('Must **search the entire page table** to find the smallest `time-of-use` value.', 'لازم **ندوّر في الـ page table كلها** على أقل `time-of-use`.'),
          right: t('**No search needed!** The LRU victim is always waiting at the **bottom (tail)** of the stack.', '**مش محتاجين ندوّر!** الـ LRU page دايمًا **تحت خالص (`tail`)**.'),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Valid bit** tells if a page is in RAM; **dirty (modify) bit** tells if it was modified so clean victims skip disk writes.', 'الـ **valid bit** بيقول الـ page في الـ RAM ولا لأ، والـ **dirty bit** بيقول اتعدّلت ولا لأ عشان منكتبش الـ clean.'),
        t('Always distinguish **Page Faults** from **Page Replacements** (`Replacements = Faults − Initial Empty Frames`).', 'فرّق دايمًا بين الـ **page faults** والـ **page replacements** (`Replacements = Faults − k`).'),
        t('**FIFO** is simplest but suffers **Belady’s Anomaly**; **OPT** is the unimplementable lower-bound benchmark; **LRU** is strong and Belady-free but expensive to implement exactly.', 'الـ **FIFO** أبسط بس فيه **Belady**، والـ **OPT** للمقارنة بس، والـ **LRU** كويس ومفيهوش Belady بس تنفيذه بالظبط غالي.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Modify (Dirty) bit', definition: t('Page-table bit set when a page is written; only dirty victims are written back to disk on replacement.', 'بيبقى `1` لما الـ page تتكتب، والـ dirty بس هي اللي بترجع الـ disk.') },
    { term: 'Victim frame', definition: t('An occupied physical frame chosen by the page-replacement algorithm to be evicted when no free frame exists.', 'الـ frame اللي اخترناه نفضّيه لما مفيش free frame.') },
    { term: 'Reference string', definition: t('Sequence of page numbers referenced by a process used to evaluate page-replacement algorithms.', 'أرقام الـ pages بالترتيب اللي اتطلبت بيه.') },
    { term: 'Page replacement vs. Page fault', definition: t('A fault loads any missing page; a replacement occurs only when a fault must evict an already-occupied frame (`Faults − Initial Empty Frames`).', 'الـ fault: page مش موجودة. الـ replacement: طردنا page موجودة عشان نحطها.') },
    { term: 'Belady’s Anomaly', definition: t('Paradoxical behavior (seen in FIFO and Second-Chance) where increasing allocated frames can increase the number of page faults.', 'في الـ FIFO والـ Second-Chance ممكن frames أكتر تعمل faults أكتر.') },
    { term: 'Optimal (OPT) replacement', definition: t('Replaces the page that will not be used for the longest period in the future; lowest fault rate, used only as a benchmark.', 'اطرد اللي هتتطلب بعد أطول وقت. أقل faults ممكنة، بس للمقارنة بس.') },
    { term: 'LRU replacement', definition: t('Replaces the page that has not been used for the longest period in the past; never suffers Belady’s anomaly.', 'اطرد اللي بقالها أطول وقت متستخدمتش. مفيهاش Belady.') },
  ],
}
