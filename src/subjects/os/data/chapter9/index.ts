import type { ChapterMeta, Section } from '../../types'
import { section1DemandPaging } from './sections/s1-demand-paging'
import { section2ReplacementCore } from './sections/s2-replacement-core'
import { section3LruApprox } from './sections/s3-lru-approx'
import { section4FrameAllocation } from './sections/s4-frame-allocation'
import { section5Thrashing } from './sections/s5-thrashing'

/**
 * Chapter 9 — Virtual Memory (Operating System Concepts, 9e, modified by Dr. Khaled Wassif).
 * Five progressive sections covering all 6 included syllabus topics:
 * Virtual Memory & Demand Paging + Copy-on-Write, Core Page Replacement (FIFO/OPT/LRU),
 * LRU Approximations (Clock / Enhanced Second-Chance) & Buffering, Frame Allocation & Global/Local,
 * and Thrashing, Locality, Working-Set Model & PFF.
 */
export const chapter9Meta: ChapterMeta = {
  id: 'chapter-9',
  number: '09',
  title: 'Virtual Memory',
  shortTitle: 'Virtual Memory',
  subtitle: 'Demand paging, COW, FIFO/OPT/LRU, Clock, frame allocation, working sets & thrashing',
  lede: {
    en: 'Run programs larger than physical RAM: demand paging, Copy-on-Write, page-replacement algorithms, proportional frame allocation, working sets, and eliminating thrashing.',
    ar: 'نشغّل برامج أكبر من الـ RAM: الـ demand paging والـ Copy-on-Write والـ page replacement والـ frame allocation والـ working set وحل الـ thrashing.',
  },
  checklist: [
    {
      en: 'Virtual memory separates logical from physical memory → programs exceed RAM and system throughput rises. Demand paging uses a lazy swapper (pager) and valid–invalid bit (v = resident; i = page fault via software interrupt + context switch).',
      ar: 'الـ virtual memory بتفصل الـ logical عن الـ physical، فالبرامج ممكن تبقى أكبر من الـ RAM والـ throughput أعلى. الـ demand paging بيستخدم lazy swapper و valid–invalid bit (الـ i بتعمل page fault بـ software interrupt ومعاه context switch).',
    },
    {
      en: 'Demand-paging EAT = (1 − p)·ma + p·faultTime. Copy-on-Write shares pages between parent and child until a write occurs; zero-fill-on-demand frames are zeroed BEFORE allocation (never while allocating).',
      ar: 'الـ EAT = (1−p)·ma + p·faultTime. والـ COW بيشارك الـ pages لحد ما حد يكتب، والـ zero-fill-on-demand pages بتتصفّر قبل ما نديها.',
    },
    {
      en: 'Valid bit = in memory; Dirty (modify) bit = modified (cuts transfer overhead by skipping clean disk write-outs). Always distinguish Page Faults from Page Replacements: Replacements = Faults − Initial Empty Frames!',
      ar: 'الـ valid bit: الـ page في الـ RAM ولا لأ. الـ dirty bit: اتعدّلت ولا لأ، عشان نقلل الكتابة على الـ disk. وفرّق: Page Replacements = Page Faults − الـ frames الفاضية في الأول!',
    },
    {
      en: 'Expected ranking (best → worst): Optimal → LRU → Second-Chance (Clock) → FIFO. BOTH FIFO and Second-Chance suffer Belady’s Anomaly (e.g., 1,2,3,4,1,2,5,1,2,3,4,5: 3f = 9 vs 4f = 10); Optimal & LRU never do.',
      ar: 'الترتيب المتوقع من الأحسن: Optimal ثم LRU ثم Second-Chance ثم FIFO. والـ FIFO والـ Second-Chance الاتنين ممكن فيهم Belady’s Anomaly، والـ Optimal والـ LRU لأ.',
    },
    {
      en: 'Second-Chance (Clock) uses a circular buffer + reference bit (ref = 1 → clear to 0 & leave in memory; ref = 0 → evict). Enhanced Second-Chance orders (ref, mod) classes: (0,0) < (0,1) < (1,0) < (1,1).',
      ar: 'الـ Second-Chance (Clock): circular queue و reference bit (1 ← خليها 0 وسيبها، و 0 ← اطردها). والـ Enhanced Second-Chance بيرتب (ref, mod): (0,0) < (0,1) < (1,0) < (1,1).',
    },
    {
      en: 'Frame allocation decides how many frames per process: Equal (m/n) vs Proportional (a_i = (s_i/S)×m). Global replacement picks from all frames (higher throughput); Local picks only from own allocated frames.',
      ar: 'الـ frame allocation: equal (m/n) أو proportional a_i = (s_i/S)×m. والـ global بيختار الـ victim من كل الـ frames، والـ local من frames الـ process بس.',
    },
    {
      en: 'Thrashing = too few frames → excessive page faults (more time paging than executing) → DECREASES CPU utilization. Detect via low CPU util + high paging I/O, D = Σ WSS_i > m, or high PFF; cure by suspending/swapping out a process.',
      ar: 'الـ thrashing بيحصل لما الـ frames قليلة (paging أكتر من التنفيذ) والـ CPU utilization بيقع. بنكتشفه بـ D = Σ WSS_i > m أو الـ PFF، ونحله بإننا نوقف أو نعمل swap out لـ process.',
    },
  ],
  slideCount: 57,
  sourceFile: 'Chapter 9 - Virtual Memory (1).pdf',
  sourceLabel: 'Chapter 9 · Silberschatz 9e',
  theme: 'iris',
}

export const chapter9Sections: Section[] = [
  section1DemandPaging,
  section2ReplacementCore,
  section3LruApprox,
  section4FrameAllocation,
  section5Thrashing,
]

/** Curated 24-item Chapter 9 final assessment sampling all 5 sections cleanly. */
export const chapter9FinalAssessmentQuestionIds: string[] = [
  // 1 · Demand Paging & COW
  'c9-demand-not-in-mem-mcq',
  'c9-cow-how-improves-mcq',
  'c9-swap-space-purpose-mcq',
  'c9-pf-software-int-tf',
  'c9-demand-no-cs-tf',
  'c9-zero-fill-while-tf',
  'c9-vm-vs-contig-mcq',
  // 2 · Core Page Replacement (FIFO / OPT / LRU)
  'c9-valid-vs-dirty-mcq',
  'c9-belady-23-mcq',
  'c9-calc-22ref-fifo-repl-mcq',
  'c9-calc-abcde-lru3-repl-mcq',
  'c9-calc-abcde-fifo4-repl-mcq',
  'c9-repl-20ref-4f-matrix',
  'c9-repl-20ref-5f-matrix',
  // 3 · LRU Approximations & Ranking
  'c9-second-chance-how-mcq',
  'c9-enhanced-sc-mcq',
  'c9-rank-belady-matrix',
  // 4 · Frame Allocation & Global/Local
  'c9-global-vs-local-24-mcq',
  'c9-proportional-128-mcq',
  'c9-local-own-frames-fill',
  // 5 · Thrashing & Working Set
  'c9-thrashing-vs-swapping-mcq',
  'c9-working-set-23-mcq',
  'c9-thrashing-decreases-cpu-tf',
  'c9-thrashing-cause-detect-cure-essay',
]
