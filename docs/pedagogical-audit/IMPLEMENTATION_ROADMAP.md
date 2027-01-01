# Operating Systems: Implementation Roadmap

> **Read [OWNER_RULES.md](OWNER_RULES.md) first.** The owner's decisions there override this document.

Order of work for the 125 tasks in `plans/os/`. Sizes compare tasks with each other (S, M, L) and are not time estimates. Finish and review one phase before starting the next. Decisions D1 to D5 are in [MASTER_AUDIT.md](MASTER_AUDIT.md), section 9.

## Why this order

1. Stop teaching wrong things.
2. Build the few shared parts that most tasks need.
3. Prove the approach on two skills with the strongest exam evidence.
4. Extend it chapter by chapter, following prerequisites.
5. Rewrite the Arabic of a lesson together with its content, so it is done once.

## Phase 0: Decisions

Settle D1 to D4. D5 can wait until Phase 4.

## Phase 1: Correct what is wrong

| Work | Tasks | Size |
| --- | --- | --- |
| Essay self-check in place of automatic pass or fail | OS1-01, OS2-01, OS3-09, OS5-03, OS6-01, OS8-01, OS9-01 | M |
| Peterson's proof and semaphore definitions | OS5-01, OS5-02 | S |
| `fork()` return point and wrong feedback | OS3-01, OS3-02 | S |
| 2020 Round Robin explanation | OS6-02 | S |
| SJF "optimal" and convoy claims | OS6-03 | S |
| Page-table size, protection versus relocation | OS8-02, OS8-03 | S |
| LRU versus FIFO claim, frame allocation total | OS9-02, OS9-07 | S |
| IRQ vector, SSD name, coherency picture | OS1-02, OS1-03, OS1-04 | S |
| Printed exam wording restored, provenance visible (C-08) | OS1-13, OS2-08, OS3-08, OS5-12, OS8-04, OS9-05, EV-1, EV-2, EV-3, EV-5 | M |

**Done when:** every wrong essay answer listed in the plans no longer receives a "correct" verdict, every row in section 6 of the master audit is fixed, and each edited exam item shows its printed wording.

## Phase 2: Shared parts

| Component | Needed by | Size |
| --- | --- | --- |
| Practice collection separate from historical items | All checkpoints; OS3-16, OS5-16 | M |
| C-01 Checkpoint | All chapters | M |
| C-02 Worked example with fading | All chapters | M |
| C-06 Predict mode | Labs in Chapters 1, 2, 3, 5, 6 and 9 | M |
| C-03 Attempt, hint, reveal | Drawing questions, OS8-10 | S, adapted from the SE `practice` block |
| C-05 Exam pattern card on the review page | OS1-14, OS2-10, OS3-15, OS5-15, OS6-16 | S |
| C-07 Prerequisite strip | All chapters | S |

Build C-01 and C-02 first. Use them in Phase 3 before building the rest, since real lessons will show what they need.

**Done when:** each component works by keyboard, in both languages and in print, and platform practice does not change any exam coverage count.

## Phase 3: Pilot on two skills

| Skill | Evidence | Tasks |
| --- | --- | --- |
| Page-replacement tracing | 8 of 9 finals | OS9-03, OS9-06 |
| Round Robin and scheduling traces | 9 of 9 finals | OS6-04, OS6-05, OS6-06, OS6-07, OS6-09 |

Then rebuild **Chapter 8 Lesson 01**, the owner's reference lesson, as the pilot for concept teaching: OS8-05, OS8-06, OS8-07, OS8-08.

Ask a few students who have not studied the topic to use the pilot lessons and then answer the exit questions in the plans. Revise the components and the teaching standards from what they get wrong.

**Done when:** students can trace an unseen string and an unseen process table and explain each choice.

## Phase 4: Chapter by chapter

Each chapter includes its remaining High and Medium tasks, its Arabic rewrite, and its review-page method cards.

