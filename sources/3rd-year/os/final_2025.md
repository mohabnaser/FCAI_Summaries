# Operating Systems: Final Exam, Fall 2025/2026

Transcribed from seven phone photos (pages 2–8) of the printed paper. The cover page was not photographed, so the year comes from the person who supplied the photos, not from the paper.

**Numbering.** The paper prints "Q3)" twice, for the TLB question and for the frame table, and has no Q4. The site calls them Q3a and Q3b. The marks add up to 60: 10 + 10 + 5 + 10 + 15 + 5 + 5.

**Completed by hand.** The right edge of two pages is cut off. These endings are reconstructed: Q29 "exponential avera[ging]", Q30 "shar[ed] data", Q31 "primitive[s to] ensure", Q33 "a process t[o] be", the second Q3 "page refere[nce] string", "page fa[ults]" and "First-[Out]". Q5 prints "Gant Chart"; the site writes "Gantt Chart".

## Q1) Mark each statement with T or F on the Bubble Sheet [10 Marks]

1. The reader-writer locks problem allows multiple writers to access a shared resource simultaneously.
2. Demand Paging requires that the entire process be loaded into physical memory before execution can begin.
3. Belady’s Anomaly (the phenomenon where increasing the number of available frames increases the page-fault rate) is typically observed in the LRU page replacement algorithm.
4. Load balancing is not necessary in systems with processor affinity.
5. Base and Limit registers are primarily used to protect the memory space of one process from being illegally accessed by another process.
6. Paging eliminates all forms of memory fragmentation.
7. Round-Robin (RR) scheduling is a non-preemptive algorithm.
8. Segmentation is primarily designed to eliminate external fragmentation.
9. The Working Set Model is a strategy used to prevent thrashing.
10. If the time quantum in RR is extremely large, the RR algorithm effectively becomes Shortest-Job-First (SJF).
11. An OS performs two main functions: resource allocation and application development.
12. The primary goal of a multilevel feedback queue is to separate processes according to their CPU burst characteristics.
13. Preemptive SJF is also known as Shortest-Remaining-Time-First (SRTF).
14. The Ready queue holds processes that are waiting for an I/O event to complete.
15. Shared memory is generally a faster mechanism for Interprocess Communication (IPC) than message passing.
16. The operating system’s kernel is the only program running in privileged mode.
17. Cascading termination means that when a parent process terminates, all its child processes must also terminate.
18. The distinction between user mode and kernel mode is enforced by software alone.
19. The trap instruction is used to switch the CPU from kernel mode to user mode.
20. The critical section problem is the issue of allowing multiple processes to execute a shared code segment concurrently.

## Q2) Select an appropriate choice for each of the following sentences on the Bubble Sheet [10 Marks]

21. What is an interrupt?
   - A. A user-generated command.
   - B. A signal from a process to the OS.
   - C. A hardware-generated signal that changes the flow of execution.
   - D. A software error condition.

22. What is the phenomenon where a process spends more time paging than executing?
   - A. Multitasking
   - B. Thrashing
   - C. Context switching
   - D. Fragmentation

23. Which of the following is a mechanism that allows a process to request a service from the operating system kernel?
   - A. System call
   - B. API call
   - C. System boot
   - D. Hardware interrupt

24. What is the purpose of a pipe in IPC?
   - A. To allow two processes to share a region of memory.
   - B. To broadcast a message to multiple processes.
   - C. To synchronize two processes.
   - D. To allow two processes to communicate in a producer-consumer fashion.

25. A program in execution is called a:
   - A. Program counter
   - B. Job
   - C. Process
   - D. Thread

26. The portion of the operating system that selects a process from the Ready queue and assigns the CPU to it is the:
   - A. Dispatcher
   - B. Medium-term scheduler
   - C. Long-term scheduler
   - D. Process creator

27. In a preemptive scheduling environment, a process can be interrupted in the middle of its execution if:
   - A. Its time slice expires.
   - B. A higher-priority process arrives.
   - C. It moves from running to waiting.
   - D. All of the above (A and B are causes for preemption; C is a voluntary switch)

28. Which technique can be used to prevent starvation in a priority-based scheduling system?
   - A. Preemption
   - B. Time quantum
   - C. Aging
   - D. Context switching

29. The algorithm that estimates the length of the next CPU burst using exponential averaging is used to approximate the next burst in which scheduler?
   - A. Shortest-Job-First (SJF)
   - B. Round Robin
   - C. FCFS
   - D. Priority

30. What is a race condition?
   - A. Two processes trying to access the CPU at the same time.
   - B. A situation where the outcome of execution depends on the order of access to shared data.
   - C. A deadlock situation between two or more processes.
   - D. A starvation issue in the Ready queue.

