# Operating Systems · Chapter 9 (Virtual Memory): Improvement Plan

The calculations in this chapter are right: every reference-string result was recomputed and matches, including both official 2019 keys. What is missing is the method. Page replacement was asked as a counting question in 8 of the 9 distinct finals, yet the lesson describes FIFO, Optimal and LRU in three cards and leaves the tracing to a lab that shows the finished table at once. The chapter also states a general rule ("FIFO is worst, LRU much better") that its own Belady example contradicts, and several exam options were changed without telling the student.

## 1. Overview

**Topics.** Virtual memory; demand paging; valid–invalid bit; page-fault handling; instruction restart; demand-paging EAT; copy-on-write and zero-fill-on-demand; dirty bit; FIFO, Optimal, LRU; Belady's anomaly; Second-Chance and Enhanced Second-Chance; counting and buffering; frame allocation; global and local replacement; thrashing, locality, working set, page-fault frequency.

**Learning objectives.** After the chapter the student can:

1. Decide from an address and a page table whether the result is a hit, a page fault or an abort.
2. Order the page-fault steps and say what the CPU does during the disk read.
3. Compute demand-paging EAT and the largest fault rate for a given slowdown.
4. Count frames copied by copy-on-write after a set of writes.
5. Trace FIFO, LRU, Optimal and Second-Chance on an unseen string, and report faults and replacements separately.
6. Explain Belady's anomaly and show it with two traces.
7. Choose an Enhanced Second-Chance victim from `(reference, modify)` pairs.
8. Compute equal and proportional shares and repair the rounding so they add up to `m`.
9. Compute a working set for a window, compare total demand with `m`, and choose an action.
10. Explain cause, detection and removal of thrashing in order.

**Prerequisites.** Paging, page table, valid bit and TLB from Chapter 8; trap (Ch 1); `fork`, `exec` and context switch (Ch 3); degree of multiprogramming (Ch 1, 3, 6). The chapter states none of them.

**Files audited.** `src/subjects/os/data/chapter9/` (`index.ts`, five files in `sections/`, `questions.ts` with 53 questions, `exams.ts`, `cheatsheet.ts`), `src/subjects/os/lib/memory.ts` and its test, `lib/grading.ts`, `components/visuals/chapter9/` (6 files). Paths below are relative to `src/subjects/os/`.

| Dimension | Score | Reason |
| --- | --- | --- |
| Conceptual clarity | 3 | Good distinctions, but cards carry several ideas each. |
| Prerequisites | 2 | The valid bit changes meaning from Chapter 8 with no warning. |
| Explanation depth | 3 | Fault handling and thrashing are developed; algorithms are not. |
| Examples | 2 | Results are quoted; no written trace exists for any algorithm. |
| Problem solving | 2 | No table layout, tie rule or checking method is taught. |
| Exam alignment | 4 | All items found and answers verified; several options altered. |
| Visual learning | 4 | Labs use the exam strings and the lecture curve. |
| Interactivity | 3 | Students read finished traces instead of predicting victims. |
| Common mistakes | 4 | Faults versus replacements and zero-fill timing are handled very well. |
| Content accuracy | 3 | One false generalisation, one lab rounding defect, one grader fault. |
| **Overall** | **3.0** | Mean of the ten scores. |

## 2. Sources and accuracy

**Compared.** Lecture PDF `Chapter 9 - Virtual Memory (1).pdf` (57 PDF pages; printed slide numbers run past 57 because some slides are missing; numbers below are the printed ones). All final papers as for Chapter 8: 9 distinct papers in 11 PDFs.

**Recomputed with an independent simulator and with `lib/memory.ts`; both agree.**

| String | Frames | FIFO | LRU | OPT | Source |
| --- | --- | --- | --- | --- | --- |
| 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1 | 3 | 15 | 12 | 9 | 2015 Q8, 2017 Q8, 2019S Q8 (official key) |
| the same with an extra `0,3` (22 references) | 3 | 15 (12 replacements) | 12 | 9 | 2023 Q3.68–70, 2024 Q2.3b |
| 1,2,3,4,7,6,3,2,1,2,3,6,2,1,5,6,2,1,2,3 | 4 | 14 / 10 | 10 / 6 | 8 / 4 | 2019F Q8 (official key), faults / replacements |
| 1,2,3,4,2,1,5,6,2,1,2,3,7,6,3,2,1,2,3,6 | 5 | 10 | 8 | 7 | 2016 Q9 |
| A,B,C,D,A,B,E,A,B,C,D,E | 3 | 9 | 10 (7 repl.) | 7 | 2020 Q3.72–74 |
| the same | 4 | 10 (6 repl.) | 8 | 6 | 2020 Q3.75 |

EAT at p = 0.001 is 8199.8 ns. For a slowdown under 10%, p < 20 / 7,999,800, about 1 in 399,990, which the lecture rounds to 400,000. Allocation: (5, 59) and (16, 112). All correct on the site.

### Confirmed errors

