# Operating Systems · Chapter 1 (Introduction): Improvement Plan

Coverage is complete and the facts are close to the lecture, so this is not a rewrite for accuracy. The weakness is that nine lessons deliver about sixty correct statements and few reasons: a student will recognise "one interrupt per block" but cannot say how bad one interrupt per byte would be. Two trust problems come first. The essay grader gives full marks to answers that state the concept backwards, and one table contains an interrupt-vector address that is wrong on the machine it imitates. After that, the priority is to turn the existing labs, which are good, into worked and predicted examples.

## 1. Overview

**Topics.** OS role and kernel; boot, bus organisation, interrupts and traps; storage hierarchy and caching; I/O methods, drivers, DMA; multiprocessors, multicore, clusters; multiprogramming and time-sharing; dual mode and timer; process, memory and storage duties; protection, computing environments, open source.

**Learning objectives.** After the chapter a student can:

1. Classify an unseen program as kernel, system program or application program, with a reason.
2. Trace an interrupt from device signal to resumed program, naming what is saved and where the handler address comes from.
3. Classify an event as hardware interrupt or trap, and split traps into errors and requests.
4. Calculate the CPU cost of per-byte interrupts and of DMA for a given device speed.
5. Draw a CPU timeline for two jobs under uniprogramming, multiprogramming and time-sharing, and compute utilisation and first-response time.
6. Predict what the hardware does when user code issues a system call, a privileged instruction, or an endless loop.
7. Trace a small cache and compute hits, misses and average access time.
8. Separate three questions that students merge: how many CPUs, what role each has, and how they are packaged.

**Prerequisites.** What a CPU instruction, a register and RAM are. The lessons use "program counter" (`s2-startup-interrupts.ts:121`), "registers", "bus" and "time slice" (`:168`) with no refresher. No prerequisite line exists in any of the nine lessons.

**Files audited.** Paths below are relative to `src/subjects/os/`. Read completely: `data/sections/s1` to `s9`, `data/questions/section1,2,3,4,5,6,8,9,11.ts`, `data/questions/index.ts`, `data/exams.ts`, English side of `data/cheatsheet.ts`, `components/visuals/InterruptTimeline.tsx`. Read for content and steps, not for full rendering code: the other fifteen top-level visuals. Also `lib/grading.ts`, `components/quiz/QuestionMeta.tsx`, `data/sections.test.ts`, `data/coverage.test.ts` where relevant.

The ten dimensions are those named in the contract.

| # | Dimension | Score | Reason |
| --- | --- | --- | --- |
| 1 | Conceptual clarity | 3 | Definitions are short and correct, but SMP, AMP and multicore are mixed, and polling has two meanings that are never separated |
| 2 | Prerequisites | 2 | No prerequisite line in nine lessons; PC, register and thread are undefined; coherency comes two lessons before multiprocessors |
| 3 | Explanation depth | 3 | Mechanisms are named correctly, but consequences are rarely derived |
| 4 | Examples | 2 | The labs contain good data, but no lesson works a problem step by step |
| 5 | Problem-solving skills | 2 | No calculation, trace or faded practice, and no test for classifying an unseen event or instruction |
| 6 | Exam alignment | 2 | Items are well sourced, but there is no answer method or visible key provenance, and the essay grader gives full marks to reversed answers |
| 7 | Visual learning | 4 | Sixteen relevant visuals; the coherency picture needs correcting |
| 8 | Interactivity | 3 | Many steppers and simulators, but most play the answer instead of asking for a prediction |
| 9 | Common mistakes | 3 | Traps are frequent and well chosen, but they state the rule without the reason, and the grader passes the misconceptions they warn about |
| 10 | Content accuracy | 4 | Faithful to the lecture; the content errors in section 2 are few and local |

**Overall: 2.8 / 5.**

**Findings outside the ten dimensions.** *Source coverage:* every content slide is represented. *Language:* mostly real Egyptian Arabic, with formal pockets in lessons 5 and 9.

**Language correction to the brief.** Chapter 1 is *not* formal Modern Standard Arabic. The nine lesson files use "اللي" 24 times and "عشان" 18 times; the six Chapter 2 files use each of them zero times. Typical Chapter 1 text: "ليه الكمبيوتر بيعتمد على هرم تخزين" (`s3-storage-caching.ts:13`). The formal pockets are listed in OS1-17.

## 2. Sources and accuracy

**Compared.** Lecture `Chapter 1 - Introduction (2).pdf` (58 pages, text plus rendered slides, and slide 1.41 at higher resolution). Exam scans: the pages holding Chapter 1 and 2 items in all eleven PDFs. The 2021 and 2022 midterm transcripts were used only as [COURSE] style evidence; their originals were not available.

### Confirmed errors

