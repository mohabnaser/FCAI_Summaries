import { useMemo } from 'react'
import katex from 'katex'

interface TeXProps {
  children: string
  display?: boolean
  className?: string
}

export function TeX({ children, display = false, className }: TeXProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(children, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: false,
      })
    } catch {
      return children
    }
  }, [children, display])

  return (
    <span
      className={className}
      // KaTeX output is generated locally from trusted course content.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
