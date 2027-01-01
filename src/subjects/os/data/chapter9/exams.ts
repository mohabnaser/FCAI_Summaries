import type { ExamAudit } from '../../types'

/**
 * Chapter 9 (Virtual Memory) full final-exam audit across all 11 audited papers
 * (the 11 PDFs in `exams/` and the photos of Final 2025, 10 unique final examinations, 506 total items).
 *
 * Uses the exact same item-counting convention as Chapters 1–8 so every paper’s `totalItems`
 * matches 1-to-1 and sums to 506.
 *
 * `final_2020 Q4` (Part 3: why virtual memory is easier with paging than segmentation) is owned
 * by Chapter 8 and cross-referenced in Chapter 9 Lesson 1 without duplicating its implementation.
 */
export const chapter9ExamAudits: ExamAudit[] = [
  {
    chapterId: 'chapter-9',
    examId: 'final_2025',
    totalItems: 48,
    relevantIds: ['Q1.2', 'Q1.3', 'Q1.9', 'Q2.22', 'Q2.39', 'Q2.40', 'Q3b'],
    excludedGroups: [
      { ids: 'Q1.11, Q1.16, Q1.18, Q1.19, Q2.21', count: 5, reason: 'OS roles, dual mode and interrupts (Chapter 1).' },
      { ids: 'Q2.23', count: 1, reason: 'System calls (Chapter 2).' },
      { ids: 'Q1.14, Q1.15, Q1.17, Q2.24, Q2.25', count: 5, reason: 'Ready queue, IPC, pipes, termination and the process concept (Chapter 3).' },
      { ids: 'Q1.1, Q1.20, Q2.30, Q2.31, Q2.32, Q6, Q7', count: 7, reason: 'Critical sections, mutex, bounded buffer and readers–writers (Chapter 5).' },
      { ids: 'Q1.4, Q1.7, Q1.10, Q1.12, Q1.13, Q2.26, Q2.27, Q2.28, Q2.29, Q5.1, Q5.2, Q5.3, Q5.4', count: 13, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.5, Q1.6, Q1.8, Q2.33, Q2.34, Q2.35, Q2.36, Q2.37, Q2.38, Q3a', count: 10, reason: 'Base and limit registers, fragmentation, segmentation, paging and best-fit (Chapter 8).' },
    ],
    notes: [
      'Q3b uses the same 20-reference string as Final 2015 Q8 but asks for LRU and FIFO only, with a frame table, so it keeps its own implementation.',
      'The paper prints the number Q3 twice and has no Q4. The TLB question is Q3a here and the frame table is Q3b.',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_2024',
    totalItems: 66,
    relevantIds: [
      'Q1.24', 'Q1.25', 'Q1.26', 'Q1.27', 'Q1.28', 'Q1.29', 'Q1.30',
      'Q1.31', 'Q1.32', 'Q1.33', 'Q1.34', 'Q1.35', 'Q1.36', 'Q1.37',
      'Q2.3b',
    ],
    excludedGroups: [
      { ids: 'Q1.1–Q1.8', count: 8, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.9–Q1.23', count: 15, reason: 'Main memory: base/limit, binding, dynamic linking, contiguous allocation, segmentation, paging, TLB, inverted page tables (Chapter 8).' },
      { ids: 'Q1.38–Q1.60', count: 23, reason: 'Synchronization, processes, OS structures and introduction (Chapters 1, 2, 3 and 5).' },
      { ids: 'Q2.1, Q2.3a', count: 2, reason: 'Scheduling evaluation and RR calculation (Chapter 6).' },
      { ids: 'Q2.2a–Q2.2c', count: 3, reason: 'Logical-to-physical address translation diagrams (Chapter 8).' },
    ],
    notes: [
      'Q1.26 (Belady’s Anomaly): distractor (d) cleaned from “Clock” to “LFU” so (a) FIFO is unambiguously unique while post-submission notes also document that Clock/Second-Chance can exhibit Belady’s anomaly (tested directly in Final 2018 Q9).',
      'Q1.34 & Q1.35: minor grammar typo (“that is uses”) and duplicate synonym distractors (“Enhanced clock algorithm” / “Second chance” alongside “Enhanced second chance” / “Clock”) cleaned so both score unambiguously.',
      'Q1.27 (truncated option d) and Q1.31 (singular “fault”) typos cleaned.',
      'Q2.3b uses the 22-reference slide string (7,0,1,...,7,0,1) with 3 frames → LRU = 12, FIFO = 15, Optimal = 9.',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_2023',
    totalItems: 74,
    relevantIds: [
      'Q1.1', 'Q1.2', 'Q1.3', 'Q1.4', 'Q1.5', 'Q1.6', 'Q1.7', 'Q1.8', 'Q1.9', 'Q1.10', 'Q1.11',
      'Q2.50', 'Q2.52', 'Q2.53', 'Q2.54', 'Q2.55', 'Q2.56', 'Q2.57',
      'Q3.68', 'Q3.69', 'Q3.70',
    ],
    excludedGroups: [
      { ids: 'Q1.12–Q1.18', count: 7, reason: 'Base/limit, compaction, segmentation, STLR, TLB, paging fragmentation (Chapter 8).' },
      { ids: 'Q1.19–Q1.30', count: 12, reason: 'CPU scheduling, synchronization, IPC, OS services and dual mode (Chapters 1, 2, 3, 5 and 6).' },
      { ids: 'Q2.31–Q2.46', count: 16, reason: 'Kernel, processes, semaphores, CLI/GUI, boot and scheduling (Chapters 1–3, 5 and 6).' },
      { ids: 'Q2.47–Q2.49, Q2.51, Q2.58', count: 5, reason: 'Logical/physical, dynamic loading, contiguous allocation, TLB, internal fragmentation (Chapter 8).' },
      { ids: 'Q2.59–Q2.60', count: 2, reason: 'Zero-capacity IPC and ready queue (Chapters 3 and 6).' },
      { ids: 'Q3.61–Q3.64', count: 4, reason: 'CPU scheduling calculations (Chapter 6).' },
      { ids: 'Q3.65–Q3.67', count: 3, reason: 'Paging bit-width and max user pages calculations (Chapter 8).' },
      { ids: 'Q4', count: 1, reason: 'System calls, system programs and parameter passing (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Logical-to-physical address translation diagrams (Chapter 8).' },
    ],
    notes: [
      'All 21 items match the student-annotated copy (Undated A / final_nodate) 1-for-1.',
      'Q1.3 typo (“page fault routing” → “page fault routine”) corrected; Q2.50 printing duplicate (options b and c were word-for-word identical on the original paper) resolved by replacing option (c) with a distinct distractor.',
      'Q1.6 tests the exact timing trap: zero-fill-on-demand pages are zeroed BEFORE being allocated, not “while” being allocated (False).',
      'Q3.69 explicitly asks for FIFO page REPLACEMENTS (15 faults − 3 initial empty frames = 12 replacements).',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_nodate',
    totalItems: 74,
    relevantIds: [
      'Q1.1', 'Q1.2', 'Q1.3', 'Q1.4', 'Q1.5', 'Q1.6', 'Q1.7', 'Q1.8', 'Q1.9', 'Q1.10', 'Q1.11',
      'Q2.50', 'Q2.52', 'Q2.53', 'Q2.54', 'Q2.55', 'Q2.56', 'Q2.57',
      'Q3.68', 'Q3.69', 'Q3.70',
    ],
    excludedGroups: [
      { ids: 'Q1.12–Q1.18', count: 7, reason: 'Main memory T/F items (Chapter 8).' },
      { ids: 'Q1.19–Q1.30', count: 12, reason: 'Chapters 1–6 T/F items.' },
      { ids: 'Q2.31–Q2.46', count: 16, reason: 'Chapters 1–6 MCQs.' },
      { ids: 'Q2.47–Q2.49, Q2.51, Q2.58', count: 5, reason: 'Main memory MCQs (Chapter 8).' },
      { ids: 'Q2.59–Q2.60', count: 2, reason: 'Chapters 3 and 6 MCQs.' },
      { ids: 'Q3.61–Q3.64', count: 4, reason: 'CPU scheduling calculations (Chapter 6).' },
      { ids: 'Q3.65–Q3.67', count: 3, reason: 'Paging bit calculations (Chapter 8).' },
      { ids: 'Q4', count: 1, reason: 'System calls and parameter passing (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address-translation diagrams (Chapter 8).' },
    ],
    notes: [
      'Undated A is a 100% identical student-annotated copy of Final 2023; all 21 Chapter 9 items share Final 2023 implementations.',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_2020',
    totalItems: 77,
    relevantIds: ['Q1.20', 'Q2.60', 'Q3.72', 'Q3.73', 'Q3.74', 'Q3.75', 'Q4'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.17', count: 17, reason: 'Chapters 1–6 T/F items.' },
      { ids: 'Q1.18–Q1.19', count: 2, reason: 'MMU mapping direction and page table in RAM (Chapter 8).' },
      { ids: 'Q2.21–Q2.50', count: 30, reason: 'Chapters 1–6 MCQs.' },
      { ids: 'Q2.51–Q2.59', count: 9, reason: 'Dynamic loading, swapping, logical address, relocation, fragmentation, paging, TLB, segmentation (Chapter 8).' },
      { ids: 'Q3.61–Q3.66', count: 6, reason: 'Semaphore misuse and CPU scheduling calculations (Chapters 5 and 6).' },
      { ids: 'Q3.67–Q3.71', count: 5, reason: 'Paging bit widths and dynamic hole allocation calculations (Chapter 8).' },
      { ids: 'Q5', count: 1, reason: 'Alternative page-table structures essay (Chapter 8).' },
    ],
    notes: [
      'Q4 (Part 3: why virtual memory is easier with paging than segmentation) is owned by Chapter 8 and cross-referenced in Chapter 9 Lesson 1.',
      'Q3.72–Q3.75 test the classic Belady string (A,B,C,D,A,B,E,A,B,C,D,E) — carefully alternating between page faults (Q3.72 = 9, Q3.74 = 7) and page replacements (Q3.73 = 7, Q3.75 = 6).',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_2019_spring',
    totalItems: 31,
    relevantIds: ['Q8'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.17, Q2a–Q2c, Q3–Q6', count: 24, reason: 'Chapters 1–6 items.' },
      { ids: 'Q1.18–Q1.20, Q2d–Q2e, Q7', count: 6, reason: 'Main memory items (Chapter 8).' },
    ],
    notes: [
      'Official typed professor answer key verified for Q8 (20-ref 3-frame page replacement: LRU = 12, FIFO = 15, Optimal = 9); shares canonical implementation with Final 2015 Q8 and Final 2017 Q8.',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_2019_fall',
    totalItems: 23,
    relevantIds: ['Q1.14', 'Q1.15', 'Q1.16', 'Q8'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.11, Q2–Q6', count: 16, reason: 'Chapters 1–6 items.' },
      { ids: 'Q1.12–Q1.13, Q7', count: 3, reason: 'Main memory items (Chapter 8).' },
    ],
    notes: [
      'Official typed professor answer key verified for all 4 items: Q1.14 (T, shared with Final 2017 Q1.18), Q1.15 (T), Q1.16 (T, minor grammar “decrease” → “decreases”), and Q8 (4 frames: FIFO 14/10, LRU 10/6, Optimal 8/4).',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_nodate2',
    totalItems: 27,
    relevantIds: ['Q1.16', 'Q9'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.13, Q2–Q7', count: 22, reason: 'Chapters 1–6 items.' },
      { ids: 'Q1.14–Q1.15, Q8', count: 3, reason: 'Main memory items (Chapter 8).' },
    ],
    notes: [
      'Final 2018: Q1.16 (“Local”) and Q9 implemented as an interactive atomic matrix ranking Optimal → LRU → Second-chance → FIFO and identifying Belady’s Anomaly membership (both FIFO and Second-chance suffer it; Optimal and LRU do not).',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_2017',
    totalItems: 27,
    relevantIds: ['Q1.18', 'Q1.19', 'Q1.20', 'Q7', 'Q8'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.13, Q2–Q5', count: 17, reason: 'Chapters 1–6 items.' },
      { ids: 'Q1.14–Q1.17, Q6', count: 5, reason: 'Main memory items (Chapter 8).' },
    ],
    notes: [
      'Q1.18 shares its official key with Final 2019 Fall Q1.14; Q8 shares its 20-ref 3-frame implementation and official key with Final 2015 Q8 & Final 2019 Spring Q8; Q7 is the dedicated 3-part Thrashing essay (cause, detection, elimination).',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_2016',
    totalItems: 29,
    relevantIds: ['Q9'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.20, Q2–Q7', count: 27, reason: 'Chapters 1–6 items.' },
      { ids: 'Q8', count: 1, reason: 'Contiguous vs segmentation vs paging comparison (Chapter 8).' },
    ],
    notes: [
      'Q9 is implemented as an interactive atomic matrix for 5 frames on the 20-ref string (FIFO = 10, Optimal = 7, LRU = 8).',
    ],
  },
  {
    chapterId: 'chapter-9',
    examId: 'final_2015',
    totalItems: 30,
    relevantIds: ['Q8'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.17, Q2, Q3a–Q3c, Q4–Q6', count: 24, reason: 'Chapters 1–6 items.' },
      { ids: 'Q1.18–Q1.20, Q3d, Q7', count: 5, reason: 'Main memory items (Chapter 8).' },
    ],
    notes: [
      'Q8 matches Final 2019 Spring Q8 verbatim (and Final 2017 Q8 with reordered subparts) and shares its official typed professor key (LRU = 12, FIFO = 15, Optimal = 9).',
    ],
  },
]
