# Operating Systems · Chapter 5 (Process Synchronization): Improvement Plan

The chapter has the right content, faithful code and excellent simulators. Its central weakness is that it *shows* one race and *states* one proof, but does not teach the student to do either: no lesson explains how to choose the next interleaving, how to test a protocol against each requirement, or how to check a semaphore trace. Three things come first. The English Peterson proof names the wrong process as the one that enters; the lesson defines a binary semaphore as "strictly 0 or 1" and then traces one down to −2; and the essay grader accepts reversed answers.

**Path aliases used below**

| Alias | File |
| --- | --- |
| `S1` | `src/subjects/os/data/chapter5/sections/s1-critical-section.ts` |
| `S2` | `src/subjects/os/data/chapter5/sections/s2-hardware.ts` |
| `S3` | `src/subjects/os/data/chapter5/sections/s3-semaphores.ts` |
| `S4` | `src/subjects/os/data/chapter5/sections/s4-classic.ts` |
| `Q` | `src/subjects/os/data/chapter5/questions.ts` |
| `LEDGER` | `src/subjects/os/data/chapter5/exams.ts` |
| `VIS/` | `src/subjects/os/components/visuals/chapter5/` |

## 1. Overview

**Topics.** Shared counter and race condition; critical-section structure; three requirements; Peterson; disabling interrupts; `test_and_set` (TAS), `compare_and_swap` (CAS); bounded-waiting version; mutex lock and spinlock; semaphores (counting, binary, ordering, waiting queue); misuse, deadlock, starvation, priority inversion; bounded buffer; readers–writers; dining philosophers.

**Learning objectives.** After the chapter a student can:

1. Trace a given interleaving of load/update/store and list the possible final values for a small case.
2. Test a proposed entry/exit protocol against mutual exclusion, progress and bounded waiting, giving an argument or a counterexample schedule.
3. Write Peterson's algorithm and justify each requirement in two or three sentences.
4. Explain why simple TAS and CAS locks fail bounded waiting.
5. Update `S.value` and `S.list` for a sequence of `wait` and `signal` calls, and check the result.
6. Predict the outcome of a misplaced, repeated or missing `wait`/`signal`.
7. Detect a deadlock from "who holds what, who waits for what", and remove it by changing the order.
8. Choose semaphores and initial values for an ordering or resource problem.
9. Say where each process blocks in the bounded-buffer and readers–writers solutions.

**Prerequisites.** States and context switch (Chapter 3); shared memory and the circular buffer (Chapter 3, Lesson 4); C loops and `&&`. The lesson never states them, although `S1:33` depends on the Chapter 3 buffer that wastes one slot.

**Files audited.** All four sections, `Q` (28 questions), `LEDGER`, `index.ts`, `cheatsheet.ts`, all six files in `VIS/`, `chapter5.test.ts`, `sections.test.ts`, `coverage.test.ts`, `lib/grading.ts`, `components/quiz/QuestionMeta.tsx`.

| Dimension | Score | Reason |
| --- | :---: | --- |
| Conceptual clarity | 3 | The code is clear. The requirements arrive as three definitions (`S1:213-256`) with no protocol that breaks them. |
| Prerequisites | 2 | None stated; "atomic", "preemption" and "spin" are used before they are explained. |
| Explanation depth | 2 | Peterson's proof is one dense list (`S2:86-93`). The `waiting[n]` code has no trace in the text. |
| Examples | 3 | A good S0–S5 trace and a good semaphore trace. No traced example in the text for Peterson, deadlock, bounded buffer or readers–writers. |
| Problem-solving skills | 2 | No method for interleavings, protocol testing or semaphore choice. |
| Exam alignment | 4 | 41 occurrences mapped and checked. Loses a point for a silent edit and hidden notes. |
| Visual learning | 5 | Six simulators step through the actual algorithms; `ReadersWriters` and `BoundedBufferSync` are excellent. |
| Interactivity | 2 | Rich controls, but presets jump to the end state, nothing asks for a prediction, and essay feedback is unreliable: five of six wrong test answers passed. |
| Common mistakes | 4 | Misuse, wait order and Peterson's busy waiting are covered. "Which requirement failed?" is not practised. |
| Content accuracy | 3 | One reversed proof step and one self-contradiction, both on core ideas. |
| **Overall** | **3.0** | Strong tools; the reasoning they need is not taught. |

## 2. Sources and accuracy

**Compared.** Lecture PDF *Chapter 5 – Process Synchronization (2)* (39 pages, slides 5.1 to 5.38 and the end slide); scans of Finals 2015, 2016, 2017, 2018 (clean and handwritten), 2020, 2023, 2024 and the undated annotated copy; typed keys of Final 2019 Spring and 2019 Fall. The semaphore traces below were run through a small model. Peterson, its reordered version and the naive protocols were checked by exploring every reachable state.

### Confirmed errors

| # | Site says | Correct | Source |
| --- | --- | --- | --- |
| E1 | `S2:89` (English): "whichever executed `turn = ...` **first** had its value overwritten, so **only the other entered first**." | The process that wrote `turn` **first** enters first; the **last writer waits**. Example: P0 writes `turn = 1`, then P1 writes `turn = 0`. The final `turn` is 0, so P0 passes and P1 spins. The site is right in the caption (`S2:77`) and in the simulator (`runTieBreakPreset` in `VIS/PetersonHardwareLab.tsx`). The Arabic of the same item does not contain the error. | Slide 5.12 code; exhaustive check |
| E2 | `S3:92` "Values strictly 0 or 1" and `S3:97` "only between `0` and `1`", but `S3:195-235` initialises a "binary semaphore" and traces it to `-1` and `-2`. | Both come from the lecture, but from two definitions. In the busy-wait definition (slide 5.21) the value never goes below 0. In the queue implementation (slide 5.25) `S.value` is decremented *before* the test, so a negative value counts sleepers. State the bridge: permits left = `max(S.value, 0)`; sleepers = `max(-S.value, 0)`. | Slides 5.21, 5.22, 5.25 |
| E3 | `Q:714` explains wait…wait with the first definition ("finds it at 0 and **blocks**"), while the lab and lesson decrement to `-1` first. | Same outcome, different numbers. Trace it as `1 → 0 → -1`, and add that with the busy-wait definition the process spins at 0. | Slides 5.21, 5.25 |

### Incomplete or questionable points

