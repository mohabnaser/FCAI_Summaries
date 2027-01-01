import { act, render } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import type { QuizAttempt } from '../types'
import { ProgressProvider, useProgress } from './ProgressContext'

const KEY = 'os-atlas:progress:v1'
const attempt: QuizAttempt = { answers: {}, results: {}, submitted: true, score: 40, total: 45, attemptedAt: 1 }
const stored = () => JSON.parse(window.localStorage.getItem(KEY) ?? 'null')

let tab: ReturnType<typeof useProgress>
function Probe() {
  tab = useProgress()
  return null
}
const openTab = () => render(<ProgressProvider><Probe /></ProgressProvider>)

/** What the browser does in this tab when another tab saves an exam result. */
function otherTabSaves({ notify }: { notify: boolean }) {
  const before = stored() ?? { sections: {}, quizzes: {}, bookmarks: { sections: [], questions: [] }, bestScores: {} }
  window.localStorage.setItem(KEY, JSON.stringify({ ...before, quizzes: { 'exam-final_2025': attempt } }))
  if (notify) act(() => void window.dispatchEvent(new StorageEvent('storage', { key: KEY })))
}

describe('progress with an exam and a lesson open in two tabs', () => {
  beforeEach(() => window.localStorage.clear())

  it('does not erase the other tab’s result when this tab is closed', () => {
    openTab()
    act(() => tab.visitSection('os-intro'))
    act(() => void window.dispatchEvent(new Event('pagehide')))
    expect(stored().sections['os-intro'].visited).toBe(true)

    otherTabSaves({ notify: false })
    act(() => void window.dispatchEvent(new Event('pagehide')))
    expect(stored().quizzes['exam-final_2025'].score).toBe(40)
  })

  it('keeps both tabs’ changes when this tab saves something later', () => {
    openTab()
    otherTabSaves({ notify: true })
    expect(tab.progress.quizzes['exam-final_2025']?.score).toBe(40)
    act(() => tab.setSectionCompleted('os-intro', true))
    act(() => void window.dispatchEvent(new Event('pagehide')))
    expect(stored().quizzes['exam-final_2025'].score).toBe(40)
    expect(stored().sections['os-intro'].completed).toBe(true)
  })

  it('still saves this tab’s own changes when it is closed', () => {
    openTab()
    act(() => tab.saveQuizAttempt('exam-final_2024', attempt))
    act(() => void window.dispatchEvent(new Event('pagehide')))
    expect(stored().quizzes['exam-final_2024'].score).toBe(40)
  })
})
