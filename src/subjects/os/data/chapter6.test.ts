import { describe, expect, it } from 'vitest'
import { chapter6Questions, getQuestion } from './questions'
import { chapter6Coverage, duplicateSourceKeyList } from './coverage'
import { chapter6FinalAssessmentQuiz, chapter6SectionQuizzes, questionsForSection } from './quizzes'
import { chapter6Sections } from './chapter6'
import { getChapter, sectionInChapter } from './chapters'
import { fmt, predictBursts, schedule, type Algorithm, type ProcSpec, type ScheduleOptions } from '../lib/scheduling'
import { gradeQuestion } from '../lib/grading'
import { runMlfq } from '../components/visuals/chapter6/MlfqSim'
import type { GanttBuildQuestion, MatrixQuestion, McqQuestion } from '../types'

const arabicPattern = /[؀-ۿݐ-ݿ]/
const P = (rows: number[][]): ProcSpec[] => rows.map((row, index) => ({ id: `P${index + 1}`, arrival: row[0], burst: row[1], priority: row[2] }))
const waits = (procs: ProcSpec[], algorithm: Algorithm, options?: ScheduleOptions) =>
  schedule(procs, algorithm, options).results.map((result) => result.waiting)

describe('Chapter 6 question bank', () => {
  it('has 66 final-exam implementations across 2015–2025, all owned by Chapter 6', () => {
    expect(chapter6Questions).toHaveLength(66)
    for (const question of chapter6Questions) {
      expect(question.origin).toBe('historical')
      expect(question.chapterId).toBe('chapter-6')
      expect(question.id.startsWith('c6-'), question.id).toBe(true)
      expect(question.explanation.ar, question.id).toBeTruthy()
      expect(question.prompt, question.id).not.toMatch(arabicPattern)
    }
  })

  it('flags exactly the five ambiguous items, all unscored', () => {
    const flagged = chapter6Questions.filter((question) => question.answerStatus === 'needs-review')
    expect(flagged.map((question) => question.id).sort()).toEqual(
      ['c6-calc-rr', 'c6-mlq-reason', 'c6-preemptive-cases', 'c6-rr2-p1-waiting', 'c6-rr2-p4-waiting'].sort(),
    )
    for (const question of flagged) expect(question.unscored, question.id).toBe(true)
  })
})

describe('Chapter 6 coverage ledger', () => {
  it('reconciles all 11 final papers (506 audited items) and exact totals', () => {
    expect(chapter6Coverage.validate()).toEqual([])
    expect(duplicateSourceKeyList).toEqual([])
    expect(chapter6Coverage.summary).toMatchObject({
      total: 506,
      relevant: 95,
      implemented: 95,
      excluded: 411,
      unique: 72,
      owned: 66,
      crossRef: 8,
      duplicatePairs: 21,
      duplicateOccurrences: 23,
      review: 7,
    })
  })

  it('records the expected relevant items per final paper', () => {
    const relevant = Object.fromEntries(chapter6Coverage.examCoverage.map((entry) => [entry.audit.examId, entry.relevant]))
    expect(relevant).toEqual({
      final_2025: 13,
      final_2024: 10,
      final_2023: 14,
      final_nodate: 14,
      final_2020: 14,
      final_2019_spring: 5,
      final_2019_fall: 4,
      final_nodate2: 9,
      final_2017: 4,
      final_2016: 3,
      final_2015: 5,
    })
  })
})

describe('Chapter 6 quizzes', () => {
  it('has five lessons, each with its own past-final questions', () => {
    expect(chapter6Sections.map((section) => [section.id, questionsForSection(section.id).length])).toEqual([
      ['c6-basics', 18],
      ['c6-fcfs-sjf', 13],
      ['c6-priority-rr', 22],
      ['c6-multilevel', 8],
      ['c6-evaluation', 11],
    ])
  })

  it('places every Chapter 6 question in exactly one section quiz', () => {
    const quizIds = chapter6SectionQuizzes.flatMap((quiz) => quiz.questionIds)
    for (const question of chapter6Questions) expect(quizIds.filter((id) => id === question.id), question.id).toHaveLength(1)
  })

  it('has a 24-question final assessment sampling every lesson, without flagged items', () => {
    const chapter = getChapter('chapter-6')
    const questions = chapter6FinalAssessmentQuiz.questionIds.map((id) => getQuestion(id))
    expect(questions).toHaveLength(24)
    expect(new Set(chapter6FinalAssessmentQuiz.questionIds).size).toBe(24)
    expect(new Set(questions.map((question) => sectionInChapter(chapter, question)?.id)).size).toBe(chapter6Sections.length)
    expect(questions.filter((question) => question.unscored)).toEqual([])
    expect(chapter.meta.theme).toBe('garnet')
  })
})

