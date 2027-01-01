import type { Question, Section } from '../types'
import { osPath } from '../paths'
import { allSectionsById, chapterOfSection } from './chapters'

/** Key for text that explains a question above Part 1, in the lesson's opening paragraph. */
export const LESSON_INTRO = 'Introduction'

/**
 * Where each past-exam question is explained: lesson → English title of the part → question IDs.
 *
 * Every question in the bank appears exactly once; `lessonLinks.test.ts` fails when a question is
 * missing or a title no longer matches its lesson. A question belongs to the part that explains
 * its answer, which is not always in the lesson whose quiz shows it.
 */
export const lessonParts: Record<string, Record<string, string[]>> = {
  'os-intro': {
    'Why we need an OS & its three goals': [
      'c1-os-interface-tf',
      'c1-os-middleware-tf',
    ],
    'User View vs System View': [
      'c1-handheld-tf',
      'c1-os-two-functions-tf',
    ],
    'Defining the OS & the Kernel': ['s1-kernel-fill'],
  },
  'startup-interrupts': {
    'Computer startup (System Boot)': [
      's2-bootstrap-fill',
      's2-bootstrap-mcq',
      's2-system-boot',
      'c1-bootstrap-ram-tf',
      'c1-bootstrap-locate-tf',
    ],
    'Computer-system organization & operation': [
      'c1-io-cpu-concurrent-tf',
      'c1-cpu-data-direction-tf',
    ],
    'Interrupts vs Traps: why they exist and how they differ': [
      's2-trap-fill',
      's2-trap-mcq',
      'c1-interrupts-vs-traps-essay',
      'c1-interrupts-traps-purpose-essay',
      'c1-interrupt-definition-mcq',
    ],
    'Handling interrupts, multiple interrupts & the timeline': ['c1-disable-interrupts-tf'],
  },
  'storage-caching': {
    'Main memory vs Secondary storage': [
      's9-main-memory-tf',
      'c1-secondary-volatile-tf',
      'c1-ram-cache-secondary-tf',
    ],
    'The storage hierarchy & where a file actually lives': [
      'c1-hierarchy-two-levels-tf',
      'c1-storage-ranking-order',
    ],
    'Caching & hardware cache coherency': [
      's9-caching-fill',
      'c1-caching-inexpensive-tf',
    ],
  },
  'io-structure': {
    'Device controllers & device drivers': ['s9-device-driver-tf'],
    'Synchronous vs Asynchronous I/O': ['s9-sync-io-tf'],
    'Direct Memory Access (DMA)': [
      's9-dma-fill',
      's9-dma-mcq',
    ],
  },
  'system-architecture': {
    'Multiprocessor systems: shared hardware & three advantages': [
      's3-multiprocessor-tf',
      'c1-amp-most-common-tf',
      'c1-multiprocessor-multicore-essay',
    ],
  },
  multiprogramming: {
    'Multiprogramming: eliminating idle CPU gaps': [
      's4-objective-multiprogramming',
      's4-multiprogramming-env',
      's4-objective-tf',
      's4-uniprogramming',
      's4-objective-f20',
    ],
    'Time-sharing (multitasking): fast interactive response': [
      's4-timesharing-f23',
      's4-response-fill',
      'c1-response-long-tf',
    ],
  },
  'dual-mode': {
    'Dual-mode operation: hardware protection in one bit': [
      's5-three-modes-tf',
      's5-privileged-tf',
      'c1-mode-bit-interrupted-tf',
      'c1-privileged-both-modes-tf',
      's5-dual-mode-short',
      'c1-dual-mode-protection-essay',
      'c1-kernel-only-privileged-tf',
      'c1-modes-software-alone-tf',
      'c1-trap-direction-tf',
    ],
  },
  'resource-management': {
    'Process management: Program vs Process & Threads': [
      's6-process-fill',
      'c1-multithread-pc-tf',
      'c1-create-delete-proc-tf',
    ],
    'Storage management: the abstract concept of a file': ['s8-file-abstraction-tf'],
  },
  'protection-environments': {
    'Protection vs Security': ['c1-security-vs-protection-tf'],
    'Virtualization & Virtual Machines': [
      's11-virtual-machine-tf',
      'c1-virtualization-app-tf',
      'c1-vm-difficult-tf',
    ],
  },
  'c2-services-interfaces': {
    'Operating-system services: the 1-user test': [
      'c2-services-user-tf',
      'c2-services-user-2020-tf',
      'c2-cli-os-service-tf',
    ],
    'The Command Interpreter (CLI / Shell)': [
      'c2-cli-kernel-or-program-tf',
      'c2-command-interpreter-2024',
      'c2-command-interpreter-2020',
    ],
    'CLI vs Batch vs GUI vs Touchscreen': ['c2-gui-vs-cli'],
  },
  'c2-system-calls': {
    'System calls & high-level APIs': [
      'c2-api-fill',
      'c2-request-kernel-service-mcq',
    ],
    'How the kernel executes a system call (Call Number & Trap)': ['c2-syscall-caller-know-tf'],
    'Three general methods for passing parameters': [
      'c2-param-passing-three-tf',
      'c2-system-calls-essay',
    ],
  },
  'c2-syscall-types': {
    'UNIX process control: fork() & exit()': [
      'c2-fork-create',
      'c2-fork-create-2020',
      'c2-fork-exit',
    ],
    'Two models of Interprocess Communication (IPC)': [
      'c2-ipc-models-mcq',
      'c2-ipc-models-fill',
      'c2-ipc-operations-2024',
      'c2-ipc-operations-2020',
    ],
  },
  'c2-programs-design': {
    'System programs: what users actually see': [
      'c2-system-programs-tf',
      'c2-sysprograms-user-view-tf',
      'c2-syscalls-vs-sysprograms-essay',
    ],
    'Policy vs Mechanism: the golden design rule': [
      'c2-policy-mechanism-tf',
      'c2-policy-mechanism-benefit',
      'c2-policy-vs-mechanism-essay',
    ],
  },
  'c2-structures': {
    '2 · Layered approach & 3 · Microkernel': [
      'c2-layered-no-interact-tf',
      'c2-layered-2024',
      'c2-layered-2020',
    ],
    '4 · Loadable Kernel Modules & 5 · Hybrid Systems': [
      'c2-hybrid',
      's1-kernel-not-true',
    ],
    'Comparing all five structures on one disk read': ['c2-os-structures-essay'],
  },
  'c2-debug-boot': {
    'SYSGEN vs System Boot: the calendar test': ['c2-sysgen-short'],
  },
  'c3-process-concept': {
    'Program vs process': [
      'c3-process-passive-tf',
      'c3-program-in-execution-mcq',
    ],
    'A process in memory': [
      'c3-stack-not-global',
      'c3-stack-not-pid',
    ],
    'Five process states': [
      'c3-waiting-state',
      'c3-ready-state',
      'c3-timeslice-ready-fill',
      'c3-process-states-essay',
    ],
    'Process Control Block (PCB)': [
      'c3-pcb-purpose',
      'c3-pcb-data-structure',
    ],
  },
  'c3-scheduling': {
    'Scheduling queues & queueing diagram': [
      'c3-quantum-transfer-tf',
      'c3-ready-queue-all-tf',
      'c3-ready-queue-io-tf',
    ],
    'The three schedulers': [
      'c3-scheduler-frequency',
      's4-degree-mcq',
      'c3-ready-queue-selection',
      'c3-long-term-invoked-tf',
      'c3-short-term-degree-tf',
      'c3-short-term-invoked-tf',
      'c3-three-schedulers-essay',
    ],
    'I/O-bound vs CPU-bound & process mix': [
      'c3-cpu-bound-preference-tf',
      'c3-io-bound-ready-queue',
      'c3-cpu-bound-ready-queue',
      'c3-io-bound-bursts',
    ],
    'Context switch': [
      'c3-context-switch-saves',
      'c3-context-switch-tlb',
      'c3-context-switch-fill',
      'c3-context-switch-names',
      'c3-context-switch-overhead-tf',
      'c3-context-switch-actions-essay',
    ],
  },
  'c3-operations': {
    'Process tree & creation options': ['c3-creation-termination-essay'],
    'Process termination': [
      'c3-termination-reasons',
      'c3-cascading-termination-tf',
    ],
  },
  'c3-ipc': {
    [LESSON_INTRO]: ['c3-cooperating-children-tf'],
    'Why cooperate & the two IPC models': ['c3-shared-memory-faster-tf'],
    'Message passing: links, naming & mailboxes': [
      'c3-direct-mailbox-tf',
      'c3-link-must-exist-tf',
      'c3-indirect-mailbox',
      'c3-direct-link-2020',
      'c3-direct-indirect-essay',
    ],
    'Synchronization & buffering matrix': [
      'c3-zero-capacity-blocks',
      'c3-zero-capacity-no-buffering',
    ],
  },
  'c3-client-server': {
    [LESSON_INTRO]: ['c3-client-server-essay'],
    'Sockets': ['c3-sockets-pair-tf'],
    'Remote procedure calls (RPC) & matchmaker': [
      'c3-client-stub',
      'c3-rpc-separate-systems',
    ],
    'Pipes: ordinary vs named': ['c3-pipe-purpose-mcq'],
    'Remote Method Invocation (RMI) & RPC vs RMI': [
      'c3-rmi-2024',
      'c3-rmi-2020',
    ],
  },
  'c5-critical-section': {
    [LESSON_INTRO]: ['c5-producer-consumer-sync-tf'],
    'Shared counter & race condition': [
      'c5-race-condition',
      'c5-concurrent-access-tf',
      'c5-race-definition-25-mcq',
    ],
    'The critical-section problem': [
      'c5-entry-section-tf',
      'c5-request-permission-tf',
      'c5-cs-problem-concurrent-tf',
    ],
    'Three requirements for a valid solution': [
      'c5-only-bounded-waiting-tf',
      'c5-mutual-exclusion',
      'c5-not-a-requirement',
      'c5-mutual-exclusion-essential-tf',
      'c5-at-least-one-req-tf',
      'c5-cs-three-requirements-essay',
    ],
  },
  'c5-hardware': {
    [LESSON_INTRO]: ['c5-hardware-software-levels'],
    'Peterson’s solution (software — 2 processes)': [
      'c5-peterson-tf',
      'c5-peterson-busy-waiting-tf',
      'c5-peterson-proof-essay',
    ],
    'Synchronization hardware: interrupts vs atomic instructions': [
      'c5-cas-interruptible-tf',
      'c5-atomic-instruction-essay',
    ],
  },
  'c5-semaphores': {
    'Mutex locks & the cost of busy waiting': [
      'c5-busy-waiting-cost',
      'c5-mutex-hardware-tf',
    ],
    'Semaphores: counting, binary & ordering': ['c5-mutex-vs-binary-semaphore-mcq'],
    'Implementation without busy waiting': [
      'c5-semaphore-busy-waiting-tf',
      'c5-semaphores-essay',
    ],
    'Problems of using semaphores as a synchronization tool': [
      'c5-signal-then-wait',
      'c5-wait-then-wait',
      'c5-incorrect-use-tf',
    ],
  },
  'c5-classic': {
    'Bounded-buffer (producer–consumer) problem': [
      'c5-producer-consumer-semaphores',
      'c5-bounded-buffer-needs-mcq',
      'c5-bounded-buffer-why-mutex-essay',
    ],
    'Readers–writers problem': [
      'c5-readers-writers-first',
      'c5-readers-writers-essay',
      'c5-rw-multiple-writers-tf',
    ],
    'Dining-philosophers problem': [
      'c5-dining-philosophers-cs-essay',
      'c5-dining-philosophers-sem-essay',
    ],
  },
  'c6-basics': {
    'The CPU–I/O burst cycle': ['c6-burst-cycle-tf'],
    'The CPU scheduler & four decision points': [
      'c6-preemptive-difference',
      'c6-preemptive-cases',
      'c6-preemptive-definition',
      'c6-preemptive-interrupt-tf',
      'c6-decision-waiting-ready-tf',
      'c6-preemptive-interrupted-if-mcq',
    ],
    'The dispatcher & dispatch latency': [
      'c6-dispatch-latency',
      'c6-dispatcher-latency-tf',
      'c6-dispatcher-assigns-mcq',
    ],
    'Scheduling criteria & core formulas': [
      'c6-objective-2024',
      'c6-objective-2023',
      'c6-response-time',
      'c6-throughput-tf',
      'c6-b-turnaround',
      'c6-b-waiting',
      'c6-25-turnaround',
      'c6-25-waiting',
    ],
  },
  'c6-fcfs-sjf': {
    'First-Come, First-Served (FCFS)': [
      'c6-convoy-algorithm',
      'c6-fcfs-disadvantage',
      'c6-fcfs-problem-fill',
      'c6-fcfs-starvation-tf',
      'c6-calc-fcfs',
    ],
    'Shortest-Job-First (SJF)': [
      'c6-sjf-advantage',
      'c6-sjf-optimal-tf-2023',
      'c6-sjf-optimal-tf-2020',
      'c6-min-avg-waiting',
    ],
    'Predicting the next CPU burst': ['c6-exponential-averaging-mcq'],
    'Preemptive SJF: SRTF': [
      'c6-calc-srtf',
      'c6-srtf-convoy-tf',
      'c6-srtf-name-tf',
    ],
  },
  'c6-priority-rr': {
    'Priority scheduling': [
      'c6-aging-2024',
      'c6-aging-2020',
      'c6-sjf-as-priority',
      'c6-calc-priority',
      'c6-aging-25-mcq',
    ],
    'Round Robin (RR)': [
      'c6-timesharing-rr',
      'c6-response-interactive',
      'c6-rr-nonpreemptive-tf',
    ],
    'Tracing RR with arrival times & same-instant ties': [
      'c6-calc-rr',
      'c6-rr2-p1-waiting',
      'c6-rr2-p2-turnaround',
      'c6-rr2-p4-waiting',
      'c6-rr2-avg-turnaround',
      'c6-rr3-calc',
    ],
    'Quantum sizing & context-switch overhead': [
      'c6-rr-large-quantum-2024',
      'c6-rr-large-slices-2020',
      'c6-fcfs-rr-infinite-tf',
      'c6-rr-decrease-quantum-tf',
      'c6-calc-cs-overhead',
      'c6-rr-large-quantum-sjf-tf',
    ],
  },
  'c6-multilevel': {
    'Multilevel queue (MLQ)': [
      'c6-mlq-starvation-tf',
      'c6-mlq-reason',
      'c6-mlq-quantum-sizes-essay',
    ],
    'Multilevel feedback queue (MLFQ)': [
      'c6-mlfq-fill',
      'c6-mlfq-move-tf',
      'c6-mlfq-goal-tf',
    ],
    'Multiple-processor scheduling': [
      'c6-multiprocessor-challenge',
      'c6-load-balancing-affinity-tf',
    ],
  },
  'c6-evaluation': {
    '3 · Simulation & 4 · Implementation': ['c6-evaluation-essay'],
    'Multi-algorithm scheduling lab': [
      'c6-b-gantt',
      'c6-b-minimum',
      'c6-calc-5proc-4algos',
      'c6-calc-5proc-t0-4algos',
      'c6-25-gantt',
      'c6-25-averages',
    ],
  },
  'c8-foundations': {
    '1 · Base & Limit Registers (Hardware Protection)': [
      'c8-base-limit-purpose-mcq',
      'c8-base-limit-order-tf',
      'c8-base-limit-protect-tf',
    ],
    '3 · Logical vs. Physical Address & the MMU': [
      'c8-relocation-reg-purpose-mcq',
      'c8-logical-vs-phys-diff-24-mcq',
      'c8-logical-vs-phys-diff-23-mcq',
      'c8-mmu-direction-tf',
      'c8-cpu-generated-addr-mcq',
      'c8-relocation-protect-mcq',
      'c8-user-prog-phys-tf',
      'c8-cpu-addr-phys-tf',
      'c8-logical-vs-phys-essay',
    ],
    '4 · Dynamic Loading vs. Dynamic Linking': [
      'c8-dyn-linking-useful-mcq',
      'c8-dyn-loading-adv-24-mcq',
      'c8-dyn-linking-defers-mcq',
      'c8-dyn-loading-benefit-23-mcq',
      'c8-dyn-loading-adv-20-mcq',
    ],
  },
  'c8-contiguous': {
    [LESSON_INTRO]: ['c8-contiguous-simplest-tf'],
    '1 · Swapping (When RAM Fills Up)': [
      'c8-swap-transfer-time-mcq',
      'c8-swapping-backing-tf',
    ],
    '2 · Hardware Translation, Holes & Fit Strategies': [
      'c8-smallest-leftover-mcq',
      'c8-hole-definition-mcq',
      'c8-draw-contiguous-essay',
      'c8-bestfit-228k-mcq',
      'c8-worstfit-112k-mcq',
      'c8-firstfit-112k-mcq',
      'c8-fit-5holes-calc',
      'c8-best-fit-drawback-mcq',
      'c8-largest-hole-mcq',
    ],
    '3 · External vs. Internal Fragmentation & Compaction': [
      'c8-compaction-ext-tf',
      'c8-contiguous-disadv-mcq',
      'c8-internal-frag-stmt-mcq',
      'c8-ext-frag-always-mcq',
      'c8-compaction-internal-tf',
      'c8-first-best-internal-tf',
      'c8-internal-vs-external-essay',
    ],
    '4 · The 50-Percent Rule (Why "50%" Means 1/3 of RAM Lost!)': ['c8-50-percent-rule-mcq'],
  },
  'c8-segmentation': {
    [LESSON_INTRO]: [
      'c8-seg-user-paging-sys-tf',
      'c8-seg-user-view-tf',
      'c8-seg-user-view-fill',
    ],
    '1 · Logical Address <s, d>, Segment Table & STBR vs. STLR': [
      'c8-stlr-num-segments-mcq',
      'c8-draw-segmentation-essay',
      'c8-2d-page-table-tf',
      'c8-stlr-location-tf',
      'c8-seg-limit-contains-mcq',
    ],
    '2 · Pure Segmentation: 2 Big Wins & 1 Big Catch': [
      'c8-seg-external-frag-tf',
      'c8-reentrant-shared-mcq',
    ],
  },
  'c8-paging': {
    '1 · Pages, Frames & Internal Fragmentation': [
      'c8-paging-avoids-frag-mcq',
      'c8-fixed-size-blocks-mcq',
      'c8-paging-internal-calc-mcq',
      'c8-paging-no-frag-mcq',
      'c8-paging-internal-fill',
      'c8-paging-all-frag-tf',
      'c8-noncontiguous-paging-mcq',
      'c8-small-page-advantage-mcq',
      'c8-max-internal-frag-mcq',
    ],
    '2 · Address Translation & Bit Calculations (Step by Step)': [
      'c8-draw-paging-essay',
      'c8-paging-64kb-pagesize-mcq',
      'c8-paging-64kb-offset-mcq',
      'c8-paging-64kb-maxpages-mcq',
      'c8-addr-two-parts-mcq',
      'c8-paging-8p-2kb-logical-mcq',
      'c8-paging-8p-2kb-physical-mcq',
      'c8-paging-8p-1024w-calc',
    ],
    '3 · Double Memory Access & the TLB': [
      'c8-tlb-improves-perf-mcq',
      'c8-tlb-double-access-tf',
      'c8-tlb-purpose-23-mcq',
      'c8-pt-main-memory-tf',
      'c8-tlb-miss-mcq',
      'c8-tlb-eat-130-calc',
    ],
    '4 · Memory Protection & Shared Pages': ['c8-paging-protect-pow2-share-essay'],
  },
  'c8-page-tables': {
    '1 · The 3 Alternative Page-Table Structures': [
      'c8-inverted-pt-tradeoff-mcq',
      'c8-page-table-structures-essay',
    ],
    '2 · Master Comparison: Contiguous vs. Pure Segmentation vs. Pure Paging': [
      'c8-paging-ext-seg-int-tf',
      'c8-paging-protect-share-vm-essay',
      'c8-compare-3schemes-matrix',
      'c8-convert-examples-essay',
    ],
  },
  'c9-demand-paging': {
    '1 · Virtual Memory & the Lazy Swapper (Pager)': [
      'c9-swap-space-purpose-mcq',
      'c9-lazy-swapper-mcq',
      'c9-vm-throughput-tf',
      'c9-vm-vs-contig-mcq',
      'c9-demand-basic-idea-mcq',
      'c9-vm-separation-tf',
      'c9-lazy-swapper-tf',
      'c9-demand-entire-process-tf',
      'c9-vm-advantage-25-mcq',
    ],
    '2 · One Bit (v / i), Three Outcomes & Handling a Page Fault': [
      'c9-demand-not-in-mem-mcq',
      'c9-pf-resident-tf',
      'c9-pf-software-int-tf',
      'c9-demand-no-cs-tf',
    ],
    '3 · Demand-Paging Performance: Effective Access Time (EAT)': [
      'c9-eat-definition-mcq',
      'c9-eat-evaluates-tf',
    ],
    '4 · Copy-on-Write (COW) & Zero-Fill-on-Demand': [
      'c9-cow-benefit-mcq',
      'c9-cow-how-improves-mcq',
      'c9-zero-fill-while-tf',
    ],
  },
  'c9-replacement-core': {
    '1 · One Universal Method + The 3 Victim Rules (FIFO, LRU, OPT)': [
      'c9-calc-22ref-fifo-repl-mcq',
      'c9-calc-abcde-lru3-repl-mcq',
      'c9-calc-abcde-fifo4-repl-mcq',
      'c9-repl-20ref-4f-matrix',
    ],
    '2 · Step-by-Step Worked Trace: Watch FIFO, LRU & OPT Split!': [
      'c9-repl-22ref-3f-matrix',
      'c9-calc-22ref-lru-mcq',
      'c9-calc-22ref-opt-mcq',
      'c9-calc-abcde-opt3-mcq',
      'c9-repl-20ref-3f-matrix',
      'c9-repl-20ref-5f-matrix',
      'c9-repl-lru-fifo-table-matrix',
    ],
    '3 · Belady’s Anomaly & Why Stack Algorithms Never Break': [
      'c9-belady-24-mcq',
      'c9-belady-23-mcq',
      'c9-fifo-more-frames-tf',
      'c9-calc-abcde-fifo3-mcq',
      'c9-belady-lru-tf',
    ],
    '4 · Modify (Dirty) Bit: Skipping Useless Disk Writes': [
      'c9-dirty-bit-overhead-tf',
      'c9-valid-vs-dirty-mcq',
      'c9-dirty-bit-purpose-mcq',
    ],
  },
  'c9-lru-approx': {
    '1 · Second-Chance (Clock) — Rule & Worked Trace': [
      'c9-second-chance-how-mcq',
      'c9-clock-circular-mcq',
      'c9-second-chance-ref1-tf',
    ],
    '2 · Enhanced Second-Chance (ref, mod) & Master Ranking': [
      'c9-enhanced-sc-mcq',
      'c9-rank-belady-matrix',
    ],
  },
  'c9-frame-allocation': {
    '1 · Fixed (Equal & Proportional) vs. Priority Allocation': [
      'c9-proportional-128-mcq',
      'c9-frame-alloc-def-tf',
      'c9-equal-100-5-tf',
    ],
    '2 · Global vs. Local Page Replacement': [
      'c9-global-vs-local-24-mcq',
      'c9-global-vs-local-23-mcq',
      'c9-local-own-frames-tf',
      'c9-local-own-frames-fill',
    ],
  },
  'c9-thrashing': {
    '1 · The Thrashing Spiral, Instant Diagnosis & Thrashing vs. Swapping': [
      'c9-thrashing-24-mcq',
      'c9-thrashing-more-frames-tf',
      'c9-thrashing-vs-swapping-mcq',
      'c9-thrashing-paging-20-mcq',
      'c9-thrashing-decreases-cpu-tf',
      'c9-thrashing-increases-cpu-tf',
      'c9-thrashing-paging-25-mcq',
    ],
    '2 · Locality, Working-Set Model (Δ) & Worked D > m Math': [
      'c9-working-set-24-mcq',
      'c9-working-set-23-mcq',
      'c9-working-set-prevents-tf',
    ],
    '3 · Complete 3-Part Chain: Cause → Detect → Eliminate': ['c9-thrashing-cause-detect-cure-essay'],
  },
}

