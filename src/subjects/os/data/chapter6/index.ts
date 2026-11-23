import type { ChapterMeta, Section } from '../../types'
import { basics } from './sections/s1-basics'
import { fcfsSjf } from './sections/s2-fcfs-sjf'
import { priorityRr } from './sections/s3-priority-rr'
import { multilevel } from './sections/s4-multilevel'
import { evaluation } from './sections/s5-evaluation'

/**
 * Chapter 6 follows its table of contents (basic concepts → evaluation), grouped into
 * five lessons:
 *
 *  1 Basics: burst cycle, scheduler and decision points, dispatcher, criteria
 *  2 FCFS, SJF, burst prediction, SRTF
 *  3 Priority scheduling and round robin
 *  4 Multilevel (feedback) queues and multiple-processor scheduling
 *  5 Algorithm evaluation and the exam problem clinic
 */
export const chapter6Sections: Section[] = [basics, fcfsSjf, priorityRr, multilevel, evaluation].sort((a, b) => a.order - b.order)

export const chapter6Meta: ChapterMeta = {
  id: 'chapter-6',
  number: '06',
  title: 'CPU Scheduling',
  shortTitle: 'CPU Scheduling',
  subtitle:
    'The CPU–I/O burst cycle, preemptive and nonpreemptive scheduling, the dispatcher and the criteria; FCFS, SJF, SRTF, priority, round robin and multilevel queues; multiprocessor scheduling; and how algorithms are evaluated — with every past-exam problem solved step by step.',
  lede: {
    en: 'Who gets the CPU next, and why: scheduling criteria, seven algorithms with every Gantt chart worked out, multiple-processor scheduling, and the four ways to evaluate an algorithm.',
    ar: 'مين ياخد الـ CPU بعد كده وليه: معايير الجدولة وقوانينها، 7 خوارزميات بكل مخططات Gantt ومسائل الفاينل محلولة، جدولة الـ multiprocessors، وطرق التقييم الأربعة مع قانون Little.',
  },
  checklist: [
    {
      en: 'Four decision points: (1) `running → waiting` and (4) `terminate` are nonpreemptive; (2) `running → ready` and (3) `waiting → ready` are preemptive. Dispatch latency = stop one process, start another.',
      ar: 'نقط القرار الأربعة: `running → waiting` و `terminate` غير مقاطعة (nonpreemptive)، بينما `running → ready` و `waiting → ready` مقاطعة (preemptive). والـ dispatch latency هو وقت إيقاف process وتشغيل أخرى.',
    },
    {
      en: 'Core formulas: `TAT = F − A`, `WT = TAT − B = F − A − B`, `RT = FirstStart − A`. Warning: `FirstStart − A` equals WT ONLY in nonpreemptive scheduling, never in SRTF or RR!',
      ar: 'القوانين الأساسية: `TAT = F − A` و `WT = TAT − B = F − A − B` و `RT = FirstStart − A`. تنبيه قاتل: `FirstStart − A` بيساوي WT في الـ nonpreemptive بس، لكن في SRTF و RR ده Response Time مش WT!',
    },
    {
      en: 'Maximize CPU utilization & throughput; minimize turnaround, waiting, and response time (response ends at the FIRST response, not final output).',
      ar: 'بنعظّم الـ CPU utilization والـ throughput، وبنقلل الـ turnaround والـ waiting والـ response time (والـ response بيخلص عند أول رد مش عند اكتمال كل الـ output).',
    },
    {
      en: 'FCFS causes convoy effect (never starvation); SJF/SRTF is optimal for minimum average waiting time (SRTF preempts strictly on `<`, never `<=`); Priority suffers starvation fixed by Aging.',
      ar: 'الـ FCFS بيسبّب convoy effect مش starvation؛ والـ SJF/SRTF هو الأمثل لأقل متوسط انتظار (و SRTF بيقاطع بـ `<` فقط مش `<=`)؛ والـ Priority بيسبّب starvation وحلها الـ Aging.',
    },
    {
      en: 'Round Robin is built for time-sharing and best interactive response: `q → ∞` becomes FCFS, tiny `q` adds heavy context-switch overhead; always state your RR tie-breaking rule.',
      ar: 'الـ Round Robin مثالي للـ time-sharing وأحسن response time: لو `q → ∞` بيتحول لـ FCFS، ولو `q` صغير جدًا بيزود الـ context-switch overhead؛ واكتب قاعدة فك التعادل بوضوح في المسائل.',
    },
    {
      en: 'MLQ permanently assigns processes to queues (fixed priority between queues can starve); MLFQ lets processes move between queues (implements aging); SMP private queues need load balancing.',
      ar: 'في MLQ العمليات ثابتة في الـ queues والـ fixed priority ممكن يعمل starvation؛ في MLFQ العمليات بتتنقل بين الـ queues؛ وفي الـ multiprocessors مع queues خاصة بنحتاج load balancing.',
    },
    {
      en: 'Four evaluation methods (10-mark essay!): Deterministic modeling, Queueing models (`n = λW` Little’s Law), Simulation (trace tapes), and Implementation — know 1 pro and 1 con for each.',
      ar: 'طرق التقييم الأربعة (سؤال مقالي شهير): Deterministic modeling، و Queueing models (قانون Little `n = λW`)، و Simulation، و Implementation — احفظ ميزة وعيب لكل واحدة.',
    },
  ],
  slideCount: 45,
  sourceFile: 'chapter6.md',
  sourceLabel: 'Operating System Concepts, 9th ed. · Chapter 6 · Dr. Khaled Wassif',
  theme: 'garnet',
}

/** A 19-question final-exam paper sampling every Chapter 6 lesson (no flagged items). */
export const chapter6FinalAssessmentQuestionIds = [
  // 1 · Basics & criteria
  'c6-objective-2024',
  'c6-dispatch-latency',
  'c6-preemptive-difference',
  'c6-response-time',
  // 2 · FCFS, SJF, SRTF
  'c6-convoy-algorithm',
  'c6-fcfs-starvation-tf',
  'c6-sjf-optimal-tf-2020',
  'c6-calc-fcfs',
  'c6-calc-srtf',
  // 3 · Priority & RR
  'c6-aging-2020',
  'c6-rr-large-quantum-2024',
  'c6-response-interactive',
  'c6-calc-priority',
  'c6-rr3-calc',
  // 4 · Multilevel & multiprocessor
  'c6-mlq-starvation-tf',
  'c6-mlfq-fill',
  'c6-multiprocessor-challenge',
  // 5 · Evaluation & clinic
  'c6-evaluation-essay',
  'c6-b-minimum',
]
