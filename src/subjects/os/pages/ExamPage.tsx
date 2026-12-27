import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BadgeCheck, Info } from 'lucide-react'
import { QuizEngine } from '../components/quiz/QuizEngine'
import { chapters } from '../data/chapters'
import { examPapers, examPapersBySlug, printedQuestion, type ExamPaper } from '../data/papers'
import { getQuestionTypeLabel } from '../lib/progress'
import { osPath } from '../paths'
import { NotFoundPage } from './NotFoundPage'

/** What each printed question contains, e.g. Q2 → 3 short answer, 1 table problem. */
function printedLayout({ items }: ExamPaper) {
  const layout = new Map<string, Map<string, number>>()
  for (const { label, question } of items) {
    const types = layout.get(printedQuestion(label)) ?? new Map<string, number>()
    const type = getQuestionTypeLabel(question)
    types.set(type, (types.get(type) ?? 0) + 1)
    layout.set(printedQuestion(label), types)
  }
  return [...layout].map(([name, types]) => ({
    name,
    content: [...types].map(([type, count]) => `${count} × ${type.toLowerCase()}`).join(', '),
  }))
}

export function ExamPage() {
  const { examSlug = '' } = useParams()
  const paper = examPapersBySlug.get(examSlug)
  if (!paper) return <NotFoundPage />

  const position = examPapers.indexOf(paper)
  const newer = examPapers[position - 1]
  const older = examPapers[position + 1]
  const perChapter = chapters
    .map((chapter) => ({
      chapter,
      count: paper.items.filter(({ question }) => question.chapterId === chapter.meta.id).length,
    }))
    .filter(({ count }) => count > 0)

  return (
    <div className="fade-up">
      <header className="panel panel-glow p-5 sm:p-6">
        <Link to={osPath('/exams')} className="link-arrow text-[0.8rem]">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All past exams
        </Link>
        <h1 className="section-title mt-3">{paper.title}</h1>
        <p className="mt-2 text-[0.95rem] text-mist-400">{paper.term}</p>
        {paper.hasOfficialKey ? (
          <p className="mt-3">
            <span className="badge badge-teal">
              <BadgeCheck className="h-3 w-3" aria-hidden="true" />
              Has an official answer key
            </span>
          </p>
        ) : null}
        {paper.note ? (
          <p className="mt-3 flex items-start gap-2 text-[0.85rem] text-mist-400">
            <Info className="mt-0.5 h-4 w-4 flex-none text-cyan-neon" aria-hidden="true" />
            {paper.note}
          </p>
        ) : null}

        <div className="mt-5 grid gap-5 border-t border-line-soft pt-5 md:grid-cols-2">
          <section aria-labelledby="exam-layout">
            <h2 id="exam-layout" className="font-display text-sm font-semibold text-mist-100">
              Questions on the paper
            </h2>
            <dl className="mt-2 space-y-1.5 text-[0.85rem]">
              {printedLayout(paper).map(({ name, content }) => (
                <div key={name} className="flex gap-3">
                  <dt className="w-8 flex-none font-mono text-cyan-neon">{name}</dt>
                  <dd className="text-mist-300">{content}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="exam-chapters">
            <h2 id="exam-chapters" className="font-display text-sm font-semibold text-mist-100">
              Questions per chapter
            </h2>
            <ul className="mt-2 space-y-1.5 text-[0.85rem]">
              {perChapter.map(({ chapter, count }) => (
                <li key={chapter.meta.id} className="flex justify-between gap-3">
                  <Link to={chapter.path} className="text-mist-300 hover:text-cyan-neon">
                    Chapter {Number(chapter.meta.number)}: {chapter.meta.shortTitle}
                  </Link>
                  <span className="font-mono text-mist-300">{count}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </header>

      <div className="mt-5">
        <QuizEngine key={paper.quiz.id} quiz={paper.quiz} />
      </div>

      <nav aria-label="Other exams" className="mt-5 flex flex-wrap justify-between gap-2">
        {newer ? (
          <Link to={osPath(`/exams/${newer.slug}`)} className="btn btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {newer.title}
          </Link>
        ) : (
          <span />
        )}
        {older ? (
          <Link to={osPath(`/exams/${older.slug}`)} className="btn btn-secondary">
            {older.title}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </nav>
    </div>
  )
}
