import type { MatrixCellSpec, Question } from '../../types'

/**
 * Chapter 6 historical question bank (owned final-exam implementations across all 11
 * audited final papers, 2015–2025).
 *
 * Same rules as Chapters 1–5: printed wording is preserved, one printed item →
 * one implementation, near-verbatim reprints share an implementation through a second
 * sourceRef, and items with different wording or options keep their own.
 *
 * Every numerical answer below was computed with `lib/scheduling.ts` and is pinned by
 * `chapter6.test.ts`, so an explanation can never disagree with the simulator.
 */

const mCell = (id: string, value: number, tol = 0.02): MatrixCellSpec => ({
  id,
  kind: 'number',
  display: String(value),
  accepted: [{ num: value, tol }],
})

const final2023Table = `| Process | Arrival Time | Burst Time | Priority |
| P1 | 0 | 5 | 2 |
| P2 | 1 | 3 | 1 |
| P3 | 2 | 8 | 4 |
| P4 | 3 | 6 | 3 |`

const final2020Table = `| Process | Arrival time | Burst time |
| P1 | 0 | 6 |
| P2 | 2 | 8 |
| P3 | 5 | 7 |
| P4 | 7 | 3 |`

const undatedBStem = `Consider the following set of processes, with the length of the CPU burst given in milliseconds:
| Process | Burst Time | Arrival Time | Priority |
| P1 | 10 | 0 | 2 |
| P2 | 29 | 1 | 3 |
| P3 | 3 | 2 | 4 |
| P4 | 7 | 3 | 3 |
| P5 | 12 | 4 | 1 |
a. Draw four Gantt charts that illustrate the execution of these processes using the following scheduling algorithms: FCFS, preemptive SJF, non-preemptive priority (a smallest priority number implies a higher priority), and RR (quantum = 3).`

const undatedBSolution = {
  en: 'FCFS: P1 0–10 · P2 10–39 · P3 39–42 · P4 42–49 · P5 49–61. Preemptive SJF (SRTF): P1 0–2 · P3 2–5 · P4 5–12 · P1 12–20 · P5 20–32 · P2 32–61 (P3’s burst 3 is shorter than P1’s remaining 8 at t = 2). Non-preemptive priority: P1 0–10 (alone at t = 0) · P5 10–22 · P2 22–51 · P4 51–58 · P3 58–61 (P2 and P4 tie at priority 3; P2 arrived first). RR q = 3: P1 0–3 · P2 3–6 · P3 6–9 (done) · P4 9–12 · P1 12–15 · P5 15–18 · P2 18–21 · P4 21–24 · P1 24–27 · P5 27–30 · P2 30–33 · P4 33–34 (done) · P1 34–35 (done) · P5 35–38 · P2 38–41 · P5 41–44 (done) · P2 44–61 (done).',
  ar: 'FCFS: P1 0–10 · P2 10–39 · P3 39–42 · P4 42–49 · P5 49–61. الـ Preemptive SJF (SRTF): P1 0–2 · P3 2–5 · P4 5–12 · P1 12–20 · P5 20–32 · P2 32–61 (عند t = 2 الـ burst بتاع P3 = 3 أقصر من المتبقي لـ P1 = 8). الـ Non-preemptive Priority: P1 0–10 (لوحدها عند t = 0) · P5 10–22 · P2 22–51 · P4 51–58 · P3 58–61 (P2 و P4 متعادلين عند أولوية 3، و P2 وصلت الأول). الـ RR (q = 3): P1 0–3 · P2 3–6 · P3 6–9 (خلصت) · P4 9–12 · P1 12–15 · P5 15–18 · P2 18–21 · P4 21–24 · P1 24–27 · P5 27–30 · P2 30–33 · P4 33–34 (خلصت) · P1 34–35 (خلصت) · P5 35–38 · P2 38–41 · P5 41–44 (خلصت) · P2 44–61 (خلصت).',
}

/** Final 2025 Q5: the printed stem names four algorithms, but the answer sheet has a line and a column for six. */
const final2025Stem = `Consider the following set of processes, the arrival time and the length of the CPU burst time given in milliseconds:
| Process | Arrival Time (AT) | Burst Time (BT) | Priority |
| P1 | 0 | 8 | 4 |
| P2 | 1 | 4 | 1 |
| P3 | 2 | 2 | 3 |
| P4 | 3 | 1 | 2 |
1. Write the four Gantt charts that illustrate the execution of these processes using the following scheduling algorithms: FCFS, preemptive SJF, non-preemptive priority (a smallest priority number implies a higher priority), and RR (quantum = 3). The Gantt Chart (Execution sequence) should follow this format example: P1(0-2)→ P2(2-4)→ P3(4-6)`

const final2025Processes = [
  { id: 'P1', arrival: 0, burst: 8, priority: 4 },
  { id: 'P2', arrival: 1, burst: 4, priority: 1 },
  { id: 'P3', arrival: 2, burst: 2, priority: 3 },
  { id: 'P4', arrival: 3, burst: 1, priority: 2 },
]

