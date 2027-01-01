# Operating Systems: Exam Evidence

What the 11 exam PDFs are, what each question tests, and how far the site's claims about them can be trusted. Chapter plans should cite this file for **[EXAM]** statements.

**Short answer.** 11 PDFs contain **9 different finals**. Two PDFs are copies: `11- Final (No Date)` is Final 2023 with student answers, and `4- Final 2018` and `7- Final (No Date)` are the same paper. Only the two 2019 papers carry typed answers. Every paper totals 60 marks. The site's counts of "10 audited papers" and "458 items" include the 2023 paper twice; the non-duplicated figure under the site's own convention is **384 items**.

**Update, 2027-01-01.** A tenth final, **Final 2025** (Fall 2025/2026), was added to the site from seven phone photos (pages 2–8 of 8): 48 items worth 60 marks, transcribed in `sources/3rd-year/os/final_2025.md`. The paper prints the number Q3 twice and has no Q4; the site calls the two questions Q3a and Q3b. The site's totals are now 11 papers and 506 items (432 without the 2023 copy). The counts and patterns below still describe the first nine finals only. Final 2025 repeats two of those patterns: page-replacement tracing (Q3b, the 2015 string) and a scheduling calculation with RR (Q5).

## 1. How this was checked

- **All scans were viewed at page level** for the nine scanned PDFs (2015, 2016, 2017, both 2018 copies, 2020, 2023, its annotated copy, 2024). For the two 2019 files the extracted text was read in full, and the Fall pages were also viewed.
- **Wording comparison, item by item:** 2024, 2023, 2020 and 2018, every question, all chapters. For 2015, 2016, 2017 and both 2019 papers, stems were read beside the site's text at a lighter level; small wording differences there may remain.
- **Chapter mapping:** taken from the site's data, then checked against the printed questions. Every printed question has exactly one owning chapter.
- **Calculations:** scheduling results recomputed for every paper. Page faults were recomputed for all eight tracing questions; results agree with the site and with the typed 2019 answers.
- **Not checked:** the originals of the 2021 and 2022 midterms. Only transcripts exist (`sources/3rd-year/os/midterm_2021.md`, `midterm_2022.md`); they are not finals and are not counted here.

## 2. Inventory of the 11 PDFs

| # | PDF | What it is | Printed date | Pages in PDF | Duplicate? | Answers |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `1- Final 2015.pdf` | Final, Fall 2014/2015, CS241, Dr. Khaled Wassif | 15 January 2015 | 6 | No | Student ticks, crosses and short notes in Q1 only; ambiguous, not a key |
| 2 | `2- Final 2016.pdf` | Final, Fall 2015/2016, CS241 | 20 January 2016 | 7 | No | Student marks on part of Q1, notes on Q8; at least two marks are wrong (Q1.18, Q1.19) |
| 3 | `3- Final 2017.pdf` | Final, Fall 2016/2017, CS241 | 18 January 2017 | 7 (paper says 8) | No | Student marks in Q1, notes in Q2; some wrong (Q1.9, Q1.15, Q1.18) |
| 4 | `4- Final 2018 - with Answers.pdf` | Final, pages 2–7 of 8; cover missing | **None visible** | 6 | Same paper as 7 | Student handwriting with red corrections; not official |
| 5 | `5- Final 2019 (Spring).pdf` | Final, Spring 2018/2019, BCS241, Bioinformatics program | 19 May 2019 | 8 | No | Typed answers for all questions |
| 6 | `6-Final 2019 (Fall) (1).pdf` | Final, Fall 2018/2019, CS241 | 20 January 2019 | 8 | No | Typed answers for all questions except Q7 |
| 7 | `7- Final (No Date) (1).pdf` | Clean copy of 4 | None visible | 6 | **Duplicate of 4** | None |
| 8 | `8- Final 2020 (1).pdf` | Final, photographed; first and last pages missing | **None visible** | 8 | No | None |
| 9 | `9- Final 2023.pdf` | Final, Fall 2023/2024, CS341 / SCS241 | 8 January 2024 | 8 | No | None |
| 10 | `10- Final 2024 (2).pdf` | Final, Fall 2024/2025, CS341 / SCS241 | 9 January 2025 | 10 | No | None. Q1.51 option (b) is printed underlined |
| 11 | `11- Final (No Date) (1).pdf` | Final 2023, pages 2–8 of 8 | None visible | 7 | **Duplicate of 9** | Student handwriting with red corrections; not official |

**Two dates rest on file names.** Nothing visible in PDFs 4, 7 or 8 prints "2018" or "2020". The PDF title of 4 is "Final 2018" but the title of 7, the same paper, is "Midterm 2019". The paper is worth 60 marks and has the structure of the finals, so it is treated as a final. Label these years "date from file name".

**Why the 2019 answers are treated as official.** They are typed and highlighted inside the exam document itself, and the PDF metadata names the author as "Wassif". No page says "model answer", so the exact status is "typed answers in the instructor's document".

**Student answers that are wrong or incomplete, so must never be used as a key.** Annotated 2023: Q1.6, Q2.46 and Q3.69 were first answered wrongly and corrected in red; Q3.63 circles 10.25 beside the note "9.75 is the correct answer". Annotated 2018: Q1.13 first said "multi level queue"; Q1.12 says "ready state / terminated state"; Q9 marks Belady's anomaly for FIFO only.

## 3. Chapter by paper

Each cell is *items / marks*. Items follow the site's splitting. Marks are printed per question. Where one printed total covers several items, it is divided equally: this is an **estimate**, not a printed value (for example 30 marks over 60 items in 2024 Q1 is 0.5 each; 2024 Q2.2 is 10 over three drawings).

| Paper | Ch 1 | Ch 2 | Ch 3 | Ch 5 | Ch 6 | Ch 8 | Ch 9 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2015 | 8 / 10 | 4 / 5 | 4 / 6.5 | 4 / 11.5 | 4 / 10.5 | 5 / 7.5 | 1 / 9 | 30 / 60 |
| 2016 | 12 / 12.5 | 4 / 4 | 6 / 7.5 | 2 / 7.5 | 3 / 13.5 | 1 / 9 | 1 / 6 | 29 / 60 |
| 2017 | 2 / 1 | 3 / 6 | 4 / 6.5 | 4 / 11.5 | 4 / 10.5 | 5 / 8 | 5 / 16.5 | 27 / 60 |
| 2018 | 8 / 8.5 | 2 / 1 | 4 / 12 | 1 / 6 | 7 / 19 | 3 / 7 | 2 / 6.5 | 27 / 60 |
| 2019 Fall | 6 / 10.5 | 2 / 6.5 | 3 / 9 | 2 / 10.5 | 3 / 9 | 3 / 7 | 4 / 7.5 | 23 / 60 |
| 2019 Spring | 7 / 5 | 5 / 10 | 4 / 6.5 | 4 / 10.5 | 4 / 10.5 | 6 / 11.5 | 1 / 6 | 31 / 60 |
| 2020 | 13 / 6.5 | 6 / 3 | 15 / 7.5 | 6 / 4 | 13 / 8.5 | 18 / 25.5 | 6 / 5 | 77 / 60 |
| 2023 | 4 / 2 | 6 / 8.5 | 6 / 3 | 6 / 3 | 13 / 10.5 | 18 / 19.5 | 21 / 13.5 | 74 / 60 |
| 2024 | 1 / 0.5 | 6 / 3 | 10 / 5 | 6 / 3 | 10 / 19 | 18 / 17.5 | 15 / 12 | 66 / 60 |
| **Nine papers** | **61 / 56.5** | **38 / 47** | **56 / 63.5** | **35 / 67.5** | **61 / 111** | **77 / 112.5** | **56 / 82** | **384 / 540** |

