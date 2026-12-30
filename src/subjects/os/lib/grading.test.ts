import { describe, expect, it } from 'vitest'
import { answerIsEmpty, buildQuizResult } from './quiz'
import {
  gradeQuestion,
  matchKeywordGroups,
  normaliseAnswer,
  patternMatches,
} from './grading'
import { allQuestions, chapter1Questions, chapter2Questions, chapter3Questions, chapter5Questions, chapter6Questions, getQuestion } from '../data/questions'
import type { GanttBuildQuestion, MatrixQuestion, OrderQuestion } from '../types'

const mcq = getQuestion('s1-kernel-not-true')
const fill = getQuestion('s1-kernel-fill')
const dmaFill = getQuestion('s9-dma-fill')
const tf = getQuestion('s5-privileged-tf')
const short = getQuestion('s5-dual-mode-short')
const trapsPurpose = getQuestion('c1-interrupts-traps-purpose-essay')
const orderQ = getQuestion('c1-storage-ranking-order') as OrderQuestion
const flagged = getQuestion('c3-cpu-bound-ready-queue')

describe('normaliseAnswer & patternMatches', () => {
  it('lowercases, strips non-decimal punctuation, preserves ++/-- and collapses whitespace', () => {
    expect(normaliseAnswer('  The   KERNEL! ')).toBe('the kernel')
    expect(normaliseAnswer('I/O device!')).toBe('i o device')
    expect(normaliseAnswer('user-mode, kernel-mode.')).toBe('user mode kernel mode')
    expect(normaliseAnswer('3.75 ms.')).toBe('3.75 ms')
    expect(normaliseAnswer('count++ and count--')).toBe('count++ and count--')
  })

  it('matches whole words and prefix stems without false substring hits', () => {
    expect(patternMatches('dma controller', 'dma')).toBe(true)
    expect(patternMatches('grandma', 'dma')).toBe(false)
    expect(patternMatches('protection of hardware', 'protect*')).toBe(true)
    expect(patternMatches('notify cpu asynchronously', 'no')).toBe(false)
    expect(patternMatches('no user cannot generate traps', 'no')).toBe(true)
  })
})

