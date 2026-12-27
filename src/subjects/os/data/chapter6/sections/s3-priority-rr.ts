import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Priority scheduling (starvation, aging, preemptive/nonpreemptive), Round Robin with arrival trace, ceil(Bi/Q), context-switch overhead, and quantum trade-offs. */
export const priorityRr: Section = {
  id: 'c6-priority-rr',
  chapterId: 'chapter-6',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Priority Scheduling & Round Robin',
  shortTitle: 'Priority & RR',
  tldr: t('Priority scheduling ranks by integer priority (default: smallest `#` = highest; SJF = inverse predicted burst) and cures ==starvation== with ==aging==. Round Robin gives each process a time quantum `q` (10–100 ms), excels at ==response time== in time-sharing, satisfies `occurrences = ⌈Bi / q⌉`, becomes ==FCFS== when `q` is large, and loses efficiency when `q` is too small relative to context-switch overhead.', 'الـ priority scheduling بيرتب بـ integer priority (في العادي أصغر رقم = أعلى priority، والـ SJF هو معكوس الـ burst المتوقع)، ومشكلته الـ ==starvation== وحلها الـ ==aging==. والـ `Round Robin` بيدّي كل process quantum `q` (10–100 ms) عشان أحسن ==response time==، وعدد المرات `⌈Bi / q⌉`، ولو `q` كبير بيبقى ==FCFS==، ولو صغير بنضيّع وقت في الـ context switch.'),
  summary: t('Priority scheduling (preemptive and nonpreemptive, SJF as a special case, starvation and aging), Round Robin for time-sharing (`⌈Bi / q⌉` slice check, ready-queue tracing with arrival times and both same-instant tie rules), context-switch overhead in Gantt charts, and quantum sizing trade-offs.', 'الـ priority scheduling (preemptive و nonpreemptive، وعلاقته بالـ SJF، والـ starvation والـ aging)، وبعدين الـ Round Robin (`⌈Bi / q⌉`، والـ ready queue مع أوقات الوصول، والقاعدة لو حصل حاجتين في نفس اللحظة)، والـ context switch في الـ Gantt، واختيار `q`.'),
  estimatedMinutes: 22,
  quizId: 'quiz-c6-priority-rr',
  crossRefQuestionIds: ['c3-timeslice-ready-fill', 'c3-quantum-transfer-tf'],
  blocks: [
    {
      kind: 'lead',
      text: t('SJF ranks processes by one attribute — predicted burst length. **Priority scheduling** generalizes that ranking to any integer priority. **Round Robin (RR)** takes the opposite path: every ready process gets an equal, bounded time slice so interactive systems remain responsive.', 'الـ SJF بيرتب بحاجة واحدة: طول الـ burst. الـ **priority scheduling** بيعمم الفكرة لأي رقم. والـ **Round Robin (`RR`)** بيدّي كل process في الـ ready queue وقت متساوي ومحدود عشان الرد يبقى سريع.'),
    },

    part(
      t('Priority scheduling', 'الـ priority scheduling'),
      t('Not all processes are equally important, so each gets a number, its **priority**, like the triage number in a hospital emergency room. The highest priority runs first. Two things must be clear before you start: does a small number mean high or low priority, and can a new important process interrupt the running one (**preemptive**) or must it wait (**nonpreemptive**)?', 'الـ processes مش كلها بنفس الأهمية، فكل واحدة ليها رقم، الـ **priority**، زي ترتيب الحالات في الطوارئ. الأعلى priority تشتغل الأول. وقبل ما تبدأ لازم تعرف حاجتين: الرقم الصغير معناه مهم ولا لأ؟ ولو واحدة أهم وصلت، تقطع اللي شغّالة (**preemptive**) ولا تستنى (**nonpreemptive**)؟'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'list',
          tag: 'convention',
          title: 'Integer priority',
          body: t('An integer priority is associated with each process; the CPU is allocated to the **highest priority**. Standard convention: ==smallest integer = highest priority== (always verify the stated convention).', 'كل process ليها integer، والـ CPU للي ليها **أعلى priority**. في العادي ==أصغر رقم = أعلى priority== (بس دايمًا شوف المسألة قايلة إيه).'),
          tone: 'cyan',
        },
        {
          icon: 'split',
          tag: 'variants',
          title: 'Preemptive vs Nonpreemptive',
          body: t('**Preemptive**: a newly arrived process with strictly higher priority preempts the running process immediately. **Nonpreemptive**: it is placed at the head of the ready queue until the running burst ends.', '**Preemptive**: لو وصلت واحدة أعلى priority، بتقطع اللي شغّالة على طول. **Nonpreemptive**: بتقف في أول الـ ready queue لحد ما اللي شغّالة تخلص.'),
          tone: 'violet',
        },
        {
          icon: 'scale',
          tag: 'special case',
          title: 'SJF is priority scheduling',
          body: t('SJF is a special case of priority scheduling where priority is the ==inverse of the predicted next CPU burst== (`1 / τ`) — shorter burst means higher priority.', 'الـ `SJF` نوع من الـ priority scheduling، والـ priority فيه ==معكوس (1 / τ) الـ CPU burst المتوقع==: burst أقصر → priority أعلى.'),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'gantt',
      title: t('Non-preemptive priority example (all at `t = 0`)', 'مثال nonpreemptive (كلهم عند `t = 0`)'),
      algorithm: 'priority',
      processes: [
        { id: 'P1', arrival: 0, burst: 10, priority: 3 },
        { id: 'P2', arrival: 0, burst: 1, priority: 1 },
        { id: 'P3', arrival: 0, burst: 2, priority: 4 },
        { id: 'P4', arrival: 0, burst: 1, priority: 5 },
        { id: 'P5', arrival: 0, burst: 5, priority: 2 },
      ],
      caption: t('Sorted by priority `1 → 2 → 3 → 4 → 5`: execution order is `P2 → P5 → P1 → P3 → P4`. Average waiting time = **(6 + 0 + 16 + 18 + 1) / 5 = 8.2**.', 'بالترتيب `1 → 2 → 3 → 4 → 5`: `P2 → P5 → P1 → P3 → P4`. الـ average waiting = **(6 + 0 + 16 + 18 + 1) / 5 = 8.2**.'),
    },
    {
      kind: 'gantt',
      title: t('Preemptive priority with arrival times', 'مثال preemptive مع أوقات وصول'),
      algorithm: 'priority-p',
      processes: [
        { id: 'P1', arrival: 0, burst: 6, priority: 3 },
        { id: 'P2', arrival: 1, burst: 3, priority: 1 },
        { id: 'P3', arrival: 2, burst: 4, priority: 2 },
      ],
      caption: t('At `t = 1`, `P2 (pri 1)` preempts `P1 (pri 3)`. At `t = 2`, `P3 (pri 2)` waits behind `P2 (pri 1)`. After `P2` finishes at `4`, `P3` runs `4–8`, then `P1` resumes `8–13`. Average WT = **3**.', 'عند `t = 1`، `P2 (pri 1)` قطعت `P1 (pri 3)`. عند `t = 2`، `P3 (pri 2)` بتستنى `P2` لحد ما تخلص عند `4`، وبعدين `P3` تشتغل (`4–8`)، وبعدين `P1` تكمّل (`8–13`). الـ average waiting = **3**.'),
    },
    {
      kind: 'versus',
      left: { title: 'Problem: Starvation', icon: 'hourglass', tone: 'rose', tagline: t('Indefinite blocking of low-priority processes', 'اللي أولويتها قليلة ممكن تستنى للأبد') },
      right: { title: 'Solution: Aging', icon: 'trending', tone: 'teal', tagline: t('Gradually increase priority as time progresses', 'نرفع الـ priority مع الوقت') },
      rows: [
        {
          aspect: t('Mechanism', 'بيحصل إيه'),
          left: t('Low-priority processes **may never execute** while higher-priority processes keep arriving.', 'الـ low-priority processes **ممكن متشتغلش أبدًا** طول ما بيوصل اللي أعلى منها.'),
          right: t('**As time progresses, increase the priority** of waiting processes.', '**كل ما الوقت يعدّي، نرفع الـ priority** بتاعة المستنيين.'),
        },
        {
          aspect: t('Result', 'النتيجة'),
          left: t('Indefinite blocking (`starvation`).', 'انتظار للأبد (`starvation`).'),
          right: t('Every waiting process eventually reaches top priority and executes.', 'كل واحدة مستنية هتوصل لـ priority عالية وتشتغل.'),
        },
      ],
      trap: t('==Starvation== (indefinite blocking) is the **problem**; ==Aging== is the **solution**.', 'الـ ==starvation== هي **المشكلة**، والـ ==aging== هو **الحل**.'),
    },
    {
      kind: 'visual',
      id: 'priority-aging',
      title: t('Interactive simulator: Starvation vs Aging', 'جرّب: starvation و aging'),
      caption: t('Watch a low-priority process starve indefinitely under a continuous stream of high-priority arrivals, then enable Aging to watch its priority climb until it gets dispatched.', 'شوف low-priority process وهي بتستنى للأبد والأعلى منها بيوصل، وبعدين شغّل الـ aging وشوفها بتوصل للـ CPU.'),
    },

    part(
      t('Round Robin (RR)', 'الـ Round Robin (RR)'),
      t('When many people use one computer, nobody should wait long for a first reaction. So give everyone a short turn: each process gets a small amount of time called the **quantum** `q`. When it ends, a **timer interrupt** stops the process and it goes to the end of the line. It is FCFS with a time limit.', 'لما ناس كتير تستخدم جهاز واحد، مينفعش حد يستنى كتير لحد أول رد. فبندّي كل واحد دور قصير: كل process بتاخد وقت صغير اسمه الـ **quantum** `q`. لما يخلص، الـ **timer interrupt** يوقفها وتروح آخر الطابور. يعني هو FCFS بس بوقت محدود.'),
    ),
    {
      kind: 'definition',
      term: 'Round Robin (RR)',
      definition: t('Each process receives a small unit of CPU time — the ==time quantum q== (typically **10–100 milliseconds**). After `q` elapses, the process is **preempted and added to the end of the ready queue**. A **timer interrupts every quantum** to schedule the next process.', 'كل process بتاخد وقت صغير، ==time quantum q== (غالبًا **10–100 ms**). لما `q` يخلص بتتقطع وتروح **آخر الـ ready queue**. والـ **timer بيعمل interrupt كل quantum** عشان اللي بعدها.'),
      detail: t('RR is built for ==time-sharing systems==: it typically has higher average turnaround time than SJF, but delivers significantly better ==response time==.', 'الـ RR معمول للـ ==time-sharing==. الـ average turnaround بتاعه غالبًا أعلى من الـ SJF، بس الـ ==response time== أحسن بكتير.'),
      trap: t('When a process’s quantum expires, it moves from `running` to ==ready== (tail of the ready queue) — **never waiting**.', 'لما الـ quantum يخلص، الـ process بتروح من `running` لـ ==ready== (آخر الـ ready queue)، **مش waiting أبدًا**.'),
    },
    {
      kind: 'stats',
      title: t('With `n` ready processes and quantum `q`', 'لو فيه `n` processes والـ quantum `q`'),
      items: [
        { value: '1 / n', label: t('Each process gets `1/n` of CPU time in chunks of at most `q`', 'كل process بتاخد `1/n` من وقت الـ CPU، على أجزاء أقصاها `q`'), tone: 'cyan', icon: 'split' },
        { value: '≤ (n − 1)·q', label: t('No process waits more than `(n − 1)q` time units for its next turn', 'مفيش process بتستنى أكتر من `(n − 1)q` لحد دورها الجاي'), tone: 'amber', icon: 'hourglass' },
        { value: '⌈Bi / q⌉', label: t('Number of Gantt occurrences for process `Pi` with burst `Bi`', 'عدد مرات `Pi` في الـ Gantt = `⌈Bi / q⌉`'), tone: 'violet', icon: 'repeat' },
      ],
    },
    {
      kind: 'formula',
      title: t('Round-Robin slice-count sanity check', 'تتأكد من عدد المرات في الـ RR'),
      formulas: [
        {
          expr: 'Number of occurrences of Pi = ⌈Bi / q⌉',
          label: t('Exact count of slices process `Pi` must appear in the RR Gantt chart', 'بالظبط كام مرة `Pi` هتظهر في الـ Gantt'),
          note: t('Example (`q = 4`): `P1(24) → ⌈24/4⌉ = 6`, `P2(3) → ⌈3/4⌉ = 1`, `P3(3) → ⌈3/4⌉ = 1`. Example (`q = 20`): `P1(53) → 3`, `P2(17) → 1`, `P3(68) → 4`, `P4(24) → 2`.', 'مثال (`q = 4`): `P1(24) → 6` و `P2(3) → 1` و `P3(3) → 1`. مثال (`q = 20`): `P1(53) → 3` و `P2(17) → 1` و `P3(68) → 4` و `P4(24) → 2`.'),
        },
      ],
    },
    {
      kind: 'gantt',
      title: t('Round Robin with `q = 4` (all at `t = 0`)', 'الـ RR مع `q = 4` (كلهم عند `t = 0`)'),
      algorithm: 'rr',
      quantum: 4,
      processes: [
        { id: 'P1', arrival: 0, burst: 24 },
        { id: 'P2', arrival: 0, burst: 3 },
        { id: 'P3', arrival: 0, burst: 3 },
      ],
      caption: t('`P2` and `P3` finish inside their single slice (`3 < 4`); `P1` runs 6 slices (`⌈24/4⌉ = 6`). Average WT = **(6 + 4 + 7) / 3 ≈ 5.67** (truncated to `5.66` in some tables).', '`P2` و `P3` بيخلصوا في مرة واحدة (`3 < 4`)، و `P1` بتاخد `6` مرات (`⌈24/4⌉ = 6`). الـ average waiting = **(6 + 4 + 7) / 3 ≈ 5.67**.'),
    },
    {
      kind: 'gantt',
      title: t('Round Robin with `q = 20` (all at `t = 0`)', 'الـ RR مع `q = 20` (كلهم عند `t = 0`)'),
      algorithm: 'rr',
      quantum: 20,
      processes: [
        { id: 'P1', arrival: 0, burst: 53 },
        { id: 'P2', arrival: 0, burst: 17 },
        { id: 'P3', arrival: 0, burst: 68 },
        { id: 'P4', arrival: 0, burst: 24 },
      ],
      caption: t('Ten total slices (`3 + 1 + 4 + 2 = 10`): `P2` finishes in round 1, `P4` in round 2, `P1` in round 3, and `P3` in round 4. Average WT = **(81 + 20 + 94 + 97) / 4 = 73**.', '10 مرات في المجموع (`3 + 1 + 4 + 2 = 10`): `P2` بتخلص في اللفة 1، و `P4` في 2، و `P1` في 3، و `P3` في 4. الـ average waiting = **73**.'),
    },

    part(
      t('Tracing RR with arrival times & same-instant ties', 'الـ RR مع أوقات وصول، ولو حصل حاجتين في نفس اللحظة'),
      t('When processes arrive at different times, do not try to do RR in your head: write the ready queue after every step. New arrivals join at the end, and so does the process whose quantum has just ended. There is one difficult case: both happen at **exactly the same moment**. Then you need a rule for who enters first, and you must state it.', 'لما الـ processes توصل في أوقات مختلفة، متحلش الـ RR في دماغك: اكتب الـ ready queue بعد كل خطوة. اللي بيوصل بيدخل في الآخر، واللي الـ quantum بتاعها خلص برضه بتدخل في الآخر. وفيه حالة واحدة صعبة: لو الاتنين حصلوا في **نفس اللحظة بالظبط**. ساعتها محتاج قاعدة مين يدخل الأول، ولازم تكتبها.'),
    ),
    {
      kind: 'trace',
      title: t('Ready-queue trace: `P1(0,6), P2(1,3), P3(2,8), P4(3,4)` with `q = 3`', 'الـ ready queue خطوة بخطوة: `P1(0,6), P2(1,3), P3(2,8), P4(3,4)` و `q = 3`'),
      headers: [
        t('Time', 'الوقت'),
        t('Running', 'شغّالة'),
        t('Arrivals', 'وصلوا'),
        t('Ready Queue (after step)', 'الـ ready queue بعد الخطوة'),
        t('Action', 'حصل إيه'),
      ],
      rows: [
        {
          cells: [
            t('`0 → 3`'),
            t('`P1` (rem `6→3`)'),
            t('`P2` at 1, `P3` at 2'),
            t('`[P2, P3]` (before `t = 3` tie)'),
            t('`P1` runs 3 ms; `P2` and `P3` arrive inside the slice and enqueue first.', '`P1` اشتغلت 3 ms، و `P2` وبعدها `P3` دخلوا الـ ready queue.'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**`t = 3` (TIE)**'),
            t('`P1` quantum ends'),
            t('`P4` arrives at 3'),
            t('**Arrival-first:** `[P2, P3, P4, P1]` · **Preempted-first:** `[P2, P3, P1, P4]`'),
            t('`P4` arrives at the exact boundary where `P1` is preempted — state which rule you apply.', '`P4` وصلت في نفس لحظة ما `P1` اتقطعت، فلازم تكتب القاعدة.'),
          ],
        },
        {
          cells: [
            t('`3 → 6`'),
            t('`P2` (rem `3→0`)'),
            t('None'),
            t('`[P3, P4, P1]`'),
            t('`P2` finishes at `t = 6` (`TAT = 5, WT = 2`).', '`P2` خلصت عند `t = 6` (`TAT = 5, WT = 2`).'),
          ],
        },
        {
          cells: [
            t('`6 → 9`'),
            t('`P3` (rem `8→5`)'),
            t('None'),
            t('`[P4, P1, P3]`'),
            t('`P3` quantum expires; returns to tail of ready queue.', 'الـ quantum بتاع `P3` خلص، فرجعت آخر الـ queue.'),
          ],
        },
        {
          cells: [
            t('`9 → 12`'),
            t('`P4` (rem `4→1`)'),
            t('None'),
            t('`[P1, P3, P4]`'),
            t('`P4` runs 3 ms (`1` left); returns to tail.', '`P4` اشتغلت 3 ms (باقي `1`) ورجعت آخر الـ queue.'),
          ],
        },
        {
          cells: [
            t('`12 → 15`'),
            t('`P1` (rem `3→0`)'),
            t('None'),
            t('`[P3, P4]`'),
            t('`P1` finishes at `t = 15` (`TAT = 15, WT = 9`).', '`P1` خلصت عند `t = 15` (`TAT = 15, WT = 9`).'),
          ],
        },
        {
          cells: [
            t('`15 → 18`'),
            t('`P3` (rem `5→2`)'),
            t('None'),
            t('`[P4, P3]`'),
            t('`P3` runs 3 ms (`2` left); returns behind `P4`.', '`P3` اشتغلت 3 ms (باقي `2`) ورجعت ورا `P4`.'),
          ],
        },
        {
          cells: [
            t('`18 → 21`'),
            t('`P4` (`18–19`), `P3` (`19–21`)'),
            t('None'),
            t('`[]` (empty)'),
            t('`P4` finishes at `19` (`TAT = 16, WT = 12`); `P3` finishes at `21` (`TAT = 19, WT = 11`).', '`P4` خلصت عند `19` (`TAT = 16, WT = 12`)، و `P3` عند `21` (`TAT = 19, WT = 11`).'),
          ],
        },
      ],
      caption: t('Processes arriving **strictly inside** a slice (`t = 1, 2`) always join the ready queue BEFORE the running process is preempted at `t = 3`. Only an arrival at the exact boundary (`t = 3`) creates a tie.', 'اللي وصلوا **في نص** الـ quantum (`t = 1, 2`) بيدخلوا الـ ready queue قبل اللي اتقطعت عند `t = 3`. المشكلة بس لو واحدة وصلت **في نفس لحظة** نهاية الـ quantum.'),
    },
    {
      kind: 'versus',
      title: t('Comparing both same-instant tie rules at `t = 3`', 'القاعدتين عند `t = 3`'),
      left: { title: 'Arrival-first (default)', icon: 'inbox', tone: 'cyan', tagline: t('New arrival `P4` enters before preempted `P1`', 'الجديدة `P4` تدخل قبل اللي اتقطعت `P1`') },
      right: { title: 'Preempted-first', icon: 'repeat', tone: 'amber', tagline: t('Preempted `P1` re-enters before `P4`', 'اللي اتقطعت `P1` ترجع قبل `P4`') },
      rows: [
        {
          aspect: t('Ready queue at `t = 3`', 'الـ ready queue عند `t = 3`'),
          left: t('`[P2, P3, P4, P1]`', 'الترتيب: `[P2, P3, P4, P1]`'),
          right: t('`[P2, P3, P1, P4]`', 'الترتيب: `[P2, P3, P1, P4]`'),
        },
        {
          aspect: t('Slices `9 → 15`', 'من `9 → 15`'),
          left: t('`P4` (`9–12`), then `P1` finishes (`12–15`)', '`P4` (`9–12`) وبعدين `P1` تخلص (`12–15`)'),
          right: t('`P1` finishes (`9–12`), then `P4` (`12–15`)', '`P1` تخلص (`9–12`) وبعدين `P4` (`12–15`)'),
        },
        {
          aspect: t('`P1` metrics', 'أرقام `P1`'),
          left: t('`F = 15, TAT = 15, WT = 9`', '`F = 15` و `TAT = 15` و `WT = 9`'),
          right: t('`F = 12, TAT = 12, WT = 6` (`P2, P3, P4` unchanged)', '`F = 12` و `TAT = 12` و `WT = 6` (والباقي زي ما هو)'),
        },
        {
          aspect: t('Averages', 'المتوسطات'),
          left: t('Avg `TAT = 13.75` · Avg `WT = 8.5`', 'average `TAT = 13.75` · average `WT = 8.5`'),
          right: t('Avg `TAT = 13` · Avg `WT = 7.75`', 'average `TAT = 13` · average `WT = 7.75`'),
        },
      ],
      verdict: t('Whenever a new arrival coincides with quantum expiry at the exact same instant, **state your tie rule in one line**. The course’s 2019 solution lets the new arrival enter first, so use that rule unless the problem says otherwise.', 'لو process وصلت في نفس لحظة نهاية الـ quantum، **اكتب القاعدة اللي مشيت عليها في سطر**. في حل 2019 بتاع المادة الجديدة بتدخل الأول، فامشي على ده إلا لو المسألة قالت غير كده.'),
    },

    part(
      t('Quantum sizing & context-switch overhead', 'اختيار الـ quantum وتكلفة الـ context switch'),
      t('Each switch costs time (**context switch**, CS) in which no process works. A small `q` gives quick reactions but many switches; a large `q` gives few switches but slow reactions. So `q` must be large compared with the switch time, but not too large. If a problem gives a context-switch time, draw it as a gap between two different processes.', 'كل تبديل بياخد وقت (**context switch**، أو CS) محدش بيشتغل فيه. الـ `q` الصغير بيدّي رد سريع بس تبديلات كتير، والـ `q` الكبير تبديلات قليلة بس رد أبطأ. فلازم `q` يبقى كبير بالنسبة لوقت التبديل، بس مش كبير زيادة. ولو المسألة مدياك وقت للـ context switch، ارسمه كفراغ بين كل اتنين processes مختلفين.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Very large quantum (`q → ∞`)', icon: 'archive', tone: 'violet', tagline: t('Larger than every CPU burst', 'أكبر من كل الـ CPU bursts') },
      right: { title: 'Very small quantum (`q → 0`)', icon: 'repeat', tone: 'rose', tagline: t('Comparable to context-switch time', 'قريب من وقت الـ context switch') },
      rows: [
        {
          aspect: t('Behavior', 'بيحصل إيه'),
          left: t('Degenerates to ==FIFO / FCFS== — no process is preempted.', 'بيبقى ==FIFO / FCFS==، ومفيش preemption.'),
          right: t('Excessive context switches **decrease system efficiency** as dispatch overhead dominates CPU time.', 'الـ context switches كتير جدًا، و**الـ efficiency بتقل** لأن الـ overhead بياكل وقت الـ CPU.'),
        },
        {
          aspect: t('Design rule', 'القاعدة'),
          left: t('Keep `q` bounded so interactive response stays short.', 'متكبّرش `q` زيادة عشان الرد يفضل سريع.'),
          right: t('`q` must be **large with respect to context-switch time**.', '`q` لازم يبقى **كبير بالنسبة لوقت الـ context switch**.'),
        },
      ],
      verdict: t('Rule of thumb: ==80% of CPU bursts should be shorter than `q`== so most bursts finish in one slice without unnecessary switching.', 'قاعدة عملية: ==80% من الـ CPU bursts يبقوا أقصر من `q`==، عشان معظم الـ processes تخلص في مرة واحدة.'),
      trap: t('**Decreasing `q` does NOT increase system efficiency** — smaller `q` produces more context switches and lower efficiency. Only a **large** `q` turns RR into FCFS.', '**لو قللت `q` الـ efficiency مبتزيدش**: الـ context switches بتزيد والـ efficiency بتقل. ولو كبّرت `q` أوي بيبقى FCFS.'),
    },
    {
      kind: 'gantt',
      title: t('Worked Gantt with explicit context-switch overhead (`CS = 1`, `q = 2`)', 'مثال Gantt بـ context switch (`CS = 1`, `q = 2`)'),
      algorithm: 'rr',
      quantum: 2,
      contextSwitch: 1,
      processes: [
        { id: 'P1', arrival: 0, burst: 8 },
        { id: 'P2', arrival: 2, burst: 2 },
        { id: 'P3', arrival: 3, burst: 5 },
        { id: 'P4', arrival: 5, burst: 1 },
      ],
      caption: t('Assuming **no context switch before the first process** (`P1` starts at `t = 0`), every switch between two different processes inserts a `1`-unit `CS` gap (`8` switches total → `16` burst + `8` CS = `24`; CPU utilization drops to `66.7%`). Compare with nonpreemptive SJF on the same set (`3` switches → ends at `19`, avg TAT = `10` vs `13.5`).', 'على أساس إن **مفيش context switch قبل أول process** (`P1` بدأت عند `t = 0`)، كل ما نبدّل بين اتنين مختلفين بنحط `CS` بـ 1 (`8` مرات → `16 + 8 = 24`، والـ CPU utilization بيقل لـ `66.7%`). قارن بالـ nonpreemptive SJF على نفس الـ processes (`3` مرات → بيخلص عند `19`، والـ average TAT = `10` بدل `13.5`).'),
    },
    {
      kind: 'visual',
      id: 'quantum-explorer',
      title: t('Quantum explorer: turnaround, `⌈Bi / q⌉` & context-switch efficiency', 'جرّب الـ quantum: الـ turnaround و `⌈Bi / q⌉` والـ efficiency'),
      caption: t('Test `q = 1..12` on `P1 = 6, P2 = 3, P3 = 1, P4 = 7`, turn on `CS overhead = 1` to see CPU utilization collapse at small `q`, and see the average turnaround stop changing from `q = 6`. From `q = 7` no process is ever preempted, so it is exactly FCFS.', 'جرّب `q = 1..12` على `P1 = 6, P2 = 3, P3 = 1, P4 = 7`، وشغّل `CS overhead = 1` وشوف الـ CPU utilization بيقع مع `q` الصغير. الـ average turnaround بيثبت من `q = 6`، ومن `q = 7` محدش بيتقطع خالص، يعني FCFS بالظبط.'),
    },
    {
      kind: 'visual',
      id: 'gantt-priority-rr',
      title: t('Scheduling lab: Priority & Round Robin', 'جرّب Priority و Round Robin'),
      caption: t('Step through Priority (preemptive or nonpreemptive, either priority direction) and Round Robin with live ready-queue chips, tie-rule switching, and context-switch overhead.', 'امشي مع Priority (preemptive و nonpreemptive) و Round Robin خطوة بخطوة، وشوف الـ ready queue، وغيّر القاعدة والـ context switch.'),
    },
    {
      kind: 'recap',
      items: [
        t('Priority scheduling: smallest integer = highest priority (verify stated convention); SJF = priority by `1 / predicted burst`.', 'الـ priority scheduling: أصغر رقم = أعلى priority (شوف المسألة). والـ SJF أولويته معكوس الـ burst المتوقع.'),
        t('Problem = ==starvation== (indefinite blocking); solution = ==aging== (increase priority over time).', 'المشكلة ==starvation==، والحل ==aging== (نرفع الـ priority مع الوقت).'),
        t('RR: time-sharing algorithm (`q = 10–100 ms`); max wait `≤ (n − 1)q`; slices per process = `⌈Bi / q⌉`.', 'الـ RR للـ time-sharing (`10–100 ms`)، وأقصى انتظار `≤ (n − 1)q`، وعدد المرات = `⌈Bi / q⌉`.'),
        t('`q → ∞` becomes ==FCFS==; decreasing `q` increases context switches and **decreases efficiency**; 80% of bursts should be `< q`.', 'لو `q → ∞` بيبقى ==FCFS==. لو قللت `q` الـ context switches بتزيد و**الـ efficiency بتقل**. و 80% من الـ bursts يبقوا أقصر من `q`.'),
        t('With explicit context-switch overhead, insert a `CS` gap between distinct processes (usually `0` before the first process) before computing `TAT = F − A`.', 'لو فيه context-switch time، حط `CS` بين كل اتنين مختلفين (مش قبل الأولى)، وبعدين احسب `TAT = F − A`.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Priority scheduling', definition: t('Allocates the CPU to the highest-priority process (default: smallest integer).', 'الـ CPU للأعلى priority (في العادي أصغر رقم).') },
    { term: 'Starvation', definition: t('Indefinite blocking where low-priority processes may never execute.', 'processes أولويتها قليلة ممكن متشتغلش أبدًا.') },
    { term: 'Aging', definition: t('Gradually increasing the priority of processes that wait in the system.', 'نرفع الـ priority بتاعة المستنيين مع الوقت عشان ميحصلش starvation.') },
    { term: 'Time quantum', definition: t('Fixed small CPU slice (typically 10–100 ms) allocated per turn in Round Robin.', 'وقت صغير ثابت (غالبًا 10–100 ms) لكل process في الـ Round Robin.') },
    { term: 'Round Robin', definition: t('Preemptive time-sliced FIFO algorithm designed for responsive time-sharing.', 'FIFO بـ time quantum و preemptive، معمول لرد سريع في الـ time-sharing.') },
  ],
}