**What this supports.** Every chapter appears in all nine papers. Chapters 6 and 8 carry the most marks over the set. In the three latest papers Chapter 1 is worth 9 marks out of 180, and Chapters 8 and 9 together 93 out of 180. Nine papers over ten years describe the past; they are not a prediction.

**Mapping limits.** Some items belong to two chapters and are counted once: 2020 Q4 (paging, sharing and virtual memory, counted in 8), 2019 Fall Q1.7 and 2020 Q1.12 (CPU-bound mix, counted in 3 although the stem says "CPU scheduler"), 2018 Q1.9 and 2019 Fall Q1.1 (response time, counted in 1).

## 4. Patterns that can be cited

### Page-replacement tracing: 8 of 9 finals

Confirmed from the papers. The exception is Final 2018.

| Paper | Question | Frames | Asked | Marks |
| --- | --- | --- | --- | --- |
| 2015 | Q8 | 3 | LRU, FIFO, Optimal faults; 20 references | 9 |
| 2016 | Q9 | 5 | FIFO, Optimal, LRU faults; 20 references | 6 |
| 2017 | Q8 | 3 | FIFO, Optimal, LRU faults; same string as 2015 | 9 |
| 2018 | – | – | Q9 *ranks* LRU, FIFO, Optimal, Second-chance and asks about Belady; no string to trace | (6) |
| 2019 Fall | Q8 | 4 | FIFO, LRU, Optimal: faults **and** replacements | 6 |
| 2019 Spring | Q8 | 3 | LRU, FIFO, Optimal faults; same string as 2015 | 6 |
| 2020 | Q3.72–Q3.75 | 3 and 4 | FIFO, LRU, Optimal; faults and replacements mixed | 4 est. |
| 2023 | Q3.68–Q3.70 | 3 | LRU and Optimal faults, FIFO **replacements**; 22 references | 4.5 est. |
| 2024 | Q2.3b | 3 | LRU, FIFO, Optimal faults; same string as 2023 | 5 |

The 2023 and 2024 string is **not** the 2015 string. It has 22 references: `7,0,1,2,0,3,0,4,2,3,0,3,0,3,2,1,2,0,1,7,0,1`. The extra `0,3` does not change the results: 12, 15 and 9.

### Other repeated patterns

| Pattern | Finals | References |
| --- | --- | --- |
| CPU-scheduling calculation, always including RR | 9 of 9 | 2015 Q4, 2016 Q7, 2017 Q5, 2018 Q6, 2019 Spring Q6, 2019 Fall Q6, 2020 Q3.63–66, 2023 Q3.61–64, 2024 Q2.3a |
| Semaphore written question | 4 | 2015 Q6, 2017 Q4, 2019 Spring Q5, 2019 Fall Q5 |
| Semaphore misuse code, MCQ | 2 | 2020 Q3.61–62, 2024 Q1.57–58 |
| Address translation for contiguous, paging, segmentation | 3 | 2019 Fall Q7, 2023 Q5, 2024 Q2.2 |
| First, best, worst fit placement | 3 | 2017 Q6, 2019 Spring Q7, 2020 Q3.69–71 |
| Address bits or page size calculation | 3 | 2015 Q7, 2020 Q3.67–68, 2023 Q3.65–67 |
| Why paging protects, why segmentation shares | 2 | 2018 Q8, 2020 Q4 |
| Structures of operating systems, essay | 2 | 2019 Spring Q3, 2019 Fall Q3 |
| System calls, programs and parameter passing, essay | 2 | 2017 Q2, 2023 Q4 |
| Scheduling evaluation methods, essay | 2 | 2018 Q7, 2024 Q2.1 |

**Reused problems.** 2015 Q4 = 2017 Q5 = 2019 Spring Q6. 2015 Q8 = 2017 Q8 = 2019 Spring Q8, with parts reordered in 2017. 2017 Q6 = 2019 Spring Q7. Q1 of 2019 Spring repeats Q1 of 2015, with one word different. Count these as repeated papers, but as one problem to learn.

**Format change.** 2015 to 2019 use true/false or completion plus seven or eight written questions. 2020 and 2023 put 45 marks on the bubble sheet; 2024 puts 30 on it and 30 on written answers.

## 5. Question-by-question map

"Topic" is the site's short label for what the item tests, so for a false statement it gives the correct idea, not the printed stem. Marks per item, where not printed, follow the equal division in section 3. The annotated copy of 2023 and the clean copy of 2018 have the same questions and are not repeated.

### Final 2015

**Printed marks:** Q1 10 · Q2 5 · Q3 8 · Q4 9 · Q5 5 · Q6 10 · Q7 4 · Q8 9. Total 60.