- **The mutual-exclusion proof is not finished** (`S2:89`, model answer `Q:539`). "`turn` cannot hold two values" is not enough, because the two processes test at *different times*. The missing step is that the condition keeping the loser out **stays true** while the winner is inside. A complete version is in 4.3. The lecture says only "provable that" and supplies no proof, so this is a derivation. **[GENERAL]**
- **signal…wait and "binary"** (`S3:260`, "`mutex` rises to `2+`"). Correct for the integer semaphore in the exam items. A strict 0/1 semaphore would not reach 2, but mutual exclusion would still fail, because the faulty process enters without checking. Add this sentence.
- **Swapped waits** (`S4:247`, `index.ts:51`): the recap reads as "always deadlocks". It happens only if the swapped producer runs when the buffer is full, or a swapped consumer runs when it is empty. `S4:70` states the condition; the recap drops it.
- **Disabling interrupts scored ME ✓, Progress ✓, Bounded ✗** (solutions table in `cheatsheet.ts`). The lecture says only that it suits uniprocessors and does not scale. The marks have no source, and the lesson's own scorecard (`S2:220-235`) omits the row. Remove them or tag them **[GENERAL]** with reasons.
- **Three dining-philosopher remedies** (`S4:216-242`): slide 5.37 asks "What is the problem with this algorithm?" and lists no remedy. Keep them, tagged **[GENERAL]**.
- **Progress, "only processes not in their remainder sections"** (`S1:236`): a sound textbook addition that slide 5.10 does not print. Keep and tag it.

### Missing sources

- `chapter5Meta.sourceFile` is `chapter5.md` (`index.ts:60`), but that file is not in `sources/3rd-year/os/`.
- The slide 5.2 contents list includes *Monitors*, *Synchronization Examples* and *Alternative Approaches*, but the PDF has no slides on them and no final asks about them. Do not add lessons; say they are outside the supplied material. The textbook was not supplied.
- **Midterms 2021 and 2022** are available only as transcripts. Midterm 2021 Q4 is close to the Final 2017 readers–writers essay. Midterm 2022 Q5 is the best tracing question found: where do three readers block while a writer writes? The wording could not be checked against a PDF, and `coverage.test.ts:35` forbids midterm IDs. The simulator already has the matching preset. Use the idea as platform-authored practice; do not count it as evidence.

### Exam ledger check

`LEDGER` lists 41 occurrences, 35 without the duplicate annotated copy. All were located; none is missing and no key is wrong. Discrepancies:

1. **Final 2017 Q4 was edited silently.** The clipped scan reads "Describe the read[…] writers problem **how** the semaphores are used to solve […] problem." The site prints "…readers-writers problem **and** how the semaphores are used to solve **this** problem" (`Q:939`). The note at `Q:998` mentions clipping but not the added "and", and notes are never displayed (`QuestionMeta.tsx:37-40`).
2. **Inaccurate notes on the misuse items.** `Q:673` and `Q:709` present the dots around "critical section" as special to 2020. The 2024 scan also prints dots, before the critical section in Q1.57 and on both sides in Q1.58. The real differences in 2020 are "maybe" and "to enter critical section" without "the".
3. **Final 2024 Q1.48** is handled well: the split Progress option is kept as printed and explained (`Q:171-184`). Show the note *before* answering, because the layout otherwise looks like a site fault.
4. **Final 2018 Q5.** `LEDGER:137` says the essay matches the handwritten answer. That is a student's answer: "Yes, satisfied except bounded waiting". It agrees with slide 5.15 but is not an official key.
5. Students cannot see whether an answer is an official key (2019 papers) or a derivation.

### Essay grader test

`gradeQuestion` (`src/subjects/os/lib/grading.ts:239`) was run unchanged on every Chapter 5 `short` question, with one wrong answer and one correct paraphrase written for this audit. **Five of six wrong answers passed; five of six correct paraphrases failed.** All model answers pass. It is one pair per question, enough to show the fault but not to measure its rate.

| Question | Wrong answer (extract) | Result | Correct paraphrase (extract) | Result and criteria missed |
| --- | --- | --- | --- | --- |
| `c5-atomic-instruction-essay` | "test_and_set is not atomic… Bounded waiting is satisfied" | Fail, 0.75 (caught only by a `forbid` phrase) | "executed as one unit that cannot be interrupted… one process may starve because there is no limit on waiting" | **Fail**, 0.25: three criteria |
| `c5-peterson-proof-essay` | "Mutual exclusion fails when each flag is true because turn can be both values. Progress is not satisfied…" | **Pass**, 1.00 | "whoever wrote turn last finds the other flag true and stays in the loop…" | **Fail**, 0.00: all four |
| `c5-semaphores-essay` | "Counting takes only 0 or 1; binary is unrestricted… Deadlock and starvation cannot happen" | **Pass**, 1.00 | correct types and code; problems described without their names | **Fail**, 0.40: three criteria |
| `c5-readers-writers-essay` | "block and wakeup are not used… Many writers may write together… rw_mutex = 0" | **Pass**, 1.00 | correct code and description | Pass, 1.00 |
| `c5-dining-philosophers-cs-essay` | "Any one of mutual exclusion, progress or bounded waiting is enough… all chopsticks start at 0" | **Pass**, 1.00 | "Code that changes common data must be run by a single process at a time" | **Fail**, 0.67: `dpcs-problem` |
| `c5-dining-philosophers-sem-essay` | "Deadlock and starvation are solved by semaphores… signal; eat; wait" | **Pass**, 1.00 | four problems described, correct code | **Fail**, 0.50: `dps-misuse`, `dps-prio` |

An examiner might want the official names in the semaphore paraphrases, so a hint is fair there. The Peterson result is not defensible: a proof that denies all three requirements scores 100%, and a valid proof scores 0%. One criterion even matches itself: `pet-bw` (`Q:563-567`) needs "bounded waiting" plus `wait*`, and "waiting" satisfies both.

## 3. Current state by section

### S1 · Race Conditions & the Critical-Section Problem

- **Does:** background, producer/consumer code, three-instruction breakdown, S0–S5 trace, process skeleton, three requirements.
- **Works; keep:** the trace with a column per register, the three schedules in `RaceCondition`, and the warning that permission belongs to the *entry* section.
- **Opens with abstractions:** `S1:26` has "concurrently", "data inconsistency", "orderly execution of cooperating processes" and "synchronization" in one paragraph, before any wrong number is seen.
- **Jump:** one interleaving is traced (4), the swapped one is mentioned (6), and the text moves on. Students do not learn how to generate or bound the outcomes, or that each process keeps its own order while the two orders mix.
- **Unmotivated:** three cards of formal requirements with no failing example. A student can memorise "cannot be postponed indefinitely" and not recognise its violation.
- **Undersized:** the callout separating progress from bounded waiting (`S1:258-265`) is the key idea, and it has no example.

### S2 · Peterson's Solution & Synchronization Hardware

- **Does:** Peterson's variables, code and proof; interrupts versus atomic instructions; TAS, CAS and `waiting[n]` code; scorecard.
- **Works; keep:** commented code; the clear point that Peterson still spins; the scorecard; the steppers in `PetersonHardwareLab`.
- **Rushed:** the finished algorithm appears after three definition cards. Why two variables? Why `turn = j`, not `turn = i`? Why is `flag` first? None is asked.
- **Compressed:** three proofs in three long list items, with E1 inside the first.
- **Order:** the whole proof comes before the simulator, with two unrelated code blocks between them.
- **Missing:** a trace of TAS return values, and why the *old* value tells you whether you won. The `waiting[n]` algorithm (`S2:186-218`) has two exit cases and no worked example.

