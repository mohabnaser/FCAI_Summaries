import type { ExamAudit } from '../../types'

/**
 * Chapter 8 (Main Memory) full final-exam audit across all 11 audited papers
 * (the 11 PDFs in `exams/` and the photos of Final 2025, 10 unique final examinations, 501 total items).
 *
 * Uses the exact same item-counting convention as Chapters 1–6 so every paper’s `totalItems`
 * matches 1-to-1 and sums to 501.
 *
 * `final_2020 Q2.30` (TLB not necessarily saved on context switch) is owned by Chapter 3
 * and cross-referenced here without duplicating its implementation.
 */
export const chapter8ExamAudits: ExamAudit[] = [
  {
    chapterId: 'chapter-8',
    examId: 'final_2025',
    totalItems: 43,
    relevantIds: ['Q1.5', 'Q1.6', 'Q1.8', 'Q2.33', 'Q2.34', 'Q2.35', 'Q2.36'],
    excludedGroups: [
      { ids: 'Q1.11, Q1.16, Q1.18, Q1.19, Q2.21', count: 5, reason: 'OS roles, dual mode and interrupts (Chapter 1).' },
      { ids: 'Q2.23', count: 1, reason: 'System calls (Chapter 2).' },
      { ids: 'Q1.14, Q1.15, Q1.17, Q2.24, Q2.25', count: 5, reason: 'Ready queue, IPC, pipes, termination and the process concept (Chapter 3).' },
      { ids: 'Q1.1, Q1.20, Q2.30, Q2.31, Q2.32, Q6, Q7', count: 7, reason: 'Critical sections, mutex, bounded buffer and readers–writers (Chapter 5).' },
      { ids: 'Q1.4, Q1.7, Q1.10, Q1.12, Q1.13, Q2.26, Q2.27, Q2.28, Q2.29, Q5.1, Q5.2, Q5.3, Q5.4', count: 13, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.2, Q1.3, Q1.9, Q2.22, Q3', count: 5, reason: 'Demand paging, page replacement and thrashing (Chapter 9).' },
    ],
    notes: [
      'Q2.36: only option (a) is visible in the photos; options (b)–(d) are reconstructed.',
      'Q2.34: options (a) and (c) are both real drawbacks of best-fit, so the item is shown for review and not scored.',
      'The photos do not show Q2.37–Q2.40 or Q4, so they are not counted here.',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_2024',
    totalItems: 66,
    relevantIds: [
      'Q1.9', 'Q1.10', 'Q1.11', 'Q1.12', 'Q1.13', 'Q1.14', 'Q1.15', 'Q1.16',
      'Q1.17', 'Q1.18', 'Q1.19', 'Q1.20', 'Q1.21', 'Q1.22', 'Q1.23',
      'Q2.2a', 'Q2.2b', 'Q2.2c',
    ],
    excludedGroups: [
      { ids: 'Q1.1–Q1.8', count: 8, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.24–Q1.37', count: 14, reason: 'Virtual memory, demand paging, COW, page replacement, thrashing (Chapter 9).' },
      { ids: 'Q1.38–Q1.60', count: 23, reason: 'Synchronization, processes, OS structures and introduction (Chapters 1, 2, 3 and 5).' },
      { ids: 'Q2.1, Q2.3a', count: 2, reason: 'Scheduling evaluation and RR calculation (Chapter 6).' },
      { ids: 'Q2.3b', count: 1, reason: 'Page-replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q1.21 (50-percent rule): option (c) wording clarified to match the exact lecture formula (0.5N additional blocks lost per N allocated = 1/3 of memory unusable) so the item scores cleanly.',
      'Q1.22: minor distractor typo (“Table lookaside buffer” → “Translation lookaside buffer”) corrected; answer remains (d) None of the answers because STLR is omitted.',
      'Q2.2a–Q2.2c share implementations with Final 2023 Q5a–Q5c.',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_2023',
    totalItems: 74,
    relevantIds: [
      'Q1.12', 'Q1.13', 'Q1.14', 'Q1.15', 'Q1.16', 'Q1.17', 'Q1.18',
      'Q2.47', 'Q2.48', 'Q2.49', 'Q2.51', 'Q2.58',
      'Q3.65', 'Q3.66', 'Q3.67',
      'Q5a', 'Q5b', 'Q5c',
    ],
    excludedGroups: [
      { ids: 'Q1.1–Q1.11', count: 11, reason: 'Virtual memory, demand paging, page replacement, frame allocation, thrashing (Chapter 9).' },
      { ids: 'Q1.19–Q1.30', count: 12, reason: 'CPU scheduling, synchronization, IPC, OS services and dual mode (Chapters 1, 2, 3, 5 and 6).' },
      { ids: 'Q2.31–Q2.46', count: 16, reason: 'Kernel, processes, semaphores, CLI/GUI, boot and scheduling (Chapters 1–3, 5 and 6).' },
      { ids: 'Q2.50, Q2.52–Q2.57', count: 7, reason: 'Global/local replacement, thrashing vs swapping, virtual memory, dirty bit, Belady, working set (Chapter 9).' },
      { ids: 'Q2.59–Q2.60', count: 2, reason: 'Zero-capacity IPC and ready queue (Chapters 3 and 6).' },
      { ids: 'Q3.61–Q3.64', count: 4, reason: 'CPU scheduling calculations (Chapter 6).' },
      { ids: 'Q3.68–Q3.70', count: 3, reason: 'Page-replacement calculations (Chapter 9).' },
      { ids: 'Q4', count: 1, reason: 'System calls, system programs and parameter passing (Chapter 2).' },
    ],
    notes: [
      'All 18 items match the student-annotated copy (Undated A / final_nodate) 1-for-1.',
      'Q3.65–Q3.67 verify 64 KB / 16 frames = 4 KB pages (12 offset bits) and 16 − 3 kernel frames = 13 max user pages.',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_nodate',
    totalItems: 74,
    relevantIds: [
      'Q1.12', 'Q1.13', 'Q1.14', 'Q1.15', 'Q1.16', 'Q1.17', 'Q1.18',
      'Q2.47', 'Q2.48', 'Q2.49', 'Q2.51', 'Q2.58',
      'Q3.65', 'Q3.66', 'Q3.67',
      'Q5a', 'Q5b', 'Q5c',
    ],
    excludedGroups: [
      { ids: 'Q1.1–Q1.11', count: 11, reason: 'Virtual memory, demand paging, page replacement, frame allocation, thrashing (Chapter 9).' },
      { ids: 'Q1.19–Q1.30', count: 12, reason: 'CPU scheduling, synchronization, IPC, OS services and dual mode (Chapters 1, 2, 3, 5 and 6).' },
      { ids: 'Q2.31–Q2.46', count: 16, reason: 'Kernel, processes, semaphores, CLI/GUI, boot and scheduling (Chapters 1–3, 5 and 6).' },
      { ids: 'Q2.50, Q2.52–Q2.57', count: 7, reason: 'Global/local replacement, thrashing vs swapping, virtual memory, dirty bit, Belady, working set (Chapter 9).' },
      { ids: 'Q2.59–Q2.60', count: 2, reason: 'Zero-capacity IPC and ready queue (Chapters 3 and 6).' },
      { ids: 'Q3.61–Q3.64', count: 4, reason: 'CPU scheduling calculations (Chapter 6).' },
      { ids: 'Q3.68–Q3.70', count: 3, reason: 'Page-replacement calculations (Chapter 9).' },
      { ids: 'Q4', count: 1, reason: 'System calls, system programs and parameter passing (Chapter 2).' },
    ],
    notes: [
      'Undated A is a 100% identical student-annotated copy of Final 2023; all 18 Chapter 8 items share Final 2023 implementations.',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_2020',
    totalItems: 77,
    relevantIds: [
      'Q1.18', 'Q1.19', 'Q2.30',
      'Q2.51', 'Q2.52', 'Q2.53', 'Q2.54', 'Q2.55', 'Q2.56', 'Q2.57', 'Q2.58', 'Q2.59',
      'Q3.67', 'Q3.68', 'Q3.69', 'Q3.70', 'Q3.71',
      'Q4', 'Q5',
    ],
    excludedGroups: [
      { ids: 'Q1.1–Q1.17', count: 17, reason: 'Chapters 1–6 T/F items.' },
      { ids: 'Q1.20', count: 1, reason: 'FIFO Belady anomaly (Chapter 9).' },
      { ids: 'Q2.21–Q2.29, Q2.31–Q2.50', count: 29, reason: 'Chapters 1–3, 5 and 6 MCQs.' },
      { ids: 'Q2.60', count: 1, reason: 'Thrashing definition (Chapter 9).' },
      { ids: 'Q3.61–Q3.66', count: 6, reason: 'Semaphore misuse and CPU scheduling calculations (Chapters 5 and 6).' },
      { ids: 'Q3.72–Q3.75', count: 4, reason: 'Page-replacement calculations (Chapter 9).' },
    ],
    notes: [
      'Q2.30 (TLB need not be saved on context switch) is owned by Chapter 3 and cross-referenced in Chapter 8 Paging.',
      'Q4 Part 3 bridges to Chapter 9 (why virtual memory is easier with paging than segmentation).',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_2019_spring',
    totalItems: 31,
    relevantIds: ['Q1.18', 'Q1.19', 'Q1.20', 'Q2d', 'Q2e', 'Q7'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.17, Q2a–Q2c, Q3–Q6', count: 24, reason: 'Chapters 1–6 items.' },
      { ids: 'Q8', count: 1, reason: '3-frame page-replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Official typed professor answer key verified for all 6 items: Q1.18 (F), Q1.19 (F), Q1.20 (T), Q2d, Q2e, and Q7 (First/Best/Worst-fit).',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_2019_fall',
    totalItems: 23,
    relevantIds: ['Q1.12', 'Q1.13', 'Q7'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.11, Q2–Q6', count: 16, reason: 'Chapters 1–6 items.' },
      { ids: 'Q1.14–Q1.16, Q8', count: 4, reason: 'Virtual memory, local replacement, thrashing and 4-frame page replacement (Chapter 9).' },
    ],
    notes: [
      'Official typed professor answer key verified for Q1.12 (F) and Q1.13 (T); Q7 tests logical-to-physical conversion with worked examples for Contiguous, Paging, and Segmentation.',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_nodate2',
    totalItems: 27,
    relevantIds: ['Q1.14', 'Q1.15', 'Q8'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.13, Q2–Q7', count: 22, reason: 'Chapters 1–6 items.' },
      { ids: 'Q1.16, Q9', count: 2, reason: 'Local page replacement and algorithm ranking / Belady anomaly (Chapter 9).' },
    ],
    notes: [
      'Final 2018 (blank copy 7- and answered copy 4-): Q1.14 (Internal), Q1.15 (Segmentation), and Q8 (paging protection, power-of-2 page size, reentrant sharing).',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_2017',
    totalItems: 27,
    relevantIds: ['Q1.14', 'Q1.15', 'Q1.16', 'Q1.17', 'Q6'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.13, Q2–Q5', count: 17, reason: 'Chapters 1–6 items.' },
      { ids: 'Q1.18–Q1.20, Q7–Q8', count: 5, reason: 'Virtual memory, lazy swapper, thrashing and page replacement (Chapter 9).' },
    ],
    notes: [
      'Q1.16, Q1.17 share official keys with Final 2019 Fall Q1.12–Q1.13; Q6 shares its implementation and official key with Final 2019 Spring Q7.',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_2016',
    totalItems: 29,
    relevantIds: ['Q8'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.20, Q2–Q7', count: 27, reason: 'Chapters 1–6 items.' },
      { ids: 'Q9', count: 1, reason: '5-frame page-replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q8 is implemented as an interactive atomic 3×3 comparison matrix (Contiguous vs. Pure Segmentation vs. Pure Paging across external frag, internal frag, and code sharing).',
    ],
  },
  {
    chapterId: 'chapter-8',
    examId: 'final_2015',
    totalItems: 30,
    relevantIds: ['Q1.18', 'Q1.19', 'Q1.20', 'Q3d', 'Q7'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.17, Q2, Q3a–Q3c, Q4–Q6', count: 24, reason: 'Chapters 1–6 items.' },
      { ids: 'Q8', count: 1, reason: '3-frame page-replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q1.18–Q1.20 and Q3d match Final 2019 Spring verbatim (typo “Continuous” corrected to “Contiguous” on Q1.20); Q7 computes logical (13 bits) and physical (15 bits) widths for 8 pages × 1024 words on 32 frames.',
    ],
  },
]