| Q | Topic | Printed format | Ch |
| --- | --- | --- | --- |
| Q1.1 | OS as intermediary | T/F | 1 |
| Q1.2 | Bootstrap storage medium | T/F | 1 |
| Q1.3 | Secondary storage volatility | T/F | 1 |
| Q1.4 | Command-line interpreter as a user-facing OS service | T/F | 2 |
| Q1.5 | Multiple interrupts | T/F | 1 |
| Q1.6 | Purpose of the mode bit | T/F | 1 |
| Q1.7 | Layers interact downward using lower-layer services | T/F | 2 |
| Q1.8 | Time-slice / quantum expiration transfers a process off the CPU | T/F | 3 |
| Q1.9 | Program is passive; process is active | T/F | 3 |
| Q1.10 | Job queue holds all processes; ready queue holds only ready in-memory processes | T/F | 3 |
| Q1.11 | Throughput vs response time | T/F | 6 |
| Q1.12 | Preemptive scheduling can interrupt a running process | T/F | 6 |
| Q1.13 | Decreasing time quantum increases overhead and lowers efficiency | T/F | 6 |
| Q1.14 | Producer–consumer illustrates the need for synchronization | T/F | 5 |
| Q1.15 | Mutual exclusion is essential | T/F | 5 |
| Q1.16 | Peterson’s solution still uses busy waiting | T/F | 5 |
| Q1.17 | Caching copies to faster storage | T/F | 1 |
| Q1.18 | User program visibility | T/F | 8 |
| Q1.19 | Compaction fixes external, not internal | T/F | 8 |
| Q1.20 | Simplest memory-management approach | T/F | 8 |
| Q2 | Dual-mode as rudimentary protection | Essay | 1 |
| Q3a | Hardware interrupt vs software trap | Essay | 1 |
| Q3b | Distinguishing system calls from system programs | Essay | 2 |
| Q3c | Design policy vs design mechanism, timer example, and flexibility | Essay | 2 |
| Q3d | Internal vs external fragmentation | Essay | 8 |
| Q4 | 5-process arrival table: FCFS, Nonpreemptive SJF, SRTF, RR (q = 2) | Calculation | 6 |
| Q5 | Kernel actions during a context switch | Essay | 3 |
| Q6 | Critical-section problem, 3 requirements, and Dining Philosophers semaphore solution | Essay | 5 |
| Q7 | Logical & physical bits (8 pages × 1024 words, 32 frames) | Calculation | 8 |
| Q8 | 3-frame page faults on classic 20-reference string (LRU, FIFO, Optimal) | Calculation | 9 |

### Final 2016

**Printed marks:** Q1 10 · Q2 5 · Q3 5 (two parts, no split printed) · Q4 5 · Q5 5 · Q6 7 · Q7 8 · Q8 9 · Q9 6. Total 60.

| Q | Topic | Printed format | Ch |
| --- | --- | --- | --- |
| Q1.1 | OS vs hardware | T/F | 1 |
| Q1.2 | SMP vs AMP | T/F | 1 |
| Q1.3 | Handheld computers | T/F | 1 |
| Q1.4 | Concurrent execution | T/F | 1 |
| Q1.5 | Main memory as cache | T/F | 1 |
| Q1.6 | CPU data movement | T/F | 1 |
| Q1.7 | Multi-threaded program counters | T/F | 1 |
| Q1.8 | Process management activities | T/F | 1 |
| Q1.9 | Protection vs Security | T/F | 1 |
| Q1.10 | Virtualization definition | T/F | 1 |
| Q1.11 | Most users’ view of the OS is defined by system programs | T/F | 2 |
| Q1.12 | Information hiding via API and system-call interface | T/F | 2 |
| Q1.13 | Policy (what) vs Mechanism (how) | T/F | 2 |
| Q1.14 | Long-term scheduler (not short-term) controls the degree of multiprogramming | T/F | 3 |
| Q1.15 | Context-switch time is pure overhead | T/F | 3 |
| Q1.16 | Mailboxes belong to indirect communication | T/F | 3 |
| Q1.17 | Networked communication uses a pair of sockets | T/F | 3 |
| Q1.18 | Program is passive; process is active | T/F | 3 |
| Q1.19 | Decreasing time quantum increases overhead and lowers efficiency | T/F | 6 |
| Q1.20 | Peterson’s solution still uses busy waiting | T/F | 5 |
| Q2 | Purpose of interrupts & purposeful user traps | Essay | 1 |
| Q3a | SYSGEN configures and builds a hardware-specific kernel | Essay | 2 |
| Q3b | Access-time ranking | Ranking | 1 |
| Q4 | The five states of a process | Essay | 3 |
| Q5 | Advantage of different time-quantum sizes across levels | Essay | 6 |
| Q6 | Critical-section problem and 3-requirement proof of Peterson’s solution | Essay | 5 |
| Q7 | RR (q = 2) and Nonpreemptive SJF turnaround times with CS = 1 | Calculation | 6 |
| Q8 | Contiguous vs Pure Segmentation vs Pure Paging | Essay | 8 |
| Q9 | 5-frame page faults on 20-ref string (FIFO, Optimal, LRU) | Calculation | 9 |

### Final 2017

**Printed marks:** Q1 10 · Q2 5 · Q3 5 · Q4 10 · Q5 9 · Q6 6 · Q7 6 · Q8 9. Total 60.

| Q | Topic | Printed format | Ch |
| --- | --- | --- | --- |
| Q1.1 | Virtual machine abstraction | T/F | 1 |
| Q1.2 | Command interpreter implementation (in kernel vs special program) | T/F | 2 |
| Q1.3 | System programs range from thin interfaces to complex tools | T/F | 2 |
| Q1.4 | Objective of multiprogramming | T/F | 1 |
| Q1.5 | Short-term scheduler runs very frequently (milliseconds) | T/F | 3 |
| Q1.6 | Cooperating means affecting or being affected by other processes — not merely having children | T/F | 3 |
| Q1.7 | A communication link is required | T/F | 3 |
| Q1.8 | CPU–I/O burst cycle | T/F | 6 |
| Q1.9 | MLFQ allows moving between queues | T/F | 6 |
| Q1.10 | Waiting → ready is decision point #3 | T/F | 6 |
| Q1.11 | All three requirements — not just at least one — must be satisfied | T/F | 5 |
| Q1.12 | Mutex lock is an OS software tool, not special hardware support | T/F | 5 |
| Q1.13 | Every process must request permission before entering | T/F | 5 |
| Q1.14 | Definition of swapping | T/F | 8 |
| Q1.15 | Logical vs physical naming | T/F | 8 |
| Q1.16 | First-fit & Best-fit suffer external, not internal | T/F | 8 |
| Q1.17 | User view of memory | T/F | 8 |
| Q1.18 | Separation of logical memory from physical memory | T/F | 9 |
| Q1.19 | Lazy swapper never swaps unless page will be needed | T/F | 9 |
| Q1.20 | Opposite polarity trap: thrashing never increases CPU utilization | T/F | 9 |
| Q2 | Purpose of system calls and system programs; three parameter-passing methods | Essay | 2 |
| Q3 | Differences among short-term, medium-term, and long-term scheduling | Essay | 3 |
| Q4 | Semaphores without busy waiting + Readers–Writers problem & semaphore code | Essay | 5 |
| Q5 | 5-process arrival table: FCFS, Nonpreemptive SJF, SRTF, RR (q = 2) | Calculation | 6 |
| Q6 | First-fit, Best-fit, Worst-fit comparison calculation | Calculation | 8 |
| Q7 | Cause, detection, and elimination of thrashing | Essay | 9 |
| Q8 | 3-frame page faults on classic 20-reference string (LRU, FIFO, Optimal) | Calculation | 9 |

### Final 2018

