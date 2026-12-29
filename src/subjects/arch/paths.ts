import { useLocation } from 'react-router-dom'

/** Where the Computer Architecture subject is mounted inside the FCAI site. */
export const ARCH_BASE = '/3rd-year/arch'

/** Turns a subject-relative path such as `/chapter/1` or `/labs?tab=mips` into a site path. */
export function archPath(path: string): string {
  if (path === '/' || path === '') return ARCH_BASE
  return `${ARCH_BASE}${path.startsWith('/') ? path : `/${path}`}`
}

/** The inverse of `archPath`: `/3rd-year/arch/exams` → `/exams`. */
export function stripArchBase(pathname: string): string {
  if (pathname === ARCH_BASE) return '/'
  if (pathname.startsWith(`${ARCH_BASE}/`)) return pathname.slice(ARCH_BASE.length)
  return pathname
}

/** The current path relative to the subject root. */
export function useArchPathname(): string {
  return stripArchBase(useLocation().pathname)
}

/** The FCAI hub page that lists every 3rd-year subject. */
export const YEAR_HUB = '/3rd-year'
