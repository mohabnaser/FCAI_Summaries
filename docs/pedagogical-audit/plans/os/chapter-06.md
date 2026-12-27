# Operating Systems · Chapter 6 (CPU Scheduling): Improvement Plan

The numbers are the strength of this chapter: every Gantt chart, waiting, turnaround and response value in the lessons and every scored numeric answer was recomputed with a separate simulator, and all agree. The weakness is that the lessons show finished charts instead of teaching how to produce one. The student never has to choose the next process, and the two hardest worked examples are exam questions that are then asked again as "practice". Fix three trust problems first: an essay grader that gives full marks to reversed answers, a wrong explanation for the four Round Robin items of Final 2020, and "SJF is optimal" printed beside an example where SJF loses to SRTF.

## 1. Overview

**Topics.** CPU–I/O burst cycle; short-term scheduler and four decision points; dispatcher; five criteria; FCFS, SJF, SRTF, Priority, RR; burst prediction; context-switch overhead; MLQ and MLFQ; multiprocessor scheduling; four evaluation methods and Little's formula.

**Learning objectives.** After the chapter a student can:

1. Classify a state transition as a preemptive or nonpreemptive decision point and say who gave up the CPU.
2. Produce a Gantt chart for FCFS, SJF, SRTF, Priority (either direction, either mode) and RR from a table with different arrival times.
3. Compute turnaround, waiting and response per process, and prove the chart is consistent before averaging.
4. State and apply one tie rule for each algorithm, and say whether the answer depends on it.
5. Insert context-switch time in a chart and compute CPU utilization.
6. Predict a next burst with exponential averaging and explain what alpha does.
7. Trace a job through a three-level MLFQ, and explain why the levels have different quanta.
8. Choose between push migration, pull migration and affinity in a given case.
9. Write the evaluation-methods essay with one advantage and one disadvantage each.

**Prerequisites.** Process states and PCB (Chapter 3), context switch (Chapter 3), timer interrupt and dual mode (Chapter 1). Lesson 1 uses `mode bit`, `PCB0` and `ready` without a link. No lesson has a prerequisite line.

**Files audited.** Relative to `src/subjects/os/`. Read completely: `data/chapter6/sections/s1` to `s5`, `data/chapter6/index.ts`, `data/chapter6/exams.ts`, `lib/scheduling.ts`, all 53 items of `data/chapter6/questions.ts` (long rubric and matrix fields through an export that shortened them), `components/content/GanttBlock.tsx`. Read for content, states and text, not full rendering code: the ten visuals in `components/visuals/chapter6/` (`gantt.tsx` is a shared renderer and was not read in full). English side only: `data/chapter6/cheatsheet.ts`. Test names and part of the bodies: `data/chapter6.test.ts`. The pages were not opened in a browser.

| # | Dimension | Score | Reason |
| --- | --- | --- | --- |
| 1 | Conceptual clarity | 3 | Definitions are clean, but algorithms open with a rule, not with the failure that created them |
| 2 | Prerequisites | 2 | No prerequisite line; five formulas and a five-step method arrive before the first chart; `PCB0`, `mode bit`, "warm cache" are used unexplained |
| 3 | Explanation depth | 3 | Good on why `FirstStart − Arrival` fails; no reason given for SJF being optimal or for the RR wait bound |
| 4 | Examples | 3 | Many, correct, on source data; all are finished results with the decisions compressed into a caption |
| 5 | Problem-solving skills | 2 | The student never chooses the next process inside a lesson; no faded or independent problem |
| 6 | Exam alignment | 3 | Every item is mapped and both RR tie rules are graded, but two lesson examples pre-solve quiz items and essays accept reversed answers |
| 7 | Visual learning | 4 | Gantt charts, state diagram and queue views match the ideas they carry |
| 8 | Interactivity | 3 | The scheduling lab explains each decision; nothing asks for a prediction |
| 9 | Common mistakes | 4 | Strong traps (remaining time, strict `<`, waiting against response); table-order RR and direction errors are not shown |
| 10 | Content accuracy | 4 | All lesson and scored calculations agree with a separate simulator; four confirmed errors in section 2 |

**Overall: 3.1 / 5.**

**Language check, with quotes.** The five lesson files contain "اللي" and "عشان" zero times. Typical text: "تحافظ جدولة المعالج على إبقاء الـ CPU مشغولًا كلما توقفت عملية" (`s1-basics.ts:14`), "تعاني ... وليس starvation أبدًا" (`s2-fcfs-sjf.ts:51`), "لا تعاني `SJF` ولا `SRTF`" (`:109`). They also alternate between a term and its translation: `ready queue` and "طابور الجاهزين" (`s2-fcfs-sjf.ts:241`), `quantum` and "شريحة". The question bank is mixed: "بيقف عند أول رد، مش عند اكتمال الـ output" is good Egyptian, while the 2015–2019 items are formal ("تقليل `q` يرفع تكلفة").

## 2. Sources and accuracy

**Compared.** Lecture `Chapter 6 - CPU Scheduling (2).pdf` (extracted text, all slides 6.1 to 6.44); the scheduling items of the papers listed in `EXAM_EVIDENCE.md`; the 2021 and 2022 midterm transcripts, which contain no Chapter 6 calculation (2021 item 13 asks only what a short-term scheduler is).

**Recalculation.** A one-time-unit-at-a-time simulator, sharing no code with `lib/scheduling.ts`, was run on every lesson chart and every numeric exam item, with both RR tie rules and both priority directions.

| Data | Result, average waiting unless stated | Site |
| --- | --- | --- |
| FCFS 24, 3, 3 / order 3, 3, 24 | 17 / 3 | agrees |
| SJF 6, 8, 7, 3 | 7 | agrees |
| P1(0,7) P2(2,4) P3(4,1) P4(5,4): SJF / SRTF | 4 / 3 | agrees |
| P1(0,8) P2(1,4) P3(2,9) P4(3,5): SRTF | 6.5 | agrees |
| Priority, five processes | 8.2 | agrees |
| Preemptive priority (0,6,3) (1,3,1) (2,4,2) | 3 | agrees |
| RR q=4 / q=20 | 5.67 / 73 | agrees |
| 10, 29, 3, 7, 12: FCFS / SJF / RR 10 | 28 / 13 / 23 | agrees |
| Final 2024 Q2.3a: arrival-first / preempted-first | WT 8.5, TAT 13.75 / WT 7.75, TAT 13 | agrees |
| Final 2016 Q7, CS=1: RR 2 / SJF | TAT 13.5 (or 14) / 10 | agrees |
| Final 2018 Q6: FCFS, SRTF, Priority, RR 3 | WT 26, 11.8, 26.2, 22.4 | agrees |
| Finals 2015 Q4, 2017 Q5, 2019 Spring Q6 | WT 11.4, 8.8, 8, 16 (15.2 preempted-first) | agrees |
| Final 2019 Fall Q6 | WT 11, 4.6, 4.6, 9.6 | agrees |