| Order | Chapter | Focus | Reason |
| --- | --- | --- | --- |
| 1 | 8 Main Memory | Paging bits, fits, translation, drawing answers (OS8-09 to OS8-19) | Large mark share; Chapter 9 depends on it |
| 2 | 9 Virtual Memory | Valid bit, fault handling, Second-Chance, working set (OS9-04, OS9-08 to OS9-15) | Follows Chapter 8 directly |
| 3 | 6 CPU Scheduling | Priority direction, multiprocessors, Arabic (OS6-08, OS6-10 to OS6-16) | Completes the pilot chapter |
| 4 | 3 Processes | State trace, `fork()` method, buffers (OS3-03 to OS3-07, OS3-10 to OS3-14) | Needed for Chapter 5 |
| 5 | 5 Synchronization | Interleavings, broken protocols, semaphore traces (OS5-04 to OS5-11, OS5-13 to OS5-17) | Hardest reasoning in the course |
| 6 | 1 Introduction | Interrupt trace, DMA, dual mode (OS1-05 to OS1-12, OS1-15, OS1-16) | Smaller mark share |
| 7 | 2 OS Structures | `cp` scenario, structure costs, Arabic (OS2-02 to OS2-07, OS2-09 to OS2-14) | Smallest mark share |

This is the order for *improving* chapters. Students should still study them in course order. If the course is starting rather than ending, move Chapters 1, 2 and 3 to the front.

## Phase 5: Finish

- Low-priority tasks in all plans, plus EV-4 and EV-6.
- Mixed practice across chapters, where the student must first decide which method applies.
- A final check of links, terms and Arabic voice across the course.

## Working rules

- One lesson per change set, checked against section 10 of the teaching standards.
- Keep lesson and question IDs, since saved progress uses them.
- Recompute every number with the existing helpers and add a test.
- Do not remove an examinable point without recording why.
- Update tests that encode current counts on purpose; do not weaken them to make a change pass.

## Risks

| Risk | Response |
| --- | --- |
| Lessons grow longer | Replace cards and tables with the new teaching instead of adding to them |
| Checkpoints feel like interruptions | Two to four per lesson, only where later ideas depend on the answer |
| Students miss an automatic essay score | Explain the self-check list and show the model answer at once |
| Arabic becomes too casual or unclear | Native reader check before a chapter is accepted |
| Practice is mistaken for past exams | Separate label and separate storage |

## Status

| Chapter | State | Left open |
| --- | --- | --- |
| 8 Main Memory | Original lesson structure kept; prerequisite sentences before each part (R7), factual fixes and Egyptian Arabic added; labs, cheat sheet and checklist revised. Waiting for the owner's review | Per-option feedback (OS8-17), splitting Lesson 04 (OS8-13), lab prediction steps |
| 1 Introduction | Original structure kept; prerequisite sentences before all 32 parts, factual fixes, Egyptian Arabic in lessons and cheat sheet. Waiting for the owner's review | The passive/active process item is not cross-listed in this chapter's quiz (OS1-12); `Protection` lab keeps its layout |
| 2 OS Structures | Original structure kept; prerequisite sentences before all 21 parts, factual fixes, Egyptian Arabic in lessons, labs and cheat sheet. Waiting for the owner's review | near-duplicate quiz items (OS2-12) |
| 3 Processes | Original structure kept; prerequisite sentences before all 19 parts, factual fixes, Egyptian Arabic in lessons, labs and cheat sheet. Waiting for the owner's review | – |
| 5 Synchronization | Original structure kept; prerequisite sentences before all 13 parts, factual fixes, Egyptian Arabic in lessons, labs and cheat sheet. Waiting for the owner's review | – |
| 6 CPU Scheduling | Original structure kept; prerequisite sentences before all 19 parts, factual fixes, Egyptian Arabic in lessons, labs and cheat sheet. Waiting for the owner's review | lab edge case with context-switch time (OS6-13); two worked examples are also quiz items (OS6-05) |
| 9 Virtual Memory | Original structure kept; prerequisite sentences before all 17 parts, factual fixes, Egyptian Arabic in lessons, labs and cheat sheet. Waiting for the owner's review | per-option feedback |

The Arabic under the quiz questions (explanations, takeaways, option notes, essay checklists) is now Egyptian in all seven chapters.

Past exams (requested by the owner): `/exams` lists the ten unique final papers (Final 2025 was added on 2027-01-01; Q2.37–Q2.40 and Q4 are missing from the photos), and `/exams/<slug>` opens each one in full, in printed order. Data comes from the questions' `sourceRefs` (`data/papers.ts`), so nothing is duplicated.