export const chapter6Questions: Question[] = [
  // ───────────────────── Lesson 1 · Basics: scheduler, dispatcher, criteria ─────────────────────
  {
    id: 'c6-objective-2024',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Scheduling criteria',
    concept: 'Main objective: keep the CPU busy',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is the main objective of CPU scheduling?',
    options: [
      { id: 'a', text: 'Minimize throughput' },
      { id: 'b', text: 'Minimize waiting time' },
      { id: 'c', text: 'Maximize CPU utilization' },
      { id: 'd', text: 'Maximize turnaround time' },
    ],
    correct: 'c',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.1' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'CPU scheduling exists because of multiprogramming, whose goal is **maximum CPU utilization**: whenever one process waits for I/O, another should use the CPU. That is also the first item of the optimization list (max CPU utilization, max throughput, min turnaround, min waiting, min response). Minimizing waiting time is a real criterion too, but it is one of several targets, not the main objective; (a) and (d) are backwards.',
      ar: 'الـ CPU scheduling موجود أساسًا لتحقيق هدف الـ multiprogramming وهو **أقصى CPU utilization**: كل ما process تستنى I/O، واحدة تانية تستغل الـ CPU. وده كمان أول بند في قائمة المعايير (أقصى CPU utilization و throughput، وأقل turnaround و waiting و response). تقليل الـ waiting time معيار مهم لكنه واحد من عدة أهداف مش الهدف الأساسي؛ و (a) و (d) معكوسين.',
    },
    optionNotes: {
      a: { en: 'Throughput should be maximized.', ar: 'الـ throughput المفروض يزيد مش يقل.' },
      b: { en: 'A valid criterion, but not the main objective.', ar: 'معيار صحيح، بس مش الهدف الأساسي.' },
      d: { en: 'Turnaround time should be minimized.', ar: 'الـ turnaround time المفروض يقل.' },
    },
    takeaway: { en: 'Main goal: maximize CPU utilization.', ar: 'الهدف الأساسي: نشغّل الـ CPU أكتر وقت ممكن (maximize CPU utilization).' },
  },
  {
    id: 'c6-objective-2023',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Scheduling criteria',
    concept: 'Allocate CPU time according to criteria',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is the main objective of CPU scheduling?',
    options: [
      { id: 'a', text: 'To minimize CPU utilization' },
      { id: 'b', text: 'To maximize turnaround time' },
      { id: 'c', text: 'To balance the load among different processes' },
      { id: 'd', text: 'To allocate CPU time according to some criteria' },
    ],
    correct: 'd',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.42' },
      { examId: 'final_nodate', question: 'Q2.42' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The scheduler decides which ready process gets the CPU next, and it does so to optimize **criteria**: CPU utilization, throughput, turnaround, waiting and response time. (a) and (b) state the criteria backwards; load balancing (c) is a separate multiprocessor concern.',
      ar: 'الـ scheduler بيقرر أنهي process جاهزة تاخد الـ CPU بعد كده عشان يحسّن **معايير (criteria)** محددة: الـ CPU utilization والـ throughput والـ turnaround والـ waiting والـ response time. (a) و (b) عكسوا المعايير؛ والـ load balancing (c) موضوع خاص بالـ multiprocessors.',
    },
    optionNotes: {
      a: { en: 'Utilization is maximized.', ar: 'الـ utilization بيتعمله maximize.' },
      b: { en: 'Turnaround is minimized.', ar: 'الـ turnaround بيتعمله minimize.' },
      c: { en: 'Load balancing belongs to multiple-processor scheduling.', ar: 'الـ load balancing تبع الـ multiple-processor scheduling.' },
    },
    takeaway: { en: 'Scheduling = allocating the CPU to optimize the criteria.', ar: 'الـ CPU scheduling = توزيع وقت الـ CPU لتحسين معايير الأداء.' },
  },
  {
    id: 'c6-dispatch-latency',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Dispatcher',
    concept: 'Dispatch latency',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is the term for the time it takes for the dispatcher to stop one process and start another?',
    options: [
      { id: 'a', text: 'Dispatch latency' },
      { id: 'b', text: 'Turnaround time' },
      { id: 'c', text: 'Waiting time' },
      { id: 'd', text: 'Response time' },
    ],
    correct: 'a',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.5' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '**Dispatch latency** is the time the dispatcher needs to stop one process and start another running (switch context, switch to user mode, jump to the right place). The other three are per-process scheduling criteria.',
      ar: '**Dispatch latency** هو الوقت اللي الـ dispatcher محتاجه عشان يوقف process ويشغّل التانية (تبديل الـ context، الرجوع لـ user mode، والانتقال لموقع التنفيذ الصحيح). أما التلات اختيارات التانيين فمعايير scheduling لكل process.',
    },
    takeaway: { en: 'Stop one, start another = dispatch latency.', ar: 'الوقت بين إيقاف process وتشغيل التانية = dispatch latency.' },
  },
  {
    id: 'c6-dispatcher-latency-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Dispatcher',
    concept: 'Dispatch latency (true/false)',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'The time it takes for a dispatcher to stop one process and start another one is called dispatcher latency.',
    correct: true,
    sourceRefs: [
      { examId: 'final_2023', question: 'Q1.19' },
      { examId: 'final_nodate', question: 'Q1.19' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. The lecture calls it **dispatch latency**; “dispatcher latency” is the same term with the module’s name in it, and the definition is exactly right. (The scanned copy also marks T.)',
      ar: 'صح. المحاضرة بتسميه **dispatch latency**، و “dispatcher latency” نفس المصطلح والتعريف صح بالظبط (والنسخة المتصورة معلّمة T برضه).',
    },
    optionNotes: {
      true: { en: 'Correct.', ar: 'صح.' },
      false: { en: 'Only the wording “dispatcher” vs “dispatch” differs; the definition is correct.', ar: 'الفرق في اللفظ بس، والتعريف نفسه صح.' },
    },
    takeaway: { en: 'Dispatch latency = stop one process, start another.', ar: 'الـ dispatch latency = وقت إيقاف process وتشغيل واحدة تانية.' },
  },
  {
    id: 'c6-preemptive-difference',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Preemptive vs nonpreemptive',
    concept: 'What preemption means and what it implies',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is the difference between preemptive and non-preemptive scheduling?',
    options: [
      { id: 'a', text: 'Preemptive scheduling allows a process to be interrupted by the scheduler, while non-preemptive scheduling does not' },
      { id: 'b', text: 'Preemptive scheduling requires a timer interrupt, while non-preemptive scheduling does not' },
      { id: 'c', text: 'Preemptive scheduling is more responsive, while non-preemptive scheduling is more predictable' },
      { id: 'd', text: 'All of the above' },
    ],
    correct: 'd',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.46' },
      { examId: 'final_nodate', question: 'Q2.46' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'All three statements hold. (a) is the definition: a preemptive scheduler can take the CPU from a running process; a nonpreemptive one lets it run until it waits or terminates. (b) To take the CPU back the OS needs control even when the process does not give it up — the **timer interrupt** (round robin interrupts every q time units). (c) Preemption lets an urgent or short process run sooner (better response); nonpreemptive runs are easier to predict. The scanned copy circles (a) in ink but marks (d) in red.',
      ar: 'التلات جمل صح: (a) هي التعريف: الـ preemptive يقدر يسحب الـ CPU من process شغّالة، والـ nonpreemptive بيسيبها لحد ما تستنى أو تخلص. (b) عشان الـ OS يرجّع السيطرة حتى لو الـ process مسابتش الـ CPU محتاج **timer interrupt** (زي الـ round robin كل q وحدة زمن). (c) الـ preemption بيدّي استجابة أسرع للـ processes المهمة أو القصيرة، والـ nonpreemptive أسهل في التوقع. النسخة المتصورة معلّمة (d) بالأحمر.',
    },
    optionNotes: {
      a: { en: 'True, but (b) and (c) are true as well.', ar: 'صح، لكن (b) و (c) صح كمان.' },
      d: { en: 'Correct — each of (a), (b), (c) is a valid difference.', ar: 'صح — كل من (a) و (b) و (c) فرق حقيقي.' },
    },
    takeaway: { en: 'Preemptive: can interrupt (timer), more responsive. Nonpreemptive: runs until it blocks or exits.', ar: 'الـ Preemptive يقدر يقاطع بـ timer واستجابته أسرع؛ والـ Nonpreemptive بيسيب الـ process لحد ما تقف أو تخلص.' },
  },
  {
    id: 'c6-preemptive-cases',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Decision points',
    concept: 'Which transitions are preemptive',
    difficulty: 'stretch',
    type: 'mcq',
    origin: 'historical',
    prompt: 'In the following cases preemptive scheduling occurs?',
    options: [
      { id: 'a', text: 'When a process switches from the running state to the ready state' },
      { id: 'b', text: 'When a process goes from the running state to the waiting state' },
      { id: 'c', text: 'When a process switches from the waiting state to the ready state' },
      { id: 'd', text: 'All of the mentioned' },
    ],
    correct: 'a',
    sourceRefs: [
      {
        examId: 'final_2020',
        question: 'Q2.43',
        note: 'Two printed options (a and c) are preemptive decision points, so no single option is fully right.',
      },
    ],
    answerStatus: 'needs-review',
    unscored: true,
    explanation: {
      en: 'Scheduling decisions happen in four cases: (1) running → waiting, (2) running → ready, (3) waiting → ready, (4) terminate. Cases 1 and 4 are **nonpreemptive**; cases 2 and 3 are **preemptive**. So both (a) and (c) describe preemptive scheduling, (b) does not, and (d) is wrong because it includes (b). The item looks like a reversal of the common question “in which case does **non**-preemptive scheduling occur?” (answer: running → waiting). If one option must be chosen, (a) — a running process forced back to ready — is the clearest case of preemption. It is shown for review and not scored.',
      ar: 'قرارات الـ scheduling بتحصل في 4 حالات: (1) `running → waiting`، (2) `running → ready`، (3) `waiting → ready`، (4) `terminate`. الحالتين 1 و 4 **nonpreemptive**، والحالتين 2 و 3 **preemptive**. يعني (a) و (c) الاتنين preemptive، و (b) لأ، و (d) غلط لأنها بتشمل (b). السؤال شكله معكوس من السؤال الشائع عن **الـ nonpreemptive** (إجابته `running → waiting`). لو لازم اختيار واحد، (a) هي أوضح حالة preemption. السؤال معروض للمراجعة ومش محسوب في الدرجة.',
    },
    optionNotes: {
      a: { en: 'Preemptive (circumstance 2).', ar: 'Preemptive (الحالة 2).' },
      b: { en: 'Nonpreemptive (circumstance 1): the process gives up the CPU itself.', ar: 'Nonpreemptive (الحالة 1): الـ process سابت الـ CPU بنفسها.' },
      c: { en: 'Also preemptive (circumstance 3).', ar: 'Preemptive برضه (الحالة 3).' },
      d: { en: 'Includes (b), which is nonpreemptive.', ar: 'بتشمل (b) وهي nonpreemptive.' },
    },
    takeaway: { en: 'Preemptive points: running → ready and waiting → ready. Nonpreemptive: running → waiting and terminate.', ar: 'حالات الـ preemptive: `running → ready` و `waiting → ready`؛ والـ nonpreemptive: `running → waiting` و `terminate`.' },
  },
  {
    id: 'c6-response-time',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Scheduling criteria',
    concept: 'Response time definition',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is Response time?',
    options: [
      { id: 'a', text: 'the total time taken from the submission time till the completion time' },
      { id: 'b', text: 'the total time taken from submission time till first response is produced' },
      { id: 'c', text: 'the total time taken from submission time till the response is output' },
      { id: 'd', text: 'none of the mentioned' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2020', question: 'Q2.45' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '**Response time** runs from submitting a request until the **first** response is produced — not until all output is finished (that is the trap in (c)). From submission to completion (a) is **turnaround time**.',
      ar: '**الـ Response time** هو الوقت من لحظة تقديم الطلب لحد ما يطلع **أول رد** — مش لحد ما كل الـ output يخلص (ده الفخ في (c)). أما الوقت من التقديم لحد الانتهاء بالكامل (a) فهو **الـ turnaround time**.',
    },
    optionNotes: {
      a: { en: 'That is turnaround time.', ar: 'ده تعريف الـ turnaround time.' },
      c: { en: 'Response time ends at the first response, not when output is complete.', ar: 'الـ response time بيقف عند أول رد، مش عند اكتمال الـ output.' },
    },
    takeaway: { en: 'Response = submission → first response. Turnaround = submission → completion.', ar: 'الـ Response من التقديم لحد أول رد، والـ Turnaround من التقديم لحد الانتهاء.' },
  },
  {
    id: 'c6-preemptive-definition',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Preemptive vs nonpreemptive',
    concept: 'Suspending a runnable process = preemption',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'The strategy of making processes that are logically runnable to be temporarily suspended is called ______',
    options: [
      { id: 'a', text: 'Non preemptive scheduling' },
      { id: 'b', text: 'Preemptive scheduling' },
      { id: 'c', text: 'Shortest job first' },
      { id: 'd', text: 'First come First served' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2020', question: 'Q2.47' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'A process that is still runnable but is taken off the CPU and sent back to ready (by a timer interrupt or a better arrival) has been **preempted**. Nonpreemptive scheduling never does that; FCFS and non-preemptive SJF are nonpreemptive algorithms.',
      ar: 'تعليق process لسه قادرة تشتغل وسحب الـ CPU منها وترجيعها للـ ready (بـ timer interrupt أو وصول process أحق) ده بالظبط **الـ preemptive scheduling**. الـ nonpreemptive عمره ما بيعمل كده، والـ FCFS والـ SJF العادي خوارزميات nonpreemptive.',
    },
    takeaway: { en: 'Suspending a runnable process = preemptive scheduling.', ar: 'تعليق process جاهزة مؤقتًا وسحب الـ CPU منها = preemptive scheduling.' },
  },
  {
    id: 'c6-throughput-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Scheduling criteria',
    concept: 'Throughput vs response time',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Throughput is the time needed by the process to interact with the computers system user.',
    correct: false,
    sourceRefs: [
      { examId: 'final_2015', question: 'Q1.11' },
      { examId: 'final_2019_spring', question: 'Q1.11', note: 'Official typed professor key: (F).' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'False. **Throughput** is the **number of processes that complete their execution per time unit**. The time from submitting a request until the first user response/interaction is **response time**.',
      ar: 'غلط. الـ **Throughput** هو **عدد الـ processes اللي بتخلص في وحدة الزمن**. أما الوقت لحد أول رد للمستخدم فده الـ **response time**.',
    },
    optionNotes: {
      true: { en: 'Interacting with the user describes response time, not throughput.', ar: 'سرعة الرد على المستخدم هي الـ response time، مش الـ throughput.' },
      false: { en: 'Correct (official key: F).', ar: 'صح (الإجابة الرسمية: F).' },
    },
    takeaway: { en: 'Throughput = completed processes / time unit (NOT interaction time).', ar: 'الـ Throughput = عدد الـ processes اللي بتخلص في وحدة الزمن.' },
  },
  {
    id: 'c6-preemptive-interrupt-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Preemptive vs nonpreemptive',
    concept: 'Preemptive scheduling can interrupt a running process',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Preemptive scheduling allows a process to be interrupted in the midst of its execution, taking the CPU away and allocating it to another process.',
    correct: true,
    sourceRefs: [
      { examId: 'final_2015', question: 'Q1.12' },
      { examId: 'final_2019_spring', question: 'Q1.12', note: 'Official typed professor key: (T).' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'True. That is the exact definition of **preemptive scheduling**: interrupting a running process mid-burst and reassigning the CPU to another process (e.g., on a timer interrupt or higher-priority/shorter arrival).',
      ar: 'صح. ده تعريف الـ **preemptive scheduling** بالظبط: نقطع الـ process وهي شغّالة وناخد منها الـ CPU ونديه لواحدة تانية.',
    },
    optionNotes: {
      true: { en: 'Correct (official key: T).', ar: 'صح (الإجابة الرسمية: T).' },
      false: { en: 'Nonpreemptive scheduling forbids interrupting mid-burst; preemptive explicitly allows it.', ar: 'الـ preemptive scheduling معناه أصلًا إننا نقدر نقطع الـ process وهي شغّالة.' },
    },
    takeaway: { en: 'Preemptive = can interrupt a running process mid-execution.', ar: 'الـ Preemptive = نقدر نقطع الـ process وهي شغّالة وناخد منها الـ CPU.' },
  },
  {
    id: 'c6-burst-cycle-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Basic concepts',
    concept: 'CPU–I/O burst cycle',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Process execution consists of a cycle of CPU execution and I/O wait.',
    correct: true,
    sourceRefs: [{ examId: 'final_2017', question: 'Q1.8' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True — verbatim definition of the **CPU–I/O burst cycle**: every process alternates between a CPU burst (execution) and an I/O burst (I/O wait) until it terminates.',
      ar: 'صح. ده تعريف الـ **CPU–I/O burst cycle** بالنص: كل process بتشتغل شوية على الـ CPU (`CPU execution`)، وبعدين تستنى الـ I/O (`I/O wait`)، وهكذا.',
    },
    optionNotes: {
      true: { en: 'Correct: alternating CPU bursts and I/O waits.', ar: 'صح: CPU burst وبعده I/O wait وهكذا.' },
      false: { en: 'Matches the textbook definition of the CPU–I/O burst cycle verbatim.', ar: 'ده تعريف الـ CPU–I/O burst cycle بالنص.' },
    },
    takeaway: { en: 'CPU–I/O burst cycle = alternating CPU execution and I/O wait.', ar: 'الـ CPU–I/O burst cycle = شوية CPU، شوية انتظار I/O، وتتكرر.' },
  },
  {
    id: 'c6-decision-waiting-ready-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Decision points',
    concept: 'Waiting → ready is decision point #3',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'A decision of CPU scheduling may take place when a process switches from waiting to ready state.',
    correct: true,
    sourceRefs: [{ examId: 'final_2017', question: 'Q1.10' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. Switching from **waiting to ready** (on I/O or event completion) is circumstance **#3** of the four CPU-scheduling decision points (a preemptive decision point).',
      ar: 'صح. الانتقال من **waiting لـ ready** (لما الـ I/O أو الحدث يخلص) هو الحالة **رقم 3** من الـ 4 حالات اللي الـ scheduler بياخد فيها قرار، وهي preemptive.',
    },
    optionNotes: {
      true: { en: 'Correct: circumstance #3 (preemptive decision point).', ar: 'صح: الحالة رقم 3 من الـ 4.' },
      false: { en: 'Waiting → ready is explicitly one of the four CPU-scheduling decision points.', ar: 'الـ `waiting → ready` واحدة من الـ 4 حالات.' },
    },
    takeaway: { en: '4 decision points: run→wait (1), run→ready (2), wait→ready (3), terminate (4).', ar: 'الـ 4 حالات: `run→wait` (1) و `run→ready` (2) و `wait→ready` (3) و `terminate` (4).' },
  },

  // ───────────────────── Lesson 2 · FCFS, SJF and SRTF ─────────────────────
  {
    id: 'c6-convoy-algorithm',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'FCFS',
    concept: 'Convoy effect',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'Which CPU scheduling algorithm can result in a "convoy effect"?',
    options: [
      { id: 'a', text: 'SJF' },
      { id: 'b', text: 'Round Robin' },
      { id: 'c', text: 'FCFS' },
      { id: 'd', text: 'Priority Scheduling' },
    ],
    correct: 'c',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.2' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The **convoy effect** is FCFS’s weakness: short processes queue up behind one long process, like cars behind a slow truck. With bursts 24, 3, 3 the average wait is 17 in that order but only 3 when the short ones go first. SJF and RR exist precisely to avoid it.',
      ar: '**الـ convoy effect** هو أشهر عيب في الـ FCFS: processes قصيرة بتتكدّس ورا process واحدة طويلة جدًا. في مثال المحاضرة (bursts 24 و 3 و 3) متوسط الانتظار 17 بالترتيب ده، وبينزل لـ 3 بس لو القصيرين بدأوا الأول. الـ RR والـ SRTF بيتجنّبوا المشكلة لأنهم بيقطعوا الطويلة، والـ SJF العادي بيقللها بس.',
    },
    takeaway: { en: 'Convoy effect → FCFS.', ar: 'الـ convoy effect مشكلة الـ FCFS.' },
  },
  {
    id: 'c6-fcfs-disadvantage',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'FCFS',
    concept: 'The disadvantage of FCFS',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is the disadvantage of using the first-come, first-served (FCFS) scheduling algorithm?',
    options: [
      { id: 'a', text: 'It may cause starvation, where low-priority processes never get the CPU' },
      { id: 'b', text: 'It may cause the convoy effect, where short processes wait behind long processes' },
      { id: 'c', text: 'It may cause thrashing, where processes switch between ready and waiting states frequently' },
      { id: 'd', text: 'All of the above' },
    ],
    correct: 'b',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.43' },
      { examId: 'final_nodate', question: 'Q2.43' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'FCFS suffers from the **convoy effect**. It does not starve anyone — every process eventually reaches the head of the queue — and starvation of low-priority processes is the problem of **priority** scheduling. Thrashing is a virtual-memory phenomenon (excessive paging), not a scheduling one.',
      ar: 'عيب الـ FCFS الأساسي هو **الـ convoy effect**. مفيش فيه starvation، لأن كل process هتوصل لأول الـ queue في الآخر. الـ starvation مشكلة **الـ priority scheduling**. أما الـ thrashing فده موضوع تاني في الـ virtual memory (paging كتير جدًا) مش في الـ CPU scheduling.',
    },
    optionNotes: {
      a: { en: 'Starvation belongs to priority scheduling.', ar: 'الـ starvation مشكلة الـ priority scheduling.' },
      c: { en: 'Thrashing is excessive paging (virtual memory).', ar: 'الـ thrashing كثرة paging في الـ virtual memory.' },
    },
    takeaway: { en: 'FCFS → convoy effect, not starvation.', ar: 'الـ FCFS مشكلته convoy effect مش starvation.' },
  },
  {
    id: 'c6-fcfs-problem-fill',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'FCFS',
    concept: 'Convoy effect (fill-in)',
    difficulty: 'core',
    type: 'fill',
    origin: 'historical',
    prompt: 'A major problem with FCFS scheduling algorithms is {{1}}.',
    blanks: [{ id: 'b1', label: 'Blank 1', accepted: ['convoy effect', 'the convoy effect', 'convoy', 'convoy problem'] }],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q1.11' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The **convoy effect**: short processes stuck behind a long one, which makes the average waiting time large and sensitive to arrival order.',
      ar: '**الـ convoy effect**: processes قصيرة متعطّلة ورا process طويلة، وده بيخلّي متوسط وقت الانتظار كبير وبيفرق جدًا حسب ترتيب الوصول.',
    },
    takeaway: { en: 'Fill-in: convoy effect.', ar: 'الإجابة على طول: convoy effect.' },
  },
  {
    id: 'c6-fcfs-starvation-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'FCFS',
    concept: 'FCFS does not starve',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'A major problem with FCFS scheduling algorithms is starvation.',
    correct: false,
    sourceRefs: [{ examId: 'final_2020', question: 'Q1.14' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. FCFS serves processes strictly in arrival order, so each one is reached after a finite wait — no starvation. Its major problem is the **convoy effect**. Starvation is the problem of priority (and SJF) scheduling, solved by aging.',
      ar: 'غلط. الـ FCFS بيشغّل الـ processes بترتيب الوصول بالظبط، فكل process دورها جاي ومفيش starvation. مشكلته الأساسية هي **الـ convoy effect**. أما الـ starvation فمشكلة الـ priority (والـ SJF)، وحلها الـ aging.',
    },
    optionNotes: {
      true: { en: 'Starvation is not FCFS’s problem.', ar: 'الـ starvation مش مشكلة الـ FCFS.' },
      false: { en: 'Correct.', ar: 'صح.' },
    },
    takeaway: { en: 'FCFS: convoy effect. Priority: starvation.', ar: 'الـ FCFS عيبه convoy effect، أما الـ Priority فعيبه starvation.' },
  },
  {
    id: 'c6-sjf-advantage',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'SJF',
    concept: 'SJF minimizes average waiting time',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is the key advantage of the Shortest Job First (SJF) algorithm?',
    options: [
      { id: 'a', text: 'Simplifies process execution' },
      { id: 'b', text: 'Minimizes average waiting time' },
      { id: 'c', text: 'Ensures equal priority for all processes' },
      { id: 'd', text: 'Improves throughput for longer processes' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.3' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'SJF is **optimal**: it gives the **minimum average waiting time** for a given set of processes. Running a short job first delays the others only a little, while running a long job first delays everyone a lot. It is not simple to implement (the next burst length is unknown) and it hurts long processes rather than helping them.',
      ar: 'الـ SJF **optimal** لأنه بيدّي **أقل متوسط waiting time** لأي مجموعة processes موجودة مع بعض. لما القصيرة تشتغل الأول بتأخّر الباقيين وقت صغير، عكس الطويلة. لكن تنفيذه مش سهل، لأننا مش عارفين طول الـ CPU burst الجاي، وكمان بيأخّر الـ processes الطويلة.',
    },
    takeaway: { en: 'SJF = minimum average waiting time.', ar: 'الـ SJF بيدّي أقل متوسط waiting time.' },
  },
  {
    id: 'c6-sjf-optimal-tf-2023',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'SJF',
    concept: 'SJF is optimal',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'SJF is the optimal CPU scheduling algorithm for minimizing the average waiting time.',
    correct: true,
    sourceRefs: [
      { examId: 'final_2023', question: 'Q1.20' },
      { examId: 'final_nodate', question: 'Q1.20', note: 'The start of the line is partly hidden by the fold in the scan.' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True — the lecture’s own words: “SJF is optimal — gives minimum average waiting time for a given set of processes.” Its catch is that the length of the next CPU request is hard to know.',
      ar: 'صح. الـ SJF optimal لأنه بيدّي أقل متوسط waiting time لمجموعة processes معينة. الصعوبة في التطبيق إننا مش عارفين طول الـ CPU burst الجاي بالظبط.',
    },
    optionNotes: {
      true: { en: 'Correct.', ar: 'صح.' },
      false: { en: 'SJF is provably optimal for average waiting time.', ar: 'مُثبت إن الـ SJF بيدّي أقل متوسط waiting time.' },
    },
    takeaway: { en: 'SJF is optimal for average waiting time.', ar: 'الـ SJF = أقل متوسط waiting time.' },
  },
  {
    id: 'c6-sjf-optimal-tf-2020',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'SJF',
    concept: 'SJF is optimal for any given set',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'SJF is the optimal scheduling technique because it gives the minimum average waiting time for any given set of processes.',
    correct: true,
    sourceRefs: [{ examId: 'final_2020', question: 'Q1.15' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. For any fixed set of processes, ordering them shortest-first minimizes the average waiting time (moving a short job ahead of a long one always lowers the total). In practice the next burst must be predicted, but the optimality statement is exactly as taught.',
      ar: 'صح. لأي مجموعة processes موجودة مع بعض، الترتيب من الأقصر للأطول دايمًا بيدّي أقل متوسط waiting time، لأن القصيرة لما تسبق الطويلة مجموع الانتظار بيقل. في الواقع بنحتاج نتوقع الـ burst الجاي، بس القاعدة نفسها صح.',
    },
    optionNotes: {
      true: { en: 'Correct.', ar: 'صح.' },
      false: { en: 'This is the lecture’s optimality statement.', ar: 'دي القاعدة المذكورة في المحاضرة.' },
    },
    takeaway: { en: 'Shortest first → minimum average waiting.', ar: 'الأقصر الأول = أقل متوسط waiting time.' },
  },
  {
    id: 'c6-min-avg-waiting',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'SJF',
    concept: 'Which algorithm minimizes average waiting time',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'Which of the following scheduling algorithms gives minimum average waiting time?',
    options: [
      { id: 'a', text: 'FCFS' },
      { id: 'b', text: 'SJF' },
      { id: 'c', text: 'Round-robin' },
      { id: 'd', text: 'Priority' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2020', question: 'Q2.50' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '**SJF.** In the lecture’s deterministic model (bursts 10, 29, 3, 7, 12) the averages are FCFS 28, SJF 13 and RR (q = 10) 23 ms.',
      ar: '**SJF.** في مثال الـ deterministic modeling بالمحاضرة (bursts: 10، 29، 3، 7، 12)، المتوسطات كانت FCFS = 28، و SJF = 13، و RR (q = 10) = 23 ms.',
    },
    takeaway: { en: 'Minimum average waiting time → SJF.', ar: 'أقل متوسط waiting time دايمًا مع SJF.' },
  },
  {
    id: 'c6-calc-fcfs',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'Scheduling calculation',
    concept: 'FCFS average waiting time with arrivals',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: `Consider the following set of processes:
${final2023Table}
What is the average waiting time for the process set if the first-come, first-served (FCFS) scheduling algorithm is used?`,
    options: [
      { id: 'a', text: '5.75' },
      { id: 'b', text: '6.75' },
      { id: 'c', text: '7.25' },
      { id: 'd', text: '8.25' },
    ],
    correct: 'a',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q3.61' },
      { examId: 'final_nodate', question: 'Q3.61' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Gantt: P1 0–5 · P2 5–8 · P3 8–16 · P4 16–22. Waiting = finish − arrival − burst: P1 = 5 − 0 − 5 = 0, P2 = 8 − 1 − 3 = 4, P3 = 16 − 2 − 8 = 6, P4 = 22 − 3 − 6 = 13. Average = (0 + 4 + 6 + 13) / 4 = **5.75**. Priorities are ignored by FCFS.',
      ar: 'الـ Gantt chart: P1 0–5 · P2 5–8 · P3 8–16 · P4 16–22. وقت الانتظار (`WT = F − A − B`): P1 = 0، P2 = 4، P3 = 6، P4 = 13. المتوسط = (0 + 4 + 6 + 13) / 4 = **5.75**. وخد بالك إن الـ FCFS مابيبصش على عمود الـ priority خالص.',
    },
    takeaway: { en: 'With arrivals, subtract the arrival time: WT = start − arrival for FCFS.', ar: 'لو فيه arrival times، ماتنساش تطرح وقت الوصول: في الـ FCFS يبقى `WT = start − arrival`.' },
  },
  {
    id: 'c6-calc-srtf',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'Scheduling calculation',
    concept: 'Preemptive SJF (SRTF) average waiting time',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: `Consider the following set of processes:
${final2023Table}
What is the average waiting time for the process set if the preemptive shortest-job-first (SJF) scheduling algorithm is used?`,
    options: [
      { id: 'a', text: '3' },
      { id: 'b', text: '4' },
      { id: 'c', text: '5' },
      { id: 'd', text: '6' },
    ],
    correct: 'c',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q3.62' },
      { examId: 'final_nodate', question: 'Q3.62' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 't = 0: only P1 (5). t = 1: P2 arrives with 3 < P1’s remaining 4 → **preempt**, P2 runs 1–4. t = 4: P1 (4), P3 (8), P4 (6) → P1 4–8, then P4 8–14, then P3 14–22. Waiting: P1 = 8 − 0 − 5 = 3, P2 = 4 − 1 − 3 = 0, P3 = 22 − 2 − 8 = 12, P4 = 14 − 3 − 6 = 5. Average = (3 + 0 + 12 + 5) / 4 = **5**.',
      ar: 'عند t = 0: P1 بس موجودة (5). عند t = 1: وصلت P2 بـ 3 أقل من المتبقي لـ P1 (4) فبيحصل **preempt** وتشتغل P2 (1–4). عند t = 4 المتاحين P1 (4) و P3 (8) و P4 (6)، فتشتغل P1 (4–8)، ثم P4 (8–14)، ثم P3 (14–22). الـ Waiting: P1 = 3، P2 = 0، P3 = 12، P4 = 5. المتوسط = (3 + 0 + 12 + 5) / 4 = **5**.',
    },
    takeaway: { en: 'SRTF: re-check at every arrival; compare with the remaining time.', ar: 'في الـ SRTF: عند كل وصول، قارن الجديد بالوقت الباقي للي شغّالة.' },
  },
  {
    id: 'c6-srtf-convoy-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'SRTF vs FCFS',
    concept: 'Convoy effect belongs to FCFS, not SRTF',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'A major problem with SRTF scheduling algorithms is convoy effect.',
    correct: false,
    sourceRefs: [
      { examId: 'final_2019_fall', question: 'Q1.9', note: 'Official typed professor key: (F).' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'False. The **convoy effect** is the major problem of **FCFS** (where short processes wait behind one long process). **SRTF** preempts a long process whenever a shorter job arrives, eliminating the convoy effect (SRTF’s real risk is **starvation** of long processes).',
      ar: 'غلط. الـ **convoy effect** هو مشكلة **FCFS**. أما الـ **SRTF** فبيقطع الـ process الطويلة أول ما توصل واحدة أقصر، والخطر الحقيقي فيه هو **starvation** للـ processes الطويلة.',
    },
    optionNotes: {
      true: { en: 'Convoy effect is FCFS’s problem; SRTF preempts long jobs.', ar: 'الـ convoy effect مشكلة الـ FCFS مش الـ SRTF.' },
      false: { en: 'Correct (official key: F).', ar: 'صح (الإجابة الرسمية: F).' },
    },
    takeaway: { en: 'Convoy effect → FCFS (NEVER SRTF). SRTF risk → starvation.', ar: 'الـ convoy effect في الـ FCFS، أما الـ SRTF فالخطر فيه الـ starvation.' },
  },

  // ───────────────────── Lesson 3 · Priority and round robin ─────────────────────
  {
    id: 'c6-aging-2024',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Priority scheduling',
    concept: 'Aging prevents starvation',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'In Priority Scheduling, what solution is used to prevent starvation?',
    options: [
      { id: 'a', text: 'Round Robin scheduling' },
      { id: 'b', text: 'Aging' },
      { id: 'c', text: 'Increasing time quantum' },
      { id: 'd', text: 'None of the above' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.6' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Problem: **starvation** — low-priority processes may never execute. Solution: **aging** — as time progresses, increase the priority of the waiting process until it eventually runs.',
      ar: 'المشكلة في الـ priority scheduling هي **starvation** (الـ processes اللي الـ priority بتاعتها قليلة ممكن عمرها ما تشتغل)، والحل هو **aging**: كل ما الوقت يعدّي بنرفع الـ priority بتاعة اللي مستنية شوية شوية لحد ما يجي دورها.',
    },
    takeaway: { en: 'Starvation → aging.', ar: 'حل مشكلة الـ starvation هو الـ aging.' },
  },
  {
    id: 'c6-aging-2020',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Priority scheduling',
    concept: 'Aging solves indefinite blocking',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'A solution to the problem of indefinite blockage of low-priority processes is ______',
    options: [
      { id: 'a', text: 'Starvation' },
      { id: 'b', text: 'Wait queue' },
      { id: 'c', text: 'Ready queue' },
      { id: 'd', text: 'Aging' },
    ],
    correct: 'd',
    sourceRefs: [{ examId: 'final_2020', question: 'Q2.49' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '“Indefinite blockage of low-priority processes” is **starvation** — the problem, not the solution (the trap in (a)). The solution is **aging**: raise the priority of a process the longer it waits.',
      ar: 'إن الـ processes القليلة الـ priority تفضل متعطّلة للأبد ده تعريف **الـ starvation**، يعني المشكلة نفسها مش الحل (وده الفخ في (a)). الحل هو **الـ aging**: نرفع الـ priority كل ما الـ process تستنى أكتر.',
    },
    optionNotes: {
      a: { en: 'Starvation is the problem itself.', ar: 'الـ starvation هي المشكلة نفسها مش الحل.' },
    },
    takeaway: { en: 'Problem: starvation. Solution: aging.', ar: 'المشكلة: starvation، والحل: aging.' },
  },
  {
    id: 'c6-sjf-as-priority',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Priority scheduling',
    concept: 'SJF is priority scheduling by burst length',
    difficulty: 'stretch',
    type: 'mcq',
    origin: 'historical',
    prompt: 'An SJF algorithm is simply a priority algorithm where the priority is ______',
    options: [
      { id: 'a', text: 'the predicted next CPU burst' },
      { id: 'b', text: 'the inverse of the predicted next CPU burst' },
      { id: 'c', text: 'the current CPU burst' },
      { id: 'd', text: 'anything the user wants' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2020', question: 'Q2.48' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The lecture: “SJF is priority scheduling where priority is the **inverse of predicted next CPU burst time**.” The shorter the predicted burst, the higher the priority. (Some books phrase it as “the priority number is the predicted burst”, because a smaller number means higher priority — but as a priority it is the inverse, which is what the lecture states.)',
      ar: 'الـ SJF حالة خاصة من الـ priority scheduling، الـ priority فيها هي **مقلوب طول الـ CPU burst الجاي المتوقّع (inverse of predicted next CPU burst)**: كل ما الـ burst المتوقّع يقصر، الـ priority تعلى. الإجابة (b).',
    },
    optionNotes: {
      a: { en: 'That is the priority number, not the priority; the lecture says inverse.', ar: 'ده رقم الـ priority مش الـ priority نفسها، والمحاضرة بتقول المقلوب (inverse).' },
    },
    takeaway: { en: 'SJF = priority ∝ 1 / predicted next burst.', ar: 'في الـ SJF: الـ burst المتوقّع أقصر ← priority أعلى.' },
  },
  {
    id: 'c6-timesharing-rr',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Round robin',
    concept: 'Time-sharing uses round robin',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What scheduling algorithm is used in a time-sharing system?',
    options: [
      { id: 'a', text: 'Priority scheduling' },
      { id: 'b', text: 'Round Robin' },
      { id: 'c', text: 'FCFS' },
      { id: 'd', text: 'SJF' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.4' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Time-sharing switches the CPU among users so frequently that each can interact with their program. That is **round robin**: every process gets a small time quantum in turn, enforced by a timer interrupt.',
      ar: 'أنظمة الـ time-sharing بتبدّل الـ CPU بين المستخدمين بسرعة عشان كل واحد يتفاعل مع برنامجه. وده بيتعمل بالـ **Round Robin**: كل process بتاخد time quantum صغير بالدور عن طريق الـ timer interrupt.',
    },
    takeaway: { en: 'Time-sharing → RR.', ar: 'أنظمة الـ time-sharing بتستخدم Round Robin.' },
  },
  {
    id: 'c6-rr-large-quantum-2024',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Round robin',
    concept: 'Large quantum → FCFS',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'In the Round Robin algorithm, what happens if the time quantum is too large?',
    options: [
      { id: 'a', text: 'It behaves like SJF' },
      { id: 'b', text: 'It behaves like FCFS' },
      { id: 'c', text: 'Processes experience starvation' },
      { id: 'd', text: 'CPU utilization decreases' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.7' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '“q large ⇒ FIFO”: if the quantum is longer than every burst, no process is ever preempted, so RR serves them in queue order — FCFS. (A too **small** q is the other extreme: too many context switches.)',
      ar: 'لو الـ time quantum (`q`) كبير جدًا وأطول من كل الـ bursts، مفيش ولا process هيتعملها preempt، فـ Round Robin هيتصرف زي **FCFS (FIFO)** بالظبط. أما الـ `q` **الصغير** جدًا فبيسبب context switches كتيرة جدًا.',
    },
    takeaway: { en: 'q → ∞: RR = FCFS.', ar: 'لما `q → ∞` الـ Round Robin بيبقى FCFS.' },
  },
  {
    id: 'c6-rr-large-slices-2020',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Round robin',
    concept: 'Very large time slices → FCFS',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'With round robin scheduling algorithm in a time shared system ______',
    options: [
      { id: 'a', text: 'using very large time slices converts it into First come First served scheduling algorithm' },
      { id: 'b', text: 'using very small time slices converts it into First come First served scheduling algorithm' },
      { id: 'c', text: 'using extremely small time slices increases performance' },
      { id: 'd', text: 'using very small time slices converts it into Shortest Job First algorithm' },
    ],
    correct: 'a',
    sourceRefs: [{ examId: 'final_2020', question: 'Q2.46' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Very **large** slices → no preemption → FCFS. Very small slices do not turn RR into anything else; they cause so many context switches that overhead hurts performance — q must be large compared with the context-switch time.',
      ar: 'لو الـ time slices **كبيرة جدًا** مفيش preemption، والـ Round Robin يبقى **FCFS**. ولو صغيرة جدًا الـ context switches والـ overhead بيزيدوا والأداء يقل، عشان كده لازم `q` يكون أكبر بكتير من وقت الـ context switch.',
    },
    optionNotes: {
      b: { en: 'Small slices = more switching, not FCFS.', ar: 'الـ slices الصغيرة بتزوّد التبديل، مش بتحوّله لـ FCFS.' },
      c: { en: 'Extremely small slices waste time on context switches.', ar: 'الـ slices الصغيرة جدًا بتضيّع الوقت في الـ context switches.' },
    },
    takeaway: { en: 'Large q → FCFS; tiny q → overhead.', ar: 'الـ `q` الكبير بيخلّيه FCFS، والـ `q` الصغير جدًا بيعمل overhead عالي.' },
  },
  {
    id: 'c6-fcfs-rr-infinite-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Round robin',
    concept: 'RR with infinite quantum = FCFS',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'FCFS CPU scheduling is the same as RR with infinite quantum.',
    correct: true,
    sourceRefs: [
      { examId: 'final_2023', question: 'Q1.21' },
      { examId: 'final_nodate', question: 'Q1.21' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. With an infinite quantum the timer never preempts anyone; each process runs its whole burst in queue (arrival) order — exactly FCFS.',
      ar: 'صح. لو الـ quantum لا نهائي الـ timer مش هيقطع حد، فكل process بتكمل الـ burst بتاعها بترتيب وصولها، وده الـ FCFS بالظبط.',
    },
    optionNotes: {
      true: { en: 'Correct.', ar: 'صح.' },
      false: { en: 'An infinite quantum removes all preemption, leaving FCFS.', ar: 'الـ quantum اللا نهائي بيلغي الـ preemption خالص، فيبقى FCFS.' },
    },
    takeaway: { en: 'RR(q = ∞) = FCFS.', ar: 'الـ `RR(q = ∞)` هو هو الـ FCFS.' },
  },
  {
    id: 'c6-response-interactive',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Round robin',
    concept: 'RR gives the best response',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'Which scheduling algorithm minimizes the response time for interactive users?',
    options: [
      { id: 'a', text: 'SJF' },
      { id: 'b', text: 'Round Robin' },
      { id: 'c', text: 'FCFS' },
      { id: 'd', text: 'Priority Scheduling' },
    ],
    correct: 'b',
    sourceRefs: [{ examId: 'final_2024', question: 'Q1.8' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The lecture: RR typically has a **higher average turnaround than SJF, but better response**. Every ready process gets the CPU within (n − 1)·q time units, so an interactive user never waits behind a long job. SJF minimizes average **waiting**, not response.',
      ar: 'الـ Round Robin غالبًا **الـ average turnaround بتاعه أعلى من الـ SJF، بس الـ response time أحسن**. كل process جاهزة بتاخد الـ CPU خلال `(n − 1)·q` بالكتير، فالمستخدم مش بيتحبس ورا process طويلة. أما الـ SJF فبيقلل متوسط **الـ waiting time** مش الـ response time.',
    },
    optionNotes: {
      a: { en: 'SJF minimizes average waiting time, not response time.', ar: 'الـ SJF بيقلل متوسط الـ waiting time مش الـ response time.' },
    },
    takeaway: { en: 'Best response → RR. Best average waiting → SJF.', ar: 'أحسن response time مع RR، وأقل متوسط waiting time مع SJF.' },
  },
  {
    id: 'c6-calc-rr',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Scheduling calculation',
    concept: 'Round robin (q = 2) average waiting time',
    difficulty: 'stretch',
    type: 'mcq',
    origin: 'historical',
    prompt: `Consider the following set of processes:
${final2023Table}
What is the average waiting time for the process set if the round-robin (RR) scheduling algorithm is used with a time quantum of 2?`,
    options: [
      { id: 'a', text: '5.25' },
      { id: 'b', text: '6.75' },
      { id: 'c', text: '8.25' },
      { id: 'd', text: '10.25' },
    ],
    correct: '',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q3.63', note: 'Printed cleanly as “with a time quantum of 2?”; option (d) = 10.25 comes from ignoring arrival times during Gantt construction, whereas exact simulation yields 9.75 (arrival-first) or 9.25 (preempted-first).' },
      { examId: 'final_nodate', question: 'Q3.63', note: 'The scan circles (d) and adds the handwritten note “9.75 is the correct answer”.' },
    ],
    answerStatus: 'needs-review',
    unscored: true,
    explanation: {
      en: 'None of the printed options is right. Gantt (new arrivals join the queue before the preempted process): P1 0–2 · P2 2–4 · P3 4–6 · P1 6–8 · P4 8–10 · P2 10–11 (done) · P3 11–13 · P1 13–14 (done) · P4 14–16 · P3 16–18 · P4 18–20 (done) · P3 20–22 (done). Waiting: P1 = 14 − 0 − 5 = 9, P2 = 11 − 1 − 3 = 7, P3 = 22 − 2 − 8 = 12, P4 = 20 − 3 − 6 = 11 → (9 + 7 + 12 + 11) / 4 = **9.75**, matching the handwritten note on the scan. With the other tie rule (P1 re-queued ahead of P3 at t = 2) the average is 9.25 — still not an option. In the exam pick the nearest option and write the computed value beside it.',
      ar: 'ولا اختيار من المطبوعين زي الناتج. الـ Gantt chart (الواصل الجديد يدخل الـ queue قبل اللي اتعمله preempt): P1 0–2 · P2 2–4 · P3 4–6 · P1 6–8 · P4 8–10 · P2 10–11 (خلصت) · P3 11–13 · P1 13–14 (خلصت) · P4 14–16 · P3 16–18 · P4 18–20 (خلصت) · P3 20–22 (خلصت). الـ Waiting: P1 = 9، P2 = 7، P3 = 12، P4 = 11، والمتوسط = (9 + 7 + 12 + 11) / 4 = **9.75** (زي ملاحظة الطالب المكتوبة على النسخة المتصورة). وبقاعدة التعادل التانية المتوسط = 9.25 وبرضه مش موجود. في الامتحان اختار الأقرب واكتب الرقم اللي حسبته جنبه.',
    },
    takeaway: { en: 'RR q = 2 on this set: 9.75 (not among the options).', ar: 'ناتج `RR (q = 2)` للمسألة دي هو 9.75 (مش موجود بين الاختيارات المطبوعة).' },
  },
  {
    id: 'c6-calc-priority',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Scheduling calculation',
    concept: 'Non-preemptive priority average waiting time',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: `Consider the following set of processes:
${final2023Table}
What is the average waiting time for the process set if the nonpreemptive priority scheduling algorithm is used given that (a lower value means a higher priority)?`,
    options: [
      { id: 'a', text: '5.25' },
      { id: 'b', text: '6.75' },
      { id: 'c', text: '7.5' },
      { id: 'd', text: '8.25' },
    ],
    correct: 'a',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q3.64' },
      { examId: 'final_nodate', question: 'Q3.64' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'At t = 0 only P1 has arrived, so it runs 0–5 even though P2 (priority 1) arrives at t = 1 — nonpreemptive. At t = 5 the ready set is P2 (1), P4 (3), P3 (4) → P2 5–8, P4 8–14, P3 14–22. Waiting: P1 = 0, P2 = 5 − 1 = 4, P3 = 14 − 2 = 12, P4 = 8 − 3 = 5 → (0 + 4 + 12 + 5) / 4 = **5.25**.',
      ar: 'عند t = 0 مفيش غير P1 فبتشتغل 0–5 حتى لما P2 (أولوية 1) توصل عند t = 1 لأن الخوارزمية nonpreemptive. عند t = 5 الجاهزين هما P2 (1) و P4 (3) و P3 (4)، فتشتغل P2 (5–8)، ثم P4 (8–14)، ثم P3 (14–22). الـ Waiting: P1 = 0، P2 = 4، P3 = 12، P4 = 5، والمتوسط = (0 + 4 + 12 + 5) / 4 = **5.25**.',
    },
    takeaway: { en: 'Nonpreemptive priority: decide only when the CPU becomes free.', ar: 'في الـ nonpreemptive priority، الاختيار بيتم بس لما الـ CPU يفضى.' },
  },
  {
    id: 'c6-rr2-p1-waiting',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Scheduling calculation',
    concept: 'RR (q = 2) waiting time of P1',
    difficulty: 'stretch',
    type: 'mcq',
    origin: 'historical',
    prompt: `Consider the following set of processes, the arrival time and the length of the CPU burst time given in milliseconds:
${final2020Table}
Assume the processes are scheduled with the RR (time quantum: 2) scheduling algorithm.
The waiting time for process P1 is ______`,
    options: [
      { id: 'a', text: '9 MS' },
      { id: 'b', text: '13 MS' },
      { id: 'c', text: '15 MS' },
      { id: 'd', text: '21 MS' },
    ],
    correct: '',
    sourceRefs: [{ examId: 'final_2020', question: 'Q3.63', note: 'Table is unobstructed on the scan (P1 0/6, P2 2/8, P3 5/7, P4 7/3); under printed q = 2 neither tie rule yields a printed option (the paper’s option set matches q = 3 ignoring arrival times in the Gantt chart).' }],
    answerStatus: 'needs-review',
    unscored: true,
    explanation: {
      en: 'No printed option matches with the printed `q = 2`. When P2 arrives at 2 exactly as P1’s quantum ends: if P1 returns to the queue first, P1 finishes at 8 and waits 8 − 0 − 6 = **2 ms**; if P2 enters first, P1 waits 6 ms. A clue about the paper: with `q = 3` and the processes taken in table order as if all were present at 0, then subtracting the real arrival times, P1 waits 15 − 0 − 6 = **9** (option a), and the options of the next three items (21, 2, 15) also come out. So the options were probably made with `q = 3`; this is our inference, not something the paper says.',
      ar: 'ولا اختيار مطبوع مطابق مع `q = 2` اللي في الورقة. الـ P2 بتوصل عند 2 في نفس لحظة ما الـ quantum بتاع P1 بيخلص: لو P1 رجعت الـ queue الأول، بتخلص عند 8 وانتظارها `8 − 0 − 6 = 2 ms`، ولو P2 دخلت الأول P1 بتستنى 6 ms. وفيه حاجة بتفسّر الورقة: لو `q = 3` ومشينا بترتيب الجدول كأنهم كلهم موجودين من 0، وبعدين طرحنا أوقات الوصول الحقيقية، انتظار P1 = `15 − 0 − 6 = 9` (اختيار a)، واختيارات الـ 3 أسئلة اللي بعده (21 و 2 و 15) بتطلع برضه. فغالبًا الاختيارات معمولة على `q = 3`، بس ده استنتاج مننا مش مكتوب في الورقة.',
    },
    takeaway: { en: 'With the printed q = 2, P1 waits 2 or 6 ms, and neither is an option.', ar: 'مع `q = 2` انتظار P1 هو 2 أو 6 ms، ومفيش واحد فيهم في الاختيارات.' },
  },
  {
    id: 'c6-rr2-p2-turnaround',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Scheduling calculation',
    concept: 'RR (q = 2) turnaround time of P2',
    difficulty: 'stretch',
    type: 'mcq',
    origin: 'historical',
    prompt: `Consider the following set of processes, the arrival time and the length of the CPU burst time given in milliseconds:
${final2020Table}
Assume the processes are scheduled with the RR (time quantum: 2) scheduling algorithm.
The turnaround time for process P2 is ______`,
    options: [
      { id: 'a', text: '13 MS' },
      { id: 'b', text: '15 MS' },
      { id: 'c', text: '21 MS' },
      { id: 'd', text: '23 MS' },
    ],
    correct: 'c',
    sourceRefs: [{ examId: 'final_2020', question: 'Q3.64' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'At t = 2 P1’s quantum expires exactly when P2 arrives; the options fit the rule “the preempted process re-enters the queue first”. Gantt: P1 0–2 · P1 2–4 · P2 4–6 · P1 6–8 · P3 8–10 · P2 10–12 · P4 12–14 · P3 14–16 · P2 16–18 · P4 18–19 · P3 19–21 · P2 21–23 · P3 23–24. P2 finishes at 23, so turnaround = 23 − 2 = **21 ms**. (With “new arrival first”, P2 finishes at 21 and the turnaround is 19 — not an option.)',
      ar: 'عند t = 2 بيخلص الـ quantum بتاع P1 في نفس لحظة وصول P2؛ والاختيارات مبنية على قاعدة “الـ process اللي اتعملها preempt ترجع الـ queue أولًا”. مخطط Gantt: P1 0–2 · P1 2–4 · P2 4–6 · P1 6–8 · P3 8–10 · P2 10–12 · P4 12–14 · P3 14–16 · P2 16–18 · P4 18–19 · P3 19–21 · P2 21–23 · P3 23–24. تخلص P2 عند 23، فالـ turnaround = `23 − 2 = 21 ms` (ولو الجديد أولًا بيطلع 19 وهو مش في الاختيارات).',
    },
    takeaway: { en: 'Turnaround = finish − arrival = 23 − 2 = 21.', ar: 'الـ Turnaround = وقت الانتهاء − وقت الوصول = `23 − 2 = 21 ms`.' },
  },
  {
    id: 'c6-rr2-p4-waiting',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Scheduling calculation',
    concept: 'RR (q = 2) waiting time of P4',
    difficulty: 'stretch',
    type: 'mcq',
    origin: 'historical',
    prompt: `Consider the following set of processes, the arrival time and the length of the CPU burst time given in milliseconds:
${final2020Table}
Assume the processes are scheduled with the RR (time quantum: 2) scheduling algorithm.
The waiting time for process P4 is ______`,
    options: [
      { id: 'a', text: '2 MS' },
      { id: 'b', text: '3 MS' },
      { id: 'c', text: '5 MS' },
      { id: 'd', text: '12 MS' },
    ],
    correct: '',
    sourceRefs: [{ examId: 'final_2020', question: 'Q3.65', note: 'The computed value (9 ms under either tie rule) is not printed.' }],
    answerStatus: 'needs-review',
    unscored: true,
    explanation: {
      en: 'No printed option matches. P4 arrives at 7 and runs 12–14 and 18–19, finishing at 19 under either tie rule, so its waiting time is 19 − 7 − 3 = **9 ms**. With `q = 3` in table order as if all were present at 0, P4 finishes at 12 and waits 12 − 7 − 3 = 2 (option a), so the options were probably made that way (our inference; see the P1 item above).',
      ar: 'ولا اختيار مطبوع مطابق. P4 بتوصل عند 7 وبتشتغل 12–14 و 18–19 وتخلص عند 19 تحت أي قاعدة تعادل، فانتظارها = `19 − 7 − 3 = 9 ms`. ولو `q = 3` بترتيب الجدول كأنهم كلهم موجودين من 0، الـ P4 بتخلص عند 12 وانتظارها `12 − 7 − 3 = 2` (اختيار a). فغالبًا الاختيارات معمولة كده (استنتاج مننا، بص على سؤال P1 اللي فوق).',
    },
    takeaway: { en: 'P4 waits 9 ms — not among the options.', ar: 'انتظار P4 هو 9 ms (مش موجود بين الاختيارات المطبوعة).' },
  },
  {
    id: 'c6-rr2-avg-turnaround',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Scheduling calculation',
    concept: 'RR (q = 2) average turnaround time',
    difficulty: 'stretch',
    type: 'mcq',
    origin: 'historical',
    prompt: `Consider the following set of processes, the arrival time and the length of the CPU burst time given in milliseconds:
${final2020Table}
Assume the processes are scheduled with the RR (time quantum: 2) scheduling algorithm.
The average turnaround time is ______`,
    options: [
      { id: 'a', text: '7 MS' },
      { id: 'b', text: '9 MS' },
      { id: 'c', text: '15 MS' },
      { id: 'd', text: '25 MS' },
    ],
    correct: 'c',
    sourceRefs: [{ examId: 'final_2020', question: 'Q3.66' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Same Gantt as Q3.64 (preempted process re-queued first). Finish times: P1 8, P2 23, P3 24, P4 19. Turnaround: P1 8 − 0 = 8, P2 23 − 2 = 21, P3 24 − 5 = 19, P4 19 − 7 = 12 → (8 + 21 + 19 + 12) / 4 = **15 ms**. (New-arrival-first gives 15.5 — not an option.)',
      ar: 'نفس مخطط Gantt بتاع Q3.64 (الـ preempted يرجع أولًا). أوقات الانتهاء: P1 = 8، P2 = 23، P3 = 24، P4 = 19. الـ Turnaround: P1 = 8، P2 = 21، P3 = 19، P4 = 12، والمتوسط = (8 + 21 + 19 + 12) / 4 = **15 ms** (ولو الجديد أولًا بيطلع 15.5 ومش موجود في الاختيارات).',
    },
    takeaway: { en: 'Average turnaround = Σ(finish − arrival) / n = 15.', ar: 'متوسط الـ turnaround = مجموع `(finish − arrival)` على عدد العمليات = 15 ms.' },
  },
  {
    id: 'c6-rr-decrease-quantum-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Round robin',
    concept: 'Decreasing time quantum increases overhead and lowers efficiency',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'The decrease of time quantum in RR algorithm increases the system efficiency.',
    correct: false,
    sourceRefs: [
      { examId: 'final_2015', question: 'Q1.13' },
      { examId: 'final_2016', question: 'Q1.19' },
      { examId: 'final_2019_spring', question: 'Q1.13', note: 'Official typed professor key: (F).' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'False. Decreasing the time quantum `q` causes **more context switches** (dispatch latency overhead), which **decreases** CPU efficiency (`q` must be large with respect to context-switch time, otherwise overhead is too high).',
      ar: 'غلط. لما نصغّر الـ time quantum (`q`) عدد الـ **context switches** والـ overhead بيزيدوا، فكفاءة النظام **بتقل** مش بتزيد.',
    },
    optionNotes: {
      true: { en: 'Smaller q creates excessive context-switch overhead, hurting efficiency.', ar: 'لما `q` يصغر، الـ context switches تزيد والكفاءة تقل.' },
      false: { en: 'Correct (official key: F).', ar: 'صح (الإجابة الرسمية: F).' },
    },
    takeaway: { en: 'Smaller q → more context switches → LOWER system efficiency.', ar: 'الـ `q` أصغر ← context switches أكتر ← كفاءة أقل.' },
  },
  {
    id: 'c6-rr3-calc',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Scheduling calculation',
    concept: 'Round robin q = 3: waiting and turnaround of each process',
    difficulty: 'stretch',
    type: 'matrix',
    origin: 'historical',
    prompt: `Consider the following set of processes with their arrival times and burst times:
| Process | Arrival Time | Burst Time |
| P1 | 0 | 6 |
| P2 | 1 | 3 |
| P3 | 2 | 8 |
| P4 | 3 | 4 |
Assume the time quantum for Round Robin scheduling is 3 units. Calculate average waiting time and turnaround time for each process.`,
    columns: ['Process', 'Waiting Time', 'Turnaround Time'],
    rows: [
      { label: 'P1', cells: [mCell('w1', 9), mCell('t1', 15)] },
      { label: 'P2', cells: [mCell('w2', 2), mCell('t2', 5)] },
      { label: 'P3', cells: [mCell('w3', 11), mCell('t3', 19)] },
      { label: 'P4', cells: [mCell('w4', 12), mCell('t4', 16)] },
      { label: 'Average', cells: [mCell('wa', 8.5), mCell('ta', 13.75)] },
    ],
    alternateSolutions: [
      {
        w1: [{ num: 6, tol: 0.02 }],
        t1: [{ num: 12, tol: 0.02 }],
        wa: [{ num: 7.75, tol: 0.02 }],
        ta: [{ num: 13, tol: 0.02 }],
      },
    ],
    sourceRefs: [{ examId: 'final_2024', question: 'Q2.3a' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Gantt (`arrival-first` at `t = 3`): `P1 0–3 · P2 3–6 (done) · P3 6–9 · P4 9–12 · P1 12–15 (done) · P3 15–18 · P4 18–19 (done) · P3 19–21 (done)`. Turnaround (`F − A`): `P1 = 15, P2 = 5, P3 = 19, P4 = 16` → avg **13.75**. Waiting (`TAT − B`): `P1 = 9, P2 = 2, P3 = 11, P4 = 12` → avg **8.5**. Under `preempted-first` at `t = 3` (`P1` runs `9–12`, `P4` `12–15`), `P1` becomes `WT = 6, TAT = 12` and averages become `7.75` and `13` — both consistent tables are accepted atomically.',
      ar: 'الـ Gantt chart بقاعدة `arrival-first` عند `t = 3`: `P1 0–3 · P2 3–6 · P3 6–9 · P4 9–12 · P1 12–15 · P3 15–18 · P4 18–19 · P3 19–21`. الـ `TAT (F − A)`: `15, 5, 19, 16` (المتوسط **13.75**). الـ `WT (TAT − B)`: `9, 2, 11, 12` (المتوسط **8.5**). ولو مشيت بقاعدة `preempted-first` عند `t = 3` هتطلع `P1 = 6 / 12` والمتوسطات `7.75 / 13`. الحلين مقبولين طالما ماشي بقاعدة واحدة في الجدول كله.',
    },
    takeaway: { en: 'TAT = F − A; WT = F − (A + B); keep one consistent tie rule across the entire table.', ar: 'احسب `TAT = F − A` و `WT = F − (A + B)`، وامشي بقاعدة تعادل واحدة في الجدول كله.' },
  },
  {
    id: 'c6-calc-cs-overhead',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Context-switch overhead calculation',
    concept: 'RR (q = 2) and Nonpreemptive SJF turnaround times with CS = 1',
    difficulty: 'stretch',
    type: 'matrix',
    origin: 'historical',
    prompt: `Assume the following set of processes in the ready queue with their arrival and burst time:
| Process | CPU Burst | Arrival Time |
| P1 | 8 | 0 |
| P2 | 2 | 2 |
| P3 | 5 | 3 |
| P4 | 1 | 5 |
Draw a gannet chart to illustrate the execution sequence and calculate the turnaround time of each process and the average turnaround time, assuming a context-switch overhead of 1 unit of time, for the following scheduling schemes:
I. Round-Robin (RR) with quantum, q = 2
II. Nonpreemptive Shortest Job First (SJF)
Assume no context switch overhead for the first process.`,
    columns: ['Process', 'RR (q=2, CS=1) TAT', 'SJF (CS=1) TAT'],
    rows: [
      { label: 'P1', cells: [mCell('r1', 22), mCell('s1', 8)] },
      { label: 'P2', cells: [mCell('r2', 3), mCell('s2', 11)] },
      { label: 'P3', cells: [mCell('r3', 21), mCell('s3', 16)] },
      { label: 'P4', cells: [mCell('r4', 8), mCell('s4', 5)] },
      { label: 'Average', cells: [mCell('ra', 13.5), mCell('sa', 10)] },
    ],
    alternateSolutions: [
      // Preempted-first at t = 2 without self-CS (P1 runs 0-2, 2-4)
      {
        r1: [{ num: 21, tol: 0.02 }],
        r2: [{ num: 5, tol: 0.02 }],
        r3: [{ num: 20, tol: 0.02 }],
        r4: [{ num: 10, tol: 0.02 }],
        ra: [{ num: 14, tol: 0.02 }],
      },
      // Preempted-first at t = 2 with self-CS (CS 2-3 before P1 3-5)
      {
        r1: [{ num: 22, tol: 0.02 }],
        r2: [{ num: 6, tol: 0.02 }],
        r3: [{ num: 21, tol: 0.02 }],
        r4: [{ num: 11, tol: 0.02 }],
        ra: [{ num: 15, tol: 0.02 }],
      },
    ],
    sourceRefs: [{ examId: 'final_2016', question: 'Q7' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '**I. RR (`q = 2, CS = 1`, arrival-first):** `P1 0–2 | CS 2–3 | P2 3–5 | CS 5–6 | P1 6–8 | CS 8–9 | P3 9–11 | CS 11–12 | P4 12–13 | CS 13–14 | P1 14–16 | CS 16–17 | P3 17–19 | CS 19–20 | P1 20–22 | CS 22–23 | P3 23–24` (`8` switches, ends at `24`). Finish: `P1 = 22, P2 = 5, P3 = 24, P4 = 13` → **TAT (`F − A`)**: `22, 3, 21, 8`, **Avg = 13.5**. *(Preempted-first at `t = 2` gives `21, 5, 20, 10 → Avg 14`, also accepted atomically.)* **II. Nonpreemptive SJF (`CS = 1`):** `P1 0–8 | CS 8–9 | P4 9–10 | CS 10–11 | P2 11–13 | CS 13–14 | P3 14–19` (`3` switches, ends at `19`). Finish: `P1 = 8, P2 = 13, P3 = 19, P4 = 10` → **TAT**: `8, 11, 16, 5`, **Avg = 10**.',
      ar: '**أولًا: RR (`q = 2, CS = 1`، الواصل الجديد الأول):** `P1 0–2 | CS 2–3 | P2 3–5 | CS 5–6 | P1 6–8 | CS 8–9 | P3 9–11 | CS 11–12 | P4 12–13 | CS 13–14 | P1 14–16 | CS 16–17 | P3 17–19 | CS 19–20 | P1 20–22 | CS 22–23 | P3 23–24` (`8` context switches ← بيخلص عند `24`). الـ `TAT (F − A)`: `22, 3, 21, 8` والمتوسط **13.5**. **ثانيًا: nonpreemptive SJF (`CS = 1`):** `P1 0–8 | CS 8–9 | P4 9–10 | CS 10–11 | P2 11–13 | CS 13–14 | P3 14–19` (`3` context switches ← بيخلص عند `19`). الـ `TAT`: `8, 11, 16, 5` والمتوسط **10**.',
    },
    takeaway: { en: 'Insert 1-unit CS gaps between distinct processes (0 before P1): RR (8 switches) avg TAT 13.5 vs SJF (3 switches) avg TAT 10.', ar: 'حط `CS = 1` بين كل اتنين processes مختلفين (ومفيش CS قبل الأولى): متوسط الـ RR هو `13.5` والـ SJF هو `10`.' },
  },

  // ───────────────────── Lesson 4 · Multilevel queues and multiprocessors ─────────────────────
  {
    id: 'c6-mlq-starvation-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-multilevel',
    topic: 'Multilevel queue',
    concept: 'Fixed-priority MLQ can starve',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Multilevel queue CPU scheduling algorithm cannot suffer from starvation.',
    correct: false,
    sourceRefs: [
      { examId: 'final_2023', question: 'Q1.22' },
      { examId: 'final_nodate', question: 'Q1.22' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. With **fixed-priority** scheduling between the queues (serve all foreground, then background) there is a **possibility of starvation**: as long as foreground work keeps arriving, background processes never run. Time slicing between queues (e.g. 80% / 20%) avoids it.',
      ar: 'غلط. لو الـ scheduling بين الـ queues بـ **fixed priority** (الـ foreground كلها قبل الـ background) فيه **احتمال starvation**: طول ما فيه foreground processes بتوصل، الـ background مش هتشتغل. والـ time slicing بين الـ queues (زي 80% / 20%) بيحل المشكلة.',
    },
    optionNotes: {
      true: { en: 'Fixed priority between queues can starve the lower queues.', ar: 'الـ fixed priority بين الـ queues ممكن يعمل starvation للـ queues الأقل أولوية.' },
      false: { en: 'Correct.', ar: 'صح.' },
    },
    takeaway: { en: 'MLQ with fixed priority → possible starvation.', ar: 'الـ MLQ بـ fixed priority ممكن يحصل فيه starvation.' },
  },
  {
    id: 'c6-mlq-reason',
    chapterId: 'chapter-6',
    sectionId: 'c6-multilevel',
    topic: 'Multilevel queue',
    concept: 'Why use a multilevel queue',
    difficulty: 'stretch',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is one reason to use a multilevel queue over a single queue for CPU scheduling?',
    options: [
      { id: 'a', text: 'It allows processes to be grouped by priority, memory size, or other attributes' },
      { id: 'b', text: 'It allows processes to move between queues based on their changing characteristics' },
      { id: 'c', text: 'It allows processes to have different time quanta for round-robin scheduling' },
      { id: 'd', text: 'It allows different scheduling algorithms to be used for different queues' },
    ],
    correct: 'd',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.44' },
      { examId: 'final_nodate', question: 'Q2.44', note: 'The scanned copy circles (a).' },
    ],
    answerStatus: 'needs-review',
    unscored: true,
    explanation: {
      en: 'Two options describe a multilevel queue correctly. The lecture stresses (d): “each queue has its own scheduling algorithm — foreground RR, background FCFS.” The textbook definition supports (a): processes are permanently assigned to a queue “based on some property of the process, such as memory size, process priority, or process type” — and the scanned copy marks (a). (b) describes the multilevel **feedback** queue. Because two answers are defensible the item is shown for review and not scored; (d) is the reason the lecture highlights.',
      ar: 'فيه اختيارين بيوصفوا الـ multilevel queue صح. المحاضرة بتركز على (d): كل queue ليها scheduling algorithm خاص بيها (الـ foreground بـ RR والـ background بـ FCFS). وتعريف الكتاب بيدعم (a): الـ processes بتتقسم بشكل ثابت على queues حسب حاجات زي حجم الـ memory أو الـ priority أو نوع الـ process، والنسخة المتصورة معلّمة (a). أما (b) فده وصف الـ multilevel **feedback** queue. وعشان فيه إجابتين مقنعتين، السؤال معروض للمراجعة ومش محسوب، و (d) هو السبب اللي المحاضرة بتركز عليه.',
    },
    optionNotes: {
      a: { en: 'Also true of a multilevel queue (textbook wording; marked on the scan).', ar: 'صح برضه عن الـ multilevel queue (تعريف الكتاب ومتعلّم على النسخة المتصورة).' },
      b: { en: 'Moving between queues = multilevel feedback queue.', ar: 'التنقل بين الـ queues خاص بالـ multilevel feedback queue.' },
      d: { en: 'The reason the lecture states.', ar: 'السبب اللي المحاضرة بتركز عليه.' },
    },
    takeaway: { en: 'MLQ: fixed queues, each with its own algorithm. Moving between queues = MLFQ.', ar: 'في الـ MLQ كل process ثابتة في queue، وكل queue ليها algorithm. أما التنقل بين الـ queues فده MLFQ.' },
  },
  {
    id: 'c6-mlfq-fill',
    chapterId: 'chapter-6',
    sectionId: 'c6-multilevel',
    topic: 'Multilevel feedback queue',
    concept: 'Processes move between queues',
    difficulty: 'core',
    type: 'fill',
    origin: 'historical',
    prompt: 'The {{1}} scheduling algorithm allows a process to move between queues.',
    blanks: [
      {
        id: 'b1',
        label: 'Blank 1',
        accepted: ['multilevel feedback queue', 'multi-level feedback queue', 'multilevel feedback', 'mlfq', 'multilevel feedback queue scheduling', 'multi level feedback queue'],
      },
    ],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q1.13' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The **multilevel feedback queue**: “a process can move between the various queues; aging can be implemented this way.” In a plain multilevel queue a process is permanently assigned to one queue.',
      ar: '**الـ multilevel feedback queue (MLFQ)** بتسمح للـ process إنها تتنقل بين الـ queues، وبنقدر نعمل بيها aging كمان. أما في الـ multilevel queue العادية فالـ process بتفضل في queue واحدة على طول.',
    },
    takeaway: { en: 'Moves between queues → multilevel feedback queue.', ar: 'التحرك بين الـ queues بيتم في الـ multilevel feedback queue (MLFQ).' },
  },
  {
    id: 'c6-multiprocessor-challenge',
    chapterId: 'chapter-6',
    sectionId: 'c6-multilevel',
    topic: 'Multiple-processor scheduling',
    concept: 'Load balancing',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'What is one challenge of scheduling processes in a multiprocessor system?',
    options: [
      { id: 'a', text: 'Load balancing' },
      { id: 'b', text: 'Processor affinity' },
      { id: 'c', text: 'Cache coherence' },
      { id: 'd', text: 'Synchronization' },
    ],
    correct: 'a',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.45' },
      { examId: 'final_nodate', question: 'Q2.45' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'With several CPUs the scheduler must keep the workload **evenly distributed** — **load balancing** (push and pull migration), needed when each CPU has its own private ready queue. Processor affinity is the tendency to keep a process on the same CPU (often a goal that load balancing must respect); cache coherence and synchronization are hardware / concurrency issues rather than scheduling challenges. The scan marks (a).',
      ar: 'لما يبقى فيه أكتر من CPU، الـ scheduler لازم يوزّع الشغل عليهم بالتساوي، وده **الـ load balancing** (عن طريق push و pull migration). وبنحتاجه لما كل CPU يبقى ليه ready queue خاصة بيه. أما الـ processor affinity فمعناها نحاول نسيب الـ process على نفس الـ CPU، والـ cache coherence والـ synchronization مواضيع تانية مش scheduling. الإجابة (a).',
    },
    optionNotes: {
      b: { en: 'Affinity is a property the scheduler tries to keep, not the main challenge.', ar: 'الـ affinity خاصية الـ scheduler بيحاول يحافظ عليها، مش التحدي الأساسي.' },
    },
    takeaway: { en: 'Multiprocessor scheduling challenge → load balancing.', ar: 'التحدي الأساسي في الـ multiprocessor scheduling هو الـ load balancing.' },
  },
  {
    id: 'c6-mlfq-move-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-multilevel',
    topic: 'Multilevel feedback queue',
    concept: 'MLFQ allows moving between queues',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'The multilevel feedback queue scheduling algorithm allows a process to move between queues.',
    correct: true,
    sourceRefs: [
      { examId: 'final_2017', question: 'Q1.9' },
      { examId: 'final_2019_fall', question: 'Q1.10', note: 'Official typed professor key: (T).' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'True. Unlike plain multilevel queue (where processes remain permanently in one queue), **multilevel feedback queue (MLFQ)** allows a process to move between queues — enabling demotion of CPU-bound jobs and **aging** promotion of waiting jobs.',
      ar: 'صح. الـ `MLQ` العادية الـ processes ثابتة فيها، أما الـ **MLFQ** فالـ process ممكن تتنقل بين الـ queues (وبكده نقدر نعمل aging).',
    },
    optionNotes: {
      true: { en: 'Correct (official key: T).', ar: 'صح (الإجابة الرسمية: T).' },
      false: { en: 'Moving between queues is the defining feature of MLFQ.', ar: 'التنقل بين الـ queues هو أهم ميزة في الـ MLFQ.' },
    },
    takeaway: { en: 'MLQ = permanent queues · MLFQ = processes move between queues.', ar: 'الـ MLQ ثابتة في queue · الـ MLFQ بتتنقل بين الـ queues.' },
  },
  {
    id: 'c6-mlq-quantum-sizes-essay',
    chapterId: 'chapter-6',
    sectionId: 'c6-multilevel',
    topic: 'Multilevel queues',
    concept: 'Advantage of different time-quantum sizes across levels',
    difficulty: 'stretch',
    type: 'short',
    origin: 'historical',
    prompt: 'What advantage is there in having different time-quantum sizes at different levels of a multilevel queuing system?',
    modelAnswer:
      '- **Higher-priority queues (smaller quantum):** Processes needing **frequent servicing** — such as **interactive / I/O-bound** processes — get a **smaller time quantum** so they cycle quickly and achieve **fast response time**.\n- **Lower-priority queues (larger quantum):** Processes that do not need frequent servicing — such as long **CPU-bound / batch** processes — get a **larger time quantum**, executing longer bursts with **fewer context switches** and higher CPU efficiency.',
    rubric: [
      {
        id: 'mlq-q-small',
        required: true,
        label: { en: 'Interactive / frequent-service / higher queues use a smaller quantum for fast response', ar: 'الـ queues اللي فوق (interactive) بتاخد quantum أصغر عشان الرد يبقى أسرع' },
        allOf: [
          ['small*', 'short*', 'less'],
          ['interactive', 'frequent*', 'i o', 'high*', 'response', 'foreground'],
        ],
      },
      {
        id: 'mlq-q-large',
        required: true,
        label: { en: 'CPU-bound / batch / lower queues use a larger quantum for fewer context switches / higher efficiency', ar: 'الـ queues اللي تحت (CPU-bound / batch) بتاخد quantum أكبر عشان الـ context switches تقل' },
        allOf: [
          ['larg*', 'long*', 'big*', 'fcfs'],
          ['cpu bound', 'batch', 'low*', 'background', 'context switch*', 'overhead', 'efficien*', 'less frequent*', 'infrequent*'],
        ],
      },
    ],
    keywordGroups: [
      { label: 'smaller quantum for interactive / fast response', patterns: ['small', 'short', 'interactive', 'response'] },
      { label: 'larger quantum for CPU-bound / fewer context switches', patterns: ['large', 'long', 'batch', 'context switch', 'overhead'] },
    ],
    passRatio: 1,
    sourceRefs: [{ examId: 'final_2016', question: 'Q5' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Write two crisp points for full marks: (1) **Higher queues get a smaller quantum** for **interactive / I/O-bound** processes needing frequent service → **fast response time**; (2) **Lower queues get a larger quantum** for **CPU-bound / batch** processes → **fewer context switches (less overhead)** and better CPU efficiency.',
      ar: 'عشان الدرجة الكاملة اكتب نقطتين: (1) **الـ queues اللي فوق بتاخد quantum أصغر** للـ **interactive / I/O-bound** processes عشان الـ **response time** يبقى سريع. (2) **الـ queues اللي تحت بتاخد quantum أكبر** للـ processes الطويلة (**CPU-bound / batch**) عشان نقلل الـ **context-switch overhead** والكفاءة تزيد.',
    },
    takeaway: { en: 'Smaller q at top (interactive → fast response) · Larger q at bottom (batch → fewer context switches).', ar: 'الـ `q` أصغر فوق (رد سريع للـ interactive) · الـ `q` أكبر تحت (context switches أقل للطويلة).' },
  },

  // ───────────────────── Lesson 5 · Evaluation and multi-algorithm calculations ─────────────────────
  {
    id: 'c6-evaluation-essay',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Algorithm evaluation',
    concept: 'Four evaluation methods with pros and cons',
    difficulty: 'stretch',
    type: 'short',
    origin: 'historical',
    prompt:
      'Selecting a CPU scheduling algorithm for a particular OS can be difficult. Briefly describe the different evaluation methods to select the suitable algorithm and show the advantages and disadvantages of using each method.',
    modelAnswer:
      'First define the selection criteria, then evaluate candidate algorithms using four methods:\n1. **Deterministic modeling (analytic evaluation):** Computes exact performance on one predetermined workload. *Pro:* Simple, fast, exact comparable numbers. *Con:* Requires exact input and applies **only to that specific workload**.\n2. **Queueing models:** Models arrivals and CPU/I/O bursts probabilistically as a network of servers (using Little’s formula `n = λ × W`). *Pro:* Compares algorithms mathematically without coding or running them. *Con:* Only **approximations**; realistic distributions are hard to analyze.\n3. **Simulation:** Programs a system model (data structures + clock variable) driven by random distributions or **trace tapes**. *Pro:* **More accurate** than queueing; trace tapes compare on identical real inputs. *Con:* **Expensive** in compute time and trace storage, and still only a model.\n4. **Implementation:** Codes the scheduler into a real OS and measures live performance. *Pro:* The **only completely accurate** method. *Con:* **High cost and high risk** (coding, user reactions) and the environment keeps changing.',
    rubric: [
      {
        id: 'eval-deterministic',
        required: true,
        label: { en: 'Deterministic modeling (fixed workload; simple/fast vs specific workload only)', ar: 'الـ Deterministic modeling (workload ثابتة، بسيطة وسريعة بس نتيجتها للحالة دي بس)' },
        allOf: [['deterministic', 'analytic'], ['workload', 'predetermined', 'simple', 'fast', 'exact', 'specific', 'only']],
      },
      {
        id: 'eval-queueing',
        required: true,
        label: { en: 'Queueing models (probabilistic / Little’s formula; math comparison vs approximations)', ar: 'الـ Queueing models (احتمالات / قانون Little، من غير تشغيل بس تقريبية)' },
        allOf: [['queueing', 'queuing', 'little', 'queue model*'], ['probabil*', 'server*', 'little', 'approximat*', 'exponential', 'without running', 'math*']],
      },
      {
        id: 'eval-simulation',
        required: true,
        label: { en: 'Simulation (programmed model / trace tapes; more accurate vs expensive/slow)', ar: 'الـ Simulation (برنامج بيقلّد النظام / trace tapes، أدق بس مكلفة وبطيئة)' },
        allOf: [['simulation*', 'simulat*'], ['model*', 'clock', 'trace*', 'random', 'accurate', 'expensive', 'storage', 'slow']],
      },
      {
        id: 'eval-implementation',
        required: true,
        label: { en: 'Implementation (real OS; only completely accurate vs high cost/risk/changing env)', ar: 'الـ Implementation (نظام حقيقي، الوحيدة الدقيقة تمامًا بس غالية وفيها مخاطرة)' },
        allOf: [['implementation', 'implement*', 'real os', 'real system'], ['accurate', 'completely', 'cost', 'risk', 'environment', 'real']],
      },
      {
        id: 'eval-pros-cons',
        required: true,
        label: { en: 'States both advantages and disadvantages across methods', ar: 'اكتب المميزات والعيوب بوضوح' },
        allOf: [
          ['simple', 'fast', 'exact', 'accurate', 'advantage*', 'pro'],
          ['expensive', 'cost', 'risk', 'only', 'approximat*', 'disadvantage*', 'con', 'limitation*', 'slow'],
        ],
      },
    ],
    keywordGroups: [
      { label: 'deterministic modeling', patterns: ['deterministic', 'analytic'] },
      { label: 'queueing models', patterns: ['queueing', 'queuing', 'little', 'queue model', 'probabilistic'] },
      { label: 'simulation', patterns: ['simulation', 'simulate', 'trace'] },
      { label: 'implementation', patterns: ['implementation', 'implement', 'real system', 'real os'] },
      { label: 'advantages (simple/fast/accurate)', patterns: ['simple', 'fast', 'accurate', 'exact'] },
      { label: 'disadvantages (specific/expensive/risk)', patterns: ['expensive', 'cost', 'risk', 'only for', 'specific', 'approximation', 'time consuming'] },
    ],
    passRatio: 1,
    sourceRefs: [
      { examId: 'final_2024', question: 'Q2.1' },
      { examId: 'final_nodate2', question: 'Q7', note: 'Final 2018 Q7 prints “Describe briefly …” instead of “Briefly describe …”; otherwise identical.' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Open by defining selection criteria, then cover all **four** methods with a concise pro and con each: **Deterministic modeling** (simple/fast/exact; applies only to that workload), **Queueing models** (no coding, Little’s `n = λ × W`; approximations only), **Simulation** (more accurate, trace tapes; expensive compute & storage), **Implementation** (only completely accurate method; high cost/risk, shifting environment).',
      ar: 'ابدأ بمعايير الاختيار، وبعدين اكتب **الطرق الأربعة** ومع كل واحدة ميزة وعيب: **Deterministic modeling** (بسيطة وسريعة ودقيقة، بس للـ workload دي بس)، **Queueing models** (من غير برمجة وبقانون Little `n = λW`، بس تقريبية)، **Simulation** (أدق مع `trace tapes`، بس مكلفة وبطيئة)، **Implementation** (الوحيدة الدقيقة 100%، بس غالية وفيها مخاطرة والبيئة بتتغير).',
    },
    takeaway: { en: 'Define criteria → Deterministic · Queueing · Simulation · Implementation (pro + con each).', ar: 'حدد المعايير ← Deterministic · Queueing · Simulation · Implementation (ميزة وعيب لكل طريقة).' },
  },
  {
    id: 'c6-b-gantt',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: 'Four Gantt charts on one workload (Final 2018 Q6a)',
    difficulty: 'stretch',
    type: 'gantt-build',
    origin: 'historical',
    prompt: undatedBStem,
    charts: [
      {
        id: 'fcfs',
        label: '1 · FCFS',
        algorithm: 'fcfs',
        processes: [
          { id: 'P1', arrival: 0, burst: 10, priority: 2 },
          { id: 'P2', arrival: 1, burst: 29, priority: 3 },
          { id: 'P3', arrival: 2, burst: 3, priority: 4 },
          { id: 'P4', arrival: 3, burst: 7, priority: 3 },
          { id: 'P5', arrival: 4, burst: 12, priority: 1 },
        ],
      },
      {
        id: 'srtf',
        label: '2 · Preemptive SJF (SRTF)',
        algorithm: 'srtf',
        processes: [
          { id: 'P1', arrival: 0, burst: 10, priority: 2 },
          { id: 'P2', arrival: 1, burst: 29, priority: 3 },
          { id: 'P3', arrival: 2, burst: 3, priority: 4 },
          { id: 'P4', arrival: 3, burst: 7, priority: 3 },
          { id: 'P5', arrival: 4, burst: 12, priority: 1 },
        ],
      },
      {
        id: 'priority',
        label: '3 · Non-preemptive Priority',
        algorithm: 'priority',
        processes: [
          { id: 'P1', arrival: 0, burst: 10, priority: 2 },
          { id: 'P2', arrival: 1, burst: 29, priority: 3 },
          { id: 'P3', arrival: 2, burst: 3, priority: 4 },
          { id: 'P4', arrival: 3, burst: 7, priority: 3 },
          { id: 'P5', arrival: 4, burst: 12, priority: 1 },
        ],
      },
      {
        id: 'rr',
        label: '4 · Round Robin (q = 3)',
        algorithm: 'rr',
        quantum: 3,
        acceptBothRrTies: true,
        processes: [
          { id: 'P1', arrival: 0, burst: 10, priority: 2 },
          { id: 'P2', arrival: 1, burst: 29, priority: 3 },
          { id: 'P3', arrival: 2, burst: 3, priority: 4 },
          { id: 'P4', arrival: 3, burst: 7, priority: 3 },
          { id: 'P5', arrival: 4, burst: 12, priority: 1 },
        ],
      },
    ],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q6a' }],
    answerStatus: 'independently-verified',
    explanation: undatedBSolution,
    takeaway: { en: 'Build each chart with every boundary time; P3 preempts P1 at t = 2 in SRTF.', ar: 'ارسم كل Gantt chart بأوقاته بالظبط. وفي الـ SRTF، P3 بتقطع P1 عند t = 2.' },
  },
  {
    id: 'c6-b-turnaround',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: 'Turnaround time of each process, four algorithms',
    difficulty: 'stretch',
    type: 'matrix',
    origin: 'historical',
    prompt: `${undatedBStem}
b. What is the turnaround time of each process for each of the scheduling algorithms in part a?`,
    columns: ['Process', 'FCFS', 'Preemptive SJF', 'Priority', 'RR (q=3)'],
    rows: [
      { label: 'P1', cells: [mCell('f1', 10), mCell('s1', 20), mCell('p1', 10), mCell('r1', 35)] },
      { label: 'P2', cells: [mCell('f2', 38), mCell('s2', 60), mCell('p2', 50), mCell('r2', 60)] },
      { label: 'P3', cells: [mCell('f3', 40), mCell('s3', 3), mCell('p3', 59), mCell('r3', 7)] },
      { label: 'P4', cells: [mCell('f4', 46), mCell('s4', 9), mCell('p4', 55), mCell('r4', 31)] },
      { label: 'P5', cells: [mCell('f5', 57), mCell('s5', 28), mCell('p5', 18), mCell('r5', 40)] },
      { label: 'Average', cells: [mCell('fa', 38.2), mCell('sa', 24), mCell('pa', 38.4), mCell('ra', 34.6)] },
    ],
    alternateSolutions: [
      {
        r1: [{ num: 34, tol: 0.02 }],
        r4: [{ num: 32, tol: 0.02 }],
      },
    ],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q6b' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: `Turnaround = finish − arrival, from the four charts of part a. FCFS: 10, 38, 40, 46, 57 → avg 38.2. Preemptive SJF: 20, 60, 3, 9, 28 → avg **24**. Priority: 10, 50, 59, 55, 18 → avg 38.4. RR q = 3: 35, 60, 7, 31, 40 → avg 34.6 (P1 and P4 become 34 and 32 under preempted-first at t = 3; average stays 34.6). ${undatedBSolution.en}`,
      ar: `الـ Turnaround (\`finish − arrival\`) من الـ 4 charts: FCFS: 10، 38، 40، 46، 57 (المتوسط 38.2). Preemptive SJF: 20، 60، 3، 9، 28 (المتوسط **24**). Priority: 10، 50، 59، 55، 18 (المتوسط 38.4). RR (q = 3): 35، 60، 7، 31، 40 (المتوسط 34.6، ولو preempted-first عند t = 3 تبقى P1 و P4 بـ 34 و 32 والمتوسط زي ما هو 34.6). ${undatedBSolution.ar}`,
    },
    takeaway: { en: 'Turnaround = finish − arrival, for every process and every algorithm.', ar: 'نفس القاعدة لكل process وكل algorithm: `Turnaround = finish − arrival`.' },
  },
  {
    id: 'c6-b-waiting',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: 'Waiting time of each process, four algorithms',
    difficulty: 'stretch',
    type: 'matrix',
    origin: 'historical',
    prompt: `${undatedBStem}
c. What is the waiting time of each process for each of the scheduling algorithms in part a?`,
    columns: ['Process', 'FCFS', 'Preemptive SJF', 'Priority', 'RR (q=3)'],
    rows: [
      { label: 'P1', cells: [mCell('f1', 0), mCell('s1', 10), mCell('p1', 0), mCell('r1', 25)] },
      { label: 'P2', cells: [mCell('f2', 9), mCell('s2', 31), mCell('p2', 21), mCell('r2', 31)] },
      { label: 'P3', cells: [mCell('f3', 37), mCell('s3', 0), mCell('p3', 56), mCell('r3', 4)] },
      { label: 'P4', cells: [mCell('f4', 39), mCell('s4', 2), mCell('p4', 48), mCell('r4', 24)] },
      { label: 'P5', cells: [mCell('f5', 45), mCell('s5', 16), mCell('p5', 6), mCell('r5', 28)] },
      { label: 'Average', cells: [mCell('fa', 26), mCell('sa', 11.8), mCell('pa', 26.2), mCell('ra', 22.4)] },
    ],
    alternateSolutions: [
      {
        r1: [{ num: 24, tol: 0.02 }],
        r4: [{ num: 25, tol: 0.02 }],
      },
    ],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q6c' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Waiting = turnaround − burst. FCFS: 0, 9, 37, 39, 45 → avg 26. Preemptive SJF: 10, 31, 0, 2, 16 → avg **11.8**. Priority: 0, 21, 56, 48, 6 → avg 26.2. RR q = 3: 25, 31, 4, 24, 28 → avg 22.4 (24 and 25 for P1 and P4 under preempted-first at t = 3; same average).',
      ar: 'الـ Waiting (`turnaround − burst`): FCFS: 0، 9، 37، 39، 45 (المتوسط 26). Preemptive SJF: 10، 31، 0، 2، 16 (المتوسط **11.8**). Priority: 0، 21، 56، 48، 6 (المتوسط 26.2). RR (q = 3): 25، 31، 4، 24، 28 (المتوسط 22.4، ولو preempted-first تبقى P1 و P4 بـ 24 و 25 والمتوسط زي ما هو).',
    },
    takeaway: { en: 'Waiting = turnaround − burst.', ar: 'دايمًا `Waiting = turnaround − burst`.' },
  },
  {
    id: 'c6-b-minimum',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: 'Which algorithm minimizes the averages',
    difficulty: 'core',
    type: 'fill',
    origin: 'historical',
    prompt: `${undatedBStem}
d. Highlight the algorithm results in the minimum average turnaround time and the algorithm results in the minimum average waiting time.`,
    blanks: [
      {
        id: 'b1',
        label: 'Minimum average turnaround',
        accepted: ['preemptive sjf', 'srtf', 'sjf preemptive', 'preemptive shortest job first', 'shortest remaining time first', 'shortest-remaining-time-first', 'shortest remaining time'],
      },
      {
        id: 'b2',
        label: 'Minimum average waiting',
        accepted: ['preemptive sjf', 'srtf', 'sjf preemptive', 'preemptive shortest job first', 'shortest remaining time first', 'shortest-remaining-time-first', 'shortest remaining time'],
      },
    ],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q6d' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '**Preemptive SJF** wins both: average turnaround 24 (vs FCFS 38.2, priority 38.4, RR 34.6) and average waiting 11.8 (vs 26, 26.2, 22.4). For one workload the two minima always come from the same algorithm, because waiting = turnaround − burst and the bursts do not change.',
      ar: 'الـ **Preemptive SJF (SRTF)** كسبان في الاتنين: أقل متوسط turnaround = 24 وأقل متوسط waiting = 11.8. وطالما نفس الـ workload، اللي عنده أقل واحد فيهم دايمًا عنده أقل التاني.',
    },
    takeaway: { en: 'Same workload: minimum average turnaround ⇔ minimum average waiting.', ar: 'لنفس الـ workload: أقل متوسط turnaround ⇔ أقل متوسط waiting.' },
  },
  {
    id: 'c6-calc-5proc-4algos',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: '5-process arrival table: FCFS, Nonpreemptive SJF, SRTF, RR (q = 2)',
    difficulty: 'stretch',
    type: 'matrix',
    origin: 'historical',
    prompt: `The following 5 processes arrive in the ready queue at different time and have CPU burst times as shown. Fill the entries of the shown table with waiting time and turnaround time for each indicated scheduling policy for each process. (You must to draw a Gantt chart for each scheduling policy).
| Process | CPU Burst | Arrival Time |
| P1 | 3 | 4 |
| P2 | 4 | 1 |
| P3 | 9 | 3 |
| P4 | 9 | 2 |
| P5 | 7 | 0 |`,
    columns: ['Process', 'FCFS WT', 'FCFS TAT', 'SJF WT', 'SJF TAT', 'SRTF WT', 'SRTF TAT', 'RR(2) WT', 'RR(2) TAT'],
    rows: [
      { label: 'P1', cells: [mCell('fw1', 25), mCell('ft1', 28), mCell('sw1', 3), mCell('st1', 6), mCell('pw1', 1), mCell('pt1', 4), mCell('rw1', 14), mCell('rt1', 17)] },
      { label: 'P2', cells: [mCell('fw2', 6), mCell('ft2', 10), mCell('sw2', 9), mCell('st2', 13), mCell('pw2', 0), mCell('pt2', 4), mCell('rw2', 9), mCell('rt2', 13)] },
      { label: 'P3', cells: [mCell('fw3', 17), mCell('ft3', 26), mCell('sw3', 20), mCell('st3', 29), mCell('pw3', 20), mCell('pt3', 29), mCell('rw3', 20), mCell('rt3', 29)] },
      { label: 'P4', cells: [mCell('fw4', 9), mCell('ft4', 18), mCell('sw4', 12), mCell('st4', 21), mCell('pw4', 12), mCell('pt4', 21), mCell('rw4', 20), mCell('rt4', 29)] },
      { label: 'P5', cells: [mCell('fw5', 0), mCell('ft5', 7), mCell('sw5', 0), mCell('st5', 7), mCell('pw5', 7), mCell('pt5', 14), mCell('rw5', 17), mCell('rt5', 24)] },
      { label: 'Average', cells: [mCell('fwa', 11.4), mCell('fta', 17.8), mCell('swa', 8.8), mCell('sta', 15.2), mCell('pwa', 8), mCell('pta', 14.4), mCell('rwa', 16), mCell('rta', 22.4)] },
    ],
    alternateSolutions: [
      // Preempted-first RR tie rule at t=2 and t=4
      {
        rw2: [{ num: 7, tol: 0.02 }],
        rt2: [{ num: 11, tol: 0.02 }],
        rw5: [{ num: 15, tol: 0.02 }],
        rt5: [{ num: 22, tol: 0.02 }],
        rwa: [{ num: 15.2, tol: 0.02 }],
        rta: [{ num: 21.6, tol: 0.02 }],
      },
    ],
    sourceRefs: [
      { examId: 'final_2015', question: 'Q4' },
      { examId: 'final_2017', question: 'Q5' },
      { examId: 'final_2019_spring', question: 'Q6', note: 'Official typed professor key (9 marks); all 48 cells match arrival-first simulation 100%.' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: '**1. FCFS:** `P5 0–7 | P2 7–11 | P4 11–20 | P3 20–29 | P1 29–32` → Avg WT **11.4**, Avg TAT **17.8**.\n**2. Nonpreemptive SJF:** `P5 0–7 | P1 7–10 | P2 10–14 | P4 14–23 | P3 23–32` (`P4` beats `P3` on burst-9 tie via earlier arrival `2 < 3`) → Avg WT **8.8**, Avg TAT **15.2**.\n**3. Preemptive SJF (SRTF):** `P5 0–1 | P2 1–5 | P1 5–8 | P5 8–14 | P4 14–23 | P3 23–32` → Avg WT **8**, Avg TAT **14.4**.\n**4. RR (`q = 2`, arrival-first — official key):** `P5 0–2 | P2 2–4 | P4 4–6 | P5 6–8 | P3 8–10 | P1 10–12 | P2 12–14 | P4 14–16 | P5 16–18 | P3 18–20 | P1 20–21 | P4 21–23 | P5 23–24 | P3 24–26 | P4 26–28 | P3 28–30 | P4 30–31 | P3 31–32` → Avg WT **16**, Avg TAT **22.4** *(preempted-first gives `15.2 / 21.6`, also accepted atomically)* .',
      ar: '**1. FCFS:** `P5 0–7 | P2 7–11 | P4 11–20 | P3 20–29 | P1 29–32` ← متوسط WT **11.4** و TAT **17.8**.\n**2. Nonpreemptive SJF:** `P5 0–7 | P1 7–10 | P2 10–14 | P4 14–23 | P3 23–32` (فيه تعادل عند 9، و `P4` الأول لأنها وصلت قبل `P3`) ← متوسط WT **8.8** و TAT **15.2**.\n**3. SRTF:** `P5 0–1 | P2 1–5 | P1 5–8 | P5 8–14 | P4 14–23 | P3 23–32` ← متوسط WT **8** و TAT **14.4**.\n**4. RR (`q = 2`، المفتاح الرسمي بقاعدة arrival-first):** متوسط WT **16** و TAT **22.4** (وحل `preempted-first` مقبول برضه، ومتوسطه `15.2 / 21.6`).',
    },
    takeaway: { en: 'Always check arrival order first: P5 starts at t = 0, not P1! Official RR convention is arrival-first.', ar: 'بص على أوقات الوصول الأول: `P5` هي اللي بتبدأ عند `t = 0` مش `P1`! والقاعدة الرسمية في الـ RR هي `arrival-first`.' },
  },
  {
    id: 'c6-calc-5proc-t0-4algos',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: '5 processes arriving at t = 0 in order P3, P5, P1, P4, P2 (FCFS, SJF, Priority, RR q = 2)',
    difficulty: 'stretch',
    type: 'matrix',
    origin: 'historical',
    prompt: `Consider the following set of processes, with the length of the CPU burst given in milliseconds:
| Process | Burst Time | Priority |
| P1 | 2 | 2 |
| P2 | 1 | 1 |
| P3 | 8 | 4 |
| P4 | 4 | 2 |
| P5 | 5 | 3 |
The processes are assumed to have arrived in the order P3, P5, P1, P4, P2, all at time 0.
a. Draw four Gantt charts that illustrate the execution of these processes using the following scheduling algorithms: FCFS, SJF, priority (a smallest priority number implies a higher priority), and RR (quantum = 2).
b. What is the turnaround time of each process for each of the scheduling algorithms in part a?
c. What is the waiting time of each process for each of these scheduling algorithms?
d. Which of the algorithms results in the minimum average waiting time (over all processes)?`,
    columns: ['Process', 'FCFS WT', 'FCFS TAT', 'SJF WT', 'SJF TAT', 'Prio WT', 'Prio TAT', 'RR(2) WT', 'RR(2) TAT'],
    rows: [
      { label: 'P1', cells: [mCell('fw1', 13), mCell('ft1', 15), mCell('sw1', 1), mCell('st1', 3), mCell('pw1', 1), mCell('pt1', 3), mCell('rw1', 4), mCell('rt1', 6)] },
      { label: 'P2', cells: [mCell('fw2', 19), mCell('ft2', 20), mCell('sw2', 0), mCell('st2', 1), mCell('pw2', 0), mCell('pt2', 1), mCell('rw2', 8), mCell('rt2', 9)] },
      { label: 'P3', cells: [mCell('fw3', 0), mCell('ft3', 8), mCell('sw3', 12), mCell('st3', 20), mCell('pw3', 12), mCell('pt3', 20), mCell('rw3', 12), mCell('rt3', 20)] },
      { label: 'P4', cells: [mCell('fw4', 15), mCell('ft4', 19), mCell('sw4', 3), mCell('st4', 7), mCell('pw4', 3), mCell('pt4', 7), mCell('rw4', 11), mCell('rt4', 15)] },
      { label: 'P5', cells: [mCell('fw5', 8), mCell('ft5', 13), mCell('sw5', 7), mCell('st5', 12), mCell('pw5', 7), mCell('pt5', 12), mCell('rw5', 13), mCell('rt5', 18)] },
      { label: 'Average', cells: [mCell('fwa', 11), mCell('fta', 15), mCell('swa', 4.6), mCell('sta', 8.6), mCell('pwa', 4.6), mCell('pta', 8.6), mCell('rwa', 9.6), mCell('rta', 13.6)] },
    ],
    sourceRefs: [
      { examId: 'final_2019_fall', question: 'Q6', note: 'Official typed professor key (8 marks); all 48 cells match exact simulation 100%, with SJF & Priority tied for minimum average waiting time (4.6 ms).' },
    ],
    answerStatus: 'official-key',
    explanation: {
      en: 'Arrival order at `t = 0` is **`P3, P5, P1, P4, P2`** (NOT `P1..P5`!).\n**1. FCFS:** `P3 0–8 | P5 8–13 | P1 13–15 | P4 15–19 | P2 19–20` → Avg WT **11**, Avg TAT **15**.\n**2. SJF:** `P2 0–1 | P1 1–3 | P4 3–7 | P5 7–12 | P3 12–20` → Avg WT **4.6**, Avg TAT **8.6**.\n**3. Priority (smallest # = highest):** `P1` and `P4` tie at priority `2`; broken by arrival order (`P1` arrives before `P4`) → `P2 0–1 | P1 1–3 | P4 3–7 | P5 7–12 | P3 12–20` (identical to SJF!) → Avg WT **4.6**, Avg TAT **8.6**.\n**4. RR (`q = 2`):** `P3 0–2 | P5 2–4 | P1 4–6 | P4 6–8 | P2 8–9 | P3 9–11 | P5 11–13 | P4 13–15 | P3 15–17 | P5 17–18 | P3 18–20` → Avg WT **9.6**, Avg TAT **13.6**.\n**Part d (minimum avg waiting time):** **Tie between SJF and Priority (both `4.6 ms`)**.',
      ar: 'ترتيب الوصول عند `t = 0` هو **`P3, P5, P1, P4, P2`** (مش `P1..P5`!).\n**1. FCFS:** `P3 0–8 | P5 8–13 | P1 13–15 | P4 15–19 | P2 19–20` ← متوسط WT **11** و TAT **15**.\n**2. SJF:** `P2 0–1 | P1 1–3 | P4 3–7 | P5 7–12 | P3 12–20` ← متوسط WT **4.6** و TAT **8.6**.\n**3. Priority:** `P1` و `P4` متعادلين عند priority `2`، فبنمشي بترتيب الوصول (`P1` قبل `P4`)، ويطلع زي الـ SJF بالظبط ← متوسط WT **4.6** و TAT **8.6**.\n**4. RR (`q = 2`):** `P3 0–2 | P5 2–4 | P1 4–6 | P4 6–8 | P2 8–9 | P3 9–11 | P5 11–13 | P4 13–15 | P3 15–17 | P5 17–18 | P3 18–20` ← متوسط WT **9.6** و TAT **13.6**.\n**الجزء (d):** **تعادل بين SJF و Priority (الاتنين `4.6 ms`)**.',
    },
    takeaway: { en: 'Always honor the stated arrival order (P3, P5, P1, P4, P2) for FCFS, RR, and Priority ties! Here SJF & Priority tie at 4.6 ms.', ar: 'امشي بترتيب الوصول المكتوب (`P3, P5, P1, P4, P2`) في الـ FCFS والـ RR وفي تعادل الـ Priority! وهنا الـ SJF والـ Priority متعادلين عند `4.6 ms`.' },
  },

  // ───────────────────── Final 2025 ─────────────────────
  {
    id: 'c6-load-balancing-affinity-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-multilevel',
    topic: 'Multiple-processor scheduling',
    concept: 'Load balancing vs processor affinity',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Load balancing is not necessary in systems with processor affinity.',
    correct: false,
    sourceRefs: [{ examId: 'final_2025', question: 'Q1.4' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. Affinity keeps a process on the same CPU to reuse its warm cache, but that does not spread the work. With a private ready queue per CPU, one CPU can be overloaded while another is idle, so **load balancing** is still needed. The two goals pull against each other, and the system has to balance them. Load balancing is unnecessary only when all CPUs share **one common ready queue**.',
      ar: 'غلط. الـ affinity بتسيب الـ process على نفس الـ CPU عشان الـ cache، بس ده مش بيوزّع الشغل. لو كل CPU ليه ready queue خاصة، ممكن CPU يبقى مزحوم والتاني فاضي، فلسه محتاجين **load balancing**. الاتنين عكس بعض ولازم نوازن بينهم. ومش بنحتاج load balancing بس لو كل الـ CPUs على **ready queue واحدة مشتركة**.',
    },
    optionNotes: {
      true: { en: 'Affinity does not distribute the work among the CPUs.', ar: 'الـ affinity مش بتوزّع الشغل على الـ CPUs.' },
      false: { en: 'Correct.', ar: 'صح.' },
    },
    takeaway: { en: 'Affinity and load balancing conflict, but one does not replace the other.', ar: 'الـ affinity والـ load balancing عكس بعض، بس واحد مش بيغني عن التاني.' },
  },
  {
    id: 'c6-rr-nonpreemptive-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Round robin',
    concept: 'Round robin is preemptive',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Round-Robin (RR) scheduling is a non-preemptive algorithm.',
    correct: false,
    sourceRefs: [{ examId: 'final_2025', question: 'Q1.7' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. RR is **preemptive**: when the time quantum ends, the timer interrupts the running process and it goes back to the tail of the ready queue. RR is FCFS with preemption added.',
      ar: 'غلط. الـ RR **preemptive**: لما الـ quantum يخلص، الـ timer بيقاطع الـ process وترجع لآخر الـ ready queue. يعني RR هو FCFS ومعاه preemption.',
    },
    optionNotes: {
      true: { en: 'The quantum forces the process off the CPU.', ar: 'الـ quantum بيشيل الـ process من على الـ CPU غصب عنها.' },
      false: { en: 'Correct.', ar: 'صح.' },
    },
    takeaway: { en: 'RR = FCFS + preemption at every quantum.', ar: 'الـ RR = FCFS + preemption كل quantum.' },
  },
  {
    id: 'c6-rr-large-quantum-sjf-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Round robin',
    concept: 'Very large quantum turns RR into FCFS',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'If the time quantum in RR is extremely large, the RR algorithm effectively becomes Shortest-Job-First (SJF).',
    correct: false,
    sourceRefs: [{ examId: 'final_2025', question: 'Q1.10' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. With an extremely large quantum every process finishes its burst before the quantum ends, so processes run in arrival order: RR becomes **FCFS**, not SJF. Nothing in RR looks at the burst length.',
      ar: 'غلط. لو الـ quantum كبير جدًا، كل process هتخلص الـ burst بتاعها قبل ما الـ quantum يخلص، فهيشتغلوا بترتيب الوصول: يعني RR بيبقى **FCFS** مش SJF. والـ RR أصلًا مش بيبص على طول الـ burst.',
    },
    optionNotes: {
      true: { en: 'It becomes FCFS: order of arrival, not burst length.', ar: 'بيبقى FCFS: بترتيب الوصول مش بطول الـ burst.' },
      false: { en: 'Correct.', ar: 'صح.' },
    },
    takeaway: { en: 'RR with a very large quantum = FCFS.', ar: 'الـ RR بـ quantum كبير جدًا = FCFS.' },
  },
  {
    id: 'c6-mlfq-goal-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-multilevel',
    topic: 'Multilevel feedback queue',
    concept: 'MLFQ separates processes by their CPU bursts',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'The primary goal of a multilevel feedback queue is to separate processes according to their CPU burst characteristics.',
    correct: true,
    sourceRefs: [{ examId: 'final_2025', question: 'Q1.12' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. A process that uses too much CPU time is moved to a **lower-priority** queue, while I/O-bound and interactive processes with short bursts stay in the **higher** queues. So the queues separate processes by their CPU-burst behaviour.',
      ar: 'صح. الـ process اللي بتاخد CPU كتير بتنزل لـ queue **أقل priority**، والـ I/O-bound والـ interactive اللي الـ bursts بتاعتها قصيرة بتفضل في الـ queues **العالية**. يعني الـ queues بتفصل الـ processes حسب الـ CPU bursts.',
    },
    optionNotes: {
      true: { en: 'Correct.', ar: 'صح.' },
      false: { en: 'Separation by burst behaviour is the idea behind MLFQ.', ar: 'الفصل حسب الـ bursts هو فكرة الـ MLFQ.' },
    },
    takeaway: { en: 'MLFQ: long bursts sink, short bursts stay on top.', ar: 'الـ MLFQ: الـ bursts الطويلة بتنزل والقصيرة بتفضل فوق.' },
  },
  {
    id: 'c6-srtf-name-tf',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'SRTF',
    concept: 'Preemptive SJF is SRTF',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Preemptive SJF is also known as Shortest-Remaining-Time-First (SRTF).',
    correct: true,
    sourceRefs: [{ examId: 'final_2025', question: 'Q1.13' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. Preemptive SJF compares a newly arrived burst with the **remaining** time of the running process and preempts if the new one is shorter, so it is called **shortest-remaining-time-first**.',
      ar: 'صح. الـ preemptive SJF بيقارن الـ burst بتاع الـ process الجديدة بالوقت **المتبقي** للي شغالة، ولو الجديدة أقصر بياخد منها الـ CPU. عشان كده اسمه **shortest-remaining-time-first**.',
    },
    optionNotes: {
      true: { en: 'Correct.', ar: 'صح.' },
      false: { en: 'They are two names for one algorithm.', ar: 'اسمين لنفس الـ algorithm.' },
    },
    takeaway: { en: 'Preemptive SJF = SRTF.', ar: 'الـ preemptive SJF هو نفسه الـ SRTF.' },
  },
  {
    id: 'c6-dispatcher-assigns-mcq',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Dispatcher',
    concept: 'The dispatcher gives the CPU to the selected process',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'The portion of the operating system that selects a process from the Ready queue and assigns the CPU to it is the:',
    options: [
      { id: 'a', text: 'Dispatcher' },
      { id: 'b', text: 'Medium-term scheduler' },
      { id: 'c', text: 'Long-term scheduler' },
      { id: 'd', text: 'Process creator' },
    ],
    correct: 'a',
    sourceRefs: [{ examId: 'final_2025', question: 'Q2.26' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The **dispatcher** gives control of the CPU to the selected process (switch context, switch to user mode, jump to the right location). Strictly, the *selection* is made by the **short-term scheduler**, but it is not among the options, so the dispatcher is the answer.',
      ar: 'الـ **dispatcher** هو اللي بيسلّم الـ CPU للـ process المختارة (switch context، وينقل لـ user mode، و jump للمكان الصح). وللدقة، *الاختيار* نفسه بيعمله الـ **short-term scheduler**، بس هو مش موجود في الاختيارات، فالإجابة هي الـ dispatcher.',
    },
    optionNotes: {
      b: { en: 'Swaps processes out of and into memory.', ar: 'بيعمل swap للـ processes بره وجوه الـ memory.' },
      c: { en: 'Brings processes into the ready queue.', ar: 'بيدخّل الـ processes للـ ready queue.' },
    },
    takeaway: { en: 'Short-term scheduler selects; dispatcher hands over the CPU.', ar: 'الـ short-term scheduler بيختار، والـ dispatcher بيسلّم الـ CPU.' },
  },
  {
    id: 'c6-preemptive-interrupted-if-mcq',
    chapterId: 'chapter-6',
    sectionId: 'c6-basics',
    topic: 'Preemptive scheduling',
    concept: 'Causes of preemption',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'In a preemptive scheduling environment, a process can be interrupted in the middle of its execution if:',
    options: [
      { id: 'a', text: 'Its time slice expires.' },
      { id: 'b', text: 'A higher-priority process arrives.' },
      { id: 'c', text: 'It moves from running to waiting.' },
      { id: 'd', text: 'All of the above (A and B are causes for preemption; C is a voluntary switch)' },
    ],
    correct: 'd',
    sourceRefs: [{ examId: 'final_2025', question: 'Q2.27' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Both (a) and (b) are causes of preemption, so the only option that covers them is **(d)**. The printed note in (d) already says it: moving from running to waiting is a **voluntary** switch (the process asked for I/O or called `wait()`), not preemption.',
      ar: 'الـ (a) والـ (b) الاتنين أسباب للـ preemption، والاختيار الوحيد اللي بيجمعهم هو **(d)**. والملحوظة المكتوبة في (d) نفسها بتوضح: الانتقال من running لـ waiting تغيير **اختياري** (الـ process طلبت I/O أو `wait()`) ومش preemption.',
    },
    optionNotes: {
      a: { en: 'True, but (b) is true as well.', ar: 'صح، بس (b) صح كمان.' },
      b: { en: 'True, but (a) is true as well.', ar: 'صح، بس (a) صح كمان.' },
      c: { en: 'A voluntary switch, not preemption.', ar: 'تغيير اختياري مش preemption.' },
    },
    takeaway: { en: 'Preemption: quantum expiry or a higher-priority arrival. Running → waiting is voluntary.', ar: 'الـ preemption: الـ quantum خلص أو وصلت process أعلى priority. أما running → waiting فاختياري.' },
  },
  {
    id: 'c6-aging-25-mcq',
    chapterId: 'chapter-6',
    sectionId: 'c6-priority-rr',
    topic: 'Priority scheduling',
    concept: 'Aging prevents starvation',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'Which technique can be used to prevent starvation in a priority-based scheduling system?',
    options: [
      { id: 'a', text: 'Preemption' },
      { id: 'b', text: 'Time quantum' },
      { id: 'c', text: 'Aging' },
      { id: 'd', text: 'Context switching' },
    ],
    correct: 'c',
    sourceRefs: [{ examId: 'final_2025', question: 'Q2.28' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '**Aging** gradually raises the priority of a process the longer it waits, so even the lowest-priority process eventually runs. Preemption makes starvation more likely, not less.',
      ar: 'الـ **aging** بيرفع الـ priority بتاعة الـ process كل ما تستنى أكتر، فحتى أقل واحدة هييجي عليها الدور. والـ preemption بيزوّد احتمال الـ starvation مش بيقلله.',
    },
    takeaway: { en: 'Starvation → aging.', ar: 'حل الـ starvation هو الـ aging.' },
  },
  {
    id: 'c6-exponential-averaging-mcq',
    chapterId: 'chapter-6',
    sectionId: 'c6-fcfs-sjf',
    topic: 'SJF burst prediction',
    concept: 'Exponential averaging serves SJF',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'The algorithm that estimates the length of the next CPU burst using exponential averaging is used to approximate the next burst in which scheduler?',
    options: [
      { id: 'a', text: 'Shortest-Job-First (SJF)' },
      { id: 'b', text: 'Round Robin' },
      { id: 'c', text: 'FCFS' },
      { id: 'd', text: 'Priority' },
    ],
    correct: 'a',
    sourceRefs: [{ examId: 'final_2025', question: 'Q2.29' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '**SJF** needs the length of the next CPU burst, which cannot be known in advance, so it is predicted from past bursts: `τ(n+1) = α·t(n) + (1 − α)·τ(n)`. FCFS and RR do not look at the burst length.',
      ar: 'الـ **SJF** محتاج يعرف طول الـ CPU burst الجاي، وده مستحيل نعرفه مقدمًا، فبنتوقعه من اللي فات: `τ(n+1) = α·t(n) + (1 − α)·τ(n)`. أما FCFS و RR فمش بيبصوا على طول الـ burst.',
    },
    takeaway: { en: 'Exponential averaging → predicts the next burst for SJF.', ar: 'الـ exponential averaging بيتوقع الـ burst الجاي للـ SJF.' },
  },
  {
    id: 'c6-25-gantt',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: 'Six Gantt charts on one workload',
    difficulty: 'stretch',
    type: 'gantt-build',
    origin: 'historical',
    prompt: final2025Stem,
    charts: [
      { id: 'fcfs', label: '1 · FCFS', algorithm: 'fcfs', processes: final2025Processes },
      { id: 'sjf', label: '2 · SJF (Non-preemptive)', algorithm: 'sjf', processes: final2025Processes },
      { id: 'srtf', label: '3 · SRTF (preemptive SJF)', algorithm: 'srtf', processes: final2025Processes },
      { id: 'priority', label: '4 · Priority (Non-preemptive)', algorithm: 'priority', processes: final2025Processes },
      { id: 'priority-p', label: '5 · Priority (preemptive)', algorithm: 'priority-p', processes: final2025Processes },
      { id: 'rr', label: '6 · Round Robin (q = 3)', algorithm: 'rr', processes: final2025Processes, quantum: 3, acceptBothRrTies: true },
    ],
    sourceRefs: [{ examId: 'final_2025', question: 'Q5.1' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: `The question text names four algorithms, but the answer sheet has a line for six, so fill all six.
**1.** FCFS: \`P1(0-8) → P2(8-12) → P3(12-14) → P4(14-15)\`
**2.** SJF: \`P1(0-8) → P4(8-9) → P3(9-11) → P2(11-15)\`
**3.** SRTF: \`P1(0-1) → P2(1-2) → P3(2-4) → P4(4-5) → P2(5-8) → P1(8-15)\`
**4.** Priority (non-preemptive): \`P1(0-8) → P2(8-12) → P4(12-13) → P3(13-15)\`
**5.** Priority (preemptive): \`P1(0-1) → P2(1-5) → P4(5-6) → P3(6-8) → P1(8-15)\`
**6.** RR: \`P1(0-3) → P2(3-6) → P3(6-8) → P4(8-9) → P1(9-12) → P2(12-13) → P1(13-15)\`
In SRTF at \`t = 3\`, P4 (burst 1) ties with P3 (1 left). A tie does not preempt, so P3 continues. In RR at \`t = 3\`, P4 arrives as the quantum of P1 ends; the new arrival enters the queue first. The other rule gives \`P1(8-11) → P4(11-12)\` and is accepted too.`,
      ar: `السؤال كاتب 4 algorithms، بس ورقة الإجابة فيها سطر لـ 6، فاملى الستة.
**1.** FCFS: \`P1(0-8) → P2(8-12) → P3(12-14) → P4(14-15)\`
**2.** SJF: \`P1(0-8) → P4(8-9) → P3(9-11) → P2(11-15)\`
**3.** SRTF: \`P1(0-1) → P2(1-2) → P3(2-4) → P4(4-5) → P2(5-8) → P1(8-15)\`
**4.** Priority (non-preemptive): \`P1(0-8) → P2(8-12) → P4(12-13) → P3(13-15)\`
**5.** Priority (preemptive): \`P1(0-1) → P2(1-5) → P4(5-6) → P3(6-8) → P1(8-15)\`
**6.** RR: \`P1(0-3) → P2(3-6) → P3(6-8) → P4(8-9) → P1(9-12) → P2(12-13) → P1(13-15)\`
في الـ SRTF عند \`t = 3\`، الـ P4 (burst = 1) متعادلة مع P3 (متبقي 1). التعادل مش بيعمل preemption، فـ P3 بتكمّل. وفي الـ RR عند \`t = 3\`، الـ P4 وصلت في نفس لحظة انتهاء الـ quantum بتاع P1، والواصل الجديد بيدخل الـ queue الأول. والقاعدة التانية بتطلع \`P1(8-11) → P4(11-12)\` ومقبولة برضه.`,
    },
    takeaway: { en: 'Non-preemptive algorithms cannot stop P1 at t = 0; preemptive ones check at every arrival.', ar: 'الـ non-preemptive مش هيوقف P1 بعد ما بدأت، والـ preemptive بيراجع عند كل وصول.' },
  },
  {
    id: 'c6-25-turnaround',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: 'Turnaround time of each process, six algorithms',
    difficulty: 'stretch',
    type: 'matrix',
    origin: 'historical',
    prompt: `${final2025Stem}
2. What is the Turnaround Time (TAT) of each process for each of the scheduling algorithms in part a?`,
    columns: ['Process', 'FCFS', 'SJF', 'SRTF', 'Priority NonP', 'Priority-P', 'RR (q=3)'],
    rows: [
      { label: 'P1', cells: [mCell('f1', 8), mCell('s1', 8), mCell('t1', 15), mCell('n1', 8), mCell('p1', 15), mCell('r1', 15)] },
      { label: 'P2', cells: [mCell('f2', 11), mCell('s2', 14), mCell('t2', 7), mCell('n2', 11), mCell('p2', 4), mCell('r2', 12)] },
      { label: 'P3', cells: [mCell('f3', 12), mCell('s3', 9), mCell('t3', 2), mCell('n3', 13), mCell('p3', 6), mCell('r3', 6)] },
      { label: 'P4', cells: [mCell('f4', 12), mCell('s4', 6), mCell('t4', 2), mCell('n4', 10), mCell('p4', 3), mCell('r4', 6)] },
      { label: 'Average', cells: [mCell('fa', 10.75), mCell('sa', 9.25), mCell('ta', 6.5), mCell('na', 10.5), mCell('pa', 7), mCell('ra', 9.75)] },
    ],
    // RR, preempted-first at t = 3 (P1 runs 8–11, P4 runs 11–12)
    alternateSolutions: [{ r4: [{ num: 9, tol: 0.02 }], ra: [{ num: 10.5, tol: 0.02 }] }],
    sourceRefs: [{ examId: 'final_2025', question: 'Q5.2' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: `TAT = finish − arrival. Values for P1, P2, P3, P4, then the average:
FCFS: 8, 11, 12, 12 → **10.75**
SJF: 8, 14, 9, 6 → **9.25**
SRTF: 15, 7, 2, 2 → **6.5**
Priority (non-preemptive): 8, 11, 13, 10 → **10.5**
Priority (preemptive): 15, 4, 6, 3 → **7**
RR: 15, 12, 6, 6 → **9.75**
In RR, if P1 re-enters the queue before P4 at \`t = 3\`, P4 becomes 9 and the average 10.5. That table is accepted too.`,
      ar: `الـ \`TAT = finish − arrival\`. القيم بترتيب P1 و P2 و P3 و P4 وبعدها المتوسط:
FCFS: 8, 11, 12, 12 → **10.75**
SJF: 8, 14, 9, 6 → **9.25**
SRTF: 15, 7, 2, 2 → **6.5**
Priority (non-preemptive): 8, 11, 13, 10 → **10.5**
Priority (preemptive): 15, 4, 6, 3 → **7**
RR: 15, 12, 6, 6 → **9.75**
وفي الـ RR لو P1 رجعت الـ queue قبل P4 عند \`t = 3\`، الـ P4 بتبقى 9 والمتوسط 10.5، وده مقبول برضه.`,
    },
    takeaway: { en: 'TAT = finish − arrival.', ar: 'دايمًا `TAT = finish − arrival`.' },
  },
  {
    id: 'c6-25-waiting',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: 'Waiting time of each process, six algorithms',
    difficulty: 'stretch',
    type: 'matrix',
    origin: 'historical',
    prompt: `${final2025Stem}
3. What is the Waiting Time (WT) of each process for each of the scheduling algorithms in part a?`,
    columns: ['Process', 'FCFS', 'SJF', 'SRTF', 'Priority NonP', 'Priority-P', 'RR (q=3)'],
    rows: [
      { label: 'P1', cells: [mCell('f1', 0), mCell('s1', 0), mCell('t1', 7), mCell('n1', 0), mCell('p1', 7), mCell('r1', 7)] },
      { label: 'P2', cells: [mCell('f2', 7), mCell('s2', 10), mCell('t2', 3), mCell('n2', 7), mCell('p2', 0), mCell('r2', 8)] },
      { label: 'P3', cells: [mCell('f3', 10), mCell('s3', 7), mCell('t3', 0), mCell('n3', 11), mCell('p3', 4), mCell('r3', 4)] },
      { label: 'P4', cells: [mCell('f4', 11), mCell('s4', 5), mCell('t4', 1), mCell('n4', 9), mCell('p4', 2), mCell('r4', 5)] },
      { label: 'Average', cells: [mCell('fa', 7), mCell('sa', 5.5), mCell('ta', 2.75), mCell('na', 6.75), mCell('pa', 3.25), mCell('ra', 6)] },
    ],
    // RR, preempted-first at t = 3 (P1 runs 8–11, P4 runs 11–12)
    alternateSolutions: [{ r4: [{ num: 8, tol: 0.02 }], ra: [{ num: 6.75, tol: 0.02 }] }],
    sourceRefs: [{ examId: 'final_2025', question: 'Q5.3' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: `WT = TAT − burst. Values for P1, P2, P3, P4, then the average:
FCFS: 0, 7, 10, 11 → **7**
SJF: 0, 10, 7, 5 → **5.5**
SRTF: 7, 3, 0, 1 → **2.75**
Priority (non-preemptive): 0, 7, 11, 9 → **6.75**
Priority (preemptive): 7, 0, 4, 2 → **3.25**
RR: 7, 8, 4, 5 → **6**
In RR, if P1 re-enters the queue before P4 at \`t = 3\`, P4 becomes 8 and the average 6.75. That table is accepted too.`,
      ar: `الـ \`WT = TAT − burst\`. القيم بترتيب P1 و P2 و P3 و P4 وبعدها المتوسط:
FCFS: 0, 7, 10, 11 → **7**
SJF: 0, 10, 7, 5 → **5.5**
SRTF: 7, 3, 0, 1 → **2.75**
Priority (non-preemptive): 0, 7, 11, 9 → **6.75**
Priority (preemptive): 7, 0, 4, 2 → **3.25**
RR: 7, 8, 4, 5 → **6**
وفي الـ RR لو P1 رجعت الـ queue قبل P4 عند \`t = 3\`، الـ P4 بتبقى 8 والمتوسط 6.75، وده مقبول برضه.`,
    },
    takeaway: { en: 'WT = TAT − burst.', ar: 'دايمًا `WT = TAT − burst`.' },
  },
  {
    id: 'c6-25-averages',
    chapterId: 'chapter-6',
    sectionId: 'c6-evaluation',
    topic: 'Scheduling calculation',
    concept: 'Average TAT and WT, and the algorithm with the minimum',
    difficulty: 'stretch',
    type: 'matrix',
    origin: 'historical',
    prompt: `${final2025Stem}
4. What is the average Turnaround Time and Waiting Time of each algorithm. Circle the algorithm results in the minimum average Turnaround Time and Waiting Time.`,
    columns: ['Algorithm', 'Average Turnaround Time', 'Average Waiting Time', 'Minimum?'],
    rows: [
      { label: 'FCFS', cells: [mCell('ft', 10.75), mCell('fw', 7), { id: 'fm', kind: 'toggle', toggleOptions: ['Yes', 'No'], display: 'No', accepted: ['No'] }] },
      { label: 'SJF (Non-preemptive)', cells: [mCell('st', 9.25), mCell('sw', 5.5), { id: 'sm', kind: 'toggle', toggleOptions: ['Yes', 'No'], display: 'No', accepted: ['No'] }] },
      { label: 'SRTF (preemptive SJF)', cells: [mCell('tt', 6.5), mCell('tw', 2.75), { id: 'tm', kind: 'toggle', toggleOptions: ['Yes', 'No'], display: 'Yes', accepted: ['Yes'] }] },
      { label: 'Priority (Non-preemptive)', cells: [mCell('nt', 10.5), mCell('nw', 6.75), { id: 'nm', kind: 'toggle', toggleOptions: ['Yes', 'No'], display: 'No', accepted: ['No'] }] },
      { label: 'Priority (preemptive)', cells: [mCell('pt', 7), mCell('pw', 3.25), { id: 'pm', kind: 'toggle', toggleOptions: ['Yes', 'No'], display: 'No', accepted: ['No'] }] },
      { label: 'Round Robin (q = 3)', cells: [mCell('rt', 9.75), mCell('rw', 6), { id: 'rm', kind: 'toggle', toggleOptions: ['Yes', 'No'], display: 'No', accepted: ['No'] }] },
    ],
    // RR, preempted-first at t = 3 (P1 runs 8–11, P4 runs 11–12)
    alternateSolutions: [{ rt: [{ num: 10.5, tol: 0.02 }], rw: [{ num: 6.75, tol: 0.02 }] }],
    sourceRefs: [{ examId: 'final_2025', question: 'Q5.4' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: '**SRTF** has the minimum of both: average TAT **6.5** and average WT **2.75**. The next best is preemptive priority (7 and 3.25), then SJF (9.25 and 5.5). Quick check: the average burst is 3.75, so in every row average TAT − average WT = 3.75.',
      ar: 'الـ **SRTF** هو الأقل في الاتنين: متوسط TAT **6.5** ومتوسط WT **2.75**. وبعده الـ preemptive priority (7 و 3.25)، وبعده الـ SJF (9.25 و 5.5). وللمراجعة بسرعة: متوسط الـ burst = 3.75، فلازم في كل صف متوسط TAT − متوسط WT = 3.75.',
    },
    takeaway: { en: 'SRTF gives the minimum average waiting and turnaround time.', ar: 'الـ SRTF بيدّي أقل متوسط waiting و turnaround.' },
  },
]