**Printed marks:** Q1 8 · Q2 5 · Q3 5 · Q4 6 · Q5 6 · Q6 10 · Q7 8 · Q8 6 · Q9 6. Total 60.

| Q | Topic | Printed format | Ch |
| --- | --- | --- | --- |
| Q1.1 | The kernel | Fill | 1 |
| Q1.2 | Trap / exception | Fill | 1 |
| Q1.3 | Definition of caching | Fill | 1 |
| Q1.4 | Direct memory access | Fill | 1 |
| Q1.5 | Definition of a process | Fill | 1 |
| Q1.6 | Programs reach system calls through an API | Fill | 2 |
| Q1.7 | Definition of a context switch | Fill | 3 |
| Q1.8 | Shared memory as one of the two IPC models | Fill | 2 |
| Q1.9 | Response time in time-sharing | Fill | 1 |
| Q1.10 | Bootstrap program | Fill | 1 |
| Q1.11 | Convoy effect (fill-in) | Fill | 6 |
| Q1.12 | Running → ready on an interrupt | Fill | 3 |
| Q1.13 | Processes move between queues | Fill | 6 |
| Q1.14 | Paging suffers internal fragmentation | Fill | 8 |
| Q1.15 | User view of memory | Fill | 8 |
| Q1.16 | Naming local page replacement | Fill | 9 |
| Q2 | Dual-mode operation, privileged instructions, and protection | Essay | 1 |
| Q3 | Direct versus indirect communication | Essay | 3 |
| Q4 | Sockets, RPC, pipes and RMI | Essay | 3 |
| Q5 | An atomic instruction solving the critical section | Essay | 5 |
| Q6a | Four Gantt charts on one workload (Final 2018 Q6a) | Draw Gantt | 6 |
| Q6b | Turnaround time of each process, four algorithms | Calculation | 6 |
| Q6c | Waiting time of each process, four algorithms | Calculation | 6 |
| Q6d | Which algorithm minimizes the averages | Calculation | 6 |
| Q7 | Four evaluation methods with pros and cons | Essay | 6 |
| Q8 | Protection, power-of-2 page size, and reentrant sharing | Essay | 8 |
| Q9 | Ranking 4 algorithms by page-fault rate & Belady’s Anomaly membership | Ranking, no trace | 9 |

### Final 2019 Spring

**Printed marks:** Q1 10 · Q2 10 · Q3 5 · Q4 5 · Q5 9 · Q6 9 · Q7 6 · Q8 6. Total 60.

| Q | Topic | Printed format | Ch |
| --- | --- | --- | --- |
| Q1.1 | OS as intermediary | T/F | 1 |
| Q1.2 | Bootstrap storage medium | T/F | 1 |
| Q1.3 | Secondary storage volatility | T/F | 1 |
| Q1.4 | Command-line interpreter as a user-facing OS service | T/F | 2 |
| Q1.5 | Multiple interrupts | T/F | 1 |
| Q1.6 | Purpose of the mode bit | T/F | 1 |
| Q1.7 | Layers interact downward using lower-layer services | T/F | 2 |
| Q1.8 | Time-slice / quantum expiration transfers a process off the CPU | T/F | 3 |
| Q1.9 | Program is passive; process is active | T/F | 3 |
| Q1.10 | Job queue holds all processes; ready queue holds only ready in-memory processes | T/F | 3 |
| Q1.11 | Throughput vs response time | T/F | 6 |
| Q1.12 | Preemptive scheduling can interrupt a running process | T/F | 6 |
| Q1.13 | Decreasing time quantum increases overhead and lowers efficiency | T/F | 6 |
| Q1.14 | Producer–consumer illustrates the need for synchronization | T/F | 5 |
| Q1.15 | Mutual exclusion is essential | T/F | 5 |
| Q1.16 | Peterson’s solution still uses busy waiting | T/F | 5 |
| Q1.17 | Caching copies to faster storage | T/F | 1 |
| Q1.18 | User program visibility | T/F | 8 |
| Q1.19 | Compaction fixes external, not internal | T/F | 8 |
| Q1.20 | Simplest memory-management approach | T/F | 8 |
| Q2a | Hardware interrupt vs software trap | Essay | 1 |
| Q2b | Distinguishing system calls from system programs | Essay | 2 |
| Q2c | Design policy vs design mechanism, timer example, and flexibility | Essay | 2 |
| Q2d | Logical vs physical comparison | Essay | 8 |
| Q2e | Internal vs external fragmentation | Essay | 8 |
| Q3 | Five OS structures: Simple, Layered, Microkernels, Modules, Hybrid | Essay | 2 |
| Q4 | Kernel actions during a context switch | Essay | 3 |
| Q5 | Problems of using semaphores + Dining Philosophers semaphore solution | Essay | 5 |
| Q6 | 5-process arrival table: FCFS, Nonpreemptive SJF, SRTF, RR (q = 2) | Calculation | 6 |
| Q7 | First-fit, Best-fit, Worst-fit comparison calculation | Calculation | 8 |
| Q8 | 3-frame page faults on classic 20-reference string (LRU, FIFO, Optimal) | Calculation | 9 |

### Final 2019 Fall

**Printed marks:** Q1 8 · Q2 8 · Q3 6 · Q4 8 · Q5 10 · Q6 8 · Q7 6 · Q8 6. Total 60.

| Q | Topic | Printed format | Ch |
| --- | --- | --- | --- |
| Q1.1 | Response time in time-sharing | T/F | 1 |
| Q1.2 | Privileged instructions | T/F | 1 |
| Q1.3 | Data placement across hierarchy tiers | T/F | 1 |
| Q1.4 | Bootstrap job | T/F | 1 |
| Q1.5 | Three general parameter-passing methods | T/F | 2 |
| Q1.6 | VM implementation challenge | T/F | 1 |
| Q1.7 | A good mix, not a preference for CPU-bound work | T/F | 3 |
| Q1.8 | Cooperating means affecting or being affected by other processes — not merely having children | T/F | 3 |
| Q1.9 | Convoy effect belongs to FCFS, not SRTF | T/F | 6 |
| Q1.10 | MLFQ allows moving between queues | T/F | 6 |
| Q1.11 | Every process must request permission before entering | T/F | 5 |
| Q1.12 | First-fit & Best-fit suffer external, not internal | T/F | 8 |
| Q1.13 | User view of memory | T/F | 8 |
| Q1.14 | Separation of logical memory from physical memory | T/F | 9 |
| Q1.15 | Local replacement restricts victim selection to own frames | T/F | 9 |
| Q1.16 | Thrashing decreases CPU utilization as multiprogramming rises | T/F | 9 |
| Q2 | Multiprocessors vs Multicore | Essay | 1 |
| Q3 | Five OS structures: Simple, Layered, Microkernels, Modules, Hybrid | Essay | 2 |
| Q4 | Execution options, resource-sharing options, parent abort reasons, and cascading termination | Essay | 3 |
| Q5 | Semaphore types, waiting-queue struct & wait/signal code, and semaphore problems | Essay | 5 |
| Q6 | 5 processes arriving at t = 0 in order P3, P5, P1, P4, P2 (FCFS, SJF, Priority, RR q = 2) | Calculation | 6 |
| Q7 | Worked logical-to-physical examples across all 3 schemes | Essay | 8 |
| Q8 | 4-frame faults AND replacements on 20-ref string (FIFO, LRU, Optimal) | Calculation | 9 |

