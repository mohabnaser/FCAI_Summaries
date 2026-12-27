# Operating Systems · Chapter 3 (Processes): Improvement Plan

The chapter covers the lecture almost completely and its past-exam bank is sound: no wrong key was found in the scans. It does not yet teach a beginner to *reason* about processes. `fork()` is reduced to `2^n`, state changes are listed but never traced over time, and the IPC lesson goes from one comparison table to the next. The main work is to add traced examples with predictions, repair a small set of misleading statements (the most serious is where a child resumes after `fork()`), replace the keyword grading of essays, which currently accepts reversed answers, and rewrite the lesson Arabic, which is formal Modern Standard Arabic.

**Path aliases used below**

| Alias | File |
| --- | --- |
| `S1` | `src/subjects/os/data/chapter3/sections/s1-process-concept.ts` |
| `S2` | `src/subjects/os/data/chapter3/sections/s2-scheduling.ts` |
| `S3` | `src/subjects/os/data/chapter3/sections/s3-operations.ts` |
| `S4` | `src/subjects/os/data/chapter3/sections/s4-ipc.ts` |
| `S5` | `src/subjects/os/data/chapter3/sections/s5-client-server.ts` |
| `Q` | `src/subjects/os/data/chapter3/questions.ts` |
| `LEDGER` | `src/subjects/os/data/chapter3/exams.ts` |
| `VIS/` | `src/subjects/os/components/visuals/chapter3/` |

## 1. Overview

**Topics.** Program and process; address space; five states; PCB; scheduling queues; three schedulers; process mix; context switch; process tree; `fork`/`exec`/`wait`/`exit`; termination; shared memory and the circular buffer; message passing (naming, blocking, buffering); sockets, RPC, pipes, RMI.

**Learning objectives.** After the chapter a student can:

1. Place any variable or value of a small C program in text, data, heap, stack or PCB, and justify it.
2. Trace two processes through states and queues for a given event list, and name the event behind each arrow.
3. List in order what the kernel saves and loads in a context switch, and explain why the time is overhead.
4. Decide which scheduler is responsible for a described decision.
5. Trace a C program with `fork`, `exec` and `wait`: count processes, count printed lines, give variable values, and say which orders are possible.
6. Compute the item count and full/empty condition of a circular buffer from `in` and `out`.
7. Trace a sender and receiver under zero, bounded and unbounded capacity.
8. Choose between direct and indirect naming, and among sockets, RPC, pipes and RMI, for a described situation.

**Prerequisites.** Interrupts, timer and dual mode (Chapter 1); system calls (Chapter 2); C functions, local and global variables, `malloc`, `if`/`else`, `for`. No lesson states any of these.

**Files audited.** All five sections, `Q` (44 questions), `LEDGER`, `index.ts`, `cheatsheet.ts`, all seven files in `VIS/`, `chapter3.test.ts`, `sections.test.ts`, `components/quiz/QuestionMeta.tsx`, `lib/grading.ts`, and the cross-referenced fork and IPC questions in `data/chapter2/questions.ts`.

| Dimension | Score | Reason |
| --- | :---: | --- |
| Conceptual clarity | 3 | Correct and organised, but S1 opens with a definition (`S1:27`) and then a comparison of the two things just named (`S1:34`). |
| Prerequisites | 2 | None stated. The TLB (`S2:184`), stack frames and JVM appear without support. |
| Explanation depth | 2 | `fork()` duplication, "returns twice", waiting versus ready, and rendezvous get one line each. |
| Examples | 2 | One traced program (`VIS/ForkTrace.tsx`). No state trace, no `fork` output example, no numeric buffer example. |
| Problem-solving skills | 2 | No method is taught for any question type. `2^n` is offered as a result to remember (`S3:134-141`). |
| Exam alignment | 4 | 72 occurrences mapped and checked. Loses a point because wording notes never reach students. |
| Visual learning | 4 | Seven faithful visuals. The state diagram and fork trace follow slides 3.8 and 3.26. |
| Interactivity | 2 | Good simulators, but students press *Next* without predicting (only `ProcessMemory` asks for an answer), and essay feedback is unreliable: six of six wrong test answers passed. |
| Common mistakes | 3 | Useful `trap` texts, stated as warnings rather than shown through a counterexample. |
| Content accuracy | 4 | Mostly faithful. Four confirmed errors and five points to qualify (section 2). |
| **Overall** | **2.8** | Strong reference, weak first lesson. |

## 2. Sources and accuracy

**Compared.** Lecture PDF *Chapter 3 – Processes (2)* (51 pages; slides 3.8, 3.10, 3.11, 3.15, 3.16, 3.19, 3.25, 3.26, 3.31, 3.53, 3.54, 3.57, 3.59 and 3.62 inspected as images); the transcript `sources/3rd-year/os/chapter3.md`; scans of Finals 2015, 2016, 2017, 2018 (clean and handwritten copies), 2020, 2023, 2024 and the undated annotated copy; typed keys of Final 2019 Spring and 2019 Fall.

### Confirmed errors

| # | Site says | Correct | Source |
| --- | --- | --- | --- |
| E1 | `S3:106`, Arabic: both processes continue "من السطر التالي لـ `fork()` مباشرة" (from the *line after* `fork()`). | Both continue at the **return from** `fork()`. In `pid = fork();` the assignment still has to run in each process, which is why `pid` differs. If the child really began on the next line, its `pid` would never be set and the `if` could not work. The English "right after `fork()`" is acceptable but should be made precise. | Slide 3.26 code; the site's own trace, `VIS/ForkTrace.tsx:63-70` |
| E2 | `Q:1324` says option (c) of the zero-capacity item "is unbounded capacity"; `Q:1318` repeats it. The option is "the sender keeps sending and the messages **don't wait in the queue**". | It describes none of the three. With unbounded capacity the sender never waits, but the messages **do** wait in the queue. Write: "The first half resembles unbounded capacity, but there the messages are stored in the queue. No capacity type matches." | Slide 3.44 |
| E3 | `Q:924-925` tells students the official three-sentence answer includes "CPU registers, **program counter**, and memory allocation". | The typed key says "the values of all the CPU registers in addition to memory allocation", plus architecture-specific operations. The program counter is a correct addition, from slides 3.9 to 3.11, but it is the site's, not the key's. Label it so. | Final 2019 Spring, Q4 key |
| E4 | `data/chapter2/questions.ts:592` (shown in S3 as a cross-reference) says the undated copy prints "creat() and terminate()". | The scan prints `create() and terminate ()`, the same as Final 2023. Delete the note. Chapter 2 owns the file. | Undated annotated copy, page 4, Q37 |