| # | Site says | Correct | Source |
| --- | --- | --- | --- |
| E1 | FIFO has the "highest fault rate" (`sections/s2-replacement-core.ts:117`) and LRU is "Much better than FIFO" (`:137`), as general rules. | Not for every string. On the site's own Belady string with 3 frames, **LRU has 10 faults and FIFO has 9**. On the 2019 Fall string with 3 frames, LRU has 16 and FIFO 14. The order Optimal, LRU, Second-Chance, FIFO is the *expected ranking* asked for in 2018 Q9. Only Optimal's first place is guaranteed. | Recomputed; 2020 Q3.72 and Q3.73. |
| E2 | The allocation lab can give away more frames than exist. With m = 36, s1 = 10, s2 = 70, all reachable with the sliders, it shows 5 + 32 = **37**. | Shares must total 36, for example 4 + 32 after giving the spare frame by a stated rule. | `lib/memory.ts:382–386` rounds each share alone; `FrameAllocationLab.tsx:19`. The lesson itself says "summing to m" (`s4-frame-allocation.ts:82`). |
| E3 | "Thrashing is caused by enough frames. Detect it. Reduce the frames." is graded fully correct for `c9-thrashing-cause-detect-cure-essay` (`questions.ts:1544`). | Must fail: cause and cure are both reversed. | Ran `gradeQuestion`. "enough frame*", "detect*" and "reduce*" each satisfy a criterion. |

### Questionable points

- **Valid–invalid bit.** Chapter 8 defines `i` as "not in the logical address space" (slide 8.48); here `i` means "not in memory" (slide 9.13). `s2:44` joins them with "(or illegal)", but `s1:78` does not. See 4.2.
- **"Software interrupt"** for a page fault follows the course wording (2023 Q1.3). Keep it for the exam and add **[GENERAL]**: it is a synchronous exception raised by the hardware, not an instruction the program chose to run.
- **Belady and Second-Chance.** The site's claim is correct; the test in `lib/memory.test.ts` shows a string. The lecture names only FIFO (slide 9.35), and the handwritten 2018 copy marks only FIFO. Tell students which part is **[COURSE]** and which is derived.
- **Zero-fill frames for COW copies** (`s1:200`) follows slide 9.23. A frame that receives a full page copy does not need zeroing first; zero-fill mainly serves new stack and heap pages **[GENERAL]**.
- **New page's reference bit.** The lab and `lib/memory.ts` load a page with `ref = 1`. The lecture does not say. State the convention, because it changes a trace.
- **"Every instruction triggers a page fault"** (`s5:25`) is an exaggeration; say "faults come faster than the disk can serve them".

### Exam wording that differs from the scan

`exams.ts` notes are visible only on the Coverage page, so "in ledger" does not mean the student is told in the quiz.

| Item | Printed | Site | In ledger? |
| --- | --- | --- | --- |
| 2024 Q1.27 (a) | "A model for optimal **frame allocation**" | "optimal **CPU scheduling**" (`questions.ts:1329`) | **No.** This weakens the distractor. |
| 2024 Q1.27 (b) | "uses frequently" | "uses frequently / actively" | **No** |
| 2024 Q1.28 (a) | "removes the oldest page in memory" | adds "unconditionally" (`:959`) | **No** |
| 2024 Q1.36 (c) | "sharing pages between parent and child processes" | adds "permanently" (`:154`) | **No** |
| 2023 Q1.10 | "a fixed frame allocation algorithm" | adds "equal" (`:1207`) | **No.** The added word removes the real difficulty: proportional is fixed too. |
| 2023 Q1.9 | "LRU page replacement algorithm with a second chance…" | reworded (`:1043`) | **No** |
| 2023 Q2.52 (c, d) | "to **increase** multiprogramming level" | "to **manage** multiprogramming" (`:1410`) | **No** |
| 2024 Q1.26 (d) | "Clock" | "LFU" (`:445`) | Yes, and stated in the explanation |
| 2024 Q1.34 (d), Q1.35 (d) | "Enhanced clock algorithm", "Second chance" | "LFU" (`:987`, `:1015`) | Yes, but not on the question. As printed, Q1.35 has two correct options. |
| 2023 Q2.50 (c) | identical to (b) | new distractor (`:1232`) | Yes, and stated in the explanation |

**Coverage.** No missed Chapter 9 item was found in the finals and no wrong key was found. One related item is outside the ledger because it covers finals only: Midterm 2022 Q1.5, "Virtual memory allows the execution of processes that are stored completely in memory" (transcript `sources/3rd-year/os/midterm_2022.md`; its scan was not available).

**Handwriting is not a key.** The 2017 copy marks Q1.18 false, while the 2019 Fall official key marks the same sentence true. The annotated 2023 copy first chose 15 for Q3.69 and true for Q1.6, then corrected both in red. These are good teaching mistakes.

**Missing sources.** No official key for 2015–2018, 2020, 2023 or 2024. Memory-mapped files and kernel memory are listed in the outline but have no slides in this PDF, so do not add them as examinable.

## 3. Current state by section

The Arabic in all five lessons is Modern Standard, not Egyptian: «نادرًا ما يحتاج البرنامج لتحميل كل كوده دفعةً واحدة» (`s1-demand-paging.ts:27`), «إذا لم تحصل العملية على عدد كافٍ من الإطارات لصفحاتها النشطة» (`s5-thrashing.ts:26`).

### Lesson 01 · Demand paging and COW (`s1-demand-paging.ts`, "18 min", 17 items)

- **Works:** the context switch during the disk read is stressed (`:95`); "before, not while" is flagged (`:200`); the EAT lab makes 40× visible.
- **Weak:** virtual memory is sold through three benefit cards (`:41–72`) before the student sees a program that does not fit. "Manual overlays" (`:47`) is undefined. The six fault steps are squeezed into three boxes with no address or frame number. EAT (`:153–167`) gives results, not steps: the student never converts 8 ms to ns or solves the inequality. Chapter 8 taught a different EAT and nobody says so. COW has no frame count.

### Lesson 02 · FIFO, OPT, LRU (`s2-replacement-core.ts`, "22 min", 16 items)