| Site says | Correct | Source |
| --- | --- | --- |
| "IRQ 14 · Disk Controller · `0x0058 → disk_isr()`" (`data/sections/s2-startup-interrupts.ts:170`). Rows IRQ 0 = `0x0020` and IRQ 1 = `0x0024` are the real PC addresses, so the table reads as real. | On that same PC, IRQ 14 uses vector `0x76`, so its entry is at 4 × 0x76 = `0x1D8`. `0x58` was produced by counting on from IRQ 0; IRQs 8 to 15 use a second block of vectors. The whole table is also absent from the lecture and unlabelled. | [GENERAL] x86 real-mode vector table; not in slide 1.13 |
| SSD is labelled "القرص الصلب (SSD)" (`s3-storage-caching.ts:118`). | "القرص الصلب" is the everyday Arabic name of the *magnetic hard disk*, the next row in the table. Use `SSD` only. The exam asks students to rank exactly these two. | [EXAM] 2016 Q3, second part, shows why it matters |
| Final step of the coherency visual sets RAM to 6 and disk to "5 → 6", both marked `fresh` (`components/visuals/CacheCoherency.tsx:93-94`), and the caption says "until hardware coherency syncs them" about Cache, RAM, Disk and CPU 1 (`s3-storage-caching.ts:172`). | Hardware coherency keeps the **CPU caches** consistent. It never writes the disk; that is an OS write, possibly much later. RAM may also stay old under write-back. The step's own text says this, so picture and text disagree. | [COURSE] slide 1.42: "cache coherency in hardware such that all CPUs have the most recent value in their cache" |
| The essay grader marks reversed concepts correct. Running the site's `gradeQuestion` on "An interrupt is software-generated by the program and a trap is hardware-generated by a device" for `c1-interrupts-traps-purpose-essay` returns **correct, ratio 1**. "Privileged instructions run in kernel mode and also in user mode so the OS is not protected" for `c1-dual-mode-protection-essay` returns **correct, ratio 1**. "multicore is less efficient because communication is slow" passes the efficiency criterion of `c1-multiprocessor-multicore-essay`. | These answers earn zero for the concept. | Executed against `lib/grading.ts:64-75` and `:239`; rubrics at `data/questions/section2.ts:400-413`, `section5.ts:223-245`, `section3.ts:128-137` |

The grader also fails a right answer: "Yes. The program has no direct access to hardware, so it uses a system call" fails, because the word "no" is forbidden (`data/questions/section2.ts:420`).

### Questionable points

| Location | Text | Issue |
| --- | --- | --- |
| `data/questions/section4.ts:169` | "By strict textbook terminology" (a) *uniprogramming*; then says a Sanfoundry bank keys (b) | The word "uniprogramming" is not in the lecture. There is no official key for 2020 Q2.22. Two competing answers cannot be `independently-verified` (`:167`); use `needs-review` and state both. I did not check the Sanfoundry claim. |
| `components/visuals/StoragePyramid.tsx:73` | Main memory "CMOS DRAM" | Correct, but slide 1.41 prints "CMOS SRAM". The site fixed it silently (X4). Add a C-08 note, since a student comparing with the slide will think the site is wrong. |
| `components/visuals/Protection.tsx:139`, `:294` | The `setuid` toggle makes any user take the identity of the owner of any resource | Reads as "anyone may become the owner". [GENERAL] `setuid` belongs to a trusted executable: running that program lends its owner's identity for that program only. |
| `s5-system-architecture.ts:94` | "Per-CPU hardware": AMP = shared memory; SMP = private registers and cache | The row compares different attributes, so it implies AMP CPUs lack registers and cache. |
| `s5-system-architecture.ts:25` against `:104-107` | Multiprocessors are "also called multicore", then multicore is contrasted with them | Both phrases are in the sources, but the site never reconciles them. The official 2019 answer does: multicore is a multiprocessor on one chip. |
| `components/visuals/InterruptTimeline.tsx:49` | The ISR begins "at the exact moment the transfer completes" | [GENERAL] The CPU first finishes the current instruction and must have interrupts enabled. Say "almost at once". |
| `s9-protection-environments.ts:70` | Arabic gives easier maintenance and more security for thin clients; English omits both | Slide 1.45 has them. Add to the English. |
| `s4-io-structure.ts:120` | Transfer between "buffer storage and main memory" | Lecture words are "from buffer storage directly to main memory". The site's two-way version is the better physics; keep it and note that output runs the other way. |

### Exam ledger check

All 65 mapped occurrences were compared with the papers (scans; text layer for the two 2019 papers). Every stem and key agrees in meaning, and no wrong official key was found. Differences:

1. **Missed item, three papers.** "Process is considered as a passive entity while program is considered as an active entity" is 2015 Q1.9, 2016 Q1.18 and 2019 Spring Q1.9. The point is on Chapter 1 slide 1.35 and is taught at `s8-resource-management.ts:40-41`, but the ledger files it only under Chapter 3 (`data/exams.ts:190`, `:278`, `:295`). Cross-reference `c3-process-passive-tf`, as Chapter 2 does for boot items.
2. **Key provenance is hidden.** `answerStatus` is read by the interface only for `needs-review` (`components/quiz/QuestionMeta.tsx:23`). A student cannot tell an official answer from an independent one. Only the two 2019 papers contain typed answers.
3. **Student work called a key.** The 2018 paper is titled "Clean Scan + Handwritten Key" (`data/exams.ts:48`). The scan shows a student's answers, one of them corrected in red (item 13). Call it "handwritten student answers". The 2015 note "official professor answers" (`:302`) is also loose: the 2015 scan has no typed key; the answers come from the matching 2019 Spring items.
4. **`sourceRefs[].note` is never shown** (`components/quiz/QuestionMeta.tsx:37-41`), so recorded wording differences do not reach students.
5. **Labels not as printed.** `types.ts:374` promises labels "exactly as printed". 2016 Q3 has two unlabelled parts (site: Q3a, Q3b); 2019 Spring Q2 uses bullets (site: Q2a to Q2e). Cosmetic edits: 2018 Q1.4 prints "IO", site "I/O"; 2020 Q2.22 has a comma before "are called".

### Missing sources

The textbook (Silberschatz, 9th ed.) was not available, so claims the site attributes to "the textbook" were checked only against slides. The first and last pages of the 2020 paper and the covers of the 2018 and undated copies are absent. No official key exists for 2015, 2016, 2017, 2018, 2020, 2023 or 2024.

## 3. Current state by section

