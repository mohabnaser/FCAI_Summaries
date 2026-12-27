# Operating Systems · Chapter 2 (OS Structures): Improvement Plan

The content follows the lecture closely and the labs are the best part of the chapter. The explanations are the weak part: every topic is delivered as parallel cards, tables and warnings, so a student meets nine services, six call families, five structures and four mobile layers as lists of equal weight. The Arabic is formal throughout the lessons and reads like a translated slide. As in Chapter 1, the essay grader accepts reversed answers, including "policy is how, mechanism is what", which is the exact mistake the lesson warns about. Following one command, `cp`, through the whole chapter would join most of these lists into one mechanism.

## 1. Overview

**Topics.** OS services and interfaces; system calls, APIs and parameter passing; six call families; system programs; design goals, policy and mechanism; implementation languages; simple, layered, microkernel, modular and hybrid structures; Mac OS X, iOS and Android; debugging, SYSGEN and boot.

**Learning objectives.** After the chapter a student can:

1. Decide whether an unseen service mainly helps the user or keeps the shared system efficient, and say why.
2. Trace a library call from user code to the kernel and back, marking each change of the mode bit.
3. List and count the system calls of a file copy for a given file and buffer size, including the read that returns 0.
4. Show the registers, block and stack for one call with given arguments, and choose a method when registers run out.
5. Separate the policy from the mechanism in an unseen feature and state what changing the policy costs.
6. Compare how one file read travels through a monolithic, layered, microkernel and modular OS, counting mode crossings.
7. Tell core dump from crash dump, and SYSGEN from boot, from a short scenario.

**Prerequisites.** Chapter 1: dual mode, trap, kernel versus system program, bootstrap. The lessons rely on `1 → 0 → 1` (`s2-system-calls.ts:13`) without linking to the lesson that explains it.

**Files audited.** Paths are relative to `src/subjects/os/`; `s1` to `s6` mean `data/chapter2/sections/s1-…` to `s6-…`. Read completely: the six lessons and `data/chapter2/exams.ts`. Read in full except most Arabic strings: `data/chapter2/questions.ts`, `data/chapter2/cheatsheet.ts`. Also `data/chapter2/index.ts`, `data/chapter2.test.ts`, and the teaching text and steps of all nine visuals in `components/visuals/chapter2/`.

Dimension names match the Chapter 1 plan.

| # | Dimension | Score | Reason |
| --- | --- | --- | --- |
| 1 | Conceptual clarity | 3 | Single definitions are clear, but services, call families and structures arrive as lists of equal weight |
| 2 | Prerequisites | 3 | Lesson order is sound; dual mode is assumed without a link, and the structure explorer comes before any structure is explained |
| 3 | Explanation depth | 3 | The mechanism of a system call is good; structures are described by adjectives, not derived |
| 4 | Examples | 2 | The file-copy trace and the call-13 lab are close to worked examples but ask nothing |
| 5 | Problem-solving skills | 2 | No counting, no choice of parameter method, and no test for a new service or policy statement |
| 6 | Exam alignment | 2 | The most repeated essay is covered, but there is no answer method, and the grader passes wrong essays and fails a correct one |
| 7 | Visual learning | 4 | Nine relevant labs that match the lecture figures |
| 8 | Interactivity | 4 | The classifier and the layer tester already require a choice; the others need a prediction step |
| 9 | Common mistakes | 3 | The right confusions are targeted, but the grader accepts the policy and mechanism swap the lesson warns about |
| 10 | Content accuracy | 4 | Lecture facts are right; two notes about exam papers are false and UNIX is classified inconsistently |

**Overall: 3.0 / 5.**

**Findings outside the ten dimensions.** *Source coverage:* every slide present in the PDF is represented. *Language:* formal Arabic in all six lessons; details follow.

**Language finding, confirmed.** "اللي" and "عشان" occur zero times in the six lesson files (24 and 18 times in Chapter 1). Examples:

- "يجب إتاحة نظام التشغيل للعتاد حتى يتمكّن العتاد من بدء تشغيله" (`s6:143`)
- "المتصل (caller) لا يحتاج لمعرفة أي شيء عن كيفية تنفيذ الـ system call داخليًا" (`s2:209`)
- "مجموعة ثانية تضمن كفاءة تشغيل النظام نفسه عن طريق مشاركة الموارد" (`s1:112`)

Terms also alternate with translations: `hardware` and العتاد, `kernel` and النواة, `stack` and المكدّس. The quiz explanations and the chapter checklist are already Egyptian ("ده دور الـ API مش الـ shell", `questions.ts:239`), so the student changes register between the lesson and its quiz.

## 2. Sources and accuracy