- **Works:** `Replacements = Faults − initial empty frames` (`:96`) is the best explanation in the chapter; keep it. The valid/dirty table is clear. The Belady prompt to switch 3 and 4 frames is good teaching.
- **Weak:** this lesson carries the most-tested skill and contains no trace. Cards at `:112–141` give a rule and a total. There is no advice on layout, on LRU after a hit, or on Optimal when a page never returns. "Stack algorithm" (`:137`) is undefined. The counter and stack comparison has no picture of a page moving to the top.

### Lesson 03 · Clock, counting, buffering (`s3-lru-approx.ts`, 5 items)

- **Works:** the rule is stated exactly; the four classes are in the right order; the Belady callout is worth keeping.
- **Weak:** the student never sees Second-Chance save a page that FIFO would lose. The clock lab stops at the first victim: it neither loads the new page nor advances the hand (`ClockSecondChance.tsx:67–73`), so a full string cannot be traced. "Stack inclusion property" (`:97`) is unexplained. The Arabic card (`:47`) omits "degenerates to FIFO if all bits are 1".

### Lesson 04 · Frame allocation (`s4-frame-allocation.ts`, 7 items)

- **Works:** separates "how many" from "which" (`:25`); both examples are correct.
- **Weak:** the IBM 370 case is a list of 2 + 2 + 2, without showing what happens with 5 frames. Rounding is mentioned and not solved (E2). The Arabic at `:78` drops the free-frame pool.

### Lesson 05 · Thrashing (`s5-thrashing.ts`, 9 items)

- **Works:** the spiral (`:38–58`) is a real causal explanation; thrashing versus swapping answers an exam item directly.
- **Weak:** the working set is a definition; its only computed example is hidden behind buttons in the lab. `D > m` never gets numbers. PFF and working set appear together without saying which one measures what.

### Question bank

- No item uses `optionNotes`, while Chapters 2, 3, 5 and 6 do.
- `c9-rank-belady-matrix` (`:1068`) requires "Yes" for Second-Chance, which goes beyond the lecture. The explanation should say so.

## 4. Recommended teaching sequence

Keep the five sections and their IDs. Change what happens inside them.

| Order | Section | Content |
| --- | --- | --- |
| 1 | `c9-demand-paging` | A program that does not fit → three outcomes of a reference → one fault in full → cost → COW |
| 2 | `c9-replacement-core` | No free frame → one trace by hand → FIFO → LRU → Optimal → faults or replacements → Belady → dirty bit |
| 3 | `c9-lru-approx` | LRU is expensive → one bit → Clock on the same string → two bits → ranking |
| 4 | `c9-frame-allocation` | How many frames → equal, proportional, rounding → whose frame |
| 5 | `c9-thrashing` | Too few for everyone → spiral → locality → working set → PFF → act |

**Why this is better.** Lesson 02 now teaches the tracing table once, then changes only the victim rule. That is the skill the exam repeats. The dirty bit moves after the student knows what a victim is. Lesson 03 reuses one short string, so the difference between FIFO, Clock and LRU can be seen on the same row. Ranking comes after four traces, not before.

The practice string throughout Lessons 02 and 03 is `2,3,2,1,5,2,4,5,3,2,5,2` with 3 frames (platform-authored practice, not from an exam here): FIFO 9, Clock 8, LRU 7, Optimal 6.

### 4.1 Virtual memory and demand paging

- **Understand:** a program can run while most of it is on disk.
- **Open with:**

  > عندك لعبة 40 GB وجهازك 16 GB RAM. واللعبة شغالة عادي! إزاي؟ لأنك دلوقتي في level واحد. باقي الـ levels على الـ disk ومحدش طلبها. الـ demand paging بيعمل كده بالظبط: مش هجيب page غير لما حد يحتاجها.

  Limit of the analogy: the game's designer chooses what to load; with demand paging the OS does it, page by page, and the program does not know.
- **Needs first:** page table and frames; link to the Chapter 8 paging lesson.
- **Explain in steps:** three pages needed out of ten → only three frames used → room for more processes → higher throughput. Derive the benefits; do not list them.
- **Exam patterns:** definition **[EXAM 2017 Q1.18, 2019F Q1.14]**, throughput and "larger than physical memory" **[2023 Q1.1, Q2.53]**, lazy swapper **[2017 Q1.19, 2024 Q1.30]**.
- **Checkpoint:** does dynamic loading (Chapter 8) already give this? **Partly.** There the programmer decides per routine; here the OS and hardware do it for every page.

### 4.2 One bit, three outcomes

- **Open with a conflict:** in Chapter 8 `i` meant "not yours". Here it can also mean "yours, but on disk". The hardware cannot tell them apart; the OS can.

  | Reference | Bit | Who decides | Result |
  | --- | --- | --- | --- |
  | Legal page, in RAM | `v` | MMU | normal access, no trap |
  | Legal page, on disk | `i` | trap, then the OS checks its internal table | bring the page in |
  | Page outside the process | `i` | trap, then the same check | abort |

- **Exam patterns:** **[EXAM 2023 Q1.2]** ("page fault if resident", false), **[2024 Q1.24]**. In 2024 the option "An exception is thrown" is close; page fault is the specific answer.
- **Checkpoint:** a process with 5 pages references page 7. Page fault service or abort? **It traps like a fault, then the OS aborts it.** *If "load page 7":* there is no page 7 on disk.

### 4.3 One page fault with real numbers