Response times printed by the results tables also agree. Tie handling in the simulator is consistent: shorter or better first, then earlier arrival, then listing order; preemption only on strict `<`; RR arrival-first by default.

### Confirmed errors

| ID | Site says | Correct | Source |
| --- | --- | --- | --- |
| E1 | The explanation of Final 2020 Q3.63 says the other options "only work if a process whose quantum expires is re-queued **before** a process arriving at the same instant" and that "a table cell is misread" (`data/chapter6/questions.ts:972`). Q3.65 (`:1029`) adds "the options seem to belong to other processes". | All four printed items fit one other calculation: quantum **3**, queue built in order P1, P2, P3, P4 as if all were present at 0, then real arrival times subtracted. It gives P1 WT 9 (option a), P2 TAT 21 (c), P4 WT 2 (a), average TAT 15 (c). The table on the scan is clear. The site's own audit note already says this (`data/chapter6/exams.ts:94`, "matches q = 3 ignoring arrivals"), so two parts of the site contradict each other. The printed quantum is 2; that q=3 was *intended* is an inference. | [EXAM] 2020 Q3.63–66, page 7 of 10; recalculated |
| E2 | The essay grader matches keywords, not meaning (`lib/grading.ts`). Both Chapter 6 `short` items were tested. **Reversed answers pass:** "Batch processes in the low priority queues get a small quantum ... interactive processes in the high priority queues get a large quantum" returns correct, ratio 1; "Deterministic modeling is approximate and works for every workload ... Implementation is cheap, low risk and the least accurate" returns correct, ratio 1. **A right paraphrase fails:** "Jobs that need quick reactions sit at the top and are given brief turns ... Heavy computing jobs sit at the bottom and are given lengthy turns, so less time is lost in switching" returns incorrect, ratio 0. A correct paraphrase of the evaluation essay passes. | The two reversed answers deserve zero; the paraphrase deserves full marks. | `gradeQuestion` executed on `c6-mlq-quantum-sizes-essay` and `c6-evaluation-essay` |
| E3 | "raising CPU utilization from ~27% to nearly 100%" (`components/visuals/chapter6/BurstCycle.tsx:44`), under a picture where Process A is CPU 20, I/O 30, CPU 20, I/O 30. | Process A alone uses 40 of 100 units: **40%**. 27% is 8/30 from the I/O-bound program on another tab. | Same file, lines 20-24 and 140 |
| E4 | "SJF and SRTF do **NOT** suffer from the convoy effect — they preempt or bypass long processes" (`s2-fcfs-sjf.ts:108`). | True for SRTF, which preempts. Nonpreemptive SJF cannot remove a long process that is already running, so short arrivals still queue behind it. The page's own chart shows it: P3 (burst 1) arrives at 4 and waits until 7. Say "SJF reduces it, SRTF removes it". | [EXAM] 2019 Fall Q1.9 asks about SRTF only; [GENERAL] for SJF |

### Questionable points

| Location | Text | Issue and action |
| --- | --- | --- |
| `s2-fcfs-sjf.ts:100` | "SJF is optimal ... for a given set of processes" | This is the lecture sentence, so keep it as the exam answer. But the lesson then shows SJF 4 and SRTF 3 on the same data and never resolves it. Add: SJF is optimal when all processes are available together; with later arrivals, SRTF is optimal if switching is free. [GENERAL] |
| `s2-fcfs-sjf.ts:114-120` | SJF example "all at `t = 0`" | Slide 6.14 prints arrivals 0, 2, 4, 5 but draws a chart that starts with P4 at 0. The site's change is right but silent. Add a C-08 note, because a student comparing with the slide will think the site is wrong. With the printed arrivals P1 must start and the order changes |
| `s3-priority-rr.ts:327` | "standard convention is arrival-first" | The typed answers for 2019 Spring Q6 use arrival-first [EXAM]. No slide states it. Write "the rule used in the official key we have", not "standard" |
| `lib/scheduling.ts`, preemptive branch with `cs > 0` | Choice is fixed before the switch; an arrival during the switch is admitted but not checked | SRTF with P1(0,10) P2(1,5) P3(2,1), CS=1: P3 is ready at 2 when P2 is dispatched, has burst 1 against 5, and still waits until P2 ends at 7. This breaks the lab's own strict `<` rule. No lesson or exam item uses this combination; the free lab does |
| `QuantumExplorer`, caption `s3-priority-rr.ts:383` | "flatten at FCFS for `q ≥ 7`" | Average turnaround is already 10.5 at q=6 because P4 is last and its two slices are adjacent. The statement about "no preemption" is right for 7; the curve is flat from 6. Say both |
| `EvaluationWorkbench.tsx:23-26` | Accuracy 25, 45, 78, 100 and cost bars | Invented numbers. Label as "relative order only" or show ranks |
| `c6-calc-rr` explanation | Does not say where 10.25 comes from | It comes from ignoring arrivals while building the queue. That fact is in the audit notes but not shown to students |

**Missing sources.** The chapter lists real-time scheduling, thread scheduling and OS examples in its outline slide but has no slides for them, so they are out of scope. No official key was found for Chapter 6 items outside the two 2019 papers.

## 3. Current state by section

### Lesson 1 · Basics and criteria (`s1-basics.ts`)

| Block | Does | Works, keep | Missing or rushed |
| --- | --- | --- | --- |
| Lead (24) | Says CPU switches when a process waits | Correct motivation | No picture of the wasted time; "maximum CPU utilization" appears as a slogan |
| Burst cycle (32-59) | Flow and histogram | Histogram from the lecture, I/O-bound against CPU-bound | Never says why the histogram matters: many short bursts are the reason a quantum can work and why one long burst hurts everybody |
| Decision points (61-156) | Table, state diagram, comparison cards | The diagram with a mode switch is good | 1 and 4 against 2 and 3 is stated as a list to memorise. The single test "could it have continued?" is hidden in the visual text (`DecisionPoints.tsx:63`) |
| Dispatcher (158-178) | Three duties, latency | The two-wait timeline (arrival 2, burst 6, finish 16) is the best idea in the lesson | It sits in the second tab of a dispatcher visual, before waiting time is defined |
| Criteria (180-229) | Cards and formulas | Correct formulas, right trap | All five formulas appear before any numeric case |
| Five-step method (230-270) | General procedure | Correct and complete | Describes steps for charts the student has not seen; belongs after the first chart |

