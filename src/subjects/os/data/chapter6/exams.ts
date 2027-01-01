import type { ExamAudit } from '../../types'

/**
 * Chapter 6 (CPU Scheduling) full final-exam audit across all 11 audited papers
 * (the 11 PDFs in `exams/` and the photos of Final 2025, 10 unique final examinations, 506 total items).
 *
 * Uses the exact same counting convention as Chapters 1–5, so every paper's `totalItems`
 * matches 1-to-1 and sums to 506.
 *
 * Items already implemented and owned by Chapters 1 and 3 that Chapter 6 teaches again
 * (ready queue, I/O-bound bursts, time-sharing response time, quantum transfer → ready)
 * are mapped here as cross-references rather than duplicated.
 */
export const chapter6ExamAudits: ExamAudit[] = [
  {
    chapterId: 'chapter-6',
    examId: 'final_2025',
    totalItems: 48,
    relevantIds: ['Q1.4', 'Q1.7', 'Q1.10', 'Q1.12', 'Q1.13', 'Q2.26', 'Q2.27', 'Q2.28', 'Q2.29', 'Q5.1', 'Q5.2', 'Q5.3', 'Q5.4'],
    excludedGroups: [
      { ids: 'Q1.11, Q1.16, Q1.18, Q1.19, Q2.21', count: 5, reason: 'OS roles, dual mode and interrupts (Chapter 1).' },
      { ids: 'Q2.23', count: 1, reason: 'System calls (Chapter 2).' },
      { ids: 'Q1.14, Q1.15, Q1.17, Q2.24, Q2.25', count: 5, reason: 'Ready queue, IPC, pipes, termination and the process concept (Chapter 3).' },
      { ids: 'Q1.1, Q1.20, Q2.30, Q2.31, Q2.32, Q6, Q7', count: 7, reason: 'Critical sections, mutex, bounded buffer and readers–writers (Chapter 5).' },
      { ids: 'Q1.5, Q1.6, Q1.8, Q2.33, Q2.34, Q2.35, Q2.36, Q2.37, Q2.38, Q3a', count: 10, reason: 'Base and limit registers, fragmentation, segmentation, paging and best-fit (Chapter 8).' },
      { ids: 'Q1.2, Q1.3, Q1.9, Q2.22, Q2.39, Q2.40, Q3b', count: 7, reason: 'Demand paging, page replacement and thrashing (Chapter 9).' },
    ],
    notes: [
      'Q5 names four algorithms in the stem, but its answer sheet has lines and columns for six; all six are asked here.',
      'Q5 (RR) has a tie at t = 3 (P1’s quantum ends as P4 arrives); both tie rules are accepted.',
      'Q2.26 does not offer the short-term scheduler, so the dispatcher is the best printed option.',
      'The paper prints the number Q3 twice and has no Q4. The TLB question is Q3a here and the frame table is Q3b.',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_2024',
    totalItems: 66,
    relevantIds: ['Q1.1', 'Q1.2', 'Q1.3', 'Q1.4', 'Q1.5', 'Q1.6', 'Q1.7', 'Q1.8', 'Q2.1', 'Q2.3a'],
    excludedGroups: [
      { ids: 'Q1.9–Q1.37', count: 29, reason: 'Main memory and virtual memory (Chapters 8–9).' },
      { ids: 'Q1.38', count: 1, reason: 'Race condition (Chapter 5).' },
      { ids: 'Q1.39–Q1.47', count: 9, reason: 'fork, command interpreter, process states, stack, short- vs long-term scheduler, multiprogramming, I/O-bound ready queue, context switch, degree of multiprogramming (Chapters 1–3).' },
      { ids: 'Q1.48–Q1.60', count: 13, reason: 'Critical sections, IPC, client–server, OS structures and semaphores (Chapters 2, 3 and 5).' },
      { ids: 'Q2.2a–Q2.2c', count: 3, reason: 'Logical-to-physical address translation (Chapter 8).' },
      { ids: 'Q2.3b', count: 1, reason: 'Page-replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q1.1 (“main objective of CPU scheduling”) offers both “minimize waiting time” and “maximize CPU utilization”; the second is the multiprogramming goal and the first optimization criterion, so it is the answer.',
      'Q1.43 (short- vs long-term scheduler frequency) stays with Chapter 3: Chapter 6 does not cover the long-term scheduler.',
      'Q2.3a has a tie at t = 3 (P1’s quantum ends as P4 arrives); both tie rules are accepted atomically in the matrix grader.',
      'Q2.1 is the same essay as Final 2018 Q7 and shares its implementation.',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_2023',
    totalItems: 74,
    relevantIds: ['Q1.19', 'Q1.20', 'Q1.21', 'Q1.22', 'Q2.42', 'Q2.43', 'Q2.44', 'Q2.45', 'Q2.46', 'Q2.60', 'Q3.61', 'Q3.62', 'Q3.63', 'Q3.64'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.18', count: 18, reason: 'Virtual memory and main memory (Chapters 8–9).' },
      { ids: 'Q1.23–Q1.30', count: 8, reason: 'Synchronization, direct communication, OS services, dual mode (Chapters 1, 2, 3 and 5).' },
      { ids: 'Q2.31–Q2.41', count: 11, reason: 'Kernel, termination, scheduler frequency, multiprogramming, PCB, time-sharing, fork/exit, IPC models, semaphores, GUI vs CLI, system boot (Chapters 1–3 and 5).' },
      { ids: 'Q2.47–Q2.59', count: 13, reason: 'Main memory, virtual memory and zero-capacity queues.' },
      { ids: 'Q3.65–Q3.70', count: 6, reason: 'Paging and page-replacement calculations (Chapters 8–9).' },
      { ids: 'Q4', count: 1, reason: 'System calls, system programs and parameter passing (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address-translation diagrams (Chapter 8).' },
    ],
    notes: [
      'Q2.60 (ready queue, short-term scheduler) is implemented in Chapter 3 and cross-referenced.',
      'Q3.63 prints cleanly as “with a time quantum of 2?”; respecting arrival times yields 9.75 (arrival-first) or 9.25 (preempted-first), neither printed (option d = 10.25 results from ignoring arrival times when building the RR Gantt chart), so the item is flagged for review.',
      'Q2.44 has two defensible options (grouping by attributes, a different algorithm per queue) and is flagged for review.',
      'Q2.46 is answered (d): each of (a), (b), (c) is a valid difference.',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_nodate',
    totalItems: 74,
    relevantIds: ['Q1.19', 'Q1.20', 'Q1.21', 'Q1.22', 'Q2.42', 'Q2.43', 'Q2.44', 'Q2.45', 'Q2.46', 'Q2.60', 'Q3.61', 'Q3.62', 'Q3.63', 'Q3.64'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.18', count: 18, reason: 'Virtual memory and main memory (Chapters 8–9).' },
      { ids: 'Q1.23–Q1.30', count: 8, reason: 'Synchronization, direct communication, OS services, dual mode (Chapters 1, 2, 3 and 5).' },
      { ids: 'Q2.31–Q2.41', count: 11, reason: 'Kernel, termination, scheduler frequency, multiprogramming, PCB, time-sharing, fork/exit, IPC models, semaphores, GUI vs CLI, system boot (Chapters 1–3 and 5).' },
      { ids: 'Q2.47–Q2.59', count: 13, reason: 'Main memory, virtual memory and zero-capacity queues.' },
      { ids: 'Q3.65–Q3.70', count: 6, reason: 'Paging and page-replacement calculations (Chapters 8–9).' },
      { ids: 'Q4', count: 1, reason: 'System calls, system programs and parameter passing (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address-translation diagrams (Chapter 8).' },
    ],
    notes: [
      'Undated A is a scanned student-annotated copy of Final 2023; all fourteen items share Final 2023 implementations.',
      'Handwritten marks: Q1.19 T, Q1.20 T, Q1.21 T, Q1.22 F, Q2.42 d, Q2.43 b, Q2.45 a, Q3.61 a, Q3.62 c, Q3.64 a agree with the implemented answers. Q3.63 adds the note “9.75 is the correct answer”, matching the exact simulation.',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_2020',
    totalItems: 77,
    relevantIds: ['Q1.14', 'Q1.15', 'Q2.42', 'Q2.43', 'Q2.45', 'Q2.46', 'Q2.47', 'Q2.48', 'Q2.49', 'Q2.50', 'Q3.63', 'Q3.64', 'Q3.65', 'Q3.66'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.13', count: 13, reason: 'Chapters 1–3 items (including the long-term scheduler and CPU-bound preference).' },
      { ids: 'Q1.16–Q1.20', count: 5, reason: 'Synchronization (Chapter 5), MMU, page tables, FIFO anomaly (Chapters 8–9).' },
      { ids: 'Q2.21–Q2.41', count: 21, reason: 'Command interpreter, uniprogramming, process internals, context switch contents, synchronization, IPC, RPC, RMI, boot, trap, DMA, layered approach (Chapters 1–3 and 5).' },
      { ids: 'Q2.44', count: 1, reason: 'Names for a context switch (Chapter 3).' },
      { ids: 'Q2.51–Q2.60', count: 10, reason: 'Main memory, paging, TLB, segmentation, thrashing (Chapters 8–9).' },
      { ids: 'Q3.61–Q3.62', count: 2, reason: 'Semaphore misuse (Chapter 5).' },
      { ids: 'Q3.67–Q3.75', count: 9, reason: 'Address-bit, partition and page-replacement calculations (Chapters 8–9).' },
      { ids: 'Q4', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q5', count: 1, reason: 'Alternative page-table structures (Chapter 8).' },
    ],
    notes: [
      'Q2.42 (I/O-bound program → many very short CPU bursts) is implemented in Chapter 3 and cross-referenced.',
      'Q2.43 asks when preemptive scheduling occurs; options (a) and (c) are both preemptive decision points, so it is flagged for review.',
      'Q3.63–Q3.66: the printed table (P1 0/6, P2 2/8, P3 5/7, P4 7/3) is completely unobstructed on the scan. Under printed q = 2 (preempted-first), Q3.64 (21 MS) and Q3.66 (15 MS) match their options, while Q3.63 (P1 waits 2) and Q3.65 (P4 waits 9) match no option (the paper’s printed option set matches q = 3 ignoring arrivals during Gantt construction) and remain flagged for review.',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_2019_spring',
    totalItems: 31,
    relevantIds: ['Q1.8', 'Q1.11', 'Q1.12', 'Q1.13', 'Q6'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.3, Q1.5–Q1.6, Q1.17, Q2a', count: 7, reason: 'OS interface, bootstrap, secondary storage, interrupts, mode bit, caching, interrupts vs traps (Chapter 1).' },
      { ids: 'Q1.4, Q1.7, Q2b–Q2c, Q3', count: 5, reason: 'CLI, layered structure, syscalls vs system programs, policy vs mechanism, OS structures (Chapter 2).' },
      { ids: 'Q1.9–Q1.10, Q4', count: 3, reason: 'Process vs program, ready queue, context-switch actions (Chapter 3).' },
      { ids: 'Q1.14–Q1.16, Q5', count: 4, reason: 'Critical section, Peterson busy waiting, semaphore problems & Dining Philosophers (Chapter 5).' },
      { ids: 'Q1.18–Q1.20, Q2d–Q2e, Q7', count: 6, reason: 'Logical/physical addresses, compaction, contiguous allocation, fragmentation, memory allocation (Chapter 8).' },
      { ids: 'Q8', count: 1, reason: 'Page replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Official typed professor answer key included for Q1.8 (T, cross-referenced from Chapter 3), Q1.11 (F), Q1.12 (T), Q1.13 (F), and Q6 (9-mark 5-process, 4-algorithm Gantt & WT/TAT table — all 48 cells match exact simulation under arrival-first RR).',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_2019_fall',
    totalItems: 23,
    relevantIds: ['Q1.1', 'Q1.9', 'Q1.10', 'Q6'],
    excludedGroups: [
      { ids: 'Q1.2–Q1.4, Q1.6, Q2', count: 5, reason: 'Privileged instructions, storage hierarchy, bootstrap, VMs, multiprocessor/multicore essay (Chapter 1).' },
      { ids: 'Q1.5, Q3', count: 2, reason: 'System-call parameter passing and OS structures (Chapter 2).' },
      { ids: 'Q1.7–Q1.8, Q4', count: 3, reason: 'CPU/I/O-bound mix, cooperating processes, process creation & termination (Chapter 3).' },
      { ids: 'Q1.11, Q5', count: 2, reason: 'Critical section permission and semaphores essay (Chapter 5).' },
      { ids: 'Q1.12–Q1.13, Q7', count: 3, reason: 'Fragmentation, segmentation, logical-to-physical address conversion (Chapter 8).' },
      { ids: 'Q1.14–Q1.16, Q8', count: 4, reason: 'Virtual memory, local replacement, thrashing, 4-frame page replacement (Chapter 9).' },
    ],
    notes: [
      'Official typed professor answer key included for Q1.1 (F, cross-referenced from Chapter 1), Q1.9 (F — convoy effect belongs to FCFS, not SRTF), Q1.10 (T — MLFQ moves between queues), and Q6 (8-mark 5-process all-at-t=0 4-algorithm Gantt & WT/TAT table, where SJF and Priority tie at 4.6 ms average WT).',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_nodate2',
    totalItems: 27,
    relevantIds: ['Q1.9', 'Q1.11', 'Q1.12', 'Q1.13', 'Q6a', 'Q6b', 'Q6c', 'Q6d', 'Q7'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.8', count: 8, reason: 'Kernel, trap, caching, DMA, process, API, context switch, IPC models (Chapters 1–3).' },
      { ids: 'Q1.10', count: 1, reason: 'Bootstrap program (Chapter 1).' },
      { ids: 'Q1.14–Q1.16', count: 3, reason: 'Fragmentation, segmentation and local page replacement (Chapters 8–9).' },
      { ids: 'Q2', count: 1, reason: 'Dual-mode operation (Chapter 1).' },
      { ids: 'Q3', count: 1, reason: 'Direct vs indirect communication (Chapter 3).' },
      { ids: 'Q4', count: 1, reason: 'Client–server communication techniques (Chapter 3).' },
      { ids: 'Q5', count: 1, reason: 'Atomic hardware instructions (Chapter 5).' },
      { ids: 'Q8', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q9', count: 1, reason: 'Page-replacement ranking (Chapter 9).' },
    ],
    notes: [
      'Final 2018 (also circulated as undated copy B): Q1.9 (response time) is cross-referenced from Chapter 1 and Q1.12 (time slot completed → ready) from Chapter 3.',
      'Q6a–Q6d are implemented as interactive Gantt-chart builder (Q6a), atomic Turnaround and Waiting matrices (Q6b, Q6c), and minimum-average identification (Q6d).',
      'Q7 is the same essay as Final 2024 Q2.1 and shares its implementation.',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_2017',
    totalItems: 27,
    relevantIds: ['Q1.8', 'Q1.9', 'Q1.10', 'Q5'],
    excludedGroups: [
      { ids: 'Q1.1, Q1.4', count: 2, reason: 'Virtual machine abstraction and multiprogramming objective (Chapter 1).' },
      { ids: 'Q1.2–Q1.3, Q2', count: 3, reason: 'CLI placement, system programs, system calls & parameter passing (Chapter 2).' },
      { ids: 'Q1.5–Q1.7, Q3', count: 4, reason: 'Schedulers, cooperating processes, communication links (Chapter 3).' },
      { ids: 'Q1.11–Q1.13, Q4', count: 4, reason: 'Critical-section requirements, mutex lock, semaphores & Readers–Writers (Chapter 5).' },
      { ids: 'Q1.14–Q1.17, Q6', count: 5, reason: 'Swapping (backing store), logical/physical addresses, fragmentation, segmentation, dynamic allocation (Chapter 8).' },
      { ids: 'Q1.18–Q1.20, Q7–Q8', count: 5, reason: 'Virtual memory, lazy swapper, thrashing, page replacement (Chapter 9).' },
    ],
    notes: [
      'Q1.8 (CPU/I/O burst cycle: T), Q1.9 (MLFQ moves between queues: T, shares official key with Final 2019 Fall Q1.10), Q1.10 (waiting → ready decision point: T), and Q5 (shares 3-way verbatim 5-process 4-algorithm calculation with Final 2015 Q4 and Final 2019 Spring Q6).',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_2016',
    totalItems: 29,
    relevantIds: ['Q1.19', 'Q5', 'Q7'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.10, Q2, Q3b', count: 12, reason: 'OS definition, AMP/SMP, handhelds, I/O concurrency, storage hierarchy & ranking, multithreading, process management, protection vs security, virtualization, interrupts & traps (Chapter 1).' },
      { ids: 'Q1.11–Q1.13, Q3a', count: 4, reason: 'System programs, system call implementation, policy/mechanism, SYSGEN (Chapter 2).' },
      { ids: 'Q1.14–Q1.18, Q4', count: 6, reason: 'Schedulers, context switch, direct IPC, sockets, passive/active, process states (Chapter 3).' },
      { ids: 'Q1.20, Q6', count: 2, reason: 'Peterson busy waiting and Peterson 3-requirement proof (Chapter 5).' },
      { ids: 'Q8', count: 1, reason: 'Contiguous vs pure segmentation vs pure paging comparison (Chapter 8).' },
      { ids: 'Q9', count: 1, reason: '5-frame page replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q1.19 shares `c6-rr-decrease-quantum-tf` (F — official key in Final 2019 Spring Q1.13); Q5 is the 5-mark essay on varying quantum sizes across multilevel queues; Q7 is the 8-mark RR (q = 2) and nonpreemptive SJF calculation with explicit context-switch overhead = 1.',
    ],
  },
  {
    chapterId: 'chapter-6',
    examId: 'final_2015',
    totalItems: 30,
    relevantIds: ['Q1.8', 'Q1.11', 'Q1.12', 'Q1.13', 'Q4'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.3, Q1.5–Q1.6, Q1.17, Q2, Q3a', count: 8, reason: 'OS interface, bootstrap, secondary storage, interrupts, mode bit, caching, dual-mode protection, interrupts vs traps (Chapter 1).' },
      { ids: 'Q1.4, Q1.7, Q3b–Q3c', count: 4, reason: 'CLI, layered structure, syscalls vs system programs, policy vs mechanism (Chapter 2).' },
      { ids: 'Q1.9–Q1.10, Q5', count: 3, reason: 'Passive/active process, ready queue, context-switch actions (Chapter 3).' },
      { ids: 'Q1.14–Q1.16, Q6', count: 4, reason: 'Critical-section requirements, Peterson busy waiting, Dining Philosophers (Chapter 5).' },
      { ids: 'Q1.18–Q1.20, Q3d, Q7', count: 5, reason: 'Logical/physical addresses, compaction, contiguous allocation, fragmentation, paging bits (Chapter 8).' },
      { ids: 'Q8', count: 1, reason: 'Page replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q1.8 (cross-referenced from Chapter 3), Q1.11, Q1.12, Q1.13, and Q4 all match Final 2019 Spring verbatim and share its official typed professor answer keys.',
    ],
  },
]