### Final 2020

**Printed marks:** Q1 10 · Q2 20 · Q3 15 · Q4 6 · Q5 9. Total 60.

| Q | Topic | Printed format | Ch |
| --- | --- | --- | --- |
| Q1.1 | Device drivers | T/F | 1 |
| Q1.2 | Multiprocessor organization | T/F | 1 |
| Q1.3 | Privileged instructions | T/F | 1 |
| Q1.4 | File abstraction | T/F | 1 |
| Q1.5 | Main memory | T/F | 1 |
| Q1.6 | Synchronous I/O | T/F | 1 |
| Q1.7 | Misclassifying resource allocation as user-helpful (2020 wording) | T/F | 2 |
| Q1.8 | System programs range from thin interfaces to complex tools | T/F | 2 |
| Q1.9 | Virtual machine abstraction | T/F | 1 |
| Q1.10 | Objective of multiprogramming | T/F | 1 |
| Q1.11 | When the long-term scheduler runs | T/F | 3 |
| Q1.12 | A good mix, not a preference for CPU-bound work | T/F | 3 |
| Q1.13 | A communication link is required | T/F | 3 |
| Q1.14 | FCFS does not starve | T/F | 6 |
| Q1.15 | SJF is optimal for any given set | T/F | 6 |
| Q1.16 | Concurrent access can corrupt shared data | T/F | 5 |
| Q1.17 | Semaphores are defined to avoid busy waiting | T/F | 5 |
| Q1.18 | Translation direction | T/F | 8 |
| Q1.19 | Page table kept in main memory | T/F | 8 |
| Q1.20 | More frames with FIFO can cause more faults | T/F | 9 |
| Q2.21 | Main function of the command interpreter (2020 option order) | MCQ | 2 |
| Q2.22 | Uniprogramming | MCQ | 1 |
| Q2.23 | fork() creates a process in UNIX (2020 option order) | MCQ | 2 |
| Q2.24 | Definition of the ready state | MCQ | 3 |
| Q2.25 | What the stack holds (2020 option set) | MCQ | 3 |
| Q2.26 | The PCB is a kernel data structure | MCQ | 3 |
| Q2.27 | Degree of multiprogramming | MCQ | 3 |
| Q2.28 | Objective of multiprogramming | MCQ | 1 |
| Q2.29 | All CPU-bound → full ready queue (2020 reversal) | MCQ | 3 |
| Q2.30 | What need not be saved | MCQ | 3 |
| Q2.31 | Definition of mutual exclusion | MCQ | 5 |
| Q2.32 | Software and hardware solutions | MCQ | 5 |
| Q2.33 | The two message-passing operations (2020 options) | MCQ | 2 |
| Q2.34 | Properties of a direct link | MCQ | 3 |
| Q2.35 | Zero capacity = no buffering | MCQ | 3 |
| Q2.36 | RPC connects processes on separate systems | MCQ | 3 |
| Q2.37 | RMI full form (2020 option order) | MCQ | 3 |
| Q2.38 | Bootstrap program | MCQ | 1 |
| Q2.39 | Trap definition | MCQ | 1 |
| Q2.40 | DMA use case | MCQ | 1 |
| Q2.41 | Layered approach (2020 wording) | MCQ | 2 |
| Q2.42 | I/O-bound = many short CPU bursts | MCQ | 3 |
| Q2.43 | Which transitions are preemptive | MCQ | 6 |
| Q2.44 | Process switch, task switch, context switch | MCQ | 3 |
| Q2.45 | Response time definition | MCQ | 6 |
| Q2.46 | Very large time slices → FCFS | MCQ | 6 |
| Q2.47 | Suspending a runnable process = preemption | MCQ | 6 |
| Q2.48 | SJF is priority scheduling by burst length | MCQ | 6 |
| Q2.49 | Aging solves indefinite blocking | MCQ | 6 |
| Q2.50 | Which algorithm minimizes average waiting time | MCQ | 6 |
| Q2.51 | Unused routines | MCQ | 8 |
| Q2.52 | Dominant component of swap time | MCQ | 8 |
| Q2.53 | CPU-generated address | MCQ | 8 |
| Q2.54 | Relocation register protection role | MCQ | 8 |
| Q2.55 | All fit strategies suffer external fragmentation | MCQ | 8 |
| Q2.56 | Logical address fields in paging | MCQ | 8 |
| Q2.57 | No external fragmentation with paging | MCQ | 8 |
| Q2.58 | TLB miss definition | MCQ | 8 |
| Q2.59 | Segment limit field | MCQ | 8 |
| Q2.60 | More time paging than executing | MCQ | 9 |
| Q3.61 | signal() before wait() breaks mutual exclusion | MCQ, problem | 5 |
| Q3.62 | wait() twice deadlocks | MCQ, problem | 5 |
| Q3.63 | RR (q = 2) waiting time of P1 | MCQ, problem | 6 |
| Q3.64 | RR (q = 2) turnaround time of P2 | MCQ, problem | 6 |
| Q3.65 | RR (q = 2) waiting time of P4 | MCQ, problem | 6 |
| Q3.66 | RR (q = 2) average turnaround time | MCQ, problem | 6 |
| Q3.67 | Logical address bits | MCQ, problem | 8 |
| Q3.68 | Physical address bits | MCQ, problem | 8 |
| Q3.69 | Best-fit single placement | MCQ, problem | 8 |
| Q3.70 | Worst-fit single placement | MCQ, problem | 8 |
| Q3.71 | First-fit single placement | MCQ, problem | 8 |
| Q3.72 | Belady string (A..E) FIFO page faults with 3 frames | MCQ, problem | 9 |
| Q3.73 | Belady string (A..E) LRU page REPLACEMENTS with 3 frames | MCQ, problem | 9 |
| Q3.74 | Belady string (A..E) Optimal page faults with 3 frames | MCQ, problem | 9 |
| Q3.75 | Belady string (A..E) FIFO page REPLACEMENTS with 4 frames | MCQ, problem | 9 |
| Q4 | Protection, reentrant sharing, and virtual memory | Essay | 8 |
| Q5 | Three alternative page-table structures | Essay | 8 |