**Compared.** Lecture `Chapter 2 - OS Structures (3).pdf` (51 pages, text and rendered slides) and the exam scans listed in the Chapter 1 plan. Midterm 2021 and 2022 are available only as transcripts and are used as [COURSE].

### Confirmed errors

| Site says | Correct | Source |
| --- | --- | --- |
| Undated A Q2.37: "Option a is printed 'creat() and terminate()'" (`data/chapter2/questions.ts:592`; repeated in `data/chapter2/exams.ts:74`) | The scan prints "create() and terminate ()", the same as Final 2023 | Scan e11, page 4 of 8, enlarged. The error comes from the transcript `sources/3rd-year/os/final_nodate.md:225` |
| Final 2023 Q2.40: "Printed with the typo '(GU' in the stem" (`questions.ts:184`) | Not a typo. The photograph cuts the right edge of the whole page; other lines on it are cut too | Scan e9, page 4 of 8 |
| The grader marks reversed answers correct. All were run through `gradeQuestion`: "Policy tells us **how** something is done and mechanism tells us **what** is done…" for `c2-policy-vs-mechanism-essay` → correct, ratio 1. "layer 0 is the **user interface**" for `c2-os-structures-essay` → correct, ratio 1. "stack: the **OS pushes** and the **program pops**" for `c2-system-calls-essay` → correct. "System generation **loads the kernel at boot**" for `c2-sysgen-short` → correct | Each is the misconception the lesson warns about | Rubrics at `questions.ts:943-981`, `:1212`, `:457`, `:1289`; matcher `lib/grading.ts:64-75` |

The same grader **fails** a right answer: "Policy is what will be done. Mechanism is how to do it." scores 0.5 against a pass ratio of 0.75 (`questions.ts:988`), although it answers the question asked.

### Questionable points

| Location | Text | Issue and action |
| --- | --- | --- |
| `s2:127` against `s2:163-168` | Loop "until read fails (EOF)"; then `0` = EOF and `−1` = error | The slide's figure says "Until read fails", but EOF is a *successful* call returning 0. Say "until `read()` returns 0" and note the slide's wording. |
| `s5:289` against `s5:59`, `:300` | Table lists UNIX as an example of *Simple*; the text says "beyond simple, not fully layered" | Internal contradiction. Slide 2.38 has the second phrase. Give UNIX its own row: "one large kernel, limited structure". |
| `s4:56`, `:131-134` | "Six core categories"; application programs shown as outside the system | Slide 2.28 lists *Application programs* and *Background services* among the categories, and slide 2.31 then says applications are "not typically considered part of OS". State both; the present text hides a tension students will find in the slides. |
| `components/visuals/chapter2/OsStructureExplorer.tsx:370-391` | "Message 1" and "Message 2" are two legs of one message; "Messages 3–4" are two legs of the next; the reply is not counted | Count whole messages: request and reply between app and file system, request and reply between file system and driver = 4 messages. |
| `data/questions/section2.ts:46` against `:85` | The fill item accepts "bootloader"; the MCQ calls it wrong | Keep the MCQ key (d), since the slide's term is *bootstrap program*. Explain that Chapter 2's slide uses "bootstrap **loader**", so option (b) is the everyday name and (d) the lecture's name. |
| `s5:266`, `:271` | Android apps run in Dalvik | Correct for the lecture. [GENERAL] Dalvik was replaced by ART in Android 5.0. One C-08 line: "answer with the lecture's term". |
| `s2:243`, cheat sheet | Registers are "fastest" | Reasonable, but the lecture says only "simplest". Tag [GENERAL]. |

### Exam ledger check

All 51 mapped occurrences were compared with the papers (scans; text layer for the two 2019 papers). No missed Chapter 2 item and no wrong key was found. Apart from the two false notes:

1. 2024 Q1.54 is printed with a blank, "In the layered approach of Operating Systems ______"; the site drops it (`questions.ts:1044`) but keeps it for 2020 (`:1078`).
2. `exams.ts:208` says the 2015 items share "official typed professor keys". The 2015 scan has no typed key; the key belongs to the matching 2019 Spring items.
3. The note "Some of system programs…" for 2017 Q1.3 (`questions.ts:767`) is accurate but never displayed, because `QuestionSources` ignores `note`. See OS1-13.

### Missing sources

- Slide numbers jump from 2.50 to 2.53. Two slides of the debugging and generation part are not in the supplied PDF. Coverage there cannot be confirmed as complete.
- The textbook was not available.
- No official key exists for 2016, 2017, 2020, 2023 or 2024 items.

## 3. Current state by section