### Points to qualify

- **"PID is NEVER on the stack"** (`S1:119`, and the `pid` item in `VIS/ProcessMemory.tsx`). The process's own identity is kept in the PCB, and the Final 2020 answer (d) stands. But the program at `S3:172` declares `pid_t pid;` inside `main`, so a local variable holding the *child's* PID is on the parent's stack. A careful student will notice. Say: "the OS keeps the process number in the PCB; a program may also hold a copy in an ordinary variable".
- **Fork branch of the queueing diagram** (`S2:78`, `VIS/QueueingContextSim.tsx` route `fork`): "Waits while child executes". This matches slide 3.16, but slide 3.23 says the parent may also run concurrently, as `S3:89` states. `fork()` alone does not block the parent; `wait()` does. Add that sentence in both places.
- **`exit` arrow** (`S1:196`): "normal completion, fatal error, or aborted". The diagram draws only running → terminated, yet a parent can end a child that is ready or waiting. Mark the diagram as simplified. **[GENERAL]**
- **`abort()` as "system call allowing a parent to terminate a child"** (`S3:267`). This is the lecture's wording (slide 3.28) and must be kept for the exam. In real UNIX `abort()` ends the caller and `kill()` signals another process. Add one line tagged **[GENERAL]** so programming knowledge does not clash with the course answer.
- **Final 2020 Q2.29** (all CPU-bound: "full, lot"). The site's handling, unscored with both readings explained (`Q:580-585`), is right. Keep it.

### Not in the supplied sources

- The `2^n` rule, printed-output questions, and `fork` in loops or conditions are in neither the lecture nor any of the nine distinct finals. The section `tldr` and the visual title present `2^n` as core content (`S3:13`, `S3:152`). Teach it, because it tests understanding of `fork`, but tag it **[GENERAL]**.
- Ephemeral ports above 1024 as a rule, passing Java objects in RMI (`S5:217`), and "mailbox disappears when owner terminates" (`cheatsheet.ts:216`) come from the textbook. The textbook was not supplied.
- **Midterms 2021 and 2022** exist only as transcripts (`sources/3rd-year/os/midterm_2021.md`, `midterm_2022.md`); no PDF was available. They contain about 13 Chapter 3 items, and `coverage.test.ts:35` deliberately forbids midterm IDs. This plan does not count them as evidence. They are good models for platform-authored practice.

### Exam ledger check

`LEDGER` lists 72 relevant occurrences. The undated annotated copy duplicates Final 2023, so 64 are distinct printings. All were found on the scans and no Chapter 3 item was missed. Discrepancies:

1. **No `sourceRefs[].note` is ever displayed.** `components/quiz/QuestionMeta.tsx:37-40` prints only paper and question number. Students therefore never see that Final 2023 Q2.33 prints different option wording (`Q:379`), that Final 2016 Q1.16 is clipped (`Q:1151`), or that two versions of an item exist.
2. **Final 2016 Q1.16** is legible only up to "the messages are sent to and". The rest is inferred from Final 2023 Q1.28. The inference is reasonable, but the student must be told.
3. **Key provenance is invisible.** `answerStatus` distinguishes an official key from a derivation, but the interface shows a badge only for `needs-review`.
4. **Student marks disagree with the answers in places.** On the 2016 scan a student appears to have marked Q1.17 (pair of sockets) false and Q1.18 (process passive) true. Both are wrong; the site is right. In the 2018 handwritten copy, Q1.12 is answered "ready state / terminated state". Use these as evidence of real misconceptions, never as keys.
5. **Worth cross-referencing.** Final 2020 Q2.43 and Final 2017 Q1.10 test state transitions; Final 2017 Q1.14 tests swapping out and back in. They are correctly owned by Chapters 6 and 8, but they fit Lessons 1 and 2 as mixed practice.

### Essay grader test

`gradeQuestion` (`src/subjects/os/lib/grading.ts:239`) was run unchanged on every Chapter 3 `short` question, with one wrong answer and one correct paraphrase written for this audit. **All six wrong answers passed; five of six correct paraphrases failed.** The site's own model answers all pass. This is one pair per question, not a statistical sample, but it shows the failure is general.

| Question | Wrong answer (extract) | Result | Correct paraphrase (extract) | Result and criteria missed |
| --- | --- | --- | --- | --- |
| `c3-process-states-essay` | "Ready: the process is executing on the processor… Waiting: performing I/O on the CPU" | **Pass**, 1.00 | "New: the OS is setting the process up… Waiting: it cannot continue until a disk read finishes" | **Fail**, 0.60: `state-new`, `state-waiting` |
| `c3-context-switch-actions-essay` | "loads the next process from its PCB **first**, and after that saves the registers, which now belong to the new process, into the old PCB" | **Pass**, 0.75 | "copies the registers and program counter… into its control block, picks up those of the other process" | **Fail**, 0.50: `cs-save`, `cs-restore` |
| `c3-three-schedulers-essay` | the roles of short-term and long-term exchanged | **Pass**, 1.00 | "Decides which jobs are let into memory, so it sets how many processes are loaded; runs rarely" | **Fail**, 0.75: `sched-long` |
| `c3-creation-termination-essay` | "never run concurrently… cascading is not used when the parent exits" | **Pass**, 1.00 | "Everything is shared, only a part is shared, or nothing is shared" | **Fail**, 0.20: four criteria |
| `c3-direct-indirect-essay` | "Processes do not name each other… There is no mailbox" (reversed) | **Pass**, 0.80 | "writes the identity of the receiver in the call… a single channel for each two processes" | **Fail**, 0.40: `dir-naming`, `ind-link`, `ind-ops` |
| `c3-client-server-essay` | "RPC: calls a procedure on the same machine only… RMI: a memory installation method in C" | **Pass**, 1.00 | four correct one-line definitions | Pass, 1.00 |

Two causes: a criterion checks that words are present, not what is claimed about them, so negation and exchange are invisible; and synonyms are missing. Adding synonyms alone would make the first problem worse.

## 3. Current state by section

### S1 · The Process: Memory, States & PCB

