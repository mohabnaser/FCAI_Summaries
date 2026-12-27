import type { ChapterMeta, Section } from '../../types'
import { basics } from './sections/s1-basics'
import { fcfsSjf } from './sections/s2-fcfs-sjf'
import { priorityRr } from './sections/s3-priority-rr'
import { multilevel } from './sections/s4-multilevel'
import { evaluation } from './sections/s5-evaluation'

/**
 * Chapter 6 follows its lecture sequence (basic concepts → evaluation), grouped into
 * five lessons:
 *
 *  1 Basics: burst cycle, scheduler and decision points, dispatcher, criteria
 *  2 FCFS, SJF, burst prediction, SRTF
 *  3 Priority scheduling, Round Robin, and context-switch overhead
 *  4 Multilevel (feedback) queues and multiple-processor scheduling
 *  5 Algorithm evaluation and multi-algorithm comparison lab
 */
export const chapter6Sections: Section[] = [basics, fcfsSjf, priorityRr, multilevel, evaluation].sort((a, b) => a.order - b.order)

export const chapter6Meta: ChapterMeta = {
  id: 'chapter-6',
  number: '06',
  title: 'CPU Scheduling',
  shortTitle: 'CPU Scheduling',
  subtitle:
    'The CPU–I/O burst cycle, preemptive and nonpreemptive scheduling, the dispatcher and scheduling criteria; FCFS, SJF, SRTF, priority, round robin, and multilevel queues; multiprocessor scheduling; and the four algorithm evaluation methods.',
  lede: {
    en: 'Who gets the CPU next, and why: scheduling criteria, seven algorithms with interactive Gantt charts, multiple-processor scheduling, and the four evaluation methods with Little’s formula.',
    ar: 'مين ياخد الـ CPU وليه: الـ criteria والمعادلات، و7 algorithms بـ Gantt charts، والـ multiple-processor scheduling، و4 طرق تقييم مع Little’s formula.',
  },
  checklist: [
    {
      en: 'Four decision points: (1) `running → waiting` and (4) `terminated` are nonpreemptive; (2) `running → ready` and (3) `waiting → ready` are preemptive. Dispatch latency = time to stop one process and start another.',
      ar: 'الـ 4 decision points: `running → waiting` و `terminated` هما nonpreemptive، و `running → ready` و `waiting → ready` هما preemptive. والـ dispatch latency هو وقت إيقاف process وتشغيل التانية.',
    },
    {
      en: 'Core formulas: `Turnaround = Finish − Arrival`, `Waiting = Finish − (Arrival + Burst)`, `Response = FirstStart − Arrival`. Never use `FirstStart − Arrival` as Waiting Time in SRTF or RR!',
      ar: 'المعادلات: `Turnaround = Finish − Arrival` و `Waiting = Finish − (Arrival + Burst)` و `Response = FirstStart − Arrival`. ومتستخدمش `FirstStart − Arrival` كـ waiting time في الـ SRTF أو الـ RR.',
    },
    {
      en: 'Maximize CPU utilization & throughput; minimize turnaround, waiting, and response time (response ends at the FIRST response, not final output).',
      ar: 'عايزين الـ CPU utilization والـ throughput يزيدوا، والـ turnaround والـ waiting والـ response يقلّوا (الـ response لحد أول رد مش آخر output).',
    },
    {
      en: 'FCFS causes the convoy effect (never starvation); SJF/SRTF is optimal for minimum average waiting time (SRTF preempts strictly on `<`, never `<=`); Priority suffers starvation cured by Aging.',
      ar: 'الـ FCFS بيعمل convoy effect (مش starvation). والـ SJF/SRTF هو الـ optimal لأقل average waiting time (الـ SRTF بيقطع بشرط `<`). والـ Priority بيعمل starvation وحلها الـ aging.',
    },
    {
      en: 'Round Robin powers time-sharing and best interactive response: `occurrences = ⌈Bi / q⌉`, `q → ∞` becomes FCFS, decreasing `q` too far decreases efficiency via context-switch overhead; state your same-instant tie rule.',
      ar: 'الـ Round Robin للـ time-sharing وأحسن response time: عدد المرات `⌈Bi / q⌉`، و `q` الكبير بيبقى FCFS، والصغير بيقلل الكفاءة. واكتب القاعدة لو حاجتين في نفس اللحظة.',
    },
    {
      en: 'MLQ uses permanent queues (fixed priority can starve; smaller `q` top / larger `q` bottom); MLFQ lets processes move between queues (aging); multiple CPUs enable load sharing, and SMP private queues need load balancing.',
      ar: 'الـ `MLQ` فيها queues ثابتة (والـ fixed priority ممكن starvation)، والـ `MLFQ` فيها انتقال بين الـ queues. ومع كذا CPU فيه load sharing، والـ private queues في الـ `SMP` محتاجة load balancing.',
    },
    {
      en: 'Four evaluation methods: define criteria first, then Deterministic modeling, Queueing models (`n = λ × W` Little’s formula), Simulation (trace tapes), and Implementation — know pros and cons of each.',
      ar: 'التقييم: نحدد الـ criteria الأول، وبعدين Deterministic modeling أو Queueing models (`n = λ × W`) أو Simulation (`trace tapes`) أو Implementation، ولكل واحدة مميزات وعيوب.',
    },
  ],
  slideCount: 45,
  sourceFile: 'chapter6.md',
  sourceLabel: 'Operating System Concepts, 9th ed. · Chapter 6 · Dr. Khaled Wassif',
  theme: 'garnet',
}

/** A 24-question final-only assessment sampling every Chapter 6 lesson (zero flagged/unscored items). */
export const chapter6FinalAssessmentQuestionIds = [
  // 1 · Basics & criteria (6)
  'c6-objective-2024',
  'c6-dispatch-latency',
  'c6-preemptive-difference',
  'c6-response-time',
  'c6-throughput-tf',
  'c6-decision-waiting-ready-tf',
  // 2 · FCFS, SJF, SRTF (5)
  'c6-convoy-algorithm',
  'c6-fcfs-starvation-tf',
  'c6-srtf-convoy-tf',
  'c6-calc-fcfs',
  'c6-calc-srtf',
  // 3 · Priority & RR (6)
  'c6-aging-2020',
  'c6-rr-large-quantum-2024',
  'c6-rr-decrease-quantum-tf',
  'c6-calc-priority',
  'c6-rr3-calc',
  'c6-calc-cs-overhead',
  // 4 · Multilevel & multiprocessor (4)
  'c6-mlq-starvation-tf',
  'c6-mlfq-move-tf',
  'c6-multiprocessor-challenge',
  'c6-mlq-quantum-sizes-essay',
  // 5 · Evaluation & multi-algorithm problems (3)
  'c6-evaluation-essay',
  'c6-calc-5proc-4algos',
  'c6-b-minimum',
]