| Lesson | Works, keep | Missing, rushed or unmotivated |
| --- | --- | --- |
| 1 · Services and interfaces (`s1`) | Services map; shell demo with installing `hello`; "classify each item separately" trap (`:147`) | The 6 and 3 split is given with two mnemonics but no test for a new service. Error detection is a good boundary case and is not discussed. The interfaces table (`:263-302`) has sixteen cells for one examined fact. |
| 2 · System calls (`s2`) | API versus direct call; file-copy trace; open/printf stepper; parameter lab | `read()` return values are listed but never used in the copy loop. The three methods are shown with P1 to P9 and not with a real call, so "address in a register" stays abstract. |
| 3 · Types (`s3`) | Classifier with matching name on the other OS; `printf` is not a system call | 36 function names in a table. Only `fork` and `exit` appear in the finals audited. `fork()` is "creates" with no picture of parent and child. |
| 4 · Programs and design (`s4`) | Timer as mechanism, duration as policy; three-domain lab; daemons in user context | The lab states the outcome after each click and never asks "is this a policy or a mechanism?". "Reliable is the one shared goal" is a list comparison, not understanding. |
| 5 · Structures (`s5`) | "Can layer X call layer Y?" tester; microkernel stepper; Solaris detail folded away | The explorer with seven tabs opens the lesson (`:30-38`) before any structure is introduced. Benefits are adjectives (reliable, secure, flexible) without the event that shows them. Seventeen minutes include three commercial systems. |
| 6 · Debugging and boot (`s6`) | SYSGEN versus boot table; two-step boot simulator; bridge note between Chapters 1 and 2 | Core and crash dump are a swap warning, not a story. "Fixed location" is not explained. |

## 4. Recommended teaching sequence

Keep the six lessons and their IDs. Change the inside, and connect them with one scenario.

**Running scenario.** Mona types `cp notes.txt copy.txt` and presses Enter.

| Lesson | The question Mona's command raises |
| --- | --- |
| 1 | Who reads the line, and which OS services will it use? |
| 2 | `cp` is not allowed to touch the disk. How does it ask? |
| 3 | Which kinds of request does it make? |
| 4 | `cp` itself is what, OS or application? Who decided how long it may run? |
| 5 | The request is inside the OS now. Which parts does it pass through? |
| 6 | `cp` crashes, or the kernel does. And how did the kernel get into RAM at all? |

Inside lesson 5, teach the structures first and move the explorer to the end as a review. Move Mac OS X, iOS and Android detail (`s5:252-278`) into `details`, as already done for Solaris.

All new examples below are platform-authored and must be labelled.

### 4.1 Services: helps the user, or keeps the shared machine fair

- **Understand.** The split is about *who would miss it on a one-user, one-program machine*.
- **Open with.** «تخيّل جهاز عليه مستخدم واحد وبرنامج واحد بس. لسه محتاج تشغّل برنامج وتفتح ملف؟ أيوه. طب محتاج حد يقسّم الـ CPU بين الناس ويحسب كل واحد استهلك قد إيه؟ لأ. السؤال ده لوحده بيفرّق بين المجموعتين.»
- **Needs first.** Resource allocator (Chapter 1).
- **Explain in steps.** Follow `cp`: the shell reads the line (UI); `cp` is loaded (program execution); files are opened (file system); data moves (I/O); a full disk is reported (error detection). Now add Omar and Hala on the same server: whose program gets the CPU (allocation), who used how much (accounting), can Omar read Mona's notes (protection).
- **Worked example.** *"A university server gives each student 2 GB and shows a monthly report."* Limiting to 2 GB → resource allocation, because it divides something scarce. The report → accounting, because it records use. Neither helps Mona's program do its job. *Check with the one-user test:* both become pointless with one user.
- **Visual or interaction.** `os-services-map`: add C-06 "which service handles this event?" with the six `cp` events.
- **Exam patterns.** Combined-list T/F: 2020 Q1.7, 2023 Q1.29.
- **Mistakes and edge cases.** Protection *feels* helpful to the user, yet the lecture places it in the second group, because it exists due to sharing. Say plainly that this is the lecture's classification.
- **Checkpoint.** *"Error detection and accounting are both services helpful to the user." True or false?* → False. Accounting is not. If you chose true, you accepted the pair after checking the first item only.

**Command interpreter** (same lesson). *Open with:* «الـ shell مش هو اللي بينسخ الملف. الـ shell بيقرا السطر، يدوّر على برنامج اسمه cp، ويشغّله.» Keep the `hello` demo; ask first, *"Must we modify the shell to add `hello`?"* → No, since a command is only a program name. Exam items: 2015 and 2019S Q1.4, 2017 Q1.2, 2020 Q2.21, 2024 Q1.40.

