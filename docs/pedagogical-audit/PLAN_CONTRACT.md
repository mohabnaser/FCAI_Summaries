# Chapter plan contract

> **Read [OWNER_RULES.md](OWNER_RULES.md) first.** The owner's decisions there override this document.

Every file in `plans/` follows this. Headings are fixed; the content must be specific to the chapter.

## Rules

- Read the whole lesson, its quiz and its source before writing. Do not infer from headings.
- Cite `path:line` for claims about current content. Quote a few words so the claim can be checked.
- Do not give generic advice. Name the concept, say why the present explanation fails a beginner, and write what should replace it, with actual numbers, code, scenario or wording.
- Credit what already works and say to keep it.
- Recompute calculations. Report errors with the correct result and the source.
- Tag exam and content claims **[EXAM]** (paper and question), **[COURSE]** or **[GENERAL]**. Never invent frequency.
- If a source is missing, say so in section 2 and limit the accuracy verdict to match.
- Use component IDs `C-01` to `C-08` from `TEACHING_STANDARDS.md`. Fully describe anything chapter-specific.
- Priorities: **Critical** = incorrect, misleading or missing fundamentals. **High** = a gap that prevents understanding or solving. **Medium** = missing examples, exam practice or visuals. **Low** = wording and polish. Do not inflate.
- Write plain, direct English. Sample Arabic is Egyptian, with English technical terms.

## Required structure

1. `# <Course> · <Chapter>: Improvement Plan`, then a verdict of two to four sentences.
2. `## 1. Overview`: topics, learning objectives (observable verbs), prerequisites, files audited, and a table scoring the ten audit dimensions 1 to 5 with a one-line reason each. The dimensions, in this order: conceptual clarity, prerequisites, explanation depth, examples, problem-solving skills, exam alignment, visual learning, interactivity, common mistakes, content accuracy.
3. `## 2. Sources and accuracy`: sources compared, confirmed errors, questionable points, missing sources.
4. `## 3. Current state by section`: for every existing section, what it does, what works, and what is missing, rushed, compressed or unmotivated.
5. `## 4. Recommended teaching sequence`: the new order and why it is better. Then for each major concept: *Understand*, *Open with*, *Needs first*, *Explain in steps*, *Worked example* (complete, with intermediate results), *Visual or interaction*, *Exam patterns*, *Mistakes and edge cases*, *Checkpoint* (question, answer and feedback). Minor items may be grouped.
6. `## 5. Improvement tasks`: table with ID, priority, problem, solution, benefit, files, dependencies.
7. `## 6. Exam strategy`: verified patterns with question references, conceptual versus calculation, traps and variations, how to teach and practise each. Separate evidence from recommendation.
8. `## 7. Learning experience`: only interactions this chapter needs; for each: question answered, states, inputs, feedback. Say what to reuse.
9. `## 8. Completion criteria`: testable, including three or more unseen exit questions with expected answers.

Scope: the Operating Systems subject only (Chapters 1, 2, 3, 5, 6, 8, 9). Task IDs: `OS8-01`, where the first number is the chapter.