- **Worked example (authored):** page size 4096, the CPU executes `load 12388`, page 3 is on disk, frame 9 is free.

  | Step | What happens | Why |
  | --- | --- | --- |
  | 1 | 12388 = 3 × 4096 + 100, so p = 3, d = 100; entry 3 is `i` | the MMU cannot continue |
  | 2 | trap; registers and state are saved | the process must resume exactly here |
  | 3 | OS checks page 3: legal, on disk | otherwise abort |
  | 4 | takes frame 9, starts the disk read | the page needs a home |
  | 5 | **context switch**: another process runs for about 8 ms | the CPU would be idle |
  | 6 | disk interrupt; entry 3 becomes `9, v` | the mapping now exists |
  | 7 | the process returns to ready, then runs | it waits its turn |
  | 8 | `load 12388` is **restarted**: 9 × 4096 + 100 = 36964 | the first attempt never finished |

- **Edge cases:** one instruction can fault several times; an overlapping block move may have changed its source before the fault (slide 9.17).
- **Visual:** `DemandPagingFault`: use these numbers, show the CPU owner at each step, and ask for the next step first.
- **Exam patterns:** **[EXAM 2023 Q1.3, Q1.4]**.
- **Checkpoint:** after step 6, does execution continue at the *next* instruction? **No**, the same one restarts.

### 4.4 Demand-paging EAT

- **Open with:** one fault costs as much as 40,000 normal accesses. How often can we afford it?
- **Worked example (slide 9.21):** (1) same units: 8 ms = 8,000,000 ns. (2) 999 accesses of 1000 cost 200 ns: 199.8. (3) One costs 8,000,000: 8000. (4) Sum 8199.8 ns = 8.2 µs. (5) Divide by 200: about **41 times slower**; the lecture rounds to 40.
- **Reverse:** under 10% means EAT < 220. 200 + 7,999,800p < 220 → p < 0.0000025, about 1 in 400,000.
- **Independent:** ma = 100 ns, fault = 5 ms, p = 1/2000 → 99.95 + 2500 = **2599.95 ns**, about 26 times slower.
- **Two formulas, one idea.** Put them side by side after both are known:

  | | TLB (Ch 8) | Demand paging |
  | --- | --- | --- |
  | Rare event | translation not cached | page not in RAM |
  | Extra cost | one RAM access, ns | disk service, ms |
  | Weight given | hit ratio α | fault rate p |

- **Exam patterns:** meaning only **[EXAM 2023 Q1.5, 2024 Q1.32]**. **No paper asks for the calculation.** It is **[COURSE]**.
- **Mistakes:** mixing ms and ns; using p as a percentage; adding ma to the fault twice.
- **Checkpoint:** p doubles from 0.001 to 0.002. Does EAT double? **Almost:** 16,199.6 ns, because the fault term dominates.

### 4.5 Copy-on-write

- **Open with:** `fork()` copies a 100-page parent, then the child calls `exec()` and throws the copy away.
- **Worked example (authored):** parent has 100 pages. Without COW: 200 frames after `fork`. With COW: 100. The child writes to pages 4 and 9, and to page 4 again: two copies, **102 frames**. The second write to page 4 copies nothing. If the parent then writes to page 4, there is no copy either, since the page is no longer shared **[GENERAL]**.
- **Zero-fill:** frames in the pool are cleared *before* a process asks, so no old data leaks and no time is lost during the fault.
- **Exam patterns:** **[EXAM 2024 Q1.25, Q1.36]**; timing word **[2023 Q1.6]**.
- **Checkpoint:** the child only reads all 100 pages. How many copies? **Zero.**

### 4.6 Tracing page replacement (the core skill)

- **Understand:** all algorithms share one procedure; only the victim rule changes.
- **Open with:**

  > معاك 3 أماكن بس على المكتب و7 كتب محتاجهم ورا بعض. كل ما تحتاج كتاب مش موجود لازم تقوم تجيبه وترجّع واحد. هترجّع أنهي؟ اللي جه الأول؟ اللي بقالك كتير ما فتحتوش؟ ولا اللي مش هتحتاجه تاني خالص؟

  The three questions are FIFO, LRU and Optimal. Limit: you can guess your next book; the OS cannot, so Optimal is only a measure.
- **Method:** (1) write the string across the top and one row per frame. (2) Page present? Mark `hit` and copy the column. (3) Absent with an empty frame? Mark `F`, no victim. (4) Absent and full? Choose the victim, mark `F` and write who left. (5) Count `F`; replacements are the `F` marks with a victim. (6) Check: hits + faults = length of the string.
- **How to find the victim:**
  - *FIFO:* the page that **entered** first. A hit changes nothing.
  - *LRU:* look **left** from the current reference; the resident page whose last use is farthest away leaves. A hit makes a page recent.
  - *Optimal:* look **right**; the resident page whose next use is farthest, or that never returns, leaves. If two never return, either choice gives the same count.