- **Does:** definition, program/process comparison, memory layers, classifier, five state cards, transition table, state diagram, eight PCB cards.
- **Works; keep:** the `layers` block in the slide's order; `ProcessMemory`, which asks for an answer and explains it; `ProcessStates`, which allows only legal moves; the three distinctions in `S1:182`.
- **Unmotivated:** the opening is "A process is a **program in execution** — the basis of all computation" (`S1:27`). Nothing shows why the word *program* is not enough. The comparison table follows at once and uses *program counter*, *registers*, *stack* and *heap* (`S1:46`) before any is explained, against T4 and T5.
- **Compressed:** memory regions are given as lists of contents. No code shows a variable landing in a region.
- **Missing:** a timeline. Students read six arrows but never answer "what happens to B when A blocks?" Two processes never appear together, so "at most one running" (`S1:141`) has no consequence they can see.
- **PCB:** eight cards of equal weight. The reason for the PCB (the CPU is about to forget everything about this process) comes a whole lesson later.

### S2 · Process Scheduling & Context Switch

- **Works; keep:** the scheduler table (`S2:97-129`), the queueing workbench, the P0 ↔ P1 trace with real PC values (`0x1044`, `0x2080`), and the balanced discussion of process mix.
- **Rushed:** three queues, then a simulator with seven routes, then a five-row table, before any process has moved through a queue in the text.
- **Unmotivated:** "degree of multiprogramming" is defined (`S2:89-95`) without asking what goes wrong when it is too low or too high.
- **Missing:** why an I/O-bound process has *short CPU bursts*. The name suggests long I/O and students pick "I/O bursts". The trap at `S2:156` states the fact; a drawn burst line would explain it.
- **Undefined term:** TLB. It is examined (Final 2020 Q2.30), but the definition arrives in Chapter 8.
- **Order:** the context switch comes last, although it explains both the PCB (S1) and the speed the short-term scheduler needs.

### S3 · Creating & Ending Processes

- **Works; keep:** the lecture's program and its line-by-line trace; the fork tree, including the "remaining fork() calls" figure; the three creation choices; the termination cards.
- **Too fast:** `fork()` appears first inside a four-step `flow` together with `exec`, `wait` and `exit` (`S3:100-127`). Students meet "duplicate", "returns twice", "replaces the address space" and "collects status" within four sentences.
- **Compressed:** `Total processes = 2^n` (`S3:138`) is given with one example and the condition "unconditional sequential" left unexplained. A student will apply it to `if (pid == 0) fork();` and be wrong.
- **Missing:** that each process has **its own copy of the variables**; any program with several `printf` calls; which output orders are possible; a counterexample to `2^n`.
- **Hidden:** the full program is in a collapsed `details` block (`S3:158`) *after* the simulator that traces it.

### S4 · Interprocess Communication

- **Works; keep:** the circular-buffer code and simulator; the shared-mailbox problem with its three solutions (`S4:256`); `MessageBuffering`, a good model of all three capacities.
- **Dense:** four `versus` tables and two more tables. Direct and indirect naming are never explained separately before being compared (`S4:206`).
- **Formula before case:** `(in + 1) % BUFFER_SIZE == out` (`S4:105`) comes before any drawn buffer. The reason for wasting a slot is a half-sentence ("so full and empty remain distinguishable").
- **Language problem with a teaching cost:** Arabic uses **متزامن** for *concurrent* (`S3:89`: "تنفيذ متزامن (concurrently)") and for *synchronous* (`S4:268`: "Blocking (متزامن / synchronous)"). These are different ideas and both are examined.
- **Low-value space:** fixed versus variable message size (`S4:188-204`) is one lecture sub-bullet and no final asks about it, yet it has a full comparison.

### S5 · Client–Server Communication

- **Works; keep:** the RPC steps with the matchmaker, which follow slide 3.57; the ordinary/named pipe comparison; the lecture's addresses.
- **Order:** the four-tab explorer comes before any technique is introduced (`S5:30`).
- **Missing:** one scenario that makes the techniques look like answers to different needs. The four seem unrelated, although Final 2018 Q4 asks for all of them in one essay.
- **Fact without a reason:** marshalling is defined, but not why two machines cannot simply share the bytes.

### Language across the chapter

Lesson Arabic is formal: "يهدف الـ process scheduling إلى **تعظيم استغلال الـ CPU**" (`S2:27`); "يُعرَّف الـ **socket** بأنه ==نقطة نهاية للتواصل" (`S5:46`). Technical terms alternate with translations: العملية / process, المجدول / scheduler, الشريحة الزمنية / time slice, تبديل السياق / context switch. **The question bank is mixed**: most explanations are already natural Egyptian ("الـ process مستنية حدث معيّن يحصل", `Q:105`), while later additions are formal ("تعريف الـ cooperating process هو العملية التي يمكنها…", `Q:1215`). Use the first group as the style model.

## 4. Recommended teaching sequence

**Running scenario.** One program, `a.out`, for Lessons 1 to 3: parent PID 2600 and child 2601, already used in `VIS/ForkTrace.tsx`. Lesson 4 lets the same two processes exchange data; Lesson 5 moves one of them to another machine.

| New order | Content | Change from now |
| --- | --- | --- |
| Lesson 1 | Two runs of one program → memory map from code → PCB as "what must be remembered" → context switch | Context switch moves here from S2 |
| Lesson 2 | States with one process → two processes and one CPU → queues → three schedulers → process mix | States and queues sit together |
| Lesson 3 | `fork` alone → separate variables → counting → `wait` → `exec` → tree and termination | One call at a time |
| Lesson 4 | Shared buffer with numbers → `send`/`receive` → blocking → capacity → naming | Naming last; comparison tables become summaries |
| Lesson 5 | Same machine: pipes. Another machine: sockets → RPC → RMI | Each technique removes a burden left by the previous one |

**Why it is better.** Each idea answers a question raised by the one before. The PCB is introduced when something is about to be lost. A state diagram makes sense only when there is competition for the CPU. `exec` is confusing until the student has seen that a child starts as a copy. Keep section IDs and quiz IDs so progress data survives. If moving the context switch breaks the question-to-section mapping, keep its quiz questions in `c3-scheduling` and link back.

### 4.1 Process, memory and PCB

- **Understand:** a process is one *execution*, with its own values and its own position in the code. The PCB is the OS record that lets it continue later.
- **Open with (sample):**

  > افتح نفس الـ text editor مرتين، واكتب في كل window كلام مختلف. الـ program على الـ disk واحد: file واحد بنفس الـ code. طيب ليه الكلام اللي هنا ماظهرش هناك؟ لأن اللي شغال دلوقتي حاجتين، مش حاجة واحدة. كل واحدة ليها variables بتاعتها، وواقفة عند سطر مختلف في الـ code. كل تشغيلة من دول اسمها **process**.