| Lesson | Works, keep | Missing, rushed or unmotivated |
| --- | --- | --- |
| 1 · What an OS is (`s1`) | System-layers click-to-classify; the middleware trap; the bundled-browser trap | Opens "Programs cannot talk safely to raw CPU" (`:25`) without showing one failing. "Resource allocator" and "control program" are two cells of a table (`:180-193`), with no conflict to resolve. The user view gets a five-row device table before the student knows why views differ. |
| 2 · Startup and interrupts (`s2`) | Bus walk-through; interrupt timeline; "both directions" trap; boot flow | The hardest idea in the chapter arrives as definition, comparison, four-step flow, three cards and a table (`:95-172`). No instruction address is ever saved or restored on screen. Polling appears in two roles without being separated: checking devices *instead of* interrupts (`:91`) and finding *which* device interrupted (`:142`). |
| 3 · Storage and caching (`s3`) | Storage pyramid with human-scale times; LRU/FIFO simulator (its results are unit-tested); the A = 5 → 6 story | Caching is defined before the student has felt the gap between 1 ns and 100 ns. Hit and miss sit in one detail sentence (`:142`), with no trace on the page and no average time. Coherency needs a second CPU, which comes two lessons later. |
| 4 · I/O and DMA (`s4`) | Common interface versus own driver, well put; "when does control return?" (`:49`) is an ideal organising question; swimlanes; device-status lab | The DMA motive is one sentence (`:112`). The visual shows 16 interrupts becoming 1, which looks like tidiness rather than necessity. "Wait loop … memory-access contention" (`:60`) is not explained. Spooling has a definition and no story. |
| 5 · Architecture (`s5`) | Failure simulation for SMP and clusters; "symmetric means equal roles" rule (`:149`) | Three independent axes (count, role, packaging) are mixed. Graceful degradation and fault tolerance have no numbers. |
| 6 · Multiprogramming (`s6`) | Best motivated lesson; the three-mode lab has correct, comparable numbers; mechanism versus objective hook | The lab data is not used in the text. Nothing says time-sharing has a *cost*: in the lab it finishes later (18 s) than multiprogramming (16 s). |
| 7 · Dual mode and timer (`s7`) | The gap "dual mode cannot stop a legal infinite loop" (`:104`) is excellent; three-scenario stepper; two-locks hook | The "why" part (`:22-28`) is a list. The stepper shows every answer. Which instructions are privileged is a list to memorise with no test to apply. |
| 8 · Process, memory, storage (`s8`) | One PC per thread, clearly stated | Thirteen duties as cards. "Thread" is used with no definition. This lesson is recall by nature: group and retrieve, do not expand. |
| 9 · Protection and environments (`s9`) | Direction-of-abstraction trap for VMs; count-the-boxes VM visual | Ten topics in twelve minutes. Virtualisation (examined) gets the same weight as MAN and PAN (not found in any final). |

## 4. Recommended teaching sequence

| New order | Lesson (existing ID kept) | Why here |
| --- | --- | --- |
| 1 | `os-intro` | Unchanged |
| 2 | `startup-interrupts` | Needed by everything below |
| 3 | `io-structure` | Answers the question interrupts leave open: what if every byte interrupts? |
| 4 | `multiprogramming` | Asynchronous I/O leaves the CPU free. Who uses it? |
| 5 | `dual-mode` | Several programs now share one machine. What stops one harming another? |
| 6 | `system-architecture` | Moves from one CPU to many |
| 7 | `storage-caching` | Coherency now rests on known multiprocessors |
| 8 | `resource-management` | Consolidation and retrieval |
| 9 | `protection-environments` | Consolidation and survey |

Each lesson now ends with the question the next one answers. Section IDs and `quizId` stay, so links and saved progress survive; change `order`, `kicker`, the list in `data/sections.ts:27-37`, the comment there, and the "Section 4" mention in `components/visuals/SystemOrganization.tsx:67`. If the team prefers strict lecture order, the minimum fix is to move the coherency part (`s3:160-203`) to the end of lesson 5.

**Running scenario.** One university lab server. Mona is compiling a project. Omar runs a program that reads a large file. The keyboard, disk and timer belong to this machine. All new examples below are platform-authored and must be labelled so (E6).

### 4.1 What the OS is for, and the kernel

- **Understand.** The OS is needed because many programs want the same hardware. The kernel is the part that is always resident.
- **Open with.** «مُنى وعمر شغالين على نفس الجهاز، والاتنين بعتوا ملف للـ printer في نفس الثانية. لو كل برنامج بيكلم الـ printer مباشرة، هتطلع ورقة فيها سطر من مُنى وسطر من عمر. مين اللي يقول: استنى دورك؟»
- **Needs first.** Nothing.
- **Explain in steps.** Conflict over one printer → someone must decide the order: *resource allocator*. Omar's program tries to write over Mona's memory → someone must stop it: *control program*. That someone must always be present: *kernel*. Everything else shipped with the OS is a system program; everything else is an application.
- **Worked example.** Classify and justify: CPU scheduler → kernel (must run whenever a switch is needed). `ls` → system program (ships with the OS, runs only when called). A bundled browser → application program under the site's rule (solves a user's problem). A disk driver → kernel side (hides one controller). State the limit: "everything the vendor ships" is only an approximation, so borderline items are judged by *always resident?* first.
- **Visual or interaction.** Reuse `system-layers`; add C-06 so the student picks the layer before seeing it.
- **Exam patterns.** T/F with one changed word: *middleware* (2016 Q1.1). Fill: *kernel* (2018 Q1.1).
- **Mistakes and edge cases.** "Ships with the OS, so it is kernel."
- **Checkpoint.** *"The OS came with a calculator. Kernel, system program or application?"* → Not kernel, because it is not resident all the time. Feedback for "kernel": "shipping with the OS does not make a program resident". Accept *application* and explain that the lecture's rule makes shipping relevant only for programs that serve the system.

### 4.2 Interrupts and traps (hardest concept of the lesson)

