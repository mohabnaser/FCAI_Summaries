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
  summary: t('Contiguous allocation is the simplest way to organize user memory, placing each process in one unbroken block — but dynamic hole allocation creates external fragmentation that can only be solved by compaction or non-contiguous schemes.', 'الـ contiguous allocation أبسط طريقة: كل process في حتة واحدة متصلة. بس توزيع الـ holes بيعمل external fragmentation، ومبتتحلش غير بالـ compaction أو بطرق مش contiguous.'),
  tldr: t('**Swapping’s** major cost is **transfer time**. **Contiguous allocation** is the simplest approach, but First-fit, **Best-fit** (smallest leftover hole), and Worst-fit ALL suffer **external fragmentation** (**50-percent rule** = `0.5N` lost → `1/3` RAM unusable). **Compaction** fixes **external** fragmentation only and requires **execution-time relocation**.', 'أكبر تكلفة في الـ **swapping** هي الـ **transfer time**. الـ **contiguous allocation** أبسط طريقة، بس الـ First-fit والـ **Best-fit** (أصغر باقي) والـ Worst-fit كلهم عندهم **external fragmentation** (الـ **50-percent rule** = `0.5N` بيضيعوا ← `1/3` الـ RAM). الـ **compaction** بيحل الـ **external** بس، ومحتاج **execution-time relocation**.'),
  blocks: [
    {
      kind: 'lead',
      text: t('Before inventing segmentation or paging, operating systems ran multiple processes by placing each one in a single contiguous chunk of RAM — and **swapping** whole processes to disk whenever physical memory filled up.', 'قبل الـ segmentation والـ paging، الـ OS كان بيحط كل process في حتة واحدة متصلة في الـ RAM، ولما الـ memory تتملي بيعمل **swapping** للـ process كلها على الـ disk.'),
    },

    part(
      t('Swapping & backing-store constraints', 'الـ swapping والـ backing store'),
      t('RAM can fill up while more processes still want to run. One solution is to move a waiting process to disk for a while and bring it back later. The disk is far slower than RAM, so the time spent copying is the main cost.', 'الـ RAM ممكن تتملي ولسه فيه processes عايزة تشتغل. من الحلول إننا ننقل process مستنية على الـ disk شوية وبعدين نرجّعها. والـ disk أبطأ بكتير من الـ RAM، فأكبر تكلفة هي وقت النقل نفسه.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'refresh',
          tone: 'cyan',
          title: 'Backing Store & Roll Out, Roll In',
          body: t('A process swaps temporarily to a fast direct-access disk (**backing store**) and returns later. **Roll out, roll in** swaps out a lower-priority process so a higher-priority one can execute.', 'الـ process بتخرج شوية على disk سريع (**backing store**) وترجع بعدين. في الـ **roll out, roll in** بنخرّج process أولويتها أقل عشان واحدة أولويتها أعلى تشتغل.'),
          chips: ['Backing store', 'Roll out / roll in'],
        },
        {
          icon: 'clock',
          tone: 'amber',
          title: 'Transfer Time Dominates',
          body: t('The **major part of swap time is transfer time**, proportional to memory size. Swapping a `100 MB` process out and in at `50 MB/s` costs `2000 + 2000 = 4000 ms`!', '**معظم وقت الـ swap هو transfer time**، وبيزيد مع حجم الـ memory. process حجمها `100 MB` رايح جاي على `50 MB/s` بتكلّف `2000 + 2000 = 4000 ms`!'),
          chips: ['Transfer time', 'request_memory()'],
        },
        {
          icon: 'phone',
          tone: 'rose',
          title: 'Binding, Pending I/O & Mobile OSs',
          body: t('Returning to a different physical address requires **execution-time binding**. Never swap a process with **pending I/O** (or use kernel **double buffering**). Mobile OSs avoid swapping: **Android** terminates apps; **iOS** asks apps to release memory.', 'لو هترجع عنوان مختلف لازم **execution-time binding**. ومتعملش swap لـ process عندها **pending I/O** (أو استخدم **double buffering** في الـ kernel). أنظمة الموبايل مبتعملش swap: **Android** بيقفل الـ apps، و**iOS** بيطلب منها تسيب memory.'),
          chips: ['Double buffering', 'Android / iOS'],
        },
      ],
    },

    part(
      t('Contiguous memory allocation & holes', 'الـ contiguous allocation والـ holes'),
      t('**Contiguous** means each process gets one unbroken block of RAM. The **resident OS** usually sits in low memory with the interrupt vector (the table of interrupt-handler addresses), and user processes take the rest. As processes come and go, free gaps appear between them. The **dispatcher** is the part of the OS that gives the CPU to the next process.', '**Contiguous** يعني كل process بتاخد حتة واحدة متصلة في الـ RAM. الـ **OS** غالبًا بيقعد في العناوين الصغيرة مع الـ interrupt vector (جدول عناوين الـ interrupt handlers)، والـ user processes بتاخد الباقي. ومع دخول وخروج الـ processes بيظهر بينهم أماكن فاضية. والـ **dispatcher** هو الجزء من الـ OS اللي بيسلّم الـ CPU للـ process اللي عليها الدور.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'shield',
          tone: 'cyan',
          title: 'Relocation + Limit Hardware',
          body: t('The dispatcher loads the **relocation** and **limit** registers on every context switch. Hardware checks **`logical < limit`** (trap if false), then adds **`relocation + logical`** to get the physical address. This also lets transient OS code grow/shrink dynamically.', 'في كل context switch الـ dispatcher بيحمّل الـ **relocation** والـ **limit** registers. الـ hardware بيتأكد إن **`logical < limit`** (ولو لأ يبقى trap)، وبعدين يجمع **`relocation + logical`** فيطلع الـ physical address. وده كمان بيسمح للـ transient OS code يكبر ويصغر.'),
        },
        {
          icon: 'boxes',
          tone: 'violet',
          title: 'Variable Partitions & Holes',
          body: t('In the **variable-partition** scheme, a **hole** is a block of **unused (available) memory** scattered across RAM. Arriving processes take space from a large enough hole; exiting processes free their block and adjacent holes merge.', 'في الـ **variable-partition**، الـ **hole** هي حتة **memory فاضية** في أي مكان في الـ RAM. الـ process اللي داخلة بتاخد من hole تكفيها، واللي خارجة بتسيب مكانها ويتلزق في الـ holes اللي جنبه.'),
        },
      ],
    },

    part(
      t('Dynamic storage-allocation strategies: First-fit, Best-fit, Worst-fit', 'نختار أنهي hole؟ First-fit و Best-fit و Worst-fit'),
      t('A process needs `n` bytes and several holes are big enough, so the OS needs a rule for choosing one. The process takes only what it needs, and the rest of the hole stays free as a smaller hole. When you solve a problem, update the hole size after each process: a 212K process in a 500K hole leaves 288K for the next one.', 'process محتاجة `n` bytes وفيه كذا hole تكفيها، فالـ OS محتاج قاعدة يختار بيها. الـ process بتاخد اللي محتاجاه بس، والباقي بيفضل hole أصغر. وإنت بتحل، حدّث حجم الـ hole بعد كل process: لو 212K دخلت في hole حجمها 500K، بيفضل 288K للي بعدها.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'zap',
          tone: 'cyan',
          title: 'First-fit',
          body: t('Allocate the **first hole** that is big enough (`≥ n`). Fastest search; generally matches or beats Best-fit in speed.', 'خد **أول hole** تكفي (`≥ n`). أسرع تدوير، وغالبًا أسرع من الـ Best-fit أو زيه.'),
        },
        {
          icon: 'target',
          tone: 'teal',
          title: 'Best-fit',
          body: t('Allocate the **smallest hole** that is big enough (`≥ n`). Must search the entire list (unless sorted by size); **produces the smallest leftover hole**.', 'خد **أصغر hole** تكفي (`≥ n`). لازم يلف على الليستة كلها (إلا لو مترتبة بالحجم)، و**بيسيب أصغر باقي**.'),
        },
        {
          icon: 'scale',
          tone: 'amber',
          title: 'Worst-fit',
          body: t('Allocate the **largest hole**. Must search the entire list; produces the **largest leftover hole**. Both **First-fit and Best-fit beat Worst-fit** in speed and storage utilization.', 'خد **أكبر hole**. بيلف على الليستة كلها وبيسيب **أكبر باقي**. الـ **First-fit والـ Best-fit أحسن من الـ Worst-fit** في السرعة واستغلال المساحة.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'contiguous-allocator',
      title: t('Interactive First-fit, Best-fit, Worst-fit & Compaction lab', 'جرّب First-fit و Best-fit و Worst-fit والـ compaction'),
    },

    part(
      t('External vs. Internal Fragmentation, 50-Percent Rule & Compaction', 'الـ external والـ internal fragmentation والـ 50-percent rule والـ compaction'),
      t('**Fragmentation** means memory is free but cannot be used. Ask one question: is the wasted space **between** processes or **inside** the block of one process? Between is **external**; inside is **internal**. **Compaction** means sliding the processes together so the gaps become one large hole.', 'الـ **fragmentation** يعني فيه memory فاضية بس مش عارفين نستخدمها. اسأل سؤال واحد: المساحة الضايعة **بين** الـ processes ولا **جوه** الـ block بتاعة process؟ لو بينهم تبقى **external**، ولو جواها تبقى **internal**. والـ **compaction** يعني نزق الـ processes جنب بعض عشان الأماكن الفاضية تبقى hole واحدة كبيرة.'),
    ),
    {
      kind: 'versus',
      left: { title: 'External Fragmentation', icon: 'split', tone: 'rose', tagline: t('Enough total free space, not contiguous', 'الفاضي يكفي بس مش متصل') },
      right: { title: 'Internal Fragmentation', icon: 'package', tone: 'amber', tagline: t('Unused space inside an allocated block', 'فراغ جوه block متاخدة') },
      rows: [
        {
          aspect: t('Definition', 'التعريف'),
          left: t('Total free memory is enough to satisfy a request, **but it is not contiguous** — broken into many small holes.', 'مجموع الـ memory الفاضية يكفي الطلب، **بس مش متصلة**، متكسرة holes صغيرة كتير.'),
          right: t('Memory allocated to a process is **slightly larger than requested**; the unused sliver inside the partition/page cannot be used by others until released.', 'الـ process أخدت memory **أكبر شوية من اللي طلبته**، والباقي جوه الـ partition أو الـ page محدش يقدر يستخدمه لحد ما تسيبه.'),
        },
        {
          aspect: t('Where it occurs', 'بتحصل فين'),
          left: t('**Variable-partition contiguous allocation** (First-fit, Best-fit, Worst-fit all suffer from it) and **pure segmentation**.', 'في الـ **variable-partition contiguous allocation** (مع First-fit و Best-fit و Worst-fit) وفي الـ **pure segmentation**.'),
          right: t('**Fixed-size partitions** and **paging** (unused space in the process’s last frame).', 'في الـ **fixed-size partitions** والـ **paging** (الفاضي في آخر frame).'),
        },
        {
          aspect: t('Solution', 'الحل'),
          left: t('**Compaction** (shuffle allocated blocks into one end so free holes merge) — or switch to **paging** (noncontiguous).', 'الـ **compaction** (نزق الـ blocks في ناحية عشان الـ holes تتجمع)، أو نستخدم **paging**.'),
          right: t('Choose a well-tuned block/page size (cannot be fixed by compaction!).', 'نختار حجم block أو page مناسب (الـ compaction مبيحلهاش!).'),
        },
      ],
      verdict: t('**50-Percent Rule (First-fit analysis):** Given `N` allocated blocks, another **`0.5N` blocks** are lost to external fragmentation — meaning **`1/3` of total memory** (`0.5N / 1.5N`) may be unusable (NOT 50% of memory!).', '**الـ 50-percent rule (مع First-fit):** قصاد كل `N` blocks متاخدة بيضيع **`0.5N`** كمان في الـ external fragmentation، يعني **`1/3` الـ memory** (`0.5N / 1.5N`) ممكن ميتستخدمش (مش 50%!).'),
      trap: t('**Compaction** overcomes **external** fragmentation (NEVER internal fragmentation) and is possible **only** with dynamic **execution-time** relocation.', 'الـ **compaction** بيحل الـ **external** fragmentation (مش الـ internal أبدًا)، ومينفعش **غير** مع **execution-time** relocation.'),
    },
    {
      kind: 'recap',
      items: [
        t('**Swapping** transfers processes to/from a **backing store**; **transfer time** is the major cost.', 'الـ **swapping** بينقل processes للـ **backing store** ويرجّعها، وأكبر تكلفة هي الـ **transfer time**.'),
        t('**Contiguous allocation** is the simplest scheme, but **every** dynamic strategy (First-fit, Best-fit, Worst-fit) suffers **external fragmentation**.', 'الـ **contiguous allocation** أبسط طريقة، بس **كل** الـ strategies (First-fit و Best-fit و Worst-fit) عندها **external fragmentation**.'),
        t('**Best-fit** produces the **smallest leftover hole**; **50-percent rule** loses `0.5N` blocks per `N` allocated (`1/3` of memory unusable).', 'الـ **Best-fit** بيسيب **أصغر باقي**، والـ **50-percent rule** بتضيّع `0.5N` قصاد كل `N` (يعني `1/3` الـ memory).'),
        t('**Compaction** reduces **external** fragmentation only and requires **execution-time** relocation.', 'الـ **compaction** بيقلل الـ **external** fragmentation بس، ومحتاج relocation وقت الـ **execution**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Swapping', definition: t('Temporarily moving a process out of main memory to a backing store and bringing it back later.', 'إخراج process من الـ memory للـ backing store شوية وبعدين ترجع تكمّل.') },
    { term: 'Hole', definition: t('A block of unused (available) memory in contiguous memory allocation.', 'حتة memory فاضية في الـ contiguous allocation.') },
    { term: 'External fragmentation', definition: t('Enough total free memory exists to satisfy a request, but it is not contiguous.', 'مجموع المساحة الفاضية يكفي الطلب، بس مش متصلة.') },
    { term: 'Internal fragmentation', definition: t('Allocated memory is larger than requested; unused space inside the block cannot be used by other processes.', 'المساحة اللي اتاخدت أكبر من المطلوب، والباقي جواها محدش غير صاحبها يقدر يستخدمه.') },
    { term: '50-percent rule', definition: t('Statistical First-fit result: given N allocated blocks, another 0.5N blocks are lost to fragmentation (1/3 of memory unusable).', 'نتيجة خاصة بالـ First-fit: قصاد كل N blocks بيضيع 0.5N، يعني تلت الـ memory ممكن ميتستخدمش.') },
    { term: 'Compaction', definition: t('Shuffling allocated memory contents together to merge scattered free holes into one large block (requires execution-time relocation).', 'زق الـ blocks جنب بعض عشان الـ holes تبقى hole واحدة كبيرة (محتاج execution-time relocation).') },
  ],
}
