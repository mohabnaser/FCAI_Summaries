import type { ChapterMeta, Section } from '../../types'
import { criticalSection } from './sections/s1-critical-section'
import { hardware } from './sections/s2-hardware'
import { semaphores } from './sections/s3-semaphores'
import { classic } from './sections/s4-classic'

/**
 * Chapter 5 follows its table of contents (background → classic problems), grouped into
 * four lessons:
 *
 *  1 Race conditions & the critical-section problem
 *  2 Peterson's solution & synchronization hardware
 *  3 Mutex locks & semaphores (incl. deadlock, starvation, priority inversion, misuse)
 *  4 Classic problems: bounded buffer, readers–writers, dining philosophers
 */
export const chapter5Sections: Section[] = [criticalSection, hardware, semaphores, classic].sort((a, b) => a.order - b.order)

export const chapter5Meta: ChapterMeta = {
  id: 'chapter-5',
  number: '05',
  title: 'Process Synchronization',
  shortTitle: 'Synchronization',
  subtitle:
    'Race conditions and the critical-section problem, Peterson’s solution, atomic hardware instructions, mutex locks, semaphores and the classic synchronization problems.',
  lede: {
    en: 'The critical-section problem, Peterson’s solution, synchronization hardware, mutex locks, semaphores, and the classic problems of synchronization.',
    ar: 'الـ race conditions ومشكلة الـ critical section وشروطها الثلاثة، حل Peterson وتعليمات الـ hardware الذرية، الـ mutex locks والـ semaphores بدون busy waiting، والمسائل الكلاسيكية للتزامن.',
  },
  checklist: [
    {
      en: 'Concurrent access to shared data causes data inconsistency; when outcome depends on execution order, it is a race condition (illustrated by the producer–consumer `counter`).',
      ar: 'الوصول المتزامن للبيانات المشتركة يسبّب data inconsistency، وإذا اعتمدت النتيجة على الترتيب فهي race condition (يوضّحها عدّاد producer–consumer).',
    },
    {
      en: 'Process layout: `entry → critical → exit → remainder` (request permission in `entry`). A valid solution MUST satisfy ALL THREE: Mutual Exclusion, Progress, and Bounded Waiting (Priority Inversion is NOT a requirement).',
      ar: 'هيكل العملية: `entry` ثم `critical` ثم `exit` ثم `remainder` (طلب الإذن في `entry`). الحل الصحيح يحقق الشروط الثلاثة معًا: Mutual Exclusion و Progress و Bounded Waiting (أما Priority Inversion فليس شرطًا).',
    },
    {
      en: 'Synchronization spans hardware and software. Peterson’s 2-process solution proves all 3 requirements but STILL uses busy waiting; simple atomic `test_and_set` / `compare_and_swap` locks satisfy ME & Progress ONLY (add `waiting[n]` for Bounded Waiting).',
      ar: 'التزامن يعمل على مستويَي الـ hardware والـ software. حل Peterson يثبت الشروط الثلاثة لكنه ما زال يعمل busy waiting؛ وأقفال `test_and_set` و `compare_and_swap` البسيطة تفتقد Bounded Waiting دون `waiting[n]`.',
    },
    {
      en: 'Mutex lock is an OS software tool (NOT hardware support) that uses busy waiting (spinlock → wastes CPU cycles). Real semaphores (`S.value`, `S.list`) avoid busy waiting via `block()` in `wait()` and `wakeup(P)` in `signal()`.',
      ar: 'الـ mutex lock أداة software في الـ OS (وليست hardware) وتستخدم busy waiting (تهدر CPU cycles). أما الـ semaphore (`S.value` و `S.list`) فيتجنبه عبر `block()` و `wakeup(P)`.',
    },
    {
      en: 'Four semaphore problems: Incorrect use (`signal…wait` breaks ME; `wait…wait` deadlocks; omitting `wait`/`signal`), Deadlock (`S`/`Q` example), Starvation (indefinite blocking), and Priority Inversion.',
      ar: 'مشاكل الـ semaphores الأربع: سوء الاستخدام (`signal…wait` يكسر العزل، `wait…wait` يعمل deadlock، أو النسيان)، والـ Deadlock (مثال `S`/`Q`)، والـ Starvation، والـ Priority Inversion.',
    },
    {
      en: 'Bounded-Buffer uses `mutex = 1`, `empty = n`, `full = 0` — always wait on `empty`/`full` BEFORE `mutex` to avoid deadlock.',
      ar: 'الـ Bounded Buffer يستخدم `mutex = 1` و `empty = n` و `full = 0` — ويُنفّذ `wait` على `empty`/`full` قبل `mutex` دائمًا لمنع الـ deadlock.',
    },
    {
      en: 'Readers–Writers (`rw_mutex = 1`, `mutex = 1`, `read_count = 0`): 1st variation favors readers, 2nd favors writers ASAP (both may starve). Dining Philosophers (`chopstick[5] = 1`) deadlocks unless broken by ≤4 seated, atomic pickup in CS, or asymmetric odd (L→R) / even (R→L).',
      ar: 'في Readers–Writers (`rw_mutex = 1` و `mutex = 1` و `read_count = 0`): النسخة الأولى للقراء والثانية للكتّاب (قد يحدث starvation). وفي Dining Philosophers نكسر الـ deadlock بـ ≤4 فلاسفة أو أخذ العودين في CS أو الترتيب غير المتماثل (فردي L→R وزوجي R→L).',
    },
  ],
  slideCount: 39,
  sourceFile: 'chapter5.md',
  sourceLabel: 'Operating System Concepts, 9th ed. · Chapter 5 · Dr. Khaled Wassif',
  theme: 'jade',
}

/** A 22-question final-exam paper sampling every Chapter 5 lesson (2015–2024 finals). */
export const chapter5FinalAssessmentQuestionIds = [
  // 1 · Critical section (7)
  'c5-producer-consumer-sync-tf',
  'c5-race-condition',
  'c5-concurrent-access-tf',
  'c5-request-permission-tf',
  'c5-at-least-one-req-tf',
  'c5-mutual-exclusion',
  'c5-not-a-requirement',
  // 2 · Peterson & hardware (5)
  'c5-peterson-tf',
  'c5-peterson-busy-waiting-tf',
  'c5-cas-interruptible-tf',
  'c5-hardware-software-levels',
  'c5-atomic-instruction-essay',
  // 3 · Mutex & semaphores (6)
  'c5-mutex-hardware-tf',
  'c5-busy-waiting-cost',
  'c5-semaphore-busy-waiting-tf',
  'c5-signal-then-wait',
  'c5-wait-then-wait',
  'c5-semaphores-essay',
  // 4 · Classic problems (4)
  'c5-producer-consumer-semaphores',
  'c5-readers-writers-first',
  'c5-readers-writers-essay',
  'c5-dining-philosophers-sem-essay',
]