- **Needs first:** local and global variables, `malloc`, what a program counter is.
- **Explain in steps:** one file, two executions → what differs (values, position) → where each value lives → the CPU can hold only one position at a time → what must be written down before giving the CPU away → that record is the PCB.
- **Worked example: "Where is it?"** (platform-authored)

  ```c
  int count = 3;
  int main() {
      int n = 4;
      int *p = malloc(n * sizeof(int));
      return 0;
  }
  ```

  | Item | Region | Why |
  | --- | --- | --- |
  | instructions of `main` | text | program code |
  | `count` | data | declared outside every function |
  | `n` | stack | local variable |
  | `p` itself | **stack** | `p` is a local variable that happens to hold an address |
  | the 4 integers `p` points to | **heap** | created by `malloc` during the run |
  | return address of `main` | stack | temporary call data |
  | saved program counter while not running | PCB | needed to resume; not part of the program's own memory |

  Check: every item has exactly one region. Vary: move `count` inside `main`. It becomes stack; nothing else changes.
- **Visual or interaction:** reuse `ProcessMemory`. Show this program beside it and add one item, "`p` versus `*p`". Relabel `Process ID (pid)` as "the process's own ID, kept by the OS".
- **Exam patterns:** "stack does not contain" (Final 2024 Q1.42, 2020 Q2.25); PCB purpose and type (2023 Q2.35, 2020 Q2.26); passive/active reversal (2015 Q1.9, 2016 Q1.18, 2019 Spring Q1.9).
- **Mistakes and edge cases:** calling a pointer "heap"; thinking the PCB executes or allocates; thinking two processes of one program share globals.
- **Checkpoint:** "Two students run `a.out` at the same time. One changes `count` to 9. What does the other see?" **Answer: 3.** *Correct:* the two processes have separate data sections. *If "9":* you are treating the program file as the running thing; the file is shared, the data is not.

### 4.2 Context switch

- **Understand:** save, then load. During it no user instruction runs.
- **Open with (sample):**

  > تخيل إنك بتحل مسألة طويلة وحد خد منك الورقة في النص عشان زميلك يكتب عليها. عشان تكمّل بعدين لازم تكون مسجّل حاجتين: وصلت لأنهي خطوة، والأرقام اللي كانت في دماغك. الـ CPU بيعمل نفس الحكاية: قبل ما يسيب الـ process بيسجّل الـ program counter والـ registers في الـ PCB بتاعها. التشبيه ده بيقف هنا: الـ process مابتسجلش حاجة بنفسها، الـ kernel هو اللي بيسجّل.

- **Worked example:** use the simulator's values. P0 is about to run `0x1044`. (1) A timer interrupt arrives and the kernel takes control. (2) Save P0's PC `0x1044` and registers into PCB0, *before* anything overwrites them. (3) Load `0x2080` and registers from PCB1. (4) P1 continues at `0x2080`. Later the reverse happens and P0 resumes at exactly `0x1044`. Ask: "What if step 3 ran before step 2?" P0's registers would be overwritten and P0 could never resume correctly.
- **Vary:** if each turn does 10 ms of work and a switch costs 1 ms, the overhead is 1/11 ≈ 9.1%. With 1 ms turns it is 1/2 = 50%. **[GENERAL]**. It links to Chapter 6 and motivates "must be fast".
- **TLB:** one sentence only: "a hardware cache that Chapter 8 explains; it can be cleared and refilled, so it is not copied into the PCB".
- **Visual or interaction:** the existing `context` tab with C-06. Ask "which PCB is written next, and with which PC?"
- **Exam patterns:** kernel actions essay (2015 Q5, 2019 Spring Q4); what is or need not be saved (2024 Q1.46, 2020 Q2.30); overhead (2016 Q1.15); definition and names (2018 Q1.7, 2020 Q2.44).
- **Mistakes and edge cases:** confusing a mode switch with a context switch (a system call can return to the same process); thinking the whole memory of the process is copied to the PCB.
- **Checkpoint:** "P1 runs from `0x2080` to `0x209C` and is interrupted. What is in PCB1 before and after the save?" **`0x2080`, then `0x209C`.** *If "unchanged":* the PCB is out of date while the process runs; it is refreshed when the process stops.

### 4.3 States and queues, with two processes

- **Understand:** *ready* lacks only the CPU. *Waiting* could not use the CPU even if offered.
- **Open with (sample):**

  > عندك CPU واحد وprocessين. السؤال اللي هيحل معاك أي trace: لو اديت الـ CPU للـ process دي **دلوقتي حالًا**، هتعرف تنفّذ الـ instruction اللي بعدها؟ لو أيوه، تبقى **ready**. لو لأ عشان مستنية الـ disk يرد، تبقى **waiting**.

- **Needs first:** timer interrupt; I/O is done by a device while the CPU works on something else.
- **Worked example: A and B on one CPU** (platform-authored). Both start ready, with A first in the ready queue.

  | # | Event | A | B | CPU | Reason |
  | ---: | --- | --- | --- | --- | --- |
  | 0 | start | ready | ready | none | both admitted |
  | 1 | dispatch A | running | ready | A | head of the ready queue |
  | 2 | A's time slice ends; dispatch B | **ready** | running | B | A can still compute, so it is not waiting |
  | 3 | B asks for a disk read; dispatch A | running | **waiting** | A | B cannot continue without the data |
  | 4 | the disk finishes B's read | running | **ready** | A | completion does not give B the CPU |
  | 5 | A exits; dispatch B | terminated | running | B | B was the only ready process |

  Check: count "running" in every row; it is 0 or 1. There are three switches between processes (events 2, 3 and 5).
