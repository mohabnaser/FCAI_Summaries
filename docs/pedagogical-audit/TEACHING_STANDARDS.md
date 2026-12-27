# OS Teaching Standards

> **Read [OWNER_RULES.md](OWNER_RULES.md) first.** The owner's decisions there override this document.

Status: proposed, for review. Applies to every Operating Systems lesson written or revised after the audit. These are standards for *teaching decisions*; they do not prescribe one lesson layout. Where a standard needs platform support that does not exist yet, it names the component (`C-xx`) defined in section 8.

## 1. The test every lesson must pass

> A student who has never met the topic can read the lesson once, then solve a question whose numbers, wording or scenario they have not seen, and say why each step is valid.

A lesson that only helps a student *recognise* the right option fails, however complete its coverage is.

## 2. How a concept is introduced

| ID | Standard | How a reviewer checks it |
| --- | --- | --- |
| T1 | **Problem before name.** The first thing about a major concept is the situation that breaks without it. | Cover the technical term: does the opening still make sense and raise a question? |
| T2 | **One running scenario per lesson.** Reuse the same process, memory layout or workload while ideas are added to it. | Count the unrelated scenarios. More than two needs a reason. |
| T3 | **Concrete before symbolic.** A case with real numbers or real code comes before the formula, definition or notation. | Every formula has a numeric case above it. |
| T4 | **Mechanism before comparison.** A `versus` block or table may only compare things already taught one by one. | Each column header was explained earlier. |
| T5 | **Define at first use.** No term is used before it is explained or linked to the lesson that explains it. | Read in order and list undefined terms. |
| T6 | **State the prerequisite.** Say what must be known and link to it; give a two-line refresher when the lesson depends on it heavily. | The prerequisite line exists and its links resolve. |
| T7 | **Use an analogy only if it maps.** Say which part corresponds to which, and where the analogy stops being true. | The limit of the analogy is written down. |

Not every concept needs all of these. A term worth one line in the course material gets one line. Spend the effort where students must reason, calculate or discriminate.

## 3. Worked examples

- **E1. Show the decision, not just the arithmetic.** Each step has *what we do*, *why it is allowed or needed*, and *the intermediate result*.
- **E2. Fade the support.** Full worked example, then one with steps missing, then an independent problem.
- **E3. Vary one thing.** After an example, change one input and ask what changes. This is where boundary cases belong.
- **E4. Finish with a check.** Teach a way to verify the answer (totals, units, range, reverse calculation).
- **E5. Numbers must be verified.** Use source numbers where they exist. Recompute every result; use a tested helper such as `src/subjects/os/lib/` where there is one.
- **E6. Label new examples.** An example not in the lecture or an exam is marked as platform-authored.

## 4. Exam preparation

- **X1. Evidence levels.** Every exam statement carries one:
  - **[EXAM]** seen in a named paper, with question number.
  - **[COURSE]** in the lecture, textbook or notes provided.
  - **[GENERAL]** general CS knowledge. Never phrased as a prediction.
- **X2. Count honestly.** Duplicate copies of a paper count once. State the number of papers behind any "recurring" claim. One appearance is not a trend.
- **X3. Teach the pattern.** For each recurring pattern: recognition cue, givens and required, method, worked question, traps, variation, how to check.
- **X4. Preserve the printed wording.** If a stem or option is corrected, show the original and mark the correction. Never edit silently.
- **X5. Key provenance.** Distinguish an official key, a student's handwritten answer and an independent derivation.
- **X6. Explain the wrong options.** Feedback says which misunderstanding leads to each tempting distractor.
- **X7. Practise before revealing.** The student commits to an answer first.

## 5. Checkpoints and practice

- **P1.** Put a checkpoint after each idea that later ideas depend on, normally two to four per lesson. Do not add one after every paragraph.
- **P2.** Prefer predict, trace, calculate, find the error, or choose the next step. Use recall only for terms that are examined as recall.
- **P3.** Feedback gives the reason for right *and* wrong answers.
- **P4.** Platform-authored practice is stored and labelled separately from historical exam items and never enters exam-coverage counts.
- **P5.** Mix earlier topics into later practice where the student must choose the method.

