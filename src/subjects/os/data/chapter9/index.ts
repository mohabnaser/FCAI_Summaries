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
    ar: 'تشغيل برامج أكبر من الذاكرة الفيزيائية: Demand Paging، Copy-on-Write، خوارزميات استبدال الصفحات، التخصيص النسبي للإطارات، نموذج الـ Working Set، وعلاج الـ Thrashing.',
  },
  checklist: [
    {
      en: 'Virtual memory separates logical from physical memory → programs exceed RAM and system throughput rises. Demand paging uses a lazy swapper (pager) and valid–invalid bit (v = resident; i = page fault via software interrupt + context switch).',
      ar: 'الذاكرة الافتراضية تفصل المنطقي عن الفيزيائي فتسمح ببرامج أكبر من RAM وتزيد الإنتاجية. يعتمد Demand Paging على lazy swapper وبت valid–invalid (الـ i تطلق page fault عبر software interrupt مع context switch).',
    },
    {
      en: 'Demand-paging EAT = (1 − p)·ma + p·faultTime. Copy-on-Write shares pages between parent and child until a write occurs; zero-fill-on-demand frames are zeroed BEFORE allocation (never while allocating).',
      ar: 'معادلة الأداء EAT = (1−p)·ma + p·faultTime. تقنية COW تشارك الصفحات حتى حدوث كتابة، وصفحات zero-fill-on-demand تُصفَّر قبل التخصيص.',
    },
    {
      en: 'Valid bit = in memory; Dirty (modify) bit = modified (cuts transfer overhead by skipping clean disk write-outs). Always distinguish Page Faults from Page Replacements: Replacements = Faults − Initial Empty Frames!',
      ar: 'بت Valid لوجود الصفحة في RAM وبت Dirty للتعديل لتقليل الكتابة للقرص. وفرّق دائمًا: Page Replacements = Page Faults − الإطارات الفارغة الأولى!',
    },
    {
      en: 'Master ranking (best → worst): Optimal → LRU → Second-Chance (Clock) → FIFO. BOTH FIFO and Second-Chance suffer Belady’s Anomaly (e.g., 1,2,3,4,1,2,5,1,2,3,4,5: 3f = 9 vs 4f = 10); Optimal & LRU never do.',
      ar: 'الترتيب من الأفضل للأسوأ: Optimal ثم LRU ثم Second-Chance ثم FIFO. وتصاب كلٌّ من FIFO و Second-Chance بظاهرة Belady’s Anomaly بينما Optimal و LRU لا تصابان بها.',
    },
    {
      en: 'Second-Chance (Clock) uses a circular buffer + reference bit (ref = 1 → clear to 0 & leave in memory; ref = 0 → evict). Enhanced Second-Chance orders (ref, mod) classes: (0,0) < (0,1) < (1,0) < (1,1).',
      ar: 'تعمل Second-Chance (Clock) بطابور دائري وبت مرجع (1 ← صفّره وأبقِها؛ 0 ← استبدلها)، وEnhanced Second-Chance ترتّب فئات (ref, mod) كالتالي: (0,0) < (0,1) < (1,0) < (1,1).',
    },
    {
      en: 'Frame allocation decides how many frames per process: Equal (m/n) vs Proportional (a_i = (s_i/S)×m). Global replacement picks from all frames (higher throughput); Local picks only from own allocated frames.',
      ar: 'تخصيص الإطارات يحدّد عددها: متساوي (m/n) أو نسبي a_i = (s_i/S)×m. وGlobal يختار الضحية من كل الإطارات بينما Local من إطارات العملية نفسها فقط.',
    },
    {
      en: 'Thrashing = too few frames → excessive page faults (more time paging than executing) → DECREASES CPU utilization. Detect via low CPU util + high paging I/O, D = Σ WSS_i > m, or high PFF; cure by suspending/swapping out a process.',
      ar: 'الـ Thrashing يحدث عند نقص الإطارات (وقت paging أكثر من التنفيذ) ويخفّض استغلال الـ CPU. يُكشَف بـ D = Σ WSS_i > m أو PFF ويُعالَج بتعليق/إخراج عملية.',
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
