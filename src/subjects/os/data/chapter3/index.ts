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
    ar: 'الـ process في الذاكرة وحالاتها والـ PCB، أنواع الـ schedulers والـ context switch، إنشاء وإنهاء العمليات (`fork` و`exec` و`wait` و`exit`)، التواصل بين العمليات (IPC)، وتقنيات الـ client–server الأربع.',
  },
  checklist: [
    {
      en: 'Program (passive on disk) vs Process (active in memory): Text (code), Data (globals), Heap ↑ (dynamic), Stack ↓ (parameters, return addresses, local variables — never globals or PID).',
      ar: 'الـ Program ساكن (passive على القرص) والـ Process نشطة (active): مناطقها Text (الكود)، Data (الـ globals)، Heap ↑ (حجز ديناميكي)، وStack ↓ (parameters وreturn addresses وlocals — مش globals ولا PID).',
    },
    {
      en: 'Five states: New, Ready (waits for CPU), Running (executing), Waiting (waits for event/I/O), Terminated; timer interrupt sends `running → ready`, I/O completion sends `waiting → ready`.',
      ar: 'الحالات الخمس: New وReady (تنتظر الـ CPU) وRunning وWaiting (تنتظر حدثًا/I/O) وTerminated؛ انتهاء الـ quantum يرجّعها `running → ready` واكتمال الـ I/O ينقلها `waiting → ready`.',
    },
    {
      en: 'PCB is a kernel data structure; a context switch (pure overhead) saves current PC, CPU registers, and memory allocation, reloads the next PCB, and runs cache flushes (hardware TLB need not be saved in PCB).',
      ar: 'الـ PCB هيكل بيانات في الـ kernel؛ والـ context switch (pure overhead) يحفظ الـ PC والـ registers وتخصيص الذاكرة ويستعيد العملية التالية مع تفريغ الـ caches (والـ TLB لا يلزم حفظه بالـ PCB).',
    },
    {
      en: 'Queues & schedulers: Job queue = all processes; Ready queue = in-RAM ready. Short-term (ms, ready→CPU); Long-term (s–min, controls degree of multiprogramming & process mix); Medium-term (swap out/in).',
      ar: 'الطوابير والمجدولات: Job queue لكل العمليات؛ Ready queue للجاهزة في الرام. Short-term (ms للـ CPU)، وLong-term (ثوانٍ–دقائق للـ degree والخليط)، وMedium-term (للـ swapping).',
    },
    {
      en: 'I/O-bound = many short CPU bursts (all I/O-bound → ready queue almost empty, scheduler has little to do); CPU-bound = few very long CPU bursts.',
      ar: 'الـ I/O-bound ليها CPU bursts كتير وقصيرة (لو كل العمليات I/O-bound فالـ ready queue فاضية غالبًا)، والـ CPU-bound ليها CPU bursts قليلة وطويلة.',
    },
    {
      en: 'Process operations: `fork()` creates a duplicate (`2^n` processes after `n` forks), `exec()` replaces the program; creation options (concurrent/wait; all/subset/no resources); termination via `exit()`, fatal error, parent `abort()`, or cascading termination.',
      ar: 'عمليات الـ process: دالة `fork()` تنشئ نسخة (`2^n` عملية) و`exec()` تبدّل البرنامج؛ خيارات الإنشاء (توازي/انتظار، كل/جزء/بلا موارد)؛ والإنهاء عبر `exit()` أو fatal error أو `abort()` أو cascading termination.',
    },
    {
      en: 'Cooperating = can affect/be affected by other processes (not just having children). Direct IPC names the process (1 link per pair, exactly 2 processes); indirect uses mailboxes/ports (owner receives & destroys); zero-capacity = no buffering = rendezvous.',
      ar: 'الـ cooperating تؤثر/تتأثر بعمليات أخرى (مش مجرد وجود أبناء). الـ direct يسمّي العملية (link واحد لزوج واحد)، والـ indirect يستخدم mailboxes؛ والـ zero-capacity = بدون buffering = rendezvous.',
    },
    {
      en: 'Client–server quartet: Sockets (pair of `IP:port` endpoints), RPC (client stub + matchmaker port lookup + marshalling across networked systems), Pipes (ordinary `fd(0)/fd(1)` parent–child vs named/FIFO bidirectional), Java RMI (`stub ↔ skeleton`).',
      ar: 'تقنيات الـ client–server الأربع: Sockets (زوج من نقاط `IP:port`)، وRPC (client stub + matchmaker + marshalling عبر الشبكة)، وPipes (عادية `fd(0)/fd(1)` مقابل named/FIFO ثنائية)، وJava RMI (`stub ↔ skeleton`).',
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
