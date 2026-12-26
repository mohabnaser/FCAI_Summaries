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
  summary: t(
    'Virtual memory separates logical memory from physical RAM so programs can exceed physical size and load pages only when referenced — dramatically boosting throughput, cutting I/O, and accelerating process creation through Copy-on-Write.',
    'تفصل الذاكرة الافتراضية (`Virtual Memory`) بين الذاكرة المنطقية والذاكرة الفيزيائية لتشغيل برامج أكبر من حجم RAM وتحميل الصفحات عند الحاجة فقط — ما يرفع الإنتاجية (`throughput`) ويقلل I/O ويسرّع إنشاء العمليات عبر **Copy-on-Write**.',
  ),
  tldr: t(
    '**Virtual memory** separates user logical memory from physical memory → programs exceed RAM, higher CPU utilization & throughput, less I/O. **Demand paging** uses a **lazy swapper (pager)** and a **valid–invalid bit** (`v` = resident, `i` = not in RAM → **page fault** via **software interrupt trap** + **context switch** during disk read). Evaluate speed with `EAT = (1 − p)·ma + p·pageFaultTime`. **Copy-on-Write (COW)** shares pages between parent and child until a write copies only the modified page, allocating from a pool of **zero-fill-on-demand** frames zeroed **before** allocation.',
    'تفصل **الذاكرة الافتراضية** المنطقي عن الفيزيائي فتسمح ببرامج أكبر من RAM وتزيد **الإنتاجية (`throughput`)**. يعتمد **Demand Paging** على **lazy swapper (`pager`)** وبت **`valid–invalid`** (`v` في الذاكرة، `i` غير موجودة ← **page fault** عبر **software interrupt** مع **context switch** أثناء القراءة من القرص). ويُقاس الأداء بمعادلة `EAT`. أما **Copy-on-Write** فتشارك الصفحات بين الأب والابن حتى لحظة الكتابة وتخصّص إطارات **zero-fill-on-demand** مُصفَّرة **قبل (`before`)** التخصيص.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'An entire program rarely runs all at once: error handlers, rare features, and oversized arrays sit unused most of the time. Running a **partially loaded** program unlocks **virtual memory** — the separation of user logical memory from physical memory — usually implemented by **demand paging** (or demand segmentation).',
        'نادرًا ما يحتاج البرنامج لتحميل كل كوده دفعةً واحدة؛ فأكواد معالجة الأخطاء والمصفوفات الضخمة لا تُستخدم طوال الوقت. تشغيل برنامج **مُحمَّل جزئيًا** هو جوهر **الذاكرة الافتراضية (`Virtual Memory`)** — أي فصل الذاكرة المنطقية عن الفيزيائية — وتُنفَّذ عادةً عبر **Demand Paging** (أو Demand Segmentation).',
      ),
    },

    part(
      t('Why Virtual Memory & Demand Paging?', 'لماذا الذاكرة الافتراضية و Demand Paging؟'),
      t(
        'Keeping only actively needed pages in RAM yields compounding wins across memory capacity, concurrency, and disk I/O.',
        'الاحتفاظ بالصفحات المطلوبة فعليًا فقط في RAM يحقق مكاسب متراكمة في السعة والتزامن وتقليل عمليات القرص.',
      ),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'layers',
          tone: 'cyan',
          title: 'Programs Larger Than RAM',
          body: t(
            'Logical address space can be **much larger** than physical memory — removing contiguous-allocation size limits and freeing programmers from manual overlays.',
            'يمكن أن يكون فضاء العناوين المنطقي **أكبر بكثير** من الذاكرة الفيزيائية — وهو التفوق الأساسي للذاكرة الافتراضية على التخصيص المتصل.',
          ),
          chips: ['Logical > Physical', 'Virtual address space'],
        },
        {
          icon: 'zap',
          tone: 'teal',
          title: 'Higher Throughput & Less I/O',
          body: t(
            'Each process occupies less RAM → **more processes run concurrently** → **increased CPU utilization and system throughput** with **less I/O** to load or swap programs.',
            'كل عملية تستهلك RAM أقل ← **عمليات أكثر تعمل معًا** ← **ارتفاع استغلال المعالج وإنتاجية النظام (`throughput`)** مع I/O أقل.',
          ),
          chips: ['↑ CPU utilization', '↑ Throughput', '↓ Load/swap I/O'],
        },
        {
          icon: 'disk',
          tone: 'violet',
          title: 'Lazy Swapper (Pager) & Swap Space',
          body: t(
            'A **lazy swapper** (called a **pager** for pages) **never swaps a page into memory unless that page will be needed**. Pages not currently in RAM live in **swap space** on secondary storage.',
            'المبدّل الكسول (**lazy swapper / pager**) **لا يجلب أي صفحة إلى الذاكرة إلا عند الحاجة إليها فقط**. وتُحفظ الصفحات غير الموجودة في RAM داخل **swap space** على القرص.',
          ),
          chips: ['Bring only when needed', 'Swap space = non-resident pages'],
        },
      ],
    },

    part(
      t('Valid–Invalid Bit & Handling a Page Fault', 'بت Valid–Invalid وخطوات معالجة الـ Page Fault'),
      t(
        'Every page-table entry carries a **valid–invalid bit** initialized to `i` (not in memory). When the MMU translates an address whose bit is `v`, execution proceeds normally at full RAM speed; when the bit is `i`, hardware triggers a **page fault**.',
        'يحتوي كل مدخل في جدول الصفحات على بت **`valid–invalid`** يبدأ بالقيمة `i`. إذا كان `v` فهذه الصفحة **memory-resident** ولا يحدث خطأ؛ أما إذا كان `i` فتُطلق الـ MMU خطأ صفحة (**page fault**).',
      ),
    ),
    {
      kind: 'flow',
      steps: [
        {
          icon: 'alert',
          tone: 'rose',
          label: '1–2. Reference `i` → Trap to OS',
          detail: t('MMU sees `i` in the page table and raises a **software interrupt (trap)** to the OS. The OS saves user registers/state and checks its internal table: **invalid address → abort**; valid but non-resident → continue.', 'ترى الـ MMU القيمة `i` فتُطلق **software interrupt (`trap`)** لنظام التشغيل الذي يحفظ الحالة ويتأكد من قانونية المرجع (`invalid → abort`).'),
        },
        {
          icon: 'disk',
          tone: 'amber',
          label: '3–4. Locate on Backing Store & Context Switch',
          detail: t('OS locates the page in **swap space**, finds a **free frame**, and schedules a disk read. While waiting on slow disk I/O, the OS **performs a context switch** to run another process on the CPU.', 'يحدّد النظام موقع الصفحة في **swap space** ويحجز إطارًا فارغًا ويطلب قراءة من القرص — وخلال الانتظار **يجري `context switch`** لتشغيل عملية أخرى.'),
        },
        {
          icon: 'check',
          tone: 'teal',
          label: '5–6. Update Table (`v`) & Restart Instruction',
          detail: t('On disk-completion interrupt, the OS updates the page table with the frame number and sets the bit to **`v`**, waits to be rescheduled, restores state, and **restarts the exact interrupted instruction**.', 'عند مقاطعة انتهاء القرص يحدّث النظام جدول الصفحات ويضبط البت إلى **`v`**، ثم يستعيد السجلّات و**يعيد تشغيل نفس التعليمة المتوقفة**.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'demand-paging-fault',
      title: t('Interactive 6-step page-fault walkthrough & Copy-on-Write visualizer', 'محاكي خطوات الـ Page Fault الستة وتجربة الـ Copy-on-Write'),
    },

    part(
      t('Pure Demand Paging, Instruction Restart & Swap Optimizations', 'الـ Pure Demand Paging وإعادة تشغيل التعليمات وتحسينات الـ Swap'),
      t(
        'Starting a process with **zero** pages in RAM is **pure demand paging**: the first instruction faults immediately, and each new page faults once on first touch — kept affordable by **locality of reference**.',
        'بدء العملية دون أي صفحة في RAM يُسمى **Pure Demand Paging**: فتحدث مقاطعة عند أول تعليمة ثم عند أول لمسة لكل صفحة جديدة — ويخفّف أثرها مبدأ **locality of reference**.',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'cpu',
          tone: 'amber',
          title: 'Hardware Requirements & Instruction Restart',
          body: t(
            'Demand paging requires (1) a page table with **valid–invalid bit**, (2) **swap space** on disk, and (3) hardware support to **restart any instruction** cleanly — tricky for `auto-increment` or **overlapping block moves** where partial writes corrupt the source.',
            'يتطلب Demand Paging: (1) جدول صفحات ببت `valid–invalid`، (2) **swap space** على القرص، (3) قدرة العتاد على **إعادة تشغيل أي تعليمة** دون إفساد البيانات في عمليات مثل `block move` المتداخلة.',
          ),
          chips: ['Valid–invalid bit', 'Swap space', 'Restartable instructions'],
        },
        {
          icon: 'disk',
          tone: 'cyan',
          title: 'Swap Space vs. File System & Anonymous Memory',
          body: t(
            '**Swap space I/O** is faster than regular file-system I/O (larger blocks, less metadata). Modern systems demand-page immutable program binaries directly from the file system (discarding clean frames on eviction) and use swap space for **anonymous memory** (stack, heap, modified data).',
            'عمليات **swap space** أسرع من نظام الملفات (كتل أكبر وإدارة أبسط). الأنظمة الحديثة تقرأ ملفات البرامج الثابتة من القرص مباشرة وتستخدم الـ swap space للذاكرة غير المرتبطة بملف مثل الـ heap (**anonymous memory**).',
          ),
          chips: ['Faster than FS I/O', 'Anonymous memory (heap/stack)'],
        },
      ],
    },

    part(
      t('Performance of Demand Paging: Effective Access Time (EAT)', 'أداء Demand Paging: زمن الوصول الفعلي (EAT)'),
      t(
        'Because disk service time (`~8 ms`) is **40,000× slower** than RAM (`200 ns`), **Effective Access Time (EAT)** evaluates a demand-paging implementation by averaging fast hits and costly page faults.',
        'لأن قراءة القرص (`8 ms`) أبطأ بـ **40,000 مرة** من RAM (`200 ns`)، يُستخدم **زمن الوصول الفعلي (`EAT`)** لتقييم كفاءة تطبيق Demand Paging بدمج زمن الوصول العادي وتكلفة الـ page fault.',
      ),
    ),
    {
      kind: 'formula',
      title: t('Demand-paging Effective Access Time', 'معادلة زمن الوصول الفعلي في Demand Paging'),
      formulas: [
        {
          expr: 'EAT = (1 − p) × ma + p × (page fault overhead + swap out + swap in)',
          label: t('Effective Access Time with fault rate 0 ≤ p ≤ 1', 'زمن الوصول الفعلي باحتمال خطأ صفحة 0 ≤ p ≤ 1'),
          note: t('p = 0 means zero page faults (EAT = ma); p = 1 means every memory access faults.', 'عند p = 0 لا توجد أخطاء صفحة؛ وعند p = 1 كل وصول يسبب page fault.'),
        },
        {
          expr: 'ma = 200 ns, fault = 8 ms  ⇒  p = 0.001 → EAT = 8.2 µs (40× slower!)',
          label: t('Why p must be kept tiny', 'لماذا يجب إبقاء معدل الأخطاء ضئيلًا جدًا'),
          note: t('To keep slowdown under 10% (EAT < 220 ns), we need p < 0.0000025 (< 1 fault per 400,000 accesses).', 'لإبقاء التباطؤ أقل من 10% (`EAT < 220 ns`) نحتاج أقل من خطأ واحد كل `400,000` وصول.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'demand-eat-lab',
      title: t('Interactive Demand Paging EAT sensitivity lab', 'مختبر حساسية زمن الوصول الفعلي (EAT) في Demand Paging'),
    },

    part(
      t('Copy-on-Write (COW) & Zero-Fill-on-Demand', 'تقنية Copy-on-Write وإطارات Zero-Fill-on-Demand'),
      t(
        'After `fork()`, copying the entire parent address space is wasted work if the child soon calls `exec()`. **Copy-on-Write (COW)** lets parent and child **share** the same physical pages initially, copying a page **only when either process writes to it**.',
        'بعد استدعاء `fork()` يكون نسخ كامل ذاكرة الأب مضيعة للوقت والذاكرة خصوصًا إذا استدعى الابن `exec()`. تتيح **Copy-on-Write (COW)** للأب والابن **مشاركة نفس الصفحات الفيزيائية** مبدئيًا، ولا تُنسخ الصفحة **إلا عندما يكتب أحد الطرفين عليها**.',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'fork',
          tone: 'teal',
          title: 'Fast Process Creation (`fork` / `vfork`)',
          body: t(
            'COW delivers **efficient memory usage and faster process creation** because only modified pages are ever duplicated (unmodified read-only pages stay shared). `vfork()` suspends the parent and shares address space directly without COW when `exec()` follows immediately.',
            'تحقّق COW **استغلالًا كفؤًا للذاكرة وسرعة إنشاء العمليات** لأن النسخ يتم للصفحات المُعدَّلة فقط. بينما يعلّق `vfork()` الأب ويشارك الفضاء مباشرةً دون COW عند استدعاء `exec()` فورًا.',
          ),
          chips: ['Share until write', 'Efficient fork()', 'vfork() variant'],
        },
        {
          icon: 'shield',
          tone: 'rose',
          title: 'Zero-Fill-on-Demand Pool (Critical Timing!)',
          body: t(
            'Free frames for COW copies come from a pre-allocated **pool of zero-fill-on-demand** pages. For security, these frames are **zeroed out BEFORE being allocated** — erasing prior contents cleanly (never *while* being allocated).',
            'تُؤخذ الإطارات الحرة لنسخ COW من مجمّع صفحات **zero-fill-on-demand**. وللأمان تُصفَّر هذه الصفحات **قبل (`before`) تخصيصها** لمحو المحتوى السابق (وليس *أثناء* التخصيص).',
          ),
          chips: ['Zeroed BEFORE allocation', 'Erases previous contents'],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Virtual memory** separates logical from physical memory, letting programs exceed RAM and increasing **system throughput**.', 'تفصل **الذاكرة الافتراضية** المنطقي عن الفيزيائي فتسمح ببرامج أكبر من RAM وتزيد **إنتاجية النظام**.'),
        t('A **page fault** fires ONLY when the valid–invalid bit is **`i`** (not memory-resident), invokes the OS via a **software interrupt**, and **performs a context switch** while waiting on disk I/O.', 'يحدث **page fault** فقط عندما يكون البت **`i`** (ليست في RAM)، ويُنفَّذ عبر **software interrupt** مع إجراء **context switch** أثناء القراءة من القرص.'),
        t('**EAT** evaluates demand paging by weighting normal RAM speed against page-fault service time (`(1−p)·ma + p·faultTime`).', 'يُقيّم **EAT** كفاءة Demand Paging بحساب المتوسط المرجّح بين سرعة RAM وتكلفة الـ page fault.'),
        t('**Copy-on-Write** shares pages between parent and child **until a write occurs**; **zero-fill-on-demand** pages are zeroed **before** allocation.', 'تشارك **Copy-on-Write** الصفحات بين الأب والابن **حتى حدوث كتابة**؛ وصفحات **zero-fill-on-demand** تُصفَّر **قبل** التخصيص.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Virtual memory', definition: t('Separation of user logical memory from physical memory so only part of a program needs to reside in RAM.', 'فصل الذاكرة المنطقية للمستخدم عن الذاكرة الفيزيائية بحيث يكفي وجود جزء فقط من البرنامج في RAM.') },
    { term: 'Demand paging', definition: t('Bringing a page into physical memory only when it is actually referenced by a process.', 'جلب الصفحة إلى الذاكرة الفيزيائية فقط عندما تحتاجها العملية فعليًا.') },
    { term: 'Lazy swapper (Pager)', definition: t('A pager that never brings a page into main memory unless that page will be needed.', 'مبدّل صفحات كسول لا يجلب أي صفحة للذاكرة إلا عند الحاجة الفعلية إليها.') },
    { term: 'Page fault', definition: t('Software interrupt (trap) raised by the MMU when a process references a page whose valid–invalid bit is `i` (not in memory).', 'مقاطعة برمجية (`trap`) تطلقها الـ MMU عند طلب صفحة قيمتها `i` أي غير موجودة في RAM.') },
    { term: 'Swap space', definition: t('Dedicated disk region holding pages not currently in main memory (faster than regular file-system I/O).', 'مساحة مخصصة على القرص لحفظ الصفحات غير الموجودة حاليًا في الذاكرة الرئيسية.') },
    { term: 'Effective Access Time (EAT)', definition: t('Average memory access time factoring in page-fault probability and fault service overhead: `(1 − p)·ma + p·faultTime`.', 'متوسط زمن الوصول للذاكرة مع احتساب احتمال وتكلفة أخطاء الصفحات.') },
    { term: 'Copy-on-Write (COW)', definition: t('Optimization where parent and child share the same physical pages until either modifies a page, triggering a private copy.', 'تقنية تتيح للأب والابن مشاركة نفس الصفحات حتى لحظة الكتابة فتُنسخ الصفحة المُعدَّلة فقط.') },
    { term: 'Zero-fill-on-demand', definition: t('Free frames zeroed out BEFORE being allocated to erase previous process contents securely.', 'إطارات حرة تُصفَّر قبل تخصيصها لمحو أي بيانات سابقة بأمان.') },
  ],
}