### S3 · Mutex Locks & Semaphores

- **Does:** mutex, spinning, two semaphore definitions, types, ordering, trace, misuse, deadlock, starvation, priority inversion.
- **Works; keep:** the numeric trace (`S3:182-241`), exactly the right idea; the misuse table; the four-mode lab.
- **Contradictions:** E2; and "does NOT require busy waiting" (`S3:84`) directly under code labelled "conceptual busy wait". The lecture has the same tension; the lesson must resolve it, not repeat it.
- **Trace stops early:** it ends at `-1` with P3 asleep. The next two `signal` calls, which return the value to 1, are the natural self-check.
- **Abstract:** "synchronization tool that provides more sophisticated ways" (`S3:84`); no picture of permits, and no example of three resources with five processes.
- **Misuse lab:** in signal…wait mode *every* process is faulty. The exam says "**a** process executes in the following manner", so one faulty process among correct ones should be shown.
- **Deadlock:** "can" and "must" are not separated. The same S/Q program finishes if P0 runs first.

### S4 · Classic Problems

- **Does:** the three problems with code, simulators, variations and remedies.
- **Works; keep:** numbered comments in the producer/consumer code; the wait-order trap; the first/last reader idea; all three simulators.
- **Code before the plan:** each solution is shown complete. The student never decides which semaphores are needed.
- **Asserted, not explained:** "A single counter cannot simultaneously block producers when full and consumers when empty" (`S4:40`). The reason: `wait` blocks only when nothing is left, so each blocking condition needs its own zero.
- **Hidden:** the hardest point of readers–writers, that the first reader sleeps on `rw_mutex` **while holding `mutex`**, is worked out only in the simulator's message. The lesson gives it only a short aside in a caption (`S4:132`).
- **Variations:** two definitions, with no arrival sequence that behaves differently under each.

### Language

The lesson Arabic is formal: "تعمل العمليات **بالتزامن (concurrently)** ويمكن مقاطعتها في أي لحظة" (`S1:27`); "يبني مصممو أنظمة التشغيل أدوات برمجية فوق تعليمات العتاد" (`S3:14`). *Hardware* alternates with العتاد, *atomic* with ذرية, *mutual exclusion* with الاستبعاد المتبادل and العزل. متزامن is especially harmful here: "الوصول المتزامن للبيانات" means *concurrent* access, the cause of the problem, while التزامن is *synchronization*, the cure. The question bank is mixed; some explanations are already good Egyptian, for example `Q:715`: "والمشكلة إن الوحيدة اللي كانت هتعمل `signal` هي نفسها اللي وقفت!" Use that voice.

## 4. Recommended teaching sequence

**Running scenario.** One shared `counter` with value 5, a Producer and a Consumer: it goes through the race, the lock, the semaphore and finally the bounded buffer. Readers–writers and the philosophers need their own scenes, which the course names.

| New order | Content | Change from now |
| --- | --- | --- |
| Lesson 1 | A wrong total → load/update/store → interleaving method → critical section → **three broken protocols** → the requirements | Requirements are discovered, not listed |
| Lesson 2 | Repairing the broken protocols gives Peterson → traces → proof → TAS → starvation → `waiting[n]` | The proof follows the traces |
| Lesson 3 | Spinning → sleeping instead → semaphore as permits → value/list trace → counting → ordering → misuse → deadlock, starvation, priority inversion | Permits first, negative values second |
| Lesson 4 | "Which semaphores do I need?" → bounded buffer → readers–writers → philosophers | Design before code |

**Why it is better.** Peterson looks arbitrary unless the student has seen `turn` alone fail progress and `flag` alone deadlock; then each variable has an obvious job. A waiting queue makes sense once spinning has been seen as waste, and `empty`/`full` make sense once "`wait` blocks when nothing is left" is understood. Section IDs and quiz mapping do not change.

### 4.1 Race condition and how to trace an interleaving

- **Understand:** `counter++` is three steps; another process may run between any two of them.
- **Open with (sample):**

  > في الـ buffer فيه 5 items. الـ producer زوّد واحد، والـ consumer خد واحد. المفروض يفضل كام؟ 5 طبعًا. طيب شغّلنا الـ code وطلع **4**. مفيش سطر غلط في الـ code، والمشكلة مابتظهرش كل مرة. اللي حصل إن `counter++` اللي إنت شايفها سطر واحد، الـ CPU بينفّذها على 3 خطوات: يقرا الرقم، يزوّده عنده في الـ register، وبعدين يكتبه. لو الـ CPU اتنقل للـ process التانية في النص، الاتنين هيشتغلوا على رقم قديم.

- **Needs first:** registers are private to each process (saved in its PCB); `counter` is shared.
- **Explain in steps (the method):** (1) Write each process's steps in its own column; its own order never changes. (2) A row of the trace is *one* step of *one* process. (3) A load copies the shared value *now*. (4) An update changes only the register. (5) A store replaces the shared value and ignores what was there. (6) The last store decides the result.
- **Worked example 1:** keep S0–S5 (`S1:93-171`) and add a "why" cell per row. At S2: "loads 5, because the producer's 6 is still only in register1".
- **How to know all outcomes.** Three steps mix with three steps in 20 ways. Checking all 20 from `counter = 5`: 9 give 4, 9 give 6, 2 give 5. Do not ask students to list 20; teach the rule: *the result is correct only if one process stores before the other loads.*
- **Worked example 2, faded.** Two producers both run `counter++` from 5. Given: P1 loads 5, P2 loads 5. The student completes the other four steps → **6**. The only possible results are 6 and 7.
- **Vary one thing:** switch only *after* the producer's store → 5. A context switch does not cause the error by itself; its position does.
- **Visual or interaction:** `RaceCondition` has three fixed schedules. Add "build your own": choose P or C six times, predict, then see.
- **Exam patterns:** the name (2024 Q1.38); inconsistency (2020 Q1.16); producer–consumer as illustration (2015 and 2019 Spring Q1.14).
- **Mistakes and edge cases:** changing `counter` in the update row; "a race always gives a wrong answer"; "it needs several CPUs".
- **Checkpoint:** "`counter = 5`. Order: C loads, C updates, P loads, P updates, P stores, C stores. Final value?" **4.** *If "5":* C loaded before P stored, so C's result ignores the producer. *If "6":* P stored 6, but the last store was C's.

### 4.2 The three requirements, found by breaking protocols

