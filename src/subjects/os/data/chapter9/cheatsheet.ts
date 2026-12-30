import type { LText } from '../../types'
import type { CheatSheetGroup } from '../cheatsheet'

const t = (en: string, ar: string): LText => ({ en, ar })

export const chapter9CheatSheetGroups: CheatSheetGroup[] = [
  {
    id: 'c9-cs-demand-cow',
    title: 'Virtual Memory, Demand Paging, EAT & Copy-on-Write',
    titleAr: 'الـ virtual memory والـ demand paging والـ EAT والـ Copy-on-Write',
    subtitle: 'Lazy swapper · valid–invalid bit · 6-step fault · EAT formula · COW & zero-fill-on-demand',
    subtitleAr: 'lazy swapper · valid–invalid bit · الـ page fault · الـ EAT · الـ COW',
    span: 'full',
    tone: 'cyan',
    formulas: [
      {
        expr: 'EAT = (1 − p) × ma + p × (fault overhead + swap out + swap in)',
        label: t('**Demand Paging Effective Access Time (0 ≤ p ≤ 1)**', '**الـ EAT في الـ demand paging (0 ≤ p ≤ 1)**'),
        note: t('At ma = 200 ns, fault = 8 ms: p = 0.001 → 8.2 µs (40× slowdown); <10% loss requires p < 1/400,000.', 'لو ma = 200 ns والـ fault = 8 ms: مع p = 0.001 ← 8.2 µs (أبطأ 40 مرة). وعشان أقل من 10% لازم p < 1/400,000.'),
      },
      {
        expr: 'Valid–Invalid Bit: v = in RAM (hit)  |  i + legal on disk ⇒ Page Fault  |  i + illegal ⇒ Abort',
        label: t('**One Bit (`v / i`), Three Outcomes + Dirty Bit**', '**بت واحدة (`v / i`) بـ 3 حالات + الـ Dirty Bit**'),
        note: t('Dirty (modify) bit = 1 means modified → only dirty victims are written back to disk (8 ms clean vs. 16 ms dirty).', 'الـ dirty bit = 1 يعني اتعدّلت ← الـ dirty victims بس بتتكتب على الـ disk (8 ms clean قصاد 16 ms dirty).'),
      },
    ],
    points: [
      t(
        '**Virtual memory** separates user logical memory from physical memory → allows **programs larger than physical RAM**, higher CPU utilization & **system throughput**, and less load/swap I/O.',
        'الـ **virtual memory** بتفصل الـ logical عن الـ physical ← **برامج أكبر من الـ RAM**، و CPU utilization و **throughput** أعلى، و I/O أقل.',
      ),
      t(
        '**Demand paging & Lazy swapper (pager):** brings a page into memory **only when needed**; non-resident pages live in **swap space** (faster than file-system I/O; stores **anonymous memory** like heap/stack).',
        '**الـ demand paging والـ lazy swapper:** الـ page بتيجي **لما نحتاجها بس**، والباقي في الـ **swap space** (أسرع من الـ file system وفيه الـ **anonymous memory**).',
      ),
      t(
        '**Page-fault handling:** triggered by a **software interrupt (trap)** when bit = `i`; OS **performs a context switch** while waiting on disk I/O, updates PTE to `v`, and **restarts the exact instruction**.',
        '**الـ page fault:** **software interrupt (trap)** لما الـ bit تبقى `i`. الـ OS بيعمل **context switch** وهو مستني الـ disk، وبعدين يخليها `v` و**يعيد نفس الـ instruction**.',
      ),
      t(
        '**Copy-on-Write (COW):** parent and child **share pages until a write occurs** (100 pages + 2 writes → 102 frames!) → faster `fork()`. **Zero-fill-on-demand** frames are zeroed **BEFORE** allocation (never while allocating!).',
        '**الـ Copy-on-Write:** الـ parent والـ child بيشتركوا **لحد ما حد يكتب** (100 page + كتابتين ← 102 frame بس!). والـ **zero-fill-on-demand** frames بتتصفّر **قبل (BEFORE)** التخصيص مش أثنائه!',
      ),
    ],
  },
  {
    id: 'c9-cs-replacement',
    title: 'Page Replacement Algorithms, Ranking & Belady’s Anomaly',
    titleAr: 'الـ page replacement والترتيب و Belady’s Anomaly',
    subtitle: 'Faults vs. replacements · FIFO · OPT · LRU · Clock / Enhanced Second-Chance · LFU / MFU',
    subtitleAr: 'faults و replacements · FIFO · OPT · LRU · Clock و Enhanced · LFU/MFU',
    span: 'full',
    tone: 'amber',
    formulas: [
      {
        expr: 'Page Replacements = Page Faults − Initial Empty Frames Filled',
        label: t('**Page Faults vs. Page Replacements**', '**الـ page faults والـ page replacements**'),
        note: t('First unique pages into empty frames cause faults, NOT replacements! (3f FIFO: 15 faults → 12 replacements).', 'أول pages في frames فاضية = faults **مش** replacements! (FIFO بـ 3 frames: 15 faults ← 12 replacements).'),
      },
      {
        expr: 'Enhanced Second-Chance Order:  (0,0)  <  (0,1)  <  (1,0)  <  (1,1)   [pair = (ref, mod)]',
        label: t('**Enhanced Second-Chance 4-Class Victim Priority**', '**الـ 4 classes في الـ Enhanced Second-Chance**'),
        note: t('Uses reference bit and modify bit in concert — prefers (0,0) unused & clean to avoid disk write-outs.', 'بيستخدم الـ reference bit والـ modify bit مع بعض، وبيفضّل (0,0): متستخدمتش و clean، فمفيش كتابة على الـ disk.'),
      },
    ],
    table: {
      headers: [
        t('Expected rank (Best→Worst)', 'الترتيب المتوقع'),
        t('Algorithm', 'الـ algorithm'),
        t('Victim Rule', 'بيطرد مين'),
        t('Belady’s Anomaly', 'Belady’s Anomaly'),
      ],
      rows: [
        [t('**1**', '**1**'), t('**Optimal (OPT)**', '**Optimal (OPT)**'), t('Look **RIGHT**: farthest future use (guaranteed lowest)', 'بص **يمين**: الأبعد مستقبلًا (الأقل مضمون)'), t('**No**', '**لأ**')],
        [t('**2**', '**2**'), t('**LRU**', '**LRU**'), t('Look **LEFT**: oldest last use (**hits refresh!**)', 'بص **شمال**: الأقدم استخدامًا (**الـ hit يجدّد!**)'), t('**No**', '**لأ**')],
        [t('**3**', '**3**'), t('**Second-Chance (Clock)**', '**Second-Chance (Clock)**'), t('Circular FIFO + ref bit (`1→0 & keep`, `0→evict`)', 'FIFO دائري + ref bit (`1` ← صفّر وسيب؛ `0` ← طرد)'), t('**Yes**', '**أيوه**')],
        [t('**4**', '**4**'), t('**FIFO**', '**FIFO**'), t('Oldest arrival (**hits ignored**; `3f=9 → 4f=10`)', 'أقدم دخول (**الـ hit مبيغيّرش**؛ `3f=9 ← 4f=10`)'), t('**Yes**', '**أيوه**')],
      ],
    },
    points: [
      t(
        '**Counting & Buffering:** **LFU** evicts smallest reference count; **MFU** evicts largest count. **Page-buffering** keeps a free-frame pool, flushes dirty pages when disk is idle, and reclaims undamaged frames.',
        '**الـ counting والـ buffering:** الـ **LFU** بيطرد أقل عدد، والـ **MFU** أكبر عدد. والـ **page buffering**: free frames جاهزين، ونكتب الـ modified لما الـ disk يفضى، ونرجّع page لسه محتواها موجود.',
      ),
    ],
  },
  {
    id: 'c9-cs-alloc-thrash',
    title: 'Frame Allocation, Global vs. Local & Thrashing Control',
    titleAr: 'الـ frame allocation والـ global/local والـ thrashing',
    subtitle: 'Minimum frames · Equal & Proportional formulas · Global vs. Local · Working Set · PFF',
    subtitleAr: 'الحد الأدنى · equal و proportional · global و local · working set · PFF',
    span: 'full',
    tone: 'teal',
    formulas: [
      {
        expr: 'Equal: a_i = m / n   |   Proportional: S = Σ s_i ,  a_i = (s_i / S) × m',
        label: t('**Fixed Frame Allocation (Equal & Proportional)**', '**الـ fixed allocation (equal و proportional)**'),
        note: t('Equal: 100 / 5 = 20 each. Proportional: m=128, s1=30, s2=215 → a1=16, a2=112. Min frames = architecture (IBM 370 = 6).', 'الـ equal: 100 / 5 = 20 لكل واحدة. الـ proportional: m=128, s1=30, s2=215 → a1=16, a2=112. والحد الأدنى من الـ architecture (IBM 370 = 6).'),
      },
      {
        expr: 'D = Σ WSS_i   |   D > m  ⇒  Thrashing  →  Suspend / Swap Out Process',
        label: t('**Working-Set Model & Thrashing Elimination**', '**الـ working-set model وحل الـ thrashing**'),
        note: t('PFF (with local replacement): rate > upper bound → +1 frame; rate < lower bound → −1 frame.', 'الـ PFF (مع local replacement): فوق الحد ← +1 frame، وتحت الحد ← −1 frame.'),
      },
    ],
    points: [
      t(
        '**Global vs. Local Replacement:** **Global** selects a victim from **all frames** (higher throughput, variable process timing, more common). **Local** selects **only from the process’s own allocated frames** (consistent timing, isolates thrashing).',
        '**الـ global والـ local:** الـ **global** بيختار الـ victim من **كل الـ frames** (throughput أعلى والأكثر استخدامًا)، والـ **local** من **frames الـ process بس** (أثبت والـ thrashing مبينتقلش).',
      ),
      t(
        '**Thrashing vs. Swapping:** **Thrashing** = excessive page faults from **too few frames** (more time paging than executing → **decreases CPU utilization**). **Swapping** = moving whole processes in/out to control multiprogramming.',
        '**الـ thrashing والـ swapping:** الـ **thrashing** هو page faults كتير جدًا لأن الـ frames قليلة (**الـ CPU utilization بيقع**). والـ **swapping** نقل process كاملة عشان نتحكم في الـ multiprogramming.',
      ),
      t(
        '**Detect & Cure Thrashing:** Detect via **low CPU util + high paging-disk I/O** (e.g., CPU 15% + Disk 97%), **`D = Σ WSS_i > m`**, or high PFF; cure by **reducing degree of multiprogramming** (suspend/swap out a process) and isolating with local replacement.',
        '**نكتشف ونحل الـ thrashing:** **CPU قليل مع Disk مضغوط** (مثلًا CPU 15% و Disk 97%)، أو **`D > m`**، أو تخطي حد الـ PFF. والحل **نقلّل الـ degree of multiprogramming** (نوقف أو swap out لـ process) مع local replacement للعزل.',
      ),
    ],
  },
]

