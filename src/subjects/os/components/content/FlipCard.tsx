import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import type { KeyTerm } from '../../types'
import { BilingualInline } from '../ui/Text'

/**
 * Active-recall flip card: term on the front, bilingual definition on the back.
 * Read the term, say the definition from memory, then flip to check.
 */
export function FlipCard({
  term,
  revealAll = false,
  index,
}: {
  term: KeyTerm
  revealAll?: boolean
  index?: number
}) {
  const [flipped, setFlipped] = useState(revealAll)

  useEffect(() => {
    setFlipped(revealAll)
  }, [revealAll])

  return (
    <button
      type="button"
      className="flip block w-full text-left"
      data-flipped={flipped}
      onClick={() => setFlipped((value) => !value)}
      aria-pressed={flipped}
      aria-label={
        flipped
          ? `${term.term}: definition shown. Activate to hide.`
          : `${term.term}. Activate to reveal the definition.`
      }
    >
      <span className="flip-inner">
        <span className="flip-face flex flex-col justify-between" aria-hidden={flipped}>
          <span>
            <span className="block font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-violet-neon">
              {index !== undefined ? `Term ${String(index + 1).padStart(2, '0')}` : 'Key term'}
            </span>
            <span className="mt-1.5 block font-display text-[1.1rem] font-semibold leading-snug tracking-tight text-mist-50">
              {term.term}
            </span>
          </span>
          <span className="mt-4 flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-mist-500">
            <RotateCcw className="h-3 w-3 text-cyan-neon/80" aria-hidden="true" />
            Say it back, then flip
          </span>
        </span>
        <span className="flip-face flip-back flex flex-col justify-between" aria-hidden={!flipped}>
          <span>
            <span className="flex items-center justify-between gap-2">
              <span className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-teal-neon">
                {term.term}
              </span>
              <RotateCcw className="h-3 w-3 flex-none text-mist-500" aria-hidden="true" />
            </span>
            <span className="mt-2 block text-[0.93rem] leading-relaxed text-mist-200">
              <BilingualInline text={term.definition} />
            </span>
          </span>
        </span>
      </span>
    </button>
  )
}
