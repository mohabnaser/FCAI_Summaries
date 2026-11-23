import type { ExamAudit, ExamId, ExamMeta } from '../types'

export const exams: Record<ExamId, ExamMeta> = {
  final_2024: {
    id: 'final_2024',
    label: 'Final Exam — Fall 2024/2025',
    shortLabel: 'Final 2024',
    file: 'final_2024.md',
    term: '9 January 2025 · 2 hours',
  },
  final_2023: {
    id: 'final_2023',
    label: 'Final Exam — Fall 2023/2024',
    shortLabel: 'Final 2023',
    file: 'final_2023.md',
    term: '8 January 2024 · 2 hours',
  },
  final_nodate: {
    id: 'final_nodate',
    label: 'Final Exam — Undated scan A (scanned copy of Final 2023)',
    shortLabel: 'Undated A',
    file: 'final_nodate.md',
    term: 'Student-annotated scan of Final 2023 · pages 2–8 of 8',
  },
  final_nodate2: {
    id: 'final_nodate2',
    label: 'Final Exam — Undated scan B',
    shortLabel: 'Undated B',
    file: 'final_nodate2.md',
    term: 'Scanned paper · pages 2–7 of 8',
  },
  final_2020: {
    id: 'final_2020',
    label: 'Final Exam — 2020',
    shortLabel: 'Final 2020',
    file: 'fnial_2020.md',
    term: 'Scanned paper · pages 2–9 of 10',
  },
}

/**
 * The audit counts individually answerable items across the five past final papers
 * (318 total items): each MCQ/TF prompt counts once, each fill-in section is counted
 * per blank, and explicitly required essay parts are counted separately.
 *
 * Course chapter numbering (Operating System Concepts, 9th ed.):
 * Chapter 1 = Introduction, Chapter 2 = OS Structures, Chapter 3 = Processes,
 * Chapter 5 = Process Synchronization, Chapter 6 = CPU Scheduling,
 * Chapter 8 = Main Memory, Chapter 9 = Virtual Memory.
 */