export interface LessonLink {
  section: Section
  chapterNumber: number
  /** 0 for the lesson's introduction. */
  partNumber: number
  partTitle: string
  href: string
}

/** The anchor `SectionPage` gives each block of a lesson. */
export const blockAnchor = (index: number) => `block-${index}`

const linksByQuestion = new Map<string, LessonLink>()
for (const [sectionId, parts] of Object.entries(lessonParts)) {
  const section = allSectionsById.get(sectionId)
  const chapter = chapterOfSection(sectionId)
  if (!section || !chapter) continue
  const titles = section.blocks.flatMap((block, index) => (block.kind === 'subsection' ? [{ title: block.title.en, index }] : []))
  for (const [partTitle, questionIds] of Object.entries(parts)) {
    const position = titles.findIndex(({ title }) => title === partTitle)
    if (position === -1 && partTitle !== LESSON_INTRO) continue
    const anchor = blockAnchor(position === -1 ? 0 : titles[position]!.index)
    const link: LessonLink = {
      section,
      chapterNumber: Number(chapter.meta.number),
      partNumber: position + 1,
      partTitle,
      href: osPath(`/section/${sectionId}#${anchor}`),
    }
    for (const id of questionIds) linksByQuestion.set(id, link)
  }
}

export function lessonLinkFor(question: Question): LessonLink | undefined {
  return linksByQuestion.get(question.id)
}
