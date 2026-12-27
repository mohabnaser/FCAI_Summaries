import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

const sjfArrivals = [
  { id: 'P1', arrival: 0, burst: 7 },
  { id: 'P2', arrival: 2, burst: 4 },
  { id: 'P3', arrival: 4, burst: 1 },
  { id: 'P4', arrival: 5, burst: 4 },
]

/** FCFS and the convoy effect, SJF and starvation, exponential averaging burst prediction, and SRTF. */
export const fcfsSjf: Section = {
  id: 'c6-fcfs-sjf',
  chapterId: 'chapter-6',
  order: 2,
  kicker: 'Lesson 02',
  title: 'FCFS, SJF & Shortest-Remaining-Time-First',
  shortTitle: 'FCFS & SJF',
  tldr: t('FCFS is simple nonpreemptive FIFO but suffers from the ==convoy effect== (never starvation). SJF is ==optimal== for minimum average waiting time, estimates next bursts via exponential averaging (`τ(n+1) = α·t(n) + (1 − α)·τ(n)`), and its preemptive form ==SRTF== preempts strictly on `<` remaining time (both SJF and SRTF can starve long jobs, not cause convoy effect).', 'الـ FCFS بسيط: FIFO و nonpreemptive، ومشكلته الـ ==convoy effect== (عمره ما بيعمل starvation). الـ SJF ==optimal== لأقل average waiting time، وبيتوقع الـ burst الجاي بالـ `exponential averaging`. ونسخته الـ preemptive ==SRTF== بتقطع بس لو الجديدة أصغر (`<`) من الباقي. والاتنين ممكن يعملوا starvation للطويلة.'),
  summary: t('First-Come First-Served and the convoy effect; Shortest-Job-First (optimal average waiting time, next-burst prediction with exponential averaging, and starvation of long processes); and preemptive SJF (SRTF) with arrival times and the strict `<` preemption rule.', 'الـ `FCFS` والـ `convoy effect`، والـ `SJF` (أقل average waiting time، وتوقع الـ burst بالـ `exponential averaging`، والـ `starvation`)، ونسخته الـ preemptive `SRTF` مع أوقات الوصول وشرط `<`.'),
  estimatedMinutes: 18,
  quizId: 'quiz-c6-fcfs-sjf',
  blocks: [
    {
      kind: 'lead',
      text: t('Chapter 6 covers **seven** scheduling algorithms: **FCFS**, **SJF**, **SRTF**, **Priority**, **Round Robin**, **Multilevel Queue (MLQ)**, and **Multilevel Feedback Queue (MLFQ)**. We begin with the simplest policy (FCFS) and the optimal waiting-time policy (SJF and SRTF).', 'في الـ chapter ده **7** algorithms: `FCFS` و `SJF` و `SRTF` و `Priority` و `Round Robin` و `MLQ` و `MLFQ`. هنبدأ بالأبسط (`FCFS`) وبعدين اللي بيدّي أقل average waiting time (`SJF` و `SRTF`).'),
    },

    part(
      t('First-Come, First-Served (FCFS)', 'الـ First-Come, First-Served (FCFS)'),
      t('This is the line at a bakery: whoever comes first is served first, and nobody is interrupted. The ready queue is a simple **FIFO** (first in, first out) queue. It is fair, because everyone gets a turn in the end. But if the first customer orders a hundred cakes, everybody behind waits, so the result depends a lot on the arrival order.', 'ده طابور الفرن: اللي وصل الأول ياخد الأول، ومحدش بيتقطع. الـ ready queue هنا **FIFO** عادية (اللي دخل الأول يخرج الأول). عادلة، لأن كله هيجيله الدور في الآخر. بس لو أول واحد طلب 100 كيكة، كل اللي وراه هيستنوا، فالنتيجة بتفرق جدًا حسب ترتيب الوصول.'),
    ),
    {
      kind: 'definition',
      term: 'FCFS',
      definition: t('The process that requests the CPU **first** is allocated the CPU first (implemented with a FIFO queue). It is ==nonpreemptive==: once a process receives the CPU, it keeps it until its burst completes.', 'اللي طلبت الـ CPU **الأول** تاخده الأول، بـ FIFO ready queue. وهو ==nonpreemptive==: أول ما process تاخد الـ CPU بتفضل ماسكاه لحد ما الـ burst يخلص.'),
      trap: t('FCFS’s major disadvantage is the ==convoy effect== — **NEVER starvation**. Every queued process eventually reaches the head of the FIFO queue after finite time.', 'أكبر عيب في الـ FCFS هو الـ ==convoy effect==، **مش starvation أبدًا**: كل process في الـ FIFO هيجيلها الدور بعد وقت محدود.'),
    },
    {
      kind: 'gantt',
      title: t('Arrival order `P1, P2, P3` (all at `t = 0`)', 'الترتيب `P1, P2, P3` (كلهم عند `t = 0`)'),
      algorithm: 'fcfs',
      processes: [
        { id: 'P1', arrival: 0, burst: 24 },
        { id: 'P2', arrival: 0, burst: 3 },
        { id: 'P3', arrival: 0, burst: 3 },
      ],
      caption: t('Both short processes wait behind the 24-unit process: average waiting time = **(0 + 24 + 27) / 3 = 17**.', 'الاتنين القصيرين مستنيين ورا الطويلة (24): الـ average waiting = **(0 + 24 + 27) / 3 = 17**.'),
    },
    {
      kind: 'gantt',
      title: t('Same processes, arrival order `P2, P3, P1`', 'نفس الـ processes بترتيب `P2, P3, P1`'),
      algorithm: 'fcfs',
      processes: [
        { id: 'P2', arrival: 0, burst: 3 },
        { id: 'P3', arrival: 0, burst: 3 },
        { id: 'P1', arrival: 0, burst: 24 },
      ],
      caption: t('Average waiting time drops from `17` to **(6 + 0 + 3) / 3 = 3**. FCFS average waiting time is often long and varies sharply with arrival order.', 'المتوسط نزل من `17` لـ **(6 + 0 + 3) / 3 = 3**. يعني الـ FCFS بيفرق جدًا حسب ترتيب الوصول.'),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: t('The convoy effect', 'الـ convoy effect'),
      body: t('==Short processes stuck behind one long process==. Consider one CPU-bound process and many I/O-bound processes: the CPU-bound process holds the CPU while every I/O-bound process finishes I/O and queues behind it (leaving I/O devices idle); then all I/O-bound processes quickly pass through the CPU and return to I/O together (leaving the CPU idle). Both CPU and I/O device utilization suffer.', '==processes قصيرة واقفة ورا واحدة طويلة==. لو فيه process `CPU-bound` واحدة ومعاها كذا `I/O-bound`: الطويلة ماسكة الـ CPU والقصيرة واقفة وراها والـ I/O devices فاضية. وبعدين القصيرة تخلص بسرعة وترجع للـ I/O مع بعض، فالـ CPU هو اللي يفضى. فالـ CPU والـ devices الاتنين مش مستغلين.'),
    },

    part(
      t('Shortest-Job-First (SJF)', 'الـ Shortest-Job-First (SJF)'),
      t('If a short job goes before a long one, the long one waits a little and the short one saves a lot. So always select the **shortest next CPU burst**. When all processes are there from the start, no other order gives a smaller average waiting time; that is the meaning of **optimal**. If processes arrive at different times, the preemptive version at the end of this lesson can do better.', 'لو الـ job القصيرة دخلت قبل الطويلة، الطويلة هتستنى شوية صغيرين والقصيرة هتوفّر كتير. فدايمًا اختار **أقصر next CPU burst**. لو كل الـ processes موجودة من الأول، مفيش ترتيب تاني يدّي average waiting time أقل، وده معنى **optimal**. ولو بتوصل في أوقات مختلفة، النسخة الـ preemptive اللي في آخر الدرس ممكن تبقى أحسن.'),
    ),
    {
      kind: 'definition',
      term: 'SJF',
      definition: t('Associates each process with the length of its **next CPU burst** and assigns the CPU to the **shortest** one (ties broken by FCFS). ==SJF is optimal==: it gives the ==minimum average waiting time== for a given set of processes (all available together; if they arrive at different times, SRTF can be lower).', 'كل process بنبص على طول الـ **next CPU burst** بتاعها، والـ CPU ياخده **الأقصر** (ولو متساويين يبقى FCFS). الـ ==SJF هو الـ optimal==: بيدّي ==أقل average waiting time== لمجموعة processes معيّنة (وهم موجودين كلهم من الأول؛ لو بيوصلوا في أوقات مختلفة الـ SRTF ممكن يبقى أقل).'),
      detail: t('Two practical challenges: (1) **Knowing the next CPU burst length** — impossible to know exactly for short-term scheduling (one simple option is to **ask the user**, or predict from past bursts via exponential averaging). (2) **Starvation of long processes** — a steady stream of short jobs can delay long processes indefinitely.', 'فيه مشكلتين: (1) **إزاي نعرف طول الـ CPU burst الجاي؟** مش معروف (ممكن **نسأل المستخدم** أو نتوقعه بالـ `exponential averaging`). (2) **الطويلة ممكن يحصلها starvation** لو القصيرة بتوصل على طول.'),
      trap: t('The convoy effect is FCFS’s problem. **SRTF** removes it by preempting the long process; nonpreemptive **SJF** only reduces it, because a long process that is already running still finishes first. The real risk of both is **starvation** of long processes.', 'الـ convoy effect مشكلة الـ FCFS. الـ **SRTF** بيمنعها لأنه بيقطع الطويلة. والـ **SJF** الـ nonpreemptive بيقللها بس، لأن الطويلة لو شغّالة أصلًا هتكمّل. والخطر الحقيقي في الاتنين هو **starvation** للطويلة.'),
    },
    {
      kind: 'gantt',
      title: t('Non-preemptive SJF on four processes (all at `t = 0`)', 'nonpreemptive SJF على 4 processes (عند `t = 0`)'),
      algorithm: 'sjf',
      processes: [
        { id: 'P1', arrival: 0, burst: 6 },
        { id: 'P2', arrival: 0, burst: 8 },
        { id: 'P3', arrival: 0, burst: 7 },
        { id: 'P4', arrival: 0, burst: 3 },
      ],
      caption: t('Sorted by burst length (`3, 6, 7, 8`): order is `P4 → P1 → P3 → P2`. Average waiting time = **(3 + 16 + 9 + 0) / 4 = 7**.', 'بالترتيب حسب الـ burst (`3, 6, 7, 8`): `P4 → P1 → P3 → P2`. الـ average waiting = **(3 + 16 + 9 + 0) / 4 = 7**.'),
    },

    part(
      t('Predicting the next CPU burst', 'نتوقع الـ CPU burst الجاي'),
      t('SJF needs to know how long the next burst will be, and nobody can know the future. But a process usually behaves as it did before, so we guess from its history. The new guess is a mix of two things: what really happened last time, `t(n)`, and what we had guessed, `τ(n)`. The number `α` says how much we trust the last real burst.', 'الـ SJF محتاج يعرف الـ burst الجاي طوله قد إيه، ومحدش يعرف المستقبل. بس الـ process غالبًا بتتصرف زي ما كانت بتتصرف، فبنتوقع من اللي فات. التوقع الجديد خليط من حاجتين: اللي حصل فعلًا آخر مرة `t(n)`، واللي كنا متوقعينه `τ(n)`. والـ `α` بيقول هنصدّق آخر burst حقيقي قد إيه.'),
    ),
    {
      kind: 'formula',
      title: t('Exponential averaging formula', 'معادلة الـ exponential averaging'),
      formulas: [
        {
          expr: 'τ(n+1) = α · t(n) + (1 − α) · τ(n)',
          label: t('Predicted next burst `τ(n+1)` from actual burst `t(n)` and prior estimate `τ(n)`', 'التوقع الجديد `τ(n+1)` من آخر burst حقيقي `t(n)` والتوقع اللي فات `τ(n)`'),
          note: t('`0 ≤ α ≤ 1`; commonly `α = ½` (equal weight to recent burst and past history).', '`0 ≤ α ≤ 1`، والمشهور `α = ½` يعني الاتنين زي بعض.'),
        },
        {
          expr: 'α = 0  ⇒  τ(n+1) = τ(n)',
          label: t('Recent history does not count — prediction stays fixed at `τ0`', 'آخر burst مش فارق، والتوقع بيفضل `τ0`'),
        },
        {
          expr: 'α = 1  ⇒  τ(n+1) = t(n)',
          label: t('Only the actual last CPU burst counts — ignores older history', 'آخر burst حقيقي بس هو اللي فارق، واللي قبله بننساه'),
        },
      ],
    },
    {
      kind: 'trace',
      title: t('Worked exponential averaging trace (`α = 0.5`, `τ0 = 10`)', 'مثال محلول (`α = 0.5` و `τ0 = 10`)'),
      headers: [
        t('Step', 'الخطوة'),
        t('Actual `t(n)`', 'الحقيقي `t(n)`'),
        t('Prev guess `τ(n)`', 'التوقع القديم `τ(n)`'),
        t('Computation', 'الحساب'),
        t('Next `τ(n+1)`', 'التوقع الجديد `τ(n+1)`'),
      ],
      rows: [
        {
          cells: [
            t('n = 0'),
            t('`t0 = 6`'),
            t('`τ0 = 10`'),
            t('`0.5(6) + 0.5(10) = 3 + 5`'),
            t('**`τ1 = 8`**'),
          ],
        },
        {
          cells: [
            t('n = 1'),
            t('`t1 = 4`'),
            t('`τ1 = 8`'),
            t('`0.5(4) + 0.5(8) = 2 + 4`'),
            t('**`τ2 = 6`**'),
          ],
        },
        {
          cells: [
            t('n = 2'),
            t('`t2 = 6`'),
            t('`τ2 = 6`'),
            t('`0.5(6) + 0.5(6) = 3 + 3`'),
            t('**`τ3 = 6`**'),
          ],
        },
        {
          cells: [
            t('n = 3'),
            t('`t3 = 4`'),
            t('`τ3 = 6`'),
            t('`0.5(4) + 0.5(6) = 2 + 3`'),
            t('**`τ4 = 5`**'),
          ],
        },
      ],
      caption: t('Continuing with actual bursts `13, 13, 13` raises the predictions smoothly to `9, 11, 12`.', 'لو كمّلنا بـ bursts حقيقية `13, 13, 13` التوقعات بتطلع `9, 11, 12`.'),
    },
    {
      kind: 'details',
      title: t('Expanded series derivation (exponential weight decay)', 'لو فكّينا المعادلة: القديم وزنه بيقل'),
      badge: 'Math expansion',
      blocks: [
        {
          kind: 'prose',
          body: [
            t('Expanding `τ(n)` repeatedly yields: `τ(n+1) = α·t(n) + (1 − α)·α·t(n−1) + … + (1 − α)^j·α·t(n−j) + … + (1 − α)^(n+1)·τ0`. Since both `α ≤ 1` and `(1 − α) ≤ 1`, **each successive term has strictly smaller weight than its predecessor**.', 'لو فضلنا نعوّض عن `τ(n)`: `τ(n+1) = α·t(n) + (1 − α)·α·t(n−1) + … + (1 − α)^j·α·t(n−j) + … + (1 − α)^(n+1)·τ0`. ولأن `α ≤ 1` و `(1 − α) ≤ 1`، **كل ما الـ burst يبقى أقدم وزنه أقل**.'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'burst-predictor',
      title: t('Interactive exponential averaging & weight-decay explorer', 'جرّب الـ exponential averaging'),
      caption: t('Explore `α = 0`, `α = 0.5`, and `α = 1` on `6, 4, 6, 4, 13, 13, 13` starting from `τ0 = 10`, and watch the history weights shift live.', 'غيّر `α` بين `0` و `0.5` و `1` على `6, 4, 6, 4, 13, 13, 13` وإنت بادئ من `τ0 = 10`، وشوف الأوزان.'),
    },

    part(
      t('Preemptive SJF: SRTF', 'الـ preemptive SJF: SRTF'),
      t('Until now nobody was interrupted. But what if a very short process arrives while a long one is running? **SRTF** is SJF with preemption: at every arrival, compare the new burst with the time the running process **still needs**, not with its original burst. If the new one is strictly smaller, it takes the CPU.', 'لحد دلوقتي محدش كان بيتقطع. طب لو process قصيرة جدًا وصلت وفيه واحدة طويلة شغّالة؟ الـ **SRTF** هو SJF بس preemptive: مع كل process جديدة، قارن الـ burst بتاعها بالوقت اللي **لسه فاضل** للي شغّالة، مش بالـ burst الأصلي. لو الجديدة أصغر (`<`) تاخد الـ CPU.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Non-preemptive SJF', icon: 'lock', tone: 'cyan', tagline: t('Current burst completes without interruption', 'اللي شغّالة بتكمّل الـ burst من غير ما تتقطع') },
      right: { title: 'SRTF (Preemptive SJF)', icon: 'zap', tone: 'amber', tagline: t('Shortest-Remaining-Time-First', 'أقل وقت باقي الأول (SRTF)') },
      rows: [
        {
          aspect: t('New arrival', 'لو process جديدة وصلت'),
          left: t('Waits in the ready queue until the running burst finishes.', 'تستنى في الـ ready queue لحد ما اللي شغّالة تخلص.'),
          right: t('**Preempts** only if `new_burst < running_remaining` (strict `<`).', '**تقطع** بس لو `new_burst < running_remaining` (أصغر `<`).'),
        },
        {
          aspect: t('Tie rule (`==`)', 'لو متساويين (`==`)'),
          left: t('Equal bursts break by FCFS (earlier arrival first).', 'نرجع للـ FCFS (اللي وصلت الأول).'),
          right: t('If `new_burst == running_remaining`, **do NOT preempt** — keep running.', 'لو `new_burst == running_remaining` **مفيش preemption**، واللي شغّالة تكمّل.'),
        },
        {
          aspect: t('Decision points', 'بنقرر إمتى'),
          left: t('Only when the CPU becomes free.', 'لما الـ CPU يفضى بس.'),
          right: t('When the CPU becomes free **and at every new arrival**.', 'لما الـ CPU يفضى **ومع كل process جديدة**.'),
        },
        {
          aspect: t('Average waiting time', 'الـ average waiting time'),
          left: t('`4 ms` on `P1(0,7), P2(2,4), P3(4,1), P4(5,4)`.', '`4 ms` على `P1(0,7), P2(2,4), P3(4,1), P4(5,4)`.'),
          right: t('`3 ms` on the same set (lower wait, more context switches).', '`3 ms` على نفس الـ processes (انتظار أقل بس context switches أكتر).'),
        },
      ],
      trap: t('SRTF compares against ==remaining time== (never the original burst) using strict `<` — equal values do **not** preempt. Only arrived processes (`arrival ≤ t`) are eligible.', 'الـ SRTF بيقارن بالوقت ==الباقي (remaining time)== مش الـ burst الأصلي، وبشرط `<`. لو متساويين مفيش preemption. ومتختارش غير من اللي وصلوا (`arrival ≤ t`).'),
    },
    {
      kind: 'gantt',
      title: t('Non-preemptive SJF with arrival times', 'nonpreemptive SJF مع أوقات وصول'),
      algorithm: 'sjf',
      processes: sjfArrivals,
      caption: t('At `t = 0`, only `P1` has arrived and runs all `7 ms`. At `t = 7`, `P3 (1)` is shortest; then `P2 (4)` beats `P4 (4)` by earlier arrival. Average WT = **4**.', 'عند `t = 0` مفيش غير `P1` فبتكمّل `7 ms`. عند `t = 7` الـ `P3 (1)` هي الأقصر، وبعدها `P2 (4)` و `P4 (4)` متساويين فـ `P2` الأول لأنها وصلت قبلها. المتوسط = **4**.'),
    },
    {
      kind: 'gantt',
      title: t('Same processes with SRTF', 'نفس الـ processes بالـ SRTF'),
      algorithm: 'srtf',
      processes: sjfArrivals,
      caption: t('At `t = 2`: `P2 (4) < P1 rem (5)` → preempt. At `t = 4`: `P3 (1) < P2 rem (2)` → preempt. At `t = 5`: `P3` completes; `P2 (2)` resumes, then `P4 (4)`, then `P1 (5)`. Average WT = **(9 + 1 + 0 + 2) / 4 = 3**.', 'عند `t = 2`: `P2 (4)` أصغر من الباقي لـ `P1 (5)` فتقطعها. عند `t = 4`: `P3 (1)` أصغر من الباقي لـ `P2 (2)` فتقطعها. `P3` تخلص عند `5`، وبعدها `P2 (2)` ثم `P4 (4)` ثم `P1 (5)`. المتوسط = **3**.'),
    },
    {
      kind: 'gantt',
      title: t('Second SRTF example (`P1: 8, P2: 4, P3: 9, P4: 5`)', 'مثال تاني على SRTF (`P1: 8, P2: 4, P3: 9, P4: 5`)'),
      algorithm: 'srtf',
      processes: [
        { id: 'P1', arrival: 0, burst: 8 },
        { id: 'P2', arrival: 1, burst: 4 },
        { id: 'P3', arrival: 2, burst: 9 },
        { id: 'P4', arrival: 3, burst: 5 },
      ],
      caption: t('At `t = 1`: `P2 (4) < P1 rem (7)` → preempt. At `t = 2` (`P3: 9`) and `t = 3` (`P4: 5`), neither beats `P2`’s remaining time (`3` and `2`), so `P2` finishes at `5`. Order continues `P4 (5) → P1 (7) → P3 (9)`. Average WT = **6.5**.', 'عند `t = 1`: `P2 (4)` أصغر من الباقي لـ `P1 (7)` فتقطعها. `P3 (9)` و `P4 (5)` وصلوا بس مفيش فيهم أصغر من الباقي لـ `P2`، فبتخلص عند `5`، وبعدها `P4 (5) → P1 (7) → P3 (9)`. المتوسط = **6.5**.'),
    },
    {
      kind: 'visual',
      id: 'gantt-fcfs-sjf',
      title: t('Scheduling lab: FCFS, SJF & SRTF', 'جرّب FCFS و SJF و SRTF'),
      caption: t('Step through every scheduling decision — including arrival checks where strict `<` keeps the running process on the CPU — and inspect the live ready pool.', 'امشي مع كل قرار خطوة بخطوة، ومنهم لما اللي وصلت تبقى زي الباقي أو أكبر، وشوف الـ ready queue.'),
    },
    {
      kind: 'recap',
      items: [
        t('FCFS: nonpreemptive FIFO; major weakness is the ==convoy effect== (never starvation).', 'الـ FCFS: nonpreemptive FIFO، وعيبه الـ ==convoy effect== (مش starvation).'),
        t('SJF: shortest next burst first — ==optimal== for minimum average waiting time; can starve long jobs.', 'الـ SJF: أقصر burst الأول، ==optimal== لأقل average waiting time، بس ممكن starvation للطويلة.'),
        t('Exponential averaging: `τ(n+1) = α·t(n) + (1 − α)·τ(n)`; `α = 0` ignores recent history, `α = 1` uses only the last burst.', 'الـ exponential averaging: `τ(n+1) = α·t(n) + (1 − α)·τ(n)`. مع `α = 0` آخر burst مش فارق، ومع `α = 1` هو بس اللي فارق.'),
        t('SRTF (preemptive SJF): check every arrival against **remaining time** with strict `<` (ties do not preempt; no convoy effect).', 'الـ SRTF (preemptive SJF): مع كل process جديدة نقارن بـ **الوقت الباقي** بشرط `<` (المتساوي مبيقطعش، ومفيش convoy effect).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'FCFS', definition: t('First-Come, First-Served: a nonpreemptive FIFO ready queue.', 'اللي وصل الأول يشتغل الأول: FIFO ready queue و nonpreemptive.') },
    { term: 'Convoy effect', definition: t('Short processes delayed behind one long CPU-bound process in FCFS.', 'processes قصيرة متعطلة ورا واحدة طويلة في الـ FCFS.') },
    { term: 'SJF', definition: t('Schedules the process with the shortest next CPU burst; optimal average waiting time.', 'بيختار الـ process صاحبة أقصر next CPU burst، وبيدّي أقل average waiting time.') },
    { term: 'Exponential averaging', definition: t('Predicts the next CPU burst via `τ(n+1) = α·t(n) + (1 − α)·τ(n)`.', 'بيتوقع الـ next CPU burst: `τ(n+1) = α·t(n) + (1 − α)·τ(n)`.') },
    { term: 'SRTF', definition: t('Preemptive SJF: preempts only when a new arrival’s burst is strictly less than remaining time.', 'SJF بس preemptive: بيقطع بس لو الجديدة أقصر (`<`) من الوقت الباقي.') },
  ],
}