export const examAudits: ExamAudit[] = [
  {
    chapterId: 'chapter-1',
    examId: 'final_2024',
    totalItems: 66,
    relevantIds: ['Q1.44', 'Q1.47'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.8', count: 8, reason: 'CPU scheduling (Chapter 6).' },
      { ids: 'Q1.9–Q1.37', count: 29, reason: 'Main memory and virtual memory (Chapters 8–9).' },
      { ids: 'Q1.38–Q1.43', count: 6, reason: 'Process synchronization and process-management details (Chapters 2, 3 and 5).' },
      { ids: 'Q1.45–Q1.46', count: 2, reason: 'Process mix and context switch (Chapter 3).' },
      { ids: 'Q1.48–Q1.56', count: 9, reason: 'Critical sections, IPC, client–server, and OS structures (Chapters 2, 3 and 5).' },
      { ids: 'Q1.57–Q1.60', count: 4, reason: 'Semaphores and readers–writers (Chapter 5).' },
      { ids: 'Q2.1', count: 1, reason: 'CPU-scheduling evaluation methods (Chapter 6).' },
      { ids: 'Q2.2a–Q2.2c', count: 3, reason: 'Logical-to-physical address translation (Chapter 8).' },
      { ids: 'Q2.3a', count: 1, reason: 'Round-robin scheduling calculation (Chapter 6).' },
      { ids: 'Q2.3b', count: 1, reason: 'Page-replacement calculation (Chapter 9).' },
    ],
    notes: [
      'Q1.44 and Q1.47 test multiprogramming concepts introduced in the Chapter 1 lecture.',
      'Q1.47 is the same item as Final 2020 Q2.27 (only “per unit of time” vs “per unit time” differs) and shares its implementation.',
      'Q1.44 shares its stem with Final 2020 Q2.28 but offers different options, so the two remain separate implementations.',
      'The paper is a full-course final; only two MCQs are Chapter 1 relevant.',
    ],
  },
  {
    chapterId: 'chapter-1',
    examId: 'final_2023',
    totalItems: 74,
    relevantIds: ['Q1.30', 'Q2.31', 'Q2.34', 'Q2.36', 'Q2.41'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.29', count: 29, reason: 'Virtual memory, main memory, CPU scheduling, synchronization, IPC, and OS services (Chapters 2–9).' },
      { ids: 'Q2.32–Q2.33', count: 2, reason: 'Process termination and scheduler comparison (Chapter 3).' },
      { ids: 'Q2.35', count: 1, reason: 'Process control block (Chapter 3).' },
      { ids: 'Q2.37–Q2.40', count: 4, reason: 'fork/exit, IPC, semaphores, and user interfaces (Chapters 2, 3 and 5).' },
      { ids: 'Q2.42–Q2.60', count: 19, reason: 'CPU scheduling, main memory, virtual memory, and IPC (Chapters 3, 6, 8–9).' },
      { ids: 'Q3.61–Q3.70', count: 10, reason: 'CPU-scheduling, paging, and page-replacement calculations (Chapters 6, 8–9).' },
      { ids: 'Q4', count: 1, reason: 'System calls and system programs (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address translation for contiguous allocation, paging, and segmentation (Chapter 8).' },
    ],
    notes: [
      'All five Chapter 1 items (Q1.30, Q2.31, Q2.34, Q2.36, and Q2.41) also appear in Undated A (a scanned student-annotated copy of this same paper) and share implementations with it.',
      'Q2.36 is unified with Undated A Q2.36 in one implementation (`s4-timesharing-f23`); the tiny “multiple processes” vs “multiple users” difference comes from an OCR scan edge crop.',
    ],
  },
  {
    chapterId: 'chapter-1',
    examId: 'final_nodate',
    totalItems: 74,
    relevantIds: ['Q1.30', 'Q2.31', 'Q2.34', 'Q2.36', 'Q2.41'],
    excludedGroups: [
      { ids: 'Q1.1–Q1.29', count: 29, reason: 'Virtual memory, main memory, CPU scheduling, synchronization, IPC, and OS services (Chapters 2–9).' },
      { ids: 'Q2.32–Q2.33', count: 2, reason: 'Process termination and scheduler comparison (Chapter 3).' },
      { ids: 'Q2.35', count: 1, reason: 'Process control block (Chapter 3).' },
      { ids: 'Q2.37–Q2.40', count: 4, reason: 'fork/exit, IPC, semaphores, and user interfaces (Chapters 2, 3 and 5).' },
      { ids: 'Q2.42–Q2.60', count: 19, reason: 'CPU scheduling, main memory, virtual memory, and IPC (Chapters 3, 6, 8–9).' },
      { ids: 'Q3.61–Q3.70', count: 10, reason: 'CPU-scheduling, paging, and page-replacement calculations (Chapters 6, 8–9).' },
      { ids: 'Q4', count: 1, reason: 'System calls and system programs (Chapter 2).' },
      { ids: 'Q5a–Q5c', count: 3, reason: 'Address translation for contiguous allocation, paging, and segmentation (Chapter 8).' },
    ],
    notes: [
      'Undated A (`final_nodate.md`) is a scanned student-annotated copy of Final 2023 (Fall 2023/2024, 8 January 2024); page 1 is missing and the scan begins at printed page 2.',
      'Q2.50 prints options b and c with identical wording in both Final 2023 and this scan; excluded with the virtual-memory group.',
      'All five Chapter 1 items share their Final 2023 implementations — including Q2.36, where an OCR crop produced “multiple users” vs “multiple processes” in option (b).',
    ],
  },
  {
    chapterId: 'chapter-1',
    examId: 'final_nodate2',
    totalItems: 27,
    relevantIds: ['Q1.1', 'Q1.2', 'Q1.3', 'Q1.4', 'Q1.5', 'Q1.9', 'Q1.10', 'Q2'],
    excludedGroups: [
      { ids: 'Q1.6–Q1.8', count: 3, reason: 'System-call API, context switch, and IPC models (Chapters 2–3).' },
      { ids: 'Q1.11–Q1.16', count: 6, reason: 'FCFS/convoy, process states, multilevel feedback queue, fragmentation, segmentation, and local replacement (Chapters 3, 6, 8–9).' },
      { ids: 'Q3', count: 1, reason: 'Direct vs. indirect IPC (Chapter 3).' },
      { ids: 'Q4', count: 1, reason: 'Client–server communication techniques (Chapter 3).' },
      { ids: 'Q5', count: 1, reason: 'Atomic hardware instructions and critical sections (Chapter 5).' },
      { ids: 'Q6a–Q6d', count: 4, reason: 'CPU-scheduling Gantt charts and metrics (Chapter 6).' },
      { ids: 'Q7', count: 1, reason: 'CPU-scheduling evaluation methods (Chapter 6).' },
      { ids: 'Q8', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q9', count: 1, reason: 'Page-replacement ranking and Belady’s anomaly (Chapter 9).' },
    ],
    notes: [
      'Q1.1–Q1.5, Q1.9, and Q1.10 are Chapter 1 fill-in definitions covering the kernel, traps, caching, DMA, processes, response time, and the bootstrap program.',
      'Q2 is the dual-mode written question; its answer is a model response with keyword feedback.',
    ],
  },
  {
    chapterId: 'chapter-1',
    examId: 'final_2020',
    totalItems: 77,
    relevantIds: [
      'Q1.1',
      'Q1.2',
      'Q1.3',
      'Q1.4',
      'Q1.5',
      'Q1.6',
      'Q1.9',
      'Q1.10',
      'Q2.22',
      'Q2.27',
      'Q2.28',
      'Q2.38',
      'Q2.39',
      'Q2.40',
    ],
    excludedGroups: [
      { ids: 'Q1.7–Q1.8', count: 2, reason: 'OS services and system programs (Chapter 2).' },
      { ids: 'Q1.11–Q1.20', count: 10, reason: 'Schedulers, IPC, CPU scheduling, synchronization, MMU, page tables, and FIFO anomaly (Chapters 3, 5, 6, 8–9).' },
      { ids: 'Q2.21', count: 1, reason: 'Command interpreter (Chapter 2).' },
      { ids: 'Q2.23–Q2.26', count: 4, reason: 'fork, process states, process stack, and PCB (Chapter 3).' },
      { ids: 'Q2.29–Q2.37', count: 9, reason: 'CPU-bound behavior, context switch, synchronization, IPC, RPC, and RMI (Chapters 3 and 5).' },
      { ids: 'Q2.41–Q2.60', count: 20, reason: 'OS structure, CPU scheduling, main memory, TLB, segmentation, and thrashing (Chapters 2, 6, 8–9).' },
      { ids: 'Q3.61–Q3.75', count: 15, reason: 'Semaphores, round robin, paging bits, dynamic allocation, and page replacement (Chapters 5, 6, 8–9).' },
      { ids: 'Q4', count: 1, reason: 'Paging and segmentation properties (Chapter 8).' },
      { ids: 'Q5', count: 1, reason: 'Alternative page-table structures (Chapter 8).' },
    ],
    notes: [
      'Q2.22 is a borderline foundations item: “uniprogramming” is included because it directly contrasts with Chapter 1 multiprogramming.',
      'Q1.2 and Q1.9 test architecture and virtualization concepts introduced in Chapter 1.',
      'Q2.27 shares an implementation with Final 2024 Q1.47 (near-verbatim duplicate).',
      'Q2.44 (context switch) and Q2.30 (state saved on a context switch) were reviewed and kept excluded: context switching is defined in Chapter 3, not in the Chapter 1 lecture.',
    ],
  },
]