describe('gradeQuestion', () => {
  it('grades a multiple-choice answer by option id', () => {
    expect(gradeQuestion(mcq, 'c').correct).toBe(true)
    expect(gradeQuestion(mcq, 'a').correct).toBe(false)
    expect(gradeQuestion(mcq, undefined).correct).toBe(false)
  })

  it('grades true/false strictly', () => {
    expect(gradeQuestion(tf, false).correct).toBe(true)
    expect(gradeQuestion(tf, true).correct).toBe(false)
  })

  it('accepts any listed fill-in variant with lenient normalisation', () => {
    expect(gradeQuestion(fill, { b1: 'Kernel' }).correct).toBe(true)
    expect(gradeQuestion(fill, { b1: 'the KERNEL.' }).correct).toBe(true)
    expect(gradeQuestion(fill, { b1: 'operating system' }).correct).toBe(false)
    expect(gradeQuestion(fill, { b1: '   ' }).correct).toBe(false)
  })

  it('requires every blank in a multi-blank fill-in to be correct', () => {
    // A synthetic multi-blank question keeps this check independent of bank changes.
    const multi = {
      ...fill,
      id: 'test-multi-fill',
      blanks: [
        { id: 'b1', label: 'Blank 1', accepted: ['kernel'] },
        { id: 'b2', label: 'Blank 2', accepted: ['interrupt'] },
      ],
    }
    expect(gradeQuestion(multi, { b1: 'kernel', b2: 'interrupt' }).correct).toBe(true)
    expect(gradeQuestion(multi, { b1: 'kernel', b2: 'trap' }).correct).toBe(false)
    expect(gradeQuestion(multi, { b1: 'kernel' }).correct).toBe(false)
  })

  it('accepts whole-word acronyms in fill-in blanks without false substring matches', () => {
    expect(gradeQuestion(dmaFill, { b1: 'DMA' }).correct).toBe(true)
    expect(gradeQuestion(dmaFill, { b1: 'DMA controller' }).correct).toBe(true)
    expect(gradeQuestion(dmaFill, { b1: 'Direct Memory Access' }).correct).toBe(true)
    expect(gradeQuestion(dmaFill, { b1: 'grandma' }).correct).toBe(false)
  })

  it('grades short answers against concept groups, structured rubrics, and multi-part answers', () => {
    const strong =
      'Dual-mode operation distinguishes user mode from kernel mode using a mode bit to protect the system. A system call or trap enters the kernel to run privileged instructions such as setting the timer or performing I/O.'
    const detail = gradeQuestion(short, strong)
    expect(detail.correct).toBe(true)
    expect(detail.matchedGroups?.length).toBeGreaterThanOrEqual(5)
    expect(detail.missedGroups?.length).toBe(0)

    const conciseStudentParts = {
      what: 'Two hardware modes: user-mode (1) and kernel-mode (0) controlled by a mode bit.',
      'why-how': 'Protects OS from buggy code; a syscall switches to kernel mode and returns to user mode.',
      privileged: 'Harmful instructions allowed ONLY in kernel mode.',
      examples: 'IO control, setting timer, halt CPU.',
    }
    expect(gradeQuestion(short, conciseStudentParts).correct).toBe(true)

    // Contradiction check via forbid rule
    const wrongPrivileged = {
      ...conciseStudentParts,
      privileged: 'Privileged instructions run only in user mode and not kernel.',
    }
    expect(gradeQuestion(short, wrongPrivileged).correct).toBe(false)

    // Buzzword dump missing required parts must fail
    expect(gradeQuestion(short, 'It has two modes.').correct).toBe(false)
    expect(
      gradeQuestion(short, {
        what: 'user kernel mode bit',
        'why-how': '',
        privileged: '',
        examples: '',
      }).correct,
    ).toBe(false)
  })

  it('enforces negation / forbid rules on yes-no essay sub-parts', () => {
    expect(
      gradeQuestion(trapsPurpose, {
        purpose: 'Notify CPU of I/O completion without polling.',
        diff: 'Interrupt is hardware-generated; trap is software-generated.',
        purposely: 'Yes, user programs trigger traps purposely via system calls to request OS services.',
      }).correct,
    ).toBe(true)

    expect(
      gradeQuestion(trapsPurpose, {
        purpose: 'Notify CPU of I/O completion without polling.',
        diff: 'Interrupt is hardware-generated; trap is software-generated.',
        purposely: 'No, user programs cannot purposely trigger traps for system calls.',
      }).correct,
    ).toBe(false)

    // Regression: valid "Yes" answer mentioning "no direct access" / "cannot execute" MUST pass!
    expect(
      gradeQuestion(trapsPurpose, {
        purpose: 'Notify CPU of I/O completion without polling.',
        diff: 'Interrupt is hardware-generated; trap is software-generated.',
        purposely:
          'Yes, because a user program has no direct access to hardware and cannot execute privileged instructions, so it triggers a trap via a system call.',
      }).correct,
    ).toBe(true)

    // Regression: swapped interrupt/trap definitions MUST fail!
    expect(
      gradeQuestion(trapsPurpose, {
        purpose: 'Notify CPU of I/O completion without polling.',
        diff: 'An interrupt is software-generated, whereas a trap is hardware-generated.',
        purposely: 'Yes, via system calls to request OS services.',
      }).correct,
    ).toBe(false)

    const vsTraps = getQuestion('c1-interrupts-vs-traps-essay')
    expect(
      gradeQuestion(vsTraps, {
        interrupt: 'An interrupt is software-generated calling an ISR.',
        trap: 'A trap is hardware-generated on an error.',
      }).correct,
    ).toBe(false)

    const dualProt = getQuestion('c1-dual-mode-protection-essay')
    expect(gradeQuestion(dualProt, 'Kernel mode and user mode protect hardware.').correct).toBe(false)
    expect(
      gradeQuestion(
        dualProt,
        'Privileged instructions run in kernel and user modes, which protects the OS.',
      ).correct,
    ).toBe(false)

    const mcEssay = getQuestion('c1-multiprocessor-multicore-essay')
    expect(
      gradeQuestion(mcEssay, {
        advantages: 'Increased throughput, saves money, increased reliability.',
        types: 'AMP and SMP.',
        diff: 'Multicore puts multiple cores on one chip.',
        efficient: 'Multicore because all cores are on one chip and use less energy.',
      }).correct,
    ).toBe(true)
    expect(
      gradeQuestion(mcEssay, {
        advantages: 'Increased throughput, economy of scale, increased reliability.',
        types: 'AMP and SMP.',
        diff: 'Multicore puts multiple cores on one chip.',
        efficient: 'Multiprocessor systems are more efficient than multicore because between-chip communication is faster.',
      }).correct,
    ).toBe(false)
  })

  it('guarantees every Chapter 1, 2, 3, 5, and 6 short-answer modelAnswer passes its own rubric and avoids numbered part labels', () => {
    const upgradedEssays = [
      ...chapter1Questions,
      ...chapter2Questions,
      ...chapter3Questions,
      ...chapter5Questions,
      ...chapter6Questions,
    ].filter((q) => q.type === 'short')
    expect(upgradedEssays.length).toBeGreaterThanOrEqual(24)
    for (const essay of upgradedEssays) {
      const result = gradeQuestion(essay, essay.modelAnswer)
      expect(result.correct, `${essay.id} modelAnswer failed: missed=${JSON.stringify(result.missedGroups)}`).toBe(true)
      for (const part of essay.parts ?? []) {
        expect(part.label.en, `${essay.id}:${part.id} double-number prefix`).not.toMatch(/^\d+\.\s/)
        if (part.label.ar) {
          expect(part.label.ar, `${essay.id}:${part.id} ar double-number prefix`).not.toMatch(/^\d+\.\s/)
        }
      }
    }
  })

  it('enforces structured rubrics on Chapter 6 essays', () => {
    const mlqQ = getQuestion('c6-mlq-quantum-sizes-essay')
    expect(
      gradeQuestion(
        mlqQ,
        'Higher-priority interactive processes get a smaller quantum for fast response time; lower-priority CPU-bound batch processes get a larger quantum for fewer context switches.',
      ).correct,
    ).toBe(true)
    expect(gradeQuestion(mlqQ, 'Smaller quantum gives fast response time.').correct).toBe(false)

    const evalQ = getQuestion('c6-evaluation-essay')
    expect(
      gradeQuestion(
        evalQ,
        '1. Deterministic modeling: exact and simple on a fixed workload, but only for that specific workload. 2. Queueing models: uses Little’s formula without running code, but only approximations. 3. Simulation: trace tapes give more accurate results, but expensive and slow. 4. Implementation: only completely accurate method in a real OS, but high cost and risk.',
      ).correct,
    ).toBe(true)
    // Missing Implementation must fail!
    expect(
      gradeQuestion(
        evalQ,
        'Deterministic modeling is simple but specific. Queueing models use probabilities but are approximations. Simulation uses trace tapes but is expensive.',
      ).correct,
    ).toBe(false)
  })

  it('enforces zero spoiler placeholders and valid rubric partIds across all OS essays', () => {
    const allEssays = allQuestions.filter((q) => q.type === 'short')
    expect(allEssays.length).toBeGreaterThanOrEqual(24)
    for (const essay of allEssays) {
      const partIds = new Set((essay.parts ?? []).map((p) => p.id))
      for (const part of essay.parts ?? []) {
        expect(part.placeholder, `${essay.id}:${part.id} must not leak spoiler placeholder`).toBeUndefined()
      }
      for (const criterion of essay.rubric ?? []) {
        if (criterion.partId) {
          expect(partIds.has(criterion.partId), `${essay.id}:${criterion.id} references unknown partId ${criterion.partId}`).toBe(true)
        }
      }
    }
  })

  it('enforces structured multi-part rubrics and anti-cheat forbid rules on Chapter 5 essays', () => {
    const atomicEssay = getQuestion('c5-atomic-instruction-essay')
    expect(
      gradeQuestion(atomicEssay, {
        instruction: 'test_and_set is an atomic (non-interruptible) instruction that returns old value and sets TRUE.',
        code: 'while (test_and_set(&lock)); /* CS */ lock = false;',
        verdict: 'Mutual Exclusion and Progress are satisfied; Bounded Waiting is NOT satisfied.',
      }).correct,
    ).toBe(true)
    // Claiming simple test_and_set satisfies bounded waiting must be rejected!
    expect(
      gradeQuestion(atomicEssay, {
        instruction: 'test_and_set is atomic.',
        code: 'while (test_and_set(&lock)); lock = false;',
        verdict: 'Mutual Exclusion, Progress, and Bounded Waiting is satisfied — satisfies all three.',
      }).correct,
    ).toBe(false)

    const petersonProof = getQuestion('c5-peterson-proof-essay')
    expect(
      gradeQuestion(petersonProof, {
        'cs-problem': 'n processes accessing shared data need a protocol so only one enters CS at a time.',
        proof:
          'Mutual Exclusion: both flags would be true, yet turn can only hold 0 or 1, never both. Progress: if Pj is in remainder flag[j] is false; otherwise turn picks one immediately. Bounded Waiting: on exit flag[j]=false, and on re-entry Pj sets turn=i so Pi waits at most one turn.',
      }).correct,
    ).toBe(true)
    // Omitting Progress from proof must fail!
    expect(
      gradeQuestion(petersonProof, {
        'cs-problem': 'shared data protocol.',
        proof: 'Mutual Exclusion: both flags true and turn holds one value. Bounded Waiting: waits at most one turn.',
      }).correct,
    ).toBe(false)

    const semEssay = getQuestion('c5-semaphores-essay')
    expect(
      gradeQuestion(semEssay, {
        types: 'Counting semaphore (unrestricted) and binary semaphore (0 or 1).',
        code: 'struct { int value; struct process *list; }; wait calls block(), signal calls wakeup(P).',
        problems: 'Incorrect use (signal…wait, wait…wait), Deadlock, Starvation, and Priority Inversion.',
      }).correct,
    ).toBe(true)
    // Missing Priority Inversion must fail!
    expect(
      gradeQuestion(semEssay, {
        types: 'Counting and binary.',
        code: 'value and list with block() and wakeup().',
        problems: 'Incorrect use, Deadlock, Starvation.',
      }).correct,
    ).toBe(false)

    const rwEssay = getQuestion('c5-readers-writers-essay')
    expect(
      gradeQuestion(rwEssay, {
        'no-busy-wait': 'Attach waiting queue; wait calls block(), signal calls wakeup(P).',
        problem: 'Multiple concurrent readers or one exclusive writer.',
        solution: 'rw_mutex=1, mutex=1, read_count=0; wait/signal for writer and first/last reader.',
      }).correct,
    ).toBe(true)

    const dpCsEssay = getQuestion('c5-dining-philosophers-cs-essay')
    expect(
      gradeQuestion(dpCsEssay, {
        'cs-problem': 'Shared data protocol so only one process executes CS.',
        requirements: 'Mutual Exclusion, Progress, Bounded Waiting.',
        dining: 'semaphore chopstick[5]=1; wait(chopstick[i]); wait(chopstick[(i+1)%5]); signal both.',
      }).correct,
    ).toBe(true)

    const dpSemEssay = getQuestion('c5-dining-philosophers-sem-essay')
    expect(
      gradeQuestion(dpSemEssay, {
        problems: 'Incorrect use (signal…wait, wait…wait), Deadlock, Starvation, Priority Inversion.',
        dining: 'semaphore chopstick[5]=1; wait(chopstick[i]); wait(chopstick[(i+1)%5]); signal both.',
      }).correct,
    ).toBe(true)
  })

  it('enforces structured multi-part rubrics and anti-cheat forbid rules on Chapter 3 essays', () => {
    const statesEssay = getQuestion('c3-process-states-essay')
    expect(
      gradeQuestion(
        statesEssay,
        'New: the process is being created. Ready: waiting to be assigned to a processor. Running: instructions are being executed on the CPU. Waiting: waiting for some event such as I/O completion. Terminated: the process has finished execution.',
      ).correct,
    ).toBe(true)
    // Swapping Ready & Waiting definitions must fail!
    expect(
      gradeQuestion(
        statesEssay,
        'New: being created. Ready: waiting for an event to finish I/O. Running: executing instructions. Waiting: waiting to be assigned to a processor. Terminated: finished.',
      ).correct,
    ).toBe(false)
    // Omitting one state must fail!
    expect(
      gradeQuestion(
        statesEssay,
        'New: created. Ready: waiting for CPU. Running: executing instructions. Terminated: finished.',
      ).correct,
    ).toBe(false)

    const csEssay = getQuestion('c3-context-switch-actions-essay')
    expect(
      gradeQuestion(
        csEssay,
        'Save the state of the currently running process in its PCB and restore the state of the next scheduled process, including CPU registers, program counter, memory allocation, and flushing data/instruction caches.',
      ).correct,
    ).toBe(true)
    expect(
      gradeQuestion(csEssay, 'Save state of old process and registers.').correct,
    ).toBe(false)

    const schedEssay = getQuestion('c3-three-schedulers-essay')
    expect(
      gradeQuestion(schedEssay, {
        short: 'Selects from ready queue to allocate CPU; runs every few ms, fast.',
        medium: 'Swaps partially executed processes out to disk and back in.',
        long: 'Admits processes to ready queue; controls degree of multiprogramming; infrequent.',
      }).correct,
    ).toBe(true)
    // Attributing degree of multiprogramming to short-term must fail!
    expect(
      gradeQuestion(schedEssay, {
        short: 'Short-term controls the degree of multiprogramming and selects from ready queue.',
        medium: 'Swaps processes out.',
        long: 'Runs infrequently.',
      }).correct,
    ).toBe(false)

    const createTermEssay = getQuestion('c3-creation-termination-essay')
    expect(
      gradeQuestion(createTermEssay, {
        execution: 'Parent and children execute concurrently, or parent waits until children terminate.',
        resources: 'Share all resources, share a subset, or share no resources.',
        reasons: 'Child exceeded allocated resources, task no longer required, or parent is exiting.',
        termination: 'Some OSes do not allow a child to continue if parent exits — cascading termination.',
      }).correct,
    ).toBe(true)
    // Missing cascading termination must fail!
    expect(
      gradeQuestion(createTermEssay, {
        execution: 'Concurrently or wait.',
        resources: 'All, subset, no resources.',
        reasons: 'Exceeded resources, no longer required, parent exiting.',
        termination: 'Normal exit.',
      }).correct,
    ).toBe(false)

    const ipcEssay = getQuestion('c3-direct-indirect-essay')
    expect(
      gradeQuestion(ipcEssay, {
        direct: 'Explicitly name each other via send(P, msg); automatic link, exactly one pair, one link per pair.',
        indirect: 'Use shared mailboxes/ports; link may connect many processes and several links per pair.',
      }).correct,
    ).toBe(true)
    // Claiming direct uses mailboxes must fail!
    expect(
      gradeQuestion(ipcEssay, {
        direct: 'Direct communication uses mailboxes explicitly for one pair.',
        indirect: 'Uses shared mailboxes for many processes.',
      }).correct,
    ).toBe(false)

    const csProtoEssay = getQuestion('c3-client-server-essay')
    expect(
      gradeQuestion(
        csProtoEssay,
        'Sockets: endpoint defined by IP address and port number. RPC: remote procedure calls over a network via stubs that marshal parameters. Pipes: ordinary (unidirectional, parent–child) and named/FIFO (bidirectional). RMI: Java mechanism to invoke a method on a remote object using stub and skeleton.',
      ).correct,
    ).toBe(true)
    // Missing RMI must fail!
    expect(
      gradeQuestion(
        csProtoEssay,
        'Sockets: IP and port endpoint. RPC: networked stubs marshalling. Pipes: ordinary and named FIFOs.',
      ).correct,
    ).toBe(false)
  })

  it('enforces structured multi-part rubrics and anti-swap forbid rules on Chapter 2 essays', () => {
    const syscallsEssay = getQuestion('c2-system-calls-essay')
    expect(
      gradeQuestion(syscallsEssay, {
        syscalls: 'Programming interface to request OS services from the kernel.',
        sysprograms: 'Convenient environment for program development and execution.',
        params: '1) Registers, 2) Block/table in memory with address in a register, 3) Stack (push/pop).',
      }).correct,
    ).toBe(true)
    // Valid paraphrase with pointer + utilities must pass
    expect(
      gradeQuestion(syscallsEssay, {
        syscalls: 'Allow user programs to ask the OS for privileged operations.',
        sysprograms: 'Ready-made utilities and tools like compilers and editors.',
        params: 'Registers (limited), block in memory with a pointer in a register, or stack (program pushes, OS pops).',
      }).correct,
    ).toBe(true)
    expect(
      gradeQuestion(syscallsEssay, {
        syscalls: 'Interface to OS services.',
        sysprograms: 'Convenient environment.',
        params: 'Registers and stack only.',
      }).correct,
    ).toBe(false)
    // Reversed stack push/pop must fail
    expect(
      gradeQuestion(syscallsEssay, {
        syscalls: 'Programming interface to request OS services.',
        sysprograms: 'Convenient environment for development and execution.',
        params: 'Registers, memory block with address in register, and stack where OS pushes and program pops.',
      }).correct,
    ).toBe(false)

    const vsSysprog = getQuestion('c2-syscalls-vs-sysprograms-essay')
    expect(
      gradeQuestion(vsSysprog, {
        syscalls: 'kernel',
        sysprograms: 'environment',
      }).correct,
    ).toBe(false)

    const policyEssay = getQuestion('c2-policy-vs-mechanism-essay')
    expect(
      gradeQuestion(
        policyEssay,
        'Policy decides what will be done; mechanism determines how to do it. Timer is the mechanism, duration is the policy; separation gives maximum flexibility.',
      ).correct,
    ).toBe(true)
    // Concise two-sentence answer must pass
    expect(
      gradeQuestion(policyEssay, 'Policy is what will be done. Mechanism is how to do it.').correct,
    ).toBe(true)
    // Valid textbook phrase "policy decides how long to set the timer" must NOT trip forbid!
    expect(
      gradeQuestion(policyEssay, {
        policy: 'Policy decides what will be done — for example, policy decides how long to set the timer.',
        mechanism: 'Mechanism determines how to do it, such as the timer hardware construct.',
      }).correct,
    ).toBe(true)
    // Swapping Policy and Mechanism must be rejected in both single-string and multi-part forms!
    expect(
      gradeQuestion(
        policyEssay,
        'Policy determines how to do something; mechanism decides what will be done. Timer example; allows maximum flexibility.',
      ).correct,
    ).toBe(false)
    expect(
      gradeQuestion(
        policyEssay,
        'Policy specifies how to do something; mechanism specifies what will be done. Flexibility.',
      ).correct,
    ).toBe(false)
    expect(
      gradeQuestion(policyEssay, {
        policy: 'Determines how to do something.',
        mechanism: 'Decides what will be done.',
      }).correct,
    ).toBe(false)

    const structuresEssay = getQuestion('c2-os-structures-essay')
    expect(
      gradeQuestion(
        structuresEssay,
        '1. Simple structure: no well-defined structure, e.g. MS-DOS. 2. Layered approach: Layer 0 hardware to Layer N user interface. 3. Microkernel: nonessential components in user space with message passing. 4. Modules: loadable kernel modules with defined interfaces. 5. Hybrid systems: combines multiple structures for performance, security, usability.',
      ).correct,
    ).toBe(true)
    // Missing Hybrid must fail!
    expect(
      gradeQuestion(
        structuresEssay,
        'Simple structure (MS-DOS). Layered approach (Layer 0 hardware to Layer N UI). Microkernel (user space and message passing). Modules (loadable kernel modules).',
      ).correct,
    ).toBe(false)
    // Missing Simple structure must fail even when Hybrid mentions monolithic!
    expect(
      gradeQuestion(
        structuresEssay,
        'Layered approach (Layer 0 hardware to Layer N UI). Microkernel (small kernel with message passing). Modules (loadable kernel modules). Hybrid systems (Linux is monolithic plus modules for performance).',
      ).correct,
    ).toBe(false)
    // Reversed Layer 0 / Layer N must fail!
    expect(
      gradeQuestion(
        structuresEssay,
        'Simple (MS-DOS). Layered (Layer 0 is user interface, Layer N is hardware). Microkernel (user space, message passing). Modules (loadable kernel modules). Hybrid (Linux, Windows).',
      ).correct,
    ).toBe(false)
    // 9-word buzzword dump must fail!
    expect(
      gradeQuestion(
        structuresEssay,
        'Simple layered microkernel modules hybrid linux interface hardware small',
      ).correct,
    ).toBe(false)

    const sysgen = getQuestion('c2-sysgen-short')
    expect(
      gradeQuestion(sysgen, 'SYSGEN means System Generation: configuring and building a kernel for a specific hardware site.').correct,
    ).toBe(true)
    // Valid paraphrase must pass!
    expect(
      gradeQuestion(
        sysgen,
        'Operating system generation: customizing the OS for a particular computer’s CPU, memory, and I/O devices.',
      ).correct,
    ).toBe(true)
    // Conflating SYSGEN with System Boot must fail!
    expect(
      gradeQuestion(
        sysgen,
        'SYSGEN generates a boot sequence to load the kernel into memory at power-on.',
      ).correct,
    ).toBe(false)
    expect(gradeQuestion(sysgen, 'Loading the OS at power-on.').correct).toBe(false)
  })

  it('grades interactive order ranking questions with per-slot feedback', () => {
    const exact = gradeQuestion(orderQ, ['registers', 'cache', 'main-memory', 'ssd', 'magnetic-disk'])
    expect(exact.correct).toBe(true)
    expect(exact.earnedRatio).toBe(1)
    expect(exact.positionResults).toEqual([true, true, true, true, true])

    const swapped = gradeQuestion(orderQ, ['registers', 'main-memory', 'cache', 'ssd', 'magnetic-disk'])
    expect(swapped.correct).toBe(false)
    expect(swapped.earnedRatio).toBe(0.6)
    expect(swapped.positionResults).toEqual([true, false, false, true, true])
  })

  it('grades structured matrix questions with numeric tolerance and atomic alternateSolutions', () => {
    const matrix: MatrixQuestion = {
      id: 'test-matrix',
      sectionId: 'test',
      topic: 'Scheduling',
      concept: 'Waiting & Turnaround',
      difficulty: 'core',
      type: 'matrix',
      origin: 'historical',
      prompt: 'Fill waiting and turnaround.',
      columns: ['Process', 'WT', 'TAT'],
      rows: [
        {
          label: 'P1',
          cells: [
            { id: 'w1', display: '2', accepted: [{ num: 2, tol: 0.05 }] },
            { id: 't1', display: '8', accepted: [{ num: 8, tol: 0.05 }] },
          ],
        },
        {
          label: 'Avg',
          cells: [
            { id: 'wa', display: '3.33', accepted: [{ num: 3.33, tol: 0.02 }] },
            { id: 'ta', display: '9.5', accepted: [{ num: 9.5, tol: 0.02 }] },
          ],
        },
      ],
      alternateSolutions: [
        {
          w1: [{ num: 4, tol: 0.05 }],
          t1: [{ num: 10, tol: 0.05 }],
          wa: [{ num: 4.5, tol: 0.02 }],
          ta: [{ num: 10.5, tol: 0.02 }],
        },
      ],
      sourceRefs: [{ examId: 'final_2024', question: 'Q2.3a' }],
      answerStatus: 'independently-verified',
      explanation: { en: 'Test', ar: 'اختبار' },
      takeaway: { en: 'Test', ar: 'اختبار' },
    }

    // Accepts fractions, units, and tolerance
    expect(gradeQuestion(matrix, { w1: '2 ms', t1: '8', wa: '10/3', ta: '9.50' }).correct).toBe(true)
    // Accepts alternate tie-break solution atomically
    expect(gradeQuestion(matrix, { w1: '4', t1: '10', wa: '4.5', ta: '10.5' }).correct).toBe(true)
    // Mixing primary + alternate cells atomically fails
    expect(gradeQuestion(matrix, { w1: '2', t1: '10', wa: '3.33', ta: '10.5' }).correct).toBe(false)
  })

  it('grades gantt-build questions against exact scheduling engine slices', () => {
    const gantt: GanttBuildQuestion = {
      id: 'test-gantt',
      sectionId: 'test',
      topic: 'CPU Scheduling',
      concept: 'FCFS & RR Gantt',
      difficulty: 'core',
      type: 'gantt-build',
      origin: 'historical',
      prompt: 'Draw FCFS Gantt chart.',
      charts: [
        {
          id: 'fcfs',
          label: 'FCFS',
          algorithm: 'fcfs',
          processes: [
            { id: 'P1', arrival: 0, burst: 4 },
            { id: 'P2', arrival: 1, burst: 3 },
          ],
        },
      ],
      sourceRefs: [{ examId: 'final_2024', question: 'Q2.3a' }],
      answerStatus: 'independently-verified',
      explanation: { en: 'Test', ar: 'اختبار' },
      takeaway: { en: 'Test', ar: 'اختبار' },
    }

    // Coalesces contiguous slices of the same process cleanly
    expect(
      gradeQuestion(gantt, {
        fcfs: [
          { id: 'P1', start: 0, end: 2 },
          { id: 'P1', start: 2, end: 4 },
          { id: 'P2', start: 4, end: 7 },
        ],
      }).correct,
    ).toBe(true)

    expect(
      gradeQuestion(gantt, {
        fcfs: [
          { id: 'P2', start: 0, end: 3 },
          { id: 'P1', start: 3, end: 7 },
        ],
      }).correct,
    ).toBe(false)
  })
})