### Lesson 2 · FCFS, SJF, SRTF (`s2-fcfs-sjf.ts`)

| Block | Works, keep | Missing or rushed |
| --- | --- | --- |
| FCFS (38-90) | Same bursts in two orders, 17 against 3, is an excellent contrast | The student is not asked to predict. The convoy callout explains device idling in one dense sentence |
| SJF (92-126) | Lecture data | "provably optimal" has no reason. A two-process swap argument takes four lines |
| Prediction (128-228) | Trace with intermediate steps; editable explorer | Formula first. `τ` and `t` are introduced together with no plain sentence: `t` happened, `τ` was guessed |
| SRTF (230-299) | Three charts; strict `<` stated | The `versus` table compares SJF and SRTF before either is worked with arrivals (T4). The decision at each arrival is in the caption, after the finished chart |
| Lab (300) | Reasons for every step, including "no preemption" checks | Advances without a prediction |

### Lesson 3 · Priority and Round Robin (`s3-priority-rr.ts`)

| Block | Works, keep | Missing or rushed |
| --- | --- | --- |
| Priority (32-101) | Direction warning; preemptive example added | No example where a larger number is higher, although the page says "always verify". No side-by-side of preemptive and nonpreemptive on the same data |
| Starvation, aging (102-131) | Good visual | Aging has no numbers in the text |
| RR (133-203) | Slice count check | `⌈Bi/q⌉` is given as a formula before a queue exists. The bound `(n−1)q` is not derived |
| Arrival trace (205-330) | Best worked example in the chapter: queue after each step and both tie rules | It is Final 2024 Q2.3a, unlabelled, and the same item is then scored in the quiz and in the 24-question assessment. It also merges `18 → 21` into one row |
| Quantum and CS (332-377) | Real numbers for overhead | The CS chart is Final 2016 Q7, also unlabelled and re-asked. The text gives totals but not one line of how the first gap is placed |

### Lesson 4 · Multilevel and multiprocessor (`s4-multilevel.ts`)

MLQ, MLFQ, SMP, affinity, NUMA and migration in "15 minutes". The `80/20` split, the reason for different quanta (88-95) and the MLFQ simulator are good. Missing: a job traced in the text, a sentence separating *load sharing* (possible because there are many CPUs) from *load balancing* (needed because queues are private), and any problem for affinity to solve. "Warm cache" (`:226`) is used without a definition. The first block compares foreground and background before a multilevel queue is defined.

### Lesson 5 · Evaluation (`s5-evaluation.ts`)

The four methods are introduced three times (cards at 38, blocks 49-145, table at 146) with nearly the same words. The lecture workload 28, 13, 23 is right. Little's formula has one example and no unit check. The multi-algorithm lab is placed here although students need it in lessons 2 and 3. The checklist (201) is excellent and arrives last.

## 4. Recommended teaching sequence

| New order | Content | Why here |
| --- | --- | --- |
| 1A | One idle CPU, two processes → burst cycle, scheduler, dispatcher | Shows what scheduling buys before naming it |
| 1B | One finished chart → turnaround, waiting, response, *then* formulas | Formula follows a timeline that can be counted by eye |
| 1C | Who gave up the CPU → four decision points | Needs "running", "ready" and a chart |
| 2A | FCFS, then convoy | Easiest rule; its failure motivates SJF |
| 2B | SJF at time 0, swap argument, then with arrivals | One new difficulty at a time |
| 2C | SRTF on the same data | One change: ask again at each arrival |
| 2D | Prediction | Answers "how would we know the burst?", a question the student now has |
| 3A | Priority, direction, mode, starvation, aging | SJF is already a known special case |
| 3B | RR at time 0, then with arrivals, then ties | Queue discipline before ties |
| 3C | Quantum size and context-switch gaps | Needs RR charts |
| 4A | MLQ → MLFQ | Fixes a stated failure of a single queue |
| 4B | Many CPUs: sharing, private queues, balancing, affinity, NUMA | Separate part, separate checkpoint |
| 5 | Method choice, evaluation, Little, mixed lab | Compares things already taught |

**Running data set for lessons 1 to 3.** Use the lecture's own set everywhere: `P1(0,7) P2(2,4) P3(4,1) P4(5,4)`, written as (arrival, burst). The student then sees only the *rule* change.

| Rule | Gantt | WT P1..P4 | Avg WT | Avg TAT | Avg RT |
| --- | --- | --- | --- | --- | --- |
| FCFS | P1 0–7, P2 7–11, P3 11–12, P4 12–16 | 0, 5, 7, 7 | 4.75 | 8.75 | 4.75 |
| SJF | P1 0–7, P3 7–8, P2 8–12, P4 12–16 | 0, 6, 3, 7 | 4 | 8 | 4 |
| SRTF | P1 0–2, P2 2–4, P3 4–5, P2 5–7, P4 7–11, P1 11–16 | 9, 1, 0, 2 | 3 | 7 | 0.5 |
| RR q=3 (no tie occurs) | P1 0–3, P2 3–6, P1 6–9, P3 9–10, P4 10–13, P2 13–14, P1 14–15, P4 15–16 | 8, 8, 5, 7 | 7 | 11 | 2.75 |
| RR q=2, arrival-first | P1 0–2, P2 2–4, P1 4–6, P3 6–7, P2 7–9, P4 9–11, P1 11–13, P4 13–15, P1 15–16 | 9, 3, 2, 6 | 5 | 9 | 1.5 |

SJF and SRTF rows are [COURSE] slides 6.19 and 6.20. The other rows are platform-authored on lecture data and must be labelled so.

### 4.1 Why schedule, bursts, dispatcher (1A)

