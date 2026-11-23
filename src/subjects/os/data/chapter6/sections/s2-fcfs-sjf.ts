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
  examWeight: 'high',
  tldr: t(
    'FCFS is simple FIFO but suffers from the ==convoy effect== (never starvation). SJF is ==optimal== for minimum average waiting time, predicts bursts via exponential averaging, and its preemptive version ==SRTF== preempts only on strict `<` remaining time (both can starve long jobs).',
    'خوارزمية FCFS بسيطة بنظام FIFO لكن عيبها ==convoy effect== (وعمرها ما بتعمل starvation). أما SJF فهي ==الأمثل (optimal)== لأقل متوسط waiting time، وتتوقع الـ burst بالـ exponential averaging، ونسختها الـ preemptive هي ==SRTF== وتقاطع فقط لو الوقت الجديد أقل تمامًا (`<`) من المتبقي (والاتنين ممكن يعملوا starvation للعمليات الطويلة).',
  ),
  summary: t(
    'First-Come First-Served and the convoy effect; Shortest-Job-First (optimal average waiting time, burst-length prediction with exponential averaging, and starvation of long jobs); and preemptive SJF (SRTF) with arrival times and the strict `<` preemption rule.',
    'خوارزمية FCFS والـ convoy effect؛ وخوارزمية SJF (أقل متوسط waiting time، وتوقع طول الـ burst بالـ exponential averaging، ومشكلة الـ starvation للعمليات الطويلة)؛ والـ SJF الـ preemptive (SRTF) مع أوقات الوصول وقاعدة المقاطعة الصارمة `<`.',
  ),
  estimatedMinutes: 18,
  quizId: 'quiz-c6-fcfs-sjf',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Every scheduling algorithm answers two questions: **which ready process goes next**, and **can a running process be interrupted** when a better candidate arrives? We start with the simplest rule (FCFS) and the mathematically optimal one (SJF / SRTF).',
        'كل خوارزمية scheduling بتجاوب على سؤالين بس: **أنهي process جاهزة تشتغل دلوقتي**، وهل **العملية الشغالة ممكن تتقاطع** لما توصل عملية أنسب؟ هنبدأ بأبسط قاعدة (FCFS) ثم الأمثل رياضيًا (SJF و SRTF).',
      ),
    },

    part(
      t('First-Come, First-Served (FCFS)', 'خوارزمية First-Come, First-Served (FCFS)'),
      t('A plain FIFO ready queue — simple, nonpreemptive, and vulnerable to arrival order.', 'طابور FIFO عادي — بسيط، غير قابل للمقاطعة، وأداؤه يتأثر جدًا بترتيب الوصول.'),
    ),
    {
      kind: 'definition',
      term: 'FCFS',
      definition: t(
        'The process that requests the CPU **first** is allocated the CPU first (a plain FIFO ready queue). It is ==nonpreemptive==: once a process gets the CPU, it keeps it until its burst ends.',
        'العملية التي تطلب الـ CPU **أولًا** تأخذه أولًا (طابور FIFO عادي). وهي ==nonpreemptive==: بمجرد ما العملية تاخد الـ CPU تفضل ماسكاه لحد ما الـ burst بتاعها يخلص.',
      ),
      trap: t(
        'FCFS’s major problem is the ==convoy effect== — **NEVER starvation**! Every process eventually reaches the front of the FIFO queue after a finite wait.',
        'المشكلة الكبرى في FCFS هي ==convoy effect== — **ومستحيل تكون starvation**! لأن كل عملية هتصل لأول الطابور في النهاية بعد انتظار محدود.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Arrival order P1, P2, P3 (all at t = 0)', 'ترتيب الوصول `P1, P2, P3` (كلهم عند `t = 0`)'),
      algorithm: 'fcfs',
      processes: [
        { id: 'P1', arrival: 0, burst: 24 },
        { id: 'P2', arrival: 0, burst: 3 },
        { id: 'P3', arrival: 0, burst: 3 },
      ],
      caption: t(
        'Both short processes sit behind the 24-unit process: average waiting time = **(0 + 24 + 27) / 3 = 17**.',
        'العمليتان القصيرتان اضطرتا للانتظار خلف العملية الطويلة (24): متوسط الـ waiting time = **(0 + 24 + 27) / 3 = 17**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Same processes, arrival order P2, P3, P1', 'نفس العمليات بترتيب الوصول `P2, P3, P1`'),
      algorithm: 'fcfs',
      processes: [
        { id: 'P2', arrival: 0, burst: 3 },
        { id: 'P3', arrival: 0, burst: 3 },
        { id: 'P1', arrival: 0, burst: 24 },
      ],
      caption: t(
        'Average waiting time drops from 17 to **(6 + 0 + 3) / 3 = 3**. FCFS performance swings dramatically with arrival order.',
        'متوسط الـ waiting time نزل من 17 إلى **(6 + 0 + 3) / 3 = 3**. أداء FCFS بيتغير بشكل ضخم حسب ترتيب الوصول.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: t('The convoy effect', 'ظاهرة الـ Convoy effect'),
      body: t(
        '==Short processes stuck behind one long process==. With one CPU-bound process and many I/O-bound processes, the CPU-bound process holds the CPU while every I/O-bound process finishes I/O and queues behind it (leaving I/O devices idle); then they all breeze through the CPU and wait on I/O together (leaving the CPU idle). Both CPU and device utilization drop.',
        '==عمليات قصيرة متعطلة خلف عملية واحدة طويلة==. مع وجود عملية CPU-bound واحدة وعدة عمليات I/O-bound، العملية الطويلة تمسك الـ CPU بينما كل العمليات الـ I/O-bound تخلص الـ I/O وتقف في الطابور وراها (فأجهزة الـ I/O تقعد فاضية)؛ وبعدين كلهم يعدّوا بسرعة على الـ CPU ويرجعوا للـ I/O سوا (فالـ CPU يقعد فاضي). النتيجة هبوط في استغلال الـ CPU والأجهزة معًا.',
      ),
    },

    part(
      t('Shortest-Job-First (SJF)', 'خوارزمية Shortest-Job-First (SJF)'),
      t('Always run the shortest next CPU burst — optimal average waiting, but with two real catches.', 'شغّل دايمًا أقصر CPU burst قادم — أقل متوسط انتظار ممكن، لكن مع مشكلتين واقعيتين.'),
    ),
    {
      kind: 'definition',
      term: 'SJF',
      definition: t(
        'Associate each process with the length of its **next CPU burst** and schedule the process with the **shortest** one (break ties by FCFS). ==SJF is optimal==: it guarantees the ==minimum average waiting time== for any fixed set of processes.',
        'اربط كل process بطول الـ **CPU burst القادم** لها، وشغّل العملية ذات الطول **الأقصر** (وعند التساوي نستخدم FCFS). وتُعد ==SJF هي الخوارزمية المثلى (optimal)== لأنها تعطي ==أقل متوسط waiting time== لأي مجموعة عمليات ثابتة.',
      ),
      detail: t(
        'Two practical catches: (1) **Unknown burst length** — the OS cannot know the exact next CPU burst in advance, so it must predict it from past bursts. (2) **Starvation of long processes** — if short jobs keep arriving continuously, a long process may wait indefinitely.',
        'فيها مشكلتان عمليتان: (1) **عدم معرفة طول الـ burst القادم** — الـ OS لا يعرف مسبقًا طول الـ CPU burst بدقة، فيضطر لتوقعه من الـ bursts السابقة. (2) **حدوث starvation للعمليات الطويلة** — لو استمرت العمليات القصيرة في الوصول، ممكن العملية الطويلة تفضل مستنية للأبد.',
      ),
      trap: t(
        'SJF (and SRTF) **can cause starvation** for long processes if short jobs keep arriving — unlike FCFS, which causes the convoy effect instead of starvation.',
        'خوارزمية SJF (وكذلك SRTF) **ممكن تسبب starvation** للعمليات الطويلة لو العمليات القصيرة استمرت في الوصول — بعكس FCFS اللي مشكلتها convoy effect مش starvation.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Non-preemptive SJF on four processes (all at t = 0)', 'خوارزمية SJF غير القابلة للمقاطعة على 4 عمليات (عند `t = 0`)'),
      algorithm: 'sjf',
      processes: [
        { id: 'P1', arrival: 0, burst: 6 },
        { id: 'P2', arrival: 0, burst: 8 },
        { id: 'P3', arrival: 0, burst: 7 },
        { id: 'P4', arrival: 0, burst: 3 },
      ],
      caption: t(
        'Execution order by burst length: `3, 6, 7, 8` (`P4 → P1 → P3 → P2`). Average waiting time = **(3 + 16 + 9 + 0) / 4 = 7** — no other order can beat it.',
        'ترتيب التنفيذ حسب طول الـ burst: `3, 6, 7, 8` (`P4 → P1 → P3 → P2`). متوسط الـ waiting time = **(3 + 16 + 9 + 0) / 4 = 7** — وأي ترتيب تاني هيعطي متوسط أكبر.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Why shortest-first is mathematically optimal', 'ليه الأقصر أولًا هو الأمثل رياضيًا'),
      body: t(
        'Every process’s burst time is added to the waiting time of **every process behind it**. Placing a short burst early adds a small delay to many jobs; placing a long burst early adds a large delay to all of them. Swapping any long-before-short pair always decreases total wait.',
        'طول الـ burst بتاع أي عملية بيتضاف على وقت انتظار **كل العمليات اللي وراها**. لما تبدأ بـ burst قصير بتأخّر الباقيين وقت صغير؛ لكن لو بدأت بـ burst طويل بتأخّر الكل وقت كبير. عشان كده تبديل أي عملية طويلة قبل قصيرة بيقلل المجموع دايمًا.',
      ),
    },

    part(
      t('Predicting the next CPU burst', 'توقّع طول الـ CPU burst القادم'),
      t('Exponential averaging blends the newest actual burst with past history.', 'طريقة الـ exponential averaging بتمزج أحدث burst حقيقي مع التوقعات السابقة.'),
    ),
    {
      kind: 'formula',
      title: t('Exponential averaging formula', 'معادلة الـ Exponential Averaging'),
      formulas: [
        {
          expr: 'τ(n+1) = α · t(n) + (1 − α) · τ(n)',
          label: t('Next predicted CPU burst from actual burst `t(n)` and previous guess `τ(n)`', 'توقع الـ burst القادم من الطول الحقيقي `t(n)` والتوقع السابق `τ(n)`'),
          note: t('`0 ≤ α ≤ 1`; commonly `α = ½` (equal weight to recent burst and history).', '`0 ≤ α ≤ 1`؛ وغالبًا بنختار `α = ½` لإعطاء وزن متساوٍ لآخر burst والتاريخ السابق.'),
        },
        {
          expr: 'α = 0  ⇒  τ(n+1) = τ(n)',
          label: t('Recent history does not count — keeps the initial guess forever', 'التاريخ القريب ملوش تأثير — التوقع ثابت للأبد ولا يتأقلم'),
        },
        {
          expr: 'α = 1  ⇒  τ(n+1) = t(n)',
          label: t('Only the most recent actual CPU burst counts — ignores older history', 'يعتمد على آخر CPU burst حقيقي فقط ويتجاهل كل التاريخ القديم'),
        },
      ],
      caption: t(
        'Good conceptual safety for MCQs (`α = 0` vs `α = 1`); rarely tested as a hand calculation in recent finals.',
        'مهمة للأمان الفكري في أسئلة الـ MCQ (خاصة حالات `α = 0` و `α = 1`)؛ ونادرًا ما جاءت كمسألة حسابية في الفاينلز الأخيرة.',
      ),
    },
    {
      kind: 'trace',
      title: t('Worked exponential averaging trace (`α = 0.5`, `τ0 = 10`)', 'جدول تتبع لـ Exponential Averaging (`α = 0.5` مع `τ0 = 10`)'),
      headers: [
        t('Step', 'الخطوة'),
        t('Actual `t(n)`', 'الفعلي `t(n)`'),
        t('Prev guess `τ(n)`', 'التوقع السابق `τ(n)`'),
        t('Computation `0.5·t(n) + 0.5·τ(n)`', 'الحساب'),
        t('Next `τ(n+1)`', 'التوقع التالي'),
      ],
      rows: [
        {
          cells: [
            t('n = 0', 'الخطوة 0'),
            t('t0 = 6', 'فعلي: 6'),
            t('τ0 = 10', 'توقع: 10'),
            t('0.5(6) + 0.5(10) = 3 + 5', 'نصف 6 + نصف 10 = 3 + 5'),
            t('**τ1 = 8**', 'الناتج: **τ1 = 8**'),
          ],
        },
        {
          cells: [
            t('n = 1', 'الخطوة 1'),
            t('t1 = 4', 'فعلي: 4'),
            t('τ1 = 8', 'توقع: 8'),
            t('0.5(4) + 0.5(8) = 2 + 4', 'نصف 4 + نصف 8 = 2 + 4'),
            t('**τ2 = 6**', 'الناتج: **τ2 = 6**'),
          ],
        },
        {
          cells: [
            t('n = 2', 'الخطوة 2'),
            t('t2 = 6', 'فعلي: 6'),
            t('τ2 = 6', 'توقع: 6'),
            t('0.5(6) + 0.5(6) = 3 + 3', 'نصف 6 + نصف 6 = 3 + 3'),
            t('**τ3 = 6**', 'الناتج: **τ3 = 6**'),
          ],
        },
        {
          cells: [
            t('n = 3', 'الخطوة 3'),
            t('t3 = 4', 'فعلي: 4'),
            t('τ3 = 6', 'توقع: 6'),
            t('0.5(4) + 0.5(6) = 2 + 3', 'نصف 4 + نصف 6 = 2 + 3'),
            t('**τ4 = 5**', 'الناتج: **τ4 = 5**'),
          ],
        },
      ],
      caption: t(
        'Continuing with actual bursts `13, 13, 13` smoothly pulls the predictions up to `9, 11, 12` — matching the lecture’s prediction curve.',
        'ومع استمرار الـ bursts الفعلية بقيمة `13, 13, 13` بيرتفع التوقع تدريجيًا إلى `9, 11, 12` — مطابقًا لمنحنى المحاضرة.',
      ),
    },
    {
      kind: 'details',
      title: t('Expanded series derivation (why older bursts decay)', 'فك المتسلسلة الرياضية (لماذا يقل تأثير الـ bursts القديمة)'),
      badge: 'Optional math',
      blocks: [
        {
          kind: 'prose',
          body: [
            t(
              'Substituting `τ(n)` repeatedly expands the formula to: `τ(n+1) = α·t(n) + (1 − α)·α·t(n−1) + … + (1 − α)^j·α·t(n−j) + … + (1 − α)^(n+1)·τ0`. Because both `α` and `(1 − α)` are at most `1`, **each successive term carries strictly smaller weight than its predecessor** — older history fades exponentially.',
              'بتعويض `τ(n)` تكراريًا نحصل على: `τ(n+1) = α·t(n) + (1 − α)·α·t(n−1) + … + (1 − α)^j·α·t(n−j) + … + (1 − α)^(n+1)·τ0`. وبما إن قيمتي `α` و `(1 − α)` أقل من أو تساوي `1`، فكل حد لاحق بياخد **وزن أقل من اللي قبله** — يعني التاريخ الأقدم يتلاشى أسيًا.',
            ),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'burst-predictor',
      title: t('Interactive exponential averaging curve', 'منحنى الـ Exponential Averaging التفاعلي'),
      caption: t(
        'Experiment with `α = 0`, `α = 0.5`, and `α = 1` on the lecture sequence `6, 4, 6, 4, 13, 13, 13` with `τ0 = 10`.',
        'جرّب تغيير قيمة `α` بين `0` و `0.5` و `1` على سلسلة المحاضرة `6, 4, 6, 4, 13, 13, 13` بدايةً من `τ0 = 10`.',
      ),
    },

    part(
      t('Preemptive SJF: SRTF', 'الـ SJF القابل للمقاطعة: SRTF'),
      t('When processes arrive at different times, compare against the remaining CPU burst.', 'لما العمليات توصل في أوقات مختلفة، قارن دايمًا بالوقت المتبقي للعملية الشغالة.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Non-preemptive SJF', icon: 'lock', tone: 'cyan', tagline: t('Finish the current burst before deciding again', 'العملية الشغالة تكمّل الـ burst كامل قبل أي قرار جديد') },
      right: { title: 'SRTF (preemptive SJF)', icon: 'zap', tone: 'amber', tagline: t('Shortest-Remaining-Time-First', 'أقصر وقت متبقي أولًا (SRTF)') },
      rows: [
        {
          aspect: t('New arrival', 'وصول عملية جديدة'),
          left: t('Waits in the ready queue until the running burst completes', 'تنتظر في الـ ready queue حتى ينتهي الـ burst الشغال'),
          right: t('**Preempts** only if `new_burst < running_remaining` (strict `<`)', 'تعمل **preempt** فقط إذا كان `new_burst < running_remaining` (أقل تمامًا `<`)'),
        },
        {
          aspect: t('Tie rule (`==`)', 'قاعدة التعادل (`==`)'),
          left: t('Equal bursts → FCFS (earlier arrival wins)', 'عند تساوي الطول نطبق FCFS (الأسبق وصولًا يشتغل)'),
          right: t('If `new_burst == running_remaining`, **do NOT preempt** — keep running', 'لو `new_burst == running_remaining` **لا تحدث مقاطعة** — العملية الحالية تكمل'),
        },
        {
          aspect: t('Decision points', 'نقط القرار'),
          left: t('Only when the CPU becomes free', 'فقط عندما يفضى الـ CPU'),
          right: t('When the CPU becomes free **and at every new arrival**', 'عندما يفضى الـ CPU **وكذلك عند كل وصول جديد**'),
        },
        {
          aspect: t('Lecture example avg WT', 'متوسط الانتظار في مثال المحاضرة'),
          left: t('`4 ms`', 'متوسط `4 ms`'),
          right: t('`3 ms` (lower wait, more context switches)', 'متوسط `3 ms` (انتظار أقل لكن context switches أكتر)'),
        },
      ],
      trap: t(
        'SRTF compares against the running process’s ==remaining time== (never its original burst) with **strict** `<` — a tie does NOT preempt. And at time `t`, only processes with `arrival ≤ t` are candidates!',
        'خوارزمية SRTF بتقارن بـ ==الوقت المتبقي (remaining time)== للعملية الشغالة (مش الـ burst الأصلي) وبشرط **أقل تمامًا** (`<`) — يعني التساوي لا يسبب مقاطعة. وعند أي لحظة `t`، المرشحون فقط هم العمليات التي وصلت (`arrival ≤ t`)!',
      ),
    },
    {
      kind: 'gantt',
      title: t('Non-preemptive SJF with arrival times', 'خوارزمية SJF غير القابلة للمقاطعة مع أوقات وصول'),
      algorithm: 'sjf',
      processes: sjfArrivals,
      caption: t(
        'At `t = 0`, only `P1` has arrived, so it runs all 7 ms uninterrupted. At `t = 7`, the shortest ready process is `P3 (1)`, then `P2` and `P4` tie at `4` — `P2` arrived earlier. Average WT = **4**.',
        'عند `t = 0` لم تصل غير `P1`، ولأن الخوارزمية nonpreemptive تشتغل الـ 7 وحدات كاملة. عند `t = 7` الأقصر هو `P3 (1)`، ثم تتساوى `P2` مع `P4` عند `4` فـ `P2` تشتغل أولًا لأنها وصلت أبكر. المتوسط = **4**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Same processes with SRTF', 'نفس العمليات باستخدام SRTF'),
      algorithm: 'srtf',
      processes: sjfArrivals,
      caption: t(
        'At `t = 2`: `P2 (4) < P1’s remaining (5)` → preempt. At `t = 4`: `P3 (1) < P2’s remaining (2)` → preempt. At `t = 5`: `P3` finishes; `P2 (2)` resumes, then `P4 (4)`, then `P1 (5)`. Average WT = **(9 + 1 + 0 + 2) / 4 = 3**.',
        'عند `t = 2`: طول `P2 (4)` أقل من المتبقي لـ `P1 (5)` فتحدث مقاطعة. عند `t = 4`: طول `P3 (1)` أقل من المتبقي لـ `P2 (2)` فتحدث مقاطعة. عند `t = 5`: تنتهي `P3` وتكمل `P2 (2)`، ثم `P4 (4)`، ثم `P1 (5)`. المتوسط = **(9 + 1 + 0 + 2) / 4 = 3**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Second SRTF lecture example', 'مثال SRTF الثاني من المحاضرة'),
      algorithm: 'srtf',
      processes: [
        { id: 'P1', arrival: 0, burst: 8 },
        { id: 'P2', arrival: 1, burst: 4 },
        { id: 'P3', arrival: 2, burst: 9 },
        { id: 'P4', arrival: 3, burst: 5 },
      ],
      caption: t(
        'At `t = 1`: `P2 (4) < P1’s remaining (7)` → preempt. `P3 (9)` and `P4 (5)` arrive later but neither beats `P2`’s remaining time. After `P2` finishes at `5`, order is `P4 (5) → P1 (7) → P3 (9)`. Average WT = **(9 + 0 + 15 + 2) / 4 = 6.5**.',
        'عند `t = 1`: طول `P2 (4)` أقل من المتبقي لـ `P1 (7)` فتحدث مقاطعة. ثم تصل `P3 (9)` و `P4 (5)` لكن ولا واحدة أقصر من المتبقي لـ `P2`. بعد انتهاء `P2` عند `5`، الترتيب هو `P4 (5) → P1 (7) → P3 (9)`. المتوسط = **(9 + 0 + 15 + 2) / 4 = 6.5**.',
      ),
    },
    {
      kind: 'visual',
      id: 'gantt-fcfs-sjf',
      title: t('Scheduling lab: FCFS, SJF & SRTF', 'معمل الـ Scheduling: FCFS و SJF و SRTF'),
      caption: t(
        'Step through every scheduling decision, inspect the ready set at each arrival, or load the Final 2023 process set to test yourself.',
        'امشِ خطوة بخطوة مع كل قرار scheduling، وشوف العمليات الجاهزة عند كل وصول، أو حمّل مجموعة Final 2023 واختبر نفسك.',
      ),
    },
    {
      kind: 'exam',
      title: t('Exam radar: convoy effect, optimality & calculations', 'رادار الفاينل: الـ convoy effect والأمثلية والمسائل الحسابية'),
      body: t(
        'Ten final-exam items cover this lesson: four conceptual questions on **FCFS’s main weakness** (MCQ, fill-in, and T/F), four items on **SJF’s key property**, and two **average waiting time calculations** (FCFS and preemptive SJF) on a four-process arrival-time table.',
        'عشر أسئلة فاينل بتغطي الدرس ده: أربع أسئلة نظرية على **العيب الأساسي في FCFS** (اختياري وأكمل وصح وغلط)، وأربع أسئلة على **الميزة الجوهرية في SJF**، ومسألتان حسابيتان لـ **متوسط الـ waiting time** (بـ FCFS و SJF الـ preemptive) على جدول من 4 عمليات بأوقات وصول مختلفة.',
      ),
      refs: [
        'c6-convoy-algorithm',
        'c6-fcfs-disadvantage',
        'c6-fcfs-problem-fill',
        'c6-fcfs-starvation-tf',
        'c6-sjf-advantage',
        'c6-sjf-optimal-tf-2023',
        'c6-sjf-optimal-tf-2020',
        'c6-min-avg-waiting',
        'c6-calc-fcfs',
        'c6-calc-srtf',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('FCFS: nonpreemptive FIFO; major weakness is the ==convoy effect== (never starvation).', 'خوارزمية FCFS: طابور FIFO غير قابل للمقاطعة؛ عيبها الأساسي هو ==convoy effect== (وليس starvation).'),
        t('SJF: shortest next burst first — ==optimal== for minimum average waiting time; can starve long jobs.', 'خوارزمية SJF: أقصر burst قادم أولًا — ==مثلى (optimal)== لأقل متوسط waiting time، وقد تسبب starvation للعمليات الطويلة.'),
        t('Exponential averaging: `τ(n+1) = α·t(n) + (1 − α)·τ(n)`; `α = 0` ignores recent bursts, `α = 1` uses only the last burst.', 'التوقع الأسي: `τ(n+1) = α·t(n) + (1 − α)·τ(n)`؛ عند `α = 0` يتجاهل الحديث، وعند `α = 1` يعتمد على آخر burst فقط.'),
        t('SRTF (preemptive SJF): check every arrival against **remaining time** with strict `<` (ties do not preempt).', 'خوارزمية SRTF (SJF قابل للمقاطعة): افحص عند كل وصول مقارنة بـ **الوقت المتبقي** بشرط `<` الصارم (التعادل لا يسبب مقاطعة).'),
      ],
    },
  ],
  examFocus: [
    t('Convoy effect belongs to FCFS — never confuse it with starvation.', 'الـ Convoy effect يخص FCFS فقط — ولا يُخلط أبدًا بالـ starvation.'),
    t('SJF is optimal: minimum average waiting time for a given set of processes.', 'خوارزمية SJF هي المثلى لتحقيق أقل متوسط waiting time لمجموعة عمليات محددة.'),
    t('SRTF checks remaining time at every arrival using strict `<` and `WT = F − A − B`.', 'خوارزمية SRTF تقارن الوقت المتبقي عند كل وصول بشرط `<` وتُحسب بـ `WT = F − A − B`.'),
  ],
  keyTerms: [
    { term: 'FCFS', definition: t('First-Come, First-Served: a nonpreemptive FIFO ready queue.', 'من يأتي أولًا يُخدم أولًا: طابور ready queue بنظام FIFO غير قابل للمقاطعة.') },
    { term: 'Convoy effect', definition: t('Short processes delayed behind one long CPU-bound process in FCFS.', 'تأخر العمليات القصيرة خلف عملية واحدة طويلة في FCFS.') },
    { term: 'SJF', definition: t('Schedules the process with the shortest next CPU burst; optimal average waiting time.', 'تجدول العملية ذات أقصر CPU burst قادم؛ تحقق أقل متوسط انتظار.') },
    { term: 'Exponential averaging', definition: t('Predicts the next CPU burst via `τ(n+1) = α·t(n) + (1 − α)·τ(n)`.', 'توقع طول الـ CPU burst القادم باستخدام `τ(n+1) = α·t(n) + (1 − α)·τ(n)`.') },
    { term: 'SRTF', definition: t('Preemptive SJF: preempts only when a new arrival’s burst is strictly less than the remaining time.', 'النسخة القابلة للمقاطعة من SJF: تقاطع فقط لو طول العملية الواصلة أقل تمامًا من الوقت المتبقي.') },
  ],
}
