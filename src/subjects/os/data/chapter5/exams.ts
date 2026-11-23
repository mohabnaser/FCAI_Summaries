import type { ExamAudit } from '../../types'

/**
 * Chapter 5 (Process Synchronization) audit of the same five past final papers
 * (318 total items), with the counting convention of the other chapters, so every
 * paper's total matches exactly.
 * “Relevant” = tests a concept taught in the Chapter 5 lecture.
 */
export const chapter5ExamAudits: ExamAudit[] = [
  {
    chapterId: 'chapter-5',
    examId: 'final_2024',
    totalItems: 66,
    relevantIds: ['Q1.38', 'Q1.48', 'Q1.57', 'Q1.58', 'Q1.59', 'Q1.60'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.8', count: 8, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.9–Q1.37', count: 29, reason: 'Main memory and virtual memory (Chapters 8–9).' },
      { ids: 'Q1.39–Q1.47', count: 9, reason: 'fork, command interpreter, process states, stack, schedulers, multiprogramming, context switch (Chapters 1–3).' },
      { ids: 'Q1.49–Q1.56', count: 8, reason: 'IPC, client–server communication and OS structures (Chapters 2–3).' },
      { ids: 'Q2.1', count: 1, reason: 'CPU-scheduling evaluation methods (Chapter 6).' },
      { ids: 'Q2.2a–Q2.2c', count: 3, reason: 'Logical-to-physical address translation (Chapter 8).' },
      { ids: 'Q2.3a', count: 1, reason: 'Round-robin scheduling calculation (Chapter 6).' },
      { ids: 'Q2.3b', count: 1, reason: 'Page-replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q1.48 prints the Progress option split across (b) and (c); the five options are kept as printed and the answer is (e) priority inversion.',
      'Q1.57 and Q1.58 reprint Final 2020 Q3.61 and Q3.62 and share their implementations.',
    ],
  },
  {
    chapterId: 'chapter-5',
    examId: 'final_2023',
    totalItems: 74,
    relevantIds: ['Q1.23', 'Q1.24', 'Q1.25', 'Q1.26', 'Q1.27', 'Q2.39'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.18', count: 18, reason: 'Virtual memory and main memory (Chapters 8–9).' },
      { ids: 'Q1.19–Q1.22', count: 4, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.28–Q1.30', count: 3, reason: 'Direct communication, OS services, dual mode (Chapters 1–3).' },
      { ids: 'Q2.31–Q2.38', count: 8, reason: 'Kernel, termination, schedulers, multiprogramming, PCB, time-sharing, fork/exit, IPC models (Chapters 1–3).' },
      { ids: 'Q2.40–Q2.60', count: 21, reason: 'GUI vs CLI, system boot, CPU scheduling, main memory, virtual memory, zero capacity, ready queue.' },
      { ids: 'Q3.61–Q3.70', count: 10, reason: 'CPU-scheduling, paging and page-replacement calculations.' },
      { ids: 'Q4', count: 1, reason: 'System calls, system programs and parameter passing (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address-translation diagrams (Chapter 8).' },
    ],
    notes: ['Q2.39 is answered (d): two counting semaphores, empty and full; the lecture adds mutex for the buffer.'],
  },
  {
    chapterId: 'chapter-5',
    examId: 'final_nodate',
    totalItems: 74,
    relevantIds: ['Q1.23', 'Q1.24', 'Q1.25', 'Q1.26', 'Q1.27', 'Q2.39'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.18', count: 18, reason: 'Virtual memory and main memory (Chapters 8–9).' },
      { ids: 'Q1.19–Q1.22', count: 4, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.28–Q1.30', count: 3, reason: 'Direct communication, OS services, dual mode (Chapters 1–3).' },
      { ids: 'Q2.31–Q2.38', count: 8, reason: 'Kernel, termination, schedulers, multiprogramming, PCB, time-sharing, fork/exit, IPC models (Chapters 1–3).' },
      { ids: 'Q2.40–Q2.60', count: 21, reason: 'GUI vs CLI, system boot, CPU scheduling, main memory, virtual memory, zero capacity, ready queue.' },
      { ids: 'Q3.61–Q3.70', count: 10, reason: 'CPU-scheduling, paging and page-replacement calculations.' },
      { ids: 'Q4', count: 1, reason: 'System calls, system programs and parameter passing (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address-translation diagrams (Chapter 8).' },
    ],
    notes: [
      'Undated A is a scanned student-annotated copy of Final 2023; all six items share Final 2023 implementations. Q1.25 is printed “… for critical section problem guarantees …”.',
      'The handwritten marks agree with the implemented answers: Q1.23 T, Q1.24 F, Q1.25 T, Q1.26 F, Q1.27 T, Q2.39 d.',
    ],
  },
  {
    chapterId: 'chapter-5',
    examId: 'final_nodate2',
    totalItems: 27,
    relevantIds: ['Q5'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.16', count: 16, reason: 'Fill-in items from Chapters 1–3, CPU scheduling and memory management.' },
      { ids: 'Q2', count: 1, reason: 'Dual-mode operation (Chapter 1).' },
      { ids: 'Q3', count: 1, reason: 'Direct vs indirect communication (Chapter 3).' },
      { ids: 'Q4', count: 1, reason: 'Client–server communication techniques (Chapter 3).' },
      { ids: 'Q6a–Q6d', count: 4, reason: 'CPU-scheduling Gantt charts and metrics (Chapter 6).' },
      { ids: 'Q7', count: 1, reason: 'CPU-scheduling evaluation methods (Chapter 6).' },
      { ids: 'Q8', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q9', count: 1, reason: 'Page-replacement ranking (Chapter 9).' },
    ],
    notes: ['Q5 (atomic hardware instruction, its code and the three requirements) is implemented as one written answer.'],
  },
  {
    chapterId: 'chapter-5',
    examId: 'final_2020',
    totalItems: 77,
    relevantIds: ['Q1.16', 'Q1.17', 'Q2.31', 'Q2.32', 'Q3.61', 'Q3.62'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.15', count: 15, reason: 'Chapters 1–3 items and CPU scheduling.' },
      { ids: 'Q1.18–Q1.20', count: 3, reason: 'MMU, page tables, FIFO anomaly (Chapters 8–9).' },
      { ids: 'Q2.21–Q2.30', count: 10, reason: 'Command interpreter, uniprogramming, fork, states, stack, PCB, multiprogramming, context switch (Chapters 1–3).' },
      { ids: 'Q2.33–Q2.60', count: 28, reason: 'IPC, RPC, RMI, boot, trap, DMA, layered approach, CPU scheduling, memory management.' },
      { ids: 'Q3.63–Q3.75', count: 13, reason: 'Round-robin, address-bit, partition and page-replacement calculations.' },
      { ids: 'Q4', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q5', count: 1, reason: 'Alternative page-table structures (Chapter 8).' },
    ],
    notes: [
      'Q1.17 (“semaphore … requires busy waiting”) is false: a semaphore is defined as a tool that does not require busy waiting.',
      'Q3.61 and Q3.62 are the semaphore-misuse items reprinted in Final 2024 (Q1.57, Q1.58).',
    ],
  },
]
