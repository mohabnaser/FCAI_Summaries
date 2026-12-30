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
    'Virtual memory lets a 40 GB program run smoothly on 16 GB of RAM by loading pages only when needed (demand paging) — raising throughput, cutting I/O, and speeding up fork() with Copy-on-Write.',
    'الـ Virtual Memory بتخلي برنامج حجمه `40 GB` يشتغل عادي على RAM `16 GB` بإننا نجيب الـ pages وقت ما نحتاجها بس (**Demand Paging**) — وده يزوّد الـ throughput، يقلّل الـ I/O، ويسرّع الـ `fork()` بالـ **Copy-on-Write**.',
  ),
  tldr: t(
    '**Virtual memory** separates logical memory from physical RAM → programs **larger than RAM**, higher CPU utilization & **throughput**, less I/O. **Demand paging** uses a **lazy swapper (pager)** and a **valid–invalid bit** (`v` = in RAM, `i` = on disk → **page fault** via **software interrupt** + **context switch** during disk read, OR illegal → **abort**). Performance: **`EAT = (1 − p)·ma + p·faultTime`** (keep `p` tiny!). **Copy-on-Write (COW)** shares pages after `fork()` until a write copies only the modified page from a **zero-fill-on-demand** pool (zeroed **BEFORE** allocation!).',
    'الـ **Virtual Memory** بتفصل الـ logical عن الـ physical ← **برامج أكبر من الـ RAM** و **throughput** أعلى و I/O أقل. الـ **Demand Paging** بيستخدم **lazy swapper (pager)** و **valid–invalid bit** (`v` في الـ RAM، `i` على الـ disk ← **page fault** بـ **software interrupt** ومعاه **context switch** وقت الـ disk، أو غير مسموح ← **abort**). الأداء: **`EAT = (1 − p)·ma + p·faultTime`**. والـ **Copy-on-Write** يشارك الـ pages بعد `fork()` لحد ما حد يكتب، وياخد frames من الـ **zero-fill-on-demand** المتصفّرة **قبل (BEFORE)** التخصيص!',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Imagine a **40 GB video game** running smoothly on a laptop with only **16 GB of RAM**. How is that possible? You are playing **one level** right now — the other levels sit quietly on disk until you walk into them. **Virtual memory** does the exact same thing automatically for every program: keep only the needed pages in RAM (**demand paging**) and leave the rest on disk.',
        'تخيّل عندك **لعبة حجمها 40 GB** وشغالة زي الفل على جهاز فيه **16 GB RAM** بس! إزاي؟ لأنك دلوقتي في **level واحد** بس، وباقي الـ levels قاعدة على الـ disk ومحدش طلبها. الـ **Virtual Memory** بيعمل كده بالظبط لكل برنامج: بيحط في الـ RAM الـ pages اللي شغال بيها دلوقتي بس (**Demand Paging**) ويسيب الباقي على الـ disk.',
      ),
    },

    part(
      t('1 · Virtual Memory & the Lazy Swapper (Pager)', '1 · يعني إيه Virtual Memory و Lazy Swapper؟'),
      t(
        'In Chapter 8, the whole process had to sit in RAM before running. Yet most code (error handlers, rarely used menus, huge arrays) sits untouched. Separating **user logical memory** from **physical RAM** unlocks three immediate wins:',
        'في Chapter 8 كان لازم الـ process كلها تدخل الـ RAM عشان تشتغل — مع إن أغلب الكود (زي الـ error handling والقوائم النادرة) مبيتلمسش! لما نفصل الـ **logical memory** عن الـ **physical RAM** بنكسب 3 حاجات فورًا:',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'layers',
          tone: 'cyan',
          title: 'Bigger Programs + Higher Throughput',
          body: t(
            '• Programs can be **much larger than physical RAM** (no manual overlays needed).\n• Each process uses fewer frames → **more processes fit in RAM** → **higher CPU utilization & system throughput** with **less load/swap I/O**.',
            '• ينفع نشغّل **برامج أكبر من حجم الـ RAM** نفسها.\n• كل process بتاخد frames أقل ← **processes أكتر تشتغل مع بعض** ← **CPU utilization و throughput أعلى** و I/O أقل.',
          ),
          chips: ['Logical > Physical', '↑ Throughput', '↓ Load/swap I/O'],
        },
        {
          icon: 'disk',
          tone: 'violet',
          title: 'Lazy Swapper (Pager) & Swap Space',
          body: t(
            '• A **lazy swapper (pager)** **never brings a page into RAM unless that page is actually needed**.\n• Non-resident pages sit in **swap space** on disk (**faster than file-system I/O**; stores **anonymous memory** like heap & stack).',
            '• الـ **lazy swapper (pager)** **مبيجيبش أي page للـ RAM إلا لما تتطلب فعلًا**.\n• الـ pages اللي مش في الـ RAM بتقعد في الـ **swap space** على الـ disk (**أسرع من الـ file system** وبيشيل الـ **anonymous memory** زي الـ heap والـ stack).',
          ),
          chips: ['Load only when needed', 'Swap space > FS I/O'],
        },
      ],
    },

    part(
      t('2 · One Bit (v / i), Three Outcomes & Handling a Page Fault', '2 · بت واحدة (v / i) بتعمل 3 حالات + خطوات الـ Page Fault بالأرقام'),
      t(
        'Watch out for a subtle change from Chapter 8! Earlier, `i` simply meant "illegal address." Now `i` means **NOT in RAM** — which could be either a **legal page waiting on disk** OR an **illegal address**. The MMU cannot tell them apart, so both trap to the OS and the OS decides:',
        'خد بالك من تغيير مهم جدًا عن Chapter 8! هناك كانت `i` معناها «عنوان مش بتاعك» بس. هنا `i` معناها **مش موجودة في الـ RAM دلوقتي** — وممكن تكون **قانونية بس لسه على الـ disk** أو **غير قانونية أصلًا**. الـ hardware مبيفرقش بينهم، ففي الحالتين بيبعت Trap للـ OS وهو اللي يقرر:',
      ),
    ),
    {
      kind: 'trace',
      title: t('Valid–Invalid Bit: One Bit, Three Outcomes', 'جدول الحالات التلاتة للـ Valid–Invalid Bit'),
      headers: [
        t('Page status', 'حالة الـ Page'),
        t('Bit', 'البت'),
        t('Who decides?', 'مين يقرر؟'),
        t('Result', 'النتيجة'),
      ],
      rows: [
        {
          cells: [
            t('Legal page, **already memory-resident in RAM**', 'قانونية و**موجودة فعليًا (`memory-resident`) في الـ RAM**'),
            t('`v`', '`v`'),
            t('MMU directly', 'الـ MMU مباشرة'),
            t('**Normal memory access** (no fault!)', '**قراءة عادية** (مفيش page fault!)'),
          ],
          highlight: true,
        },
        {
          cells: [
            t('Legal page, **still on disk**', 'قانونية بس **لسه على الـ disk**'),
            t('`i`', '`i`'),
            t('Trap → OS checks internal table', 'Trap ← الـ OS يفحص جدوله'),
            t('**Page fault serviced** (load page into RAM)', '**Page Fault** (جيب الـ page من الـ disk)'),
          ],
          highlight: true,
        },
        {
          cells: [
            t('Outside the process’s space', 'برا حدود الـ process أصلًا'),
            t('`i`', '`i`'),
            t('Trap → OS checks internal table', 'Trap ← الـ OS يفحص جدوله'),
            t('**Invalid reference → Abort!**', '**عنوان غير قانوني ← Abort (إيقاف)!**'),
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: t('Worked Page Fault Example: load 12388 (page size = 4096 → p = 3, d = 100; free frame = 9)', 'مثال عملي بالأرقام: load 12388 (حجم الصفحة 4096 ← p = 3 و d = 100 والـ free frame = 9)'),
      steps: [
        {
          icon: 'alert',
          tone: 'rose',
          label: '1. Trap (Software Interrupt)',
          detail: t('MMU looks up `p = 3`, sees **`i`**, and fires a **software interrupt (trap)** to the OS. OS saves registers and checks its table: `p = 3` is legal and on disk!', 'الـ MMU يلاقي `p = 3` عندها **`i`** ← يعمل **software interrupt (trap)** للـ OS. الـ OS يحفظ الـ registers ويتأكد إنها قانونية على الـ disk.'),
        },
        {
          icon: 'disk',
          tone: 'amber',
          label: '2. Disk Read + Context Switch',
          detail: t('OS grabs **free frame `9`**, starts reading page `3` from **swap space**, and **performs a context switch** so another process uses the CPU during the slow `8 ms` disk read!', 'الـ OS ياخد **free frame `9`**، يطلب قراءة page `3` من الـ **swap space**، ويعمل **context switch** يشغّل process تانية طول وقت الـ disk البطيء (`8 ms`)!'),
        },
        {
          icon: 'check',
          tone: 'teal',
          label: '3. Update Page Table → `v`',
          detail: t('Disk finishes and interrupts the CPU. OS writes **`frame 9 | v`** into page-table entry `3` and puts the process back in the ready queue.', 'الـ disk يخلص ويبعت interrupt ← الـ OS يكتب **`frame 9 | v`** في الصف `3` ويرجّع الـ process للـ ready queue.'),
        },
        {
          icon: 'play',
          tone: 'cyan',
          label: '4. Restart Exact Instruction!',
          detail: t('CPU restores state and **restarts `load 12388`** (NOT the next instruction!). Now `p = 3` is `v` → **`9 × 4096 + 100 = 36964`** succeeds!', 'الـ CPU يرجّع الـ state و**يعيد نفس الـ `load 12388` من أولها** (مش اللي بعدها!). المرة دي `v` ← العنوان **`36964`** يشتغل فورًا!'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'demand-paging-fault',
      title: t('Interactive 6-step page-fault walkthrough & Copy-on-Write visualizer', 'جرّب الـ 6 خطوات للـ Page Fault والـ Copy-on-Write بالرسم'),
    },

    part(
      t('3 · Demand-Paging Performance: Effective Access Time (EAT)', '3 · سرعة الـ Demand Paging: معادلة الـ EAT خطوة بخطوة'),
      t(
        '**Effective Access Time (EAT)** is the **average time to access memory considering page faults** — the standard measure used to **evaluate a demand-paging implementation**. A normal RAM access takes **`200 ns`**, while a disk page fault takes **`8 ms = 8,000,000 ns`** (**40,000× slower!**). Let `p` (`0 ≤ p ≤ 1`) be the page-fault probability (`p = 0` → zero faults; `p = 1` → every access faults):',
        'الـ **Effective Access Time (EAT)** هو **متوسط وقت الوصول للـ memory مع حساب تكلفة الـ page faults** — وهو المقياس الأساسي لتقييم كفاءة الـ demand paging. قراءة عادية من الـ RAM تاخد **`200 ns`**، لكن page fault واحد من الـ disk ياخد **`8 ms = 8,000,000 ns`** (**أبطأ 40,000 مرة!**). لو `p` هو احتمال الـ page fault (`0 ≤ p ≤ 1`)، شوف بالأرقام ليه لازم `p` تبقى صغيرة جدًا:',
      ),
    ),
    {
      kind: 'formula',
      title: t('Demand-Paging Effective Access Time (EAT)', 'معادلة الـ EAT في الـ Demand Paging'),
      formulas: [
        {
          expr: 'EAT = (1 − p) × ma + p × (page fault time)',
          label: t('`ma` = RAM access time · `p` = fault probability · `fault time` = overhead + swap out + swap in', '`ma` = وقت الـ RAM · `p` = احتمال الـ fault · `fault time` = وقت الخدمة + النقل من/إلى الـ disk'),
          note: t(
            'Always convert to the SAME unit first (`8 ms = 8,000,000 ns`)! Contrast with Chapter 8 TLB EAT: TLB miss adds 1 RAM access (`ns`), while page fault adds disk I/O (`ms`).',
            'دايمًا وحّد الوحدات الأول (`8 ms = 8,000,000 ns`)! وفرّقها عن EAT الـ TLB في Chapter 8: هناك الغرامة قراءة RAM زيادة (بالـ `ns`)، هنا الغرامة قراءة Disk (بالـ `ms`)!',
          ),
        },
      ],
    },
    {
      kind: 'trace',
      title: t('Worked EAT Math: ma = 200 ns, page fault = 8 ms (8,000,000 ns)', 'حساب الـ EAT بالأرقام: ma = 200 ns و page fault = 8 ms'),
      headers: [
        t('Question', 'المطلوب'),
        t('Step-by-step substitution', 'التعويض خطوة بخطوة'),
        t('Result', 'النتيجة'),
      ],
      rows: [
        {
          cells: [
            t('`p = 0.001` (1 fault per 1,000 accesses)', '`p = 0.001` (خطأ واحد كل 1,000 قراءة)'),
            t('`(0.999 × 200) + (0.001 × 8,000,000) = 199.8 + 8000`', '`(0.999 × 200) + (0.001 × 8,000,000) = 199.8 + 8000`'),
            t('**`8,199.8 ns ≈ 8.2 µs`** (**40× slower!**)', '**`8.2 µs`** (**أبطأ 40 مرة!**)'),
          ],
          highlight: true,
        },
        {
          cells: [
            t('Keep slowdown **`< 10%`** (`EAT < 220 ns`)', 'عايزين البطء **أقل من `10%`** (`EAT < 220 ns`)'),
            t('`200 + 7,999,800 p < 220` ⇒ `p < 20 / 7,999,800`', '`200 + 7,999,800 p < 220` ← `p < 20 / 7,999,800`'),
            t('**`p < 1 / 400,000`** (`< 0.0000025`)', '**أقل من fault واحد كل `400,000` قراءة!**'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'demand-eat-lab',
      title: t('Interactive Demand Paging EAT sensitivity lab', 'جرّب تغيّر الـ p وشوف تأثيره على الـ EAT'),
    },

    part(
      t('4 · Copy-on-Write (COW) & Zero-Fill-on-Demand', '4 · الـ Copy-on-Write (COW) والـ Zero-Fill-on-Demand'),
      t(
        'Remember `fork()` from Chapter 3? Normally copying a **100-page** parent uses **200 frames** — and then the child immediately calls `exec()` and throws the whole copy away! **Copy-on-Write** delivers **efficient memory usage and faster process creation**: parent and child share the exact same `100` frames until one of them **writes** to a page, copying **only that modified page**.',
        'فاكر `fork()` من Chapter 3؟ لو الـ parent عنده **100 page** ونسخناهم كلهم للـ child هنحجز **200 frame** — وبعد ثانية الـ child ينادي `exec()` ويرمي النسخة كلها! الـ **Copy-on-Write** بيحقق **استغلال أكفأ للـ memory وإنشاء أسرع للـ processes**: الـ parent والـ child يشاركوا نفس الـ `100` frame، ومننسخش أي page **إلا لما واحد فيهم يكتب فيها**!',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'fork',
          tone: 'teal',
          title: 'Worked COW Frame Count (`fork()`)',
          body: t(
            '• Parent has `100` pages → right after `fork()`, total = **`100` frames** (child reads all 100 → **`0` copies**!).\n• Child writes pages `4`, `9`, then writes page `4` again → only **2 copies** (**`102` frames total**; 2nd write to page `4` needs no copy!).',
            '• الـ parent عنده `100` page ← بعد `fork()` المجموع لسه **`100` frame** (لو الـ child قرأ بس ← **`0` نسخ**!).\n• لو الـ child كتب في page `4` و `9` وكتب في `4` تاني ← **نسختين بس** (**`102` frame**؛ الكتابة التانية في `4` مبتنسخش تاني!).',
          ),
          chips: ['Share until write', '100 → 102 frames', 'Faster fork()'],
        },
        {
          icon: 'shield',
          tone: 'rose',
          title: 'Zero-Fill-on-Demand (Critical Timing!)',
          body: t(
            '• Fresh frames for COW copies come from a pre-allocated **zero-fill-on-demand** pool.\n• For security (erasing old data), these frames are **zeroed out BEFORE being allocated** — NEVER *while* being allocated!',
            '• الـ frames الجديدة لنسخ الـ COW بتيجي من مخزون **zero-fill-on-demand**.\n• عشان الأمان ومسح البيانات القديمة، الـ frames دي بتتصفّر **قبل (BEFORE)** ما تتخصّص للـ process — مش *أثناء* التخصيص أبدًا!',
          ),
          chips: ['Zeroed BEFORE allocation', 'Erases old data'],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Virtual memory** lets programs exceed physical RAM, raising **CPU utilization & throughput** while cutting I/O.', 'الـ **Virtual Memory** تشغّل برامج أكبر من الـ RAM وترفع الـ **throughput** وتقلّل الـ I/O.'),
        t('**Valid–invalid bit:** `v` = resident (no fault); `i` = traps via **software interrupt** → OS aborts if illegal, or services **page fault** with a **context switch** during disk I/O, sets `v`, and **restarts the same instruction**.', 'بت **`v / i`**: `v` يعني في الـ RAM؛ `i` يعمل **software interrupt** ← إما abort أو **page fault** مع **context switch** وقت الـ disk ثم `v` و**إعادة نفس الـ instruction**.'),
        t('**`EAT = (1 − p)·ma + p·faultTime`** — unify units (`ms → ns`) first; keeping slowdown `< 10%` needs `p < 1/400,000`.', '**`EAT = (1 − p)·ma + p·faultTime`** — وحّد الوحدات الأول (`ms` إلى `ns`)؛ عشان البطء يبقى أقل من `10%` لازم `p < 1/400,000`.'),
        t('**Copy-on-Write** shares pages until a write copies only the modified page; **zero-fill-on-demand** frames are zeroed **BEFORE** allocation.', 'الـ **Copy-on-Write** يشارك الـ pages لحد ما حد يكتب؛ والـ **zero-fill-on-demand** بيتصفّر **قبل** التخصيص.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Virtual memory', definition: t('Separation of user logical memory from physical memory so only part of a program needs to reside in RAM.', 'فصل الـ logical memory عن الـ physical memory، فكفاية جزء من البرنامج بس يبقى في الـ RAM.') },
    { term: 'Demand paging', definition: t('Bringing a page into physical memory only when it is actually referenced by a process.', 'تحميل الـ page في الـ RAM وقت ما الـ process تطلبها بس.') },
    { term: 'Lazy swapper (Pager)', definition: t('A pager that never brings a page into main memory unless that page will be needed.', 'مبيجيبش page للـ RAM إلا لو محتاجينها فعلًا.') },
    { term: 'Page fault', definition: t('Software interrupt (trap) raised by the MMU when a process references a page whose valid–invalid bit is `i` (not in memory).', 'trap (software interrupt) بيحصل لما نطلب page الـ bit بتاعتها `i` (مش في الـ RAM).') },
    { term: 'Swap space', definition: t('Dedicated disk region holding pages not currently in main memory (faster than regular file-system I/O).', 'مكان مخصّص على الـ disk للـ pages اللي مش في الـ RAM (أسرع من الـ file system).') },
    { term: 'Effective Access Time (EAT)', definition: t('Average memory access time factoring in page-fault probability and fault service overhead: `(1 − p)·ma + p·faultTime`.', 'متوسط وقت الوصول للـ memory بعد حساب احتمال وتكلفة الـ page faults.') },
    { term: 'Copy-on-Write (COW)', definition: t('Optimization where parent and child share the same physical pages until either modifies a page, triggering a private copy.', 'الـ parent والـ child يشاركوا نفس الـ pages، والنسخ بيحصل للـ page اللي اتكتب فيها بس.') },
    { term: 'Zero-fill-on-demand', definition: t('Free frames zeroed out BEFORE being allocated to erase previous process contents securely.', 'free frames بتتصفّر قبل التخصيص عشان تمسح أي بيانات قديمة بأمان.') },
  ],
}