- **Understand:** each requirement forbids a different failure.
- **Open with (sample):**

  > عندنا أوضة واحدة، واتنين عايزين يدخلوا. فيه 3 حاجات ممكن تبوظ. ممكن **الاتنين يدخلوا مع بعض**. وممكن **الأوضة تبقى فاضية ومحدش عارف يدخل**. وممكن **واحد يدخل عشر مرات والتاني لسه واقف على الباب**. كل requirement من التلاتة بيمنع مصيبة واحدة من دول. التشبيه بيقف عند نقطة: هنا مفيش حارس على الباب، الاتنين نفسهم هما اللي بينظّموا الدخول بالـ code.

- **Needs first:** 4.1; the entry/critical/exit/remainder skeleton.
- **Worked example: three broken protocols** for P0 and P1, platform-authored **[GENERAL]**, checked over every reachable state.

  | Protocol (process `i`, other `j`) | Counterexample | Broken |
  | --- | --- | --- |
  | **A.** `while (flag[j]); flag[i] = true;` CS `flag[i] = false;` | P0 reads `flag[1] = false`. Switch. P1 reads `flag[0] = false`. Both set their flag and enter. | **Mutual exclusion** |
  | **B.** `flag[i] = true; while (flag[j]);` CS `flag[i] = false;` | P0 sets `flag[0]`. Switch. P1 sets `flag[1]`. Each waits for the other; the CS is empty. | **Progress** (deadlock) |
  | **C.** `while (turn != i);` CS `turn = j;` | `turn = 0`. P0 enters, leaves, sets `turn = 1`. P1 stays in its remainder section. P0 wants to enter again and cannot, though the CS is free. | **Progress** (blocked by a process that does not want in) |

  For **bounded waiting**, use the simple lock: P0 releases it and wins it again, any number of times, while P1 keeps losing. The CS is in use, so progress holds, but P1's wait has no limit.
- **Explain in steps (decision questions):** Can two be inside? → mutual exclusion. Is it free, with someone asking, but nobody can enter? → progress. Is it being used, while one requester can be passed forever? → bounded waiting.
- **Visual or interaction:** six short failure stories to classify (section 7). No new simulator.
- **Exam patterns:** all three required (2017 Q1.11, 2023 Q1.24); definition of ME (2020 Q2.31); essential (2015 and 2019 Spring Q1.15); priority inversion is not one (2024 Q1.48); list them (2015 Q6); permission in the entry section (2023 Q1.23, 2017 Q1.13, 2019 Fall Q1.11).
- **Mistakes and edge cases:** calling every long wait a progress failure; "bounded waiting is a time limit" (it counts *entries*); assuming ME guarantees fairness.
- **Checkpoint:** "The CS is free. P1 is asking. P0 is in its remainder section, yet P1 cannot enter. Which requirement fails?" **Progress.** *If "bounded waiting":* nobody is passing P1; the CS is empty. *If "mutual exclusion":* nobody is inside.

### 4.3 Peterson's solution and its justification (hardest concept)

- **Understand:** `flag` says "I want in". `turn` settles a tie. The last process to write `turn` waits.
- **Open with (sample):**

  > شفنا إن `flag` لوحدها ممكن توقّف الاتنين، و`turn` لوحدها بتجبر واحد يستنى التاني حتى لو التاني مش عايز يدخل. Peterson جمع الاتنين: كل process بتقول "أنا عايزة أدخل"، وبعدين بتقول للتانية "**اتفضلي إنتي الأول**". لو الاتنين قالوا "اتفضلي" في نفس الوقت تقريبًا، فيه كلمة منهم هتتكتب **آخر واحدة** في `turn`. اللي قالت "اتفضلي" في الآخر هي اللي هتستنى.

- **Needs first:** protocols B and C; atomic store.
- **Explain in steps:** B's flag plus C's turn → the code → example 1 → 2 → 3 → simulator → the written justification.
- **Worked example 1: a tie.**

  | # | Step | `flag` | `turn` | Result |
  | ---: | --- | --- | :---: | --- |
  | 1 | P0: `flag[0] = true` | [T, F] | – | wants in |
  | 2 | P1: `flag[1] = true` | [T, T] | – | wants in |
  | 3 | P0: `turn = 1` | [T, T] | 1 | "you first" |
  | 4 | P1: `turn = 0` | [T, T] | **0** | P1 is the last writer |
  | 5 | P0 tests `flag[1] && turn == 1` | [T, T] | 0 | T and **F** → **P0 enters** |
  | 6 | P1 tests `flag[0] && turn == 0` | [T, T] | 0 | T and T → **P1 spins** |
  | 7 | P0 leaves: `flag[0] = false` | [F, T] | 0 | releases |
  | 8 | P1 tests again | [F, T] | 0 | F → **P1 enters** |

  **Vary:** exchange steps 3 and 4. P0 now writes last, so P1 enters and P0 spins.
- **Worked example 2: no competition.** P1 is in its remainder section, so `flag[1] = false`. P0 sets its flag and `turn = 1`, finds the first half of the test false, and enters at once. This is exactly where protocol C failed.
- **Worked example 3: the greedy process.** After step 7, before P1 tests again, P0 returns: `flag[0] = true`, `turn = 1`. P0 tests `flag[1] && turn == 1` → true, spins. P1 tests `flag[0] && turn == 0` → false, enters. P0 cannot enter twice in a row past a waiting P1.
- **Justification in exam form** (replaces `S2:88-92` and the matching model answer):
  1. **Mutual exclusion.** Suppose both are in the CS. For this visit each wrote `turn` once; call the last writer L and the other W. L wrote `turn = W`, and nobody has written `turn` since. W set `flag[W] = true` before writing `turn` and has not left. So L's loop condition, `flag[W] && turn == W`, was true when L tested it, and it stays true while W is inside. L could not have passed. Contradiction.
  2. **Progress.** A process waits only if the other's flag is true *and* `turn` favours the other. If the other is in its remainder section, its flag is false, so the first enters. If both are at the loop, `turn` has one value, so one of the two conditions is false and that process enters.
  3. **Bounded waiting.** Suppose Pi waits while Pj is inside. When Pj leaves, `flag[j] = false`. If Pj asks again before Pi looks, Pj sets `turn = i` and must wait. So Pj enters at most once after Pi's request.
- **Why the order matters [GENERAL]:** with `turn = j` *before* `flag[i] = true`, mutual exclusion fails. P1: `turn = 0`. P0: `turn = 1`, `flag[0] = true`, reads `flag[1] = false`, **enters**. P1: `flag[1] = true`, tests `flag[0] && turn == 0`; `turn` is 1, so it **enters** too.
- **Visual or interaction:** use the Peterson tab between the traces and the proof. Turn "Tie-Break Race" from an instant jump into steps, and ask "who will spin?" after step 4.
- **Exam patterns:** proof, 7 marks (2016 Q6); satisfies all three (2023 Q1.25); avoids busy waiting? False (2015 Q1.16, 2016 Q1.20, 2019 Spring Q1.16).
- **Mistakes and edge cases:** "the last writer enters"; `turn = i`; "progress holds because turns alternate"; saying Peterson removes busy waiting; applying it to three processes.
- **Checkpoint:** "Both flags are true. P1 wrote `turn` first, P0 second. Who enters?" **P1.** P0 wrote `turn = 1`, so P0's own loop condition is true. *If "P0":* writing last means giving way last.

