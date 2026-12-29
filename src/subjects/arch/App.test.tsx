import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ArchApp from './App'
import { ARCH_BASE, archPath, YEAR_HUB } from './paths'

/** Mount the subject the way the FCAI site router does. */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={`${ARCH_BASE}/*`} element={<ArchApp />} />
        <Route path={YEAR_HUB} element={<h1>3rd Year hub</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

describe('computer architecture routes', () => {
  it('renders the CS331 dashboard with all syllabus chapters', async () => {
    window.history.pushState({}, '', archPath('/'))
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Master CS331 with Exam-First Clarity/i }, { timeout: 8000 }),
    ).toBeInTheDocument()
    expect(screen.getAllByText(/Chapter 1/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Chapter 2/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Chapter 4/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Chapter 5/i).length).toBeGreaterThan(0)
  }, 20000)

  it('opens Chapter 5 and navigates into Cache-Friendly Matrix Multiplication and Ch 4 §4.4 Control', async () => {
    window.history.pushState({}, '', archPath('/chapter/5'))
    const { unmount } = render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Large and Fast: Exploiting Memory Hierarchy/i }, { timeout: 8000 }),
    ).toBeInTheDocument()

    const [matrixLink] = screen.getAllByRole('link', { name: /Cache-Friendly Code/i })
    fireEvent.click(matrixLink)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Cache-Friendly Code/i }, { timeout: 8000 }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe(archPath('/lesson/c5-03-locality-matrix-multiply'))
    unmount()

    window.history.pushState({}, '', archPath('/lesson/c4-02b-single-cycle-control'))
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Single-Cycle Control Unit/i }, { timeout: 8000 }),
    ).toBeInTheDocument()
  }, 20000)

  it('opens a chapter page and navigates into a lesson', async () => {
    window.history.pushState({}, '', archPath('/chapter/1'))
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Computer Abstractions and Technology/i }, { timeout: 8000 }),
    ).toBeInTheDocument()

    const [lessonLink] = screen.getAllByRole('link', { name: /CPU Performance Equation/i })
    fireEvent.click(lessonLink)

    expect(
      await screen.findByRole('heading', { level: 1, name: /CPU Performance Equation/i }, { timeout: 8000 }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe(archPath('/lesson/c1-03-performance'))
  }, 20000)

  it('opens past exams and midterm 2026 paper', async () => {
    window.history.pushState({}, '', archPath('/exams'))
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Past Exams/i }, { timeout: 8000 }),
    ).toBeInTheDocument()

    const paperLink = screen.getByRole('link', { name: /Browse & Full Solution/i })
    fireEvent.click(paperLink)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Midterm/i }, { timeout: 8000 }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe(archPath('/exam/midterm-2026'))
  }, 20000)

  it('opens the exam simulator and interactive labs', async () => {
    window.history.pushState({}, '', archPath('/simulator'))
    const { unmount } = render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /^Exam Simulator$/i }, { timeout: 8000 }),
    ).toBeInTheDocument()
    unmount()

    window.history.pushState({}, '', archPath('/labs'))
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /MIPS Simulator/i }, { timeout: 8000 }),
    ).toBeInTheDocument()
  }, 20000)

  it('redirects shortcut URLs within the arch base path', async () => {
    window.history.pushState({}, '', archPath('/formulas'))
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Formulas, MIPS Green Card/i }, { timeout: 8000 }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe(archPath('/reference'))
    expect(window.location.search).toBe('?tab=formulas')
  }, 20000)

  it('renders the not-found page for unknown arch routes', async () => {
    window.history.pushState({}, '', archPath('/does-not-exist'))
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /Page Not Found/i }, { timeout: 8000 }),
    ).toBeInTheDocument()
  }, 20000)

  it('removes its styles and theme when leaving for the 3rd-year hub', async () => {
    window.history.pushState({}, '', archPath('/'))
    render(<App />)

    await screen.findByRole('heading', { level: 1, name: /Master CS331 with Exam-First Clarity/i }, { timeout: 8000 })
    expect(document.querySelector('style[data-subject="arch"]')).not.toBeNull()
    expect(document.documentElement.dataset.theme).toBe('night')

    fireEvent.click(screen.getByRole('link', { name: '3rd Year' }))

    expect(await screen.findByRole('heading', { level: 1, name: '3rd Year hub' })).toBeInTheDocument()
    expect(window.location.pathname).toBe(YEAR_HUB)
    expect(document.querySelector('style[data-subject="arch"]')).toBeNull()
    expect(document.documentElement.dataset.theme).toBeUndefined()
  }, 20000)
})