describe('scheduling simulator reproduces the lecture & context-switch overhead', () => {
  it('FCFS: order matters (17 vs 3)', () => {
    expect(schedule(P([[0, 24], [0, 3], [0, 3]]), 'fcfs').avgWaiting).toBe(17)
    const reordered: ProcSpec[] = [
      { id: 'P2', arrival: 0, burst: 3 },
      { id: 'P3', arrival: 0, burst: 3 },
      { id: 'P1', arrival: 0, burst: 24 },
    ]
    expect(schedule(reordered, 'fcfs').avgWaiting).toBe(3)
  })

  it('SJF, non-preemptive SJF with arrivals, SRTF (including no-preempt arrival checks)', () => {
    expect(waits(P([[0, 6], [0, 8], [0, 7], [0, 3]]), 'sjf')).toEqual([3, 16, 9, 0])
    const arrivals = P([[0, 7], [2, 4], [4, 1], [5, 4]])
    expect(schedule(arrivals, 'sjf').avgWaiting).toBe(4)
    expect(waits(arrivals, 'srtf')).toEqual([9, 1, 0, 2])
    const srtf2 = schedule(P([[0, 8], [1, 4], [2, 9], [3, 5]]), 'srtf')
    expect(srtf2.avgWaiting).toBe(6.5)
    expect(srtf2.decisions.some((d) => d.keptRunning)).toBe(true)
  })

  it('priority and round robin (including Dr. Wassif ceil(Bi / q) occurrences)', () => {
    expect(schedule(P([[0, 10, 3], [0, 1, 1], [0, 2, 4], [0, 1, 5], [0, 5, 2]]), 'priority').avgWaiting).toBeCloseTo(8.2)
    const rr4 = schedule(P([[0, 24], [0, 3], [0, 3]]), 'rr', { quantum: 4 })
    expect(rr4.results.map((r) => r.waiting)).toEqual([6, 4, 7])
    expect(rr4.results.map((r) => r.occurrences)).toEqual([6, 1, 1])
    const rr20 = schedule(P([[0, 53], [0, 17], [0, 68], [0, 24]]), 'rr', { quantum: 20 })
    expect(rr20.avgWaiting).toBe(73)
    expect(rr20.results.map((r) => r.occurrences)).toEqual([3, 1, 4, 2])
    expect(rr20.slices.map((slice) => slice.end)).toEqual([20, 37, 57, 77, 97, 117, 121, 134, 154, 162])
  })

  it('quantum vs turnaround and context switches', () => {
    const set = P([[0, 6], [0, 3], [0, 1], [0, 7]])
    expect([1, 2, 3, 4, 5, 6, 7].map((q) => schedule(set, 'rr', { quantum: q }).avgTurnaround)).toEqual([11, 11.5, 10.75, 11.5, 12.25, 10.5, 10.5])
    expect([12, 6, 1].map((q) => schedule(P([[0, 10]]), 'rr', { quantum: q }).contextSwitches)).toEqual([0, 1, 9])
  })

  it('exponential averaging and deterministic modeling', () => {
    expect(predictBursts([6, 4, 6, 4, 13, 13, 13], 0.5, 10)).toEqual([10, 8, 6, 6, 5, 9, 11, 12])
    const workload = P([[0, 10], [0, 29], [0, 3], [0, 7], [0, 12]])
    expect(schedule(workload, 'fcfs').avgWaiting).toBe(28)
    expect(schedule(workload, 'sjf').avgWaiting).toBe(13)
    expect(schedule(workload, 'rr', { quantum: 10 }).avgWaiting).toBe(23)
  })

  it('multilevel feedback queue demotes long jobs', () => {
    const runs = runMlfq([5, 20, 40])
    expect(runs.map((run) => [run.job, run.level, run.end - run.start])).toEqual([
      [0, 0, 5], [1, 0, 8], [2, 0, 8], [1, 1, 12], [2, 1, 16], [2, 2, 16],
    ])
  })
})

