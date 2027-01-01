import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { Quiz } from '../../types'
import { getQuestion } from '../../data/questions'
import { LanguageProvider } from '../../context/LanguageContext'
import { ProgressProvider } from '../../context/ProgressContext'
import { QuizEngine } from './QuizEngine'

const mcq = getQuestion('s1-kernel-not-true')
const secondMcq = getQuestion('s2-bootstrap-mcq')

const singleQuiz: Quiz = {
  id: 'test-single',
  sectionId: 'os-intro',
  title: 'Single-question check',
  description: 'A test quiz.',
  questionIds: [mcq.id],
}

const twoQuiz: Quiz = {
  id: 'test-two',
  sectionId: 'os-intro',
  title: 'Two-question check',
  description: 'A test quiz.',
  questionIds: [mcq.id, secondMcq.id],
}

function renderEngine(quiz: Quiz, questions = quiz.questionIds.map((id) => getQuestion(id))) {
  return render(
    <MemoryRouter>
      <LanguageProvider>
        <ProgressProvider>
          <QuizEngine quiz={quiz} questions={questions} />
        </ProgressProvider>
      </LanguageProvider>
    </MemoryRouter>,
  )
}

describe('QuizEngine', () => {
  it('grades a submitted answer, unlocks explanation, bookmarks, and retries', async () => {
    renderEngine(singleQuiz)

    const bookmarkButton = screen.getByRole('button', { name: 'Bookmark this question' })
    fireEvent.click(bookmarkButton)
    expect(
      screen.getByRole('button', { name: 'Remove question bookmark' }),
    ).toHaveAttribute('aria-pressed', 'true')

    const correctOption = screen.getByRole('radio', {
      name: /^The kernel is made of various modules which cannot be loaded/i,
    })
    fireEvent.click(correctOption)
    expect(correctOption).toBeChecked()

    fireEvent.click(screen.getByRole('button', { name: /submit quiz/i }))

    expect(await screen.findByRole('heading', { name: 'Exam-ready' })).toBeInTheDocument()
    expect(screen.getByText(/Option \(c\) is false/i)).toBeInTheDocument()
    expect(screen.getAllByText(/Correct answer/i).length).toBeGreaterThan(0)
    expect(screen.getByText('Best 1/1')).toBeInTheDocument()

    const retryButtons = screen.getAllByRole('button', { name: /retry quiz/i })
    fireEvent.click(retryButtons[0]!)

    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: 'Exam-ready' })).not.toBeInTheDocument()
    })
    expect(
      screen.getByRole('radio', { name: /made of various modules which cannot be loaded/i }),
    ).not.toBeChecked()
  })

  it('reports answered incorrect questions separately from blanks', async () => {
    renderEngine(twoQuiz)

    fireEvent.click(
      screen.getByRole('radio', {
        name: /kernel remains in the memory during the entire computer session/i,
      }),
    )
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    fireEvent.click(screen.getByRole('radio', { name: /^bootstrap program$/i }))
    fireEvent.click(screen.getByRole('button', { name: /submit quiz/i }))

    expect(await screen.findByRole('heading', { name: 'Needs revision' })).toBeInTheDocument()
    expect(screen.getByText('1 correct')).toBeInTheDocument()
    expect(screen.getByText('1 incorrect')).toBeInTheDocument()
    expect(screen.queryByText(/unanswered/i)).not.toBeInTheDocument()
  })

  it('scrolls to the question card, not the quiz header, when moving between questions', async () => {
    const scrollSpy = vi.spyOn(Element.prototype, 'scrollIntoView').mockImplementation(() => {})
    try {
      renderEngine(twoQuiz)
      fireEvent.click(screen.getByRole('button', { name: 'Next' }))

      await waitFor(() => expect(scrollSpy).toHaveBeenCalledTimes(1))
      const target = scrollSpy.mock.contexts[0] as HTMLElement
      expect(target).toContainElement(screen.getByRole('radio', { name: /^bootstrap program$/i }))
      expect(target).not.toContainElement(screen.getByRole('heading', { name: twoQuiz.title }))
    } finally {
      scrollSpy.mockRestore()
    }
  })

  it('warns about unanswered questions and requires an explicit submit-anyway', async () => {
    renderEngine(twoQuiz)

    fireEvent.click(
      screen.getByRole('radio', {
        name: /made of various modules which cannot be loaded/i,
      }),
    )
    fireEvent.click(screen.getByRole('button', { name: /submit quiz/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(/1 question still unanswered/i)
    expect(screen.queryByRole('heading', { name: 'Needs revision' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /submit anyway/i }))

    expect(await screen.findByRole('heading', { name: 'Needs revision' })).toBeInTheDocument()
    expect(screen.getByText(/1 unanswered/i)).toBeInTheDocument()
    expect(screen.queryByText('1 incorrect')).not.toBeInTheDocument()
  })

  it('keeps essay taking strictly English with neutral placeholders even when bilingual Arabic mode is enabled', async () => {
    window.localStorage.setItem('os-atlas:language:v1', 'ar')
    try {
      const essayQ = getQuestion('c1-interrupts-traps-purpose-essay')
      const essayQuiz: Quiz = {
        id: 'test-essay-taking',
        sectionId: 'startup-interrupts',
        title: 'Essay exam check',
        description: 'Verifies anti-spoiler and English-only quiz taking.',
        questionIds: [essayQ.id],
      }

      const { container } = renderEngine(essayQuiz)

      // Zero Arabic characters rendered inside the active essay question during quiz-taking
      expect(container.textContent).not.toMatch(/[\u0600-\u06FF]/)

      // Every textarea uses strictly neutral placeholder text with zero answer spoilers
      const textareas = screen.getAllByRole('textbox')
      expect(textareas).toHaveLength(3)
      for (const box of textareas) {
        expect(box).toHaveAttribute('placeholder', 'Write your answer here…')
      }

      // Fill answers and submit — Arabic rubric & explanation appear ONLY in post-submission review
      fireEvent.change(textareas[0]!, { target: { value: 'Notify CPU of I/O completion without polling.' } })
      fireEvent.change(textareas[1]!, { target: { value: 'Interrupt is hardware-generated; trap is software-generated.' } })
      fireEvent.change(textareas[2]!, { target: { value: 'Yes, via system calls to request OS services.' } })
      fireEvent.click(screen.getByRole('button', { name: /submit quiz/i }))

      expect(await screen.findByRole('heading', { name: 'Self-check' })).toBeInTheDocument()
      expect(container.textContent).toMatch(/[\u0600-\u06FF]/)
    } finally {
      window.localStorage.removeItem('os-atlas:language:v1')
    }
  })

  it('offers the lesson part in past exams, and names it only after submission', () => {
    const belady = getQuestion('c9-belady-24-mcq')
    const exam: Quiz = { ...singleQuiz, id: 'exam-test', sectionId: 'exam', kind: 'exam', questionIds: [belady.id] }
    renderEngine(exam)

    const link = () => screen.getByRole('link', { name: /Open the lesson.*new tab/i })
    expect(link()).toHaveAttribute('href', expect.stringMatching(/\/section\/c9-replacement-core#block-\d+$/))
    expect(link()).toHaveAttribute('target', '_blank')
    expect(screen.queryByText(/Part 3: Belady/)).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('radio', { name: /FIFO/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Submit quiz' }))
    expect(link()).toBeInTheDocument()
    expect(screen.getByText(/Chapter 9 .*Part 3: Belady/)).toBeInTheDocument()
  })

  it('does not show the lesson button in a lesson quiz', () => {
    renderEngine({ ...singleQuiz, id: 'quiz-test', kind: 'section' })
    expect(screen.queryByRole('link', { name: /Open the lesson/i })).not.toBeInTheDocument()
  })
})