export const chapter9HighYieldTraps: LText[] = [
  t(
    '**Page Faults ≠ Page Replacements:** When starting with `k` empty frames, `Replacements = Faults − k` (initial cold fills are faults, not replacements).',
    '**Page Faults ≠ Page Replacements:** لو بدأنا بـ `k` frames فاضية: `Replacements = Faults − k`، لأن ملء الفاضي مش replacement.',
  ),
  t(
    '**Zero-fill-on-demand timing:** Pages are zeroed out **BEFORE** being allocated (erasing prior contents) — NOT while being allocated.',
    '**الـ zero-fill-on-demand:** الـ pages بتتصفّر **قبل (BEFORE)** ما نديها، مش أثناء التخصيص.',
  ),
  t(
    '**Page fault ≠ memory resident:** A page fault runs ONLY when the valid–invalid bit is **`i`** (NOT resident), triggers a **software interrupt**, and **DOES perform a context switch** during disk I/O.',
    '**الـ page fault مش للـ pages اللي في الـ RAM:** بس لما الـ bit تبقى **`i`**، بـ **software interrupt**، و**معاه context switch** وإحنا مستنيين الـ disk.',
  ),
  t(
    '**Belady’s Anomaly hits BOTH FIFO and Second-Chance (Clock):** Only **Optimal** and **LRU** are guaranteed immune.',
    '**الـ Belady’s Anomaly في الـ FIFO والـ Second-Chance (Clock) الاتنين:** الـ **Optimal** والـ **LRU** بس مفيهمش.',
  ),
  t(
    '**Thrashing DECREASES CPU utilization** and occurs when a process has **too FEW** frames (never too many!).',
    '**الـ thrashing بيوقّع الـ CPU utilization**، وبيحصل لما الـ frames **قليلة** (مش كتير!).',
  ),
]
