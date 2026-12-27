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
  summary: t('When processes lack enough frames for their active localities, the system collapses into thrashing — spending more time paging than executing. Prevent and cure it using the Locality / Working-Set model and Page-Fault Frequency bounds.', 'لو الـ processes معاها frames أقل من الـ **localities** بتاعتها، النظام بيدخل في **thrashing**: وقته في الـ paging أكتر من التنفيذ. وبنكتشفه ونحله بالـ **working set** والـ **Page-Fault Frequency (PFF)**.'),
  tldr: t('**Thrashing** = a process does **not** have enough frames and spends **more time paging than executing**, causing **low CPU utilization** as the degree of multiprogramming climbs too high (`Σ locality sizes > RAM`). Do not confuse **thrashing** (excessive page faults from insufficient RAM) with **swapping** (moving whole processes in/out to manage multiprogramming). **Working-Set Model:** active pages in window `Δ` give `WSS_i`; if `D = Σ WSS_i > m ⇒ Thrashing` → **suspend/swap out** a process. **PFF** uses upper/lower fault-rate bounds with **local replacement** to add or remove frames directly.', 'الـ **thrashing** بيحصل لما الـ process معاها frames **قليلة**، فبتقضي **وقت في الـ paging أكتر من التنفيذ**، والـ **CPU utilization** بيقع لما نزوّد processes (`Σ localities > RAM`). ومتلخبطش بين الـ **thrashing** (page faults كتير جدًا) والـ **swapping** (نقل process كاملة). في الـ **working set** لو `D = Σ WSS_i > m` فيه thrashing ونوقف process. والـ **PFF** بيظبط الـ frames بحد فوق وحد تحت مع **local replacement**.'),
  blocks: [
    {
      kind: 'lead',
      text: t('If a process does **not** have enough frames to hold the pages it actively uses, every instruction triggers a page fault, evicting a page that is needed again milliseconds later. The process becomes **busy swapping pages in and out** — spending **more time paging than executing** — a collapse called **thrashing**.', 'لو الـ process **مش** معاها frames كفاية للـ pages اللي بتستخدمها، كل fault هيطرد page هنحتاجها بعد لحظة. فبتقضي **وقت في الـ paging أكتر من التنفيذ**، وده الـ **thrashing**.'),
    },

    part(
      t('The Thrashing Spiral & Thrashing vs. Swapping', 'الـ thrashing بيحصل إزاي، والفرق بينه وبين الـ swapping'),
      t('Imagine a desk that is too small for the books you need: every time you open one book you must put another away, and a minute later you need it back. You spend all your time moving books and never read. This is **thrashing**. In a computer, all processes are waiting for the disk, so the CPU is idle, and CPU utilization suddenly falls instead of staying high.', 'تخيل مكتب صغير على الكتب اللي محتاجها: كل ما تفتح كتاب لازم تشيل واحد، وبعد دقيقة تحتاجه تاني. هتقضي وقتك كله بتنقل كتب ومش بتذاكر. ده الـ **thrashing**. في الكمبيوتر كل الـ processes بتبقى مستنية الـ disk، فالـ CPU فاضي، والـ CPU utilization بيقع فجأة بدل ما يفضل عالي.'),
    ),
    {
      kind: 'flow',
      steps: [
        {
          icon: 'alert',
          tone: 'amber',
          label: '1. Too Few Frames → Fault Storm',
          detail: t('Processes lack enough frames for their active pages (`Σ locality > RAM`), so page-fault rate surges and threads block waiting on the paging disk.', 'الـ frames أقل من الـ localities (`Σ locality > RAM`)، فالـ page faults بتزيد والـ processes بتقف تستنى الـ disk.'),
        },
        {
          icon: 'trending',
          tone: 'rose',
          label: '2. Low CPU Util → Wrong OS Reaction',
          detail: t('Ready queue empties and **CPU utilization drops**. The medium/long-term scheduler misreads low CPU utilization as idle capacity and **increases the degree of multiprogramming**.', 'الـ ready queue بتفضى والـ **CPU utilization** بيقل، فالـ OS بيفتكر غلط إن الـ CPU مش لاقي شغل ويدخّل **processes جديدة**.'),
        },
        {
          icon: 'alert',
          tone: 'rose',
          label: '3. Total Collapse (Thrashing)',
          detail: t('Global replacement steals frames from existing processes → even more faults → **thrashing decreases CPU utilization** drastically while paging-disk I/O hits 100%.', 'الجداد بياخدوا frames من القدام (global replacement) ← الـ faults بتزيد أكتر ← **الـ CPU utilization بيقع** والـ disk شغّال على طول.'),
        },
      ],
    },
    {
      kind: 'versus',
      left: { title: 'Thrashing', icon: 'alert', tone: 'rose', tagline: t('Excessive page-fault collapse', 'page faults كتير جدًا والنظام بيقع') },
      right: { title: 'Swapping', icon: 'disk', tone: 'cyan', tagline: t('Controlled process-level transfer', 'نقل process كاملة بقرار من الـ OS') },
      rows: [
        {
          aspect: t('Core definition', 'يعني إيه'),
          left: t('The **phenomenon of excessive page faults** due to insufficient memory — processes spend **more time paging than executing**.', '**page faults كتير جدًا** بسبب memory قليلة: وقت الـ paging أكتر من وقت التنفيذ.'),
          right: t('The **technique of moving whole processes** in and out of memory to manage/adjust the **degree of multiprogramming**.', '**طريقة ننقل بيها processes كاملة** بين الـ memory والـ disk عشان نتحكم في الـ **degree of multiprogramming**.'),
        },
        {
          aspect: t('Effect on system', 'تأثيره'),
          left: t('Unwanted failure state that **decreases CPU utilization** sharply; cured by suspending/swapping out processes.', 'مشكلة مش عايزينها، و**الـ CPU utilization بيقع**. الحل إننا نوقف أو نعمل swap out لـ process أو أكتر.'),
          right: t('Intentional OS mechanism (in fact, **swapping out** a process is how the OS **eliminates thrashing**!).', 'حاجة الـ OS بيعملها عن قصد (وكمان الـ **swap out** لـ process هو اللي بيحل الـ thrashing!).'),
        },
      ],
    },

    part(
      t('Locality Model & the Working-Set Model', 'الـ locality model والـ working-set model'),
      t('Programs do not use pages at random. For a while they work with one group of pages, such as a loop and its array, then move to another group; such a group is a **locality**. If a process has enough frames for its current locality, it runs well. So we measure it: look at the last `Δ` references and count the **different** pages. That is its **working set**. If the total for all processes is more than the frames we have, thrashing begins.', 'البرامج مبتستخدمش الـ pages عشوائي. لفترة بتشتغل على مجموعة pages، زي loop والـ array بتاعتها، وبعدين تنتقل لمجموعة تانية، والمجموعة دي اسمها **locality**. لو الـ process معاها frames تكفي الـ locality بتاعتها هتشتغل كويس. فبنقيسها: بص على آخر `Δ` references وعدّ الـ pages **المختلفة**. ده الـ **working set**. ولو مجموع كل الـ processes أكبر من الـ frames اللي عندنا، الـ thrashing بيبدأ.'),
    ),
    {
      kind: 'formula',
      title: t('Working-Set Window (Δ) & Thrashing Condition', 'الـ working-set window (Δ) وشرط الـ thrashing'),
      formulas: [
        {
          expr: 'Working Set WS(t) = set of pages actively used in the most recent Δ references',
          label: t('Approximates a process’s current active locality', 'بيقرّبلنا الـ pages اللي الـ process بتستخدمها دلوقتي'),
          note: t('Δ too small → misses full locality; Δ too large → spans several localities; Δ = ∞ → entire program.', 'الـ Δ لو صغيرة أوي مش هتغطي الـ locality كلها، ولو كبيرة أوي هتاخد كذا locality، ولو Δ = ∞ هتاخد البرنامج كله.'),
        },
        {
          expr: 'D = Σ WSS_i   |   If  D > m  ⇒  Thrashing  →  Suspend / Swap Out a Process',
          label: t('Total frame demand D vs. available frames m', 'مجموع الـ frames المطلوبة D والمتاح m'),
          note: t('When D ≤ m, another process can be admitted; when D > m, suspend/swap out a process and redistribute its frames.', 'لو D ≤ m ينفع ندخّل process تانية. لو D > m فيه thrashing، فنوقف process وندّي الـ frames بتاعتها للباقي.'),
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
          title: 'Timer-Interrupt Approximation of WSS',
          body: t('Tracking `Δ` on every reference is costly, so the OS uses a **fixed-interval timer interrupt** + **reference bits**: e.g., for `Δ = 10,000`, interrupt every `5,000` references and keep `2` history bits per page (copy & clear ref bit each tick; if any bit = `1`, page is in the working set). More bits (e.g., `10` bits every `1,000` refs) improve accuracy.', 'عشان منتابعش كل reference، بنقرّب الـ working set بـ **timer interrupt كل فترة** و **reference bits**. مثلًا لو `Δ = 10,000`: interrupt كل `5,000` reference ونحتفظ بـ 2 bits لكل page (لو أي واحدة `= 1` تبقى الـ page في الـ working set).'),
          chips: ['Fixed-interval timer', '2 bits @ 5,000 refs', '10 bits → sharper'],
        },
        {
          icon: 'gauge',
          tone: 'teal',
          title: 'Page-Fault Frequency (PFF) & Detection/Cure',
          body: t('A more direct controller paired with **local replacement**:\n• **Detection:** low CPU utilization + high page-fault rate / paging-disk I/O (or `D > m`, or PFF above **upper bound**).\n• **Action:** PFF > upper bound → **allocate another frame** (or suspend a process if none are free); PFF < lower bound → **reclaim a frame**.', 'طريقة مباشرة أكتر مع **local replacement**:\n• **نكتشفه:** الـ CPU utilization قليل والـ page-fault rate عالي (أو `D > m` أو عدّينا الحد اللي فوق في الـ PFF).\n• **نحله:** فوق الحد ← **ندّيها frame** (أو نوقف process لو مفيش)، وتحت الحد ← **ناخد منها frame**.'),
          chips: ['Upper bound → +frame', 'Lower bound → −frame', 'Local replacement'],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'thrashing-working-set',
      title: t('Interactive Thrashing Curve, PFF Bounds & Working-Set Window (Δ) Explorer', 'جرّب منحنى الـ thrashing والـ PFF والـ working set'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Working Sets & Page-Fault Peaks / Valleys', 'الـ working set والـ page-fault rate بيطلع وينزل'),
      body: t('As a process transitions into a **new locality**, its page-fault rate spikes (**peak**) while loading the new pages, then drops into a **valley** once the new working set stabilizes in RAM — repeating in waves throughout execution.', 'لما الـ process تدخل **locality جديدة** الـ page-fault rate بيطلع (**peak**) وهي بتحمّل الـ pages، وبعدين بينزل (**valley**) لما الـ working set الجديد يبقى كله في الـ memory.'),
    },
    {
      kind: 'recap',
      items: [
        t('**Thrashing** happens when processes have **too few frames** (`Σ localities > RAM`), spending **more time paging than executing** and **decreasing CPU utilization**.', 'الـ **thrashing** بيحصل لما الـ frames **قليلة** (`Σ localities > RAM`)، فالـ paging أكتر من التنفيذ والـ CPU utilization بيقع.'),
        t('**Detect thrashing** via low CPU utilization + high paging-disk activity, `D = Σ WSS_i > m`, or PFF exceeding its upper bound; **eliminate it** by **suspending/swapping out** processes (reducing degree of multiprogramming) and using local/priority replacement.', '**نكتشفه**: CPU utilization قليل و paging كتير، أو `D > m`، أو فوق حد الـ PFF. **نحله**: نوقف أو نعمل swap out لـ processes (نقلل الـ degree of multiprogramming)، ومعاه local replacement.'),
        t('The **working set** is the set of pages a process is **currently using actively** (approximated by window `Δ`).', 'الـ **working set** هو الـ pages اللي الـ process **بتستخدمها فعلًا دلوقتي** (بنقرّبها بـ `Δ`).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Thrashing', definition: t('Excessive paging activity when a process lacks enough frames, spending more time paging than executing and causing CPU utilization to plunge.', 'الـ process معاها frames قليلة، فوقتها كله في الـ paging مش في التنفيذ، والـ CPU utilization بيقع.') },
    { term: 'Locality model', definition: t('Principle that a process actively references a clustered set of pages (a locality) and migrates from one locality to another over time.', 'الـ process بتستخدم مجموعة pages مع بعض، وبعدين تنتقل لمجموعة تانية.') },
    { term: 'Working set (WSS)', definition: t('The set of pages a process is currently using actively, approximated by the distinct pages referenced in the last `Δ` references.', 'الـ pages اللي الـ process بتستخدمها دلوقتي: اللي ظهرت في آخر `Δ` references.') },
    { term: 'Page-Fault Frequency (PFF)', definition: t('Direct thrashing control using local replacement with upper/lower fault-rate bounds to add or remove frames.', 'بنراقب الـ page-fault rate بحد فوق وحد تحت، ونزوّد أو ناخد frames (مع local replacement).') },
  ],
}
