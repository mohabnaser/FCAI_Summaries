import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Priority scheduling (starvation, aging, preemptive/nonpreemptive), Round Robin with arrival trace, and quantum trade-offs. */
export const priorityRr: Section = {
  id: 'c6-priority-rr',
  chapterId: 'chapter-6',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Priority Scheduling & Round Robin',
  shortTitle: 'Priority & RR',
  examWeight: 'high',
  tldr: t(
    'Highest-yield lesson in the course (RR calculations appear in 4/4 finals!). Know Priority’s ==starvation → aging== pair, SJF as priority by `1 / predicted burst`, RR’s ==large q → FCFS== and best interactive ==response time==, and the exact ready-queue trace with the same-instant tie rule.',
    'أعلى درس في الوزن الامتحاني في الكورس كله (مسائل Round Robin جاءت في 4 من 4 فاينلز!). أتقن ثنائية ==starvation والحل aging==، وإن SJF حالة خاصة بأولوية ==مقلوب الـ burst المتوقع== (`1 / τ`)، وإن ==q كبير يحوّل RR إلى FCFS== مع أفضل ==response time==، وتتبّع الـ ready queue مع قاعدة التعادل بدقة.',
  ),
  summary: t(
    'Priority scheduling (preemptive and nonpreemptive, SJF as a special case, starvation and aging), then Round Robin — the time-sharing algorithm — with a full ready-queue trace with arrival times, both same-instant tie rules, and the quantum trade-offs.',
    'جدولة الأولوية (بنوعيها preemptive و nonpreemptive، و SJF كحالة خاصة، والـ starvation وعلاجه بالـ aging)، ثم Round Robin — خوارزمية الـ time-sharing — مع جدول تتبّع كامل للـ ready queue بأوقات وصول، ومقارنة قاعدتي التعادل في نفس اللحظة، وموازنة حجم الـ quantum.',
  ),
  estimatedMinutes: 22,
  quizId: 'quiz-c6-priority-rr',
  crossRefQuestionIds: ['c3-timeslice-ready-fill'],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'SJF ranks processes by one metric — predicted burst length. **Priority scheduling** generalizes that rank to any integer priority. **Round Robin (RR)** drops ranking altogether and gives every ready process a fair, fixed time slice so interactive users stay responsive.',
        'خوارزمية SJF بترتّب العمليات برقم واحد فقط هو الـ burst المتوقع. أما الـ **Priority scheduling** فبيعمم الفكرة لأي رقم أولوية صحيح. بينما **Round Robin (RR)** بتلغي الترتيب تمامًا وتدّي كل عملية جاهزة شريحة وقت متساوية لضمان استجابة سريعة للمستخدمين.',
      ),
    },

    part(
      t('Priority scheduling', 'خوارزمية Priority Scheduling'),
      t('Highest priority runs first — check the exam convention, handle preemption, and cure starvation with aging.', 'الأعلى أولوية يشتغل أولًا — تأكد من قاعدة الامتحان، وفرّق بين النوعين، وعالج الـ starvation بالـ aging.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'list',
          tag: 'convention',
          title: 'Priority number',
          body: t(
            'Each process carries an integer priority; the CPU goes to the **highest priority**. Default convention: ==smallest integer = highest priority== — **always verify the exam prompt** in case a problem reverses it.',
            'كل عملية معاها رقم أولوية صحيح؛ والـ CPU بيروح لصاحب **أعلى أولوية**. القاعدة الافتراضية: ==أصغر رقم = أعلى أولوية== — **ودايمًا راجع نص السؤال** للتأكد إن الامتحان ما عكسش القاعدة.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'split',
          tag: 'variants',
          title: 'Preemptive vs Nonpreemptive',
          body: t(
            '**Preemptive**: a newly arrived process with strictly higher priority immediately preempts the running process. **Nonpreemptive**: it waits at the head of the ready queue until the running burst ends.',
            '**Preemptive**: أي عملية تصل بأولوية أعلى تمامًا تقاطع الشغالة فورًا. **Nonpreemptive**: تقف في مقدمة الـ ready queue وتنتظر حتى ينتهي الـ burst الشغال.',
          ),
          tone: 'violet',
        },
        {
          icon: 'scale',
          tag: 'special case',
          title: 'SJF is priority scheduling',
          body: t(
            'SJF is simply priority scheduling where priority is the ==inverse of the predicted next CPU burst== (`priority ∝ 1 / predicted burst`) — shorter burst means higher priority.',
            'خوارزمية SJF هي ببساطة priority scheduling تكون الأولوية فيها ==معكوس الـ CPU burst القادم المتوقع== (`1 / predicted burst`) — كلما قصر الـ burst علت الأولوية.',
          ),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'gantt',
      title: t('Non-preemptive priority example (all at t = 0)', 'مثال Priority غير قابل للمقاطعة (كلهم عند `t = 0`)'),
      algorithm: 'priority',
      processes: [
        { id: 'P1', arrival: 0, burst: 10, priority: 3 },
        { id: 'P2', arrival: 0, burst: 1, priority: 1 },
        { id: 'P3', arrival: 0, burst: 2, priority: 4 },
        { id: 'P4', arrival: 0, burst: 1, priority: 5 },
        { id: 'P5', arrival: 0, burst: 5, priority: 2 },
      ],
      caption: t(
        'Sorted by priority `1 → 2 → 3 → 4 → 5`: order is `P2 → P5 → P1 → P3 → P4`. Average WT = **(6 + 0 + 16 + 18 + 1) / 5 = 8.2**.',
        'الترتيب حسب الأولوية `1 → 2 → 3 → 4 → 5` يعطي التسلسل `P2 → P5 → P1 → P3 → P4`. متوسط الـ waiting time = **(6 + 0 + 16 + 18 + 1) / 5 = 8.2**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Preemptive priority mini-example with arrivals', 'مثال مصغّر لـ Priority القابل للمقاطعة مع أوقات وصول'),
      algorithm: 'priority-p',
      processes: [
        { id: 'P1', arrival: 0, burst: 6, priority: 3 },
        { id: 'P2', arrival: 1, burst: 3, priority: 1 },
        { id: 'P3', arrival: 2, burst: 4, priority: 2 },
      ],
      caption: t(
        'At `t = 0`, only `P1 (prio 3)` is ready. At `t = 1`, `P2 (prio 1)` arrives and **preempts** `P1`. At `t = 2`, `P3 (prio 2)` arrives but cannot beat `P2 (prio 1)`. After `P2` finishes at `4`, `P3` runs `4–8`, then `P1` resumes `8–13`. Average WT = **(7 + 0 + 2) / 3 = 3**.',
        'عند `t = 0` تبدأ `P1` (أولوية 3) وحدها. عند `t = 1` تصل `P2` (أولوية 1) **وتقاطع** `P1` فورًا. عند `t = 2` تصل `P3` (أولوية 2) لكنها أقل أولوية من `P2` فتنتظر. بعد انتهاء `P2` عند `4` تشتغل `P3` من `4–8` ثم تكمل `P1` من `8–13`. متوسط الانتظار = **(7 + 0 + 2) / 3 = 3**.',
      ),
    },
    {
      kind: 'versus',
      left: { title: 'Problem: Starvation', icon: 'hourglass', tone: 'rose', tagline: t('Indefinite blocking of low-priority jobs', 'حرمان دائم للعمليات منخفضة الأولوية') },
      right: { title: 'Solution: Aging', icon: 'trending', tone: 'teal', tagline: t('Gradually raise priority as time passes', 'رفع الأولوية تدريجيًا مع مرور وقت الانتظار') },
      rows: [
        {
          aspect: t('What happens', 'ماذا يحدث'),
          left: t('Low-priority processes **may never execute** if higher-priority work keeps arriving.', 'العمليات منخفضة الأولوية **قد لا تعمل أبدًا** طالما تستمر عمليات أعلى أولوية في الوصول.'),
          right: t('**As time progresses, increase the priority** of waiting processes.', '**كلما مر الوقت، نزوّد أولوية** العمليات المنتظرة تدريجيًا.'),
        },
        {
          aspect: t('Outcome', 'النتيجة'),
          left: t('Indefinite waiting (starvation).', 'انتظار إلى ما لا نهاية (`starvation`).'),
          right: t('Every waiting process eventually reaches top priority and runs.', 'كل عملية منتظرة ستصل في النهاية لأعلى أولوية وتتنفّذ.'),
        },
      ],
      trap: t(
        'Exam classic: ==Starvation== **IS** indefinite blocking (the **problem**); ==Aging== is the **solution**! Never select "Starvation" when the question asks for the solution.',
        'سؤال متكرر في الفاينل: الـ ==Starvation== **هو** المشكلة نفسها (indefinite blocking)؛ أما الـ ==Aging== فهو **الحل**! انتبه ألا تختار Starvation عندما يسأل عن الحل.',
      ),
    },

    part(
      t('Round Robin (RR)', 'خوارزمية Round Robin (RR)'),
      t('Fixed time quanta enforced by a timer interrupt — the backbone of time-sharing systems.', 'شرائح وقت ثابتة يفرضها الـ timer interrupt — وهي أساس أنظمة الـ time-sharing.'),
    ),
    {
      kind: 'definition',
      term: 'Round Robin (RR)',
      definition: t(
        'Each process receives a small unit of CPU time — the ==time quantum q== (typically **10–100 ms**). If unfinished when `q` expires, the process is **preempted and placed at the tail of the ready queue**. A **timer interrupts every quantum** to schedule the next process.',
        'كل عملية تحصل على وحدة زمنية صغيرة من الـ CPU تُسمى ==time quantum q== (عادة **10–100 ms**). إذا لم تنتهِ عند انتهاء `q`، يتم **مقاطعتها وإعادتها لنهاية الـ ready queue**. ويطلق الـ **timer مقاطعة كل quantum** لاختيار العملية التالية.',
      ),
      detail: t(
        'RR is the standard algorithm for ==time-sharing systems== because it delivers much better **response time** for interactive users (though typically higher average turnaround than SJF).',
        'خوارزمية RR هي الخوارزمية القياسية لأنظمة الـ ==time-sharing== لأنها تعطي **response time** ممتازًا للمستخدمين التفاعليين (وإن كان متوسط الـ turnaround فيها أعلى عادة من SJF).',
      ),
      trap: t(
        'When a process’s time quantum expires, it moves from `running` back to ==ready== (end of the ready queue) — **NEVER waiting**! It is still runnable and did not request I/O.',
        'عندما ينتهي الـ time quantum لعملية، تنتقل من `running` إلى ==ready== (نهاية الـ ready queue) — **وليس waiting أبدًا** لأنها ما طلبتش I/O ولسه قادرة تشتغل.',
      ),
    },
    {
      kind: 'stats',
      title: t('With `n` ready processes and time quantum `q`', 'بوجود `n` عمليات جاهزة و quantum قيمته `q`'),
      items: [
        { value: '1 / n', label: t('Each process gets `1/n` of CPU time in chunks of at most `q`', 'كل عملية تأخذ `1/n` من وقت الـ CPU في شرائح أقصاها `q`'), tone: 'cyan', icon: 'split' },
        { value: '≤ (n − 1)·q', label: t('Maximum time any process waits until its next turn', 'أقصى وقت تنتظره أي عملية حتى يأتي دورها التالي'), tone: 'amber', icon: 'hourglass' },
        { value: 'every q', label: t('Timer interrupt triggers the next scheduling decision', 'مقاطعة timer كل `q` لبدء قرار الجدولة التالي'), tone: 'violet', icon: 'timer' },
      ],
    },
    {
      kind: 'gantt',
      title: t('Round Robin with `q = 4` (all at t = 0)', 'خوارزمية Round Robin بقيمة `q = 4` (كلهم عند `t = 0`)'),
      algorithm: 'rr',
      quantum: 4,
      processes: [
        { id: 'P1', arrival: 0, burst: 24 },
        { id: 'P2', arrival: 0, burst: 3 },
        { id: 'P3', arrival: 0, burst: 3 },
      ],
      caption: t(
        '`P2` and `P3` finish inside their first turn (`3 < 4`); `P1` then finishes the remaining slices alone. Average WT = **(6 + 4 + 7) / 3 ≈ 5.67** (the lecture example truncates to 5.66). Typically RR has higher average turnaround than SJF, but **far better response**.',
        'تنتهي `P2` و `P3` من أول دور لأن `3 < 4`، ثم تكمل `P1` باقي شرائحها وحدها. متوسط الانتظار = **(6 + 4 + 7) / 3 ≈ 5.67** (ومثال المحاضرة كاتبها 5.66). عادةً الـ RR يعطي turnaround أعلى من SJF، لكن **response time أفضل بكتير**.',
      ),
    },
    {
      kind: 'gantt',
      title: t('Round Robin with `q = 20` (all at t = 0)', 'خوارزمية Round Robin بقيمة `q = 20` (كلهم عند `t = 0`)'),
      algorithm: 'rr',
      quantum: 20,
      processes: [
        { id: 'P1', arrival: 0, burst: 53 },
        { id: 'P2', arrival: 0, burst: 17 },
        { id: 'P3', arrival: 0, burst: 68 },
        { id: 'P4', arrival: 0, burst: 24 },
      ],
      caption: t(
        'Ten slices total: `P2` finishes in round 1 (`17 < 20`), `P4` in round 2, `P1` in round 3, and `P3` takes the final two slices. Average WT = **(81 + 20 + 94 + 97) / 4 = 73**.',
        'عشر شرائح إجمالًا: `P2` تخلص في الجولة الأولى (`17 < 20`)، و `P4` في الثانية، و `P1` في الثالثة، و `P3` في آخر شريحتين. متوسط الانتظار = **(81 + 20 + 94 + 97) / 4 = 73**.',
      ),
    },

    part(
      t('Worked RR ready-queue trace with arrival times', 'تتبّع عملي لـ Round Robin مع أوقات الوصول'),
      t('How to track the FIFO ready queue step by step — and handle the exact same-instant tie that decides final-exam answers.', 'إزاي تتابع طابور الـ ready queue خطوة بخطوة — وتتعامل مع لحظة التعادل اللي بتفرق في درجات الفاينل.'),
    ),
    {
      kind: 'trace',
      title: t('Final 2024 Q2.3a trace: `P1(0,6), P2(1,3), P3(2,8), P4(3,4)` with `q = 3`', 'تتبّع مسألة Final 2024 Q2.3a: `P1(0,6), P2(1,3), P3(2,8), P4(3,4)` بقيمة `q = 3`'),
      headers: [
        t('Time', 'الزمن'),
        t('Running', 'الشغالة'),
        t('Arrivals', 'الواصلون'),
        t('Ready Queue (after step)', 'طابور الجاهزين بعد الخطوة'),
        t('Action', 'القرار'),
      ],
      rows: [
        {
          cells: [
            t('0 → 3', 'من 0 إلى 3'),
            t('`P1` (rem `6→3`)', '`P1` (متبقي `6→3`)'),
            t('`P2` at 1, `P3` at 2', '`P2` عند 1، `P3` عند 2'),
            t('`[P2, P3]` (before t=3 tie)', '`[P2, P3]` (قبل تعادل `t=3`)'),
            t('`P1` runs 3 ms; `P2, P3` enqueue in arrival order.', 'تشتغل `P1` لمدة 3 ms، وتدخل `P2` ثم `P3` الطابور.'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**t = 3 (TIE!)**', '**t = 3 (تعادل!)**'),
            t('`P1` quantum ends', 'انتهى quantum لـ `P1`'),
            t('`P4` arrives at 3', 'وصول `P4` عند 3'),
            t('**Arrival-first:** `[P2, P3, P4, P1]` · (Preempted-first: `[P2, P3, P1, P4]`)', '**الوصول أولًا:** `[P2, P3, P4, P1]` · (المُقاطَع أولًا: `[P2, P3, P1, P4]`)'),
            t('`P4` arrives at the exact instant `P1` is preempted — state your rule!', 'وصلت `P4` في نفس لحظة مقاطعة `P1` — اكتب القاعدة التي اخترتها!'),
          ],
        },
        {
          cells: [
            t('3 → 6', 'من 3 إلى 6'),
            t('`P2` (rem `3→0`)', '`P2` (متبقي `3→0`)'),
            t('None', 'لا يوجد'),
            t('`[P3, P4, P1]`', 'الصف: `[P3, P4, P1]`'),
            t('`P2` finishes at **t = 6** (`TAT = 5, WT = 2`).', 'تنتهي `P2` عند **t = 6** (`TAT = 5, WT = 2`).'),
          ],
        },
        {
          cells: [
            t('6 → 9', 'من 6 إلى 9'),
            t('`P3` (rem `8→5`)', '`P3` (متبقي `8→5`)'),
            t('None', 'لا يوجد'),
            t('`[P4, P1, P3]`', 'الصف: `[P4, P1, P3]`'),
            t('`P3` quantum expires; requeued at tail.', 'انتهى quantum لـ `P3` فترجع لنهاية الطابور.'),
          ],
        },
        {
          cells: [
            t('9 → 12', 'من 9 إلى 12'),
            t('`P4` (rem `4→1`)', '`P4` (متبقي `4→1`)'),
            t('None', 'لا يوجد'),
            t('`[P1, P3, P4]`', 'الصف: `[P1, P3, P4]`'),
            t('`P4` runs 3 ms (`1` left); requeued at tail.', 'تشتغل `P4` لمدة 3 ms (متبقي `1`) وترجع للنهاية.'),
          ],
        },
        {
          cells: [
            t('12 → 15', 'من 12 إلى 15'),
            t('`P1` (rem `3→0`)', '`P1` (متبقي `3→0`)'),
            t('None', 'لا يوجد'),
            t('`[P3, P4]`', 'الصف: `[P3, P4]`'),
            t('`P1` finishes at **t = 15** (`TAT = 15, WT = 9`).', 'تنتهي `P1` عند **t = 15** (`TAT = 15, WT = 9`).'),
          ],
        },
        {
          cells: [
            t('15 → 18', 'من 15 إلى 18'),
            t('`P3` (rem `5→2`)', '`P3` (متبقي `5→2`)'),
            t('None', 'لا يوجد'),
            t('`[P4, P3]`', 'الصف: `[P4, P3]`'),
            t('`P3` runs 3 ms (`2` left); requeued behind `P4`.', 'تشتغل `P3` لمدة 3 ms (متبقي `2`) وترجع خلف `P4`.'),
          ],
        },
        {
          cells: [
            t('18 → 21', 'من 18 إلى 21'),
            t('`P4` (`18–19`), `P3` (`19–21`)', '`P4` (`18–19`) ثم `P3` (`19–21`)'),
            t('None', 'لا يوجد'),
            t('`[]` (empty)', '`[]` (فارغ)'),
            t('`P4` finishes at **19** (`TAT = 16, WT = 12`); `P3` finishes at **21** (`TAT = 19, WT = 11`).', 'تنتهي `P4` عند **19** (`TAT = 16, WT = 12`)، ثم `P3` عند **21** (`TAT = 19, WT = 11`).'),
          ],
        },
      ],
      caption: t(
        'Never forget: processes arriving **strictly inside** a slice (`t = 1, 2`) ALWAYS enter the ready queue BEFORE the running process is preempted at `t = 3`. Only an arrival at the **exact** boundary `t = 3` creates a tie.',
        'تذكّر دائمًا: أي عملية تصل **أثناء** الشريحة (`t = 1, 2`) تدخل الطابور حتمًا قبل رجوع العملية المقاطَعة عند `t = 3`. التعادل يحصل فقط عند وصول عملية في **نفس لحظة** انتهاء الشريحة (`t = 3`).',
      ),
    },
    {
      kind: 'versus',
      title: t('Comparing both tie rules at `t = 3` (Final 2024 Q2.3a)', 'مقارنة قاعدتي التعادل عند `t = 3` (مسألة Final 2024 Q2.3a)'),
      left: { title: 'Arrival-first (default)', icon: 'inbox', tone: 'cyan', tagline: t('New arrival `P4` enters before preempted `P1`', 'الوصول الجديد `P4` يدخل قبل المُقاطَعة `P1`') },
      right: { title: 'Preempted-first', icon: 'repeat', tone: 'amber', tagline: t('Preempted `P1` re-enters before `P4`', 'المُقاطَعة `P1` ترجع قبل `P4`') },
      rows: [
        {
          aspect: t('Queue at `t = 3`', 'الطابور عند `t = 3`'),
          left: t('`[P2, P3, P4, P1]`', 'الترتيب: `[P2, P3, P4, P1]`'),
          right: t('`[P2, P3, P1, P4]`', 'الترتيب: `[P2, P3, P1, P4]`'),
        },
        {
          aspect: t('Gantt `9 → 15`', 'الشرائح `9 → 15`'),
          left: t('`P4` runs `9–12`, then `P1` finishes `12–15`', 'تشتغل `P4` (`9–12`) ثم تنتهي `P1` (`12–15`)'),
          right: t('`P1` finishes `9–12`, then `P4` runs `12–15`', 'تنتهي `P1` (`9–12`) ثم تشتغل `P4` (`12–15`)'),
        },
        {
          aspect: t('`P1` metrics', 'أرقام `P1`'),
          left: t('`F = 15`, `TAT = 15`, `WT = 9`', '`F = 15`، `TAT = 15`، `WT = 9`'),
          right: t('`F = 12`, `TAT = 12`, `WT = 6` (`P2, P3, P4` unchanged!)', '`F = 12`، `TAT = 12`، `WT = 6` (باقي العمليات لم تتغير!)'),
        },
        {
          aspect: t('Averages', 'المتوسطات'),
          left: t('Avg `TAT = 13.75` · Avg `WT = 8.5`', 'متوسط `TAT = 13.75` · متوسط `WT = 8.5`'),
          right: t('Avg `TAT = 13` · Avg `WT = 7.75`', 'متوسط `TAT = 13` · متوسط `WT = 7.75`'),
        },
      ],
      verdict: t(
        'On any written RR exam problem, **write one clear line stating which tie rule you used** (some MCQ papers — such as Final 2020 — match preempted-first, while most textbooks use arrival-first).',
        'في أي مسألة RR مقالية بالفاينل، **اكتب في سطر واحد القاعدة اللي استخدمتها عند التعادل** (بعض امتحانات الـ MCQ زي Final 2020 مبنية على preempted-first، بينما أغلب المراجع تستخدم arrival-first).',
      ),
    },

    part(
      t('Choosing the time quantum', 'اختيار حجم الـ time quantum'),
      t('Balancing FCFS degradation against context-switch overhead — and the 80% rule.', 'الموازنة بين التحول إلى FCFS وبين تكلفة الـ context switches — وقاعدة الـ 80%.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Very large quantum', icon: 'archive', tone: 'violet', tagline: t('`q → ∞` (larger than every burst)', 'قيمة `q` كبيرة جدًا (`q → ∞` — أكبر من كل الـ bursts)') },
      right: { title: 'Very small quantum', icon: 'repeat', tone: 'rose', tagline: t('`q → 0` (close to context-switch time)', 'قيمة `q` صغيرة جدًا (`q → 0` — قريبة من زمن التبديل)') },
      rows: [
        {
          aspect: t('Behavior', 'السلوك'),
          left: t('Degenerates to ==FIFO / FCFS== — no process is ever preempted.', 'يتحول إلى ==FIFO / FCFS== — لا توجد أي مقاطعة لأي عملية.'),
          right: t('Frequent switching; CPU wastes time on dispatcher overhead instead of user work.', 'تبديل مفرط؛ يقضي الـ CPU معظم وقته في الـ overhead بدل الشغل الفعلي.'),
        },
        {
          aspect: t('Design rule', 'قاعدة التصميم'),
          left: t('Keep `q` bounded so interactive response stays fast.', 'احفظ `q` محدودًا للحفاظ على سرعة الاستجابة.'),
          right: t('`q` must be **much larger than the context-switch time**.', 'يجب أن يكون `q` **أكبر بكثير من زمن الـ context switch**.'),
        },
      ],
      verdict: t(
        'Rule of thumb: ==80% of CPU bursts should be shorter than q== so most bursts finish in one slice without unnecessary switching.',
        'القاعدة العملية: ==يجب أن تكون 80% من الـ CPU bursts أقصر من q== بحيث تخلص أغلب العمليات في شريحة واحدة بدون تبديل زائد.',
      ),
      trap: t(
        '==SJF== minimizes average **waiting time**; ==Round Robin== minimizes **response time**. And only a **large** `q` turns RR into FCFS — a tiny `q` just explodes context-switch overhead (it NEVER turns RR into FCFS or SJF)!',
        'خوارزمية ==SJF== تقلل متوسط **waiting time**؛ أما ==Round Robin== فتقلل **response time**. وفقط الـ `q` **الكبير جدًا** هو اللي بيحوّل RR إلى FCFS — أما `q` الصغير جدًا فبيفجّر الـ context-switch overhead فقط (ولا يحوله أبدًا إلى FCFS أو SJF)!',
      ),
    },
    {
      kind: 'table',
      caption: t('Context-switch overhead for one 10-unit process', 'عدد الـ context switches لعملية واحدة طولها 10 وحدات'),
      headers: [
        t('Quantum `q`', 'قيمة `q`'),
        t('Slices needed', 'عدد الشرائح'),
        t('Context switches', 'عدد التبديلات'),
      ],
      rows: [
        [t('12'), t('1 (`10`)', 'شريحة واحدة (`10`)'), t('0')],
        [t('6'), t('2 (`6 + 4`)', 'شريحتان (`6 + 4`)'), t('1')],
        [t('1'), t('10 (`1 × 10`)', '10 شرائح (`1 × 10`)'), t('9')],
      ],
    },
    {
      kind: 'visual',
      id: 'quantum-explorer',
      title: t('Quantum explorer: turnaround vs `q`', 'مستكشف الـ quantum: العلاقة بين الـ turnaround و `q`'),
      caption: t(
        'On `P1 = 6, P2 = 3, P3 = 1, P4 = 7`, average turnaround does not improve monotonically with `q` (`11, 11.5, 10.75, 11.5, 12.25, 10.5, 10.5`). Once `q ≥ 7`, RR behaves identically to FCFS.',
        'في مثال المحاضرة (`P1 = 6, P2 = 3, P3 = 1, P4 = 7`)، متوسط الـ turnaround مش بيقل تلقائيًا مع زيادة `q` (`11, 11.5, 10.75, 11.5, 12.25, 10.5, 10.5`). وبمجرد وصول `q ≥ 7` يصبح الـ RR مطابقًا للـ FCFS.',
      ),
    },
    {
      kind: 'visual',
      id: 'gantt-priority-rr',
      title: t('Scheduling lab: Priority & Round Robin', 'معمل الـ Scheduling: Priority و Round Robin'),
      caption: t(
        'Practice every past-exam set interactively (Final 2023 Q3, Final 2024 Q2.3a, and Final 2020 Q3.63–66) and toggle the RR tie rule after solving on paper first.',
        'اتدرّب على كل مجموعات الفاينل السابقة تفاعليًا (Final 2023 و Final 2024 و Final 2020)، وجرّب مفتاح قاعدة التعادل بعد ما تحلها على ورقة الأول.',
      ),
    },
    {
      kind: 'exam',
      title: t('Exam radar: aging, quantum extremes & RR calculations', 'رادار الفاينل: الـ aging وحدود الـ quantum ومسائل RR'),
      body: t(
        'Sixteen final-exam items — the highest count in the course. Conceptual items test **starvation vs aging**, **SJF as priority**, **RR in time-sharing**, **interactive response time**, **large vs infinite quantum behavior**, and the **ready-state transition on quantum expiry**. Calculation items span **nonpreemptive priority** and **Round Robin with arrival times** across Final 2020, Final 2023, and Final 2024.',
        'ستة عشر سؤال فاينل — أعلى عدد في الكورس كله. الأسئلة النظرية بتختبر **starvation مقابل aging**، وعلاقة **SJF بالـ priority**، واستخدام **RR في الـ time-sharing**، وأفضل **response time**، وتأثير **الـ quantum الكبير أو اللانهائي**، وحالة العملية بعد انتهاء شريحتها. أما المسائل فتشمل **priority غير القابل للمقاطعة** ومسائل **Round Robin بأوقات وصول** في امتحانات 2020 و 2023 و 2024.',
      ),
      refs: [
        'c6-aging-2024',
        'c6-aging-2020',
        'c6-sjf-as-priority',
        'c6-timesharing-rr',
        'c6-response-interactive',
        'c6-rr-large-quantum-2024',
        'c6-rr-large-slices-2020',
        'c6-fcfs-rr-infinite-tf',
        'c3-timeslice-ready-fill',
        'c6-calc-rr',
        'c6-calc-priority',
        'c6-rr2-p1-waiting',
        'c6-rr2-p2-turnaround',
        'c6-rr2-p4-waiting',
        'c6-rr2-avg-turnaround',
        'c6-rr3-calc',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Priority scheduling: smallest integer = highest priority (check exam prompt); SJF = priority by `1 / predicted burst`.', 'خوارزمية Priority: أصغر رقم = أعلى أولوية (تأكد من نص الامتحان)؛ و SJF أولويته مقلوب الـ burst المتوقع (`1 / τ`).'),
        t('Problem = ==starvation== (indefinite blocking); solution = ==aging== (increase priority over time).', 'المشكلة = ==starvation== (حرمان دائم)؛ والحل = ==aging== (رفع الأولوية تدريجيًا مع الانتظار).'),
        t('RR: time-sharing algorithm; `q = 10–100 ms`; expired quantum returns process to `ready` tail; wait `≤ (n − 1)·q`.', 'خوارزمية RR: أساس الـ time-sharing؛ شريحة `10–100 ms`؛ عند انتهاء الـ quantum ترجع العملية لنهاية `ready`؛ الانتظار `≤ (n − 1)·q`.'),
        t('`q → ∞` becomes ==FCFS==; `q → 0` wastes CPU on context switches; 80% of bursts should be shorter than `q`.', 'عند `q → ∞` تتحول إلى ==FCFS==؛ وعند `q → 0` يرتفع الـ overhead جدًا؛ القاعدة أن 80% من الـ bursts أقصر من `q`.'),
        t('RR excels at ==response time== (SJF excels at average waiting time); always state your same-instant tie rule.', 'تتفوق RR في ==response time== (بينما تتفوق SJF في متوسط الـ waiting time)؛ واكتب دائمًا قاعدة التعادل المستخدمة.'),
      ],
    },
  ],
  examFocus: [
    t('Starvation is the problem; aging is the solution.', 'الـ Starvation هو المشكلة؛ والـ aging هو الحل.'),
    t('RR powers time-sharing, minimizes response time, and becomes FCFS as `q → ∞`.', 'تُستخدم RR في الـ time-sharing، وتقلل الـ response time، وتتحول إلى FCFS عند `q → ∞`.'),
    t('Trace the ready queue explicitly in RR problems and state your same-instant tie rule.', 'تتبّع الـ ready queue خطوة بخطوة في مسائل RR واكتب قاعدة التعادل في نفس اللحظة.'),
  ],
  keyTerms: [
    { term: 'Priority scheduling', definition: t('Allocates the CPU to the highest-priority process (usually smallest integer).', 'تخصص الـ CPU للعملية الأعلى أولوية (عادةً أصغر رقم صحيح).') },
    { term: 'Starvation', definition: t('Indefinite blocking where low-priority processes never receive the CPU.', 'حرمان دائم حيث قد لا تحصل العمليات منخفضة الأولوية على الـ CPU أبدًا.') },
    { term: 'Aging', definition: t('Gradually increasing the priority of processes that wait in the system.', 'رفع أولوية العمليات تدريجيًا كلما طال انتظارها لمنع الـ starvation.') },
    { term: 'Time quantum', definition: t('Fixed small CPU slice (typically 10–100 ms) allocated per turn in Round Robin.', 'شريحة زمنية صغيرة وثابتة (عادة 10–100 ms) تُمنح لكل عملية في دورها داخل Round Robin.') },
    { term: 'Round Robin', definition: t('Preemptive time-sliced FIFO algorithm designed for responsive time-sharing.', 'خوارزمية FIFO قابلة للمقاطعة بشريحة زمنية، مصممة لاستجابة سريعة في أنظمة الـ time-sharing.') },
  ],
}