- **Vary:** delete event 5 and let A's slice end instead. A becomes ready and B is dispatched. Then ask what happens if B's read finishes *before* A is dispatched in event 3: B becomes ready, joins the queue behind A, and A still goes first.
- **Queues:** repeat the table with "ready queue" and "disk queue" columns. After event 3 the ready queue is empty and the disk queue is `[B]`.
- **Visual or interaction:** extend `ProcessStates` with a two-process mode that replays this list and asks for the next state of *both* processes first.
- **Exam patterns:** ready and waiting definitions (2020 Q2.24, 2024 Q1.41); slice expiry (2018 Q1.12, 2015 and 2019 Spring Q1.8); five states (2016 Q4); ready versus job queue (2015 and 2019 Spring Q1.10).
- **Mistakes and edge cases:** waiting → running; slice end → waiting; slice end → **terminated**, as a student wrote on the 2018 paper; "the process performs the I/O".
- **Checkpoint:** "At event 4, why does B not run immediately?" **The CPU is in use; B is only eligible again.** *If "it goes to running":* no arrow leads from waiting to running; the scheduler must choose it.

### 4.4 Schedulers and process mix

- **Understand:** three decisions at three speeds: who enters memory, who gets the CPU, who is moved out for a while.
- **Open with:** the A/B table. "Who chose A in event 3? Who decided that A and B were in memory at all?" Then name the schedulers.
- **Explain in steps:** short-term first, because students have just watched it. Then long-term: if one process leaves, may one enter? Then medium-term: memory is overloaded, so one process is moved to disk.
- **Worked example, sorting:** (a) "a job is brought into memory after another finished" → long-term; (b) "the timer rang and the next process is chosen" → short-term; (c) "a half-finished process is written to disk to free memory" → medium-term, degree 5 → 4; (d) "it is brought back" → medium-term, degree 4 → 5.
- **Visual:** two burst lines on one axis. I/O-bound: `C–IO––C–IO––C–IO––`. CPU-bound: `CCCCCCCC–IO–CCCCCCCC`. The names describe the *majority of time*; the exam describes both by their **CPU** bursts.
- **Exam patterns:** frequency (2024 Q1.43, 2023 Q2.33); degree (2024 Q1.47, 2020 Q2.27, 2016 Q1.14); "only when a process leaves", true for long-term (2020 Q1.11) and false for short-term (2017 Q1.5); three-way essay (2017 Q3); mix (2024 Q1.45, 2020 Q1.12 and Q2.42, 2019 Fall Q1.7).
- **Mistakes and edge cases:** the 2017/2020 pair differs by one word. "The ready queue holds the I/O-bound processes" is false; most are in device queues.
- **Checkpoint:** "Memory holds 6 processes: 1 running, 2 ready, 3 waiting for I/O. What is the degree of multiprogramming?" **6.** *If "2":* that is the ready queue. *If "3":* waiting processes are still in memory.

### 4.5 `fork()`: copy, return twice, count (hardest concept)

- **Understand:** one process calls `fork()`; two processes return from it, with separate memory and different return values.
- **Open with (sample):**

  > عندك process واحدة ماشية في الـ code وقابلت `fork()`. قبل السطر ده فيه process واحدة. بعد ما `fork()` ترجع بقوا اتنين، والاتنين واقفين في **نفس المكان** بالظبط. الـ child مابيبدأش الـ program من الأول. هو نسخة من الـ parent: نفس الـ code ونفس قيم الـ variables، بس في memory تانية. الفرق الوحيد دلوقتي هو الرقم اللي رجع من `fork()`: الـ child رجعله `0`، والـ parent رجعله الـ PID بتاع الـ child. عشان كده الـ `if` بيعرف يفرّق بينهم.

- **Needs first:** 4.1 (each process has its own data and stack).
- **Explain in steps:** `fork` alone with one `printf` after it → different return values → separate variables → several forks → `wait` → only then `exec`.
- **Method: "how many processes reach this line?"** Keep a counter of processes at each line. An unconditional `fork()` doubles the number reaching it. A conditional `fork()` doubles only the ones that enter the branch. Lines printed = processes reaching that `printf`. This one rule replaces `2^n` as the thing to learn; `2^n` becomes its special case.
- **Worked example 1, full.** All `fork` programs in this plan were compiled and run, with output flushed before each `fork`.

  ```c
  printf("A\n"); fork(); printf("B\n"); fork(); printf("C\n");
  ```

  | Line | Processes reaching it | After the line | Printed |
  | --- | ---: | ---: | --- |
  | `printf("A")` | 1 | 1 | A × 1 |
  | `fork()` | 1 | 2 | – |
  | `printf("B")` | 2 | 2 | B × 2 |
  | `fork()` | 2 | 4 | – |
  | `printf("C")` | 4 | 4 | C × 4 |

  Total 7 lines from 4 processes. Order: `A` is first. `A B C C B C C` is possible. `A C …` is **impossible**: every C comes from a process that printed B, or was copied from one that had.
- **Worked example 2, where `2^n` fails:** `pid = fork(); if (pid == 0) fork(); printf("X\n");`

  1 reaches the first `fork` → 2 processes. Only the child enters the `if` → it forks → 1 + 2 = **3** processes, so X is printed 3 times. `2^2 = 4` is wrong, because the parent never executes the second `fork`.
- **Worked example 3, faded:** `for (int i = 0; i < 3; i++) { fork(); printf("i=%d\n", i); }`. Given: 2 processes print `i=0`. Student completes: `i=1` → **4**, `i=2` → **8**. Total 14 lines, 8 processes.
- **Worked example 4, separate memory:** `x = 5`; the child does `x = x + 15` and prints; the parent waits, then prints. Output: `child 20`, then `parent 5`. The child's addition changed only its own copy.
- **Independent problem:** `pid = fork(); if (pid == 0) fork(); fork(); printf("Z\n");` → **6** lines. (3 processes reach the last `fork`; 3 × 2 = 6.)
- **Visual or interaction:** extend the tree mode of `ForkTrace.tsx`: choose one of five small programs instead of only `n`, predict the number of processes and lines, then reveal. Its nodes have `role="button"` and `tabIndex` but no key handler (lines 341-350); add Enter and Space.
- **Exam patterns:** only *identification* has been examined: which call creates a process (2024 Q1.39, 2020 Q2.23), and which calls create and terminate (2023 Q2.37). Counting is **[GENERAL]**. Do not call it recurring.
- **Mistakes and edge cases:** starting the child from `main`; "0 means failure"; expecting the parent to see the child's change; assuming the parent always prints first; applying `2^n` to a conditional `fork`. State the assumption that each `printf` appears at once; otherwise buffered text can be copied by `fork`. **[GENERAL]**
- **Checkpoint:** "`fork(); fork(); fork(); printf("hi\n");` How many `hi`, and how many *new* processes?" **8 and 7.** *If "3":* you counted calls; each call is executed by every process that exists then. *If "8 new":* the original is one of the 8.

