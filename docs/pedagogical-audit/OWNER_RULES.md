# Owner rules

Decisions and corrections from the project owner. They apply to **every OS chapter** and override the chapter plans, the teaching standards and the roadmap where they differ. When the owner asks for a change during a review, add it here so the next chapters start from it.

| # | Rule | Effect on the plans |
| --- | --- | --- |
| R1 | The audit and the work cover the OS subject only. | – |
| R2 | Do not add practice questions written for the site. | No checkpoints (C-01), no independent or faded problems, no platform practice store. Worked examples inside the teaching text are allowed. |
| R3 | Essays do not count towards the score. | The student ticks a self-check list beside the model answer. Built once for all chapters. |
| R4 | Lessons do not mention exams. | The test in `data/sections.test.ts` stays. Solving methods are taught as normal lesson content. |
| R5 | Leave printed exam questions, including ambiguous ones, as they are on the site now. | Tasks that restore, reword or re-key exam items are dropped: OS8-04, OS9-05, EV-1 and similar. |

## Changes requested during review

| # | Rule | Effect on the plans |
| --- | --- | --- |
| R6 | Students use the site **right before the exam**, not to study the subject from zero. Keep each lesson short and keep its **existing structure**: same parts, same blocks, same order. | The re-sequencing and the long worked traces in section 4 of every chapter plan are dropped. No new blocks. Factual fixes stay. |
| R7 | Before each part, add a few sentences that explain what the student must already know to understand it. | Write them in the part's `intro`: two to four short sentences, plain words, define any term the part uses without explaining. |
| R8 | Moving between quiz questions must show the next question **in full, without the student scrolling**. | Next, Previous, the navigator and Retry scroll to the question card, not to the quiz header above it. |
| R9 | Every past-exam question has a button that opens the lesson part explaining it, in a new tab, at any time. | A new question needs an entry in `src/subjects/os/data/lessonLinks.ts`, and a renamed part needs its title updated there; a test fails otherwise. The button is shown in past exams only. |

R6 and R7 came from the review of Chapter 8, where the first rewrite was too long.