### Final 2023

**Printed marks:** Q1 15 · Q2 15 · Q3 15 · Q4 6 · Q5 9. Total 60.

| Q | Topic | Printed format | Ch |
| --- | --- | --- | --- |
| Q1.1 | Virtual memory increases system throughput | T/F | 9 |
| Q1.2 | Page fault executes ONLY when page is NOT memory-resident | T/F | 9 |
| Q1.3 | Page fault handled via software interrupt (trap) | T/F | 9 |
| Q1.4 | OS performs context switch while waiting for disk I/O | T/F | 9 |
| Q1.5 | EAT evaluates demand paging performance | T/F | 9 |
| Q1.6 | Zero-fill-on-demand pages zeroed BEFORE allocation | T/F | 9 |
| Q1.7 | Dirty bit reduces page-transfer overhead | T/F | 9 |
| Q1.8 | Role of the frame-allocation algorithm | T/F | 9 |
| Q1.9 | Reference bit = 1 stays in memory and resets to 0 | T/F | 9 |
| Q1.10 | Equal allocation of 100 frames across 5 processes = 20 each | T/F | 9 |
| Q1.11 | Thrashing occurs from TOO FEW frames, never too many | T/F | 9 |
| Q1.12 | Base and limit hardware comparator order | T/F | 8 |
| Q1.13 | Compaction reduces external fragmentation | T/F | 8 |
| Q1.14 | Segment table vs page table for 2D addresses | T/F | 8 |
| Q1.15 | STBR vs STLR trap | T/F | 8 |
| Q1.16 | User view vs system view | T/F | 8 |
| Q1.17 | Solving the double memory-access problem | T/F | 8 |
| Q1.18 | Fragmentation contrast | T/F | 8 |
| Q1.19 | Dispatch latency (true/false) | T/F | 6 |
| Q1.20 | SJF is optimal | T/F | 6 |
| Q1.21 | RR with infinite quantum = FCFS | T/F | 6 |
| Q1.22 | Fixed-priority MLQ can starve | T/F | 6 |
| Q1.23 | Permission is requested in the entry section | T/F | 5 |
| Q1.24 | All three requirements are needed | T/F | 5 |
| Q1.25 | Peterson satisfies all three requirements | T/F | 5 |
| Q1.26 | Hardware instructions are atomic | T/F | 5 |
| Q1.27 | Misuse can deadlock | T/F | 5 |
| Q1.28 | Mailboxes belong to indirect communication | T/F | 3 |
| Q1.29 | User-helpful versus system-efficiency services | T/F | 2 |
| Q1.30 | Dual-mode operation | T/F | 1 |
| Q2.31 | Kernel modularity and dynamic loading | MCQ | 2 |
| Q2.32 | Ways a process ends | MCQ | 3 |
| Q2.33 | Short-term vs long-term: frequency of execution | MCQ | 3 |
| Q2.34 | Multiprogramming environment | MCQ | 1 |
| Q2.35 | What the PCB is for | MCQ | 3 |
| Q2.36 | Multiprogramming vs. time-sharing | MCQ | 1 |
| Q2.37 | UNIX calls that create and terminate a process | MCQ | 2 |
| Q2.38 | The two models of interprocess communication | MCQ | 2 |
| Q2.39 | Counting empty and full buffers | MCQ | 5 |
| Q2.40 | Advantage of a GUI over a CLI | MCQ | 2 |
| Q2.41 | System boot | MCQ | 1 |
| Q2.42 | Allocate CPU time according to criteria | MCQ | 6 |
| Q2.43 | The disadvantage of FCFS | MCQ | 6 |
| Q2.44 | Why use a multilevel queue | MCQ | 6 |
| Q2.45 | Load balancing | MCQ | 6 |
| Q2.46 | What preemption means and what it implies | MCQ | 6 |
| Q2.47 | CPU vs MMU roles | MCQ | 8 |
| Q2.48 | Dynamic loading vs virtual memory | MCQ | 8 |
| Q2.49 | Primary disadvantage | MCQ | 8 |
| Q2.50 | Policy distinction between global and local victim selection | MCQ | 9 |
| Q2.51 | Logical-to-physical translation cache | MCQ | 8 |
| Q2.52 | Distinguishing thrashing from swapping | MCQ | 9 |
| Q2.53 | Main advantage of virtual memory over contiguous allocation | MCQ | 9 |
| Q2.54 | Valid bit vs. Dirty bit in a page table entry | MCQ | 9 |
| Q2.55 | Basic idea of demand paging | MCQ | 9 |
| Q2.56 | Identifying FIFO as suffering from Belady’s Anomaly | MCQ | 9 |
| Q2.57 | Working set = pages the process is currently using | MCQ | 9 |
| Q2.58 | Internal fragmentation definition | MCQ | 8 |
| Q2.59 | Zero capacity: the sender waits | MCQ | 3 |
| Q2.60 | The short-term scheduler picks from the ready queue | MCQ | 3 |
| Q3.61 | FCFS average waiting time with arrivals | MCQ, problem | 6 |
| Q3.62 | Preemptive SJF (SRTF) average waiting time | MCQ, problem | 6 |
| Q3.63 | Round robin (q = 2) average waiting time | MCQ, problem | 6 |
| Q3.64 | Non-preemptive priority average waiting time | MCQ, problem | 6 |
| Q3.65 | Deriving page size from RAM and frame count | MCQ, problem | 8 |
| Q3.66 | Offset bits from page size | MCQ, problem | 8 |
| Q3.67 | Maximum user pages after kernel frames | MCQ, problem | 8 |
| Q3.68 | 3-frame LRU page faults on 22-ref string | MCQ, problem | 9 |
| Q3.69 | Page Replacements vs Page Faults trap (FIFO 3 frames) | MCQ, problem | 9 |
| Q3.70 | 3-frame Optimal page faults on 22-ref string | MCQ, problem | 9 |
| Q4 | Purpose of system calls and system programs; three parameter-passing methods | Essay | 2 |
| Q5a | Contiguous allocation hardware diagram | Drawing | 8 |
| Q5b | Paging hardware diagram | Drawing | 8 |
| Q5c | Segmentation hardware diagram | Drawing | 8 |

### Final 2024

**Printed marks:** Q1 30 · Q2.1 10 · Q2.2 10 · Q2.3a 5 · Q2.3b 5. Total 60.