describe('every computed exam answer agrees with its question', () => {
  const option = (id: string) => {
    const question = getQuestion(id) as McqQuestion
    return question.options.find((entry) => entry.id === question.correct)?.text
  }

  it('Final 2023 Q3.61–Q3.64', () => {
    const set = P([[0, 5, 2], [1, 3, 1], [2, 8, 4], [3, 6, 3]])
    expect(option('c6-calc-fcfs')).toBe(fmt(schedule(set, 'fcfs').avgWaiting))
    expect(option('c6-calc-srtf')).toBe(fmt(schedule(set, 'srtf').avgWaiting))
    expect(option('c6-calc-priority')).toBe(fmt(schedule(set, 'priority').avgWaiting))
    const rr = (getQuestion('c6-calc-rr') as McqQuestion).options.map((entry) => entry.text)
    expect(schedule(set, 'rr', { quantum: 2 }).avgWaiting).toBe(9.75)
    expect(rr).not.toContain(fmt(schedule(set, 'rr', { quantum: 2 }).avgWaiting))
    expect(rr).not.toContain(fmt(schedule(set, 'rr', { quantum: 2, rrTie: 'preempted-first' }).avgWaiting))
  })

  it('Final 2020 Q3.63–Q3.66 (preempted process re-queued first)', () => {
    const result = schedule(P([[0, 6], [2, 8], [5, 7], [7, 3]]), 'rr', { quantum: 2, rrTie: 'preempted-first' })
    expect(option('c6-rr2-p2-turnaround')).toBe(`${result.results[1].turnaround} MS`)
    expect(option('c6-rr2-avg-turnaround')).toBe(`${result.avgTurnaround} MS`)
    expect(result.results[0].waiting).toBe(2)
    expect(result.results[3].waiting).toBe(9)
  })

  it('Final 2024 Q2.3a matrix grader accepts both tie rules atomically and rejects mixing', () => {
    const set = P([[0, 6], [1, 3], [2, 8], [3, 4]])
    const question = getQuestion('c6-rr3-calc') as MatrixQuestion
    for (const rrTie of ['arrival-first', 'preempted-first'] as const) {
      const result = schedule(set, 'rr', { quantum: 3, rrTie })
      const answers: Record<string, string> = {
        wa: fmt(result.avgWaiting),
        ta: fmt(result.avgTurnaround),
      }
      result.results.forEach((entry, index) => {
        answers[`w${index + 1}`] = fmt(entry.waiting)
        answers[`t${index + 1}`] = fmt(entry.turnaround)
      })
      expect(gradeQuestion(question, answers).correct, rrTie).toBe(true)
    }
    // Mixing arrival-first P1 with preempted-first averages must fail atomically!
    expect(
      gradeQuestion(question, {
        w1: '9', t1: '15', w2: '2', t2: '5', w3: '11', t3: '19', w4: '12', t4: '16', wa: '7.75', ta: '13',
      }).correct,
    ).toBe(false)
  })

  it('Final 2016 Q7 context-switch overhead (CS = 1) matches simulator & matrix grader', () => {
    const set = P([[0, 8], [2, 2], [3, 5], [5, 1]])
    const rrCs = schedule(set, 'rr', { quantum: 2, contextSwitch: 1, rrTie: 'arrival-first' })
    const sjfCs = schedule(set, 'sjf', { contextSwitch: 1 })
    expect(rrCs.results.map((r) => r.turnaround)).toEqual([22, 3, 21, 8])
    expect(rrCs.avgTurnaround).toBe(13.5)
    expect(rrCs.contextSwitches).toBe(8)
    expect(sjfCs.results.map((r) => r.turnaround)).toEqual([8, 11, 16, 5])
    expect(sjfCs.avgTurnaround).toBe(10)
    expect(sjfCs.contextSwitches).toBe(3)

    const q = getQuestion('c6-calc-cs-overhead') as MatrixQuestion
    expect(
      gradeQuestion(q, {
        r1: '22', r2: '3', r3: '21', r4: '8', ra: '13.5',
        s1: '8', s2: '11', s3: '16', s4: '5', sa: '10',
      }).correct,
    ).toBe(true)
  })

  it('Final 2015 Q4 / 2017 Q5 / 2019 Spring Q6 official key matches simulator & matrix grader', () => {
    const set = P([[4, 3], [1, 4], [3, 9], [2, 9], [0, 7]])
    const fcfs = schedule(set, 'fcfs')
    const sjf = schedule(set, 'sjf')
    const srtf = schedule(set, 'srtf')
    const rr = schedule(set, 'rr', { quantum: 2, rrTie: 'arrival-first' })

    expect(fcfs.avgWaiting).toBeCloseTo(11.4)
    expect(fcfs.avgTurnaround).toBeCloseTo(17.8)
    expect(sjf.avgWaiting).toBeCloseTo(8.8)
    expect(sjf.avgTurnaround).toBeCloseTo(15.2)
    expect(srtf.avgWaiting).toBeCloseTo(8)
    expect(srtf.avgTurnaround).toBeCloseTo(14.4)
    expect(rr.avgWaiting).toBeCloseTo(16)
    expect(rr.avgTurnaround).toBeCloseTo(22.4)

    const q = getQuestion('c6-calc-5proc-4algos') as MatrixQuestion
    const answers: Record<string, string> = {
      fwa: fmt(fcfs.avgWaiting), fta: fmt(fcfs.avgTurnaround),
      swa: fmt(sjf.avgWaiting), sta: fmt(sjf.avgTurnaround),
      pwa: fmt(srtf.avgWaiting), pta: fmt(srtf.avgTurnaround),
      rwa: fmt(rr.avgWaiting), rta: fmt(rr.avgTurnaround),
    }
    for (let i = 0; i < 5; i++) {
      answers[`fw${i + 1}`] = fmt(fcfs.results[i].waiting)
      answers[`ft${i + 1}`] = fmt(fcfs.results[i].turnaround)
      answers[`sw${i + 1}`] = fmt(sjf.results[i].waiting)
      answers[`st${i + 1}`] = fmt(sjf.results[i].turnaround)
      answers[`pw${i + 1}`] = fmt(srtf.results[i].waiting)
      answers[`pt${i + 1}`] = fmt(srtf.results[i].turnaround)
      answers[`rw${i + 1}`] = fmt(rr.results[i].waiting)
      answers[`rt${i + 1}`] = fmt(rr.results[i].turnaround)
    }
    expect(gradeQuestion(q, answers).correct).toBe(true)
  })

  it('Final 2019 Fall Q6 official key (arrival order P3, P5, P1, P4, P2 at t = 0) matches simulator & matrix grader', () => {
    const ordered: ProcSpec[] = [
      { id: 'P3', arrival: 0, burst: 8, priority: 4 },
      { id: 'P5', arrival: 0, burst: 5, priority: 3 },
      { id: 'P1', arrival: 0, burst: 2, priority: 2 },
      { id: 'P4', arrival: 0, burst: 4, priority: 2 },
      { id: 'P2', arrival: 0, burst: 1, priority: 1 },
    ]
    const fcfs = schedule(ordered, 'fcfs')
    const sjf = schedule(ordered, 'sjf')
    const prio = schedule(ordered, 'priority')
    const rr = schedule(ordered, 'rr', { quantum: 2 })

    expect(fcfs.avgWaiting).toBeCloseTo(11)
    expect(sjf.avgWaiting).toBeCloseTo(4.6)
    expect(prio.avgWaiting).toBeCloseTo(4.6)
    expect(rr.avgWaiting).toBeCloseTo(9.6)

    const byId = (res: typeof fcfs, id: string) => res.results.find((r) => r.id === id)!
    const q = getQuestion('c6-calc-5proc-t0-4algos') as MatrixQuestion
    const answers: Record<string, string> = {
      fwa: fmt(fcfs.avgWaiting), fta: fmt(fcfs.avgTurnaround),
      swa: fmt(sjf.avgWaiting), sta: fmt(sjf.avgTurnaround),
      pwa: fmt(prio.avgWaiting), pta: fmt(prio.avgTurnaround),
      rwa: fmt(rr.avgWaiting), rta: fmt(rr.avgTurnaround),
    }
    for (let i = 1; i <= 5; i++) {
      const id = `P${i}`
      answers[`fw${i}`] = fmt(byId(fcfs, id).waiting)
      answers[`ft${i}`] = fmt(byId(fcfs, id).turnaround)
      answers[`sw${i}`] = fmt(byId(sjf, id).waiting)
      answers[`st${i}`] = fmt(byId(sjf, id).turnaround)
      answers[`pw${i}`] = fmt(byId(prio, id).waiting)
      answers[`pt${i}`] = fmt(byId(prio, id).turnaround)
      answers[`rw${i}`] = fmt(byId(rr, id).waiting)
      answers[`rt${i}`] = fmt(byId(rr, id).turnaround)
    }
    expect(gradeQuestion(q, answers).correct).toBe(true)
  })

  it('Final 2018 Q6a–Q6d interactive gantt-build and atomic turnaround/waiting matrices', () => {
    const set = P([[0, 10, 2], [1, 29, 3], [2, 3, 4], [3, 7, 3], [4, 12, 1]])
    const ganttQ = getQuestion('c6-b-gantt') as GanttBuildQuestion
    const ganttAns = Object.fromEntries(
      ganttQ.charts.map((c) => [
        c.id,
        schedule(c.processes, c.algorithm, { quantum: c.quantum }).slices.map((s) => ({
          id: s.pid ?? 'IDLE',
          start: s.start,
          end: s.end,
        })),
      ]),
    )
    expect(gradeQuestion(ganttQ, ganttAns).correct).toBe(true)

    const turnaround = getQuestion('c6-b-turnaround') as MatrixQuestion
    const waiting = getQuestion('c6-b-waiting') as MatrixQuestion
    for (const rrTie of ['arrival-first', 'preempted-first'] as const) {
      const tatAns: Record<string, string> = {}
      const wtAns: Record<string, string> = {}
      for (const [prefix, algorithm] of [
        ['f', 'fcfs'],
        ['s', 'srtf'],
        ['p', 'priority'],
        ['r', 'rr'],
      ] as const) {
        const res = schedule(set, algorithm, { quantum: 3, rrTie })
        res.results.forEach((entry, index) => {
          tatAns[`${prefix}${index + 1}`] = fmt(entry.turnaround)
          wtAns[`${prefix}${index + 1}`] = fmt(entry.waiting)
        })
        tatAns[`${prefix}a`] = fmt(res.avgTurnaround)
        wtAns[`${prefix}a`] = fmt(res.avgWaiting)
      }
      expect(gradeQuestion(turnaround, tatAns).correct, `tat ${rrTie}`).toBe(true)
      expect(gradeQuestion(waiting, wtAns).correct, `wt ${rrTie}`).toBe(true)
    }
  })

  it('Final 2025 Q5.1–Q5.4: charts, TAT, WT and averages match the simulator under both RR tie rules', () => {
    const set = P([[0, 8, 4], [1, 4, 1], [2, 2, 3], [3, 1, 2]])
    const columns = [
      ['f', 'fcfs'],
      ['s', 'sjf'],
      ['t', 'srtf'],
      ['n', 'priority'],
      ['p', 'priority-p'],
      ['r', 'rr'],
    ] as const
    const ganttQ = getQuestion('c6-25-gantt') as GanttBuildQuestion
    expect(ganttQ.charts.map((chart) => chart.algorithm)).toEqual(columns.map(([, algorithm]) => algorithm))

    for (const rrTie of ['arrival-first', 'preempted-first'] as const) {
      const charts: Record<string, { id: string; start: number; end: number }[]> = {}
      const tat: Record<string, string> = {}
      const wt: Record<string, string> = {}
      const averages: Record<string, string> = {}
      for (const [key, algorithm] of columns) {
        const result = schedule(set, algorithm, { quantum: 3, rrTie })
        charts[algorithm] = result.slices.map((slice) => ({ id: slice.pid ?? 'IDLE', start: slice.start, end: slice.end }))
        result.results.forEach((entry, index) => {
          tat[`${key}${index + 1}`] = fmt(entry.turnaround)
          wt[`${key}${index + 1}`] = fmt(entry.waiting)
        })
        tat[`${key}a`] = averages[`${key}t`] = fmt(result.avgTurnaround)
        wt[`${key}a`] = averages[`${key}w`] = fmt(result.avgWaiting)
        averages[`${key}m`] = algorithm === 'srtf' ? 'Yes' : 'No'
      }
      expect(gradeQuestion(ganttQ, charts).correct, `gantt ${rrTie}`).toBe(true)
      expect(gradeQuestion(getQuestion('c6-25-turnaround'), tat).correct, `tat ${rrTie}`).toBe(true)
      expect(gradeQuestion(getQuestion('c6-25-waiting'), wt).correct, `wt ${rrTie}`).toBe(true)
      expect(gradeQuestion(getQuestion('c6-25-averages'), averages).correct, `averages ${rrTie}`).toBe(true)

      // The charts written out in the explanation are the simulated ones.
      if (rrTie === 'arrival-first') {
        for (const slices of Object.values(charts)) {
          expect(ganttQ.explanation.en).toContain(slices.map((slice) => `${slice.id}(${slice.start}-${slice.end})`).join(' → '))
        }
      }
    }
  })
})