### 4.6 `wait()`, `exec()`, `exit()` and termination

- **Understand:** `wait` fixes the order; `exec` changes what a process runs without creating one; `exit` ends it.
- **Open with:** example 4 without `wait`. "Which line comes first?" It cannot be known. `wait` is introduced as the fix.
- **Worked example, `exec`:** the child runs `printf("one\n"); execlp("true", "true", NULL); printf("two\n");`; the parent waits, then prints `three`. Output: `one`, `three`. "two" is absent because the old code no longer exists in that process after a successful `exec`. Ask next: "And if `exec` fails?" Then `two` is printed, which is why real programs handle an error there. **[GENERAL]**
- **Then** move the full lecture program out of its `details` block and place it directly above `ForkTrace`.
- **Termination:** group as *ends itself* (`exit`, last statement), *the OS ends it* (fatal error), *its parent ends it* (three reasons), *its parent disappeared* (cascading). For the 8-mark essay, teach the counts as a checklist: 2 execution options, 3 sharing options, 3 parent reasons, then cascading termination.
- **Exam patterns:** 2023 Q2.32; 2019 Fall Q4 (8 marks, official key).
- **Mistakes and edge cases:** "`exec` creates a process"; "`wait` waits for all children" (one call collects one child **[GENERAL]**); "`fork` makes the parent wait".
- **Checkpoint:** "A process calls `fork()` once and the child calls `exec()`. How many processes exist before the child exits?" **2.** *If "3":* `exec` replaced the program inside the child; it added nothing.

### 4.7 Shared memory: the circular buffer

- **Understand:** why `in == out` means empty, and why one slot is given up.
- **Open with (sample):**

  > عندك buffer فيه 5 أماكن، و`in` و`out` الاتنين واقفين عند 2. الـ buffer فاضي ولا مليان؟ مش هتعرف! لو مليت الخمسة، `in` هيلف ويرجع لـ 2 تاني، ونفس الشكل ده هو برضه شكل الـ buffer الفاضي. الحل إننا نسيب مكان واحد فاضي دايمًا، فيبقى "مليان" شكله مختلف عن "فاضي".

- **Worked example** (platform-authored, `BUFFER_SIZE = 5`): number of items = `(in - out + 5) % 5`.

  | `in` | `out` | Items | Full? `(in+1)%5 == out` | Empty? |
  | ---: | ---: | ---: | --- | --- |
  | 2 | 2 | 0 | 3 ≠ 2, no | **yes** |
  | 1 | 3 | (1−3+5)%5 = **3** | 2 ≠ 3, no | no |
  | 3 | 4 | (3−4+5)%5 = **4** | 4 = 4, **yes** | no |

  From the second row, how many more items fit? One: `in` becomes 2, then `(2+1)%5 = 3 == out`. Check: the count can never exceed 4.
- **Visual or interaction:** `BoundedBuffer` is good. Add prediction ("will this Produce succeed?") and a "start from `in=1, out=3`" preset. Show the state before the formula.
- **Mistakes and edge cases:** reading `out` as "last item removed"; forgetting `+ BUFFER_SIZE` for a negative difference; expecting 10 items in a buffer of 10.
- **Exam patterns:** none printed for this version. **[COURSE]** The counting-semaphore version is examined in Chapter 5; link forward.
- **Checkpoint:** "`BUFFER_SIZE = 10`, `in = 0`, `out = 1`. What happens when the producer runs?" **It waits: `(0+1)%10 = 1 == out`.** *If "it stores in slot 0":* the slot is empty, but storing there would make `in == out`, which means empty.

### 4.8 Message passing: blocking, capacity, naming

- **Understand:** two independent questions: who waits, and how is the partner named?
- **Open with:** the shared buffer had to be controlled by hand. "Can the OS carry the data and make us wait when necessary?"
- **Worked example: one sequence, three capacities.** The sender wants to send m1, m2, m3 (blocking); then the receiver calls `receive()` once.

  | Capacity | Before `receive` | After one `receive` |
  | --- | --- | --- |
  | 0 | blocked on m1; queue empty | m1 delivered; the sender continues and blocks on **m2** |
  | bounded, n = 2 | m1, m2 queued; blocked on m3 | m1 delivered; m3 enters; queue `[m2, m3]`; sender free |
  | unbounded | m1, m2, m3 queued; never blocked | m1 delivered; queue `[m2, m3]` |

- **Naming:** teach direct completely (P names Q; one automatic link; exactly two processes). Then add a third process and show why naming becomes awkward. Only then introduce the mailbox. Move the comparison table *after* both and use it as a retrieval exercise with blank cells.
- **Visual or interaction:** `MessageBuffering` with a "run this sequence" preset for the three rows, plus prediction. Change its bound from 3 to 2, or the table to 3, so they match (V4).
- **Exam patterns:** direct/indirect essay (2018 Q3); mailbox in the wrong model (2023 Q1.28, 2016 Q1.16); indirect meaning (2024 Q1.50); link properties (2020 Q2.34); link must exist (2017 Q1.7, 2020 Q1.13); zero capacity (2024 Q1.51, 2023 Q2.59, 2020 Q2.35); cooperating (2017 Q1.6, 2019 Fall Q1.8).
- **Mistakes and edge cases:** "zero capacity = message lost"; "indirect needs a middle process"; "non-blocking receive waits" (it returns `null`).
- **Checkpoint:** "Capacity 2, queue `[m4]`. The sender tries to send m5, m6, m7. Which call blocks?" **`send(m6)`.** m5 fills the queue (`[m4, m5]`), so `send(m6)` blocks and m7 is never attempted. *If "m7":* check how many places were already in use.

### 4.9 Client–server techniques