## 6. Language

- **L1.** Arabic explanations are natural Egyptian Arabic, as a good teaching assistant would speak. They explain; they do not mirror the English sentence.
- **L2.** Established technical terms stay in English inside the Arabic text. Do not alternate between a term and its Arabic translation.
- **L3.** Keep one term per concept in a course. Record professor-specific terms and synonyms in the glossary instead of replacing them.
- **L4.** Exam stems, options and model answers stay in the exam's language.
- **L5.** One idea per paragraph, about three sentences at most. Cut a sentence that repeats the one before it.
- **L6.** Isolate code, formulas and addresses with `dir="ltr"` or the existing text helper, and check them in both directions.

Example of the change in register, using base and limit:

| Avoid | Prefer |
| --- | --- |
| يفرض سجلّا Base & Limit النطاق القانوني للعناوين. | الـ CPU مش هيسيب أي process توصل لأي مكان في الـ memory. قبل كل access بيسأل سؤالين: العنوان ده قبل بدايتك؟ ولا بعد نهايتك؟ |

## 7. Visuals and interaction

- **V1.** Write the question the visual answers before designing it. If a sentence or small table answers it, use that.
- **V2.** Match the form to the idea: change over time needs a timeline or stepper; layout needs a memory map; choice needs a decision tree; structure needs a labelled diagram.
- **V3.** In a simulator the student predicts before pressing *Next*, and the simulator states the reason for each step.
- **V4.** Use the same data as the lesson's example.
- **V5.** Controls work by keyboard, state changes are available as text, colour is never the only signal, and reduced motion is respected.
- **V6.** Prefer improving or reusing an existing visual to adding another.

## 8. Shared component proposals

Chapter plans refer to these IDs. Nothing here is implemented.

| ID | Component | Purpose | Starting point |
| --- | --- | --- | --- |
| C-01 | **Checkpoint** | One inline question with immediate feedback per option | New block; types and grading can draw on the OS quiz engine |
| C-02 | **Worked example** | Steps with action, reason and result; steps can be revealed or left blank | Extends the OS `steps` block |
| C-03 | **Attempt, hint, reveal** | Longer practice with hints and a model answer | SE `practice` block |
| C-04 | **Misconception** | Tempting belief, why it seems right, counterexample, correction | Extends the SE `myths` block |
| C-05 | **Exam pattern** | Cue, givens, method, traps, check, evidence tags | New block; replaces loose exam callouts where a real pattern exists |
| C-06 | **Predict mode** | Asks for the next state before a simulator advances | Wrapper for existing OS visuals |
| C-07 | **Prerequisite and link strip** | What you need first and where it is taught | New, small |
| C-08 | **Evidence and correction note** | Source, key provenance, printed versus corrected wording | New, small |

A plan that needs something chapter-specific describes it in full instead of adding it to this table.

## 9. What not to standardise

A scheduling lesson, a synchronization lesson and an OS-structures lesson should not look alike. Calculation topics (scheduling, paging, EAT) need worked examples and fading. Synchronization needs interleaving traces. Structure and design topics need trade-offs and contrasting cases. Memorised lists need grouping, retrieval practice and an example per item. Keep blocks that already teach well, even if they do not match a pattern above.

## 10. Review gate for a revised lesson

1. Every examinable point in the previous version is still present, or its removal is justified.
2. Every fact is traced to a source or tagged **[GENERAL]**.
3. Every number has been recomputed.
4. Each major concept meets T1 to T5, or the reviewer notes why not.
5. Each recurring exam pattern has a method, a worked question and an unseen variation.
6. An Egyptian Arabic speaker has read the Arabic aloud.
7. Two students new to the topic have tried the exit questions, and their errors have been used to revise the lesson.
