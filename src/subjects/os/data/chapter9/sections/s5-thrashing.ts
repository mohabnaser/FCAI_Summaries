import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section5Thrashing: Section = {
  id: 'c9-thrashing',
  chapterId: 'chapter-9',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Thrashing, Locality, Working-Set Model & Page-Fault Frequency',
  shortTitle: 'Thrashing & Working Set',
  estimatedMinutes: 16,
  quizId: 'quiz-c9-thrashing',
  summary: t(
    'Understand why adding processes can crash CPU utilization to near zero (Thrashing), separate Thrashing from Swapping cleanly, compute Working Sets and D > m budgets by hand, and control faults with PFF.',
    'افهم ليه تزويد الـ processes ممكن يوقّع الـ CPU لصفر (**Thrashing**)، فرّق بوضوح بين الـ **Thrashing** والـ **Swapping**، احسب الـ **Working Set** وميزانية `D > m` بالأرقام، وتحكّم في الـ faults بالـ **PFF**.',
  ),
  tldr: t(
    '**Thrashing** = processes have **too FEW frames** (`Σ localities > m`) and spend **more time paging than executing** → **CPU utilization PLUNGES**! Do NOT confuse **Thrashing** (excessive page faults from insufficient RAM) with **Swapping** (moving whole processes to manage multiprogramming). **Working Set (`WSS_i`)** = distinct active pages in the last `Δ` references; if **`D = Σ WSS_i > m` ⇒ Thrashing** → **suspend / swap out a process**! **PFF** (with **local replacement**) watches fault rate directly: above upper bound → `+1 frame` (or suspend); below lower bound → `−1 frame`.',
    'الـ **Thrashing** = الـ processes معاها **frames قليلة جدًا** (`Σ localities > m`) فتقضي **وقت في الـ paging أكتر من التنفيذ** ← **الـ CPU utilization يقع للأرض!** متلخبطش بين **Thrashing** (page faults جنونية من قلة الـ RAM) و **Swapping** (نقل process كاملة للتحكم في الـ multiprogramming). الـ **Working Set (`WSS_i`)** = الـ pages **المختلفة** النشطة في آخر `Δ` references؛ لو **`D = Σ WSS_i > m` ← Thrashing** ← **نوقف / نعمل swap out لـ process**! والـ **PFF** (مع **local replacement**) يراقب معدل الـ faults: فوق الحد ← `+1 frame`، تحت الحد ← `−1 frame`.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Suppose your **CPU is 85% idle**. Your first instinct says: *"Add more processes to keep the CPU busy!"* Wait — what if the CPU is idle ONLY because **every process is stuck waiting on the paging disk**? Adding one more process steals frames from everyone else, triggering even more page faults and crashing CPU utilization toward zero. That meltdown is **Thrashing**!',
        'تخيّل الـ **CPU فاضي بنسبة 85%**! أول فكرة هتيجي في دماغك: «نزوّد processes نشغّله!» استنى — طب لو هو فاضي بس عشان **كل الـ processes واقفة مستنية الـ paging disk**؟ كل process جديدة تدخّلها هتسرق frames من ناس أصلًا مش مكفّيها ← الـ page faults تنفجر والـ CPU يقف أكتر! الانهيار ده اسمه **Thrashing**!',
      ),
    },

    part(
      t('1 · The Thrashing Spiral, Instant Diagnosis & Thrashing vs. Swapping', '1 · إزاي الـ Thrashing بيحصل + جدول التشخيص السريع + فرقه عن الـ Swapping'),
      t(
        'When a process has **too few frames** for its active pages, faults come faster than the disk can serve them — it spends **more time paging than executing**. Notice why "low CPU utilization alone" is NOT enough to diagnose thrashing:',
        'لما الـ process معاها **frames أقل من احتياجها**، الـ page faults بتتلاحق أسرع من الـ disk — فتقضي **وقت في الـ paging أكتر من التنفيذ**. وبص في الجدول ده ليه «انخفاض الـ CPU لوحده» مش كفاية لتشخيص الـ thrashing:',
      ),
    ),
    {
      kind: 'trace',
      title: t('3-Row System Diagnosis: CPU Utilization vs. Paging-Disk Busy Time', 'جدول التشخيص السريع: بص على الـ CPU والـ Paging Disk مع بعض!'),
      headers: [
        t('CPU Util', 'استغلال الـ CPU'),
        t('Paging Disk', 'انشغال الـ Disk'),
        t('Diagnosis', 'التشخيص'),
        t('Correct OS Action', 'التصرف الصح'),
      ],
      rows: [
        {
          cells: [
            t('**`15%`** (low)', '**`15%`** (قليل)'),
            t('**`97%`** (saturated!)', '**`97%`** (مضغوط للآخر!)'),
            t('**THRASHING!**', '**THRASHING!**'),
            t('**Suspend / swap out a process** (reduce multiprogramming!)', '**وقف / اعمل swap out لـ process** (قلّل عدد الـ processes!)'),
          ],
          highlight: true,
        },
        {
          cells: [
            t('`15%` (low)', '`15%` (قليل)'),
            t('`3%` (idle)', '`3%` (فاضي)'),
            t('Simply not enough work', 'ببساطة مفيش شغل كفاية'),
            t('Safely **add a process**', 'ينفع **تزوّد process** بأمان'),
          ],
        },
        {
          cells: [
            t('`88%` (high)', '`88%` (عالي)'),
            t('`5%` (quiet)', '`5%` (هادي)'),
            t('**Healthy sweet spot**', '**الوضع المثالي**'),
            t('Keep running (`D ≤ m`)', 'سيبه شغال زي ما هو (`D ≤ m`)'),
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: t('How the Death Spiral Happens (Global Replacement Makes It Spread)', 'دوّامة الانهيار في 3 خطوات (والـ Global Replacement بينشرها)'),
      steps: [
        {
          icon: 'alert',
          tone: 'amber',
          label: '1. Too Few Frames',
          detail: t('`Σ localities > RAM` → processes fault constantly and wait on the paging disk.', '`Σ localities > RAM` ← الـ processes تعمل faults باستمرار وتقف تستنى الـ disk.'),
        },
        {
          icon: 'trending',
          tone: 'rose',
          label: '2. Wrong OS Reaction',
          detail: t('Ready queue empties → **CPU utilization drops** → scheduler misreads it and **adds more processes**!', 'الـ ready queue تفضى ← **الـ CPU utilization يقل** ← الـ OS يفهم غلط ويدخّل **processes جديدة**!'),
        },
        {
          icon: 'alert',
          tone: 'rose',
          label: '3. Total Collapse',
          detail: t('New processes steal frames (global replacement) → even more faults → **thrashing DECREASES CPU utilization** sharply as a result of **increasing the degree of multiprogramming** past RAM capacity!', 'الجداد يسرقوا frames (global replacement) ← الـ faults تزيد أكتر ← **الـ thrashing يوقّع الـ CPU utilization** نتيجة **زيادة الـ degree of multiprogramming** فوق طاقة الـ RAM!'),
        },
      ],
    },
    {
      kind: 'versus',
      left: { title: 'Thrashing', icon: 'alert', tone: 'rose', tagline: t('Unwanted page-fault meltdown', 'انهيار بسبب page faults جنونية') },
      right: { title: 'Swapping', icon: 'disk', tone: 'cyan', tagline: t('Intentional OS process transfer', 'آلية مقصودة لنقل process كاملة') },
      rows: [
        {
          aspect: t('Core definition', 'التعريف'),
          left: t('**Excessive page faults** due to **too few frames** — spending **more time paging than executing**.', '**page faults كتير جدًا** بسبب قلة الـ frames — وقت الـ paging أكتر من التنفيذ.'),
          right: t('**Moving whole processes** in and out of RAM to manage the **degree of multiprogramming**.', '**نقل processes كاملة** من وإلى الـ RAM للتحكم في الـ **degree of multiprogramming**.'),
        },
        {
          aspect: t('Relationship', 'العلاقة بينهم'),
          left: t('Failure state that **decreases CPU utilization** sharply.', 'حالة فشل بتوقّع الـ **CPU utilization** جدًا.'),
          right: t('Intentional OS tool — in fact, **swapping out a process is how the OS CURES thrashing!**', 'أداة في إيد الـ OS — بل إن **عمل swap out لـ process هو اللي بيعالج الـ thrashing!**'),
        },
      ],
    },

    part(
      t('2 · Locality, Working-Set Model (Δ) & Worked D > m Math', '2 · الـ Locality والـ Working Set (Δ) وحساب ميزانية الـ Frames بالأرقام'),
      t(
        'Programs do not jump randomly across RAM — for a stretch of time they stay inside one cluster of pages (a **locality**, like a loop and its array), then migrate to the next locality. The **Working Set** is simply the **distinct** pages a process actively used during the most recent **`Δ`** references!',
        'البرنامج مبيتنطّطش عشوائي في الـ RAM — لفترة بيفضل شغال جوه شلّة pages قريبة من بعض (**locality** زي loop والـ array بتاعتها) وبعدين ينتقل لغيرها. الـ **Working Set** ببساطة هو مجموعة الـ pages **المختلفة** اللي الـ process استخدمتها فعلًا في آخر **`Δ`** references!',
      ),
    ),
    {
      kind: 'trace',
      title: t('Worked Working-Set & Frame-Budget Examples (Count DISTINCT Pages!)', 'أمثلة محلولة للـ Working Set وميزانية الـ Frames (عدّ الـ Pages المختلفة بس!)'),
      headers: [
        t('Case', 'المثال'),
        t('Window / Demand', 'النافذة / الطلب الكلي'),
        t('Result & Decision', 'النتيجة والقرار'),
      ],
      rows: [
        {
          cells: [
            t('**Window at `t1`** (`Δ = 10`)', '**نافذة `t1`** (`Δ = 10`)'),
            t('Last 10 refs: `2, 6, 1, 5, 7, 7, 7, 7, 5, 1`', 'آخر 10 طلبات: `2, 6, 1, 5, 7, 7, 7, 7, 5, 1`'),
            t('Distinct set `{1, 2, 5, 6, 7}` → **`WSS = 5` frames** (NOT 10!)', 'المختلفين `{1, 2, 5, 6, 7}` ← **`WSS = 5` frames** (مش 10!)'),
          ],
          highlight: true,
        },
        {
          cells: [
            t('**Window at `t2`** (`Δ = 10`)', '**نافذة `t2`** (`Δ = 10`)'),
            t('Last 10 refs: `3, 4, 4, 4, 3, 4, 3, 4, 4, 4`', 'آخر 10 طلبات: `3, 4, 4, 4, 3, 4, 3, 4, 4, 4`'),
            t('Distinct set `{3, 4}` → **`WSS = 2` frames**', 'المختلفين `{3, 4}` ← **`WSS = 2` frames**'),
          ],
        },
        {
          cells: [
            t('**System Budget (`D vs. m`)**', '**ميزانية النظام (`D` قصاد `m`)**'),
            t('3 processes need `12, 20, 15` → **`D = 47`**, RAM `m = 40`', '3 عمليات محتاجين `12, 20, 15` ← **`D = 47`** والـ RAM `m = 40`'),
            t('**`47 > 40` ⇒ Thrashing!** Suspend `P1` (`12`) → **`35 ≤ 40` ✓**', '**`47 > 40` ← Thrashing!** وقّف `P1` (`12`) ← **`35 ≤ 40` ✓**'),
          ],
          highlight: true,
        },
      ],
    },
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'clock',
          tone: 'violet',
          title: 'Working-Set Model (`Δ`)',
          body: t(
            '• **Working Set `WS(t)`:** the set of pages a process is **currently using actively** (distinct pages in the last `Δ` references).\n• `Δ` too small → misses part of the active locality; `Δ` too large → spans multiple localities; `Δ = ∞` → whole program.\n• **Budget rule:** `D = Σ WSS_i`. If **`D > m`** → **Thrashing** → suspend/swap out a process!',
            '• **الـ Working Set `WS(t)`:** مجموعة الـ pages اللي الـ process **بتستخدمها فعليًا دلوقتي** (الصفحات المختلفة في آخر `Δ` references).\n• `Δ` صغيرة جدًا ← تفوّت جزء من الـ locality؛ كبيرة جدًا ← تدخّل كذا locality؛ `Δ = ∞` ← البرنامج كله.\n• **قاعدة الميزانية:** `D = Σ WSS_i`. لو **`D > m`** ← **Thrashing** ← وقّف process!',
          ),
          chips: ['Active distinct pages', 'D = Σ WSS_i > m → suspend'],
        },
        {
          icon: 'gauge',
          tone: 'teal',
          title: 'Page-Fault Frequency (PFF) — Direct Control',
          body: t(
            'No window `Δ` needed! Paired with **local replacement**, just watch each process’s **page-fault rate** between two bounds:\n• **Rate > upper bound** → **give it `+1` frame** (if none free, **suspend a process**).\n• **Rate < lower bound** → **reclaim `−1` frame** for other processes.',
            'بدون نافذة `Δ`! مع **local replacement** راقب معدل الـ faults لكل process بين حدّين:\n• **أعلى من الحد العلوي** ← **ادّيها `+1` frame** (ولو مفيش free frame **وقّف process**).\n• **أقل من الحد السفلي** ← **اسحب منها `−1` frame** عشان غيرها يستفيد بيه.',
          ),
          chips: ['Upper bound → +frame', 'Lower bound → −frame', 'Local replacement'],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'thrashing-working-set',
      title: t('Interactive Thrashing Curve, PFF Bounds & Working-Set Window (Δ) Explorer', 'جرّب منحنى الـ Thrashing والـ PFF وحرّك نافذة الـ Working Set (Δ)'),
    },

    part(
      t('3 · Complete 3-Part Chain: Cause → Detect → Eliminate', '3 · الخلاصة الكاملة في 3 خطوات: السبب ← الاكتشاف ← العلاج'),
      t(
        'Keep all three pieces in strict order — and remember that **local replacement** *limits the spread* of thrashing to one process, while **reducing multiprogramming** actually *eliminates* it:',
        'احفظ الـ 3 خطوات دول بالترتيب — وافتكر إن الـ **local replacement** *بيمنع انتشار* الـ thrashing لباقي الـ processes، لكن **تقليل الـ multiprogramming** هو اللي *بيقضي عليه*:',
      ),
    ),
    {
      kind: 'flow',
      steps: [
        {
          icon: 'alert',
          tone: 'amber',
          label: '1. Cause',
          detail: t('Processes do **not** have enough frames for their active localities (`Σ localities > m`), so paging dominates execution.', 'الـ processes **معهاش frames كفاية** للـ localities النشطة (`Σ localities > m`)، فوقت الـ paging يغلب التنفيذ.'),
        },
        {
          icon: 'search',
          tone: 'cyan',
          label: '2. Detect',
          detail: t('**Low CPU utilization WITH high paging-disk I/O / fault rate**, OR **`D = Σ WSS_i > m`**, OR **PFF above upper bound**.', '**انخفاض الـ CPU utilization مع ارتفاع الـ paging disk / fault rate**، أو **`D > m`**، أو **تخطي حد الـ PFF العلوي**.'),
        },
        {
          icon: 'check',
          tone: 'teal',
          label: '3. Eliminate',
          detail: t('**Suspend / swap out** one or more processes to **reduce the degree of multiprogramming** and redistribute their frames (+ use local or priority replacement to isolate).', '**وقّف / اعمل swap out** لـ process أو أكتر عشان **تقلّل الـ degree of multiprogramming** وتوزّع الـ frames بتاعتها على الباقي (+ local أو priority replacement للعزل).'),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Thrashing** happens from **too FEW frames** (`Σ localities > m`) and **DECREASES CPU utilization** as the degree of multiprogramming climbs past RAM capacity (distinct from intentional **swapping**).', 'الـ **Thrashing** سببه **قلة الـ frames** وبيوقّع الـ **CPU utilization** لما نزوّد الـ degree of multiprogramming فوق طاقة الـ RAM (غير الـ **Swapping** المقصود).'),
        t('**Working Set** = distinct active pages in window `Δ`; if **`D = Σ WSS_i > m`**, suspend a process.', 'الـ **Working Set** = الـ pages المختلفة في آخر `Δ`؛ لو **`D > m`** نوقف process.'),
        t('**PFF** (with **local replacement**): rate > upper bound → `+frame` (or suspend); rate < lower bound → `−frame`.', 'الـ **PFF** (مع **local replacement**): فوق الحد ← `+frame`، تحت الحد ← `−frame`.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Thrashing', definition: t('Excessive paging activity when a process lacks enough frames, spending more time paging than executing and causing CPU utilization to plunge.', 'انشغال النظام بالـ paging أكتر من التنفيذ بسبب قلة الـ frames، فيقع الـ CPU utilization جدًا.') },
    { term: 'Locality model', definition: t('Principle that a process actively references a clustered set of pages (a locality) and migrates from one locality to another over time.', 'الـ process بتستخدم مجموعة pages قريبة مع بعض (locality) وتنتقل من مجموعة للتانية.') },
    { term: 'Working set (WSS)', definition: t('The set of pages a process is currently using actively, approximated by the distinct pages referenced in the last `Δ` references.', 'الـ pages المختلفة اللي الـ process بتستخدمها فعليًا دلوقتي في آخر `Δ` references.') },
    { term: 'Page-Fault Frequency (PFF)', definition: t('Direct thrashing control using local replacement with upper/lower fault-rate bounds to add or remove frames.', 'التحكم المباشر بمعدل الـ page faults بحد علوي وسفلي لزيادة أو سحب frames (مع local replacement).') },
  ],
}
