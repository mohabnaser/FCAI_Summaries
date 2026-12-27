import type { ChapterMeta, Section } from '../../types'
import { section1Foundations } from './sections/s1-foundations'
import { section2Contiguous } from './sections/s2-contiguous'
import { section3Segmentation } from './sections/s3-segmentation'
import { section4Paging } from './sections/s4-paging'
import { section5PageTables } from './sections/s5-page-tables'

/**
 * Chapter 8 — Main Memory (Operating System Concepts, 9e, modified by Dr. Khaled Wassif).
 * Five progressive sections covering all 6 included syllabus topics:
 * Foundations & Binding, Swapping & Contiguous Allocation, Segmentation, Paging & TLB,
 * and Page Table Structures & Master Scheme Comparison.
 */
export const chapter8Meta: ChapterMeta = {
  id: 'chapter-8',
  number: '08',
  title: 'Main Memory',
  shortTitle: 'Main Memory',
  subtitle: 'Binding, MMU, swapping, contiguous allocation, segmentation, paging, TLB & page tables',
  lede: {
    en: 'How logical addresses become physical RAM: base/limit hardware, dynamic hole allocation, segmentation, paging with TLB, and compact page-table structures.',
    ar: 'كل logical address بيوصل للـ RAM إزاي: حماية base/limit، واختيار الـ hole، والـ segmentation، والـ paging مع الـ TLB، وأنواع الـ page tables.',
  },
  checklist: [
    {
      en: 'Base & limit hardware checks addr ≥ base first (trap immediately if false), then addr < base + limit. Logical = CPU; Physical = MMU/RAM — they differ only under execution-time binding.',
      ar: 'الـ base/limit: الأول addr ≥ base (ولو لأ يبقى trap على طول)، وبعدين addr < base + limit. الـ logical من الـ CPU والـ physical بيوصل للـ RAM، ومبيختلفوش غير في الـ execution-time binding.',
    },
    {
      en: 'Dynamic loading never loads unused routines (no special OS support); dynamic linking defers library binding to execution time via a stub (shared libraries).',
      ar: 'الـ dynamic loading مبيحمّلش routine محدش ناداها (من غير دعم خاص من الـ OS). الـ dynamic linking بيأجّل الـ linking لوقت الـ execution عن طريق stub (shared libraries).',
    },
    {
      en: 'Swapping’s major cost is transfer time. Contiguous allocation is simplest, yet First-fit, Best-fit (smallest leftover hole), and Worst-fit ALL suffer external fragmentation (50-percent rule = 1/3 RAM lost).',
      ar: 'أكبر تكلفة في الـ swapping هي الـ transfer time. الـ contiguous allocation أبسط طريقة، بس الـ First-fit والـ Best-fit (أصغر باقي) والـ Worst-fit كلهم عندهم external fragmentation (والـ 50-percent rule يعني تلت الـ RAM).',
    },
    {
      en: 'Compaction cures EXTERNAL fragmentation only (never internal) and works ONLY with execution-time relocation.',
      ar: 'الـ compaction بيحل الـ EXTERNAL fragmentation بس (مش الـ internal)، وبيشتغل مع الـ execution-time relocation بس.',
    },
    {
      en: 'Segmentation supports the user view (2D <s, d> → base + d); STBR = table location, STLR = number of segments (s < STLR), limit = segment length. Eliminates internal frag & makes reentrant sharing easy.',
      ar: 'الـ segmentation بيدعم الـ user view (‏<s, d> بتبقى base + d). الـ STBR مكان الجدول، والـ STLR عدد الـ segments (s < STLR)، والـ limit طول الـ segment. مفيش internal fragmentation ومشاركة الـ reentrant code سهلة.',
    },
    {
      en: 'Paging supports the system view (fixed pages/frames = 2^n): eliminates external frag, has internal frag in last frame. Logical = p + d, Physical = f + d; TLB fixes the 2-memory-access penalty (EAT = (m+ε)α + (2m+ε)(1−α)).',
      ar: 'الـ paging فيه pages و frames ثابتة (2^n): مفيش external، وفيه internal في آخر frame. الـ logical = p + d والـ physical = f + d. والـ TLB بيحل مشكلة الـ 2 memory accesses (EAT = (m+ε)α + (2m+ε)(1−α)).',
    },
    {
      en: 'Three compact page-table structures: Hierarchical (p1|p2|d), Hashed (>32-bit linked chains), Inverted (1 <pid, p> per physical frame → less RAM, slower search, harder sharing).',
      ar: '3 أنواع page tables: الـ Hierarchical (p1|p2|d)، والـ Hashed (فوق 32-bit)، والـ Inverted (‏<pid, p> واحدة لكل frame: memory أقل، تدوير أبطأ، sharing أصعب).',
    },
  ],
  slideCount: 62,
  sourceFile: 'Chapter 8 - Main Memory (1).pdf',
  sourceLabel: 'Chapter 8 · Silberschatz 9e',
  theme: 'cobalt',
}

export const chapter8Sections: Section[] = [
  section1Foundations,
  section2Contiguous,
  section3Segmentation,
  section4Paging,
  section5PageTables,
]

/** Curated 25-item Chapter 8 final assessment sampling all 5 sections cleanly. */
export const chapter8FinalAssessmentQuestionIds: string[] = [
  // 1 · Foundations & Binding
  'c8-base-limit-purpose-mcq',
  'c8-base-limit-order-tf',
  'c8-mmu-direction-tf',
  'c8-dyn-loading-adv-24-mcq',
  'c8-dyn-linking-defers-mcq',
  'c8-logical-vs-phys-essay',
  // 2 · Swapping & Contiguous
  'c8-swap-transfer-time-mcq',
  'c8-smallest-leftover-mcq',
  'c8-ext-frag-always-mcq',
  'c8-compaction-internal-tf',
  'c8-50-percent-rule-mcq',
  'c8-fit-5holes-calc',
  'c8-internal-vs-external-essay',
  // 3 · Segmentation
  'c8-stlr-num-segments-mcq',
  'c8-stlr-location-tf',
  'c8-2d-page-table-tf',
  'c8-seg-limit-contains-mcq',
  // 4 · Paging & TLB
  'c8-paging-avoids-frag-mcq',
  'c8-tlb-double-access-tf',
  'c8-paging-64kb-maxpages-mcq',
  'c8-paging-8p-2kb-physical-mcq',
  'c8-paging-8p-1024w-calc',
  // 5 · Page Tables & Comparison
  'c8-inverted-pt-tradeoff-mcq',
  'c8-compare-3schemes-matrix',
  'c8-page-table-structures-essay',
]
