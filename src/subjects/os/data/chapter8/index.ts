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
    ar: 'كيف تتحول العناوين المنطقية إلى ذاكرة فعلية: حماية Base/Limit، تسكين الفجوات المتصلة، الـ Segmentation، الـ Paging والـ TLB، وهياكل جدول الصفحات.',
  },
  checklist: [
    {
      en: 'Base & limit hardware checks addr ≥ base first (trap immediately if false), then addr < base + limit. Logical = CPU; Physical = MMU/RAM — they differ only under execution-time binding.',
      ar: 'عتاد Base/Limit يفحص addr ≥ base أولًا (وإلا trap فوري)، ثم addr < base + limit. المنطقي من الـ CPU والفيزيائي من الـ MMU، ويختلفان فقط في execution-time binding.',
    },
    {
      en: 'Dynamic loading never loads unused routines (no special OS support); dynamic linking defers library binding to execution time via a stub (shared libraries).',
      ar: 'التحميل الديناميكي لا يحمّل الدوال غير المستخدمة؛ والربط الديناميكي يؤجّل ربط المكتبات لوقت التنفيذ عبر stub (shared libraries).',
    },
    {
      en: 'Swapping’s major cost is transfer time. Contiguous allocation is simplest, yet First-fit, Best-fit (smallest leftover hole), and Worst-fit ALL suffer external fragmentation (50-percent rule = 1/3 RAM lost).',
      ar: 'أكبر تكلفة للـ swapping هي زمن النقل. التخصيص المتصل هو الأبسط لكن كل استراتيجياته تعاني من التجزئة الخارجية (وقاعدة 50% تعني فقدان ثلث الذاكرة).',
    },
    {
      en: 'Compaction cures EXTERNAL fragmentation only (never internal) and works ONLY with execution-time relocation.',
      ar: 'الـ Compaction يعالج التجزئة الخارجية فقط (وليس الداخلية أبدًا) ولا ينفع إلا مع الربط وقت التنفيذ.',
    },
    {
      en: 'Segmentation supports the user view (2D <s, d> → base + d); STBR = table location, STLR = number of segments (s < STLR), limit = segment length. Eliminates internal frag & makes reentrant sharing easy.',
      ar: 'الـ Segmentation يدعم رؤية المستخدم (تحويل <s, d> إلى base + d)؛ STBR للموقع و STLR لعدد المقاطع (s < STLR). يلغي التجزئة الداخلية ويسهّل مشاركة الكود.',
    },
    {
      en: 'Paging supports the system view (fixed pages/frames = 2^n): eliminates external frag, has internal frag in last frame. Logical = p + d, Physical = f + d; TLB fixes the 2-memory-access penalty (EAT = (m+ε)α + (2m+ε)(1−α)).',
      ar: 'الـ Paging يدعم رؤية النظام (صفحات وإطارات 2^n): يلغي الخارجية ويُبقي الداخلية. تحل ذاكرة TLB مشكلة الوصول المزدوج للذاكرة.',
    },
    {
      en: 'Three compact page-table structures: Hierarchical (p1|p2|d), Hashed (>32-bit linked chains), Inverted (1 <pid, p> per physical frame → less RAM, slower search, harder sharing).',
      ar: 'الهياكل البديلة لجدول الصفحات: الهرمي (Hierarchical)، بالـ Hash، والمعكوس (Inverted: ذاكرة أقل، بحث أبطأ، مشاركة أصعب).',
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