| Q | Topic | Printed format | Ch |
| --- | --- | --- | --- |
| Q1.1 | Main objective: keep the CPU busy | MCQ | 6 |
| Q1.2 | Convoy effect | MCQ | 6 |
| Q1.3 | SJF minimizes average waiting time | MCQ | 6 |
| Q1.4 | Time-sharing uses round robin | MCQ | 6 |
| Q1.5 | Dispatch latency | MCQ | 6 |
| Q1.6 | Aging prevents starvation | MCQ | 6 |
| Q1.7 | Large quantum → FCFS | MCQ | 6 |
| Q1.8 | RR gives the best response | MCQ | 6 |
| Q1.9 | Purpose of base and limit registers | MCQ | 8 |
| Q1.10 | Shared libraries | MCQ | 8 |
| Q1.11 | Paging eliminates external fragmentation | MCQ | 8 |
| Q1.12 | Best-fit leftover hole | MCQ | 8 |
| Q1.13 | Fixed-sized pages and frames | MCQ | 8 |
| Q1.14 | Definition of a hole | MCQ | 8 |
| Q1.15 | Internal fragmentation in paging | MCQ | 8 |
| Q1.16 | Relocation register | MCQ | 8 |
| Q1.17 | How TLB speeds up paging | MCQ | 8 |
| Q1.18 | Logical vs physical address | MCQ | 8 |
| Q1.19 | Memory-space utilization | MCQ | 8 |
| Q1.20 | Execution-time binding | MCQ | 8 |
| Q1.21 | 50-percent rule | MCQ | 8 |
| Q1.22 | Segment-table length register (STLR) | MCQ | 8 |
| Q1.23 | Inverted page table memory vs search trade-off | MCQ | 8 |
| Q1.24 | Page not in memory triggers a page fault | MCQ | 9 |
| Q1.25 | Main benefit of Copy-on-Write (COW) | MCQ | 9 |
| Q1.26 | FIFO suffers from Belady’s Anomaly | MCQ | 9 |
| Q1.27 | What the working set represents | MCQ | 9 |
| Q1.28 | How Second-Chance uses the reference bit | MCQ | 9 |
| Q1.29 | Role of swap space in virtual memory | MCQ | 9 |
| Q1.30 | Lazy swapper (pager) definition | MCQ | 9 |
| Q1.31 | Low CPU utilization due to excessive page faults | MCQ | 9 |
| Q1.32 | Meaning of Effective Access Time (EAT) | MCQ | 9 |
| Q1.33 | Primary difference between global and local replacement | MCQ | 9 |
| Q1.34 | Uses reference bit and modify bit in concert | MCQ | 9 |
| Q1.35 | Clock uses a circular buffer to approximate LRU | MCQ | 9 |
| Q1.36 | How COW accelerates process creation | MCQ | 9 |
| Q1.37 | Calculating proportional frame allocation (m=128, s1=30, s2=215) | MCQ | 9 |
| Q1.38 | Outcome depends on the order of access | MCQ | 5 |
| Q1.39 | fork() creates a process in UNIX | MCQ | 2 |
| Q1.40 | Main function of the command interpreter | MCQ | 2 |
| Q1.41 | Definition of the waiting state | MCQ | 3 |
| Q1.42 | Stack versus data section | MCQ | 3 |
| Q1.43 | Short-term vs long-term: frequency of execution | MCQ | 3 |
| Q1.44 | Objective of multiprogramming | MCQ | 1 |
| Q1.45 | All I/O-bound → empty ready queue | MCQ | 3 |
| Q1.46 | Registers and program counter are saved | MCQ | 3 |
| Q1.47 | Degree of multiprogramming | MCQ | 3 |
| Q1.48 | Priority inversion is not a requirement | MCQ | 5 |
| Q1.49 | The two message-passing operations | MCQ | 2 |
| Q1.50 | Indirect communication uses a mailbox | MCQ | 3 |
| Q1.51 | Zero capacity: the sender waits | MCQ | 3 |
| Q1.52 | Everything the client-side stub does | MCQ | 3 |
| Q1.53 | RMI full form | MCQ | 3 |
| Q1.54 | Layered approach: layer 0 hardware, layer N user interface | MCQ | 2 |
| Q1.55 | Benefit of separating policy from mechanism | MCQ | 2 |
| Q1.56 | Modern operating systems combine structures | MCQ | 2 |
| Q1.57 | signal() before wait() breaks mutual exclusion | MCQ | 5 |
| Q1.58 | wait() twice deadlocks | MCQ | 5 |
| Q1.59 | First variation favours readers | MCQ | 5 |
| Q1.60 | Busy waiting wastes CPU cycles | MCQ | 5 |
| Q2.1 | Four evaluation methods with pros and cons | Essay | 6 |
| Q2.2a | Contiguous allocation hardware diagram | Drawing | 8 |
| Q2.2b | Paging hardware diagram | Drawing | 8 |
| Q2.2c | Segmentation hardware diagram | Drawing | 8 |
| Q2.3a | Round robin q = 3: waiting and turnaround of each process | Calculation | 6 |
| Q2.3b | 3-frame page faults on 22-reference string (LRU, FIFO, Optimal) | Calculation | 9 |

## 6. Claims the site makes

| Claim | Where | Verdict |
| --- | --- | --- |
| "all 10 audited papers (covering all 11 PDFs ... representing 9 unique final examinations ...)" | `src/subjects/os/data/exams.ts:77-78`, `data/chapter2,3,5,6,8,9/exams.ts:4-5` | 11 PDFs and 9 unique finals: **correct**. "10 audited papers" counts 2023 twice. Say "9 finals from 11 PDFs" |
| "458 total items" | Same lines; also asserted in eight test files, for example `App.test.tsx:46`, `coverage.test.ts:171` | Arithmetic is right (66+74+74+77+31+23+27+27+29+30) but it includes the 74 items of the duplicate. **Use 384** |
| Items are counted by one convention | Same files | **Not consistent.** 2018 Q6 (a–d) counts as 4, 2019 Fall Q6 (a–d) as 1; 2024 Q2.2 (a–c) as 3, 2019 Fall Q7 (a–c) as 1. Counting printed question numbers only gives 368 (27, 28, 27, 24, 27, 23, 77, 72, 63 in the order 2015, 2016, 2017, 2018, 2019 Spring, 2019 Fall, 2020, 2023, 2024). Compare papers by marks, not by items |
| Every item is covered | Pooled bank | **Supported.** 328 implementations cover all 384 items, with no unmapped question |
| Undated A is a "100% identical" copy of 2023 | `exams.ts`, Undated A notes | **Correct** for pages 2–8; its cover page is missing |
| Final 2018 is one paper in two PDFs | `exams.ts:51-55` | **Correct.** "Handwritten Key" is misleading: it is a student's attempt. "2018" comes from the file name |
| "Official typed answer key" for 2019 | `exams.ts:37-49` | **Supported**, with the wording limit in section 2. 2019 Fall Q7 has no answer, as the site says |
| 2015, 2016, 2017 and 2020 items carry "official-key" | Question bank: 27, 3, 9 and 1 references | The key is **borrowed** from an equal question in a 2019 paper. Those papers have no key of their own. Show "official answer from 2019 Spring Q…" |
| "Final 2015 ... matches Final 2019 Spring verbatim" | Notes in several chapters | Nearly. 2015 Q1.20 prints "**Continuous** memory allocation"; 2019 Spring prints "Contiguous". Chapter 8's note says so; others do not |
| Final 2020, "pages 2–9 of 10" | `exams.ts:29-35` | Pages 2–7 are numbered on the scan. The numbers of the last two are not visible; 8 and 9 is a fair inference |