### 4.2 System calls and the file copy

- **Understand.** A system call is a controlled request that crosses from user mode to kernel mode. A library function is ordinary code that may make such a request.
- **Open with.** «برنامج cp شغّال في user mode، يعني ممنوع يلمس الـ disk. بس شغلته كلها إنه ينقل ملف! هيعملها إزاي؟ مش هينقل بنفسه، هيطلب من الـ kernel: افتح ده، اقرا حتة، اكتب حتة.»
- **Needs first.** Mode bit and trap, with a link to the Chapter 1 lesson (C-07).
- **Explain in steps.** Need → request number → trap → table lookup → work in the kernel → status returned → library hides the details. Then expand one command into many requests.
- **Worked example.** Copy a 10,000-byte file with a 4096-byte buffer, using the lecture's sequence (slide 2.14). Assume each `read()` fills the buffer when enough data remains.

| Stage | Calls | Count | Running total |
| --- | --- | --- | --- |
| Get two names | prompt, read name, prompt, read name | 4 | 4 |
| Open input, create output | `open`, create | 2 | 6 |
| Copy loop | `read` → 4096, `write`; `read` → 4096, `write`; `read` → 1808, `write` | 6 | 12 |
| Detect the end | `read` → 0 | 1 | 13 |
| Finish | close output, print message, terminate | 3 | 16 |

  Why three data reads: 10,000 / 4096 = 2.44, so round up to 3, and 4096 + 4096 + 1808 = 10,000 ✓. Why one more: the program cannot know the file has ended until a read returns 0. General form: 10 + 2n, with n data blocks; this matches the site's own three-block trace.
  *Vary one thing:* file of exactly 8192 bytes → n = 2, and the final `read` still happens: 14 calls. Empty file → n = 0: 10 calls. Read returns −1 → an error, so stop and report; do not treat it as the end. *Edge:* the slide's sequence closes only the output file; a careful program closes the input too, which makes 17. [GENERAL]
  *Fade:* give 5000 bytes with a 1000-byte buffer and the table's stage names only. Answer: n = 5, 20 calls.
- **Visual or interaction.** `file-copy-syscalls`: add file-size and buffer inputs, show each `read` return value, and ask for the next call (C-06). `system-call-flow`: ask for the mode bit before each step.
- **Exam patterns.** 2016 Q1.12 ("The caller need know everything…"), 2018 Q1.6 (API), and the essay below.
- **Mistakes and edge cases.** `printf()` as a system call; "the caller must know the implementation"; reading 0 as an error.
- **Checkpoint.** *"`strlen(s)` counts characters in memory the program already owns. Is a system call needed?"* → No; no protected resource is used. "Every library function traps": only those that need the OS.

### 4.3 Passing parameters