- **Understand.** A waiting process wastes the CPU unless somebody else runs.
- **Open with.** Process A needs CPU 20, disk 30, CPU 20, disk 30. Alone, how busy is the CPU in 100 ms? 40%. Process B is CPU 30, disk 20, CPU 30. Put it in the holes: 100%.
- **Sample Arabic.** "تخيل إنك فاتح برنامج بيقرا file من الـ disk. الـ CPU شغال 20 ms، وبعدين قاعد 30 ms مستني الـ disk ومبيعملش حاجة. لو مفيش غير البرنامج ده، يبقى الـ CPU فاضي أكتر من نص الوقت. طب ما ندّي الوقت الفاضي ده لبرنامج تاني جاهز؟ اللي بياخد القرار ده اسمه CPU scheduler."
- **Needs first.** Ready, running, waiting (link to Chapter 3).
- **Explain in steps.** A alone; the hole; B fills it; name CPU burst and I/O burst; the histogram means most bursts are short; the scheduler *chooses*, the dispatcher *carries it out*; the dispatcher's time is latency, during which no user work is done.
- **Worked example.** The two processes above: 40% → 100%. Then charge 1 ms at each of the 3 hand-overs after the first dispatch: useful 100, total 103, utilization 97.1%. Assumes the I/O still fits the holes. Platform-authored.
- **Visual.** Keep `BurstCycle`; fix E3; ask for the 40% before showing the overlap.
- **Exam patterns.** Objective: 2024 Q1.1, 2023 Q2.42. Dispatch latency: 2024 Q1.5, 2023 Q1.19. Burst cycle: 2017 Q1.8.
- **Mistakes.** Mixing scheduler and dispatcher; counting dispatch latency as useful time.
- **Checkpoint.** "The short-term scheduler has chosen P3. What still happens before P3's next instruction?" Switch context, switch to user mode, jump to the saved location. Feedback for "select P3": already done; selection belongs to the scheduler.

### 4.2 Three times on one line (1B)

- **Understand.** Turnaround is the whole stay, waiting is only the ready-queue part, response ends at the first turn.
- **Open with.** A job arrives at 2, starts at 5, is interrupted at 8, resumes at 13, finishes at 16. How long did it *wait*?
- **Sample Arabic.** "الـ process وصلت عند 2، وأول مرة لمست الـ CPU كانت عند 5. ناس كتير بتقول يبقى استنت 3. بس كمّل بعينك على الخط: عند 8 اتشالت من على الـ CPU ورجعت الـ ready queue لحد 13. يعني استنت مرتين: 3 وبعدين 5. المجموع 8 مش 3."
- **Needs first.** 4.1.
- **Explain in steps.** Colour each millisecond running or ready. Count ready (8). Count the stay (14). Subtract running (6). Only now write `WT = TAT − Burst`.
- **Worked example.** TAT = 16 − 2 = 14. WT = 14 − 6 = 8; by counting, 3 + 5 = 8. RT = 5 − 2 = 3. Reverse check: arrival + burst + waiting = 2 + 6 + 8 = 16.
- **Visual.** The second tab of `DispatchAndCriteria`, moved out to stand alone, with clickable wait segments.
- **Exam patterns.** Definitions: 2020 Q2.45, 2018 Q1.9; throughput against response: 2015 Q1.11, 2019 Spring Q1.11. Every calculation item.
- **Edge cases.** `FirstStart − Arrival` equals waiting only if the process is never interrupted. The formula assumes one CPU burst with no I/O inside it; say so.
- **Checkpoint.** "Arrival 3, burst 4, first start 6, finish 12. WT and RT?" TAT 9, WT **5**, RT **3**. WT 3 means the second wait was missed; WT 9 means the burst was not removed.

### 4.3 Decision points (1C)

- **Understand.** One question separates them: *could the running process have continued?*
- **Open with.** Two processes left the CPU. One asked for the disk, one was removed by a timer. Is that the same event?
- **Sample Arabic.** "اسأل سؤال واحد: الـ process اللي كانت running، كانت تقدر تكمّل ولا لأ؟ لو طلبت I/O أو خلصت، هي اللي سابت الـ CPU، يبقى nonpreemptive. لو كانت تقدر تكمّل والـ OS شالها، يبقى preemptive."
- **Worked example.** Classify: `read()` on a file → 1, nonpreemptive. Quantum ends → 2, preemptive. Disk finishes for P2 while P1 runs → 3, a preemptive scheduler *may* act. `exit()` → 4, nonpreemptive.
- **Trap.** Point 3 moves P2, not P1. The scheduler may keep P1. "A decision may take place" is not "preemption happens".
- **Visual.** `DecisionPoints`: hide the kind until the student answers the one question.
- **Exam patterns.** 2020 Q2.43 (two defensible options; keep unscored), 2017 Q1.10, 2015 and 2019 Spring Q1.12, 2020 Q2.47, 2023 Q2.46.
- **Checkpoint.** "FCFS is running P1. P2's disk read completes. Does the CPU change hands?" No: P2 joins the tail of the ready queue. "Yes" confuses becoming ready with being dispatched.

### 4.4 FCFS and convoy (2A)

- **Open with.** A print shop: one student with 240 pages stands in front of two with 30 pages. Limit of the analogy: people can leave a queue; processes cannot.
- **Sample Arabic.** "إنت واقف في مكتبة التصوير ومعاك ورقتين، واللي قدامك معاه مذكرة 240 صفحة. محدش ظلمك، هو وصل قبلك. بس إنت وكل اللي وراك هتستنوا عشانه. ده بالظبط الـ convoy effect: شغل قصير واقف ورا شغل طويل."
- **Worked example.** Keep the two charts (24, 3, 3). Before the second, ask: "Same work, new order. Does the finish of the whole set change? Does average waiting change?" It still ends at 30; average waiting drops from 17 to 3.
- **Not starvation.** The queue ahead of you is finite and nobody can pass you.
- **Exam patterns.** 2024 Q1.2, 2023 Q2.43, 2020 Q1.14, 2018 Q1.11.
- **Checkpoint.** Bursts 12, 2, 1 at time 0, in that order: (0 + 12 + 14)/3 = **8.67**. In order 1, 2, 12: (0 + 1 + 3)/3 = **1.33**. An answer of 13.67 averaged finish times (12, 14, 15).

### 4.5 SJF, and why it is optimal (2B)

- **Understand.** A short job in front costs the others little.
- **Open with.** Two jobs, 8 and 2, both ready. Which first?
- **Explain in steps.** Long first: waits 0 and 8, total 8. Short first: 0 and 2, total 2. Swapping a long job that sits just before a short one saves the difference (8 − 2 = 6) and changes nobody else. Repeat until no such pair is left: the list is sorted. The argument is [GENERAL]; the result is [COURSE].
- **Worked example with arrivals.**

