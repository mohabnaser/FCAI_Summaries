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
    ar: 'الـ process في الذاكرة وحالاتها والـ PCB، أنواع الـ schedulers والـ context switch، إنشاء وإنهاء العمليات (`fork`/`exec`/`wait`/`exit`)، التواصل بين العمليات (IPC)، وتقنيات الـ client–server الأربعة.',
  },
  checklist: [
    {
      en: 'Process memory: Text (code), Data (globals), Heap (dynamic), Stack (parameters, return addresses, local variables — never globals or PID).',
      ar: 'ذاكرة الـ process: الـ Text (الكود)، الـ Data (الـ globals)، الـ Heap (الحجز الديناميكي)، والـ Stack (الـ parameters والـ return addresses والـ locals — مش الـ globals ولا الـ PID).',
    },
    {
      en: 'States: Ready waits for CPU, Waiting waits for an event; time-slice interrupt sends `running → ready`, I/O completion sends `waiting → ready`.',
      ar: 'الحالات: الـ Ready مستنية الـ CPU والـ Waiting مستنية حدث؛ انتهاء الـ time slice يرجّعها `running → ready`، واكتمال الـ I/O يوديها `waiting → ready` مش running مباشرة.',
    },
    {
      en: 'PCB is a kernel data structure storing PID, state, PC, registers, memory and I/O info; context switch saves PC and registers (not necessarily TLB).',
      ar: 'الـ PCB هو data structure بيحفظ الـ PID والحالة والـ PC والـ registers؛ وفي الـ context switch لازم نحفظ الـ PC والـ registers (ومش لازم نحفظ الـ TLB).',
    },
    {
      en: 'Short-term scheduler runs in ms (picks from ready queue for CPU); long-term runs infrequently (controls degree of multiprogramming, aims for a good I/O + CPU mix).',
      ar: 'الـ short-term scheduler سريع جدًا (ms) وبيختار من الـ ready queue للـ CPU؛ والـ long-term نادر وبيتحكم في الـ degree of multiprogramming والتوازن بين I/O-bound و CPU-bound.',
    },
    {
      en: 'I/O-bound = many short CPU bursts (all I/O-bound → ready queue almost empty); CPU-bound = few long CPU bursts.',
      ar: 'الـ I/O-bound ليها CPU bursts كتير وقصيرة (لو كل العمليات I/O-bound فالـ ready queue فاضية غالبًا)، والـ CPU-bound ليها CPU bursts قليلة وطويلة.',
    },
    {
      en: 'Process creation & termination: `fork()` creates a duplicate (`2^n` processes for n forks), `exec()` replaces the program; termination happens via normal `exit()`, fatal error, or `abort()`.',
      ar: 'دالة `fork()` بتنشئ نسخة (`2^n` عملية بعد n استدعاء) و `exec()` بتبدّل البرنامج؛ والإنهاء بيحصل بـ `exit()` طبيعي أو fatal error أو إنهاء من process تانية بـ `abort()`.',
    },
    {
      en: 'Direct IPC names the process (1 link per pair, exactly 2 processes); indirect uses mailboxes/ports; zero-capacity queue = no buffering = rendezvous.',
      ar: 'الـ direct IPC بيسمّي الـ process (link واحد لكل اتنين processes بالظبط)، والـ indirect بيستخدم mailboxes؛ والـ zero-capacity queue = بدون buffering = rendezvous.',
    },
    {
      en: 'Client–server quartet: Sockets (IP:port), RPC (client stub locates port + marshals parameters across networked systems), Pipes (ordinary vs named/FIFO), RMI (Java Remote Method Invocation).',
      ar: 'تقنيات الـ client–server الأربعة: Sockets (IP و port)، و RPC (الـ stub يلاقي الـ port ويعمل marshalling عبر الشبكة)، و Pipes (ordinary مقابل named/FIFO)، و RMI في Java.',
    },
  ],
  slideCount: 51,
  sourceFile: 'chapter3.md',
  sourceLabel: 'Operating System Concepts, 9th ed. · Chapter 3 · Dr. Khaled Wassif',
  theme: 'sunset',
}

/** An 18-question final-exam paper sampling every Chapter 3 section (no unscored items). */
export const chapter3FinalAssessmentQuestionIds = [
  // 1 · The process
  'c3-stack-not-global',
  'c3-waiting-state',
  'c3-ready-state',
  'c3-timeslice-ready-fill',
  'c3-pcb-purpose',
  // 2 · Scheduling & context switch
  'c3-scheduler-frequency',
  'c3-ready-queue-selection',
  'c3-io-bound-ready-queue',
  'c3-context-switch-saves',
  'c3-context-switch-fill',
  // 3 · Operations (incl. Chapter 2 fork cross-ref)
  'c2-fork-create',
  'c3-termination-reasons',
  // 4 · IPC
  'c3-direct-mailbox-tf',
  'c3-indirect-mailbox',
  'c3-zero-capacity-blocks',
  'c3-direct-link-2020',
  // 5 · Client–server
  'c3-client-stub',
  'c3-rpc-separate-systems',
]
