import type { ExamAudit } from '../../types'

/**
 * Chapter 2 audit of the same five past final papers (318 total items), using the
 * Chapter 1 counting convention (one item per MCQ/TF prompt, per fill-in sentence,
 * per definition or essay part). Totals per paper therefore match exactly.
 *
 * “Relevant” = tests a concept taught in the Chapter 2 lecture.
 * Items that Chapter 1 already implements (boot, kernel) are relevant here too and are
 * mapped to the Chapter 1 implementation as cross-references, never re-implemented.
 */
export const chapter2ExamAudits: ExamAudit[] = [
  {
    chapterId: 'chapter-2',
    examId: 'final_2024',
    totalItems: 66,
    relevantIds: ['Q1.39', 'Q1.40', 'Q1.49', 'Q1.54', 'Q1.55', 'Q1.56'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.8', count: 8, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.9–Q1.37', count: 29, reason: 'Main memory and virtual memory (Chapters 8–9).' },
      { ids: 'Q1.38', count: 1, reason: 'Race condition (Chapter 5).' },
      { ids: 'Q1.41–Q1.43', count: 3, reason: 'Process states, process stack, schedulers (Chapter 3).' },
      { ids: 'Q1.44–Q1.47', count: 4, reason: 'Multiprogramming (Chapter 1); I/O-bound processes and context switch (Chapter 3).' },
      { ids: 'Q1.48', count: 1, reason: 'Critical-section requirements (Chapter 5).' },
      { ids: 'Q1.50–Q1.53', count: 4, reason: 'Indirect communication, zero-capacity queues, RPC stubs, RMI (Chapter 3).' },
      { ids: 'Q1.57–Q1.60', count: 4, reason: 'Semaphores and readers–writers (Chapter 5).' },
      { ids: 'Q2.1', count: 1, reason: 'CPU-scheduling evaluation methods (Chapter 6).' },
      { ids: 'Q2.2a–Q2.2c', count: 3, reason: 'Logical-to-physical address translation (Chapter 8).' },
      { ids: 'Q2.3a', count: 1, reason: 'Round-robin scheduling calculation (Chapter 6).' },
      { ids: 'Q2.3b', count: 1, reason: 'Page-replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q1.39 (fork) and Q1.49 (send & receive) are taught in Chapter 2; Chapter 3 revisits both.',
      'Q1.40, Q1.49, and Q1.54 repeat in Final 2020 with different option sets or order and keep separate implementations.',
    ],
  },
  {
    chapterId: 'chapter-2',
    examId: 'final_2023',
    totalItems: 74,
    relevantIds: ['Q1.29', 'Q2.31', 'Q2.37', 'Q2.38', 'Q2.40', 'Q2.41', 'Q4'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.28', count: 28, reason: 'Virtual memory, main memory, CPU scheduling, synchronization, direct IPC.' },
      { ids: 'Q1.30', count: 1, reason: 'Dual-mode operation (Chapter 1).' },
      { ids: 'Q2.32–Q2.36', count: 5, reason: 'Process termination, schedulers, PCB (Chapter 3); multiprogramming and time-sharing (Chapter 1).' },
      { ids: 'Q2.39', count: 1, reason: 'Semaphores in the producer–consumer problem (Chapter 5).' },
      { ids: 'Q2.42–Q2.60', count: 19, reason: 'CPU scheduling, main memory, virtual memory, zero-capacity queues, ready queue.' },
      { ids: 'Q3.61–Q3.70', count: 10, reason: 'CPU-scheduling, paging and page-replacement calculations.' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address translation diagrams (Chapter 8).' },
    ],
    notes: [
      'Q2.31 (kernel modules) and Q2.41 (system boot) are implemented by Chapter 1 and cross-referenced in Chapter 2 sections 5 and 6.',
      'Q4 is the three-part essay on system calls, system programs and parameter passing; implemented as one short answer.',
    ],
  },
  {
    chapterId: 'chapter-2',
    examId: 'final_nodate',
    totalItems: 74,
    relevantIds: ['Q1.29', 'Q2.31', 'Q2.37', 'Q2.38', 'Q2.40', 'Q2.41', 'Q4'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.28', count: 28, reason: 'Virtual memory, main memory, CPU scheduling, synchronization, direct IPC.' },
      { ids: 'Q1.30', count: 1, reason: 'Dual-mode operation (Chapter 1).' },
      { ids: 'Q2.32–Q2.36', count: 5, reason: 'Process termination, schedulers, PCB (Chapter 3); multiprogramming and time-sharing (Chapter 1).' },
      { ids: 'Q2.39', count: 1, reason: 'Semaphores in the producer–consumer problem (Chapter 5).' },
      { ids: 'Q2.42–Q2.60', count: 19, reason: 'CPU scheduling, main memory, virtual memory, zero-capacity queues, ready queue.' },
      { ids: 'Q3.61–Q3.70', count: 10, reason: 'CPU-scheduling, paging and page-replacement calculations.' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address translation diagrams (Chapter 8).' },
    ],
    notes: [
      'Undated A is a scanned student-annotated copy of Final 2023; all seven Chapter 2 items share Final 2023 implementations. Q2.37 prints “creat()” instead of “create()” in option a.',
      'Q4 carries a handwritten student answer (registers; block/table with its address in a register; push/pop on the stack) — consistent with the lecture, but not treated as an official key.',
    ],
  },
  {
    chapterId: 'chapter-2',
    examId: 'final_nodate2',
    totalItems: 27,
    relevantIds: ['Q1.6', 'Q1.8', 'Q1.10'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.5', count: 5, reason: 'Kernel, trap, caching, DMA, process (Chapter 1).' },
      { ids: 'Q1.7', count: 1, reason: 'Context switch (Chapter 3).' },
      { ids: 'Q1.9', count: 1, reason: 'Response time in time-sharing (Chapter 1).' },
      { ids: 'Q1.11–Q1.16', count: 6, reason: 'CPU scheduling, process states, fragmentation, segmentation, local replacement.' },
      { ids: 'Q2', count: 1, reason: 'Dual-mode operation (Chapter 1).' },
      { ids: 'Q3', count: 1, reason: 'Direct vs indirect communication (Chapter 3; not in the Chapter 2 lecture).' },
      { ids: 'Q4', count: 1, reason: 'Client–server communication techniques: sockets, RPC, pipes, RMI (Chapter 3).' },
      { ids: 'Q5', count: 1, reason: 'Atomic hardware instructions and critical sections (Chapter 5).' },
      { ids: 'Q6a–Q6d', count: 4, reason: 'CPU-scheduling Gantt charts and metrics (Chapter 6).' },
      { ids: 'Q7', count: 1, reason: 'CPU-scheduling evaluation methods (Chapter 6).' },
      { ids: 'Q8', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q9', count: 1, reason: 'Page-replacement ranking (Chapter 9).' },
    ],
    notes: [
      'Q1.10 (“the ___ program must locate the kernel”) is implemented by Chapter 1 and matches the lecture’s bootstrap loader; it is cross-referenced in Chapter 2 section 6.',
    ],
  },
  {
    chapterId: 'chapter-2',
    examId: 'final_2020',
    totalItems: 77,
    relevantIds: ['Q1.7', 'Q1.8', 'Q2.21', 'Q2.23', 'Q2.33', 'Q2.38', 'Q2.41'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.6', count: 6, reason: 'Drivers, multiprocessors, privileged instructions, files, main memory, synchronous I/O (Chapter 1).' },
      { ids: 'Q1.9–Q1.10', count: 2, reason: 'Virtual machines and multiprogramming objective (Chapter 1).' },
      { ids: 'Q1.11–Q1.20', count: 10, reason: 'Schedulers, IPC links, CPU scheduling, synchronization, MMU, page tables, FIFO anomaly.' },
      { ids: 'Q2.22', count: 1, reason: 'Uniprogramming (Chapter 1).' },
      { ids: 'Q2.24–Q2.32', count: 9, reason: 'Process states, stack, PCB, context switch (Chapter 3); multiprogramming (Chapter 1); synchronization (Chapter 5).' },
      { ids: 'Q2.34–Q2.37', count: 4, reason: 'Direct communication, zero-capacity queue, RPC, RMI (Chapter 3).' },
      { ids: 'Q2.39–Q2.40', count: 2, reason: 'Trap and DMA (Chapter 1).' },
      { ids: 'Q2.42–Q2.60', count: 19, reason: 'CPU scheduling, main memory, paging, TLB, segmentation, thrashing.' },
      { ids: 'Q3.61–Q3.75', count: 15, reason: 'Semaphores, round robin, paging bits, allocation, page replacement.' },
      { ids: 'Q4', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q5', count: 1, reason: 'Alternative page-table structures (Chapter 8).' },
    ],
    notes: [
      'Q2.38 (bootstrap program) is implemented by Chapter 1 and cross-referenced in Chapter 2 section 6.',
      'Q1.7, Q2.21, Q2.23, Q2.33 and Q2.41 restate items from other papers with different wording or option order; each keeps its own implementation.',
    ],
  },
]