describe('matchKeywordGroups', () => {
  it('reports matched and missed labels', () => {
    const result = matchKeywordGroups('The mode bit distinguishes kernel mode from user mode.', [
      { label: 'mode bit', patterns: ['mode bit'] },
      { label: 'timer', patterns: ['timer'] },
    ])
    expect(result.matched).toEqual(['mode bit'])
    expect(result.missed).toEqual(['timer'])
  })
})

describe('buildQuizResult', () => {
  it('excludes flagged items from the score denominator and records them', () => {
    const result = buildQuizResult(
      [mcq, flagged],
      { [mcq.id]: 'c', [flagged.id]: 'b' },
      1234,
    )
    expect(result.score).toBe(1)
    expect(result.total).toBe(1)
    expect(result.flagged).toBe(1)
    expect(result.unanswered).toBe(0)
    expect(result.attemptedAt).toBe(1234)
    expect(result.results[mcq.id]).toBe(true)
    expect(result.graded).toHaveLength(2)
  })

  it('counts empty answers as unanswered and incorrect', () => {
    const result = buildQuizResult([mcq], {}, 99)
    expect(result.score).toBe(0)
    expect(result.total).toBe(1)
    expect(result.unanswered).toBe(1)
  })
})

describe('answerIsEmpty', () => {
  it('detects empty values for every answer shape', () => {
    expect(answerIsEmpty(undefined)).toBe(true)
    expect(answerIsEmpty('   ')).toBe(true)
    expect(answerIsEmpty('kernel')).toBe(false)
    expect(answerIsEmpty(false)).toBe(false)
    expect(answerIsEmpty([])).toBe(true)
    expect(answerIsEmpty(['registers'])).toBe(false)
    expect(answerIsEmpty({ b1: '' })).toBe(true)
    expect(answerIsEmpty({ b1: ' ' })).toBe(true)
    expect(answerIsEmpty({ b1: 'kernel' })).toBe(false)
    expect(answerIsEmpty({ fcfs: [] })).toBe(true)
    expect(answerIsEmpty({ fcfs: [{ id: 'P1', start: 0, end: 3 }] })).toBe(false)
  })
})