### 4.4 Atomic instructions and bounded waiting

- **Understand:** testing and setting in one uninterruptible step closes the gap in protocol A. Fairness needs more.
- **Open with:** protocol A. "The gap was between reading and writing. What if the hardware removed the gap?"
- **Needs first:** protocol A; the meaning of *atomic*, shown by that gap.
- **Worked example 1: return values** (`lock = false`). P0 calls TAS → returns **false**, `lock` becomes true → enters. P1 calls TAS → returns **true** → spins. P0 sets `lock = false`. P1 calls TAS → returns false → enters. Key sentence: "it returns the *old* value; false means the lock was free when I took it". Repeat with CAS and 0/1; a failed CAS changes nothing.
- **Worked example 2: bounded waiting, `n = 4`.** P0 is inside; `waiting = [F, F, T, T]`, `lock = true`.

  | Leaves | Scan of `j` | Action | Next |
  | --- | --- | --- | --- |
  | P0 | 1 (F), 2 (T) | `waiting[2] = false`; **lock stays true** | P2 |
  | P2 | 3 (T) | `waiting[3] = false`; lock stays true | P3 |
  | P3 | 0 (F), 1 (F), 2 (F), back to 3 | `lock = false` | free |

  "Why not release the lock when handing over?" Because a newcomer could take it before P2.
- **Visual or interaction:** the existing `atomic` and `bounded` tabs. The starvation preset writes final counters directly; replace it with real steps or label it a summary.
- **Exam patterns:** 6-mark "illuminate… show using the code… determine if satisfied" (2018 Q5); interruptible? False (2023 Q1.26); mutex as hardware support? False (2017 Q1.12); both levels (2020 Q2.32).
- **Mistakes and edge cases:** "true means I got it"; calling the mutex lock a hardware feature; "bounded waiting fails, so there is no progress".
- **Checkpoint:** "In the table above, P1 starts waiting just after P2 enters. Who enters next, and then who?" **P3, then P1.** P2 scans from 3; P3 scans 0, then 1. *If "P1 first":* the scan starts after the process that is leaving, not at 0.

### 4.5 From spinning to semaphores

- **Understand:** a semaphore is a count of permits plus a queue of sleepers.
- **Open with (sample):**

  > عندك 3 printers و5 processes عايزين يطبعوا. حط على الباب عدّاد مكتوب عليه 3. كل واحدة تدخل تنقّص واحد، ولما تخلص تزوّد واحد. لما الرابعة تيجي وتلاقي مفيش، قدامها حاجة من اتنين: تفضل تسأل "فضي؟ فضي؟" وتضيّع وقت الـ CPU، أو **تنام** وحد يصحّيها. العدّاد ده هو الـ **semaphore**: `wait` يعني عايزة مكان، و`signal` يعني سيبت مكان.

- **Needs first:** ready and waiting states; the spinlock.
- **Explain in steps:** permits → the simple definition (slide 5.21), which spins → `S.value`/`S.list` (slide 5.25), which sleeps → the bridge: positive = permits left; zero = none left, nobody sleeping; negative = number sleeping.
- **Method:** for each call write *caller, new value, test, list, who sleeps or wakes*. **Check** after any row: `S.value = initial − (wait calls) + (signal calls)`.
- **Worked example 1, full.** `S = 3`, processes P1 to P5.

  | Call | `S.value` | Test | `S.list` | Outcome |
  | --- | ---: | --- | --- | --- |
  | P1 `wait` | 2 | 2 < 0? no | [] | enters |
  | P2 `wait` | 1 | no | [] | enters |
  | P3 `wait` | 0 | no | [] | enters |
  | P4 `wait` | −1 | yes | [P4] | sleeps |
  | P5 `wait` | −2 | yes | [P4, P5] | sleeps |
  | P2 `signal` | −1 | −1 ≤ 0? yes | [P5] | wakes P4 |
  | P1 `signal` | 0 | 0 ≤ 0? yes | [] | wakes P5 |
  | P4 `signal` | 1 | 1 ≤ 0? no | [] | nobody to wake |

  Check after P2's signal: 3 − 5 + 1 = −1 ✓. Inside then: P1, P3, P4, never more than the initial value.
- **Why `<= 0` in `signal`:** after adding one, 0 means the value *was* −1, so exactly one process was asleep.
- **Worked example 2, faded:** finish the current lesson trace. From `S.value = -1`, `S.list = [P3]`: P2 `signal` → **0**, wake **P3**; P3 `signal` → **1**, wake nobody.
- **Ordering:** run A, then B, then C in three processes. `a = 0`, `b = 0`; P1: `A; signal(a)`; P2: `wait(a); B; signal(b)`; P3: `wait(b); C`. If P3 and P2 run first: `b = -1`, `a = -1`; then P1 wakes P2, and P2 wakes P3. Rule: *initial 0 = wait for an event; 1 = one at a time; n = n available.*
- **Visual or interaction:** `SemaphoreLab`, with an initial value selector (1 or 3), five processes and prediction.
- **Exam patterns:** requires busy waiting? False (2020 Q1.17); cost of busy waiting (2024 Q1.60); types, code and problems, 10 marks (2019 Fall Q5); how the queue avoids spinning (2017 Q4).
- **Mistakes and edge cases:** testing before decrementing in the queue version; thinking a woken process calls `wait` again; reading −2 as "2 permits"; assuming FIFO. The lecture says only "remove a process P"; these traces use FIFO as an assumption, so state it.
- **Checkpoint:** "`S = 2`. Four processes call `wait`, then one calls `signal`. Value, and how many sleep?" **−1; one.** 2 − 4 + 1 = −1. *If "two sleep":* the signal woke one.

### 4.6 Misuse, deadlock, starvation, priority inversion

- **Understand:** predict the damage by tracing, not by memorising a table.
- **Open with:** "You reversed two lines in one process out of a hundred. Who is harmed?"
- **Needs first:** 4.5.
- **Worked example 1: one faulty process F runs `signal … CS … wait`; A, B and C are correct.** `mutex = 1`.

  | Call | Value | Inside the CS |
  | --- | ---: | --- |
  | F `signal` | 2 | F |
  | A `wait` | 1 | F, A |
  | B `wait` | 0 | F, A, B |
  | C `wait` | −1 | C sleeps |

  Three processes are inside. It is not a deadlock: the sleepers wake when A and B signal.
