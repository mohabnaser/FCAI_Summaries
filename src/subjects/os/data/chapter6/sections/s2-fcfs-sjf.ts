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
  tldr: t(
    'FCFS is simple nonpreemptive FIFO but suffers from the ==convoy effect== (never starvation). SJF is ==optimal== for minimum average waiting time, estimates next bursts via exponential averaging (`τ(n+1) = α·t(n) + (1 − α)·τ(n)`), and its preemptive form ==SRTF== preempts strictly on `<` remaining time (both SJF and SRTF can starve long jobs, not cause convoy effect).',
    'تعمل `FCFS` بنظام FIFO غير استباقي وعيبها ==convoy effect== (ولا تسبب starvation أبدًا). أما `SJF` فهي ==المثلى (optimal)== لأقل متوسط انتظار، وتتوقع طول الـ burst القادم بالـ `exponential averaging`، ونسختها الاستباقية ==SRTF== تقاطع فقط عند `<` الصارم للوقت المتبقي (وكلاهما قد يسبب starvation للعمليات الطويلة لا convoy effect).',
  ),
  summary: t(
    'First-Come First-Served and the convoy effect; Shortest-Job-First (optimal average waiting time, next-burst prediction with exponential averaging, and starvation of long processes); and preemptive SJF (SRTF) with arrival times and the strict `<` preemption rule.',
    'خوارزمية `FCFS` وظاهرة الـ `convoy effect`؛ وخوارزمية `SJF` (أقل متوسط انتظار، وتوقّع الـ burst القادم بالـ `exponential averaging`، واحتمال الـ `starvation`)؛ ونسختها الاستباقية `SRTF` مع أوقات الوصول وقاعدة المقاطعة الصارمة `<`.',
  ),
  estimatedMinutes: 18,
  quizId: 'quiz-c6-fcfs-sjf',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Chapter 6 covers **seven** scheduling algorithms: **FCFS**, **SJF**, **SRTF**, **Priority**, **Round Robin**, **Multilevel Queue (MLQ)**, and **Multilevel Feedback Queue (MLFQ)**. We begin with the simplest policy (FCFS) and the optimal waiting-time policy (SJF and SRTF).',
        'ندرس في هذا الفصل **سبع** خوارزميات جدولة: `FCFS` و `SJF` و `SRTF` و `Priority` و `Round Robin` و `MLQ` و `MLFQ`. نبدأ بأبسط سياسة (`FCFS`) ثم السياسة المثلى لمتوسط الانتظار (`SJF` و `SRTF`).',
      ),
    },

    part(
      t('First-Come, First-Served (FCFS)', 'خوارزمية First-Come, First-Served (FCFS)'),
      t('A plain FIFO ready queue — nonpreemptive, starvation-free, yet highly sensitive to arrival order.', 'طابور FIFO بسيط — غير استباقي، خالٍ من الـ starvation، لكنه شديد التأثر بترتيب الوصول.'),
    ),
    {
      kind: 'definition',
      term: 'FCFS',
      definition: t(
        'The process that requests the CPU **first** is allocated the CPU first (implemented with a FIFO queue). It is ==nonpreemptive==: once a process receives the CPU, it keeps it until its burst completes.',
        'العملية التي تطلب المعالج **أولًا** تحصل عليه أولًا عبر طابور FIFO. وهي ==nonpreemptive==: بمجرد حصول العملية على المعالج تحتفظ به حتى انتهاء الـ CPU burst.',
      ),
      trap: t(
        'FCFS’s major disadvantage is the ==convoy effect== — **NEVER starvation**. Every queued process eventually reaches the head of the FIFO queue after finite time.',
        'العيب الرئيسي في `FCFS` هو ==convoy effect== — **وليس starvation أبدًا**؛ لأن كل عملية في طابور FIFO ستصل حتمًا إلى المقدمة بعد زمن محدود.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Arrival order `P1, P2, P3` (all at `t = 0`)', 'ترتيب الوصول `P1, P2, P3` (جميعها عند `t = 0`)'),
      algorithm: 'fcfs',
      processes: [
        { id: 'P1', arrival: 0, burst: 24 },
        { id: 'P2', arrival: 0, burst: 3 },
        { id: 'P3', arrival: 0, burst: 3 },
      ],
      caption: t(
        'Both short processes wait behind the 24-unit process: average waiting time = **(0 + 24 + 27) / 3 = 17**.',
        'تنتظر العمليتان القصيرتان خلف العملية الطويلة (24): متوسط زمن الانتظار = **(0 + 24 + 27) / 3 = 17**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Same processes, arrival order `P2, P3, P1`', 'نفس العمليات بترتيب الوصول `P2, P3, P1`'),
      algorithm: 'fcfs',
      processes: [
        { id: 'P2', arrival: 0, burst: 3 },
        { id: 'P3', arrival: 0, burst: 3 },
        { id: 'P1', arrival: 0, burst: 24 },
      ],
      caption: t(
        'Average waiting time drops from `17` to **(6 + 0 + 3) / 3 = 3**. FCFS average waiting time is often long and varies sharply with arrival order.',
        'ينخفض متوسط الانتظار من `17` إلى **(6 + 0 + 3) / 3 = 3**. يتفاوت أداء `FCFS` بشكل كبير تبعًا لترتيب الوصول.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: t('The convoy effect', 'ظاهرة الـ Convoy Effect'),
      body: t(
        '==Short processes stuck behind one long process==. Consider one CPU-bound process and many I/O-bound processes: the CPU-bound process holds the CPU while every I/O-bound process finishes I/O and queues behind it (leaving I/O devices idle); then all I/O-bound processes quickly pass through the CPU and return to I/O together (leaving the CPU idle). Both CPU and I/O device utilization suffer.',
        '==تعطّل العمليات القصيرة خلف عملية واحدة طويلة==. عند وجود عملية `CPU-bound` واحدة وعدة عمليات `I/O-bound`، تستحوذ العملية الطويلة على المعالج فتصطف خلفها العمليات القصيرة وتبقى أجهزة الـ I/O خاملة؛ ثم تمر العمليات القصيرة سريعًا عبر المعالج وتعود معًا للـ I/O فيبقى المعالج خاملًا، مما يخفض استغلال المعالج والأجهزة معًا.',
      ),
    },

    part(
      t('Shortest-Job-First (SJF)', 'خوارزمية Shortest-Job-First (SJF)'),
      t('Always select the shortest next CPU burst — provably optimal for average waiting time.', 'اختيار أقصر CPU burst قادم دائمًا — الأمثل رياضيًا لتقليل متوسط الانتظار.'),
    ),
    {
      kind: 'definition',
      term: 'SJF',
      definition: t(
        'Associates each process with the length of its **next CPU burst** and allocates the CPU to the process with the **shortest** next burst (breaking ties by FCFS). ==SJF is optimal==: it gives the ==minimum average waiting time== for a given set of processes.',
        'تربط كل عملية بطول الـ **CPU burst القادم** لها وتخصص المعالج لصاحبة الطول **الأقصر** (مع كسر التعادل بـ FCFS). وتُعد ==SJF هي المثلى (optimal)== لأنها تحقق ==أقل متوسط انتظار== لأي مجموعة عمليات محددة.',
      ),
      detail: t(
        'Two practical challenges: (1) **Knowing the next CPU burst length** — impossible to know exactly for short-term scheduling (one simple option is to **ask the user**, or predict from past bursts via exponential averaging). (2) **Starvation of long processes** — a steady stream of short jobs can delay long processes indefinitely.',
        'تواجه تحديين عمليين: (1) **معرفة طول الـ CPU burst القادم** — وهو غير معروف مسبقًا بدقة (يمكن **سؤال المستخدم** أو تقديره من الـ bursts السابقة عبر `exponential averaging`). (2) **حدوث starvation للعمليات الطويلة** عند استمرار وصول عمليات قصيرة.',
      ),
      trap: t(
        'SJF and SRTF do **NOT** suffer from the convoy effect — they preempt or bypass long processes. Their real risk is **starvation** of long processes.',
        'لا تعاني `SJF` ولا `SRTF` من الـ `convoy effect` (بل تتجاوزان العمليات الطويلة)، وإنما خطرهما الحقيقي هو **starvation** للعمليات الطويلة.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Non-preemptive SJF on four processes (all at `t = 0`)', 'خوارزمية SJF غير الاستباقية على 4 عمليات (عند `t = 0`)'),
      algorithm: 'sjf',
      processes: [
        { id: 'P1', arrival: 0, burst: 6 },
        { id: 'P2', arrival: 0, burst: 8 },
        { id: 'P3', arrival: 0, burst: 7 },
        { id: 'P4', arrival: 0, burst: 3 },
      ],
      caption: t(
        'Sorted by burst length (`3, 6, 7, 8`): order is `P4 → P1 → P3 → P2`. Average waiting time = **(3 + 16 + 9 + 0) / 4 = 7**.',
        'الترتيب حسب طول الـ burst (`3, 6, 7, 8`) يعطي `P4 → P1 → P3 → P2`. متوسط زمن الانتظار = **(3 + 16 + 9 + 0) / 4 = 7**.',
      ),
    },

    part(
      t('Predicting the next CPU burst', 'تقدير طول الـ CPU Burst القادم'),
      t('Exponential averaging blends the most recent actual burst with previous estimates.', 'يمزج المتوسط الأسي بين أحدث burst فعلي والتقديرات السابقة.'),
    ),
    {
      kind: 'formula',
      title: t('Exponential averaging formula', 'معادلة الـ Exponential Averaging'),
      formulas: [
        {
          expr: 'τ(n+1) = α · t(n) + (1 − α) · τ(n)',
          label: t('Predicted next burst `τ(n+1)` from actual burst `t(n)` and prior estimate `τ(n)`', 'التقدير التالي `τ(n+1)` من الطول الفعلي `t(n)` والتقدير السابق `τ(n)`'),
          note: t('`0 ≤ α ≤ 1`; commonly `α = ½` (equal weight to recent burst and past history).', '`0 ≤ α ≤ 1`؛ وشائع اختيار `α = ½` لتوازن الوزن بين الحاضر والماضي.'),
        },
        {
          expr: 'α = 0  ⇒  τ(n+1) = τ(n)',
          label: t('Recent history does not count — prediction stays fixed at `τ0`', 'لا يُحتسب التاريخ القريب — يبقى التقدير ثابتًا عند `τ0`'),
        },
        {
          expr: 'α = 1  ⇒  τ(n+1) = t(n)',
          label: t('Only the actual last CPU burst counts — ignores older history', 'يعتمد على آخر CPU burst فعلي فقط ويتجاهل التاريخ الأقدم'),
        },
      ],
    },
    {
      kind: 'trace',
      title: t('Worked exponential averaging trace (`α = 0.5`, `τ0 = 10`)', 'تتبّع حسابي للـ Exponential Averaging (`α = 0.5` مع `τ0 = 10`)'),
      headers: [
        t('Step', 'الخطوة'),
        t('Actual `t(n)`', 'الفعلي `t(n)`'),
        t('Prev guess `τ(n)`', 'السابق `τ(n)`'),
        t('Computation', 'الحساب'),
        t('Next `τ(n+1)`', 'التالي `τ(n+1)`'),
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
      caption: t(
        'Continuing with actual bursts `13, 13, 13` raises the predictions smoothly to `9, 11, 12`.',
        'ومع متابعة الـ bursts الفعلية `13, 13, 13` ترتفع التقديرات تدريجيًا إلى `9, 11, 12`.',
      ),
    },
    {
      kind: 'details',
      title: t('Expanded series derivation (exponential weight decay)', 'فك المتسلسلة الرياضية (تناقص أوزان التاريخ الأقدم)'),
      badge: 'Math expansion',
      blocks: [
        {
          kind: 'prose',
          body: [
            t(
              'Expanding `τ(n)` repeatedly yields: `τ(n+1) = α·t(n) + (1 − α)·α·t(n−1) + … + (1 − α)^j·α·t(n−j) + … + (1 − α)^(n+1)·τ0`. Since both `α ≤ 1` and `(1 − α) ≤ 1`, **each successive term has strictly smaller weight than its predecessor**.',
              'بتعويض `τ(n)` تكراريًا نصل إلى: `τ(n+1) = α·t(n) + (1 − α)·α·t(n−1) + … + (1 − α)^j·α·t(n−j) + … + (1 − α)^(n+1)·τ0`. ولأن `α ≤ 1` و `(1 − α) ≤ 1`، يأخذ **كل حد لاحق وزنًا أصغر من سابقه**.',
            ),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'burst-predictor',
      title: t('Interactive exponential averaging & weight-decay explorer', 'منحنى الـ Exponential Averaging وتناقص الأوزان'),
      caption: t(
        'Explore `α = 0`, `α = 0.5`, and `α = 1` on `6, 4, 6, 4, 13, 13, 13` starting from `τ0 = 10`, and watch the history weights shift live.',
        'جرّب تغيير `α` بين `0` و `0.5` و `1` على السلسلة `6, 4, 6, 4, 13, 13, 13` بدءًا من `τ0 = 10` وراقب تغيّر الأوزان لحظيًا.',
      ),
    },

    part(
      t('Preemptive SJF: SRTF', 'خوارزمية SJF الاستباقية: SRTF'),
      t('When processes arrive at different times, compare each new arrival against the remaining CPU burst.', 'عند تفاوت أوقات الوصول، قارن كل عملية واصلة بالوقت المتبقي للعملية الجارية.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Non-preemptive SJF', icon: 'lock', tone: 'cyan', tagline: t('Current burst completes without interruption', 'تكمل العملية الشغالة الـ burst كاملًا دون مقاطعة') },
      right: { title: 'SRTF (Preemptive SJF)', icon: 'zap', tone: 'amber', tagline: t('Shortest-Remaining-Time-First', 'أقصر وقت متبقٍ أولًا (SRTF)') },
      rows: [
        {
          aspect: t('New arrival', 'وصول عملية جديدة'),
          left: t('Waits in the ready queue until the running burst finishes.', 'تنتظر في طابور الجاهزين حتى ينتهي الـ burst الجاري.'),
          right: t('**Preempts** only if `new_burst < running_remaining` (strict `<`).', 'تحدث **مقاطعة (`preempt`)** فقط إذا كان `new_burst < running_remaining` (أصغر تمامًا `<`).'),
        },
        {
          aspect: t('Tie rule (`==`)', 'قاعدة التساوي (`==`)'),
          left: t('Equal bursts break by FCFS (earlier arrival first).', 'عند تساوي الطول يُفصل بـ FCFS (الأسبق وصولًا).'),
          right: t('If `new_burst == running_remaining`, **do NOT preempt** — keep running.', 'إذا كان `new_burst == running_remaining` **لا تحدث مقاطعة** وتستمر العملية الجارية.'),
        },
        {
          aspect: t('Decision points', 'نقاط القرار'),
          left: t('Only when the CPU becomes free.', 'فقط عندما يصبح المعالج فارغًا.'),
          right: t('When the CPU becomes free **and at every new arrival**.', 'عندما يصبح المعالج فارغًا **وعند كل وصول جديد**.'),
        },
        {
          aspect: t('Average waiting time', 'متوسط زمن الانتظار'),
          left: t('`4 ms` on `P1(0,7), P2(2,4), P3(4,1), P4(5,4)`.', '`4 ms` على المجموعة `P1(0,7), P2(2,4), P3(4,1), P4(5,4)`.'),
          right: t('`3 ms` on the same set (lower wait, more context switches).', '`3 ms` على نفس المجموعة (انتظار أقل مع تبديلات سياق أكثر).'),
        },
      ],
      trap: t(
        'SRTF compares against ==remaining time== (never the original burst) using strict `<` — equal values do **not** preempt. Only arrived processes (`arrival ≤ t`) are eligible.',
        'تقارن `SRTF` بالوقت ==المتبقي (`remaining time`)== وليس الطول الأصلي وبشرط `<` الصارم — والتساوي لا يسبب مقاطعة. ولا تُرشَّح إلا العمليات التي وصلت (`arrival ≤ t`).',
      ),
    },
    {
      kind: 'gantt',
      title: t('Non-preemptive SJF with arrival times', 'خوارزمية SJF غير الاستباقية مع أوقات وصول'),
      algorithm: 'sjf',
      processes: sjfArrivals,
      caption: t(
        'At `t = 0`, only `P1` has arrived and runs all `7 ms`. At `t = 7`, `P3 (1)` is shortest; then `P2 (4)` beats `P4 (4)` by earlier arrival. Average WT = **4**.',
        'عند `t = 0` توجد `P1` وحدها فتكمل `7 ms`. وعند `t = 7` تكون `P3 (1)` هي الأقصر، ثم تتساوى `P2 (4)` مع `P4 (4)` فتسبق `P2` بأسبقية الوصول. المتوسط = **4**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Same processes with SRTF', 'نفس العمليات باستخدام SRTF'),
      algorithm: 'srtf',
      processes: sjfArrivals,
      caption: t(
        'At `t = 2`: `P2 (4) < P1 rem (5)` → preempt. At `t = 4`: `P3 (1) < P2 rem (2)` → preempt. At `t = 5`: `P3` completes; `P2 (2)` resumes, then `P4 (4)`, then `P1 (5)`. Average WT = **(9 + 1 + 0 + 2) / 4 = 3**.',
        'عند `t = 2`: طول `P2 (4)` أقل من المتبقي لـ `P1 (5)` فتتم المقاطعة. وعند `t = 4`: طول `P3 (1)` أقل من المتبقي لـ `P2 (2)` فتتم المقاطعة. بعد انتهاء `P3` عند `5` تكمل `P2 (2)` ثم `P4 (4)` ثم `P1 (5)`. المتوسط = **3**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Second SRTF example (`P1: 8, P2: 4, P3: 9, P4: 5`)', 'مثال SRTF الثاني (`P1: 8, P2: 4, P3: 9, P4: 5`)'),
      algorithm: 'srtf',
      processes: [
        { id: 'P1', arrival: 0, burst: 8 },
        { id: 'P2', arrival: 1, burst: 4 },
        { id: 'P3', arrival: 2, burst: 9 },
        { id: 'P4', arrival: 3, burst: 5 },
      ],
      caption: t(
        'At `t = 1`: `P2 (4) < P1 rem (7)` → preempt. At `t = 2` (`P3: 9`) and `t = 3` (`P4: 5`), neither beats `P2`’s remaining time (`3` and `2`), so `P2` finishes at `5`. Order continues `P4 (5) → P1 (7) → P3 (9)`. Average WT = **6.5**.',
        'عند `t = 1`: طول `P2 (4)` أقل من المتبقي لـ `P1 (7)` فتقاطعها. وعند وصول `P3 (9)` و `P4 (5)` لا تتفوّق أي منهما على المتبقي لـ `P2` فتنهي عند `5`، ثم `P4 (5) → P1 (7) → P3 (9)`. المتوسط = **6.5**.',
      ),
    },
    {
      kind: 'visual',
      id: 'gantt-fcfs-sjf',
      title: t('Scheduling lab: FCFS, SJF & SRTF', 'معمل الجدولة: FCFS و SJF و SRTF'),
      caption: t(
        'Step through every scheduling decision — including arrival checks where strict `<` keeps the running process on the CPU — and inspect the live ready pool.',
        'تتبّع كل قرار جدولة خطوة بخطوة — بما في ذلك فحص الوصول عند تساوي أو زيادة الزمن المتبقي — وشاهد طابور الجاهزين لحظيًا.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('FCFS: nonpreemptive FIFO; major weakness is the ==convoy effect== (never starvation).', 'خوارزمية `FCFS`: طابور FIFO غير استباقي؛ عيبها الرئيسي ==convoy effect== (لا تسبب starvation).'),
        t('SJF: shortest next burst first — ==optimal== for minimum average waiting time; can starve long jobs.', 'خوارزمية `SJF`: أقصر burst قادم أولًا — ==مثلى (optimal)== لأقل متوسط انتظار؛ وقد تسبب starvation للعمليات الطويلة.'),
        t('Exponential averaging: `τ(n+1) = α·t(n) + (1 − α)·τ(n)`; `α = 0` ignores recent history, `α = 1` uses only the last burst.', 'التوقع الأسي: `τ(n+1) = α·t(n) + (1 − α)·τ(n)`؛ عند `α = 0` يتجاهل التاريخ القريب، وعند `α = 1` يعتمد على آخر burst فقط.'),
        t('SRTF (preemptive SJF): check every arrival against **remaining time** with strict `<` (ties do not preempt; no convoy effect).', 'خوارزمية `SRTF`: تفحص عند كل وصول مقارنة بـ **الوقت المتبقي** بشرط `<` الصارم (التعادل لا يقاطع، ولا يوجد convoy effect).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'FCFS', definition: t('First-Come, First-Served: a nonpreemptive FIFO ready queue.', 'من يصل أولًا يُخدم أولًا: طابور جاهزين بنظام FIFO غير استباقي.') },
    { term: 'Convoy effect', definition: t('Short processes delayed behind one long CPU-bound process in FCFS.', 'تأخر العمليات القصيرة خلف عملية واحدة طويلة في FCFS.') },
    { term: 'SJF', definition: t('Schedules the process with the shortest next CPU burst; optimal average waiting time.', 'تجدول العملية ذات أقصر CPU burst قادم؛ تحقق أقل متوسط انتظار.') },
    { term: 'Exponential averaging', definition: t('Predicts the next CPU burst via `τ(n+1) = α·t(n) + (1 − α)·τ(n)`.', 'تقدير طول الـ CPU burst القادم بالمعادلة `τ(n+1) = α·t(n) + (1 − α)·τ(n)`.') },
    { term: 'SRTF', definition: t('Preemptive SJF: preempts only when a new arrival’s burst is strictly less than remaining time.', 'النسخة الاستباقية من SJF: تقاطع فقط إذا كان طول الواصلة أقل صراحةً من الوقت المتبقي.') },
  ],
}
