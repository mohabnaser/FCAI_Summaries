import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section1DemandPaging: Section = {
  id: 'c9-demand-paging',
  chapterId: 'chapter-9',
  order: 1,
  kicker: 'Lesson 01',
  title: 'Virtual Memory, Demand Paging & Copy-on-Write',
  shortTitle: 'Demand Paging & COW',
  estimatedMinutes: 18,
  quizId: 'quiz-c9-demand-paging',
  crossRefQuestionIds: ['c8-paging-protect-share-vm-essay'],
  summary: t('Virtual memory separates logical memory from physical RAM so programs can exceed physical size and load pages only when referenced — dramatically boosting throughput, cutting I/O, and accelerating process creation through Copy-on-Write.', 'الـ virtual memory بتفصل الـ logical memory عن الـ physical، فينفع نشغّل برامج أكبر من الـ RAM، والـ pages بتتحمّل لما نحتاجها بس. وده بيزوّد الـ throughput ويقلل الـ I/O ويسرّع إنشاء الـ processes بالـ **Copy-on-Write**.'),
  tldr: t('**Virtual memory** separates user logical memory from physical memory → programs exceed RAM, higher CPU utilization & throughput, less I/O. **Demand paging** uses a **lazy swapper (pager)** and a **valid–invalid bit** (`v` = resident, `i` = not in RAM → **page fault** via **software interrupt trap** + **context switch** during disk read). Evaluate speed with `EAT = (1 − p)·ma + p·pageFaultTime`. **Copy-on-Write (COW)** shares pages between parent and child until a write copies only the modified page, allocating from a pool of **zero-fill-on-demand** frames zeroed **before** allocation.', 'الـ **virtual memory** بتسمح ببرامج أكبر من الـ RAM و **throughput** أعلى. الـ **demand paging** بيستخدم **lazy swapper (pager)** و **valid–invalid bit** (`v` في الـ memory، و `i` مش في الـ memory ← **page fault** بـ **software interrupt**، ومعاه **context switch** وإحنا مستنيين الـ disk). والأداء بنقيسه بالـ `EAT`. والـ **Copy-on-Write** بيشارك الـ pages لحد ما حد يكتب، وبياخد **zero-fill-on-demand** frames متصفّرة **قبل (before)** ما نديها.'),
  blocks: [
    {
      kind: 'lead',
      text: t('An entire program rarely runs all at once: error handlers, rare features, and oversized arrays sit unused most of the time. Running a **partially loaded** program unlocks **virtual memory** — the separation of user logical memory from physical memory — usually implemented by **demand paging** (or demand segmentation).', 'البرنامج نادرًا ما بيحتاج كل الـ code مرة واحدة: error handling و arrays كبيرة مبيتستخدموش طول الوقت. إننا نشغّل برنامج **جزء منه بس في الـ memory** دي فكرة الـ **virtual memory**: فصل الـ logical memory عن الـ physical. وغالبًا بتتعمل بالـ **demand paging** (أو demand segmentation).'),
    },

    part(
      t('Why Virtual Memory & Demand Paging?', 'ليه virtual memory و demand paging؟'),
      t('In Chapter 8 the whole process had to be in RAM before it could run. But think of a phone app: you open one screen, not all of them. So keep in RAM only the pages being used and leave the rest on the disk. The process still believes that all of its memory is there, which is why it is called **virtual**. This gives more space, more processes at once, and less disk I/O.', 'في Chapter 8 كان لازم الـ process كلها تبقى في الـ RAM عشان تشتغل. بس فكّر في app على الموبايل: إنت بتفتح شاشة واحدة مش كله. فبنخلّي في الـ RAM الـ pages اللي بتتستخدم بس، والباقي على الـ disk. والـ process لسه فاكرة إن الـ memory كلها موجودة، عشان كده اسمها **virtual**. وده بيدّينا مساحة أكبر، و processes أكتر مع بعض، و disk I/O أقل.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'layers',
          tone: 'cyan',
          title: 'Programs Larger Than RAM',
          body: t('Logical address space can be **much larger** than physical memory — removing contiguous-allocation size limits and freeing programmers from manual overlays.', 'الـ logical address space ممكن يبقى **أكبر بكتير** من الـ physical memory، ودي أهم ميزة عن الـ contiguous allocation.'),
          chips: ['Logical > Physical', 'Virtual address space'],
        },
        {
          icon: 'zap',
          tone: 'teal',
          title: 'Higher Throughput & Less I/O',
          body: t('Each process occupies less RAM → **more processes run concurrently** → **increased CPU utilization and system throughput** with **less I/O** to load or swap programs.', 'كل process بتاخد RAM أقل ← **processes أكتر مع بعض** ← **CPU utilization و throughput أعلى** و I/O أقل.'),
          chips: ['↑ CPU utilization', '↑ Throughput', '↓ Load/swap I/O'],
        },
        {
          icon: 'disk',
          tone: 'violet',
          title: 'Lazy Swapper (Pager) & Swap Space',
          body: t('A **lazy swapper** (called a **pager** for pages) **never swaps a page into memory unless that page will be needed**. Pages not currently in RAM live in **swap space** on secondary storage.', 'الـ **lazy swapper** (اسمه **pager**) **مبيجيبش page للـ memory إلا لو محتاجينها**. والـ pages اللي مش في الـ RAM بتبقى في الـ **swap space** على الـ disk.'),
          chips: ['Bring only when needed', 'Swap space = non-resident pages'],
        },
      ],
    },

    part(
      t('Valid–Invalid Bit & Handling a Page Fault', 'الـ valid–invalid bit وخطوات الـ page fault'),
      t('We need to know which pages are in RAM, so every page-table entry has a **valid–invalid bit**, which starts as `i`. Here `v` means **in memory** and `i` means **not in memory now**. In Chapter 8, `i` meant “this page is not yours”; both cases go to the OS, and the OS checks which one it is. If the page is legal but still on the disk, that is a **page fault**: not an error, just “please bring this page”.', 'محتاجين نعرف أنهي pages في الـ RAM، فكل entry في الـ page table فيها **valid–invalid bit** بتبدأ بـ `i`. هنا `v` يعني **في الـ memory**، و `i` يعني **مش في الـ memory دلوقتي**. في Chapter 8 كانت `i` معناها "الـ page دي مش بتاعتك". الحالتين بيروحوا للـ OS، وهو اللي بيشوف دي أنهي فيهم. لو الـ page مسموحة بس لسه على الـ disk، ده **page fault**: مش غلطة، ده بس "هات الـ page دي".'),
    ),
    {
      kind: 'flow',
      steps: [
        {
          icon: 'alert',
          tone: 'rose',
          label: '1–2. Reference `i` → Trap to OS',
          detail: t('MMU sees `i` in the page table and raises a **software interrupt (trap)** to the OS. The OS saves user registers/state and checks its internal table: **invalid address → abort**; valid but non-resident → continue.', 'الـ MMU لقت `i` في الـ page table فعملت **software interrupt (trap)** للـ OS. الـ OS بيحفظ الـ registers ويشوف الـ reference مسموح ولا لأ (`invalid → abort`).'),
        },
        {
          icon: 'disk',
          tone: 'amber',
          label: '3–4. Locate on Backing Store & Context Switch',
          detail: t('OS locates the page in **swap space**, finds a **free frame**, and schedules a disk read. While waiting on slow disk I/O, the OS **performs a context switch** to run another process on the CPU.', 'الـ OS بيلاقي الـ page في الـ **swap space**، ويجيب free frame، ويطلب disk read. وهو مستني بيعمل **context switch** ويشغّل process تانية.'),
        },
        {
          icon: 'check',
          tone: 'teal',
          label: '5–6. Update Table (`v`) & Restart Instruction',
          detail: t('On disk-completion interrupt, the OS updates the page table with the frame number and sets the bit to **`v`**, waits to be rescheduled, restores state, and **restarts the exact interrupted instruction**.', 'لما الـ disk يخلص، الـ OS بيحدّث الـ page table ويخلّي الـ bit **`v`**، ويرجّع الـ registers، و**ينفّذ نفس الـ instruction تاني**.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'demand-paging-fault',
      title: t('Interactive 6-step page-fault walkthrough & Copy-on-Write visualizer', 'جرّب الـ 6 خطوات بتوع الـ page fault والـ Copy-on-Write'),
    },

    part(
      t('Pure Demand Paging, Instruction Restart & Swap Optimizations', 'الـ pure demand paging وإعادة الـ instruction والـ swap'),
      t('If we load nothing at the start, even the first instruction causes a page fault; this is **pure demand paging**. It sounds terrible, but programs use the same few pages again and again (**locality of reference**), so after a short time the faults become rare. One condition is needed: after the page arrives, the CPU must be able to run the **same instruction again** from its beginning.', 'لو محملناش أي حاجة في الأول، حتى أول instruction هتعمل page fault، وده اسمه **pure demand paging**. شكله وحش، بس البرامج بتستخدم نفس الـ pages القليلة كتير (**locality of reference**)، فبعد شوية الـ faults بتقل. وفيه شرط: بعد ما الـ page توصل، الـ CPU لازم يقدر ينفّذ **نفس الـ instruction تاني** من أولها.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'cpu',
          tone: 'amber',
          title: 'Hardware Requirements & Instruction Restart',
          body: t('Demand paging requires (1) a page table with **valid–invalid bit**, (2) **swap space** on disk, and (3) hardware support to **restart any instruction** cleanly — tricky for `auto-increment` or **overlapping block moves** where partial writes corrupt the source.', 'الـ demand paging محتاج: (1) page table فيها `valid–invalid` bit، (2) **swap space** على الـ disk، (3) الـ hardware يقدر **يعيد أي instruction** من غير ما يبوّظ data (زي `block move` المتداخل).'),
          chips: ['Valid–invalid bit', 'Swap space', 'Restartable instructions'],
        },
        {
          icon: 'disk',
          tone: 'cyan',
          title: 'Swap Space vs. File System & Anonymous Memory',
          body: t('**Swap space I/O** is faster than regular file-system I/O (larger blocks, less metadata). Modern systems demand-page immutable program binaries directly from the file system (discarding clean frames on eviction) and use swap space for **anonymous memory** (stack, heap, modified data).', 'الـ **swap space I/O** أسرع من الـ file system (blocks أكبر وإدارة أبسط). والأنظمة الحديثة بتقرا الـ code من الـ file نفسه، وبتستخدم الـ swap space للـ heap والـ stack (**anonymous memory**).'),
          chips: ['Faster than FS I/O', 'Anonymous memory (heap/stack)'],
        },
      ],
    },

    part(
      t('Performance of Demand Paging: Effective Access Time (EAT)', 'الأداء: Effective Access Time (EAT)'),
      t('A normal memory access takes about `200 ns`, but a page fault goes to the disk and takes about `8 ms`, which is **40,000 times** longer. **EAT** is the average of the two, weighted by how often each happens: `p` is the probability of a page fault. Before calculating, change everything to the same unit: `8 ms = 8,000,000 ns`.', 'الـ memory access العادي بياخد حوالي `200 ns`، إنما الـ page fault بيروح الـ disk وبياخد حوالي `8 ms`، يعني أطول **40,000 مرة**. الـ **EAT** هو متوسط الاتنين حسب كل واحد بيحصل قد إيه، والـ `p` هو احتمال الـ page fault. وقبل ما تحسب حوّل كله لنفس الوحدة: `8 ms = 8,000,000 ns`.'),
    ),
    {
      kind: 'formula',
      title: t('Demand-paging Effective Access Time', 'معادلة الـ EAT في الـ demand paging'),
      formulas: [
        {
          expr: 'EAT = (1 − p) × ma + p × (page fault overhead + swap out + swap in)',
          label: t('Effective Access Time with fault rate 0 ≤ p ≤ 1', 'الـ EAT لما احتمال الـ page fault هو 0 ≤ p ≤ 1'),
          note: t('p = 0 means zero page faults (EAT = ma); p = 1 means every memory access faults.', 'لو p = 0 مفيش page faults، ولو p = 1 كل access بيعمل page fault.'),
        },
        {
          expr: 'ma = 200 ns, fault = 8 ms  ⇒  p = 0.001 → EAT = 8.2 µs (40× slower!)',
          label: t('Why p must be kept tiny', 'ليه الـ p لازم يبقى صغير جدًا'),
          note: t('To keep slowdown under 10% (EAT < 220 ns), we need p < 0.0000025 (< 1 fault per 400,000 accesses).', 'عشان البطء يبقى أقل من 10% (`EAT < 220 ns`) لازم أقل من page fault واحد كل `400,000` access.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'demand-eat-lab',
      title: t('Interactive Demand Paging EAT sensitivity lab', 'جرّب الـ EAT وغيّر الـ p'),
    },

    part(
      t('Copy-on-Write (COW) & Zero-Fill-on-Demand', 'الـ Copy-on-Write (COW) والـ zero-fill-on-demand'),
      t('From Chapter 3: `fork()` makes a child that is a copy of the parent, and very often the child calls `exec()` at once and throws the copy away. So copying all the pages is wasted work. **Copy-on-Write** lets both use the same pages and copies a page **only when one of them writes to it**, like sharing one document until somebody edits it.', 'من Chapter 3: الـ `fork()` بتعمل child نسخة من الـ parent، وغالبًا الـ child بينادي `exec()` على طول ويرمي النسخة. يبقى نسخ كل الـ pages شغل ضايع. الـ **Copy-on-Write** بيخلّي الاتنين يستخدموا نفس الـ pages، وبننسخ الـ page **بس لما واحد فيهم يكتب فيها**، زي ملف مشترك لحد ما حد يعدّل فيه.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'fork',
          tone: 'teal',
          title: 'Fast Process Creation (`fork` / `vfork`)',
          body: t('COW delivers **efficient memory usage and faster process creation** because only modified pages are ever duplicated (unmodified read-only pages stay shared). `vfork()` suspends the parent and shares address space directly without COW when `exec()` follows immediately.', 'الـ COW بيوفّر **memory ويسرّع إنشاء الـ processes**، لأن الـ pages اللي اتعدّلت بس هي اللي بتتنسخ. أما `vfork()` فبيوقف الـ parent والـ child بيستخدم نفس الـ address space من غير COW، ومعمول للحالة اللي الـ child فيها هينادي `exec()` على طول.'),
          chips: ['Share until write', 'Efficient fork()', 'vfork() variant'],
        },
        {
          icon: 'shield',
          tone: 'rose',
          title: 'Zero-Fill-on-Demand Pool (Critical Timing!)',
          body: t('Free frames for COW copies come from a pre-allocated **pool of zero-fill-on-demand** pages. For security, these frames are **zeroed out BEFORE being allocated** — erasing prior contents cleanly (never *while* being allocated).', 'الـ free frames بتاعة نسخ الـ COW بتيجي من **zero-fill-on-demand** pages. وعشان الأمان بتتصفّر **قبل (before)** ما نديها لحد (مش *وإحنا بنديها*)، عشان اللي كان فيها يتمسح.'),
          chips: ['Zeroed BEFORE allocation', 'Erases previous contents'],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Virtual memory** separates logical from physical memory, letting programs exceed RAM and increasing **system throughput**.', 'الـ **virtual memory** بتفصل الـ logical عن الـ physical: برامج أكبر من الـ RAM و **throughput** أعلى.'),
        t('A **page fault** fires ONLY when the valid–invalid bit is **`i`** (not memory-resident), invokes the OS via a **software interrupt**, and **performs a context switch** while waiting on disk I/O.', 'الـ **page fault** بيحصل بس لما الـ bit تبقى **`i`** (مش في الـ RAM)، بـ **software interrupt**، ومعاه **context switch** وإحنا مستنيين الـ disk.'),
        t('**EAT** evaluates demand paging by weighting normal RAM speed against page-fault service time (`(1−p)·ma + p·faultTime`).', 'الـ **EAT** هو متوسط سرعة الـ RAM وتكلفة الـ page fault، كل واحد بنسبته.'),
        t('**Copy-on-Write** shares pages between parent and child **until a write occurs**; **zero-fill-on-demand** pages are zeroed **before** allocation.', 'الـ **Copy-on-Write** بيشارك الـ pages **لحد ما حد يكتب**، والـ **zero-fill-on-demand** pages بتتصفّر **قبل** ما نديها.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Virtual memory', definition: t('Separation of user logical memory from physical memory so only part of a program needs to reside in RAM.', 'نفصل الـ logical memory عن الـ physical memory، فكفاية جزء من البرنامج بس يبقى في الـ RAM.') },
    { term: 'Demand paging', definition: t('Bringing a page into physical memory only when it is actually referenced by a process.', 'الـ page بتيجي الـ RAM بس لما الـ process تحتاجها.') },
    { term: 'Lazy swapper (Pager)', definition: t('A pager that never brings a page into main memory unless that page will be needed.', 'مبيجيبش page للـ memory إلا لو محتاجينها.') },
    { term: 'Page fault', definition: t('Software interrupt (trap) raised by the MMU when a process references a page whose valid–invalid bit is `i` (not in memory).', 'trap بيحصل لما نطلب page الـ bit بتاعها `i` (مش في الـ RAM).') },
    { term: 'Swap space', definition: t('Dedicated disk region holding pages not currently in main memory (faster than regular file-system I/O).', 'مكان على الـ disk للـ pages اللي مش في الـ RAM.') },
    { term: 'Effective Access Time (EAT)', definition: t('Average memory access time factoring in page-fault probability and fault service overhead: `(1 − p)·ma + p·faultTime`.', 'متوسط وقت الـ memory access ومعاه تكلفة الـ page faults.') },
    { term: 'Copy-on-Write (COW)', definition: t('Optimization where parent and child share the same physical pages until either modifies a page, triggering a private copy.', 'الـ parent والـ child بيشتركوا في نفس الـ pages، والنسخ بيحصل للـ page اللي اتكتب فيها بس.') },
    { term: 'Zero-fill-on-demand', definition: t('Free frames zeroed out BEFORE being allocated to erase previous process contents securely.', 'free frames بتتصفّر قبل ما نديها لحد، عشان البيانات القديمة تتمسح.') },
  ],
}
