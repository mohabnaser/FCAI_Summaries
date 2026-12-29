import type { Chapter } from '../../../types'
import { lessonC101 } from './c1-01-foundations'
import { lessonC102 } from './c1-02-great-ideas'
import { lessonC103 } from './c1-03-performance'
import { lessonC104 } from './c1-04-power-multicore'
import { lessonC105 } from './c1-05-amdahl'
import { lessonC106 } from './c1-06-benchmarks-pitfalls'

export const chapter1: Chapter = {
  number: 1,
  title: 'Computer Abstractions and Technology',
  titleEn: 'Computer Abstractions and Technology',
  subtitle: 'From the 5 Classic Components & 8 Great Ideas to the Iron Law, Power Wall, Amdahl’s Law, and SPEC Benchmarks',
  description:
    'الفصل الأول بيأسّسك هندسيًا ورياضيًا لكل مسائل الأداء (`Performance`) والتكلفة (`Cost`) والطاقة (`Power` & `Energy`) في CS331 — ومغطّي بالكامل أسئلة الميدترم والفاينل (`Midterm Nov 2026 Q4`, `Final 2017 Q3`, `Final 2013 Q1–Q3`, و `Final 2009 Q1 & Q6`) مع تمارين Patterson & Hennessy 5th Ed (`§1.1–§1.11`, `§1.13`).',
  scopeNote:
    'كل أقسام `Chapter 1` (`§1.1–§1.11` وتمارين `§1.13`) داخلة بالكامل في منهج CS331؛ القسم التاريخي `§1.12` للقراءة الإثرائية فقط.',
  mindMap: {
    id: 'ch1-root',
    label: 'Chapter 1: Computer Abstractions & Performance',
    sublabel: '§1.1–§1.11 · CS331 Foundations',
    tone: 'blue',
    children: [
      {
        id: 'ch1-mm-foundations',
        label: '1. Foundations, ISA & Memory',
        sublabel: '5 Components · C → Asm → Bin · Frame Buffer',
        tone: 'emerald',
      },
      {
        id: 'ch1-mm-ideas',
        label: '2. 8 Great Ideas & Silicon Yield',
        sublabel: 'Temporal/Spatial Locality · Wafer Yield & Cost/Die',
        tone: 'violet',
      },
      {
        id: 'ch1-mm-perf',
        label: '3. CPU Performance (Iron Law)',
        sublabel: 'T = IC×CPI/f · 2026 Paradox · 2017 Q3',
        tone: 'blue',
      },
      {
        id: 'ch1-mm-power',
        label: '4. Power Wall & Multicore',
        sublabel: 'P ∝ ½CV²f · Static/Leakage · Overhead',
        tone: 'amber',
      },
      {
        id: 'ch1-mm-amdahl',
        label: "5. Amdahl's Law",
        sublabel: 'S_max = 1/(1-f) · 2009 Q1 · 2013 Q1 & Q2',
        tone: 'rose',
      },
      {
        id: 'ch1-mm-spec',
        label: '6. SPEC Benchmarks & MIPS Pitfall',
        sublabel: 'Geometric Mean · SPECpower · 5 Fallacies',
        tone: 'emerald',
      },
    ],
  },
  lessons: [
    lessonC101,
    lessonC102,
    lessonC103,
    lessonC104,
    lessonC105,
    lessonC106,
  ],
}