- **Worked example [EXAM 2015 Q8, 2017 Q8, 2019S Q8, official key]**, 3 empty frames. Each cell lists frames 1, 2, 3.

  | # | Ref | FIFO | LRU | OPT |
  | --- | --- | --- | --- | --- |
  | 1 | 7 | 7 – – **F** | 7 – – **F** | 7 – – **F** |
  | 2 | 0 | 7 0 – **F** | 7 0 – **F** | 7 0 – **F** |
  | 3 | 1 | 7 0 1 **F** | 7 0 1 **F** | 7 0 1 **F** |
  | 4 | 2 | 2 0 1 **F**, out 7 | 2 0 1 **F**, out 7 | 2 0 1 **F**, out 7 |
  | 5 | 0 | 2 0 1 hit | 2 0 1 hit | 2 0 1 hit |
  | 6 | 3 | 2 3 1 **F**, out 0 | 2 0 3 **F**, out 1 | 2 0 3 **F**, out 1 |
  | 7 | 0 | 2 3 0 **F**, out 1 | 2 0 3 hit | 2 0 3 hit |
  | 8 | 4 | 4 3 0 **F**, out 2 | 4 0 3 **F**, out 2 | 2 4 3 **F**, out 0 |
  | 9 | 2 | 4 2 0 **F**, out 3 | 4 0 2 **F**, out 3 | 2 4 3 hit |
  | 10 | 3 | 4 2 3 **F**, out 0 | 4 3 2 **F**, out 0 | 2 4 3 hit |
  | 11 | 0 | 0 2 3 **F**, out 4 | 0 3 2 **F**, out 4 | 2 0 3 **F**, out 4 |
  | 12 | 3 | 0 2 3 hit | 0 3 2 hit | 2 0 3 hit |
  | 13 | 2 | 0 2 3 hit | 0 3 2 hit | 2 0 3 hit |
  | 14 | 1 | 0 1 3 **F**, out 2 | 1 3 2 **F**, out 0 | 2 0 1 **F**, out 3 |
  | 15 | 2 | 0 1 2 **F**, out 3 | 1 3 2 hit | 2 0 1 hit |
  | 16 | 0 | 0 1 2 hit | 1 0 2 **F**, out 3 | 2 0 1 hit |
  | 17 | 1 | 0 1 2 hit | 1 0 2 hit | 2 0 1 hit |
  | 18 | 7 | 7 1 2 **F**, out 0 | 1 0 7 **F**, out 2 | 7 0 1 **F**, out 2 |
  | 19 | 0 | 7 0 2 **F**, out 1 | 1 0 7 hit | 7 0 1 hit |
  | 20 | 1 | 7 0 1 **F**, out 2 | 1 0 7 hit | 7 0 1 hit |
  | | **Total** | **15 faults, 12 replacements** | **12 faults, 9 replacements** | **9 faults, 6 replacements** |

  Teach step 6 first: 3 must replace something. FIFO removes 0, which is needed at the very next reference. LRU keeps 0 because step 5 used it, so step 7 is a hit. This is the first place where the two algorithms separate.
  Check: 15 + 5 = 20, 12 + 8 = 20, 9 + 11 = 20.
- **Faded example [EXAM 2019F Q8, official key]:** 4 frames; give the first eight LRU columns and leave the rest. Answers: 14/10, 10/6, 8/4.
- **Independent (authored):** `2,3,2,1,5,2,4,5,3,2,5,2`, 3 frames: FIFO 9 faults and 6 replacements; LRU 7 and 4; Optimal 6 and 3.
- **Vary one thing:** the same string with 4 frames: 6, 6 and 5 faults.
- **Exam patterns:** 8 of 9 papers (section 6). Replacements instead of faults in **[2019F Q8, 2020 Q3.73 and Q3.75, 2023 Q3.69]**.
- **Mistakes:** moving a page in FIFO after a hit; forgetting that a hit updates LRU; counting only replacements; starting Optimal's search from the beginning of the string.
- **Checkpoint:** frames hold 2, 0, 1 after `7,0,1,2,0` and page 3 arrives. Who leaves under LRU? **1**, last used at step 3; 0 was used at step 5, 2 at step 4. *If 0:* you used arrival order, which is FIFO.

### 4.7 Belady's anomaly and what the ranking means

- **Worked pair [EXAM 2020 Q3.72, Q3.75]:** string `1,2,3,4,1,2,5,1,2,3,4,5`. With 3 frames, 1 and 2 are still resident when they return after 5: 9 faults. With 4 frames, loading 5 removes 1, loading 1 removes 2, and each page leaves just before it is needed: 10 faults.
- **Why LRU cannot do this:** the 3 most recent pages are always among the 4 most recent. Anything 3 frames hold, 4 frames hold too. That is all "stack algorithm" means. FIFO has no such guarantee.
- **Correct the over-generalisation:** on this same string with 3 frames, LRU has 10 faults and FIFO 9. For 2018 Q9 write Optimal, LRU, Second-Chance, FIFO, because the question asks for the usual ranking. For a given string, trace it.
- **Exam patterns:** **[EXAM 2018 Q9, 2020 Q1.20, 2023 Q2.56, 2024 Q1.26]**.
- **Checkpoint:** "FIFO always gets worse with more frames." True? **False.** It *can*. With 5 frames this string gives 5 faults.

### 4.8 Dirty bit

- **Open with:** the victim has to leave. Do we write it to disk first?
- **Example (authored):** a transfer takes 8 ms. Clean victim: 8 ms (read only). Dirty: 16 ms (write, then read). If 25% of victims are dirty, the average is 0.75 × 8 + 0.25 × 16 = **10 ms** instead of 16.
- **Exam patterns:** **[EXAM 2023 Q1.7, Q2.54]**. **Checkpoint:** a code page is chosen as victim. Write it back? **No**, it was never modified.

### 4.9 Implementing LRU, then Second-Chance

- **LRU cost first:** with a counter, every access writes a time and every fault searches the whole table. With a stack, show `2,1,0,7,4`, reference 7 → `7,2,1,0,4`: no search, the victim is at the bottom, but up to 6 pointers change on every access.
- **Open Second-Chance with:**

  > مش قادرين نسجل وقت كل access. طب نسجل معلومة واحدة بس: الـ page دي اتلمست من آخر مرة عدّينا عليها ولا لأ؟ bit واحدة. ولو اتلمست، نديها فرصة تانية.