- **Understand.** An interrupt is a forced, resumable jump into the OS. A trap is the same jump caused by the running instruction itself.
- **Open with.** «برنامج عمر طلب قراءة من الـ disk. القراءة هتاخد 5 ms، والـ CPU في الوقت ده يقدر ينفّذ ملايين الأوامر. نخلّيه واقف يسأل "خلصت؟ خلصت؟"، ولا يكمّل شغل والـ disk هو اللي ينادي عليه؟»
- **Needs first.** Register; program counter (PC) = address of the next instruction. Give the two-line refresher.
- **Explain in steps.** (1) CPU works on Mona's program. (2) Disk controller fills its local buffer. (3) It signals. (4) CPU finishes the current instruction. (5) PC and registers are saved. (6) The interrupt number selects an entry in the interrupt vector. (7) The ISR runs. (8) State is restored. Only then compare with traps.
- **Worked example** (illustrative addresses; each vector entry is 4 bytes, the table starts at 0).

| Step | What we do | Why | PC | Result |
| --- | --- | --- | --- | --- |
| 1 | Mona's instruction at 1008 is executing | Normal work | 1012 | — |
| 2 | Disk raises interrupt number 5 | Its buffer is full | 1012 | CPU finishes instruction 1008 first |
| 3 | Save 1012 and the registers | Without them Mona cannot continue | 1012 | Saved PC = 1012 |
| 4 | Read vector entry 5 at 5 × 4 = 20 | The number is an index, not an address | — | Entry 20 contains 7000 |
| 5 | Jump | The entry holds the ISR's address | 7000 | Disk ISR runs |
| 6 | ISR ends, restore state | Mona's program must not notice | 1012 | Instruction 1012 runs |

  *Check:* the register values and PC after step 6 equal those after step 1. *Vary one thing (E3):* the instruction at 1012 divides by zero. No device signals; the CPU itself raises a trap. The path through save, vector and handler is the same, but the OS will probably terminate the program instead of resuming it. The lecture's phrase "save the address of the interrupted instruction" means the address needed to resume.

  Then a sort with reasons: keystroke → interrupt; timer reaches 0 → interrupt; divide by zero → trap (error); `read()` → trap (request); disk finished → interrupt. *Test to apply:* "Would it still happen here if this program had executed a different instruction?" Yes → interrupt. No → trap.
- **Visual or interaction.** Improve `interrupt-timeline`: add the PC and "saved PC" values above, C-06 prediction at step 4 ("What must be saved?"), and the lecture's *second* I/O request, which slide 1.15 has and the site drops. Replace the IRQ table with entries 0, 1, 5 from this example, labelled illustrative.
- **Exam patterns.** Difference essay, purpose essay, definition MCQ and fill. See section 6.
- **Mistakes and edge cases.** (a) "Trap = error only": a system call is also a trap. (b) Polling has two meanings: *instead of* interrupts, and *after* an interrupt to find the source. Teach them in separate sentences. (c) Interrupts disabled during an ISR are delayed, not cancelled.
- **Checkpoint.** *"Omar's program calls `read()`, and 5 ms later the disk finishes. How many entries into the OS, and of which kind?"* → Two: a trap for the request, then a hardware interrupt for completion. "One": you counted only the completion. "Two interrupts": the first came from an instruction, so it is a trap.

### 4.3 DMA

- **Understand.** DMA is what makes a fast device usable, not a tidy optimisation.
- **Open with.** «الـ keyboard بيبعت 10 حروف في الثانية؛ لو كل حرف عمل interrupt، الـ CPU مش هيحس. طب الـ disk بيبعت 100 مليون byte في الثانية. لو كل byte عمل interrupt، يحصل إيه؟ احسبها قبل ما تكمّل.»
- **Needs first.** 4.2; the local buffer.
- **Explain in steps.** Count interrupts → multiply by cost → compare with one second of CPU → impossible → let the controller move a block and interrupt once.
- **Worked example.** Interrupt cost 2 µs (assumed), disk 100 MB/s = 10⁸ bytes/s, block 4096 bytes.

| Case | Interrupts per second | CPU time per second | Meaning |
| --- | --- | --- | --- |
| Keyboard, per byte | 10 | 10 × 2 µs = 20 µs | 0.002% of one CPU |
| Disk, per byte | 100,000,000 | 200 s | Impossible: 200 CPU-seconds are needed in each second |
| Disk, DMA | 10⁸ / 4096 = 24,414 | 48.8 ms | 4.9% of one CPU |

  *Check:* 200 s / 48.8 ms = 4096, the block size. *Vary:* block 8192 bytes → 12,207 interrupts, 24.4 ms, 2.4%. *Fade:* give a 50 MB/s device with the same cost and block; answer 12,207 interrupts and 2.4%.
- **Visual or interaction.** Extend `dma-compare` with device speed (keyboard, disk) and block size, showing the same percentages. Keep its 16-byte animation as the first step.
- **Exam patterns.** Fill (2018 Q1.4); MCQ "DMA is used for" (2020 Q2.40).
- **Mistakes and edge cases.** "Without CPU intervention" does not mean "without the CPU": it sets up the transfer and handles the final interrupt. DMA and CPU still compete for memory cycles (slide 1.11).
- **Checkpoint.** *"A sensor sends 20 bytes per second. Does it need DMA?"* → No; 40 µs of CPU per second. Feedback for "yes": DMA pays when interrupts per second is large, not whenever data moves.

**Synchronous and asynchronous I/O** (same lesson). Keep the question "when does control return?". Add one line of time: I/O 5 ms, useful work available 3 ms. Synchronous total 5 + 3 = 8 ms. Asynchronous total max(5, 3) = 5 ms if the work does not need the data. If it needs the data at once, both take 8 ms: that is why a *wait* system call exists. Explain contention: a wait loop keeps fetching its own instructions, so it uses the bus the controller needs.