- **Understand:** each technique removes one burden.
- **Explain in steps:** pipe (parent and child on one machine, one direction) → named pipe (unrelated processes) → socket (another machine, but only raw bytes) → RPC (looks like a function call; needs a stub, marshalling and a port lookup) → RMI (the same for methods of Java objects).
- **Marshalling:** "the integer 1 can be stored in opposite byte orders on two machines; without an agreed format the server may read a different number". **[GENERAL]** One worked line is enough.
- **Worked example, choosing:** (a) a parent sends a list of numbers to its child → ordinary pipe; (b) three unrelated programs on one UNIX machine share a channel → named pipe (FIFO); (c) a client calls `getBalance(id)` on a bank server → RPC; (d) a Java program calls a method on an object in another JVM → RMI; (e) a program sends raw text to `161.25.19.8:80` → socket.
- **Visual:** keep `ClientServerProtocols`, but place each tab beside its explanation, or leave the explorer at the end as revision.
- **Exam patterns:** four-technique essay (2018 Q4, 6 marks); stub duties (2024 Q1.52); RPC on separate systems (2020 Q2.36); RMI expansion (2024 Q1.53, 2020 Q2.37); pair of sockets (2016 Q1.17).
- **Mistakes and edge cases:** "one connection = one socket", as a student marked on the 2016 copy; "a two-way conversation over one ordinary pipe".
- **Checkpoint:** "A child must send a result back to its parent *and* receive a second task. One ordinary pipe?" **No, two.** *If "yes":* an ordinary pipe has one write end and one read end in use; it carries data one way.

### 4.10 Minor items

Process tree example, reasons for cooperation, fixed or variable messages, Java socket classes and `DateServer`: keep them as short reference items without checkpoints. Reduce fixed/variable messages to one sentence.

## 5. Improvement tasks

