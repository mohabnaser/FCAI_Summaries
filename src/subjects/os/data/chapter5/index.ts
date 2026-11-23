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
 *  3 Mutex locks & semaphores (incl. deadlock, starvation, misuse)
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
    ar: 'الـ race conditions ومشكلة الـ critical section وشروطها التلاتة، حل Peterson وتعليمات الـ hardware الـ atomic، الـ mutex locks والـ semaphores بدون busy waiting، والمشكلات الكلاسيكية للتزامن.',
  },
  checklist: [
    {
      en: 'Concurrent access to shared data causes data inconsistency; when outcome depends on execution order, it is a race condition.',
      ar: 'الوصول المتزامن لبيانات مشتركة يسبّب data inconsistency، ولو النتيجة اعتمدت على ترتيب التنفيذ تبقى race condition.',
    },
    {
      en: 'Critical-section layout: `entry → critical → exit → remainder`; a valid solution must satisfy ALL three: Mutual Exclusion, Progress, and Bounded Waiting (Priority Inversion is NOT a requirement).',
      ar: 'هيكل الـ critical section هو `entry → critical → exit → remainder`؛ والحل الصحيح لازم يحقق التلات شروط: Mutual Exclusion و Progress و Bounded Waiting (الـ Priority Inversion مشكلة مش شرط).',
    },
    {
      en: 'Peterson’s 2-process software solution proves all three requirements; simple `test_and_set` / `compare_and_swap` atomic instructions satisfy ME & Progress ONLY (add `waiting[]` for Bounded Waiting).',
      ar: 'حل Peterson يحقق التلات شروط لـ 2 processes؛ أما أقفال `test_and_set` و `compare_and_swap` الـ atomic البسيطة فبتحقق ME و Progress بس (لازم مصفوفة `waiting[]` عشان Bounded Waiting).',
    },
    {
      en: 'Busy waiting (spinlock) wastes CPU cycles; real semaphores avoid busy waiting by attaching a waiting queue with `block()` in `wait()` and `wakeup()` in `signal()`.',
      ar: 'الـ busy waiting (spinlock) بيهدر CPU cycles؛ والـ semaphore الحقيقي بيتجنبه باستخدام waiting queue مع `block()` في `wait()` و `wakeup()` في `signal()`.',
    },
    {
      en: 'Semaphore misuse traps: `signal…wait` breaks mutual exclusion (multiple processes enter); `wait…wait` causes immediate deadlock.',
      ar: 'فخاخ سوء استخدام الـ semaphore: `signal` قبل `wait` يكسر الـ mutual exclusion، و `wait` مرتين ورا بعض يعمل deadlock فورًا.',
    },
    {
      en: 'Bounded-buffer uses `mutex = 1`, `empty = n`, `full = 0`; swapping `wait(mutex)` before `wait(empty)` deadlocks when the buffer is full.',
      ar: 'الـ Bounded Buffer بيستخدم `mutex = 1` و `empty = n` و `full = 0`؛ وعكس الترتيب بوضع `wait(mutex)` قبل `wait(empty)` يسبّب deadlock لو الـ buffer اتملى.',
    },
    {
      en: 'Readers–Writers 1st variation favors readers (writers may starve), 2nd favors writers ASAP (readers may starve); Dining Philosophers avoids deadlock via ≤4 diners, atomic pickup, or asymmetric odd/even order.',
      ar: 'في Readers–Writers: النسخة الأولى أولويتها للـ readers والثانية للـ writers (والاتنين معرضين لـ starvation)؛ وفي Dining Philosophers نمنع الـ deadlock بـ 4 فلاسفة بالكتير أو أخذ العصايتين معًا أو ترتيب زوجي/فردي.',
    },
  ],
  slideCount: 39,
  sourceFile: 'chapter5.md',
  sourceLabel: 'Operating System Concepts, 9th ed. · Chapter 5 · Dr. Khaled Wassif',
  theme: 'jade',
}

/** A 15-question final-exam paper sampling every Chapter 5 lesson. */
export const chapter5FinalAssessmentQuestionIds = [
  // 1 · Critical section
  'c5-race-condition',
  'c5-concurrent-access-tf',
  'c5-only-bounded-waiting-tf',
  'c5-mutual-exclusion',
  'c5-not-a-requirement',
  // 2 · Peterson & hardware
  'c5-peterson-tf',
  'c5-cas-interruptible-tf',
  'c5-hardware-software-levels',
  'c5-atomic-instruction-essay',
  // 3 · Mutex & semaphores
  'c5-busy-waiting-cost',
  'c5-semaphore-busy-waiting-tf',
  'c5-signal-then-wait',
  'c5-wait-then-wait',
  // 4 · Classic problems
  'c5-producer-consumer-semaphores',
  'c5-readers-writers-first',
]
