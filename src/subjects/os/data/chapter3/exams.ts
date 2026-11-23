import type { ExamAudit } from '../../types'

/**
 * Chapter 3 audit of the same five past final papers (318 total items), with the
 * counting convention of Chapters 1 and 2 (one item per MCQ/TF prompt, per fill-in
 * sentence, per definition or essay part), so each paper's total matches exactly.
 *
 * “Relevant” = tests a concept taught in the Chapter 3 lecture. Items that
 * Chapter 1 or 2 already implements (process definition, fork, IPC models and operations,
 * degree of multiprogramming) are relevant here too and map to those implementations
 * as cross-references — never re-implemented.
 */
export const chapter3ExamAudits: ExamAudit[] = [
  {
    chapterId: 'chapter-3',
    examId: 'final_2024',
    totalItems: 66,
    relevantIds: ['Q1.39', 'Q1.41', 'Q1.42', 'Q1.43', 'Q1.45', 'Q1.46', 'Q1.47', 'Q1.49', 'Q1.50', 'Q1.51', 'Q1.52', 'Q1.53'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.8', count: 8, reason: 'CPU scheduling (dispatch latency, algorithms, aging — Chapter 6).' },
      { ids: 'Q1.9–Q1.37', count: 29, reason: 'Main memory and virtual memory (including copy-on-write — Chapters 8–9).' },
      { ids: 'Q1.38', count: 1, reason: 'Race condition (Chapter 5).' },
      { ids: 'Q1.40', count: 1, reason: 'Command interpreter (Chapter 2).' },
      { ids: 'Q1.44', count: 1, reason: 'Objective of multiprogramming (Chapter 1).' },
      { ids: 'Q1.48', count: 1, reason: 'Critical-section requirements (Chapter 5).' },
      { ids: 'Q1.54–Q1.56', count: 3, reason: 'Layered approach, policy/mechanism, hybrid systems (Chapter 2).' },
      { ids: 'Q1.57–Q1.60', count: 4, reason: 'Semaphores and readers–writers (Chapter 5).' },
      { ids: 'Q2.1', count: 1, reason: 'CPU-scheduling evaluation methods (Chapter 6).' },
      { ids: 'Q2.2a–Q2.2c', count: 3, reason: 'Logical-to-physical address translation (Chapter 8).' },
      { ids: 'Q2.3a', count: 1, reason: 'Round-robin scheduling calculation (Chapter 6).' },
      { ids: 'Q2.3b', count: 1, reason: 'Page-replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q1.39 (fork) and Q1.49 (send & receive) are implemented in Chapter 2; Q1.47 (degree of multiprogramming) in Chapter 1. All three are taught again in Chapter 3 and are cross-referenced.',
      'Q1.51 is the same item as Final 2023 Q2.59 (and Undated A Q2.59) and shares its implementation.',
    ],
  },
  {
    chapterId: 'chapter-3',
    examId: 'final_2023',
    totalItems: 74,
    relevantIds: ['Q1.28', 'Q2.32', 'Q2.33', 'Q2.35', 'Q2.37', 'Q2.38', 'Q2.59', 'Q2.60'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.27', count: 27, reason: 'Virtual memory, main memory, CPU scheduling and synchronization.' },
      { ids: 'Q1.29–Q1.30', count: 2, reason: 'OS services (Chapter 2) and dual-mode operation (Chapter 1).' },
      { ids: 'Q2.31', count: 1, reason: 'Kernel modules (Chapter 1).' },
      { ids: 'Q2.34', count: 1, reason: 'Multiprogramming environment (Chapter 1).' },
      { ids: 'Q2.36', count: 1, reason: 'Multiprogramming vs time-sharing (Chapter 1).' },
      { ids: 'Q2.39–Q2.58', count: 20, reason: 'Semaphores, GUI vs CLI, system boot, CPU scheduling, main memory and virtual memory.' },
      { ids: 'Q3.61–Q3.70', count: 10, reason: 'CPU-scheduling, paging and page-replacement calculations.' },
      { ids: 'Q4', count: 1, reason: 'System calls, system programs and parameter passing (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address-translation diagrams (Chapter 8).' },
    ],
    notes: [
      'Q2.37 (fork and exit) and Q2.38 (two IPC models) are implemented in Chapter 2 and cross-referenced in sections 3 and 4.',
      'Q1.4 (no context switch during demand paging) mentions context switching but tests demand paging, so it stays excluded.',
    ],
  },
  {
    chapterId: 'chapter-3',
    examId: 'final_nodate',
    totalItems: 74,
    relevantIds: ['Q1.28', 'Q2.32', 'Q2.33', 'Q2.35', 'Q2.37', 'Q2.38', 'Q2.59', 'Q2.60'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.27', count: 27, reason: 'Virtual memory, main memory, CPU scheduling and synchronization.' },
      { ids: 'Q1.29–Q1.30', count: 2, reason: 'OS services (Chapter 2) and dual-mode operation (Chapter 1).' },
      { ids: 'Q2.31', count: 1, reason: 'Kernel modules (Chapter 1).' },
      { ids: 'Q2.34', count: 1, reason: 'Multiprogramming environment (Chapter 1).' },
      { ids: 'Q2.36', count: 1, reason: 'Multiprogramming vs time-sharing (Chapter 1).' },
      { ids: 'Q2.39–Q2.58', count: 20, reason: 'Semaphores, GUI vs CLI, system boot, CPU scheduling, main memory and virtual memory.' },
      { ids: 'Q3.61–Q3.70', count: 10, reason: 'CPU-scheduling, paging and page-replacement calculations.' },
      { ids: 'Q4', count: 1, reason: 'System calls, system programs and parameter passing (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address-translation diagrams (Chapter 8).' },
    ],
    notes: [
      'Undated A is a scanned student-annotated copy of Final 2023; all eight Chapter 3 items share Final 2023 implementations.',
      'The handwritten marks on this copy agree with the implemented answers: Q1.28 F, Q2.32 d, Q2.33 c, Q2.35 c, Q2.59 b, Q2.60 c.',
    ],
  },
  {
    chapterId: 'chapter-3',
    examId: 'final_nodate2',
    totalItems: 27,
    relevantIds: ['Q1.5', 'Q1.7', 'Q1.8', 'Q1.12', 'Q3', 'Q4'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.4', count: 4, reason: 'Kernel, trap, caching, DMA (Chapter 1).' },
      { ids: 'Q1.6', count: 1, reason: 'API (Chapter 2).' },
      { ids: 'Q1.9–Q1.11', count: 3, reason: 'Response time (Chapter 1), bootstrap program (Chapter 1), FCFS problem (Chapter 6).' },
      { ids: 'Q1.13–Q1.16', count: 4, reason: 'Multilevel feedback queue, fragmentation, segmentation, local replacement.' },
      { ids: 'Q2', count: 1, reason: 'Dual-mode operation (Chapter 1).' },
      { ids: 'Q5', count: 1, reason: 'Atomic hardware instructions and critical sections (Chapter 5).' },
      { ids: 'Q6a–Q6d', count: 4, reason: 'CPU-scheduling Gantt charts and metrics (Chapter 6).' },
      { ids: 'Q7', count: 1, reason: 'CPU-scheduling evaluation methods (Chapter 6).' },
      { ids: 'Q8', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q9', count: 1, reason: 'Page-replacement ranking (Chapter 9).' },
    ],
    notes: [
      'Q1.5 (“a ___ is a program in execution”) is implemented in Chapter 1 and Q1.8 (shared memory and message passing) in Chapter 2; both are cross-referenced.',
      'Q3 (direct vs indirect) and Q4 (sockets, RPC, pipes, RMI) were excluded from Chapters 1 and 2 as Chapter 3 material and are implemented here.',
    ],
  },
  {
    chapterId: 'chapter-3',
    examId: 'final_2020',
    totalItems: 77,
    relevantIds: [
      'Q1.11',
      'Q1.12',
      'Q1.13',
      'Q2.23',
      'Q2.24',
      'Q2.25',
      'Q2.26',
      'Q2.27',
      'Q2.29',
      'Q2.30',
      'Q2.33',
      'Q2.34',
      'Q2.35',
      'Q2.36',
      'Q2.37',
      'Q2.42',
      'Q2.44',
    ],
    excludedGroups: [
      { ids: 'Q1.1–Q1.10', count: 10, reason: 'Chapter 1 and Chapter 2 true/false items.' },
      { ids: 'Q1.14–Q1.20', count: 7, reason: 'CPU scheduling, synchronization, MMU, page tables, FIFO anomaly.' },
      { ids: 'Q2.21–Q2.22', count: 2, reason: 'Command interpreter (Chapter 2) and uniprogramming (Chapter 1).' },
      { ids: 'Q2.28', count: 1, reason: 'Objective of multiprogramming (Chapter 1).' },
      { ids: 'Q2.31–Q2.32', count: 2, reason: 'Mutual exclusion and process synchronization (Chapter 5).' },
      { ids: 'Q2.38–Q2.41', count: 4, reason: 'Bootstrap, trap, DMA (Chapter 1) and layered approach (Chapter 2).' },
      { ids: 'Q2.43', count: 1, reason: 'When preemptive scheduling occurs (Chapter 6).' },
      { ids: 'Q2.45–Q2.60', count: 16, reason: 'CPU scheduling, main memory, paging, TLB, segmentation, thrashing.' },
      { ids: 'Q3.61–Q3.75', count: 15, reason: 'Semaphores, round robin, paging bits, allocation, page replacement.' },
      { ids: 'Q4', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q5', count: 1, reason: 'Alternative page-table structures (Chapter 8).' },
    ],
    notes: [
      'Q2.23 (fork) and Q2.33 (receive & send) are implemented in Chapter 2; Q2.27 (degree of multiprogramming) in Chapter 1. All three are cross-referenced.',
      'Q2.29 reverses the textbook item “if all processes are I/O bound …” to CPU-bound. The first blank (full) is certain; the second is not stated in the source, so the item is shown for review and excluded from scoring.',
      'Q2.25 and Q2.37 restate Final 2024 items with a different option set or order and keep their own implementations.',
    ],
  },
]