- **Worked example,** the practice string, 3 frames, new pages load with bit 1 (state this). Superscripts are reference bits.

  | # | Ref | Hand action | Frames after | Hand |
  | --- | --- | --- | --- | --- |
  | 1–4 | 2, 3, 2, 1 | fill; step 3 is a hit | 2¹ 3¹ 1¹ | F1 |
  | 5 | 5 | all bits 1: clear all, return to F1, remove 2 | 5¹ 3⁰ 1⁰ | F2 |
  | 6 | 2 | 3 has 0: remove | 5¹ 2¹ 1⁰ | F3 |
  | 7 | 4 | 1 has 0: remove | 5¹ 2¹ 4¹ | F1 |
  | 8 | 5 | hit | 5¹ 2¹ 4¹ | F1 |
  | 9 | 3 | all 1: clear all, remove 5 | 3¹ 2⁰ 4⁰ | F2 |
  | 10 | 2 | hit, bit becomes 1 | 3¹ 2¹ 4⁰ | F2 |
  | 11 | 5 | 2 has 1: **clear and keep**; 4 has 0: remove | 3¹ 2⁰ 5¹ | F1 |
  | 12 | 2 | hit | 3¹ 2¹ 5¹ | F1 |

  Total **8 faults**. At step 11 FIFO removes 2 and faults on it at step 12; the second chance saved it. Steps 5 and 9 show the other case: when all bits are 1, Clock behaves like FIFO.
- **Enhanced:** ask two questions in order. Used recently? Then: modified? Victim among P1(1,1), P2(1,0), P3(0,1), P4(0,0) is P4. Change P4 to (1,0): the victim becomes **P3** (0,1), even though it must be written, because not being used matters more.
- **Visual:** `ClockSecondChance` must load the new page, advance the hand and accept a string.
- **Exam patterns:** **[EXAM 2023 Q1.9, 2024 Q1.28, Q1.34, Q1.35]**. As printed, Q1.35 lists both "Clock" and "Second chance".
- **Mistakes:** clearing the bit *and* removing the page; not moving the hand; reading `(0,1)` as (modify, reference).
- **Checkpoint:** the hand is on a page with bit 1. Is it replaced now? **No**: bit to 0, page stays, hand moves.

### 4.10 Counting and buffering (minor, grouped)

One line and one example each. LFU: counts 9, 2, 5 → remove 2; its flaw is start-up pages with high old counts. MFU → remove 9. Buffering: three habits, each tied to the delay it avoids. **[COURSE]**; not found in the papers.

### 4.11 Frame allocation

- **Minimum:** IBM 370 `SS MOVE` needs 6 pages at once. Give it 5: each time the sixth arrives, one of the others leaves, so the instruction restarts forever.
- **Method:** (1) S = Σ sᵢ; (2) exact share; (3) round down; (4) give spare frames to the largest fractions; (5) check the total and the minimum.
- **Worked example [EXAM 2024 Q1.37]:** S = 245; 15.67 and 112.33; floors 15 + 112 = 127; one spare goes to .67 → **16 and 112**, total 128. Elimination check: the other three options add up to 131, 130 and 130.
- **Independent (authored):** m = 100, sizes 40, 60, 150 → 16, 24, 60. Then m = 36, sizes 10 and 70 → 4.5 and 31.5. Rounding both up gives 37, which is impossible; a tie needs a stated rule.
- **"Fixed" is not "equal":** **[EXAM 2023 Q1.10]** prints "a fixed frame allocation algorithm will allocate 20". The expected answer is true, assuming equal allocation; proportional is fixed as well.
- **Global or local:** P1 faults, holds F1–F3, and P2 holds F4–F6. Local: the victim is in F1–F3. Global: it may be F4, so P2 slows down without doing anything wrong. **[EXAM 2018 Q1.16, 2019F Q1.15, 2023 Q2.50, 2024 Q1.33]**.
- **Checkpoint:** two processes with equal sizes. Do equal and proportional differ? **No.**

### 4.12 Thrashing, working set and PFF

- **Open with:**

  > الـ CPU فاضي بنسبة 85%. تلقائيًا هتقول: ندخّل processes أكتر نشغّله. بس لو سبب إنه فاضي إن الكل مستني الـ disk؟ كل process جديدة هتاخد frames من ناس أصلًا مش مكفّيها. الدنيا هتقف أكتر.

- **Decision table:**

  | CPU use | Paging disk | Diagnosis | Action |
  | --- | --- | --- | --- |
  | 15% | 97% | thrashing | suspend a process |
  | 15% | 3% | not enough work | add a process |
  | 88% | 5% | healthy | leave it |

- **Working set, worked:** slide 9.56 string, Δ = 10. At t1 the window `2 6 1 5 7 7 7 7 5 1` gives {1, 2, 5, 6, 7}, size 5. At t2 the last ten references give {3, 4}, size 2. Count distinct pages, not references.
- **Independent (authored):** `1,2,1,3,4,4,3,4`. Δ = 4 → {3, 4}; Δ = 6 → {1, 3, 4}.
- **Demand:** sizes 12, 20, 15; D = 47, m = 40 → thrashing. Suspend the first process: 35 fits. This is the smallest change that works.
- **PFF:** no window is needed; watch the rate. Above the upper bound add a frame, below the lower bound take one. If no frame is free, suspend a process.
- **Essay [EXAM 2017 Q7, 6 marks]:** *cause* (Σ localities > frames) → *detect* (low CPU **with** high paging, or D > m, or PFF) → *eliminate* (reduce multiprogramming). Low CPU use alone is not detection.
- **Exam patterns:** **[EXAM 2017 Q1.20 and Q7, 2019F Q1.16, 2020 Q2.60, 2023 Q1.11 and Q2.52, 2024 Q1.31]**; working set **[2023 Q2.57, 2024 Q1.27]**.
- **Mistakes:** "local replacement cures thrashing" (it limits the spread); "more frames than needed causes thrashing"; confusing it with swapping.
- **Checkpoint:** CPU 20%, paging disk 95%. Will a faster CPU help? **No**, the wait is for the disk and frames.

