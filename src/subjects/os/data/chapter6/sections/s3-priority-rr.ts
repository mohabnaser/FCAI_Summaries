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
  tldr: t(
    'Priority scheduling ranks by integer priority (default: smallest `#` = highest; SJF = inverse predicted burst) and cures ==starvation== with ==aging==. Round Robin gives each process a time quantum `q` (10–100 ms), excels at ==response time== in time-sharing, satisfies `occurrences = ⌈Bi / q⌉`, becomes ==FCFS== when `q` is large, and loses efficiency when `q` is too small relative to context-switch overhead.',
    'ترتّب جدولة الأولوية العمليات برقم أولوية صحيح (الافتراضي: أصغر رقم = أعلى أولوية؛ و SJF هي معكوس الـ burst المتوقع) وتعالج ==starvation== بـ ==aging==. وتمنح `Round Robin` كل عملية شريحة `q` (10–100 ms) لتحقيق أفضل ==response time==، وتحقق عدد الشرائح `⌈Bi / q⌉`، وتتحول إلى ==FCFS== عند كِبر `q` وتفقد كفاءتها عند صِغر `q` مقارنة بتكلفة تبديل السياق.',
  ),
  summary: t(
    'Priority scheduling (preemptive and nonpreemptive, SJF as a special case, starvation and aging), Round Robin for time-sharing (`⌈Bi / q⌉` slice check, ready-queue tracing with arrival times and both same-instant tie rules), context-switch overhead in Gantt charts, and quantum sizing trade-offs.',
    'جدولة الأولوية (الاستباقية وغير الاستباقية، وعلاقة SJF، والـ starvation وعلاجه بالـ aging)، ثم Round Robin لأنظمة المشاركة الزمنية (معادلة `⌈Bi / q⌉`، تتبّع طابور الجاهزين مع أوقات الوصول وقاعدتي التعادل)، وتأثير زمن تبديل السياق في مخطط Gantt، وموازنة حجم الشريحة `q`.',
  ),
  estimatedMinutes: 22,
  quizId: 'quiz-c6-priority-rr',
  crossRefQuestionIds: ['c3-timeslice-ready-fill', 'c3-quantum-transfer-tf'],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'SJF ranks processes by one attribute — predicted burst length. **Priority scheduling** generalizes that ranking to any integer priority. **Round Robin (RR)** takes the opposite path: every ready process gets an equal, bounded time slice so interactive systems remain responsive.',
        'ترتّب `SJF` العمليات بمعيار واحد هو طول الـ burst المتوقع، بينما تعمم **جدولة الأولوية (`Priority scheduling`)** الترتيب لأي رقم أولوية صحيح. أما **Round Robin (`RR`)** فتمنح كل عملية جاهزة شريحة وقت متساوية ومحدودة لضمان سرعة الاستجابة.',
      ),
    },

    part(
      t('Priority scheduling', 'جدولة الأولوية (Priority Scheduling)'),
      t('Highest priority runs first — check the convention, distinguish preemptive vs nonpreemptive, and prevent starvation with aging.', 'الأعلى أولوية يعمل أولًا — تأكد من اتجاه الترقيم، وفرّق بين الاستباقي وغير الاستباقي، وعالج الحرمان بالـ aging.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'list',
          tag: 'convention',
          title: 'Integer priority',
          body: t(
            'An integer priority is associated with each process; the CPU is allocated to the **highest priority**. Standard convention: ==smallest integer = highest priority== (always verify the stated convention).',
            'يرتبط بكل عملية رقم أولوية صحيح، ويُمنح المعالج لصاحبة **أعلى أولوية**. القاعدة القياسية: ==أصغر رقم صحيح = أعلى أولوية== (وتأكد دائمًا من القاعدة المذكورة في المسألة).',
          ),
          tone: 'cyan',
        },
        {
          icon: 'split',
          tag: 'variants',
          title: 'Preemptive vs Nonpreemptive',
          body: t(
            '**Preemptive**: a newly arrived process with strictly higher priority preempts the running process immediately. **Nonpreemptive**: it is placed at the head of the ready queue until the running burst ends.',
            '**الاستباقي (`Preemptive`)**: أي عملية تصل بأولوية أعلى صراحةً تقاطع العملية الجارية فورًا. **غير الاستباقي (`Nonpreemptive`)**: تنتظر في مقدمة طابور الجاهزين حتى ينتهي الـ burst الجاري.',
          ),
          tone: 'violet',
        },
        {
          icon: 'scale',
          tag: 'special case',
          title: 'SJF is priority scheduling',
          body: t(
            'SJF is a special case of priority scheduling where priority is the ==inverse of the predicted next CPU burst== (`1 / τ`) — shorter burst means higher priority.',
            'خوارزمية `SJF` حالة خاصة من جدولة الأولوية تكون فيها الأولوية ==معكوس (1 / τ) طول الـ CPU burst المتوقع== — كلما قصر الـ burst زادت الأولوية.',
          ),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'gantt',
      title: t('Non-preemptive priority example (all at `t = 0`)', 'مثال Priority غير استباقي (جميعها عند `t = 0`)'),
      algorithm: 'priority',
      processes: [
        { id: 'P1', arrival: 0, burst: 10, priority: 3 },
        { id: 'P2', arrival: 0, burst: 1, priority: 1 },
        { id: 'P3', arrival: 0, burst: 2, priority: 4 },
        { id: 'P4', arrival: 0, burst: 1, priority: 5 },
        { id: 'P5', arrival: 0, burst: 5, priority: 2 },
      ],
      caption: t(
        'Sorted by priority `1 → 2 → 3 → 4 → 5`: execution order is `P2 → P5 → P1 → P3 → P4`. Average waiting time = **(6 + 0 + 16 + 18 + 1) / 5 = 8.2**.',
        'الترتيب حسب الأولوية `1 → 2 → 3 → 4 → 5` يعطي `P2 → P5 → P1 → P3 → P4`. متوسط الانتظار = **(6 + 0 + 16 + 18 + 1) / 5 = 8.2**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Preemptive priority with arrival times', 'مثال Priority استباقي مع أوقات وصول'),
      algorithm: 'priority-p',
      processes: [
        { id: 'P1', arrival: 0, burst: 6, priority: 3 },
        { id: 'P2', arrival: 1, burst: 3, priority: 1 },
        { id: 'P3', arrival: 2, burst: 4, priority: 2 },
      ],
      caption: t(
        'At `t = 1`, `P2 (pri 1)` preempts `P1 (pri 3)`. At `t = 2`, `P3 (pri 2)` waits behind `P2 (pri 1)`. After `P2` finishes at `4`, `P3` runs `4–8`, then `P1` resumes `8–13`. Average WT = **3**.',
        'عند `t = 1` تقاطع `P2` (أولوية 1) العملية `P1` (أولوية 3). وعند `t = 2` تنتظر `P3` (أولوية 2) حتى تنتهي `P2` عند `4`، ثم تعمل `P3` (`4–8`) وتستأنف `P1` (`8–13`). متوسط الانتظار = **3**.',
      ),
    },
    {
      kind: 'versus',
      left: { title: 'Problem: Starvation', icon: 'hourglass', tone: 'rose', tagline: t('Indefinite blocking of low-priority processes', 'حرمان دائم للعمليات منخفضة الأولوية') },
      right: { title: 'Solution: Aging', icon: 'trending', tone: 'teal', tagline: t('Gradually increase priority as time progresses', 'رفع الأولوية تدريجيًا مع مرور الوقت') },
      rows: [
        {
          aspect: t('Mechanism', 'الآلية'),
          left: t('Low-priority processes **may never execute** while higher-priority processes keep arriving.', 'قد **لا تُنفَّذ** العمليات منخفضة الأولوية أبدًا طالما تصل عمليات أعلى أولوية باستمرار.'),
          right: t('**As time progresses, increase the priority** of waiting processes.', '**كلما مرّ الوقت، تزداد أولوية** العمليات المنتظرة تدريجيًا.'),
        },
        {
          aspect: t('Result', 'النتيجة'),
          left: t('Indefinite blocking (`starvation`).', 'انتظار غير محدود (`starvation`).'),
          right: t('Every waiting process eventually reaches top priority and executes.', 'تصل كل عملية منتظرة في النهاية إلى أولوية عالية وتُنفَّذ.'),
        },
      ],
      trap: t(
        '==Starvation== (indefinite blocking) is the **problem**; ==Aging== is the **solution**.',
        'الـ ==Starvation== (الحرمان الدائم) هو **المشكلة**؛ بينما الـ ==Aging== هو **الحل**.',
      ),
    },
    {
      kind: 'visual',
      id: 'priority-aging',
      title: t('Interactive simulator: Starvation vs Aging', 'محاكي تفاعلي: Starvation مقابل Aging'),
      caption: t(
        'Watch a low-priority process starve indefinitely under a continuous stream of high-priority arrivals, then enable Aging to watch its priority climb until it gets dispatched.',
        'شاهد تعرض عملية منخفضة الأولوية للـ starvation تحت تدفق مستمر من العمليات العالية، ثم فعّل الـ Aging لترى أولويتها ترتفع حتى تُنفَّذ.',
      ),
    },

    part(
      t('Round Robin (RR)', 'خوارزمية Round Robin (RR)'),
      t('Time-sliced FIFO enforced by a timer interrupt — designed for interactive time-sharing.', 'جدولة FIFO بشريحة زمنية يضبطها الـ timer interrupt — مصممة لأنظمة المشاركة الزمنية.'),
    ),
    {
      kind: 'definition',
      term: 'Round Robin (RR)',
      definition: t(
        'Each process receives a small unit of CPU time — the ==time quantum q== (typically **10–100 milliseconds**). After `q` elapses, the process is **preempted and added to the end of the ready queue**. A **timer interrupts every quantum** to schedule the next process.',
        'تحصل كل عملية على وحدة صغيرة من وقت المعالج تُسمى ==time quantum q== (عادة **10–100 ms**). وعند انتهاء `q` تُقاطَع العملية وتُضاف إلى **نهاية الـ ready queue**، ويطلق الـ **timer مقاطعة كل quantum** لجدولة العملية التالية.',
      ),
      detail: t(
        'RR is built for ==time-sharing systems==: it typically has higher average turnaround time than SJF, but delivers significantly better ==response time==.',
        'صُممت `RR` لأنظمة الـ ==time-sharing==: فرغم أن متوسط الـ turnaround فيها أعلى عادةً من `SJF`، إلا أنها تمنح ==response time== أفضل بكثير.',
      ),
      trap: t(
        'When a process’s quantum expires, it moves from `running` to ==ready== (tail of the ready queue) — **never waiting**.',
        'عند انتهاء شريحة العملية تنتقل من `running` إلى ==ready== (نهاية طابور الجاهزين) — **وليس waiting أبدًا**.',
      ),
    },
    {
      kind: 'stats',
      title: t('With `n` ready processes and quantum `q`', 'بوجود `n` عمليات جاهزة وشريحة `q`'),
      items: [
        { value: '1 / n', label: t('Each process gets `1/n` of CPU time in chunks of at most `q`', 'تحصل كل عملية على `1/n` من وقت المعالج بشرائح أقصاها `q`'), tone: 'cyan', icon: 'split' },
        { value: '≤ (n − 1)·q', label: t('No process waits more than `(n − 1)q` time units for its next turn', 'لا تنتظر أي عملية أكثر من `(n − 1)q` وحدة زمن حتى دورها التالي'), tone: 'amber', icon: 'hourglass' },
        { value: '⌈Bi / q⌉', label: t('Number of Gantt occurrences for process `Pi` with burst `Bi`', 'عدد مرات ظهور العملية `Pi` في الـ Gantt Chart يساوي `⌈Bi / q⌉`'), tone: 'violet', icon: 'repeat' },
      ],
    },
    {
      kind: 'formula',
      title: t('Round-Robin slice-count sanity check', 'معادلة التحقق من عدد شرائح Round Robin'),
      formulas: [
        {
          expr: 'Number of occurrences of Pi = ⌈Bi / q⌉',
          label: t('Exact count of slices process `Pi` must appear in the RR Gantt chart', 'العدد الدقيق لمرات ظهور العملية `Pi` في مخطط Gantt لـ Round Robin'),
          note: t('Example (`q = 4`): `P1(24) → ⌈24/4⌉ = 6`, `P2(3) → ⌈3/4⌉ = 1`, `P3(3) → ⌈3/4⌉ = 1`. Example (`q = 20`): `P1(53) → 3`, `P2(17) → 1`, `P3(68) → 4`, `P4(24) → 2`.', 'مثال (`q = 4`): `P1(24) ← 6`، و `P2(3) ← 1`، و `P3(3) ← 1`. ومثال (`q = 20`): `P1(53) ← 3`، و `P2(17) ← 1`، و `P3(68) ← 4`، و `P4(24) ← 2`.'),
        },
      ],
    },
    {
      kind: 'gantt',
      title: t('Round Robin with `q = 4` (all at `t = 0`)', 'خوارزمية Round Robin بقيمة `q = 4` (عند `t = 0`)'),
      algorithm: 'rr',
      quantum: 4,
      processes: [
        { id: 'P1', arrival: 0, burst: 24 },
        { id: 'P2', arrival: 0, burst: 3 },
        { id: 'P3', arrival: 0, burst: 3 },
      ],
      caption: t(
        '`P2` and `P3` finish inside their single slice (`3 < 4`); `P1` runs 6 slices (`⌈24/4⌉ = 6`). Average WT = **(6 + 4 + 7) / 3 ≈ 5.67** (truncated to `5.66` in some tables).',
        'تنتهي `P2` و `P3` في شريحة واحدة (`3 < 4`)، وتعمل `P1` في `6` شرائح (`⌈24/4⌉ = 6`). متوسط الانتظار = **(6 + 4 + 7) / 3 ≈ 5.67**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Round Robin with `q = 20` (all at `t = 0`)', 'خوارزمية Round Robin بقيمة `q = 20` (عند `t = 0`)'),
      algorithm: 'rr',
      quantum: 20,
      processes: [
        { id: 'P1', arrival: 0, burst: 53 },
        { id: 'P2', arrival: 0, burst: 17 },
        { id: 'P3', arrival: 0, burst: 68 },
        { id: 'P4', arrival: 0, burst: 24 },
      ],
      caption: t(
        'Ten total slices (`3 + 1 + 4 + 2 = 10`): `P2` finishes in round 1, `P4` in round 2, `P1` in round 3, and `P3` in round 4. Average WT = **(81 + 20 + 94 + 97) / 4 = 73**.',
        'عشر شرائح إجمالًا (`3 + 1 + 4 + 2 = 10`): تنتهي `P2` في الجولة 1، و `P4` في 2، و `P1` في 3، و `P3` في 4. متوسط الانتظار = **73**.',
      ),
    },

    part(
      t('Tracing RR with arrival times & same-instant ties', 'تتبّع Round Robin مع أوقات الوصول وتعادل نفس اللحظة'),
      t('Track the FIFO ready queue explicitly and apply a consistent boundary tie rule.', 'تتبّع طابور الجاهزين خطوة بخطوة وطبّق قاعدة تعادل واضحة عند حدود الشرائح.'),
    ),
    {
      kind: 'trace',
      title: t('Ready-queue trace: `P1(0,6), P2(1,3), P3(2,8), P4(3,4)` with `q = 3`', 'تتبّع طابور الجاهزين: `P1(0,6), P2(1,3), P3(2,8), P4(3,4)` بقيمة `q = 3`'),
      headers: [
        t('Time', 'الزمن'),
        t('Running', 'الجارية'),
        t('Arrivals', 'الواصلون'),
        t('Ready Queue (after step)', 'طابور الجاهزين بعد الخطوة'),
        t('Action', 'القرار'),
      ],
      rows: [
        {
          cells: [
            t('`0 → 3`'),
            t('`P1` (rem `6→3`)'),
            t('`P2` at 1, `P3` at 2'),
            t('`[P2, P3]` (before `t = 3` tie)'),
            t('`P1` runs 3 ms; `P2` and `P3` arrive inside the slice and enqueue first.', 'تعمل `P1` لمدة 3 ms، وتدخل `P2` ثم `P3` طابور الجاهزين.'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**`t = 3` (TIE)**'),
            t('`P1` quantum ends'),
            t('`P4` arrives at 3'),
            t('**Arrival-first:** `[P2, P3, P4, P1]` · **Preempted-first:** `[P2, P3, P1, P4]`'),
            t('`P4` arrives at the exact boundary where `P1` is preempted — state which rule you apply.', 'تصل `P4` في نفس لحظة مقاطعة `P1` — حدّد القاعدة المتّبعة بوضوح.'),
          ],
        },
        {
          cells: [
            t('`3 → 6`'),
            t('`P2` (rem `3→0`)'),
            t('None'),
            t('`[P3, P4, P1]`'),
            t('`P2` finishes at `t = 6` (`TAT = 5, WT = 2`).', 'تنتهي `P2` عند `t = 6` (`TAT = 5, WT = 2`).'),
          ],
        },
        {
          cells: [
            t('`6 → 9`'),
            t('`P3` (rem `8→5`)'),
            t('None'),
            t('`[P4, P1, P3]`'),
            t('`P3` quantum expires; returns to tail of ready queue.', 'ينتهي quantum لـ `P3` فتعود لنهاية طابور الجاهزين.'),
          ],
        },
        {
          cells: [
            t('`9 → 12`'),
            t('`P4` (rem `4→1`)'),
            t('None'),
            t('`[P1, P3, P4]`'),
            t('`P4` runs 3 ms (`1` left); returns to tail.', 'تعمل `P4` لمدة 3 ms (متبقٍ `1`) وتعود للنهاية.'),
          ],
        },
        {
          cells: [
            t('`12 → 15`'),
            t('`P1` (rem `3→0`)'),
            t('None'),
            t('`[P3, P4]`'),
            t('`P1` finishes at `t = 15` (`TAT = 15, WT = 9`).', 'تنتهي `P1` عند `t = 15` (`TAT = 15, WT = 9`).'),
          ],
        },
        {
          cells: [
            t('`15 → 18`'),
            t('`P3` (rem `5→2`)'),
            t('None'),
            t('`[P4, P3]`'),
            t('`P3` runs 3 ms (`2` left); returns behind `P4`.', 'تعمل `P3` لمدة 3 ms (متبقٍ `2`) وتعود خلف `P4`.'),
          ],
        },
        {
          cells: [
            t('`18 → 21`'),
            t('`P4` (`18–19`), `P3` (`19–21`)'),
            t('None'),
            t('`[]` (empty)'),
            t('`P4` finishes at `19` (`TAT = 16, WT = 12`); `P3` finishes at `21` (`TAT = 19, WT = 11`).', 'تنتهي `P4` عند `19` (`TAT = 16, WT = 12`)، و `P3` عند `21` (`TAT = 19, WT = 11`).'),
          ],
        },
      ],
      caption: t(
        'Processes arriving **strictly inside** a slice (`t = 1, 2`) always join the ready queue BEFORE the running process is preempted at `t = 3`. Only an arrival at the exact boundary (`t = 3`) creates a tie.',
        'العمليات الواصلة **أثناء** الشريحة (`t = 1, 2`) تدخل طابور الجاهزين دائمًا قبل عودة العملية المُقاطَعة عند `t = 3`. التعادل يحدث فقط عند وصول عملية في **نفس لحظة** انتهاء الشريحة.',
      ),
    },
    {
      kind: 'versus',
      title: t('Comparing both same-instant tie rules at `t = 3`', 'مقارنة قاعدتي التعادل عند `t = 3`'),
      left: { title: 'Arrival-first (default)', icon: 'inbox', tone: 'cyan', tagline: t('New arrival `P4` enters before preempted `P1`', 'الوصول الجديد `P4` يدخل قبل المُقاطَعة `P1`') },
      right: { title: 'Preempted-first', icon: 'repeat', tone: 'amber', tagline: t('Preempted `P1` re-enters before `P4`', 'المُقاطَعة `P1` تعود قبل `P4`') },
      rows: [
        {
          aspect: t('Ready queue at `t = 3`', 'طابور الجاهزين عند `t = 3`'),
          left: t('`[P2, P3, P4, P1]`', 'ترتيب الطابور: `[P2, P3, P4, P1]`'),
          right: t('`[P2, P3, P1, P4]`', 'ترتيب الطابور: `[P2, P3, P1, P4]`'),
        },
        {
          aspect: t('Slices `9 → 15`', 'الشرائح `9 → 15`'),
          left: t('`P4` (`9–12`), then `P1` finishes (`12–15`)', 'تعمل `P4` (`9–12`) ثم تنتهي `P1` (`12–15`)'),
          right: t('`P1` finishes (`9–12`), then `P4` (`12–15`)', 'تنتهي `P1` (`9–12`) ثم تعمل `P4` (`12–15`)'),
        },
        {
          aspect: t('`P1` metrics', 'قيم `P1`'),
          left: t('`F = 15, TAT = 15, WT = 9`', 'الانتهاء `15`، الـ `TAT = 15`، والانتظار `WT = 9`'),
          right: t('`F = 12, TAT = 12, WT = 6` (`P2, P3, P4` unchanged)', 'الانتهاء `12`، الـ `TAT = 12`، والانتظار `WT = 6` (باقي العمليات دون تغيير)'),
        },
        {
          aspect: t('Averages', 'المتوسطات'),
          left: t('Avg `TAT = 13.75` · Avg `WT = 8.5`', 'متوسط `TAT = 13.75` · متوسط `WT = 8.5`'),
          right: t('Avg `TAT = 13` · Avg `WT = 7.75`', 'متوسط `TAT = 13` · متوسط `WT = 7.75`'),
        },
      ],
      verdict: t(
        'Whenever a new arrival coincides with quantum expiry, **state clearly in one line which tie rule you used** (standard convention is arrival-first).',
        'عند تزامن وصول عملية جديدة مع انتهاء الـ quantum في نفس اللحظة، **اذكر بوضوح في سطر واحد قاعدة التعادل المستخدمة** (والقاعدة القياسية هي دخول الواصلة الجديدة أولًا).',
      ),
    },

    part(
      t('Quantum sizing & context-switch overhead', 'اختيار حجم الشريحة وزمن تبديل السياق'),
      t('Why `q` must be large relative to context-switch time — and how to include explicit context-switch gaps on a Gantt chart.', 'لماذا يجب أن يكون `q` كبيرًا مقارنة بزمن تبديل السياق — وكيف ندرج زمن الـ context switch داخل مخطط Gantt.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Very large quantum (`q → ∞`)', icon: 'archive', tone: 'violet', tagline: t('Larger than every CPU burst', 'أكبر من جميع الـ CPU bursts') },
      right: { title: 'Very small quantum (`q → 0`)', icon: 'repeat', tone: 'rose', tagline: t('Comparable to context-switch time', 'مقارب لزمن تبديل السياق') },
      rows: [
        {
          aspect: t('Behavior', 'السلوك'),
          left: t('Degenerates to ==FIFO / FCFS== — no process is preempted.', 'يتحول إلى ==FIFO / FCFS== — لا تحدث أي مقاطعة.'),
          right: t('Excessive context switches **decrease system efficiency** as dispatch overhead dominates CPU time.', 'كثرة تبديلات السياق **تخفض كفاءة النظام** لأن وقت الـ overhead يلتهم وقت المعالج.'),
        },
        {
          aspect: t('Design rule', 'قاعدة التصميم'),
          left: t('Keep `q` bounded so interactive response stays short.', 'أبقِ `q` محدودًا للحفاظ على سرعة الاستجابة.'),
          right: t('`q` must be **large with respect to context-switch time**.', 'يجب أن يكون `q` **كبيرًا مقارنة بزمن تبديل السياق**.'),
        },
      ],
      verdict: t(
        'Rule of thumb: ==80% of CPU bursts should be shorter than `q`== so most bursts finish in one slice without unnecessary switching.',
        'القاعدة العملية: ==ينبغي أن تكون 80% من الـ CPU bursts أقصر من `q`== لتنتهي معظم العمليات في شريحة واحدة دون تبديل مفرط.',
      ),
      trap: t(
        '**Decreasing `q` does NOT increase system efficiency** — smaller `q` produces more context switches and lower efficiency. Only a **large** `q` turns RR into FCFS.',
        '**تقليل `q` لا يرفع كفاءة النظام** — بل يزيد عدد تبديلات السياق ويخفض الكفاءة. وفقط **زيادة `q`** بشكل كبير تحوّل RR إلى FCFS.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Worked Gantt with explicit context-switch overhead (`CS = 1`, `q = 2`)', 'مثال Gantt مع زمن تبديل سياق صريح (`CS = 1`, `q = 2`)'),
      algorithm: 'rr',
      quantum: 2,
      contextSwitch: 1,
      processes: [
        { id: 'P1', arrival: 0, burst: 8 },
        { id: 'P2', arrival: 2, burst: 2 },
        { id: 'P3', arrival: 3, burst: 5 },
        { id: 'P4', arrival: 5, burst: 1 },
      ],
      caption: t(
        'Assuming **no context switch before the first process** (`P1` starts at `t = 0`), every switch between two different processes inserts a `1`-unit `CS` gap (`8` switches total → `16` burst + `8` CS = `24`; CPU utilization drops to `66.7%`). Compare with nonpreemptive SJF on the same set (`3` switches → ends at `19`, avg TAT = `10` vs `13.5`).',
        'بافتراض **عدم وجود تبديل سياق قبل أول عملية** (`P1` تبدأ عند `t = 0`)، يضيف كل انتقال بين عمليتين مختلفتين فاصل `CS` مدته وحدة واحدة (`8` تبديلات ← `16 + 8 = 24`، وينخفض استغلال المعالج إلى `66.7%`). وبمقارنته بـ SJF غير الاستباقي على نفس المجموعة (`3` تبديلات ← ينتهي عند `19` بمتوسط TAT يساوي `10` مقابل `13.5`).',
      ),
    },
    {
      kind: 'visual',
      id: 'quantum-explorer',
      title: t('Quantum explorer: turnaround, `⌈Bi / q⌉` & context-switch efficiency', 'مستكشف الـ Quantum: الـ Turnaround ومعادلة `⌈Bi / q⌉` وكفاءة التبديل'),
      caption: t(
        'Test `q = 1..12` on `P1 = 6, P2 = 3, P3 = 1, P4 = 7` and toggle `CS overhead = 1` to watch CPU utilization drop at small `q` and flatten at FCFS for `q ≥ 7`.',
        'جرّب `q = 1..12` على `P1 = 6, P2 = 3, P3 = 1, P4 = 7` وفعّل `CS overhead = 1` لملاحظة هبوط استغلال المعالج عند `q` الصغيرة وثبات الأداء كـ FCFS عند `q ≥ 7`.',
      ),
    },
    {
      kind: 'visual',
      id: 'gantt-priority-rr',
      title: t('Scheduling lab: Priority & Round Robin', 'معمل الجدولة: Priority و Round Robin'),
      caption: t(
        'Step through Priority (preemptive or nonpreemptive, either priority direction) and Round Robin with live ready-queue chips, tie-rule switching, and context-switch overhead.',
        'تتبّع خوارزميتي Priority و Round Robin خطوة بخطوة مع عرض طابور الجاهزين الحي وتبديل قاعدة التعادل وتكلفة تبديل السياق.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('Priority scheduling: smallest integer = highest priority (verify stated convention); SJF = priority by `1 / predicted burst`.', 'جدولة الأولوية: أصغر رقم = أعلى أولوية (تحقق من القاعدة المذكورة)؛ و `SJF` أولويتها معكوس الـ burst المتوقع.'),
        t('Problem = ==starvation== (indefinite blocking); solution = ==aging== (increase priority over time).', 'المشكلة = ==starvation== (الحرمان الدائم)؛ والحل = ==aging== (رفع الأولوية مع الزمن).'),
        t('RR: time-sharing algorithm (`q = 10–100 ms`); max wait `≤ (n − 1)q`; slices per process = `⌈Bi / q⌉`.', 'خوارزمية `RR`: أساس المشاركة الزمنية (`10–100 ms`)؛ أقصى انتظار `≤ (n − 1)q`؛ عدد الشرائح = `⌈Bi / q⌉`.'),
        t('`q → ∞` becomes ==FCFS==; decreasing `q` increases context switches and **decreases efficiency**; 80% of bursts should be `< q`.', 'عند `q → ∞` تصبح ==FCFS==؛ وتقليل `q` يزيد تبديلات السياق و**يخفض الكفاءة**؛ و 80% من الـ bursts يجب أن تكون أقصر من `q`.'),
        t('With explicit context-switch overhead, insert a `CS` gap between distinct processes (usually `0` before the first process) before computing `TAT = F − A`.', 'مع زمن تبديل السياق الصريح، أضف فاصل `CS` بين كل عمليتين مختلفتين (دون CS قبل الأولى) قبل حساب `TAT = F − A`.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Priority scheduling', definition: t('Allocates the CPU to the highest-priority process (default: smallest integer).', 'تخصص المعالج للعملية الأعلى أولوية (الافتراضي: أصغر رقم صحيح).') },
    { term: 'Starvation', definition: t('Indefinite blocking where low-priority processes may never execute.', 'حرمان دائم حيث قد لا تُنفَّذ العمليات منخفضة الأولوية أبدًا.') },
    { term: 'Aging', definition: t('Gradually increasing the priority of processes that wait in the system.', 'رفع أولوية العمليات المنتظرة تدريجيًا لمنع الـ starvation.') },
    { term: 'Time quantum', definition: t('Fixed small CPU slice (typically 10–100 ms) allocated per turn in Round Robin.', 'شريحة زمنية صغيرة وثابتة (عادة 10–100 ms) تُمنح لكل عملية في Round Robin.') },
    { term: 'Round Robin', definition: t('Preemptive time-sliced FIFO algorithm designed for responsive time-sharing.', 'خوارزمية FIFO استباقية بشريحة زمنية، مصممة لاستجابة سريعة في المشاركة الزمنية.') },
  ],
}
