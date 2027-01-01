import { useEffect, type RefObject } from 'react'

const SETTLE_MS = 2500

/**
 * Opens a lesson at the block named in the URL, e.g. `/section/c8-paging#block-7`, and highlights it.
 *
 * Interactive visuals above the block load late and push it down, so the block is aligned again
 * whenever the page changes height, until the page settles or the student scrolls. Only the
 * address the lesson was opened with counts; links inside the page scroll by themselves.
 */
export function useLinkedBlock(container: RefObject<HTMLElement | null>, key: unknown) {
  useEffect(() => {
    const root = container.current
    const id = window.location.hash.slice(1)
    const target = /^block-\d+$/.test(id) ? document.getElementById(id) : null
    if (!root || !target || !root.contains(target)) return

    const align = () => target.scrollIntoView({ behavior: 'instant', block: 'start' })
    target.dataset.linked = ''
    const frame = window.requestAnimationFrame(align)
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(align)
    observer?.observe(document.body)

    const stop = () => {
      observer?.disconnect()
      window.clearTimeout(timer)
      for (const type of userActions) window.removeEventListener(type, stop)
    }
    const userActions = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    for (const type of userActions) window.addEventListener(type, stop, { passive: true })
    const timer = window.setTimeout(stop, SETTLE_MS)
    return () => {
      window.cancelAnimationFrame(frame)
      stop()
      delete target.dataset.linked
    }
  }, [container, key])
}
