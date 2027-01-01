import type { ExamAudit } from '../../types'

/**
 * Chapter 2 full final-exam audit across all 11 audited papers (the 11 PDFs
 * in `exams/` and the photos of Final 2025, 10 unique final examinations, 506 total items).
 *
 * Uses the exact same counting convention as Chapter 1 (`exams.ts`), so every paper's
 * `totalItems` matches 1-to-1 and sums to 506.
 *
 * “Relevant” = tests a concept taught in the Chapter 2 lecture.
 * The five System Boot items owned by Chapter 1 (`s2-system-boot`, `s2-bootstrap-mcq`,
 * `s2-bootstrap-fill`, `c1-bootstrap-ram-tf`, `c1-bootstrap-locate-tf`) are relevant
 * here too and map to Chapter 1 as cross-references in `c2-debug-boot` — never duplicated.
 */
export const chapter2ExamAudits: ExamAudit[] = [
  {
    chapterId: 'chapter-2',
    examId: 'final_2025',
    totalItems: 48,
    relevantIds: ['Q2.23'],
    excludedGroups: [
      { ids: 'Q1.11, Q1.16, Q1.18, Q1.19, Q2.21', count: 5, reason: 'OS roles, dual mode and interrupts (Chapter 1).' },
      { ids: 'Q1.14, Q1.15, Q1.17, Q2.24, Q2.25', count: 5, reason: 'Ready queue, IPC, pipes, termination and the process concept (Chapter 3).' },
      { ids: 'Q1.1, Q1.20, Q2.30, Q2.31, Q2.32, Q6, Q7', count: 7, reason: 'Critical sections, mutex, bounded buffer and readers–writers (Chapter 5).' },
      { ids: 'Q1.4, Q1.7, Q1.10, Q1.12, Q1.13, Q2.26, Q2.27, Q2.28, Q2.29, Q5.1, Q5.2, Q5.3, Q5.4', count: 13, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.5, Q1.6, Q1.8, Q2.33, Q2.34, Q2.35, Q2.36, Q2.37, Q2.38, Q3a', count: 10, reason: 'Base and limit registers, fragmentation, segmentation, paging and best-fit (Chapter 8).' },
      { ids: 'Q1.2, Q1.3, Q1.9, Q2.22, Q2.39, Q2.40, Q3b', count: 7, reason: 'Demand paging, page replacement and thrashing (Chapter 9).' },
    ],
    notes: [
      'The paper prints the number Q3 twice and has no Q4. The TLB question is Q3a here and the frame table is Q3b.',
    ],
  },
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
      { ids: 'Q1.44–Q1.47', count: 4, reason: 'Multiprogramming (Chapter 1); I/O-bound processes, context switch, degree of multiprogramming (Chapter 3).' },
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
      'Q2.31 (loadable kernel modules) is owned by Chapter 2 (`c2-structures`); Q2.41 (system boot) is owned by Chapter 1 and cross-referenced in `c2-debug-boot`.',
      'Q4 is the three-part essay on system calls, system programs, and parameter passing (also identical to Final 2017 Q2).',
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
      'Undated A is a scanned student-annotated copy of Final 2023; all seven Chapter 2 items share Final 2023 implementations.',
      'Q4 carries a handwritten student answer consistent with the lecture (registers; block/table with its address in a register; push/pop on the stack).',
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
      { ids: 'Q2.24–Q2.32', count: 9, reason: 'Process states, stack, PCB, degree of multiprogramming, context switch (Chapter 3); multiprogramming (Chapter 1); synchronization (Chapter 5).' },
      { ids: 'Q2.34–Q2.37', count: 4, reason: 'Direct communication, zero-capacity queue, RPC, RMI (Chapter 3).' },
      { ids: 'Q2.39–Q2.40', count: 2, reason: 'Trap and DMA (Chapter 1).' },
      { ids: 'Q2.42–Q2.60', count: 19, reason: 'CPU scheduling, main memory, paging, TLB, segmentation, thrashing.' },
      { ids: 'Q3.61–Q3.75', count: 15, reason: 'Semaphores, round robin, paging bits, allocation, page replacement.' },
      { ids: 'Q4', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q5', count: 1, reason: 'Alternative page-table structures (Chapter 8).' },
    ],
    notes: [
      'Q2.38 (bootstrap program) is owned by Chapter 1 and cross-referenced in `c2-debug-boot`.',
      'Q1.8 shares its implementation with Final 2017 Q1.3; Q1.7, Q2.21, Q2.23, Q2.33, and Q2.41 restate other papers with different wording or option order and keep separate implementations.',
    ],
  },
  {
    chapterId: 'chapter-2',
    examId: 'final_2019_spring',
    totalItems: 31,
    relevantIds: ['Q1.2', 'Q1.4', 'Q1.7', 'Q2b', 'Q2c', 'Q3'],
    excludedGroups: [
      { ids: 'Q1.1, Q1.3, Q1.5–Q1.6, Q1.17, Q2a', count: 6, reason: 'OS interface, secondary storage, multiple interrupts, mode bit, caching, interrupts vs traps (Chapter 1).' },
      { ids: 'Q1.8–Q1.10, Q4', count: 4, reason: 'CPU quantum, process vs program, ready queue, context-switch actions (Chapter 3).' },
      { ids: 'Q1.11–Q1.13, Q6', count: 4, reason: 'Throughput, preemptive scheduling, RR quantum, CPU scheduling Gantt problem (Chapter 6).' },
      { ids: 'Q1.14–Q1.16, Q5', count: 4, reason: 'Producer–consumer, mutual exclusion, Peterson’s solution, semaphores & Dining Philosophers (Chapter 5).' },
      { ids: 'Q1.18–Q1.20, Q2d–Q2e, Q7', count: 6, reason: 'Logical/physical addresses, compaction, contiguous allocation, fragmentation, memory allocation (Chapter 8).' },
      { ids: 'Q8', count: 1, reason: 'Page replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Official typed professor answer key included; Q1.4, Q1.7, Q2b, and Q2c share implementations with Final 2015, and Q3 shares its implementation and key with Final 2019 Fall Q3.',
      'Q1.2 (bootstrap in RAM) is owned by Chapter 1 and cross-referenced in `c2-debug-boot`.',
    ],
  },
  {
    chapterId: 'chapter-2',
    examId: 'final_2019_fall',
    totalItems: 23,
    relevantIds: ['Q1.4', 'Q1.5', 'Q3'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.3, Q1.6, Q2', count: 5, reason: 'Time-sharing response time, privileged instructions, storage hierarchy, VMs, and multiprocessor/multicore essay (Chapter 1).' },
      { ids: 'Q1.7–Q1.8, Q4', count: 3, reason: 'CPU/I/O-bound mix, cooperating processes, and process creation/termination (Chapter 3).' },
      { ids: 'Q1.9–Q1.10, Q6', count: 3, reason: 'SRTF convoy effect, MLFQ, and CPU scheduling calculation (Chapter 6).' },
      { ids: 'Q1.11, Q5', count: 2, reason: 'Critical-section permission and semaphores (Chapter 5).' },
      { ids: 'Q1.12–Q1.13, Q7', count: 3, reason: 'Fragmentation, segmentation, and logical-to-physical address conversion (Chapter 8).' },
      { ids: 'Q1.14–Q1.16, Q8', count: 4, reason: 'Virtual memory, local replacement, thrashing, and page replacement (Chapter 9).' },
    ],
    notes: [
      'Official typed professor answer key included for Q1.5 (three parameter-passing methods) and Q3 (five OS structures, identical to Final 2019 Spring Q3).',
      'Q1.4 (bootstrap locates kernel) is owned by Chapter 1 and cross-referenced in `c2-debug-boot`.',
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
      'Q1.10 (“the ___ program must locate the kernel”) is owned by Chapter 1 and cross-referenced in `c2-debug-boot`.',
    ],
  },
  {
    chapterId: 'chapter-2',
    examId: 'final_2017',
    totalItems: 27,
    relevantIds: ['Q1.2', 'Q1.3', 'Q2'],
    excludedGroups: [
      { ids: 'Q1.1, Q1.4', count: 2, reason: 'Virtual machine abstraction and multiprogramming objective (Chapter 1).' },
      { ids: 'Q1.5–Q1.7, Q3', count: 4, reason: 'Schedulers, cooperating processes, and communication links (Chapter 3).' },
      { ids: 'Q1.8–Q1.10, Q5', count: 4, reason: 'CPU/I/O burst cycle, MLFQ, scheduling decisions, and Gantt problem (Chapter 6).' },
      { ids: 'Q1.11–Q1.13, Q4', count: 4, reason: 'Critical-section requirements, hardware support, semaphores, and Readers–Writers (Chapter 5).' },
      { ids: 'Q1.14–Q1.17, Q6', count: 5, reason: 'Swapping, logical/physical addresses, fragmentation, segmentation, and memory allocation (Chapter 8).' },
      { ids: 'Q1.18–Q1.20, Q7–Q8', count: 5, reason: 'Virtual memory, lazy swapper, thrashing, and page replacement (Chapter 9).' },
    ],
    notes: [
      'Q1.2 adds command-interpreter placement (in kernel vs special program); Q1.3 merges with Final 2020 Q1.8; Q2 is verbatim identical to Final 2023 Q4 and Undated A Q4.',
    ],
  },
  {
    chapterId: 'chapter-2',
    examId: 'final_2016',
    totalItems: 29,
    relevantIds: ['Q1.11', 'Q1.12', 'Q1.13', 'Q3a'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.10, Q2, Q3b', count: 12, reason: 'OS definition, AMP/SMP, handhelds, I/O concurrency, storage hierarchy & ranking, multithreading, process management, protection vs security, virtualization, interrupts & traps (Chapter 1).' },
      { ids: 'Q1.14–Q1.18, Q4', count: 6, reason: 'Schedulers, context switch, direct IPC, sockets, passive/active, and process states (Chapter 3).' },
      { ids: 'Q1.19, Q5, Q7', count: 3, reason: 'RR quantum, MLQ quantum sizes, and scheduling Gantt problem with CS overhead (Chapter 6).' },
      { ids: 'Q1.20, Q6', count: 2, reason: 'Peterson’s solution busy waiting and 3-requirement proof (Chapter 5).' },
      { ids: 'Q8', count: 1, reason: 'Contiguous vs segmentation vs paging comparison (Chapter 8).' },
      { ids: 'Q9', count: 1, reason: '5-frame page replacement calculation (Chapter 9).' },
    ],
    notes: [
      'All four Chapter 2 items are unique to Final 2016, including the dedicated SYSGEN short-answer question (Q3a) in `c2-debug-boot`.',
    ],
  },
  {
    chapterId: 'chapter-2',
    examId: 'final_2015',
    totalItems: 30,
    relevantIds: ['Q1.2', 'Q1.4', 'Q1.7', 'Q3b', 'Q3c'],
    excludedGroups: [
      { ids: 'Q1.1, Q1.3, Q1.5–Q1.6, Q1.17, Q2, Q3a', count: 7, reason: 'OS interface, secondary storage, multiple interrupts, mode bit, caching, dual-mode protection, interrupts vs traps (Chapter 1).' },
      { ids: 'Q1.8–Q1.10, Q5', count: 4, reason: 'CPU quantum, process vs program, ready queue, context-switch actions (Chapter 3).' },
      { ids: 'Q1.11–Q1.13, Q4', count: 4, reason: 'Throughput, preemptive scheduling, RR quantum, Gantt problem (Chapter 6).' },
      { ids: 'Q1.14–Q1.16, Q6', count: 4, reason: 'Producer–consumer, mutual exclusion, Peterson’s solution, Dining Philosophers (Chapter 5).' },
      { ids: 'Q1.18–Q1.20, Q3d, Q7', count: 5, reason: 'Logical/physical addresses, compaction, contiguous allocation, fragmentation, paging bits (Chapter 8).' },
      { ids: 'Q8', count: 1, reason: 'Page replacement calculation (Chapter 9).' },
    ],
    notes: [
      'All five Chapter 2 items (including cross-referenced Q1.2) share implementations with the matching Final 2019 Spring items, which carry official typed professor keys.',
    ],
  },
]