## 7. Where the site differs from the printed paper

Standard X4 requires the original beside any correction. "Told to the student" means in the question's own explanation. Chapter audit notes appear only on the coverage page.

### Changes that alter an option or the meaning

| Item | Printed | Site | Told to the student? |
| --- | --- | --- | --- |
| 2024 Q1.21 (c) | "50% of allocated blocks result in fragmentation" | "Given N allocated blocks, 0.5N additional blocks (1/3 of memory) are lost to fragmentation" (`data/chapter8/questions.ts:523`) | No; audit note only. This is the most serious case: the real option is imprecise, and the site turns it into the full textbook answer |
| 2024 Q1.26 (d) | "Clock" | "LFU" (`data/chapter9/questions.ts:445`) | Yes |
| 2024 Q1.34 (d) | "Enhanced clock algorithm" | "Least frequently used (LFU)" (`:987`) | No; audit note only. The printed item has two names for one algorithm |
| 2024 Q1.35 (d) | "Second chance" | "LFU" (`:1015`) | No; audit note only. The printed item is arguable |
| 2024 Q1.27 (a) | "A model for optimal frame allocation" | "A model for optimal CPU scheduling" (`:1329`) | No. The audit note mentions only option (d) |
| 2024 Q1.27 (b) | "a process uses frequently" | "frequently / actively" | No |
| 2024 Q1.28 (a) | "It removes the oldest page in memory" | adds "unconditionally" (`:959`) | No, not noted anywhere found |
| 2024 Q1.36 (c) | "By sharing pages between parent and child processes" | adds "permanently" (`:154`) | No, not noted anywhere found. The printed (c) is partly true |
| 2023 Q2.50 (c) | Word for word the same as (b), so two options are right | "Global policy replaces only clean pages ..." (`:1232`) | Yes |
| 2023 Q1.9 | "LRU page replacement algorithm with a second chance if ..." | "In the second-chance LRU-approximation algorithm, if ..." (`:1043`) | No |
| 2023 Q1.10 | "a fixed frame allocation algorithm" | "a fixed **equal** frame allocation algorithm" (`:1207`) | No; the explanation adds the distinction without saying the stem changed |
| 2023 Q2.52 (c), (d) | "to increase multiprogramming level" | "to manage multiprogramming" (`:1410`) | No |
| 2023 Q5, 2024 Q2.2 | "Illustrate **by drawing only**" | "Illustrate ... (specify every hardware register, comparison ...)" | No. The student types text; the exam wants a labelled drawing |

### Small corrections

| Item | Printed → site |
| --- | --- |
| 2024 Q1.16 (a) | "program code" → "program addresses" |
| 2024 Q1.22 (b) | "Table lookaside buffer" → "Translation lookaside buffer" |
| 2024 Q1.27 (d) | "to reduce internal" (cut off) → "internal fragmentation" |
| 2024 Q1.34 stem | "that is uses" → "that uses" |
| 2023 Q1.2, Q1.3, Q1.4 | "is a memory resident", "routing", "doesn't" → corrected grammar |
| 2020 Q3.69–71 | "will put in" → "will be put in" |
| 2020 Q2.60 (c) | "page fault occurs" → "a page fault occurs" |
| 2019 Fall Q1.16, 2017 Q1.20 | small grammar changes |
| 2015 Q1.20 | "Continuous" → "Contiguous" |
| 2016 Q1.16 | Second line is cut on the scan; the site completes it from 2023 Q1.28. Reasonable, but it is a reconstruction |
| 2016 Q8 | "(variable-partition)" added to the stem |

**Preserved as printed, keep:** 2024 Q1.48, where a line break split option (b) and produced five options, and 2016 Q7 "gannet chart".

**Sampling result.** In 2020 and 2018 no option changes meaning. In 2023 and 2024 every meaningful edit is in Chapters 8 and 9; Chapters 1, 2, 3, 5 and 6 match apart from punctuation, capitals or small words such as 2023 Q2.33's "The".

## 8. Printed items that are themselves doubtful

| Item | Problem | Treatment |
| --- | --- | --- |
| 2020 Q3.63–Q3.66 | With the printed quantum 2 there is no single tie rule that fits all four option sets. Quantum 3 with the queue in table order and real arrivals subtracted fits all four: 9, 21, 2, 15 | Show both; unscored. The current explanation is wrong (`chapter-06.md`, E1) |
| 2023 Q3.63 | Correct value 9.75 (or 9.25) is not printed; 10.25 comes from ignoring arrivals while queueing | Unscored; explain the source of 10.25 |
| 2020 Q2.43 | (a) and (c) are both preemptive points | Keep unscored |
| 2023 Q2.44 | (a) and (d) are both defensible | Keep unscored |
| 2023 Q2.50 | (b) and (c) identical | Print as it was; accept both |
| 2024 Q1.26, Q1.34, Q1.35 | Synonyms or near-synonyms among the options | Print as it was, with a note and the best answer |
| 2024 Q1.21 | Option (c) does not state the rule precisely; (d) "None of the above" is defensible | Restore the printed text, mark "best answer uncertain", no official key |

## 9. Recommended actions

| ID | Priority | Action | Files |
| --- | --- | --- | --- |
| EV-1 | High | Restore the printed options in section 7, first table; show the correction as a C-08 note and accept or unscore where ambiguous | `data/chapter8/questions.ts`, `data/chapter9/questions.ts` and tests |
| EV-2 | High | Say "9 finals, 384 items" to students; keep the 2023 copy as a reference, outside totals | `data/exams.ts`, six chapter `exams.ts`, coverage page, eight test files |
| EV-3 | Medium | Separate key types: typed 2019 answer, borrowed 2019 answer, student handwriting, own derivation | `types.ts`, `QuestionMeta.tsx`, question banks |
| EV-4 | Medium | Add printed marks to each exam and question | `types.ts`, exam data |
| EV-5 | Medium | Label 2018 and 2020 "date from file name"; rename "Handwritten Key" to "student answers" | `data/exams.ts:29-55` |
| EV-6 | Low | Use one splitting rule, or stop comparing item counts | chapter `exams.ts` |