### 4.4 Multiprogramming and time-sharing

- **Understand.** Two different goals: a busy CPU, and a user who does not wait.
- **Open with.** «برنامج مُنى محتاج CPU 4 ثواني، وبعدين يستنى الـ disk 4 ثواني، وبعدين CPU 4 ثواني. في الأربع ثواني اللي في النص الـ CPU فاضي، وبرنامج عمر واقف على الباب. حرام ولا لأ؟»
- **Needs first.** Asynchronous I/O and interrupts.
- **Explain in steps.** Draw one job → mark the idle gap → put the second job in memory → fill the gap → ask "what if a job never waits?" → timer → time-sharing.
- **Worked example.** Use the lab's own data (V4). Jobs A and B: CPU 4, I/O 4, CPU 4. Context-switch time ignored; each job has its own device.

| Mode | CPU order | Finish A | Finish B | Utilisation | B first runs at |
| --- | --- | --- | --- | --- | --- |
| Uniprogramming | A 0–4, idle 4–8, A 8–12, B 12–16, idle 16–20, B 20–24 | 12 | 24 | 16 / 24 = 67% | 12 |
| Multiprogramming | A 0–4, B 4–8, A 8–12, B 12–16 | 12 | 16 | 16 / 16 = 100% | 4 |
| Time-sharing, q = 2 | A 0–2, B 2–4, A 4–6, B 6–8, idle 8–10, A 10–12, B 12–14, A 14–16, B 16–18 | 16 | 18 | 16 / 18 = 89% | 2 |

  *Check:* CPU busy time is 16 in every row because the work is the same. *The lesson of the table:* time-sharing gave B the fastest first response and did **not** give the best utilisation. *Vary:* I/O becomes 6. Uniprogramming: total 28, utilisation 16 / 28 = 57%. Multiprogramming: A 0–4, B 4–8, idle 8–10, A 10–14, B 14–18; 16 / 18 = 89%. A third job in memory could use the gap, which is why more than two are kept.
- **Visual or interaction.** `multiprogramming` lab with C-06: the student chooses who runs at t = 4 in each mode. Add the utilisation row and the sentence about the 8–10 idle gap, which the lab shows but does not mention.
- **Exam patterns.** See section 6; this is the most repeated idea in the chapter.
- **Mistakes and edge cases.** "Two processes run at the same instant" on one CPU; "objective = many programs waiting" (that is the mechanism); "time-sharing exists to raise utilisation".
- **Checkpoint.** *"One CPU, three jobs in memory. How many run at t = 5?"* → At most one. Then: *"Which mode would you give a payroll batch, and which a lab full of students?"* → multiprogramming; time-sharing, because response matters.

### 4.5 Dual mode and the timer

- **Understand.** Software cannot protect itself from software running with the same power. Hardware must check.
- **Open with.** «لو برنامج عمر يقدر ينفّذ أمر "امسح الـ memory" زي الـ OS بالظبط، يبقى الـ OS مجرد برنامج جنبه، مش مدير عليه. الفرق بينهم لازم يبقى في الـ hardware نفسه: bit واحدة بتقول مين اللي شغال دلوقتي.»
- **Needs first.** Trap; multiprogramming.
- **Explain in steps.** Need for two powers → mode bit → list of dangerous instructions → how to ask legally (system call) → remaining hole (endless loop) → timer.
- **Worked example.** Omar's program does three things in order.

| # | Program does | Mode before | Hardware reaction | Mode in OS | Then |
| --- | --- | --- | --- | --- | --- |
| 1 | `read()` | 1 | Trap, bit becomes 0 | 0 | OS checks permission, starts I/O, returns; bit becomes 1 |
| 2 | Disable interrupts | 1 | Privileged in user mode, so blocked; trap | 0 | OS usually terminates it |
| 3 | `while(true);` | 1 | Nothing illegal; no trap | — | Counter reaches 0, timer interrupt, OS regains control |

  Timer numbers: clock tick 1 ms and slice 50 ms → counter 50. With a 0.1 ms tick the counter is 500. *Check:* counter × tick = slice. *Vary:* if setting the timer were not privileged, line 3 could reset the counter to 50 forever, so the timer instruction must be privileged. This ties the two locks together.

  *Test for "privileged?":* "Could this instruction harm another program or remove the OS's control?" I/O instruction yes; add two registers no; read the clock no; set the timer yes; halt yes; issue a system call no (it must be allowed from user mode).
- **Visual or interaction.** `dual-mode` with C-06: before each step, choose the next value of the mode bit and who runs next.
- **Exam patterns.** Four T/F items and two essays; section 6.
- **Mistakes and edge cases.** Mode bit does not record "was interrupted". "System mode" is another name for kernel mode. VMM mode is an extra level on newer CPUs and does not make the basic design three-mode.
- **Checkpoint.** *"A program loops forever without I/O and without system calls. Dual mode is on and the timer is off. What happens?"* → The OS never runs again on that CPU. "Dual mode stops it": every instruction in the loop is legal, so nothing traps.

### 4.6 Caching and coherency

