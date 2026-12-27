import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Trophy } from 'lucide-react'
import { examPapers } from '../../data/papers'
import { useProgress } from '../../context/ProgressContext'
import { percent } from '../../lib/progress'
import { osPath } from '../../paths'

/** One card per past final paper, newest first. */
export function ExamPaperList() {
  const { progress } = useProgress()
  return (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {examPapers.map(({ slug, title, term, items, quiz, hasOfficialKey }) => {
        const best = progress.bestScores[quiz.id]
        return (
          <li key={slug}>
            <Link
              to={osPath(`/exams/${slug}`)}
              className="group panel flex h-full items-center justify-between gap-3 p-4 hover:border-line"
            >
              <span className="min-w-0">
                <span className="block font-display text-[1.1rem] font-semibold text-mist-100 group-hover:text-white">
                  {title}
                </span>
                <span className="mt-1 block text-[0.82rem] text-mist-500">{term}</span>
                <span className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="badge badge-amber">{items.length} questions</span>
                  {hasOfficialKey ? (
                    <span className="badge badge-teal">
                      <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                      Official key
                    </span>
                  ) : null}
                  {best ? (
                    <span className="badge badge-violet">
                      <Trophy className="h-3 w-3" aria-hidden="true" />
                      Best {percent(best.score, best.total)}%
                    </span>
                  ) : null}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 flex-none text-mist-500 group-hover:text-cyan-neon" aria-hidden="true" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