31. The Bounded-Buffer (Producer-Consumer) problem requires synchronization primitives to ensure:
   - A. Only one producer and one consumer are running.
   - B. The buffer size is always equal to the number of processes.
   - C. That the producer is always faster than the consumer.
   - D. Mutual exclusion when accessing the buffer and correct count management.

32. What is the fundamental difference between a mutex lock and a binary semaphore?
   - A. A binary semaphore is more efficient.
   - B. A mutex can be used to count resources.
   - C. A mutex has an ownership concept (only the locker can unlock it), while a binary semaphore does not.
   - D. A binary semaphore only supports busy waiting.

33. What memory management technique allows the physical address space of a process to be non-contiguous?
   - A. Contiguous allocation
   - B. Paging
   - C. Swapping
   - D. Compaction

34. Which of the following is a drawback of the Best Fit memory allocation strategy?
   - A. Produces the smallest leftover hole, contributing to greater external fragmentation.
   - B. Always allocates a large block, leading to internal fragmentation.
   - C. Slow search time as it checks all holes.
   - D. Suffers from the convoy effect.

35. Which of the following is an advantage of using a small page size?
   - A. Smaller page table size.
   - B. Reduced internal fragmentation.
   - C. Faster address translation.
   - D. Better TLB hit rate

36. The memory allocation strategy that allocates the largest available hole is:
   - A. First Fit
   - B. Best Fit
   - C. Worst Fit
   - D. Next Fit

37. A Reentrant Code (or pure code) segment in a segmented system can be:
   - A. Shared by multiple processes concurrently.
   - B. Executed in user mode only.
   - C. Shared only between the parent and child process.
   - D. Modified by any process.

38. If a process requires N pages and the frame size is F, the maximum internal fragmentation for the process is:
   - A. N × F
   - B. F
   - C. F – 1 (the size of the page frame minus one byte)
   - D. N × (F-1)

39. What is the main advantage of Virtual Memory?
   - A. Elimination of all fragmentation.
   - B. Faster CPU scheduling.
   - C. Reduced number of system calls.
   - D. Allows processes to execute even if they are only partially in main memory, enabling larger programs and more processes.

40. What is the primary purpose of the Dirty Bit (or modified bit) in a page table entry?
   - A. To indicate if the page has been referenced.
   - B. To avoid writing an unmodified page back to the swap space during replacement.
   - C. To check for memory protection violations.
   - D. To indicate if the page is currently in memory.

## Q3) [5 Marks]

A paging system uses a Translation Lookaside Buffer (TLB). Given: TLB hit ratio H = 90%, Time taken to access the TLB = 20 ns, Time taken to access main memory = 100 ns. Calculate the Effective Access Time (EAT) for a memory reference.

## Q3) [10 Marks] (the number is repeated on the paper)

A process has access to 3 physical frames. The page reference string is:

7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1

Fill in the below table and calculate the total number of page faults using both the Least Recently Used (LRU) and First-In, First-Out (FIFO) page replacement algorithms.

*(Answer table: one column per reference; rows Frame 1, Frame 2, Frame 3 and Fault? for LRU, then the same for FIFO.)*

- Total LRU Page Faults: ____
- Total FIFO Page Faults: ____

## Q5) Consider the following set of processes, the arrival time and the length of the CPU burst time given in milliseconds: [15 marks]

| Process | Arrival Time (AT) | Burst Time (BT) | Priority |
| --- | --- | --- | --- |
| P1 | 0 | 8 | 4 |
| P2 | 1 | 4 | 1 |
| P3 | 2 | 2 | 3 |
| P4 | 3 | 1 | 2 |

1. Write the four Gantt charts that illustrate the execution of these processes using the following scheduling algorithms: FCFS, preemptive SJF, non-preemptive priority (a smallest priority number implies a higher priority), and RR (quantum = 3). The Gant Chart (Execution sequence) should follow this format example: P1(0-2)→ P2(2-4)→ P3(4-6)
2. What is the Turnaround Time (TAT) of each process for each of the scheduling algorithms in part a?
3. What is the Waiting Time (WT) of each process for each of the scheduling algorithms in part a?
4. What is the average Turnaround Time and Waiting Time of each algorithm. Circle the algorithm results in the minimum average Turnaround Time and Waiting Time.

*(The answer sheet has lines and columns for six algorithms: FCFS, SJF non-preemptive, SRTF, Priority non-preemptive, Priority preemptive, Round Robin q = 3.)*

## Q6) [5 marks]

Define the Critical-Section Problem and discuss the three essential requirements that any solution to this problem must satisfy to be considered valid.

## Q7) [5 marks]

In the Bounded-Buffer problem, why is a binary semaphore (mutex) necessary even if we are already using counting semaphores to track empty and full slots?
