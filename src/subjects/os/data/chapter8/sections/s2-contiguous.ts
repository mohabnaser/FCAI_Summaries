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
    'Contiguous allocation is the simplest way to organize user memory, placing each process in one unbroken block — but dynamic hole allocation creates external fragmentation that can only be solved by compaction or non-contiguous schemes.',
    'التخصيص المتصل هو أبسط طرق إدارة الذاكرة، حيث توضع كل عملية في كتلة متصلة واحدة — لكن تقسيم الفجوات يولّد تجزئة خارجية (`external fragmentation`) لا تُحل إلا بالضغط (`compaction`) أو بالأنظمة غير المتصلة.',
  ),
  tldr: t(
    '**Swapping’s** major cost is **transfer time**. **Contiguous allocation** is the simplest approach, but First-fit, **Best-fit** (smallest leftover hole), and Worst-fit ALL suffer **external fragmentation** (**50-percent rule** = `0.5N` lost → `1/3` RAM unusable). **Compaction** fixes **external** fragmentation only and requires **execution-time relocation**.',
    'أكبر تكلفة للـ **Swapping** هي **زمن النقل (`transfer time`)**. و**التخصيص المتصل** هو الأبسط لكن كل استراتيجياته (`First-fit / Best-fit / Worst-fit`) تعاني من **التجزئة الخارجية** (**قاعدة 50%** = فقدان ثلث الذاكرة). والـ **Compaction** يعالج **الخارجية فقط** ويتطلب ربط **وقت التنفيذ**.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Before inventing segmentation or paging, operating systems ran multiple processes by placing each one in a single contiguous chunk of RAM — and **swapping** whole processes to disk whenever physical memory filled up.',
        'قبل ابتكار الـ segmentation والـ paging، كانت أنظمة التشغيل تضع كل عملية في كتلة متصلة واحدة في الذاكرة — وتلجأ إلى **الـ swapping** للقرص عند امتلاء الذاكرة.',
      ),
    },

    part(
      t('Swapping & backing-store constraints', 'الـ Swapping وقيود القرص المساند'),
      t(
        'Swapping allows total process memory to exceed physical RAM, at the cost of heavy disk transfer time.',
        'يتيح الـ swapping تجاوز مجموع أحجام العمليات لحجم الذاكرة الفعلية، مقابل زمن نقل مرتفع مع القرص.',
      ),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'refresh',
          tone: 'cyan',
          title: 'Backing Store & Roll Out, Roll In',
          body: t(
            'A process swaps temporarily to a fast direct-access disk (**backing store**) and returns later. **Roll out, roll in** swaps out a lower-priority process so a higher-priority one can execute.',
            'تُخرج العملية مؤقتًا إلى قرص سريع (**backing store**) ثم تعود. وفي **roll out, roll in** تُخرج عملية أقل أولوية لتشغيل عملية أعلى أولوية.',
          ),
          chips: ['Backing store', 'Roll out / roll in'],
        },
        {
          icon: 'clock',
          tone: 'amber',
          title: 'Transfer Time Dominates',
          body: t(
            'The **major part of swap time is transfer time**, proportional to memory size. Swapping a `100 MB` process out and in at `50 MB/s` costs `2000 + 2000 = 4000 ms`!',
            'الجزء الأكبر من زمن التبديل هو **زمن النقل (`transfer time`)**. تبديل عملية `100 MB` ذهابًا وإيابًا بسرعة `50 MB/s` يكلّف `4000 ms`!',
          ),
          chips: ['Transfer time', 'request_memory()'],
        },
        {
          icon: 'phone',
          tone: 'rose',
          title: 'Binding, Pending I/O & Mobile OSs',
          body: t(
            'Returning to a different physical address requires **execution-time binding**. Never swap a process with **pending I/O** (or use kernel **double buffering**). Mobile OSs avoid swapping: **Android** terminates apps; **iOS** asks apps to release memory.',
            'العودة لعنوان مختلف تتطلب **execution-time binding**. يُمنع إخراج عملية لها **pending I/O** (إلا عبر **double buffering**). والهواتف لا تدعمه: **Android** يُنهي التطبيقات، و **iOS** يطلب منها تحرير الذاكرة.',
          ),
          chips: ['Double buffering', 'Android / iOS'],
        },
      ],
    },

    part(
      t('Contiguous memory allocation & holes', 'التخصيص المتصل والفجوات الحرة'),
      t(
        'Main memory is split into two partitions — **resident OS** (usually low memory with the interrupt vector) and **user processes** (high memory).',
        'تُقسم الذاكرة إلى قسمين: **نظام التشغيل المقيم** (غالبًا أسفل الذاكرة مع الـ interrupt vector) و**عمليات المستخدم**.',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'shield',
          tone: 'cyan',
          title: 'Relocation + Limit Hardware',
          body: t(
            'The dispatcher loads the **relocation** (base) and **limit** registers on every context switch. Hardware checks **`logical < limit`** (trap if false), then adds **`relocation + logical`** to get the physical address. This also lets transient OS code grow/shrink dynamically.',
            'يحمّل الـ dispatcher سجلّي `relocation` و `limit` عند كل تبديل سياق. يفحص العتاد **`logical < limit`** (وإلا `trap`)، ثم يجمع **`relocation + logical`** لإنتاج العنوان الفيزيائي.',
          ),
        },
        {
          icon: 'boxes',
          tone: 'violet',
          title: 'Variable Partitions & Holes',
          body: t(
            'In the **variable-partition** scheme, a **hole** is a block of **unused (available) memory** scattered across RAM. Arriving processes take space from a large enough hole; exiting processes free their block and adjacent holes merge.',
            'في **التقسيم المتغير (`variable-partition`)**، الـ **hole** هي كتلة من **الذاكرة الحرة غير المستخدمة**. تأخذ العملية القادمة جزءًا من فجوة كافية، وعند خروج عملية تندمج فجوتها مع الفجوات المجاورة.',
          ),
        },
      ],
    },

    part(
      t('Dynamic storage-allocation strategies: First-fit, Best-fit, Worst-fit', 'استراتيجيات تسكين الفجوات: First-fit و Best-fit و Worst-fit'),
      t(
        'How does the OS satisfy a request of size `n` from the free-hole list?',
        'كيف يختار نظام التشغيل فجوة لطلب بحجم `n` من قائمة الفجوات الحرة؟',
      ),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'zap',
          tone: 'cyan',
          title: 'First-fit',
          body: t(
            'Allocate the **first hole** that is big enough (`≥ n`). Fastest search; generally matches or beats Best-fit in speed.',
            'يختار **أول فجوة** مساحتها كافية (`≥ n`). الأسرع بحثًا وعملي جدًا.',
          ),
        },
        {
          icon: 'target',
          tone: 'teal',
          title: 'Best-fit',
          body: t(
            'Allocate the **smallest hole** that is big enough (`≥ n`). Must search the entire list (unless sorted by size); **produces the smallest leftover hole**.',
            'يختار **أصغر فجوة** كافية (`≥ n`). يبحث في القائمة كلها (ما لم تكن مرتبة)، و**ينتج أصغر فراغ متبقٍ**.',
          ),
        },
        {
          icon: 'scale',
          tone: 'amber',
          title: 'Worst-fit',
          body: t(
            'Allocate the **largest hole**. Must search the entire list; produces the **largest leftover hole**. Both **First-fit and Best-fit beat Worst-fit** in speed and storage utilization.',
            'يختار **أكبر فجوة** متاحة؛ فينتج أكبر فراغ متبقٍ. ويتفوق **First-fit و Best-fit على Worst-fit** في السرعة واستغلال الذاكرة.',
          ),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'contiguous-allocator',
      title: t('Interactive First-fit, Best-fit, Worst-fit & Compaction lab', 'معمل تفاعلي لمقارنة First-fit و Best-fit و Worst-fit والـ Compaction'),
    },

    part(
      t('External vs. Internal Fragmentation, 50-Percent Rule & Compaction', 'التجزئة الخارجية مقابل الداخلية، قاعدة 50%، والـ Compaction'),
      t(
        'Knowing the exact boundary between external and internal fragmentation — and what fixes each — eliminates the biggest source of confusion in memory management.',
        'التفريق الدقيق بين التجزئة الخارجية والداخلية، ومعرفة الحل المناسب لكل منهما، يمنع أكثر الأخطاء شيوعًا في إدارة الذاكرة.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'External Fragmentation', icon: 'split', tone: 'rose', tagline: t('Enough total free space, not contiguous', 'مساحة حرة كافية لكنها متفرقة') },
      right: { title: 'Internal Fragmentation', icon: 'package', tone: 'amber', tagline: t('Unused space inside an allocated block', 'مساحة مهدرة داخل كتلة مخصصة') },
      rows: [
        {
          aspect: t('Definition', 'التعريف'),
          left: t('Total free memory is enough to satisfy a request, **but it is not contiguous** — broken into many small holes.', 'إجمالي الذاكرة الحرة يكفي لتلبية الطلب، **لكنه غير متصل** بل مقسّم إلى فجوات صغيرة متفرقة.'),
          right: t('Memory allocated to a process is **slightly larger than requested**; the unused sliver inside the partition/page cannot be used by others until released.', 'الذاكرة المخصصة للعملية **أكبر من المطلوب**؛ وتبقى المساحة غير المستخدمة داخلها محجوزة لا يستفيد منها أحد حتى تنتهي العملية.'),
        },
        {
          aspect: t('Where it occurs', 'أين تحدث؟'),
          left: t('**Variable-partition contiguous allocation** (First-fit, Best-fit, Worst-fit all suffer from it) and **pure segmentation**.', 'في **التخصيص المتصل** (كل من First-fit و Best-fit و Worst-fit يعاني منها) وفي **الـ segmentation** الصافي.'),
          right: t('**Fixed-size partitions** and **paging** (unused space in the process’s last frame).', 'في **التقسيم الثابت** وفي **الـ paging** (المساحة المتبقية في آخر إطار للعملية).'),
        },
        {
          aspect: t('Solution', 'الحل'),
          left: t('**Compaction** (shuffle allocated blocks into one end so free holes merge) — or switch to **paging** (noncontiguous).', '**الضغط (`Compaction`)** لتجميع الفراغات في كتلة واحدة — أو الانتقال إلى **الـ paging** غير المتصل.'),
          right: t('Choose a well-tuned block/page size (cannot be fixed by compaction!).', 'ضبط حجم الصفحة/الكتلة (ولا يمكن حلها أبدًا بالـ compaction!).'),
        },
      ],
      verdict: t(
        '**50-Percent Rule (First-fit analysis):** Given `N` allocated blocks, another **`0.5N` blocks** are lost to external fragmentation — meaning **`1/3` of total memory** (`0.5N / 1.5N`) may be unusable (NOT 50% of memory!).',
        '**قاعدة الـ 50% (تحليل First-fit):** مقابل كل `N` كتلة مخصصة تُفقَد **`0.5N` كتلة إضافية** بسبب التجزئة الخارجية — أي أن **ثلث الذاكرة (`1/3`)** يصبح غير صالح للاستخدام (وليس نصف الذاكرة!).',
      ),
      trap: t(
        '**Compaction** overcomes **external** fragmentation (NEVER internal fragmentation) and is possible **only** with dynamic **execution-time** relocation.',
        '**الضغط (`Compaction`)** يعالج التجزئة **الخارجية** فقط (لا الداخلية أبدًا)، ولا يمكن تطبيقه إلا مع **الربط وقت التنفيذ**.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('**Swapping** transfers processes to/from a **backing store**; **transfer time** is the major cost.', 'في **Swapping** يُعد **زمن النقل (`transfer time`)** الجزء الأكبر من التكلفة.'),
        t('**Contiguous allocation** is the simplest scheme, but **every** dynamic strategy (First-fit, Best-fit, Worst-fit) suffers **external fragmentation**.', '**التخصيص المتصل** هو الأبسط، لكن كل استراتيجياته تعاني من **التجزئة الخارجية**.'),
        t('**Best-fit** produces the **smallest leftover hole**; **50-percent rule** loses `0.5N` blocks per `N` allocated (`1/3` of memory unusable).', '**Best-fit** ينتج **أصغر فجوة متبقية**؛ و**قاعدة 50%** تفقد `0.5N` كتلة لكل `N` مخصصة (`1/3` الذاكرة).'),
        t('**Compaction** reduces **external** fragmentation only and requires **execution-time** relocation.', '**Compaction** يقلّل التجزئة **الخارجية** فقط ويتطلب ربط **وقت التنفيذ**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Swapping', definition: t('Temporarily moving a process out of main memory to a backing store and bringing it back later.', 'إخراج العملية مؤقتًا من الذاكرة إلى القرص المساند ثم إعادتها لاستكمال التنفيذ.') },
    { term: 'Hole', definition: t('A block of unused (available) memory in contiguous memory allocation.', 'كتلة من الذاكرة الحرة غير المستخدمة في التخصيص المتصل.') },
    { term: 'External fragmentation', definition: t('Enough total free memory exists to satisfy a request, but it is not contiguous.', 'توفر مساحة حرة إجمالية كافية للطلب لكنها متفرقة وغير متصلة.') },
    { term: 'Internal fragmentation', definition: t('Allocated memory is larger than requested; unused space inside the block cannot be used by other processes.', 'المساحة المخصصة أكبر من المطلوب، والجزء غير المستخدم بداخلها محجوز ومهدر.') },
    { term: '50-percent rule', definition: t('Statistical First-fit result: given N allocated blocks, another 0.5N blocks are lost to fragmentation (1/3 of memory unusable).', 'نتيجة إحصائية لـ First-fit: لكل N كتلة مخصصة تُفقَد 0.5N كتلة للتجزئة (ثلث الذاكرة غير مستغل).') },
    { term: 'Compaction', definition: t('Shuffling allocated memory contents together to merge scattered free holes into one large block (requires execution-time relocation).', 'تجميع الكتل المخصصة لدمج الفجوات المتفرقة في كتلة حرة واحدة (يتطلب ربط وقت التنفيذ).') },
  ],
}