- **Understand.** The kernel needs the call number and its arguments. The three methods differ in *where the arguments sit when the trap happens*.
- **Open with.** «الـ kernel استلم الطلب رقم 13. ماشي، أقرا من أنهي ملف؟ وأحط البيانات فين؟ وكام byte؟ الرقم لوحده مش كفاية. نحط الإجابات دي فين عشان الـ kernel يلاقيها؟»
- **Needs first.** Register, memory address, stack (last in, first out).
- **Explain in steps.** Fits in registers → use them. Too many or too long → leave them in memory and send the address. Or use the stack both sides know.
- **Worked example.** One call three ways: number 13 (the slide's number), `fd = 3`, `buf = 0x5000`, `count = 4096`. Addresses are illustrative.

| Method | Before the trap | The kernel reads |
| --- | --- | --- |
| Registers | R0 = 13, R1 = 3, R2 = 0x5000, R3 = 4096 | R1, R2, R3 |
| Block | Memory at 0x9000: 3, 0x5000, 4096. R0 = 13, **R1 = 0x9000** | Goes to 0x9000 and reads three values |
| Stack | R0 = 13. Program pushes 4096, then 0x5000, then 3 | Pops 3, then 0x5000, then 4096 |

  *Check:* the kernel obtains the same three values each time. In the block method, R1 holds one address, never the table. In the stack method, the last value pushed is the first popped. *Vary:* seven arguments and six argument registers → registers fail by one; block and stack do not.
- **Visual or interaction.** `parameter-passing`: replace P1, P2, P3 with these values for counts up to 3 and keep generic boxes after that; label push order; ask "what is in R1?" before revealing.
- **Exam patterns.** The essay in 2017 Q2 (5 marks) and 2023 Q4 (6 marks) is word for word the same; T/F 2019F Q1.5. [COURSE] 2021 midterm Q3 asks the methods alone.
- **Mistakes and edge cases.** "The table goes in the register"; "OS pushes, program pops"; "no limit" means the *method* sets none.
- **Checkpoint.** *"R1 = 0x9000. Under which method is 0x9000 a data value rather than a place to look?"* → Registers: it is itself the argument. Under block, the kernel follows it.

### 4.4 Types of system calls and IPC (grouped)

Teach by classifying the sixteen calls of 4.2: `open`, `read`, `write`, close → file; screen and keyboard → device; terminate → process control. Then add one example for each remaining family. Keep the classifier. Mark the 36-name table as reference; ask students to know `fork`, `exit`, `wait`, and to *recognise* the rest.

- **`fork` opening.** «fork معناها شوكة: طريق واحد بقى طريقين. قبلها process واحدة، بعدها اتنين.» One small picture is enough; Chapter 3 develops it. *Checkpoint:* "`exec()` creates a process." → False; it loads another program into the same process.
- **IPC.** *Open with:* «عايز تبعت معلومة لزميلك: تكتبها على سبورة انتو الاتنين شايفينها، ولا تديها لحد يوصّلها؟» Board = shared memory; carrier = message passing, with the OS as carrier. Limit of the analogy: on a shared board, two people can write at once, which is why Chapter 5 exists. Exam items: 2018 Q1.8, 2020 Q2.33, 2023 Q2.38, 2024 Q1.49. *Checkpoint:* "Two processes on different computers with no shared RAM. Which model?" → Message passing.

### 4.5 Policy and mechanism

- **Understand.** Mechanism is a capability. Policy is a choice about how to use it. Separating them makes a changed choice cheap.
- **Open with.** «باب المدرج بيفتح بكارت. الجهاز نفسه: يقرا الكارت ويفتح أو ما يفتحش. ومين يدخل؟ دي قرار الإدارة. الأسبوع الجاي عايزين يدخّلوا طلبة سنة تانية: هنغيّر القايمة، ولا نركّب باب جديد؟»
- **Needs first.** The timer (Chapter 1).
- **Explain in steps.** The door → timer → scheduler. For each, ask: *what can it do?* and *what have we decided?* Then change the decision and see what must be rebuilt.
- **Worked example.** Timer with a 1 ms tick. Mechanism: "load a counter, interrupt at 0". Policy for the lab: 10 ms → counter 10. Policy for a batch server: 50 ms → counter 50. Changed: one number. Unchanged: the timer hardware and interrupt code. *Counter-case:* the value 10 is written inside the interrupt code in twenty places; now changing the policy means editing the mechanism. That is what "not separated" looks like.
  *Test for a new statement:* "If the manager changes his mind tomorrow, is this the part that changes?" Yes → policy.

| Statement | Answer | Reason |
| --- | --- | --- |
| Switching the CPU from one process to another | Mechanism | A capability |
| Interactive jobs run before batch jobs | Policy | A preference that may change |
| Checking a permission before opening a file | Mechanism | How a rule is enforced |
| Only teaching staff may open `grades.db` | Policy | The rule itself |

- **Visual or interaction.** `policy-mechanism-lab`: add a sort of six statements before the tabs unlock (C-01), and show "lines changed: 1 setting, 0 mechanism code".
- **Exam patterns.** 2015 Q3c and 2019S Q2 (difference essay); 2016 Q1.13 (swapped T/F); 2024 Q1.55 (benefit).
- **Mistakes and edge cases.** Swapping the terms; giving "speed" as the benefit; thinking a policy is always written text. A number can be a policy.
- **Checkpoint.** *"Raise the maximum number of open files per user from 100 to 200."* → Policy. If you said mechanism: counting and refusing is the mechanism; 100 is the decision.

### 4.6 OS structures through one request

- **Understand.** A structure answers two questions: *which code runs in kernel mode?* and *how do the parts talk?*
- **Open with.** «الـ kernel فيه ملايين السطور. لو الـ driver بتاع الـ printer فيه غلطة، يوقّع الـ printer بس ولا يوقّع الجهاز كله؟ الإجابة بتعتمد على حاجة واحدة: الـ driver ده شغّال فين؟»
- **Needs first.** Dual mode; message passing.
- **Explain in steps.** One at a time, each fixing or trading something: MS-DOS (no separation) → UNIX (one protected kernel) → layers (order) → microkernel (move services out) → modules (separate parts, same space) → hybrid (real systems mix). Only then show the comparison table (T4).
- **Worked example.** Mona's program reads one block. Count changes between user and kernel mode. Ignore hardware access and the completion interrupt, which exist in all designs.

| Structure | Path of the request | Crossings | If the driver has a bug |
| --- | --- | --- | --- |
| MS-DOS | Program may call the ROM BIOS driver directly | 0; no protected mode is used | Whole machine at risk |
| Monolithic (UNIX) | App → kernel (file system → driver, plain calls) → app | 2 | Bug runs in kernel mode; whole OS at risk |
| Layered | App → upper layer → … → driver layer → back | 2, plus one call per layer passed | Same, if the layers are all in the kernel; easier to locate |
| Microkernel | App → file system → driver → file system → app: 4 messages, each entering and leaving the kernel | 4 × 2 = 8 | Driver is a user-mode process; the kernel can survive |
| Modules | As monolithic; the driver is loaded when needed | 2 | Module runs in kernel mode; whole OS at risk |

  With 1 µs per crossing (assumed) and 10,000 reads per second: monolithic 20 ms per second (2% of a CPU), microkernel 80 ms (8%). *Check:* 80 / 20 = 4 = the number of messages. This explains both sides of the exam answer: "more reliable, less code in kernel mode" and "performance overhead". *Vary:* the file is already in the file server's cache → 2 messages, 4 crossings.
  The numbers are a simplified model, not measurements. [GENERAL]
- **Visual or interaction.** `os-structure-explorer`: add a crossing counter to the microkernel stepper, count whole messages, and add "Crash the driver" to the monolithic, microkernel and module tabs. Keep the layer tester; it follows the lecture's rule that a layer may use *any* lower layer.
- **Exam patterns.** Essay 2019S Q3 (5 marks) and 2019F Q3 (6 marks), same official answer; layer ends in 2020 Q2.41 and 2024 Q1.54; layer interaction in 2015 and 2019S Q1.7; modules 2023 Q2.31; hybrids 2024 Q1.56.
- **Mistakes and edge cases.** "Modules are protected like microkernel services" (they are not; they share kernel space). "Layers do not interact." "Linux is only monolithic": the lecture says monolithic plus modular, therefore hybrid.
- **Checkpoint.** *"A design moves the file system to user space. Name one gain and one cost, and the event that causes each."* → Gain: a file-system crash does not run in kernel mode. Cost: each request becomes messages. Feedback for "faster": count the crossings.

### 4.7 Debugging, SYSGEN and boot (grouped)

- **Dumps.** *Open with:* «برنامج cp وقع: نحتفظ بصورة من memory بتاعته هو. الـ kernel نفسه وقع: نحتفظ بصورة من memory بتاعة الـ kernel.» Core dump = process; crash dump = kernel. *Checkpoint:* "The browser closed itself, everything else works. Which file?" → Core dump. "The machine restarted after a driver fault"? → Crash dump.
- **SYSGEN and boot.** Tell it on a calendar: September, the server arrives → SYSGEN reads its hardware and builds a suitable kernel, once. Every morning, power on → boot loads that kernel. *Test:* build or load? *Checkpoint:* "New RAM was added and the kernel must be reconfigured." → Generation, not boot.
- **Boot chain.** *Open with:* «الـ CPU أول ما تيجي الكهربا مش عارف حاجة، غير عنوان واحد ثابت. فلازم العنوان ده يكون فيه كود ما بيتمسحش.» Keep the simulator; ask "why not in RAM?" before step 2. Two-step boot exists because ROM is small and hard to change: ROM needs to know only one fixed disk location. [GENERAL]
- **System programs, goals, languages, interfaces.** Keep short. For system programs, use one sentence to place `cp`: it ships with the OS, runs in user mode, and is what users see as "the OS".

## 5. Improvement tasks

| ID | Priority | Problem | Solution | Benefit | Files | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| OS2-01 | Critical | Grader accepts four reversed answers and fails a correct two-sentence one | Shared redesign in OS1-01. Give the policy essay two boxes, *Policy* and *Mechanism*. Use this chapter's five strings as tests | Feedback can be trusted | `data/chapter2/questions.ts:407-473`, `:937-988`, `:1201-1249`, `:1278-1302`; `lib/grading.ts`; `lib/grading.test.ts` | OS1-01 |
| OS2-02 | High | All six lessons in formal Arabic, with translated terms | Rewrite in Egyptian from the openings in section 4; keep `hardware`, `kernel`, `stack`, `system call` in English | Students read instead of decoding | `s1` to `s6`, `ar` strings in `components/visuals/chapter2/*`, `cheatsheet.ts` | Native reader check |
| OS2-03 | High | Lists with no thread | `cp` scenario and problem openings, sections 4.1 to 4.7 | One mechanism instead of many lists | `s1` to `s6` | – |
| OS2-04 | High | Structures described by adjectives; explorer comes first | Section 4.6 table and counter; explorer moved to the end; UNIX row split from *Simple* | Student can derive benefits and costs | `s5`, `OsStructureExplorer.tsx` | C-02, C-06 |
| OS2-05 | High | Parameter methods abstract | Section 4.3 call shown three ways | Essay answered from understanding | `s2:222-271`, `ParameterPassing.tsx` | C-02 |
| OS2-06 | High | `read()` results not connected to the copy loop; EOF called a failure | Section 4.2 count with 10 + 2n, size and buffer inputs, "until `read()` returns 0" | Student can trace an unseen copy | `s2:101-169`, `FileCopySyscalls.tsx` | C-02, C-06 |
| OS2-07 | High | No test for policy versus mechanism | Section 4.5 test, four-row sort, counter-case | Handles unseen statements | `s4:190-229`, `PolicyMechanismLab.tsx` | C-01 |
| OS2-08 | Medium | Two false statements about printed exams | Delete the "creat()" note and the "typo" note; replace the second by "right edge of the scan is cut" | Honest provenance | `questions.ts:184`, `:592`; `exams.ts:74`; also correct `sources/3rd-year/os/final_nodate.md:225` | – |
| OS2-09 | Medium | No rule for classifying a new service | One-user test and server example | Handles unseen services | `s1:107-171`, `OsServicesMap.tsx` | C-01 |
| OS2-10 | Medium | No answer method for the two recurring essays | C-05 for "purpose and three methods" and for "five structures" | Written-answer skill | `s2`, `s5` | C-05, OS1-14 |
| OS2-11 | Medium | 36 call names carry equal weight | Fold the table into `details`; keep the classifier; core set `fork`, `exit`, `wait`, `exec` | Less memorising | `s3:116-176` | – |
| OS2-12 | Medium | Five pairs repeat one idea with small changes in the same quiz (services, command interpreter, `fork`, IPC operations, layers) | Keep both sources, but show the second later in the chapter assessment or shuffled review, not beside its twin | Real retrieval | `data/quizzes.ts`, `lib/quiz.ts` | – |
| OS2-13 | Medium | No link to Chapter 1 where it is required | C-07 on lessons 2, 4 and 6 | Dual mode is not assumed | `s2`, `s4`, `s6` | C-07 |
| OS2-14 | Medium | Application programs and system-program categories in tension | Add the two-line note from section 2 | Matches the slides | `s4:54-162` | – |
| OS2-15 | Low | Dropped blank, 2015 key wording, bootloader inconsistency, Dalvik date, "fastest" | Restore the blank at `questions.ts:1044`; reword `exams.ts:208`; unify `section2.ts:46` and `:85`; C-08 note on ART; tag "fastest" | Precision | As listed | C-08 |
| OS2-16 | Low | Mobile stacks weigh as much as the five structures | Fold `s5:252-278` into `details` | Shorter lesson | `s5` | OS2-04 |

Totals: Critical 1, High 6, Medium 7, Low 2.

## 6. Exam strategy

**Evidence.** Nine distinct finals, counted as in the Chapter 1 plan. 2015 and 2019 Spring share wording.

| Pattern | Papers | Items | Type |
| --- | --- | --- | --- |
| System programs, alone or against system calls | 6 | 2015 Q3b; 2016 Q1.11; 2017 Q1.3, Q2; 2019S Q2; 2020 Q1.8; 2023 Q4 | Essay and T/F |
| Command interpreter | 5 | 2015 and 2019S Q1.4; 2017 Q1.2; 2020 Q2.21; 2024 Q1.40 | T/F and MCQ |
| Policy and mechanism | 4 | 2015 Q3c; 2016 Q1.13; 2019S Q2; 2024 Q1.55 | Essay, T/F, MCQ |
| Layered structure | 4 | 2015 and 2019S Q1.7; 2020 Q2.41; 2024 Q1.54 | T/F and MCQ |
| IPC models and operations | 4 | 2018 Q1.8; 2020 Q2.33; 2023 Q2.38; 2024 Q1.49 | Recall |
| Parameter passing | 3 | 2017 Q2; 2019F Q1.5; 2023 Q4 | Essay and T/F |
| `fork`, `exit` | 3 | 2020 Q2.23; 2023 Q2.37; 2024 Q1.39 | Recall |
| Service classification | 2 | 2020 Q1.7; 2023 Q1.29 | T/F |
| Five-structures essay | 2 | 2019S Q3; 2019F Q3 | Essay, official key |
| Seen once each | 1 | GUI advantage 2023 Q2.40; modules 2023 Q2.31; hybrids 2024 Q1.56; SYSGEN 2016 Q3 part 1 | Mixed |

Boot items are counted in Chapter 1. There is no Chapter 2 calculation in these finals. No final item was found on Android, iOS, dumps, profiling, implementation languages or the read() signature. [COURSE] The 2021 midterm asks for message passing in microkernels and for the three parameter methods.

**How to teach and practise (recommendation).**

1. **Purpose and three methods (2017 Q2, 2023 Q4).** *Cue:* three questions in one stem. *Givens:* none; *required:* two purposes and three methods. *Method:* number three parts; under methods write **where the arguments are** and **the limit**. *Worked answer:* "(1) System calls let a user program request OS services. (2) System programs give a convenient environment for developing and running programs. (3) Registers: arguments placed in registers; may be too few. Block: arguments in memory, block address in a register. Stack: program pushes, OS pops. Block and stack do not limit number or length." *Trap:* answering only the last part. *Variation:* "A call needs nine arguments and the CPU offers six registers. Which methods work, and what goes in a register?" → block (its address) or stack. *Check:* did you say who pushes and who pops?
2. **Five structures (2019).** *Method:* for each write idea, example, one consequence. *Trap:* listing names, or leaving out hybrid. *Variation:* "A company needs a kernel where a faulty driver cannot crash the OS. Which structure, and what does it pay?" → microkernel; message overhead.
3. **Swapped-definition T/F.** 2016 Q1.13 swaps policy and mechanism. *Method:* put the timer in the sentence. "The policy determines how the timer counts" sounds wrong at once.
4. **Combined list.** Judge each item alone, and answer only after the last.
5. **Same stem, moved options.** 2020 and 2024 share four stems (command interpreter, `fork`, IPC operations, layers) with options moved or reworded. Practise by covering the options and answering first.

## 7. Learning experience

| Interaction | Question answered | States and inputs | Feedback | Reuse |
| --- | --- | --- | --- | --- |
| Copy counter | How many requests does one command make? | File size, buffer size, scenario (normal, missing input, existing output); student predicts the next call and the total | "10,000 bytes need three reads, and a fourth returns 0" | `file-copy-syscalls` + C-06 |
| Where are the arguments? | What is in each register at the trap? | Method, number of arguments; fill R1 | "R1 holds the block's address, not the block" | `parameter-passing` |
| One read, five structures | What does each design cost and protect? | Structure; next step; *crash the driver* | Crossing counter and what survived | `os-structure-explorer` |
| Policy or mechanism | Which part changes tomorrow? | Six statements to sort | Applies the "manager changes his mind" test | `policy-mechanism-lab` + C-01 |
| Mode-bit prediction | Where does user mode end? | `open` or `printf` path; set the bit before each step | "Formatting text needs no privilege, still 1" | `system-call-flow` + C-06 |

No new visual is needed for services, shell, call families or boot; the present ones are enough with one question added. The keyboard, text-state and *Show me* rules of the Chapter 1 plan apply.

## 8. Completion criteria

- [ ] The four reversed answers in section 2 are not marked correct, and "Policy is what… Mechanism is how…" is not marked wrong; all are tests.
- [ ] The two false exam notes are gone.
- [ ] A native speaker has read all six lessons aloud and no sentence from the language finding remains.
- [ ] Every lesson opens with Mona's `cp` question, not a definition.
- [ ] The 16-call count, the 10 + 2n rule and the 8-crossing count are each covered by a test or second check.
- [ ] Every structure is explained before the comparison table and the explorer.
- [ ] UNIX appears in one category only.
- [ ] Two new students score at least 5 of 6 below, with reasons.

**Exit questions (unseen, platform-authored)**

1. *Using the lecture's sequence, how many system calls copy a 2500-byte file with a 1000-byte buffer? What does each `read()` on the input file return?* → n = 3, so 16; returns 1000, 1000, 500, 0.
2. *A call takes `fd = 5`, `buf = 0x2000`, `count = 100`, stored in a block at 0x8000. What is in the parameter register? What does the kernel find there?* → 0x8000; the values 5, 0x2000, 100.
3. *"Students may print 50 pages a month" and "the print server counts pages and refuses jobs". Which is policy? What changes if the limit becomes 80?* → The first; one setting, no change to the counting code.
4. *In a microkernel, an application asks the network service, which answers from its own memory. How many messages, and how many mode crossings?* → 2 messages, 4 crossings.
5. *A loadable module has a bug that writes to a wrong address. Is the kernel protected from it as in a microkernel?* → No; a module runs in kernel mode in the kernel's address space.
6. *A lab computer is switched on; later a word processor crashes; next month a disk controller is replaced and a new kernel is built for it. Name the three events.* → System boot; application failure, core dump; system generation.
