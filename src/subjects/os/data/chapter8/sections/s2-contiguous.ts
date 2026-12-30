import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section2Contiguous: Section = {
  id: 'c8-contiguous',
  chapterId: 'chapter-8',
  order: 2,
  kicker: 'Lesson 02',
  title: 'Swapping, Contiguous Allocation & Fragmentation',
  shortTitle: 'Swapping & Contiguous',
  estimatedMinutes: 18,
  quizId: 'quiz-c8-contiguous',
  summary: t(
    'How the OS manages RAM when every process must occupy one unbroken block: swapping to disk, picking free holes with First/Best/Worst-fit, telling External vs. Internal fragmentation apart, understanding the 50-percent rule, and fixing gaps with compaction.',
    'إزاي الـ OS بيدير الـ RAM لما كل process لازم تاخد حتة واحدة متصلة: الـ swapping على الـ disk، اختيار الـ holes بـ First/Best/Worst-fit، القاعدة الذهبية للفرق بين External و Internal، فهم الـ 50-percent rule بمثال سهل، والحل بالـ compaction.',
  ),
  tldr: t(
    '**Swapping’s** major cost is **transfer time**. **Contiguous allocation** is the simplest approach, yet First-fit, **Best-fit** (smallest leftover hole), and Worst-fit ALL suffer **external fragmentation**. Ask one question: *can another process use the leftover space?* **Yes → External (free hole); No → Internal (wasted inside block)**. **50-percent rule:** `10` allocated + `5` holes = `15` → **`1/3` RAM unusable**. **Compaction** fixes **external** fragmentation only and requires **execution-time** relocation.',
    'أكبر تكلفة في الـ **swapping** هي الـ **transfer time**. الـ **contiguous allocation** أبسط طريقة، بس First-fit و **Best-fit** (أصغر باقي) و Worst-fit كلهم عندهم **external fragmentation**. القاعدة الذهبية: *هل المساحة المتبقية متاحة لـ process تانية؟* **أيوه ← External (hole حرة)؛ لأ ← Internal (ضايعة جوا البلوك)**. **قاعدة 50%:** قصاد `10` allocated فيه `5` holes = `15` ← **ثلث الـ RAM (`1/3`) بيضيع**. الـ **compaction** بيحل الـ **external** بس ومحتاج **execution-time** relocation.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Contiguous memory allocation is the **simplest** memory-management approach: give each process **one unbroken block** of RAM, and **swap** whole processes to disk whenever physical memory fills up.',
        'الـ **Contiguous Allocation** هو **أبسط** أسلوب لإدارة الـ memory: كل process تاخد **حتة واحدة متصلة** في الـ RAM، ولما الـ RAM تتملي نعمل **swapping** للـ process على الـ disk مؤقتًا.',
      ),
    },

    part(
      t('1 · Swapping (When RAM Fills Up)', '1 · الـ Swapping: لما الـ RAM تتملي'),
      t(
        'Imagine RAM is full and a new process needs to run. The OS temporarily moves a waiting process out to a fast disk (**backing store**), runs the new one, and brings the first one back later.',
        'تخيّل إن الـ RAM اتملت وفيه process جديدة عايزة تشتغل: الـ OS يخرّج process مستنية مؤقتًا على الـ disk (**backing store**)، يدخّل الجديدة مكانها، ويرجّع الأولى بعدين.',
      ),
    ),
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Swapping Essentials: Backing Store & Transfer Time', 'خلاصة الـ Swapping: الـ Backing Store ووقت النقل'),
      body: t(
        '• **Major cost = transfer time** (proportional to process size): moving a `100 MB` process at `50 MB/s` takes **`2 s` out + `2 s` back in = `4 s` (`4000 ms`)**!\n• Returning a swapped-out process to a **different RAM address** requires **execution-time binding** (otherwise it must return to its original physical slot).',
        '• **أكبر تكلفة هي الـ transfer time** (تتناسب مع حجم الـ process): نقل process حجمها `100 MB` بسرعة `50 MB/s` ياخد **`2` ثانية خروج + `2` ثانية رجوع = `4` ثواني (`4000 ms`)**!\n• عشان الـ process ترجع في **مكان مختلف** في الـ RAM لازم يكون عندنا **execution-time binding**.',
      ),
    },

    part(
      t('2 · Hardware Translation, Holes & Fit Strategies', '2 · دايرة الترجمة والـ Holes وطرق الاختيار (First / Best / Worst-fit)'),
      t(
        'In **variable-partition contiguous allocation**, RAM holds the resident OS and user processes with free blocks (**holes**) in between (adjacent holes merge when a process exits). First see the exact **3-step hardware translation circuit**, then see how the OS picks a hole:',
        'في الـ **contiguous allocation**، الأماكن الفاضية بين الـ processes اسمها **Holes** (والـ holes اللي جنب بعض تندمج لما process تخرج). الأول شوف **دايرة الترجمة بالظبط في 3 خطوات**، وبعدها إزاي بنختار الـ hole:',
      ),
    ),
    {
      kind: 'flow',
      title: t('Contiguous Allocation Hardware Circuit (Check Limit → Add Relocation)', 'دايرة ترجمة العنوان في الـ Contiguous Allocation'),
      steps: [
        {
          icon: 'cpu',
          tone: 'cyan',
          label: '1. CPU → Logical Address',
          detail: t('CPU generates a **logical address** (relative to `0`) and sends it to the MMU.', 'الـ CPU بيولّد **logical address** (من أول `0`) ويبعته للـ MMU.'),
        },
        {
          icon: 'shield',
          tone: 'rose',
          label: '2. Check logical < limit?',
          detail: t('Compare with **limit register**: if **NO** (`logical ≥ limit`) → **trap: addressing error!** If **YES** → continue.', 'قارنه بالـ **limit register**: لو **لأ** (`logical ≥ limit`) ← **trap: addressing error!** لو **أيوه** ← كمّل.'),
        },
        {
          icon: 'memory',
          tone: 'teal',
          label: '3. + Relocation → Physical RAM',
          detail: t('Add **relocation register** + logical address → **physical address** sent to RAM.', 'اجمع **relocation register** + العنوان المنطقي ← يطلع الـ **physical address** للـ RAM.'),
        },
      ],
    },
    {
      kind: 'trace',
      title: t('Quick example: Holes = 100K, 500K, 200K, 300K, 600K · Process needs 212K', 'مثال سريع: عندنا Holes بأحجام 100K, 500K, 200K, 300K, 600K و Process محتاجة 212K'),
      headers: [
        t('Strategy', 'الطريقة'),
        t('Rule', 'القاعدة'),
        t('Chosen Hole', 'الاختيار'),
        t('Leftover Hole', 'الباقي (Hole أصغر)'),
      ],
      rows: [
        {
          cells: [t('**First-fit**', '**First-fit**'), t('**First** hole `≥ 212K` (fastest search)', '**أول** hole تكفي (الأسرع في التدوير)'), t('`500K`', '`500K`'), t('`288K` free hole', '`288K` hole فاضية')],
        },
        {
          cells: [t('**Best-fit**', '**Best-fit**'), t('**Smallest** hole `≥ 212K` (smallest leftover)', '**أصغر** hole تكفي (أصغر باقي)'), t('`300K`', '`300K`'), t('`88K` free hole', '`88K` hole فاضية')],
          highlight: true,
        },
        {
          cells: [t('**Worst-fit**', '**Worst-fit**'), t('**Largest** hole (largest leftover)', '**أكبر** hole متاحة (أكبر باقي)'), t('`600K`', '`600K`'), t('`388K` free hole', '`388K` hole فاضية')],
        },
      ],
      caption: t(
        '**Placing multiple processes in order:** (1) After every allocation, **shrink that hole in place** so later processes can reuse its leftover (e.g., `500K → 288K` still fits `112K`!); (2) If **no remaining hole fits**, the process **must wait** (the strategy that places the most processes without waiting is most efficient). **First-fit & Best-fit beat Worst-fit** — yet **ALL 3 suffer external fragmentation!**',
        '**لما تحل مسألة فيها كذا process بالترتيب:** (1) بعد كل تخصيص **حدّث حجم الـ hole في مكانها** والباقي يفضل متاح للـ processes اللي بعدها (مثلًا `500K → 288K` لسه تكفي `112K`!)؛ (2) لو مفيش hole تكفي فالـ process **تستنى (`must wait`)** والطريقة الأكفأ هي اللي بتسكّن أكبر عدد بدون انتظار. و**التلاتة بيعانوا من External Fragmentation!**',
      ),
    },
    {
      kind: 'visual',
      id: 'contiguous-allocator',
      title: t('Interactive First/Best/Worst-fit, Compaction & Fragmentation Lab', 'جرّب First/Best/Worst-fit والـ Compaction والـ Fragmentation بالرسم'),
    },

    part(
      t('3 · External vs. Internal Fragmentation & Compaction', '3 · الفرق بين External و Internal Fragmentation والـ Compaction'),
      t(
        'Students often ask: *"In First-fit or Best-fit, if a 300K process enters a 500K hole, 200K is left over — why is that External and NOT Internal?"* One golden rule clears this up forever.',
        'سؤال مهم بيلخبط ناس كتير: *"في First-fit أو Best-fit، لو process حجمها 300K دخلت في hole حجمها 500K، بيتبقى 200K فاضيين — ليه بنقول ده External مش Internal؟"* القاعدة الذهبية دي بتحل اللغز ده في ثانية:',
      ),
    ),
    {
      kind: 'callout',
      tone: 'misconception',
      title: t('The Golden Rule: Same 200K Leftover — Free Hole or Wasted Inside?', 'القاعدة الذهبية: اتبقي 200K في الحالتين — أحدّد إزاي دي External ولا Internal؟'),
      body: t(
        'Ask yourself **one single question**: “Is the leftover `200K` still **free for another process** to use?”\n• **YES → External Fragmentation** (First-fit / Best-fit / Worst-fit): The OS gives the process **only `300K`** and leaves the remaining `200K` as an independent **free hole** another process can use.\n• **NO → Internal Fragmentation** (fixed partitions / paging): The OS assigns the **entire `500K` block** to the process, so the unused `200K` is trapped **inside** its allocation and no one else can touch it.',
        'اسأل نفسك **سؤال واحد بس**: «هل الـ `200K` المتبقية الـ OS لسه معتبرها **Free** وممكن process تانية تستخدمها؟»\n• **أيوه ← External Fragmentation** (زي First-fit و Best-fit و Worst-fit): الـ OS ادّى الـ process الـ `300K` بس، والـ `200K` لسه **Hole حرة** ممكن process تانية تاخدها.\n• **لأ ← Internal Fragmentation** (زي الـ fixed partitions أو الـ paging): الـ OS خصّص الـ `500K` بالكامل للـ process، فالـ `200K` محبوسين **جوه** مساحتها وممنوع حد غيرها يقرب منهم!',
      ),
    },
    {
      kind: 'versus',
      left: { title: 'External Fragmentation', icon: 'split', tone: 'rose', tagline: t('Waste BETWEEN allocated blocks', 'فراغات متفرقة بين الـ blocks') },
      right: { title: 'Internal Fragmentation', icon: 'package', tone: 'amber', tagline: t('Waste INSIDE an allocated block', 'فراغ محبوس جوه block متاخدة') },
      rows: [
        {
          aspect: t('Core meaning', 'المعنى'),
          left: t('Total free memory is enough (e.g., `100K + 200K + 100K = 400K`), **but not contiguous** — so a `300K` process still cannot enter!', 'إجمالي الفاضي يكفي (مثلًا `100K + 200K + 100K = 400K`)، **بس مش متصل** — فـ process محتاجة `300K` مش عارفة تدخل!'),
          right: t('Allocated block is **larger than requested** (`100K` given for `90K` needed → `10K` wasted inside until released).', 'الـ block المخصصة **أكبر من الاحتياج** (`100K` لـ process محتاجة `90K` ← `10K` ضايعين جواها).'),
        },
        {
          aspect: t('Where it happens', 'بتحصل فين؟'),
          left: t('**Contiguous allocation** (First/Best/Worst-fit) & **pure segmentation**.', 'في **Contiguous allocation** (First/Best/Worst-fit) وفي **Pure Segmentation**.'),
          right: t('**Fixed partitions** & **Paging** (unused space in the last frame).', 'في **Fixed partitions** وفي **Paging** (آخر frame).'),
        },
        {
          aspect: t('How to fix it', 'الحل'),
          left: t('**Compaction** (slide processes together so `[100K] [200K] [100K]` merges into `[400K FREE]`) — or switch to **Paging**.', '**Compaction** (نزق الـ processes جنب بعض عشان الـ holes تتجمع في `[400K FREE]`) — أو نستخدم **Paging**.'),
          right: t('Choose a good block/page size. **Compaction NEVER fixes internal fragmentation!**', 'اختيار حجم block/page مناسب. **الـ Compaction عمره ما يحل الـ Internal!**'),
        },
      ],
      trap: t(
        '**Compaction** fixes **EXTERNAL** fragmentation only (never internal!) and works **ONLY** with **execution-time relocation** (because running processes must change physical addresses).',
        'الـ **Compaction** بيحل الـ **EXTERNAL** بس (مش الـ internal أبدًا)، ولازم يكون فيه **execution-time relocation** عشان نقدر نحرّك الـ processes وهي شغالة.',
      ),
    },

    part(
      t('4 · The 50-Percent Rule (Why "50%" Means 1/3 of RAM Lost!)', '4 · قاعدة الـ 50% (ليه اسمها 50% والضايع 1/3 الـ RAM؟)'),
      t(
        'Skip abstract symbols for a second and picture **10 allocated blocks** in RAM under First-fit.',
        'انسَ الرموز ثانية وتخيّل إن عندك **10 blocks مستخدمة** في الـ RAM مع الـ First-fit:',
      ),
    ),
    {
      kind: 'callout',
      tone: 'insight',
      title: t('10 Allocated + 5 Holes = 15 Total → 5/10 = 50% (Name), 5/15 = 1/3 (Lost RAM)', '10 مستخدمين + 5 Holes = 15 جزء ← 5/10 = 50% (الاسم)، و 5/15 = 1/3 (الضايع من الـ RAM)'),
      body: t(
        'Statistical analysis of **First-fit** shows that for every **`N` allocated blocks**, roughly **`0.5N` extra blocks** become unusable small holes (`10` allocated → `5` holes).\n• **Why is it called the 50-Percent Rule?** Because the number of lost holes is **50% of the allocated blocks** (`5 / 10 = 50%`).\n• **What fraction of TOTAL RAM is unusable?** Total blocks = `10 + 5 = 15`, so lost RAM = **`5 / 15 = 1/3` (33.3%)** — NOT 50% of RAM!',
        'إحصائيًا مع **First-fit**، قصاد كل **`N` blocks مستخدمة** بيظهر تقريبًا **`0.5N` holes** صغيرة غير صالحة للاستخدام (`10` مستخدمين ← `5` holes).\n• **ليه اسمها 50-Percent Rule؟** لأن عدد الـ holes بيساوي **50% من عدد الـ allocated blocks** (`5 / 10 = 50%`).\n• **وكم نسبة المساحة الضايعة من إجمالي الـ RAM؟** إجمالي الأجزاء = `10 + 5 = 15` ← يبقى الضايع = **`5 / 15 = 1/3` (تلت الذاكرة — مش نصها!)**.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('**Swapping:** temporary move to **backing store**; **transfer time** is the major cost (`100 MB @ 50 MB/s = 4000 ms`).', '**Swapping:** نقل مؤقت للـ **backing store**، وأكبر تكلفة هي الـ **transfer time**.'),
        t('**Fit strategies:** First-fit (first `≥ n`), **Best-fit** (smallest `≥ n` → smallest leftover), Worst-fit (largest) — **ALL 3 suffer external fragmentation**.', '**Fit strategies:** First-fit أول مكان يكفي، **Best-fit** أصغر مكان يكفي (أصغر باقي)، Worst-fit أكبر مكان — والتلاتة عندهم **external fragmentation**.'),
        t('**Golden Rule:** leftover space free for others = **External (hole)**; trapped inside a process’s block = **Internal**.', '**القاعدة الذهبية:** الباقي متاح لغيرها = **External (hole)**؛ محبوس جوا بلوك الـ process = **Internal**.'),
        t('**Compaction** cures **external** only (needs **execution-time relocation**). **50-percent rule** = `0.5N` holes per `N` allocated → **`1/3` of total RAM** unusable.', '**Compaction** للـ **external** بس ومحتاج **execution-time relocation**؛ و **50-percent rule** بتضيّع **`1/3` إجمالي الـ RAM**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Swapping', definition: t('Temporarily moving a process out of main memory to a backing store and bringing it back later.', 'إخراج process من الـ RAM للـ backing store مؤقتًا وإرجاعها بعدين.') },
    { term: 'Hole', definition: t('A block of unused (available) memory in contiguous memory allocation.', 'مساحة فاضية وحرة في الـ RAM ممكن process جديدة تستخدمها.') },
    { term: 'External fragmentation', definition: t('Enough total free memory exists to satisfy a request, but it is not contiguous (scattered free holes).', 'إجمالي المساحة الفاضية يكفي الطلب، لكنها متفرقة في holes صغيرة مش متصلة.') },
    { term: 'Internal fragmentation', definition: t('Allocated memory is larger than requested; unused space trapped inside the block cannot be used by others.', 'المساحة المخصصة أكبر من الاحتياج، والباقي محبوس جواها وممنوع أي process تانية تستخدمه.') },
    { term: '50-percent rule', definition: t('First-fit result: given N allocated blocks, 0.5N extra blocks are lost as holes → 1/3 of total RAM unusable.', 'قاعدة First-fit: قصاد كل N allocated بيظهر 0.5N holes ← ثلث الـ RAM (1/3) غير مستغل.') },
    { term: 'Compaction', definition: t('Sliding allocated processes together so scattered free holes merge into one large free block (requires execution-time relocation).', 'تجميع الـ processes جنب بعض عشان الـ holes تبقى مساحة واحدة كبيرة (محتاج execution-time relocation).') },
  ],
}