| Time | Ready (burst) | Choose | Why |
| --- | --- | --- | --- |
| 0 | P1(7) | P1 | Only one present |
| 7 | P2(4) P3(1) P4(4) | P3 | Shortest |
| 8 | P2(4) P4(4) | P2 | Tie; arrived at 2, before 5 |
| 12 | P4(4) | P4 | Only one left |

- **Check.** 7 + 1 + 4 + 4 = 16 = last finish. WT 0, 6, 3, 7, average 4.
- **Mistakes.** Sorting all bursts at time 0 and starting with P3, which has not arrived.
- **Exam patterns.** Optimality: 2024 Q1.3, 2023 Q1.20, 2020 Q1.15 and Q2.50. Calculation: 2019 Spring Q6, 2019 Fall Q6, 2017 Q5, 2016 Q7, 2015 Q4.
- **Checkpoint.** "P1 has burst 10 at time 0; P2 has burst 1 at time 1. When does P2 start under nonpreemptive SJF?" At **10**, after waiting 9. Answering 1 means the student preempted. This also corrects E4.

### 4.6 SRTF (2C)

- **Understand.** SJF asks only when the CPU is free. SRTF also asks at each arrival, using what is *left*.
- **Open with.** The checkpoint above: P2 needs 1 ms and waits 9. What if we could stop P1?
- **Sample Arabic.** "في SJF كنا بنسأل مين الأقصر لما الـ CPU يفضى بس. في SRTF هنسأل نفس السؤال كمان مع كل process توصل. وخد بالك: هنقارن burst اللي وصلت بالباقي من اللي شغالة، مش بالـ burst الأصلي بتاعها. لو الاتنين زي بعض، سيب اللي شغالة تكمّل."
- **Worked example (C-02, decisions visible).**

| Time | Event | Running, left | Compare | Result |
| --- | --- | --- | --- | --- |
| 0 | P1 arrives | – | CPU free | P1 runs |
| 2 | P2(4) arrives | P1, 5 | 4 < 5 | P2 preempts |
| 4 | P3(1) arrives | P2, 2 | 1 < 2 | P3 preempts |
| 5 | P3 ends, P4(4) arrives | – | P1 5, P2 2, P4 4 | P2 runs |
| 7 | P2 ends | – | P1 5, P4 4 | P4 runs |
| 11 | P4 ends | – | P1 5 | P1 runs to 16 |

  Finish 16, 7, 5, 11. TAT 16, 5, 1, 6. WT 9, 1, 0, 2 → **3**. Check: slices 2+2+1+2+4+5 = 16.
- **Faded version**, platform-authored: `P1(0,6) P2(2,4) P3(3,2) P4(5,1)` with the *Compare* column blank. At 2: 4 < 4 is false, P1 stays. At 3: 2 < 3, P3 preempts. At 5: P4. At 6: P1's 3 beats P2's 4. Chart P1 0–3, P3 3–5, P4 5–6, P1 6–9, P2 9–13. WT 3, 7, 0, 0 → **2.5**.
- **Vary one thing.** "Make P2's burst 3. What changes at time 2?" 3 < 4, so P2 preempts.
- **Mistakes.** Comparing with the original burst; preempting on equality; reading response 0 as waiting 0 (P1 above has RT 0 and WT 9).
- **Exam patterns.** 2023 Q3.62, 2019 Spring Q6, 2018 Q6, 2017 Q5, 2015 Q4; statement: 2019 Fall Q1.9.
- **Checkpoint.** "Who paid for the better average, and what if short jobs keep arriving?" P1 (waiting 0 → 9); starvation. "Convoy effect" is wrong: P1 is behind short jobs, not in front of them.

### 4.7 Predicting the next burst (2D)

- **Open with.** You guessed the trip takes 10 minutes; today it took 6. What do you guess for tomorrow? Halfway: 8.
- **Explain in steps.** `t` is what happened, `τ` is what we had guessed; new guess = alpha of the first plus the rest of the second. Then the formula.
- **Worked example.** Keep the lecture trace 10 → 8 → 6 → 6 → 5 → 9 → 11 → 12. Then vary alpha on `τ0 = 8`, `t = 4, 6, 12`: alpha 0.5 gives 6, 6, 9; alpha 0.25 gives 7, 6.75, 8.06. Smaller alpha reacts more slowly.
- **Edge cases.** Alpha 0 never learns; alpha 1 copies the last value.
- **Evidence.** [COURSE] slides 6.15 to 6.17; no item in the audited finals. Keep it to one screen.
- **Checkpoint.** `τ = 12, t = 4, alpha = 0.5` → **8**; alpha = 1 → **4**. Answering 12 for alpha = 1 swapped the two terms.

### 4.8 Priority, starvation, aging (3A)

- **Understand.** The rule is "best priority among those present". Two switches must be read from the question: direction and mode.
- **Open with.** An emergency ward: arrival order is the wrong rule there.
- **Sample Arabic.** "قبل ما ترسم أي حاجة، دوّر في السؤال على جملة زي a lower value means a higher priority. في محاضرتنا الرقم الأصغر هو الأهم، بس مش كل كتاب ماشي كده. اكتب القاعدة فوق الـ Gantt chart وبعدين ابدأ."
- **Worked example.** `P1(0,5,pri 2) P2(1,3,pri 4) P3(2,4,pri 3) P4(4,2,pri 5)`, platform-authored. One table, four readings:

| Direction | Mode | Gantt | WT P1..P4 | Avg |
| --- | --- | --- | --- | --- |
| Smaller is higher | Nonpreemptive | P1 0–5, P3 5–9, P2 9–12, P4 12–14 | 0, 8, 3, 8 | 4.75 |
| Smaller is higher | Preemptive | same chart: nobody beats P1 | 0, 8, 3, 8 | 4.75 |
| Larger is higher | Nonpreemptive | P1 0–5, P4 5–7, P2 7–10, P3 10–14 | 0, 6, 8, 1 | 3.75 |
| Larger is higher | Preemptive | P1 0–1, P2 1–4, P4 4–6, P3 6–10, P1 10–14 | 9, 0, 4, 0 | 3.25 |

  Last row: at 1, 4 beats 2, so P2 preempts. At 2, 3 does not beat 4. At 4, P2 ends and P4 (5) arrives, so P4 runs.