| ID | Priority | Problem | Solution | Benefit | Files | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| OS3-01 | **Critical** | The Arabic says the child resumes on the line after `fork()` (E1). | Correct it to "عند الـ return من `fork()`" and explain the assignment. Align the English in `S3:106`, `cheatsheet.ts:132` and the tree-mode text. | Removes a wrong model that breaks every trace | `S3`, `cheatsheet.ts`, `VIS/ForkTrace.tsx` | – |
| OS3-02 | High | Wrong or overclaimed feedback (E2, E3, E4). | Apply the wording in section 2. | Trustworthy feedback | `Q`, `data/chapter2/questions.ts` | – |
| OS3-03 | High | `fork` is taught as `2^n`. | Rewrite per 4.5 with the "processes reaching the line" method and four examples; tag **[GENERAL]**. | Students solve unseen programs | `S3`, `chapter3.test.ts` if block counts are asserted | OS3-01, C-01, C-02 |
| OS3-04 | High | No two-process state trace. | Add the A/B table (4.3) and queue columns. | Ready and waiting are understood by reasoning | `S1`/`S2` | C-02 |
| OS3-05 | High | Definitions and comparisons come before the need for them. | Re-sequence Lessons 1 to 4 per section 4; make comparison tables summaries. | Follows T1, T4, T5 | `S1`–`S4`, `index.ts` | OS3-04 |
| OS3-06 | High | Lesson Arabic is formal, and متزامن means two things. | Rewrite all `ar` text in the five sections in Egyptian; use *concurrent* and *synchronous/blocking* in English. Style model: `Q:105`. | Readable; removes a real ambiguity | `S1`–`S5`, `cheatsheet.ts`, formal entries in `Q` | OS3-05 |
| OS3-07 | High | No attempt before explanation inside lessons. | Add the checkpoints in 4.1 to 4.9. | Early correction | `types.ts`, `BlockRenderer.tsx`, sections | C-01 |
| OS3-08 | High | Source notes and key provenance are invisible. | Render `sourceRefs[].note` and `answerStatus` in review. | Honest wording and keys (X4, X5) | `components/quiz/QuestionMeta.tsx`, `ReviewQuestion.tsx` | C-08 |
| OS3-09 | **Critical** | The essay grader tells students that reversed answers are correct and rejects correct wording (test in section 2). Examples of the cause: `cs-state-contents` accepts "pcb" (`Q:903`); `sched-short` accepts "cpu" (`Q:964`). | Until a better method exists, stop showing an automatic pass/fail for `short` items. Show the student's answer beside the model answer and the rubric as a **self-check list** ("Did you say the save happens before the load?"). Keep the keyword match only as a hint, "not found in your text". Split `term-reasons` into three criteria. Keep the 12 test answers of these two plans as regression cases. | Students are no longer told a wrong model is right | `lib/grading.ts`, `lib/grading.test.ts`, `components/quiz/ReviewQuestion.tsx`, `Q` | Course-level decision; shared with OS5-03 |
| OS3-10 | Medium | `ForkTrace` tree handles only consecutive forks and is not keyboard operable. | Add program presets, prediction and key handling (section 7). | Practice on conditions and loops | `VIS/ForkTrace.tsx` | C-06, OS3-03 |
| OS3-11 | Medium | `ProcessStates` shows one process. | Add the two-process replay. | Shows competition for the CPU | `VIS/ProcessStates.tsx` | C-06, OS3-04 |
| OS3-12 | Medium | Buffer and capacity have no numeric examples. | Add the tables in 4.7 and 4.8 and matching presets. | Concrete before symbolic | `S4`, `VIS/BoundedBuffer.tsx`, `VIS/MessageBuffering.tsx` | C-02 |
| OS3-13 | Medium | The fork branch and PID/stack statements conflict with other parts of the chapter. | Add the qualifications in section 2. | No contradictions | `S1`, `S2`, `VIS/ProcessMemory.tsx`, `VIS/QueueingContextSim.tsx` | – |
| OS3-14 | Medium | Client–server techniques lack a common thread. | Re-order S5 per 4.9 and add the five-situation choice exercise. | Supports the 6-mark essay | `S5` | C-01 |
| OS3-15 | Medium | No exam-method support. | Add C-05 cards (section 6) to the chapter review page. Lessons cannot mention exams, because `sections.test.ts:93-158` rejects such text. | Method, not only questions | `pages/FinalReviewPage.tsx`, new data file | C-05 |
| OS3-16 | Medium | Platform practice cannot be stored; `origin` allows only `'historical'` (`types.ts:403`). | Add a separate practice collection excluded from coverage counts. | Unseen practice (P4) | `types.ts`, new data file, `coverage.test.ts` | Course-level decision |
| OS3-17 | Low | Fixed/variable message comparison takes a full block. | Reduce to one sentence. | Less noise | `S4:187-204` | OS3-05 |
| OS3-18 | Low | `abort()` and `2^n` provenance is unlabelled. | Add **[COURSE]**/**[GENERAL]** notes. | Honest scope | `S3` | C-08 |

## 6. Exam strategy

Nine distinct finals (2015 to 2024). The annotated undated copy is not counted.

| Pattern | Evidence | Type | How to teach and practise |
| --- | --- | --- | --- |
| Context switch: definition, contents, cost, actions | **[EXAM]** 6 of 9 papers: 2015 Q5, 2016 Q1.15, 2018 Q1.7, 2019S Q4, 2020 Q2.30 and Q2.44, 2024 Q1.46 | Conceptual; 5-mark essay twice | Four-step save/load trace, then write it in three sentences |
| States and what moves a process | **[EXAM]** 2015 Q1.8, 2016 Q4, 2018 Q1.12, 2019S Q1.8, 2020 Q2.24, 2024 Q1.41 | Conceptual; one 5-mark essay | Ask "could it run now?"; two-process trace |
| Which scheduler? | **[EXAM]** 2016 Q1.14, 2017 Q1.5 and Q3, 2020 Q1.11 and Q2.27, 2023 Q2.33 and Q2.60, 2024 Q1.43 and Q1.47 | Discrimination; one 5-mark essay | Sort decisions, then compare on role, speed, effect on degree |
| Process mix | **[EXAM]** 2019F Q1.7, 2020 Q1.12, Q2.29, Q2.42, 2024 Q1.45 | Reasoning | Burst lines; ask where most processes are standing |
| Direct or indirect; link facts | **[EXAM]** 2016 Q1.16, 2017 Q1.7, 2018 Q3, 2020 Q1.13 and Q2.34, 2023 Q1.28, 2024 Q1.50 | Discrimination; one 5-mark essay | Ask "who is named, a process or a mailbox?" |
| Zero capacity | **[EXAM]** 2020 Q2.35, 2023 Q2.59, 2024 Q1.51 | Recall and trace | Three-capacity sequence |
| Process contents and PCB | **[EXAM]** 2015 Q1.9, 2016 Q1.18, 2019S Q1.9, 2020 Q2.25 and Q2.26, 2023 Q2.35, 2024 Q1.42 | Recall | Code-to-region mapping |
| Creating and ending processes | **[EXAM]** 2019F Q4 (8 marks), 2020 Q2.23, 2023 Q2.32 and Q2.37, 2024 Q1.39 | Recall lists | 2-3-3 checklist |
| Client–server techniques | **[EXAM]** 2016 Q1.17, 2018 Q4 (6 marks), 2020 Q2.36 and Q2.37, 2024 Q1.52 and Q1.53 | Recall and choice | "Which burden is removed?" |
| Fork counting or output | **[GENERAL]** none of the nine papers | Trace | Teach for understanding; do not announce it as an exam pattern |

**Traps seen in print.** One word changes the answer: *short-term* (2017 Q1.5, false) or *long-term* (2020 Q1.11, true) with an otherwise identical sentence. Roles are reversed (passive/active). A near-miss concerns the wrong burst ("I/O bursts", 2020 Q2.42). "All of the mentioned" is sometimes right (2023 Q2.32, 2024 Q1.52, 2020 Q2.44) and sometimes wrong (2020 Q2.30), so check each option.

**Observation, not a prediction.** The 2015 to 2019 papers asked for Chapter 3 essays; the 2020, 2023 and 2024 papers used only true/false and multiple choice for it. Practise both forms.

**Recommendation.** For essays, write the student's own answer first, then compare it with a checklist where each item is one mark-worthy idea. For true/false, underline the noun that carries the claim before deciding.

## 7. Learning experience

| Interaction | Question it answers | States and inputs | Feedback | Reuse |
| --- | --- | --- | --- | --- |
| **Fork predictor** (new mode of `ForkTrace`) | How many processes reach this line? | Five fixed programs: consecutive forks, `A/B/C`, loop, child-only fork, fork-then-fork. The student types processes and lines, then steps. The current line and a counter are shown as text. | Names the likely error: "You counted calls", "You let the parent enter the child branch", "You forgot the original process". | Tree layout, `StepControls`, `VisualFrame` |
| **Two-process state replay** (new mode of `ProcessStates`) | What happens to each process at this event? | The event list of 4.3; the student selects A's and B's next state before *Next*; queue contents as text. | States the rule used, e.g. "I/O completion gives eligibility, not the CPU". | Node layout and event data |
| **Context-switch prediction** | What is written, where, and in what order? | Existing seven steps; choose PCB0 or PCB1 and the PC value. | Shows what would be lost with the wrong order. | `context` tab with C-06 |
| **Capacity sequence** | When does the sender stop? | Preset S, S, S, R for capacity 0, 2 and ∞. | States which send blocked and what freed it. | `MessageBuffering` |

Do not add new visuals for the process tree, sockets or RMI; a small diagram or the existing explorer is enough. All new modes need full keyboard use, text state and reduced-motion support.

## 8. Completion criteria

1. No text says the child starts at the next line or at `main`.
2. Every comparison table in the chapter appears after both of its columns have been explained.
3. The A/B state table, the four `fork` examples, the `BUFFER_SIZE = 5` table and the three-capacity table are present, and unit tests recompute their numbers.
4. متزامن is not used for *concurrent* or *synchronous* anywhere in Chapter 3.
5. A review screen shows the source note and whether the answer is an official key.
6. None of the six wrong essay answers in section 2 is reported as correct, and none of the six paraphrases is reported as incorrect.
7. Existing coverage tests still pass, and platform items are not counted as exam items.
8. Two students new to the topic answer at least four of the five exit questions correctly.

**Exit questions** (not to be shown in the lesson)

1. *One CPU. P is running and Q is ready. P requests I/O; Q runs; P's I/O finishes; Q's time slice ends. Give both states after each event.* → P waiting, Q running; P ready, Q running; then Q ready and P running (P is ahead in the queue).
2. *`int x = 10; pid = fork(); if (pid == 0) { x += 5; fork(); x += 1; printf("%d\n", x); } else { wait(NULL); x -= 1; printf("%d\n", x); }` How many processes, and what is printed?* → 3 processes. `16` twice and `9` once. The original waits only for its own child, so one `16` may appear after `9`.
3. *`BUFFER_SIZE = 8`, `in = 2`, `out = 5`. How many items, and how many more fit?* → (2−5+8)%8 = 5 items; capacity is 7, so 2 more.
4. *A blocking sender, capacity 1, wants to send m1, m2, m3; the receiver calls `receive()` twice. Which messages are delivered, and is the sender blocked?* → m1 and m2 delivered; m3 is in the queue; the sender is not blocked.
5. *"The scheduler that decides whether a new job may enter memory is invoked every few milliseconds." True or false, and why?* → False. That is the long-term scheduler, invoked in seconds or minutes; milliseconds describes the short-term scheduler.