## 5. Improvement tasks

| ID | Priority | Problem | Solution | Benefit | Files | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| OS9-01 | Critical | A reversed thrashing essay is graded correct (E3). | Split into cause, detection and elimination with `partId`; `forbid` "has/caused by enough frames" patterns; require a detection signal, not the word "detect". Add the failing answer as a test. | Stops rewarding the opposite of the concept. | `data/chapter9/questions.ts:1544`; `lib/grading.test.ts` | OS8-01 |
| OS9-02 | Critical | "LRU much better, FIFO highest" is taught as a law (E1). | Say "usually"; add the counterexample from 4.7; caption the ranking tables "expected ranking". | Student trusts the trace over the slogan. | `s2-replacement-core.ts:117,137`; `s3-lru-approx.ts:18,78,140`; `cheatsheet.ts:66–79`; `index.ts:39` | none |
| OS9-03 | High | The most-tested skill has no taught method. | Implement 4.6 with three full traces, a faded one and an independent one, using the `trace` block. | Unseen strings in 8 of 9 papers. | `s2-replacement-core.ts:101–157` | C-01, C-02 |
| OS9-04 | High | The valid bit silently changes meaning. | Add the 4.2 table and a link in both chapters. | Separates abort from fault. | `s1-demand-paging.ts:75–81`; `chapter8/sections/s4-paging.ts:136` | C-07 |
| OS9-05 | High | Exam options changed without a mark. | Restore printed text for the seven items not in the ledger; show C-08 notes on the others. Set 2024 Q1.26 and Q1.35 to accept or explain both valid options. Update the ledger. | Honest practice. | `questions.ts:154,445,959,987,1015,1043,1207,1329,1410`; `exams.ts` | C-08 |
| OS9-06 | High | The replacement lab shows the answer first. | Add predict mode: click the victim, then reveal the reason. Hide totals until the end. | Practice becomes active. | `PageReplacementLab.tsx` | C-06 |
| OS9-07 | High | Allocation can total more than m (E2). | Largest-remainder rounding in the helper, a tie rule and tests for (36: 10, 70) and (10: 1, 1, 2); teach 4.11. | Correct shares. | `lib/memory.ts:381–386`; `lib/memory.test.ts`; `FrameAllocationLab.tsx`; `s4-frame-allocation.ts:71–91` | none |
| OS9-08 | High | Fault handling has no concrete case. | Implement 4.3 in text and lab with the same numbers. | Ordering and restart are understood. | `s1-demand-paging.ts:82–109`; `DemandPagingFault.tsx` | OS9-04 |
| OS9-09 | High | Second-Chance is a rule without a trace. | Implement 4.9; make the lab load, advance and accept a string (the simulator already supports `clock`). | Shows why the bit helps. | `s3-lru-approx.ts:30–67`; `ClockSecondChance.tsx:55–74` | OS9-03 |
| OS9-10 | Medium | EAT steps and the contrast with TLB EAT are missing. | Implement 4.4. | Prevents mixing two formulas. | `s1-demand-paging.ts:145–172` | OS8-16 |
| OS9-11 | Medium | Working set and D > m have no worked numbers. | Implement 4.12; print the two window examples in the lesson. | Student can decide and act. | `s5-thrashing.ts:78–131`; `ThrashingWorkingSet.tsx` | OS9-03 |
| OS9-12 | Medium | COW and the dirty bit lack counts. | Implement 4.5 and 4.8; move the dirty bit after the traces. | Measurable benefit. | `s1:174–206`; `s2:30–82` | OS9-03 |
| OS9-13 | Medium | Undefined terms: overlays, stack algorithm, inclusion property, indirection. | Define in one line or remove; use 4.7 for "stack algorithm". | No unexplained words. | `s1:47`; `s2:137`; `s3:86,97`; `s4:46` | none |
| OS9-14 | Medium | No per-option feedback; provenance not visible. | Write `optionNotes`; show "official key" or "derived" on the question. | Wrong choices teach. | `questions.ts`; `components/quiz/QuestionMeta.tsx:23` | none |
| OS9-15 | Medium | Arabic is formal and drops points. | Rewrite in Egyptian; restore points at `s3:47` and `s4:78`; use *locality* instead of «محلية» and *Optimal* instead of «المثلى». | Equal content in both modes. | all sections; `cheatsheet.ts:74` | after content tasks |
| OS9-16 | Low | Conventions and exaggerations. | State the `ref = 1` convention; soften `s5:25`; add prerequisites and realistic times; consider the 2022 midterm item. | Clarity. | sections; `exams.ts` | C-07 |

## 6. Exam strategy

Counts are out of 9 distinct papers.