- **Aging with numbers.** P_low has priority 8; new jobs arrive with 2 or 3. Improve by 2 per step: 8, 6, 4, 2. At step 3 it beats a job of priority 3. This matches the existing visual.
- **Exam patterns.** Calculation: 2023 Q3.64, 2019 Fall Q6, 2018 Q6. Aging: 2024 Q1.6, 2020 Q2.49. SJF as priority: 2020 Q2.48. No audited final asks a preemptive-priority calculation; teach it once as [COURSE].
- **Mistakes.** Starting 2023 Q3.64 with P2 because its priority is 1, although it arrives at 1.
- **Checkpoint.** 2023 Q3.64's data, but "a *higher* value means a higher priority", nonpreemptive. P1 0–5, P3 5–13, P4 13–19, P2 19–22; WT 0, 18, 3, 10 → **7.75**. An answer of 5.25 means the direction was not read.

### 4.9 Round Robin with a real queue (3B)

- **Understand.** RR is FCFS with a time limit. The *queue*, not the table, decides who is next.
- **Open with.** Students share one microphone, 3 minutes each. Whoever is not finished goes to the back.
- **Sample Arabic.** "أكبر غلطة في RR إنك تلف على الـ processes بترتيب P1, P2, P3, P4 من الجدول. متعملش كده. ارسم الـ ready queue جنب الرسمة، وكل ما slice تخلص اعمل 3 حاجات بالترتيب: دخّل اللي وصلوا، رجّع اللي اتقاطعت لو لسه مخلصتش، وخد اللي في الأول."
- **Explain in steps.** All at 0 first (24, 3, 3). Then arrivals without a tie. Then one tie.
- **Worked example A, running set, q=3, no tie.**

| Slice | Left after | Arrived during | Queue after |
| --- | --- | --- | --- |
| P1 0–3 | 4 | P2 at 2 | P2, P1 |
| P2 3–6 | 1 | P3 at 4, P4 at 5 | P1, P3, P4, P2 |
| P1 6–9 | 1 | – | P3, P4, P2, P1 |
| P3 9–10 | 0 | – | P4, P2, P1 |
| P4 10–13 | 1 | – | P2, P1, P4 |
| P2 13–14 | 0 | – | P1, P4 |
| P1 14–15 | 0 | – | P4 |
| P4 15–16 | 0 | – | empty |

  WT 8, 8, 5, 7 → 7. Slice check: ⌈7/3⌉ = 3, ⌈4/3⌉ = 2, 1, 2.
- **Worked example B, tie.** Keep the present trace, label it `Final 2024 Q2.3a`, split the last row into 18–19 and 19–21, and mark the quiz item "solved in the lesson".
- **Independent problem**, platform-authored: `P1(0,6) P2(2,3) P3(4,5) P4(6,2)`, q=2.
  - Arrival-first: P1 0–2, P2 2–4, P1 4–6, P3 6–8, P2 8–9, P4 9–11, P1 11–13, P3 13–16. WT 7, 4, 7, 3 → **5.25**.
  - Preempted-first: P1 0–4, P2 4–6, P1 6–8, P3 8–10, P2 10–11, P4 11–13, P3 13–16. WT 2, 6, 7, 5 → **5**.
- **On paper.** Write "Tie: the new arrival enters before the preempted process", then be consistent. If no option matches, try the other rule before doubting the method.
- **Bound.** With 4 ready processes and q=3, the three in front use at most 9 before your turn: `(n − 1)q`.
- **Mistakes.** Building the queue in table order. In 2023 Q3.63 that gives 10.25, a printed option, while the correct values are 9.75 or 9.25. In 2020 Q3.63–66 the same mistake with q=3 reproduces an option in all four items.
- **Exam patterns.** An RR calculation is in every unique final (section 6).
- **Checkpoint.** "At t=6 P3 ends a slice with 2 left, and P5 arrives. Queue before: P1. Queue after, arrival-first?" P1, P5, P3. "P5, P3, P1" put the arrival at the head.

### 4.10 Quantum size and context-switch gaps (3C)

- **Open with.** Passing the microphone takes 1 minute. If each turn is 1 minute, half the hour is lost.
- **Explain in steps.** One process of 10: q=12 gives 0 switches, q=6 gives 1, q=1 gives 9 [COURSE] slide 6.27. For full slices, efficiency = q/(q + CS): with CS=1, q=1 → 50%, q=4 → 80%, q=9 → 90% [GENERAL]. Then the rule "q large compared with the switch".
- **Worked example.** 2016 Q7, labelled as such, with the first gaps spelled out: P1 0–2; at 2, P2 arrives and P1 is not finished, so the queue is P2, P1; the next process differs, so gap 2–3; P2 3–5 and finishes; gap 5–6; P1 6–8. Then the rest. Useful 16, gaps 8, total 24, utilization 66.7%.
- **Independent problem**, platform-authored: `P1(0,5) P2(1,3) P3(2,4)`, CS=1. RR q=3: P1 0–3, gap, P2 4–7, gap, P3 8–11, gap, P1 12–14, gap, P3 15–16. TAT 14, 6, 14 → **11.33**; utilization 12/16 = **75%**. SJF: P1 0–5, P2 6–9, P3 10–14. TAT 5, 8, 12 → **8.33**; 12/14 = 85.7%. No tie occurs.
- **Edge cases.** Is there a gap before the first process? (2016 says no.) Is there one if the same process continues? The site accepts both readings in the preempted-first case: keep.
- **Exam patterns.** Large q is FCFS: 2024 Q1.7, 2023 Q1.21, 2020 Q2.46. Smaller q and efficiency: 2016 Q1.19, 2015 and 2019 Spring Q1.13. Overhead calculation: 2016 Q7 only.
- **Checkpoint.** "Halving q from 8 to 4 with CS=1: does efficiency go up?" No: 8/9 = 88.9% becomes 4/5 = 80%.

### 4.11 MLQ and MLFQ (4A)

- **Open with.** One queue, one rule: RR adds switching to the batch job, FCFS annoys the person typing.
- **Sample Arabic.** "عندك نوعين من الشغل: واحد بيكتب في editor وعايز رد فوري، وواحد بيحسب حاجة هتاخد ساعة ومش فارق معاه يستنى. لو حطيتهم في queue واحدة هتظلم حد فيهم. فالحل إن كل نوع يبقى له queue وله rule تناسبه."
- **Explain in steps.** Two queues. New problem: how to share the CPU *between* them; fixed priority can starve, 80/20 does not. Next problem: we guessed the type wrong, so let processes move: MLFQ.
- **Worked example.** A 5, B 20, C 40, all at 0; Q0 = 8, Q1 = 16, Q2 FCFS. A 0–5 done. B 5–13, left 12, to Q1. C 13–21, left 32, to Q1. B 21–33 done. C 33–49, left 16, to Q2. C 49–65 done. Total 65 = 5 + 20 + 40. It is the simulator's first preset, so the student can check it there.
- **Reason, not list.** Short jobs finish in Q0 without anybody declaring them short.
- **Exam patterns.** 2023 Q1.22, Q2.44; movement 2019 Fall Q1.10, 2018 Q1.13, 2017 Q1.9; quantum-size essay 2016 Q5.
- **Checkpoint.** "A job needs 30 ms. How much runs in each queue?" 8 in Q0, 16 in Q1, 6 in **Q2**. "It ends in Q1" means the first 8 were not counted.