- **Understand.** Caching pays when requests repeat. Copies create the danger of an old value.
- **Open with.** «الـ CPU بيجيب من الـ cache في 1 ns، ومن الـ RAM في 100 ns. لو طلبت نفس الرقم 20 مرة، منطقي تروح المشوار الطويل 20 مرة؟»
- **Needs first.** Hierarchy; for coherency, SMP.
- **Explain in steps.** Speed gap → keep a copy → hit and miss → full cache needs a victim → more than one copy means one may be old.
- **Worked example.** Cache of 3 slots, LRU, requests A B C A D A B E A B (the simulator's own sample).

| Request | A | B | C | A | D | A | B | E | A | B |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Result | miss | miss | miss | hit | miss | hit | miss | miss | hit | hit |
| Evicted | – | – | – | – | B | – | C | D | – | – |

  Hits 4 of 10. With 1 ns for a hit and 1 + 100 = 101 ns for a miss: (4 × 1 + 6 × 101) / 10 = 61 ns. FIFO gives 3 hits: 71 ns. At 95% hits: 0.95 × 1 + 0.05 × 101 = 6 ns. *Check:* the average must lie between 1 and 101. [GENERAL] for the averages; the hit and miss rule is [COURSE] slide 1.19.
  Coherency: keep the A = 5 → 6 story. Correct the last step: CPU 1's cache copy is updated or invalidated; RAM shows "maybe old"; disk stays 5 until the OS writes.
- **Visual or interaction.** `cache-lookup` with C-06 (hit or miss? who leaves?); corrected `cache-coherency`.
- **Exam patterns.** Definition fill, two T/F, ranking.
- **Mistakes and edge cases.** "Caching copies to cheaper storage"; "every item is in two levels" (an unused file is on disk only).
- **Checkpoint.** *"After A++ on CPU 0, CPU 1 reads A. What must it get, and who guarantees it?"* → 6; the hardware. "The OS": it is too slow to act on every write.

### 4.7 Multiprocessors, multicore, clusters

- **Understand.** Three separate questions: *How many CPUs? What role has each? Where are they?*
- **Open with.** «اللابتوب اللي قدامك فيه 8 cores على chip واحدة، وكلهم بيعملوا نفس الشغل. هو multicore ولا SMP؟ الاتنين. واحدة بتوصف المكان، والتانية بتوصف الدور.»
- **Needs first.** Bus, shared memory, device sharing.
- **Explain in steps.** Role axis: AMP or SMP. Packaging axis: many chips or one chip. Boundary: shared memory (multiprocessor) or separate computers sharing storage (cluster).
- **Worked example.** Four CPUs each do 100 jobs per hour. Ideal 400; with 10% coordination cost, 360, which is 3.6 times and not 4. One fails: about 270, so the service is slower but alive (graceful degradation). If a hot spare restores 360, that is fault tolerance. Then classify four machines on the three questions: 8-core laptop (one chip, equal roles, SMP and multicore); two-socket server with equal CPUs (SMP, multi-chip); boss CPU that assigns work (AMP); two web servers sharing a SAN, one idle and watching (asymmetric cluster).
- **Visual or interaction.** Keep `multiprocessor`; add the jobs-per-hour figure when a CPU is failed.
- **Exam patterns.** 8-mark essay, 2019 Fall Q2; two T/F.
- **Mistakes and edge cases.** Treating multicore as the opposite of multiprocessor. The official answer calls it a multiprocessor whose cores share one chip.
- **Checkpoint.** *"Can a multicore chip be used asymmetrically?"* → Yes; packaging does not fix roles. Feedback for "no": you answered *where*, the question is *who does what*.

### 4.8 Minor items (grouped)

- **Boot.** Keep the flow. Motive: «الـ RAM فاضية، والـ kernel على الـ disk، والـ disk محتاج كود يقراه. مين يشغّل أول كود؟» One checkpoint: why not store it in RAM?
- **Resource management.** Group the thirteen duties by the question *who, where, for how long*. Use retrieval: hide the list, ask the student to name the three memory duties, reveal. Define *thread* in one line before the PC comparison.
- **Protection versus security.** One building example with its limit: the key card (protection) decides which rooms you enter; the guard (security) handles intruders. Limit: a stolen card is a security problem that protection cannot see.
- **Virtual machine.** Teach by direction: one machine in, several environments out. Emulation: different CPU, so instructions are translated.
- **Networks, cloud, RTOS, open source, clusters detail.** Keep as short reference inside the existing `details` block.

## 5. Improvement tasks

| ID | Priority | Problem | Solution | Benefit | Files | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| OS1-01 | Critical | Grader gives full marks to reversed answers and fails a correct "Yes … no direct access" | Stop auto-declaring essays correct. Show the rubric as a self-check list with the model answer beside the student's text; keep keyword hits as hints. Split the "difference" part into *Interrupt* and *Trap* boxes. Add the failing answers of section 2 as tests | A student is not told that a misconception is right | `lib/grading.ts`, `components/quiz/ReviewQuestion.tsx`, `data/questions/section2,3,5.ts`, `lib/grading.test.ts` | Same change serves Ch. 2 (OS2-01) and all OS chapters |
| OS1-02 | Critical | Wrong IRQ 14 address in an unlabelled table | Replace with the illustrative vector of 4.2 | Table agrees with the worked example | `data/sections/s2-startup-interrupts.ts:155-172` | – |
| OS1-03 | Critical | SSD called "القرص الصلب" | Write `SSD` and `Magnetic disk` | Correct ranking in Arabic mode | `data/sections/s3-storage-caching.ts:118` | – |
| OS1-04 | Critical | Coherency picture shows RAM and disk updated by cache hardware | Last step: caches 6, RAM "maybe old", disk 5; correct the caption | Right scope of coherency | `components/visuals/CacheCoherency.tsx:86-99`, `s3-storage-caching.ts:172` | – |
| OS1-05 | High | Interrupts taught as lists; nothing is saved or restored on screen | Section 4.2 trace (C-02), sort with test (C-01), two meanings of polling | Student can trace and classify | `s2-startup-interrupts.ts`, `InterruptTimeline.tsx` | C-01, C-02, C-06 |
| OS1-06 | High | DMA necessity not shown | Section 4.3 calculation and extended visual | Student can decide when DMA is needed | `s4-io-structure.ts`, `DmaCompare.tsx` | C-02 |
| OS1-07 | High | Lab numbers for multiprogramming unused; trade-off of time-sharing unstated | Section 4.4 table and I/O = 6 variation | Student can compute utilisation and first response | `s6-multiprogramming.ts`, `Multiprogramming.tsx` | C-02, C-06 |
| OS1-08 | High | Privileged instructions memorised, not decided | Section 4.5 three-event trace, "could it harm" test, timer arithmetic | Handles an unlisted instruction | `s7-dual-mode.ts`, `DualMode.tsx` | C-01, C-06 |
| OS1-09 | High | Coherency before multiprocessors; I/O separated from interrupts | Reorder as in section 4, IDs kept | No concept used before it is taught | `data/sections.ts`, `order` and `kicker` in `s3` to `s7`, `SystemOrganization.tsx:67` | Product decision on lecture order |
| OS1-10 | High | Multicore, SMP and AMP confused; false contrast row | Section 4.7 three questions; both columns of `:94` say "own registers and cache, shared memory" | 8-mark essay answerable with understanding | `s5-system-architecture.ts:25`, `:87-119` | C-01 |
| OS1-11 | Medium | Caching has no trace or time on the page | Section 4.6 trace and averages | Prepares Chapter 9 | `s3-storage-caching.ts`, `CacheLookup.tsx` | C-02, C-06 |
| OS1-12 | Medium | Passive/active item missing from this chapter's quiz and ledger | Add `crossRefQuestionIds: ['c3-process-passive-tf']` to `resource-management`; add the three IDs to `relevantIds` and reduce the exclusion counts. New summary: relevant 68, excluded 390, unique 53, cross-referenced 3, duplicate pairs 14, duplicate occurrences 15 | Complete coverage claim | `s8-resource-management.ts`, `data/exams.ts`, `data/coverage.test.ts:173-183` | – |
| OS1-13 | Medium | Provenance and wording notes invisible; student work called a key | C-08 badge: Official answer, Student answer, or Derived; render `note`; rename the 2018 paper; mark 2020 Q2.22 `needs-review` and update the zero-review test | Honest evidence | `QuestionMeta.tsx`, `data/exams.ts:48`, `:302`, `section4.ts:167-170`, `coverage.test.ts:164-167` | C-08 |
| OS1-14 | Medium | No exam method in the lessons; a test forbids it | Put C-05 after the lesson body, before the quiz, as its own field so the clutter test on `blocks` still holds | Student learns how to answer | `types.ts`, `SectionPage.tsx`, `data/sections.test.ts:89-157` | C-05 |
| OS1-15 | Medium | `setuid` lab teaches that anyone can become the owner | Attach the toggle to one trusted program, `submit-print`, with its owner; disable it for other resources | Correct idea of effective ID | `components/visuals/Protection.tsx` | – |
| OS1-16 | Medium | No prerequisite line; PC, register, thread undefined | C-07 at the top; two-line refresher in lesson 2; define thread in lesson 8 | Beginners are not blocked | `s1` to `s9` | C-07 |
| OS1-17 | Low | Formal Arabic pockets and mixed terms | Rewrite `s5:38`, `:52`, `:62`, `:72`, `:93`; `s7:39`; `s9:26`, `:66-81`; `s8:44`, `:53`. Example: "تعطل معالج واحد لا يوقف النظام بل يبطّئه فقط" → "لو CPU واحد وقع، الجهاز مش هيقف؛ هيبطأ بس". Use `kernel` and `hardware`, not النواة and العتاد | One voice | As listed | Reader check (review gate 6) |
| OS1-18 | Low | Silent DRAM correction; thin-client English; "exact moment"; printed labels | C-08 note on slide 1.41; add "more secure or easier to maintain"; "almost at once"; note unlabelled exam parts | Small trust gains | `StoragePyramid.tsx:73`, `s9:70`, `InterruptTimeline.tsx:49` | C-08 |

Totals: Critical 4, High 6, Medium 6, Low 2.

## 6. Exam strategy

**Evidence.** Nine distinct finals (2015, 2016, 2017, 2018, 2019 Spring, 2019 Fall, 2020, 2023, 2024). Undated A is a copy of 2023; the undated clean scan is the 2018 paper. 2019 Spring repeats its 2015 items word for word, so 2015 and 2019 Spring together are one source of wording.

| Pattern | Papers | Items | Type |
| --- | --- | --- | --- |
| Multiprogramming objective, uniprogramming, time-sharing, response time | 6 | 2017 Q1.4; 2018 Q1.9; 2019F Q1.1; 2020 Q1.10, Q2.22, Q2.28; 2023 Q2.34, Q2.36; 2024 Q1.44 | Conceptual |
| Bootstrap and system boot | 6 | 2015 and 2019S Q1.2; 2018 Q1.10; 2019F Q1.4; 2020 Q2.38; 2023 Q2.41 | Recall |
| Dual mode, mode bit, privileged | 6 | 2015 Q1.6, Q2; 2018 Q2; 2019S Q1.6; 2019F Q1.2; 2020 Q1.3; 2023 Q1.30 | Conceptual and essay |
| Storage and caching | 6 | 2015 and 2019S Q1.3, Q1.17; 2016 Q1.5, Q3 part 2; 2018 Q1.3; 2019F Q1.3; 2020 Q1.5 | Recall and ranking |
| Interrupts and traps | 5 | 2015 Q1.5, Q3a; 2016 Q2; 2018 Q1.2; 2019S Q1.5, Q2; 2020 Q2.39 | Essay and recall |
| Virtual machines | 4 | 2016 Q1.10; 2017 Q1.1; 2019F Q1.6; 2020 Q1.9 | T/F |
| Multiprocessors | 3 | 2016 Q1.2; 2019F Q2; 2020 Q1.2 | T/F and essay |
| Passive and active | 3 | 2015 Q1.9; 2016 Q1.18; 2019S Q1.9 | T/F |
| DMA, drivers, synchronous I/O | 2 | 2018 Q1.4; 2020 Q1.1, Q1.6, Q2.40 | Recall |

No calculation question on Chapter 1 appears in these finals. The calculations in this plan build understanding and are not predicted questions. No final item was found on clusters, UMA/NUMA, the device-status table, spooling, networks, cloud, RTOS or open source. That is a fact about nine papers, not a promise. [COURSE] The 2021 midterm asks multiprocessor versus multicore and multiprogramming versus multitasking; the 2022 midterm asks about reliability of multiprocessors and one PC for all threads.

**How to teach and practise (recommendation).**

1. **One-word reversal T/F.** *Cue:* a sentence that sounds like the slide. *Method:* find the claim word (only, common, separate, minimise, volatile, inexpensive, long), replace it with its opposite, and ask which version can be explained. *Worked:* "CPU moves data **only from** main memory **to** devices local buffers" (2016 Q1.6). Input exists, so data must also go from buffer to memory: false. *Trap:* not every "only" is wrong: "main memory is the only large storage … directly" is true (2020 Q1.5). *Unseen variation:* "Because of DMA, the CPU receives no interrupts from the disk." False; one per block.
2. **Difference essay (interrupt and trap).** *Givens:* two terms. *Method:* source, cause, example, what happens next; one line each for both. *Worked:* "An interrupt is generated by hardware, for example a disk that has finished; the handler runs and control returns. A trap is generated by the running software, by an error such as division by zero or by a system call." The official 2019 Spring answer also names polling: interrupts remove the need for it. *Trap:* writing that a trap is only an error. *Variation:* 2016 Q2 adds "Can traps be generated purposely?" Yes, to request an OS service.
3. **Dual-mode essay.** 2018 Q2 (5 marks) lists its own headings: what, why and how, privileged instructions, examples. Answer in that order. For 2015 Q2 (5 marks) write the chain: dangerous instructions only in kernel mode → user attempt traps → access goes through a checked system call. *Check:* does the answer say *who* checks? The hardware.
4. **Objective versus mechanism MCQ.** 2020 Q2.28 and 2024 Q1.44 have the same stem and different right options ("have some process running" and "maximize CPU utilization"). Teach the meaning, since the letter and wording move.
5. **Ranking.** Give the 2016 item, then add optical disk and tape, then ask *why* SSD is faster than magnetic disk (no moving parts, [GENERAL]).

## 7. Learning experience

Only these are needed. Everything else in the chapter stays as it is.

| Interaction | Question answered | States and inputs | Feedback | Reuse |
| --- | --- | --- | --- | --- |
| Interrupt trace | What is saved, and how does the CPU find the handler? | Steps of 4.2; student types the saved PC and the table offset | "1008 has already finished; resume at 1012" / "5 is an index, and each entry is 4 bytes" | `interrupt-timeline` + C-06 |
| DMA budget | When is DMA necessary? | Device speed 10 B/s, 20 B/s, 50 MB/s, 100 MB/s; block 1, 4096, 8192; predict "possible or impossible" | Shows interrupts per second × 2 µs and the percentage | `dma-compare` extended |
| Who runs next? | How do the three modes differ? | Pick A, B or idle at each decision time | Names the event: wait, I/O finished, or timer | `multiprogramming` + C-06 |
| Mode-bit prediction | What can user code do? | Event chosen; student sets the bit and who runs | Says which check the hardware made | `dual-mode` + C-06 |
| Hit, miss, victim | Why does LRU keep A? | Predict before each request | States recency order | `cache-lookup` + C-06 |

All must work by keyboard, state the result in text, and offer *Show me* so nobody is stuck. Platform-authored checks need their own type or store: `types.ts:403` allows only `origin: 'historical'`, and `coverage.test.ts:32` enforces it (P4).

## 8. Completion criteria

- [ ] The three reversed answers in section 2 are no longer marked correct, and the "no direct access" answer is not marked wrong; all four are tests.
- [ ] No vector address in the chapter is presented as real unless it is; the SSD label is fixed; the coherency picture leaves the disk at 5.
- [ ] Every number in 4.2 to 4.7 is reproduced by a test or a second reviewer.
- [ ] Each of lessons 2 to 7 has a problem opening, one worked example, one faded example and two to four checkpoints.
- [ ] No lesson uses a term from a later lesson without a link.
- [ ] Every quiz item shows official, student or derived provenance.
- [ ] The passive/active item appears in lesson 8's quiz without a second implementation.
- [ ] Two new students score at least 5 of 6 below, with reasons.

**Exit questions (unseen, platform-authored)**

1. *Program P is executing the 4-byte instruction at 2000 when the disk raises interrupt number 3. The vector starts at 0 with 4-byte entries. What address is saved, and where is the handler's address read from?* → 2004; address 12.
2. *A network card receives 80 MB/s (8 × 10⁷ bytes). An interrupt costs 2 µs. Give the CPU share with one interrupt per byte and with 8000-byte blocks.* → 160 s per second, impossible; 10,000 interrupts, 20 ms, 2%.
3. *Jobs A and B each need CPU 3, I/O 3, CPU 3, each with its own device. Give total time and utilisation under uniprogramming and multiprogramming.* → 18 and 12 / 18 = 67%; 12 and 100%.
4. *Is "change the size of this process's memory limit" privileged? Justify without a list.* → Yes; a program could give itself other programs' memory.
5. *A program opens a file, then divides by zero. Classify both events, and say which is likely to return to the program.* → Both are traps; the first (request) returns, the second (error) normally ends the program.
6. *"A dual-core phone is not a multiprocessor system." True or false?* → False; it is a multiprocessor on one chip, called multicore.