- **Worked example 2: `wait … CS … wait`.** F: 1 → 0, enters. F again: 0 → **−1**, sleeps. The next process: −2, sleeps. The only one that should signal is asleep.
- **Independent:** `signal` omitted. F leaves with value 0 and continues; every *later* `wait` sleeps. Unlike example 2, F itself is stuck only when it asks again.
- **Deadlock method:** draw *holds* and *waits for* arrows. A closed circle is a deadlock.

  | Order | `S` | `Q` | Result |
  | --- | ---: | ---: | --- |
  | P0 `wait(S)`; P1 `wait(Q)`; P0 `wait(Q)`; P1 `wait(S)` | −1 | −1 | P0 holds S and waits for Q; P1 holds Q and waits for S: **deadlock** |
  | P0 `wait(S)`, `wait(Q)`; P1 `wait(Q)` sleeps; P0 `signal(S)`, `signal(Q)`; P1 continues | 1 | 1 at the end | completes normally |

  The program *can* deadlock; it does not always. Fix: both take S first, then Q.
- **Starvation versus deadlock:** in a deadlock no member can ever move. In starvation the system works and one process keeps being passed. **Priority inversion:** low-priority L holds the lock and high-priority H waits for it. It is a scheduling problem, not a broken requirement.
- **Visual or interaction:** `SemaphoreLab` with a "one faulty process" toggle, and hold/wait arrows in the S/Q mode.
- **Exam patterns:** misuse items (2020 Q3.61 and Q3.62, 2024 Q1.57 and Q1.58); might lead to deadlock (2023 Q1.27); four problems (2019 Spring Q5, 2019 Fall Q5).
- **Mistakes and edge cases:** choosing "starve" for wait…wait; "two semaphores always deadlock".
- **Checkpoint:** "P0 and P1 both run `wait(S); wait(Q)`. Can they deadlock on S and Q?" **No.** Only the one that gets S can ask for Q. *If "yes":* try to draw the circle; P1 cannot hold Q while waiting for S.

### 4.7 Bounded buffer

- **Understand:** choose semaphores by asking *who must wait, and for what?*
- **Open with:** the lecture's `counter` version spins and races. "Can semaphores do the counting *and* the waiting?"
- **Needs first:** initial-value rule (4.5).
- **Explain in steps:** (1) The consumer waits when there is no item → a semaphore that is 0 when empty: `full = 0`. (2) The producer waits when there is no space → 0 when full: `empty = n`. (3) Both change the buffer → `mutex = 1`. (4) Each `wait(x)` needs a matching `signal(x)`; for the counting semaphores it is in the *other* process. (5) Take the counting semaphore first.
- **Worked example, `n = 3`, buffer empty, consumer first:**

  | Call | `empty` | `full` | `mutex` | Outcome |
  | --- | ---: | ---: | ---: | --- |
  | C `wait(full)` | 3 | −1 | 1 | C sleeps, holding nothing |
  | P `wait(empty)` | 2 | −1 | 1 | passes |
  | P `wait(mutex)` | 2 | −1 | 0 | adds an item |
  | P `signal(mutex)` | 2 | −1 | 1 | |
  | P `signal(full)` | 2 | 0 | 1 | wakes C |
  | C `wait(mutex)` | 2 | 0 | 0 | removes the item |
  | C `signal(mutex)`, `signal(empty)` | 3 | 0 | 1 | initial state again |

  Check: when nobody is inside or waiting, `empty + full = n`.
- **Vary: swap the producer's two waits.** *Buffer full* (`empty = 0`, `full = 3`): P `wait(mutex)` → 0; P `wait(empty)` → −1, sleeps **holding `mutex`**; C `wait(full)` → 2; C `wait(mutex)` → −1, sleeps. Deadlock. *Buffer empty:* the same code runs without trouble, which is why such bugs survive testing. Swapping the two *signals* does not deadlock.
- **Visual or interaction:** `BoundedBufferSync` with prediction; show the `empty + full` check; add "swap producer only" (now both are swapped).
- **Exam patterns:** two counting semaphores (2023 Q2.39).
- **Mistakes and edge cases:** exchanging `empty` and `full`; the producer signalling `empty`; thinking `mutex` alone is enough.
- **Checkpoint:** "`n = 3`; the producer has completed two items, the consumer none. Values?" **`empty = 1`, `full = 2`, `mutex = 1`.** *If `mutex = 0`:* each completed insertion released it.

### 4.8 Readers–writers

- **Understand:** the readers as a *group* hold `rw_mutex`; `mutex` protects only `read_count`.
- **Open with:** a shared marks table. Ten students may read it together; while the instructor edits it, nobody should see a half-edited row.
- **Needs first:** 4.1, because `read_count++` is the same race.
- **Explain in steps:** a writer needs one lock → many readers should share it → so only the first takes it and the last returns it → "first" and "last" need a count → the count is shared, so it needs `mutex`.
- **Worked example: a writer is writing, then R1, R2 and R3 arrive.**

  | Call | `rw_mutex` | `mutex` | `read_count` | Where it stops |
  | --- | ---: | ---: | ---: | --- |
  | W `wait(rw_mutex)` | 0 | 1 | 0 | writing |
  | R1 `wait(mutex)`, count++ | 0 | 0 | 1 | first reader |
  | R1 `wait(rw_mutex)` | −1 | 0 | 1 | **R1 sleeps on `rw_mutex`, holding `mutex`** |
  | R2 `wait(mutex)` | −1 | −1 | 1 | R2 sleeps on `mutex` |
  | R3 `wait(mutex)` | −1 | −2 | 1 | R3 sleeps on `mutex` |

  When W signals, `rw_mutex` becomes 0 and R1 wakes; R1's `signal(mutex)` wakes R2, whose `signal(mutex)` wakes R3. All three read together, `read_count = 3`.
- **Vary, writer starvation:** R1 is reading; W arrives and sleeps on `rw_mutex`; R2 arrives. `read_count` goes 1 → 2, so R2 skips `rw_mutex` and enters. If readers keep overlapping, the count never reaches 0. Under the *second* variation R2 would wait behind W. Teach both variations with this one sequence.
- **Visual or interaction:** `ReadersWriters`; put this table beside its "writer blocks readers" preset and ask *where* each reader stops.
- **Exam patterns:** first variation (2024 Q1.59); essay, 10 marks (2017 Q4).
- **Mistakes and edge cases:** "all readers wait on `rw_mutex`"; `read_count == 1` for the *last* reader; changing `read_count` without `mutex`.
- **Checkpoint:** "Two readers are reading. One leaves. Does it signal `rw_mutex`?" **No; `read_count` is 1, not 0.** *If "yes":* a writer could enter while the other is still reading.

### 4.9 Dining philosophers