### 4.12 Many CPUs (4B)

- **Open with.** CPU 0 has four waiting processes; CPU 1 is idle. How can that happen? Only if each CPU has a private queue.
- **Explain in steps.** Shared queue: no imbalance, but CPUs contend for it. Private queues: imbalance → balancing. Moving costs: the old CPU's cache holds the process's data → affinity. Soft is a preference, hard is a rule. NUMA adds a second reason: memory near the old CPU.
- **Two words to separate.** *Load sharing*: work can be divided among CPUs. *Load balancing*: keeping it even.
- **Worked example.** Queues 4 and 0. Push: a periodic task moves two → 2 and 2. Pull: idle CPU 1 takes one → 3 and 1.
- **Exam pattern.** 2023 Q2.45.
- **Checkpoint.** "All CPUs share one ready queue. Which migration is needed?" Neither. Choosing pull ignores that an idle CPU already reads the same queue.

### 4.13 Evaluation methods and Little (5)

- **Open with.** "RR or SJF for our server?" What evidence would convince a manager?
- **Explain in steps.** Set the target first (response under 1 s). Then: paper and pencil on one workload; formulas on averages; a program that replays a recording; the real system. Each fixes a limit of the previous one and costs more.
- **Remove repetition.** Keep the table (146), delete the opening cards (38), shorten 128-136.
- **Essay frame.** One line per method, *what it does / one plus / one minus*, opened by "define criteria".
- **Little, worked.** 7 arrive per second and each stays 2 s, so 14 are inside at any moment; then `n = λW`. Unit check: 12 arrive per **minute** and wait 30 **seconds**: λ = 0.2/s, n = **6**, not 360.
- **Exam pattern.** 2024 Q2.1 (10 marks) and 2018 Q7 (8 marks). Little's formula has no calculation item in the audited finals. [COURSE]
- **Checkpoint.** "A recording of yesterday's events is replayed under three algorithms. Which method?" Simulation with a trace tape. "Implementation" is wrong: no real scheduler was changed.

## 5. Improvement tasks

Paths relative to `src/subjects/os/`.

| ID | Priority | Problem | Solution | Benefit | Files | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| OS6-01 | Critical | Essays pass when reversed and fail when correctly paraphrased (E2) | Until grading understands pairings, show rubric and model answer for self-marking and do not score. Then require quantum size and queue in the same clause, add forbidden reversed pairs and synonyms (brief, lengthy). Add the four test answers of E2 as tests | Students are not told a wrong idea is right | `lib/grading.ts`, `data/chapter6/questions.ts`, `lib/grading.test.ts` | Shared with other chapters |
| OS6-02 | Critical | Wrong explanation for 2020 Q3.63–66 (E1) | Rewrite: printed q=2 gives WT(P1) 6 or 2, TAT(P2) 19 or 21, WT(P4) 9, avg 15.5 or 15. Then show that q=3 with table order fits all four, marked as inference. Unscore Q3.64 and Q3.66, or accept with the note | Removes a false rule-detection trick | `data/chapter6/questions.ts`, `data/chapter6/exams.ts`, `data/chapter6.test.ts` (count of flagged items), final-assessment list unaffected | – |
| OS6-03 | High | "Optimal" SJF against 4 > 3; convoy claim (E4) | Text of 4.5; "SJF reduces, SRTF removes"; condition of optimality | Resolves a visible contradiction | `sections/s2-fcfs-sjf.ts`, `cheatsheet.ts` | – |
| OS6-04 | High | Charts appear finished | Decision tables of 4.5, 4.6, 4.9 as C-02, chart revealed after the choices | Teaches choosing | `sections/s2`, `s3`, `components/content/GanttBlock.tsx`, `types.ts` | C-02 |
| OS6-05 | High | Two exam items are pre-solved without a label | Label both; remove from the scored assessment or replace; add the independent problems of 4.9 and 4.10 | Honest readiness score | `sections/s3`, `data/chapter6/index.ts` | Question origin other than `historical` |
| OS6-06 | High | No practice inside lessons | Checkpoints of 4.1 to 4.13, two to four per lesson | Errors caught early | all five sections | C-01 |
| OS6-07 | High | Formulas before a timeline | Reorder lesson 1 as 1A, 1B, 1C; move the five-step method to the end of 2B | Formula has meaning | `sections/s1`, `s2`, `DispatchAndCriteria.tsx` | – |
| OS6-08 | High | Formal Arabic that mirrors English | Rewrite with the openings above; one term per concept (`ready queue`, `quantum`) | Reads like a TA | all five sections, `cheatsheet.ts` | OS6-07 |
| OS6-09 | High | RR in table order is not shown as an error | C-04 with 2023 Q3.63: 10.25 against 9.75 | Blocks the most tempting wrong option | `sections/s3`, `questions.ts` (`c6-calc-rr`) | – |
| OS6-10 | Medium | No larger-is-higher example | Four-reading table of 4.8; `priorityOrder` already exists | Direction is practised | `sections/s3` | – |
| OS6-11 | Medium | Lab and simulators do not ask | Predict mode | Active use | `SchedulingLab.tsx`, `MlfqSim.tsx` | C-06 |
| OS6-12 | Medium | 27% (E3) | "from 40% to 100%", ask first | Correct number | `BurstCycle.tsx:44-45` | – |
| OS6-13 | Medium | Arrival during a switch is ignored in SRTF and preemptive priority with CS | Choose after the switch, or disable CS there; test with P1(0,10) P2(1,5) P3(2,1) | Lab obeys its own rule | `lib/scheduling.ts`, tests | Convention decision |
| OS6-14 | Medium | Multiprocessor part is compressed | 4.12 as its own part with a checkpoint | Separates sharing and balancing | `sections/s4` | OS6-06 |
| OS6-15 | Medium | Evaluation told three times; no Little unit check | Cuts and unit example of 4.13 | Shorter, usable | `sections/s5` | – |
| OS6-16 | Medium | No method per exam pattern | C-05 cards from section 6 | Transfer | `sections/s2`, `s3`, `s5` | C-05, `EXAM_EVIDENCE.md` |
| OS6-17 | Low | Silent change of slide 6.14; "standard" tie rule | C-08 notes | Trust | `sections/s2:114`, `s3:327` | C-08 |
| OS6-18 | Low | Invented accuracy and cost bars; flat from q=6 | "Relative order only"; correct caption | Precision | `EvaluationWorkbench.tsx:23-26`, `s3:383` | – |
| OS6-19 | Low | No prerequisite line | C-07 to Chapter 3 states and Chapter 1 timer | Easier start | all sections | C-07 |

