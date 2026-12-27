import type { ChapterMeta, Section } from '../../types'
import { processConcept } from './sections/s1-process-concept'
import { scheduling } from './sections/s2-scheduling'
import { operations } from './sections/s3-operations'
import { ipc } from './sections/s4-ipc'
import { clientServer } from './sections/s5-client-server'

/**
 * Chapter 3 covers five sections following the lecture progression:
 *
 *  1 The process ................ concept, memory layout, states, PCB
 *  2 Scheduling ................. queues, schedulers, process mix, context switch
 *  3 Operations ................. tree, pid, fork/exec/wait, termination
 *  4 IPC ........................ shared memory, bounded buffer, message passing
 *  5 Client–server .............. sockets, RPC, pipes, RMI
 */
export const chapter3Sections: Section[] = [processConcept, scheduling, operations, ipc, clientServer].sort(
  (a, b) => a.order - b.order,
)

export const chapter3Meta: ChapterMeta = {
  id: 'chapter-3',
  number: '03',
  title: 'Processes',
  shortTitle: 'Processes',
  subtitle:
    'What a process is, how the OS schedules, creates and ends it, and how processes talk — shared memory, message passing and client–server channels.',
  lede: {
    en: 'The process concept, process scheduling, process creation and termination, interprocess communication through shared memory and message passing, and communication in client–server systems.',
    ar: 'الـ process في الـ memory والـ states والـ PCB، والـ schedulers والـ context switch، وإنشاء وإنهاء الـ processes (`fork` و `exec` و `wait` و `exit`)، والـ IPC، و4 طرق للـ client–server.',
  },
  checklist: [
    {
      en: 'Program (passive on disk) vs Process (active in memory): Text (code), Data (globals), Heap ↑ (dynamic), Stack ↓ (parameters, return addresses, local variables — never globals or PID).',
      ar: 'الـ program passive على الـ disk والـ process active: Text (الـ code)، و Data (globals)، و Heap ↑ (dynamic)، و Stack ↓ (parameters و return addresses و locals، مش globals ولا PID).',
    },
    {
      en: 'Five states: New, Ready (waits for CPU), Running (executing), Waiting (waits for event/I/O), Terminated; timer interrupt sends `running → ready`, I/O completion sends `waiting → ready`.',
      ar: '5 states: New و Ready (مستنية CPU) و Running و Waiting (مستنية event/I/O) و Terminated. الـ quantum خلص → `running → ready`، والـ I/O خلص → `waiting → ready`.',
    },
    {
      en: 'PCB is a kernel data structure; a context switch (pure overhead) saves current PC, CPU registers, and memory allocation, reloads the next PCB, and runs cache flushes (hardware TLB need not be saved in PCB).',
      ar: 'الـ PCB هو data structure في الـ kernel. والـ context switch (pure overhead) بيحفظ الـ PC والـ registers والـ memory allocation ويحمّل اللي بعدها (والـ TLB مش لازم يتحفظ في الـ PCB).',
    },
    {
      en: 'Queues & schedulers: Job queue = all processes; Ready queue = in-RAM ready. Short-term (ms, ready→CPU); Long-term (s–min, controls degree of multiprogramming & process mix); Medium-term (swap out/in).',
      ar: 'الـ queues والـ schedulers: Job queue لكل الـ processes، و Ready queue للجاهزة في الـ RAM. الـ short-term (ms للـ CPU)، والـ long-term (ثواني–دقايق للـ degree والخليط)، والـ medium-term (الـ swapping).',
    },
    {
      en: 'I/O-bound = many short CPU bursts (all I/O-bound → ready queue almost empty, scheduler has little to do); CPU-bound = few very long CPU bursts.',
      ar: 'الـ I/O-bound عندها CPU bursts كتير وقصيرة (لو الكل كده الـ ready queue غالبًا فاضية)، والـ CPU-bound عندها قليلة وطويلة جدًا.',
    },
    {
      en: 'Process operations: `fork()` creates a duplicate (`2^n` processes after `n` forks), `exec()` replaces the program; creation options (concurrent/wait; all/subset/no resources); termination via `exit()`, fatal error, parent `abort()`, or cascading termination.',
      ar: 'الـ `fork()` بتعمل نسخة (`2^n` processes) والـ `exec()` بتغيّر البرنامج. والاختيارات: concurrent أو الـ parent يستنى، وكل أو جزء أو ولا حاجة من الموارد. والانتهاء بـ `exit()` أو fatal error أو `abort()` أو cascading termination.',
    },
    {
      en: 'Cooperating = can affect/be affected by other processes (not just having children). Direct IPC names the process (1 link per pair, exactly 2 processes); indirect uses mailboxes/ports (owner receives & destroys); zero-capacity = no buffering = rendezvous.',
      ar: 'الـ cooperating process بتأثّر أو تتأثر بغيرها (مش مجرد إن ليها children). الـ direct بيسمّي الـ process (link واحد لاتنين)، والـ indirect بـ mailboxes. والـ zero capacity = من غير buffering = rendezvous.',
    },
    {
      en: 'Client–server quartet: Sockets (pair of `IP:port` endpoints), RPC (client stub + matchmaker port lookup + marshalling across networked systems), Pipes (ordinary `fd(0)/fd(1)` parent–child vs named/FIFO bidirectional), Java RMI (`stub ↔ skeleton`).',
      ar: '4 طرق للـ client–server: Sockets (زوج `IP:port`)، و RPC (client stub + matchmaker + marshalling على network)، و Pipes (ordinary `fd(0)/fd(1)` و named/FIFO في الاتجاهين)، و Java RMI (`stub ↔ skeleton`).',
    },
  ],
  slideCount: 51,
  sourceFile: 'chapter3.md',
  sourceLabel: 'Operating System Concepts, 9th ed. · Chapter 3 · Dr. Khaled Wassif',
  theme: 'sunset',
}

/** A 26-question final-exam paper sampling every Chapter 3 section (all scored, 2015–2024 finals). */
export const chapter3FinalAssessmentQuestionIds = [
  // 1 · The process (6)
  'c3-process-passive-tf',
  'c3-stack-not-global',
  'c3-waiting-state',
  'c3-ready-state',
  'c3-timeslice-ready-fill',
  'c3-pcb-purpose',
  // 2 · Scheduling & context switch (8)
  'c3-quantum-transfer-tf',
  'c3-ready-queue-all-tf',
  'c3-short-term-degree-tf',
  'c3-short-term-invoked-tf',
  'c3-scheduler-frequency',
  's4-degree-mcq',
  'c3-io-bound-ready-queue',
  'c3-context-switch-saves',
  // 3 · Operations (3, incl. Chapter 2 fork cross-ref & 2019 Fall essay)
  'c2-fork-create',
  'c3-termination-reasons',
  'c3-creation-termination-essay',
  // 4 · IPC (5)
  'c3-cooperating-children-tf',
  'c3-direct-mailbox-tf',
  'c3-indirect-mailbox',
  'c3-direct-link-2020',
  'c3-zero-capacity-blocks',
  // 5 · Client–server (4)
  'c3-sockets-pair-tf',
  'c3-client-stub',
  'c3-rpc-separate-systems',
  'c3-rmi-2024',
]