- **Understand:** a correct lock per resource can still deadlock when each process needs two.
- **Open with:** the S/Q deadlock. "Now make the circle five long."
- **Needs first:** the hold/wait arrows of 4.6.
- **Worked example:** each Pi runs `wait(chopstick[i])`: all five become 0. Each runs `wait(chopstick[(i+1)%5])`: all become −1. P0 holds 0 and waits for 1; P1 holds 1 and waits for 2; … P4 holds 4 and waits for 0. The circle closes.
- **Fixes, each breaking one link [GENERAL]:** four seated → with P4 away, chopstick 4 is free, so P3 can eat; both at once inside a critical section → nobody holds one while waiting; odd left-first and even right-first → P0 and P1 both ask for chopstick 1 *first*, so one of them holds nothing.
- **Visual or interaction:** `DiningPhilosophers`, with C-06 only.
- **Exam patterns:** "how … solved using semaphores" (2015 Q6, 2019 Spring Q5). The official 2019 key gives the description, `chopstick[5]` initialised to 1 and the code; it **does not mention the deadlock or a fix**. Teach that as the core answer and the deadlock as an addition.
- **Mistakes and edge cases:** saying the lecture code is deadlock-free; "deadlock-free, so no starvation" (the caveat is in the English at `S4:218` but missing from the Arabic).
- **Checkpoint:** "Only P0 and P2 are hungry. Can the basic code deadlock?" **No.** They use chopsticks 0, 1 and 2, 3. *If "yes":* write each pair and look for a circle.

## 5. Improvement tasks

| ID | Priority | Problem | Solution | Benefit | Files | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| OS5-01 | **Critical** | The English Peterson proof reverses who enters first (E1) and omits the step that makes it valid. | Use the justification in 4.3 in the lesson, model answer and explanation. | A correct proof for a 7-mark question | `S2:88-92`, `Q:538-586` | – |
| OS5-02 | **Critical** | "Strictly 0 or 1" is followed by −1 and −2 (E2, E3). | Add the permits/sleepers bridge; label each trace with its definition. | Removes a contradiction in the core tool | `S3`, `Q:714`, `cheatsheet.ts` | – |
| OS5-03 | **Critical** | The essay grader accepts reversed answers and rejects valid ones (test in section 2). | Same change as OS3-09: self-check list beside the model answer instead of automatic pass/fail; keyword match only as a hint. Fix `pet-bw`, `sem-misuse` (`Q:821-826`) and `dps-misuse`, which match almost any text. Keep the 12 answers as regression cases. | Feedback stops confirming wrong models | `lib/grading.ts`, `lib/grading.test.ts`, `components/quiz/ReviewQuestion.tsx`, `Q` | Course-level decision; shared with OS3-09 |
| OS5-04 | High | Requirements are listed, never tested. | Add protocols A, B and C and the decision questions (4.2). | Students can diagnose, not only recite | `S1`, `S2` | C-01, C-02 |
| OS5-05 | High | No method for interleavings. | Add the six rules, the "store before load" rule and the faded example (4.1). | Unseen traces become solvable | `S1` | C-02 |
| OS5-06 | High | Peterson has no trace in the text, and the simulator is far from the proof. | Failed protocols → code → three traces → simulator → proof. | The proof explains something already seen | `S2` | OS5-01, OS5-04 |
| OS5-07 | High | Semaphores start from abstract wording, and the trace stops at −1. | Permits opening, 3-printer trace, value check, completed trace (4.5). | Reliable value tracing | `S3` | OS5-02, C-02 |
| OS5-08 | High | Misuse and deadlock are given as results. | Trace one faulty process; hold/wait arrows; "can" versus "always". | Transfers to new code | `S3`, `VIS/SemaphoreLab.tsx` | OS5-07 |
| OS5-09 | High | Classic solutions appear complete, with no design step. | Add the semaphore-choice steps and the traces in 4.7 and 4.8. | Students can build a solution | `S4` | OS5-07 |
| OS5-10 | High | Formal Arabic; متزامن names the cause while التزامن names the cure. | Rewrite the lesson Arabic in Egyptian. Keep *concurrent*, *synchronization*, *atomic*, *hardware*, *mutual exclusion* in English. Voice model: `Q:715`. | Readable and unambiguous | `S1`–`S4`, `cheatsheet.ts`, `index.ts`, formal entries in `Q` | OS5-04 to OS5-09 |
| OS5-11 | High | No attempt inside lessons. | Add the checkpoints in 4.1 to 4.9. | Early correction | `types.ts`, `BlockRenderer.tsx`, sections | C-01 |
| OS5-12 | High | Final 2017 Q4 was edited silently; notes are not displayed; two notes are inaccurate. | Show the printed wording with marked insertions; fix `Q:673` and `Q:709`; display notes and key provenance. | Meets X4 and X5 | `Q`, `QuestionMeta.tsx`, `ReviewQuestion.tsx` | C-08; shared with OS3-08 |
| OS5-13 | Medium | Simulators never ask for a prediction, and presets jump to the end. | Wrap with C-06; play presets as steps (section 7). | Active tracing | `VIS/*.tsx` | C-06 |
| OS5-14 | Medium | `waiting[n]` has no worked trace. | Add the `n = 4` table. | The exit scan becomes clear | `S2` | OS5-06 |
| OS5-15 | Medium | No exam-method cards; lessons may not contain exam wording (`sections.test.ts:93-158`). | Add C-05 cards to the chapter review page. | A method per pattern | `pages/FinalReviewPage.tsx`, new data file | C-05 |
| OS5-16 | Medium | No unseen practice; only historical items are allowed. | Store variations as platform practice, outside coverage counts. | Transfer | `types.ts`, new data file | Same decision as OS3-16 |
| OS5-17 | Medium | Unsupported marks for disabling interrupts; unlabelled remedies. | Remove or tag them (section 2). | Honest scope | `cheatsheet.ts`, `S4` | – |
| OS5-18 | Low | `chapter5.md` is missing; the starvation caveat is absent from the Arabic; the recap drops the "when full" condition. | Fix the reference; add both phrases. | Consistency | `index.ts:60`, `S4:218`, `S4:247` | – |

## 6. Exam strategy

Nine distinct finals (2015 to 2024). The annotated undated copy is not counted.