Count: 2 Critical, 7 High, 7 Medium, 3 Low.

## 6. Exam strategy

**Evidence.** Nine unique finals; undated copy A is Final 2023 and undated copy B is Final 2018 and neither is counted. Marks and formats are in `EXAM_EVIDENCE.md`: Chapter 6 carries about 111 of 540 marks. Printed marks for the calculation question: 9 (2015, 2017, 2019 Spring), 8 (2016, 2019 Fall), 10 (2018), 5 (2024).

| Pattern | Papers | Type |
| --- | --- | --- |
| Table → Gantt → WT/TAT | 9 of 9: 2024 Q2.3a, 2023 Q3.61–64, 2020 Q3.63–66, 2019 Spring Q6, 2019 Fall Q6, 2018 Q6, 2017 Q5, 2016 Q7, 2015 Q4 | Calculation |
| – with RR | 9 of 9, same items | Calculation |
| – with FCFS | 6: 2023, 2019 Spring, 2019 Fall, 2018, 2017, 2015 | Calculation |
| – with nonpreemptive SJF | 5: 2019 Spring, 2019 Fall, 2017, 2016, 2015 | Calculation |
| – with SRTF | 5: 2023, 2019 Spring, 2018, 2017, 2015 | Calculation |
| – with Priority, smaller is higher | 3: 2023, 2019 Fall, 2018 | Calculation |
| – with context-switch overhead | 1: 2016 | Calculation |
| Name the weakness (convoy, starvation, aging) | 2024, 2023, 2020, 2019 Fall, 2018 | Concept |
| Quantum too large or too small | 2024, 2023, 2020, 2019 Spring, 2016, 2015 | Concept |
| MLFQ moves between queues | 2019 Fall, 2018, 2017 | Concept |
| Evaluation-methods essay | 2024 Q2.1 (10 marks), 2018 Q7 (8 marks) | Essay |
| Quantum sizes across levels | 2016 Q5 (5 marks) | Essay |

2015 Q4, 2017 Q5 and 2019 Spring Q6 use the same data: three papers, one problem.

**Traps in the evidence.**

- One stem, two answers: "What is the main objective of CPU scheduling?" is *Maximize CPU utilization* in 2024 Q1.1 and *allocate CPU time according to some criteria* in 2023 Q2.42, where maximizing utilization is not offered. Teach reading the options.
- 2019 Fall Q6 lists P1..P5 but states arrival order P3, P5, P1, P4, P2.
- 2015 Q4 lists P1 first, but P5 arrives at 0.
- Printed options can be wrong: 2023 Q3.63.

**How to teach each (recommendation).** Calculation: write the rule line (mode, direction, tie, CS), decision table, chart, total check, TAT, WT. Practise with the same data under a changed rule. Concept: pair each algorithm with one failure and one cure. Essay: the one-line frame, then self-mark.

## 7. Learning experience

| Interaction | Question answered | States | Input | Feedback | Reuse |
| --- | --- | --- | --- | --- | --- |
| Next-process chooser | Who runs now? | Ready list with remaining, arrival, priority at each decision | Click a process, or "keep running" | Names the rule broken: not arrived, used original burst, preempted on a tie, wrong direction | `SchedulingLab` decisions already hold time, ready set, cause; wrap in C-06 |
| RR queue builder | What is the queue now? | Slice end with arrivals | Place arrivals and the preempted process | If table order was used, shows the average it leads to | `gantt-priority-rr`, `rrTie` |
| Wait painter | How long did it wait? | Timeline 2–16 | Click ready segments | Total against 8; missing segment highlighted | `DispatchAndCriteria`, tab 2 |
| Quantum slider | What does a small q cost? | q 1–12, CS 0/1 | Predict up or down, then move | Utilization and switches | `QuantumExplorer` |
| MLFQ stepper | Where does the job go? | Q0, Q1, Q2, remaining | Predict queue and remaining | Subtraction shown | `MlfqSim` |

Do not add new visuals for FCFS, prediction or evaluation; the present ones are enough. All of the above must work by keyboard and give the reason as text.

## 8. Completion criteria

1. Every number in lessons and explanations is produced by `lib/scheduling.ts` or tested against it, and the tests include both tie rules.
2. The E2 answers grade as: reversed, zero; paraphrase, full, or the items are self-marked.
3. The explanation of 2020 Q3.63–66 states both facts of E1, and lesson, bank and audit notes agree.
4. No scored item is solved in a lesson without the label.
5. Each of FCFS, SJF, SRTF, Priority and RR has one visible decision table and one unseen problem.
6. No formula appears before a numeric case. Each lesson has two to four checkpoints.
7. An Egyptian reader accepts the Arabic aloud.
8. Two new students score at least 4 of 5 below without help.

**Exit questions (unseen, platform-authored).**

1. `P1(0,6) P2(2,3) P3(4,5) P4(6,2)`, SRTF. Average waiting? P1 0–2, P2 2–5, P1 5–6, P4 6–8, P1 8–11, P3 11–16; WT 5, 0, 7, 0 → **3**.
2. Same data, RR q=4, arrival-first. P1 0–4, P2 4–7, P3 7–11, P1 11–13, P4 13–15, P3 15–16; WT 7, 2, 7, 7 → **5.75**. Preempted-first gives 4.75.
3. `P1(0,3) P2(5,4) P3(6,2)`, SRTF. P1 0–3, idle 3–5, P2 5–6, P3 6–8, P2 8–11; WT 0, 2, 0 → **0.67**; utilization 9/11 = **81.8%**.
4. A student reports waiting 0 for a process because it started on arrival, but its chart shows it twice. Find the error. The value is response time; waiting = finish − arrival − burst.
5. A job of 50 ms enters the MLFQ (8, 16, FCFS) alone. Time in Q2? 50 − 24 = **26 ms**.