| Pattern | Evidence | Type | Traps and variations | Teach and practise |
| --- | --- | --- | --- | --- |
| Count faults or replacements | 2015 Q8, 2016 Q9, 2017 Q8, 2019S Q8, 2019F Q8, 2020 Q3.72–75, 2023 Q3.68–70, 2024 Q2.3b: **8 papers**, every one except 2018 | Trace | Frames 3, 4 or 5; order of algorithms changes; "replacements" in 2019F, 2020 and 2023 | 4.6 method; underline the requested word first. |
| Thrashing | 2017, 2019F, 2020, 2023, 2024: 5 papers | Conceptual, one essay | "Increases CPU"; "more frames than it needs"; swapping | Decision table, then the three-part essay. |
| Belady's anomaly | 2018 Q9, 2020 Q1.20, 2023 Q2.56, 2024 Q1.26: 4 | Conceptual | "Can" or "always"; Clock as an option | Two-trace pair. |
| Global or local | 2018 Q1.16, 2019F Q1.15, 2023 Q2.50, 2024 Q1.33: 4 | Conceptual | Definitions swapped | Six-frame picture. |
| Second-Chance family | 2018 Q9, 2023 Q1.9, 2024 Q1.28, Q1.34, Q1.35: 3 | Conceptual | Clear and remove; Enhanced against plain | One full clock trace. |
| Demand paging and faults | 2017 Q1.19, 2023 Q1.2–Q1.5 and Q2.55, 2024 Q1.24, Q1.29, Q1.30, Q1.32: 3 | Conceptual | "Resident"; "no context switch" | Numbered fault, eight steps. |
| Virtual memory purpose | 2017 Q1.18, 2019F Q1.14, 2023 Q1.1 and Q2.53: 3 | Conceptual | Fragmentation given as the main advantage | Program that does not fit. |
| Copy-on-write, zero-fill | 2023 Q1.6, 2024 Q1.25, Q1.36: 2 | Conceptual | "while" or "before"; sharing with or without "until a write" | Frame count. |
| Frame allocation | 2023 Q1.8, Q1.10, 2024 Q1.37: 2 | Conceptual, one calculation | Options that do not add up to m | Rounding method and sum check. |
| Working set | 2023 Q2.57, 2024 Q1.27: 2 | Conceptual | Future, past or possible pages | Compute one window. |

**Conceptual or calculation.** Tracing is the only repeated calculation. Proportional allocation appeared once. EAT, working-set size and D > m were never calculated in these papers: teach them as **[COURSE]**, not as expected questions.

**Recommendation, not evidence.** Practise with 3, 4 and 5 frames and with letters as well as digits, because all of these have been used. Do not predict which string will appear.

## 7. Learning experience

| Interaction | Question answered | States and inputs | Feedback | Build |
| --- | --- | --- | --- | --- |
| Victim picker | Who leaves, and why? | String, frame count, algorithm, current step; the student clicks a frame or "hit" | Shows entry times (FIFO), last use (LRU) or next use (OPT). A wrong choice is named: "That is the FIFO victim" | Extend `PageReplacementLab` |
| Belady pair | When does the extra frame hurt? | Two synchronised traces with 3 and 4 frames | Marks the first column where 3 frames hit and 4 frames miss (step 8) | Same component, new view |
| Clock on a string | What does the bit save? | Practice string, hand, bits, next action | "Cleared and kept" or "Removed, bit was 0"; compares with FIFO at step 11 | Extend `ClockSecondChance` |
| Fault walkthrough | What happens next, and who has the CPU? | Eight steps from 4.3 | Reason for the right step and why the chosen one cannot come yet | Extend `DemandPagingFault` |
| Working-set budget | Do the working sets fit? | Δ, three processes, m, suspend buttons | D against m; tells when a larger process was suspended than needed | Extend `ThrashingWorkingSet` |
| Share calculator | Do the shares add up to m? | m, sizes, "give the spare frame to…" | Rejects totals that differ from m | Extend `FrameAllocationLab` |

`DemandEatLab` is fine; add only the reverse question. No new component is required beyond C-01, C-02, C-06 and C-08.

## 8. Completion criteria

- The reversed essay in E3 fails, and the full answer in `chapter9.test.ts` still passes.
- No text claims that one algorithm always beats another, except that no algorithm beats Optimal.
- Allocation shares add up to m for every slider position (property test).
- Every exam option matches its scan or carries a visible correction note.
- FIFO, LRU, Optimal and Clock each have one full written trace generated by, or tested against, `simulatePageReplacement`.
- The victim is chosen by the student before the lab reveals it.
- Two new students trace question 1 below with at most one wrong total, and an Egyptian speaker has read the Arabic aloud.

**Exit questions (unseen, platform-authored)**

1. `A,B,C,A,D,B,A,E,C,A,B,D`, 3 empty frames. Give faults and replacements. *FIFO 9/6; LRU 9/6; Optimal 7/4. FIFO and LRU tie here, which is allowed.*
2. Repeat question 1 with 4 frames. Does FIFO show Belady's anomaly on this string? *FIFO 7/3; LRU 7/3; Optimal 6/2. No, FIFO faults fell from 9 to 7.*
3. Page size 4096; page 2 is legal and on disk; frame 5 is free. The CPU runs `load 8200`. Give the outcome and the final physical address. *Page fault, then restart; 8200 = 2 × 4096 + 8, so 5 × 4096 + 8 = 20488.*
4. ma = 100 ns, fault = 5 ms. What is the largest p for a slowdown of at most 10%? *10 / 4,999,900, about 1 in 500,000.*
5. A parent has 60 pages. After a COW `fork`, the child writes to pages 1, 2, 2 and 7. How many frames are in use? *63.*
6. m = 10 and sizes 1, 1, 2. Exact shares? Why does normal rounding fail? *2.5, 2.5, 5; rounding gives 3 + 3 + 5 = 11 > 10.*
7. Working-set sizes 14, 9, 22 and m = 40. Is there thrashing? Which one process should be suspended, and why? *D = 45 > 40, yes. Suspending the 9-frame process gives 36, which fits with the smallest loss.*
8. CPU use is 12% and the paging disk is 96% busy. A classmate suggests adding processes. Reply in two sentences. *The CPU is idle because processes wait for page transfers. More processes leave fewer frames each; suspend one instead.*