| Pattern | Evidence | Type | How to teach and practise |
| --- | --- | --- | --- |
| The three requirements | **[EXAM]** 8 of 9: 2015 Q1.15 and Q6, 2016 Q6, 2017 Q1.11, 2018 Q5, 2019S Q1.15, 2020 Q2.31, 2023 Q1.24 and Q1.25, 2024 Q1.48 | Recall, justification | Failure stories; decision questions |
| Semaphore meaning and busy waiting | **[EXAM]** 4 of 9: 2017 Q4, 2019F Q5, 2020 Q1.17, 2024 Q1.60 | Concept and code | Permits, then sleepers; write the struct, `wait` and `signal` from memory |
| Misuse, deadlock, the four problems | **[EXAM]** 5 of 9: 2019S Q5, 2019F Q5, 2020 Q3.61 and Q3.62, 2023 Q1.27, 2024 Q1.57 and Q1.58 | Short trace, list | Trace one faulty process before reading the options |
| Peterson | **[EXAM]** 4 of 9: 2015 Q1.16, 2016 Q1.20 and Q6, 2019S Q1.16, 2023 Q1.25 | Fact and 7-mark proof | Last writer waits; three-part justification |
| Hardware support | **[EXAM]** 4 of 9: 2017 Q1.12, 2018 Q5, 2020 Q2.32, 2023 Q1.26 | Fact, 6-mark code | Definition, lock loop, verdict |
| Classic problems | **[EXAM]** 5 of 9: philosophers 2015 Q6 and 2019S Q5; readers–writers 2017 Q4 and 2024 Q1.59; bounded buffer 2023 Q2.39 | Code, description | Choose semaphores, then code |
| Race and inconsistency | **[EXAM]** 4 of 9: 2015 and 2019S Q1.14, 2020 Q1.16, 2024 Q1.38 | Definition | Trace once, then name it |
| Permission in the entry section | **[EXAM]** 3 of 9: 2017 Q1.13, 2019F Q1.11, 2023 Q1.23 | Fact | Code skeleton |
| Numeric interleaving or long semaphore trace | **[COURSE]** slides 5.7 and 5.25; **no final prints one** | Trace | Teach for understanding; do not advertise it as frequent |

**Observed form.** All six papers from 2015 to 2019 contain a Chapter 5 essay (10, 7, 10, 6, 9 and 10 marks). The 2020, 2023 and 2024 papers have six Chapter 5 items each, all true/false or multiple choice. This describes nine papers; it is not a prediction.

**Traps seen in print.** Quantifiers: "only bounded waiting", "at least one of three". A wrong category: a mutex lock called *hardware*, priority inversion offered as a requirement. A plausible purpose: Peterson "used to avoid" busy waiting. In the misuse items *deadlock* and *starve* both sound serious; only a trace separates them.

**Answer plans (recommendation)**

1. *Problem and requirements:* shared data → one at a time → entry, critical, exit, remainder → three named requirements, one sentence each.
2. *Peterson proof:* code first; then the three parts, each beginning "Suppose…".
3. *Atomic instruction:* definition with the word "atomic", lock loop, exit line, verdict "ME yes, progress yes, bounded waiting no", one-line fix.
4. *Semaphore essay:* two types, struct, two functions, four problems with a two-line example each. For a classic problem: shared data with initial values, then each process.

**How to check.** ME: look for two processes inside. A semaphore: `initial − waits + signals`. Code: does every path that took a semaphore release one?

## 7. Learning experience

| Interaction | Question it answers | States and inputs | Feedback | Reuse |
| --- | --- | --- | --- | --- |
| **Interleaving builder** (new mode of `RaceCondition`) | Which orders are safe? | Pick P or C six times and predict the final counter; registers shown as text. | "C loaded before P stored, so P's update was lost." Keeps a list of outcomes found (4, 5, 6). | Existing operations and layout |
| **Which requirement failed?** (six cards) | What kind of failure is this? | Both inside; both waiting with the CS empty; blocked by a process in its remainder section; passed forever; a long but bounded wait (no failure); priority inversion (not a requirement). | One-line reason for every option. | C-01; no new visual |
| **Peterson prediction** | Who spins? | Step P0 and P1. After both have written `turn`, ask "who enters?". Presets play as steps. Add a "`turn` before `flag`" version that ends with both inside. | "P1 wrote `turn` last, so P1 waits." | `PetersonHardwareLab`, C-06 |
| **Semaphore trace practice** (extends `SemaphoreLab`) | What are the value and the list now? | Initial value 1 or 3; five processes; "one faulty process" toggle; input before each reveal. | Shows the check formula and the row that went wrong. | `applyStep`, C-06 |
| **Where do they block?** (extends `ReadersWriters`) | Which semaphore stops each reader? | Existing presets; assign R1, R2 and R3 to `rw_mutex`, `mutex` or "reading". | "R1 still holds `mutex`." | World model and presets |

`BoundedBufferSync` and `DiningPhilosophers` need only C-06 and the option named in 4.7. Do not build simulators for priority inversion or starvation. State must be available as text, not only colour; keep the existing `aria-live` regions.

## 8. Completion criteria

1. No text says or implies that the last writer of `turn` enters first. A unit test derives the winner of the tie from `stepPeterson`.
2. Wherever "0 or 1" describes a binary semaphore beside the queue implementation, the meaning of negative values is explained.
3. Each requirement is introduced by a protocol or schedule that violates it.
4. Every trace table in section 4 is present, and tests recompute its values.
5. None of the six wrong essay answers in section 2 is reported as correct, and none of the six paraphrases is reported as incorrect.
6. Final 2017 Q4 shows its printed wording with marked insertions.
7. No Arabic text uses متزامن for *concurrent*; an Egyptian reader has approved the four lessons.
8. Two students new to the topic solve at least four of the six exit questions, including question 2.

**Exit questions** (not to be shown in the lesson)

1. *`counter = 7`. Two producers each run `counter++` once and one consumer runs `counter--` once, unprotected. Which final values are possible, and how can 9 happen?* → 6, 7, 8 and 9; 8 is correct. For 9: P2 finishes (8); P1 loads 8 and computes 9; the consumer runs completely and stores 7; P1 stores 9.
2. *A student writes `flag[i] = true; turn = i; while (flag[j] && turn == j);`. Does mutual exclusion hold?* → No. P0 sets its flag and `turn = 0`, tests `turn == 1` (false) and enters. P1 sets its flag and `turn = 1`, tests `turn == 0` (false) and enters.
3. *`S = 2`, FIFO list. P1 wait, P2 wait, P3 wait, P4 wait, P1 signal, P5 wait. Give each value and the final list.* → 1, 0, −1, −2, −1, −2; P1's signal wakes P3; final list `[P4, P5]`.
4. *One process runs its critical section and then `signal(mutex)`, with no `wait`. All others are correct and `mutex = 1`. What goes wrong?* → It can enter while another is inside, and afterwards `mutex` is one too high, so two correct processes can also be inside together. No deadlock.
5. *R1 and R2 are reading. W1 arrives, then R3. Under the first variation, who runs, who waits, and on what?* → R3 reads (`read_count = 3`); W1 waits on `rw_mutex`, whose value is −1.
6. *P0: `wait(A); wait(B)`. P1: `wait(B); wait(C)`. P2: `wait(C); wait(A)`. All start at 1. Can they deadlock? Give one change that prevents it.* → Yes, if each takes its first semaphore. Let P2 take A before C; the circle can no longer close.
