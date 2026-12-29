import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css'
import '@fontsource/ibm-plex-sans-arabic/latin-400.css'
import '@fontsource/ibm-plex-sans-arabic/latin-600.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import '@fontsource/jetbrains-mono/latin-600.css'
import 'katex/dist/katex.min.css'
// Loaded as text and mounted only while this subject is on screen, so Arch's
// :root/body rules never leak into the other FCAI pages.
import subjectCss from './index.css?inline'
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  Download,
  FileText,
  Flame,
  GraduationCap,
  Home,
  LayoutDashboard,
  Loader2,
  Menu,
  NotebookPen,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Timer,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SearchPalette } from './components/SearchPalette'
import { ALL_LESSONS, CHAPTERS, getChapter, getLessonById } from './data/chapters'
import { getExamById } from './data/exams'
import { ProgressProvider, THEME_LABELS, useProgress } from './lib/progress'
import { getChapterProgress } from './lib/stats'
import { archPath, useArchPathname, YEAR_HUB } from './paths'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const ChapterPage = lazy(() => import('./pages/ChapterPage'))
const LessonPage = lazy(() => import('./pages/LessonPage'))
const ExamsHubPage = lazy(() => import('./pages/ExamsHubPage'))
const PaperPage = lazy(() => import('./pages/PaperPage'))
const ExamSimulator = lazy(() => import('./pages/ExamSimulator'))
const LabsPage = lazy(() => import('./pages/LabsPage'))
const ReferenceHubPage = lazy(() => import('./pages/ReferenceHubPage'))
const NotFound = lazy(() => import('./pages/NotFound'))

const CHAPTER_SHORT_LABELS: Record<number, string> = {
  1: 'Perf & CPU',
  2: 'MIPS ISA',
  4: 'Pipeline',
  5: 'Memory',
}

function stripBackticks(value: string): string {
  return value.replace(/`/g, '')
}

function PageFallback() {
  return (
    <div
      className="card card-pad"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: '56px 24px',
        textAlign: 'center',
      }}
      role="status"
      aria-live="polite"
    >
      <Loader2
        size={28}
        style={{
          color: 'var(--accent)',
          animation: 'spin 1s linear infinite',
        }}
        aria-hidden
      />
      <strong>Loading page...</strong>
      <span className="muted" style={{ fontSize: 'var(--text-sm)' }}>
        CS331 · Computer Architecture Mastery Studio
      </span>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1))
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
        }
      }, 90)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])

  return null
}

interface BreadcrumbInfo {
  parent?: { label: string; to: string }
  current: string
}

function getBreadcrumb(pathname: string, search: string): BreadcrumbInfo {
  if (pathname === '/') return { current: 'Dashboard' }

  if (pathname.startsWith('/chapter/')) {
    const num = Number(pathname.split('/')[2])
    const ch = Number.isFinite(num) ? getChapter(num) : undefined
    return {
      current: ch ? `Chapter ${ch.number}: ${stripBackticks(ch.titleEn)}` : 'Chapter',
    }
  }

  if (pathname.startsWith('/lesson/')) {
    const id = pathname.split('/')[2] ?? ''
    const lesson = getLessonById(id)
    if (lesson) {
      return {
        parent: { label: `Chapter ${lesson.chapter}`, to: archPath(`/chapter/${lesson.chapter}`) },
        current: `Lesson ${String(lesson.order).padStart(2, '0')}: ${stripBackticks(lesson.titleEn)}`,
      }
    }
    return { current: 'Lesson' }
  }

  if (pathname === '/exams') {
    const params = new URLSearchParams(search)
    return {
      current: params.get('tab') === 'textbook' ? 'Textbook Exercises (P&H 5e)' : 'Past Exams & Textbook',
    }
  }

  if (pathname.startsWith('/exam/')) {
    const id = pathname.split('/')[2] ?? ''
    const exam = getExamById(id)
    return {
      parent: { label: 'Past Exams & Textbook', to: archPath('/exams') },
      current: exam ? (exam.kind === 'midterm' ? 'Midterm Nov 2026' : `Final ${exam.year}`) : 'Exam Paper',
    }
  }

  if (pathname === '/simulator') {
    return { current: 'Exam Simulator' }
  }

  if (pathname === '/labs') {
    const params = new URLSearchParams(search)
    const tab = params.get('tab')
    if (tab === 'pipeline') return { current: 'Datapath & Pipeline Lab' }
    if (tab === 'memory') return { current: 'Memory & Cache Locality Lab' }
    if (tab === 'perf') return { current: 'Performance & Amdahl Lab' }
    return { current: 'Interactive Labs' }
  }

  if (pathname === '/reference') {
    const params = new URLSearchParams(search)
    const tab = params.get('tab')
    if (tab === 'greencard') return { current: 'MIPS Green Card' }
    if (tab === 'mistakes') return { current: 'Mistake Notebook' }
    return { current: 'Reference & Mistakes' }
  }

  return { current: 'Page Not Found' }
}

function DataSourcesModal({ onClose }: { onClose: () => void }) {
  const { exportJson, importJson, resetAll } = useProgress()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [feedback, setFeedback] = useState<{ tone: 'ok' | 'bad'; text: string } | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  function handleExport() {
    const json = exportJson()
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const dateStamp = new Date().toISOString().slice(0, 10)
    link.href = url
    link.download = `cs331-arch-progress-${dateStamp}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    setFeedback({ tone: 'ok', text: 'Progress backup downloaded successfully (JSON file).' })
  }

  async function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const res = importJson(text)
      if (res.ok) {
        setFeedback({ tone: 'ok', text: 'Progress imported and restored successfully.' })
      } else {
        setFeedback({
          tone: 'bad',
          text: 'Invalid JSON backup file. Please choose a valid CS331 progress export.',
        })
      }
    } catch {
      setFeedback({ tone: 'bad', text: 'Could not read the selected file.' })
    } finally {
      e.target.value = ''
    }
  }

  function handleConfirmReset() {
    resetAll()
    setConfirmReset(false)
    setFeedback({ tone: 'ok', text: 'All progress has been reset to a clean slate.' })
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Data & Academic Sources"
      onClick={onClose}
    >
      <div
        className="modal-panel"
        style={{ maxWidth: 680 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="row between"
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--surface-2)',
          }}
        >
          <div className="row" style={{ gap: 10 }}>
            <Database size={19} color="var(--accent)" aria-hidden />
            <h3 style={{ fontSize: 'var(--text-lg)' }}>Data &amp; Academic Sources</h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            style={{ width: 34, height: 34 }}
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={17} aria-hidden />
          </button>
        </div>

        <div className="stack" style={{ padding: 20, overflowY: 'auto' }}>
          {/* Academic Sources */}
          <section className="stack-sm">
            <div className="row" style={{ gap: 8 }}>
              <GraduationCap size={18} color="var(--accent)" aria-hidden />
              <h4 style={{ fontSize: 16 }}>CS331 Official Academic Sources</h4>
            </div>

            <div className="card card-pad-sm stack-sm" style={{ background: 'var(--surface-2)' }}>
              <ul className="concept-points" style={{ gap: 8 }}>
                <li style={{ fontSize: 15 }}>
                  <strong>Patterson &amp; Hennessy 5th Ed:</strong>{' '}
                  <em>Computer Organization and Design (MIPS Edition), 5th Edition</em> — David A.
                  Patterson &amp; John L. Hennessy.
                </li>
                <li style={{ fontSize: 15 }}>
                  <strong>Nov 14, 2026 Midterm:</strong> Official CS331 Midterm Exam (Dr. Ahmed
                  Shawky Moussa — Faculty of Computers &amp; Artificial Intelligence, Cairo
                  University).
                </li>
                <li style={{ fontSize: 15 }}>
                  <strong>Past Finals (2009–2017):</strong> 6 official past final papers fully
                  solved step by step with explicit in-scope vs. out-of-scope filtering.
                </li>
              </ul>
            </div>

            <div className="callout tip" style={{ padding: '12px 16px' }}>
              <div className="callout-title" style={{ marginBottom: 4, fontSize: 15 }}>
                <AlertTriangle size={16} aria-hidden />
                <span>Confirmed Final Exam Scope</span>
              </div>
              <p style={{ fontSize: 14.5 }}>
                <strong>Confirmed Final Exam Scope:</strong> Ch 1 complete (§1.1–§1.11 &amp; §1.13);
                Ch 2 excl. <strong>§§2.8 (Procedures &amp; Stack)</strong> &amp;{' '}
                <strong>2.9 (Characters &amp; Strings)</strong>; Ch 3 excluded; Ch 4 complete up to{' '}
                <strong>§4.9</strong> (§4.1–§4.9 incl. Single-Cycle Control, Jump, Multicycle,
                Pipelined Control, Forwarding, Branch Prediction &amp; Exceptions); and Ch 5{' '}
                <strong>§5.1, §5.2 &amp; §5.14</strong> (Memory Hierarchy, Technologies, Loop
                Interchange &amp; Cache Blocking — §5.3 Direct-Mapped Cache pending next lecture).
              </p>
            </div>
          </section>

          {/* Local Progress Management */}
          <section className="stack-sm">
            <div className="row" style={{ gap: 8 }}>
              <Database size={18} color="var(--emerald)" aria-hidden />
              <h4 style={{ fontSize: 16 }}>Local Progress Backup &amp; Reset</h4>
            </div>
            <p className="muted" style={{ fontSize: 14.5 }}>
              All progress (completed lessons, quiz scores, active mistakes, and bookmarks) is
              stored locally in your browser. Export a JSON backup or restore it anytime.
            </p>

            <div className="row wrap" style={{ gap: 10 }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleExport}>
                <Download size={15} aria-hidden /> Export Progress (JSON)
              </button>

              <button
                type="button"
                className="btn btn-sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={15} aria-hidden /> Import JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                className="sr-only"
                onChange={handleImportFile}
                aria-label="Select JSON file to import progress"
              />

              {!confirmReset ? (
                <button
                  type="button"
                  className="btn btn-rose btn-sm"
                  onClick={() => setConfirmReset(true)}
                >
                  <Trash2 size={15} aria-hidden /> Reset Progress
                </button>
              ) : (
                <div className="row wrap" style={{ gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-rose btn-sm"
                    style={{ fontWeight: 700 }}
                    onClick={handleConfirmReset}
                  >
                    Confirm Permanent Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {feedback && (
              <div className={`feedback-box ${feedback.tone}`} style={{ marginTop: 4 }}>
                <div className="row" style={{ gap: 8 }}>
                  {feedback.tone === 'ok' ? (
                    <CheckCircle2 size={17} color="var(--emerald)" aria-hidden />
                  ) : (
                    <AlertTriangle size={17} color="var(--rose)" aria-hidden />
                  )}
                  <span style={{ fontSize: 14.5, fontWeight: 500 }}>{feedback.text}</span>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

/** Restore the <html> attributes and document title this subject changes when it unmounts. */
function useSubjectDocument() {
  useLayoutEffect(() => {
    const html = document.documentElement
    const previousLang = html.getAttribute('lang')
    const previousDir = html.getAttribute('dir')
    const previousColorScheme = html.style.colorScheme
    const previousTitle = document.title
    html.setAttribute('lang', 'en')
    html.setAttribute('dir', 'ltr')
    return () => {
      delete html.dataset.theme
      html.style.colorScheme = previousColorScheme
      if (previousLang === null) html.removeAttribute('lang')
      else html.setAttribute('lang', previousLang)
      if (previousDir === null) html.removeAttribute('dir')
      else html.setAttribute('dir', previousDir)
      document.title = previousTitle
    }
  }, [])
}

function ArchShell() {
  const { state, activeMistakesCount, isLessonComplete, toggleTheme } = useProgress()
  const location = useLocation()
  const pathname = useArchPathname()
  const routeKey = `${pathname}${location.search}`
  const [mobileOpenRoute, setMobileOpenRoute] = useState<string | null>(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [dataModalOpen, setDataModalOpen] = useState(false)

  const mobileOpen = mobileOpenRoute === routeKey
  const closeMobile = () => setMobileOpenRoute(null)
  const openMobile = () => setMobileOpenRoute(routeKey)

  const activeChapterNum = useMemo(() => {
    if (pathname.startsWith('/chapter/')) {
      const n = Number(pathname.split('/')[2])
      if (getChapter(n)) return n
    }
    if (pathname.startsWith('/lesson/')) {
      const l = getLessonById(pathname.split('/')[2] ?? '')
      if (l) return l.chapter
    }
    if (state.lastLessonId) {
      const l = getLessonById(state.lastLessonId)
      if (l) return l.chapter
    }
    return CHAPTERS[0]?.number ?? 1
  }, [pathname, state.lastLessonId])

  const activeChapter = getChapter(activeChapterNum) ?? CHAPTERS[0]
  const activeChapterProg = useMemo(
    () => (activeChapter ? getChapterProgress(activeChapter.number, state) : { completed: 0, total: 0, pct: 0 }),
    [activeChapter, state],
  )
  const currentThemeMeta = THEME_LABELS[state.theme]

  const breadcrumb = useMemo(
    () => getBreadcrumb(pathname, location.search),
    [pathname, location.search],
  )

  const completedLessonsCount = useMemo(
    () => ALL_LESSONS.filter((l) => isLessonComplete(l.id)).length,
    [isLessonComplete],
  )
  const totalPct =
    ALL_LESSONS.length > 0 ? Math.round((completedLessonsCount / ALL_LESSONS.length) * 100) : 0

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Global keyboard shortcuts: Ctrl+K / Cmd+K for search, Esc to close modals/drawer
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setDataModalOpen(false)
        setSearchOpen((prev) => !prev)
        return
      }
      if (e.key === 'Escape') {
        setSearchOpen(false)
        setDataModalOpen(false)
        setMobileOpenRoute(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className={`app-shell${sidebarCollapsed ? ' sidebar-collapsed' : ''}`}>
      {/* Mobile Sidebar Backdrop */}
      <div
        className={`mobile-overlay${mobileOpen ? ' open' : ''}`}
        onClick={closeMobile}
        aria-hidden={!mobileOpen}
      />

      {/* Left LTR Studio Sidebar (FCAI OS Atlas Style) */}
      <aside
        className={`sidebar${mobileOpen ? ' open' : ''}`}
        aria-label="CS331 Main Navigation"
      >
        {/* Brand Header */}
        <div className="sidebar-brand">
          <Link to={archPath('/')} className="row" style={{ flex: 1, minWidth: 0, gap: 11 }} onClick={closeMobile}>
            <div className="brand-mark" aria-hidden>
              CS331
            </div>
            <div className="brand-text" style={{ flex: 1, minWidth: 0 }}>
              <strong>Computer Architecture</strong>
              <span>Dr. Ahmed Shawky Moussa</span>
            </div>
          </Link>
          {mobileOpen && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ padding: 6 }}
              onClick={closeMobile}
              aria-label="Close navigation menu"
            >
              <X size={18} aria-hidden />
            </button>
          )}
        </div>

        {/* Compact Chapter Switcher Grid (CH 01 / CH 02 / CH 04) */}
        <nav className="sb-chapter-grid" aria-label="Switch chapter">
          {CHAPTERS.map((ch) => {
            const isActive = activeChapter?.number === ch.number
            return (
              <Link
                key={ch.number}
                to={archPath(`/chapter/${ch.number}`)}
                onClick={closeMobile}
                className={`sb-ch-tile${isActive ? ' active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                title={`Chapter ${ch.number}: ${stripBackticks(ch.titleEn)}`}
              >
                <span className="sb-ch-num">CH {String(ch.number).padStart(2, '0')}</span>
                <span className="sb-ch-title">
                  {CHAPTER_SHORT_LABELS[ch.number] ?? stripBackticks(ch.titleEn)}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* Active Chapter Progress Summary */}
        {activeChapter && (
          <div className="sb-chapter-meta">
            <Link
              to={archPath(`/chapter/${activeChapter.number}`)}
              onClick={closeMobile}
              className="sb-chapter-meta-title"
            >
              Chapter {activeChapter.number}: {stripBackticks(activeChapter.titleEn)}
            </Link>
            <div className="row between" style={{ fontSize: 12, color: 'var(--sidebar-muted)' }}>
              <span>Chapter progress</span>
              <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink)' }}>
                {activeChapterProg.completed}/{activeChapterProg.total}
              </strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${activeChapterProg.pct}%` }} />
            </div>
          </div>
        )}

        {/* Scrollable Nav */}
        <div className="sidebar-scroll">
          {/* Active Chapter Numbered Lesson List — Instant 1-Click Jumping */}
          {activeChapter && (
            <div>
              <div className="nav-group-label">Chapter {activeChapter.number} Lessons</div>
              <nav className="nav-list" aria-label="Active chapter lessons">
                {activeChapter.lessons.map((lesson) => {
                  const done = isLessonComplete(lesson.id)
                  const titleEn = stripBackticks(lesson.titleEn)
                  return (
                    <NavLink
                      key={lesson.id}
                      to={archPath(`/lesson/${lesson.id}`)}
                      onClick={closeMobile}
                      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                      title={titleEn}
                    >
                      <span className="sb-lesson-num">
                        {done ? (
                          <CheckCircle2 size={15} style={{ color: 'var(--emerald)' }} aria-hidden />
                        ) : (
                          String(lesson.order).padStart(2, '0')
                        )}
                      </span>
                      <span className="sb-lesson-label">{titleEn}</span>
                    </NavLink>
                  )
                })}
              </nav>
            </div>
          )}

          {/* Exam Preparation & Labs */}
          <div>
            <div className="nav-group-label">Exam Prep &amp; Labs</div>
            <nav className="nav-list" aria-label="Exam preparation and labs">
              <NavLink
                to={archPath('/')}
                end
                onClick={closeMobile}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <LayoutDashboard aria-hidden />
                <span>Dashboard</span>
              </NavLink>

              <NavLink
                to={archPath('/exams')}
                onClick={closeMobile}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <FileText aria-hidden />
                <span>Past Exams &amp; Textbook</span>
                <span className="nav-pill accent">2026 + 6</span>
              </NavLink>

              <NavLink
                to={archPath('/simulator')}
                onClick={closeMobile}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <Timer aria-hidden />
                <span>Exam Simulator</span>
              </NavLink>

              <NavLink
                to={archPath('/labs')}
                onClick={closeMobile}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <Cpu aria-hidden />
                <span>Interactive Labs</span>
              </NavLink>

              <NavLink
                to={archPath('/reference')}
                onClick={closeMobile}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <NotebookPen aria-hidden />
                <span>Reference &amp; Mistakes</span>
                {activeMistakesCount > 0 && (
                  <span className="nav-pill rose">{activeMistakesCount}</span>
                )}
              </NavLink>
            </nav>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-progress-box">
            <div className="sidebar-progress-head">
              <span>Overall progress</span>
              <strong>
                {completedLessonsCount}/{ALL_LESSONS.length} ({totalPct}%)
              </strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${totalPct}%` }} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              closeMobile()
              setDataModalOpen(true)
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              width: '100%',
              padding: '8px 12px',
              borderRadius: 10,
              border: '1px solid var(--sidebar-border)',
              background: 'transparent',
              color: 'var(--sidebar-muted)',
              fontSize: 13.5,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            <Database size={15} aria-hidden />
            <span>Data &amp; Sources</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="main-wrap">
        <header className="topbar">
          <div className="topbar-start">
            <button
              type="button"
              className="menu-btn"
              onClick={openMobile}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={20} aria-hidden />
            </button>

            <button
              type="button"
              className="icon-btn collapse-btn"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? <PanelLeftOpen size={18} aria-hidden /> : <PanelLeftClose size={18} aria-hidden />}
            </button>

            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to={YEAR_HUB} title="All 3rd-year subjects">3rd Year</Link>
              <ChevronRight size={14} aria-hidden />
              <Link to={archPath('/')}>CS331</Link>
              <ChevronRight size={14} aria-hidden />
              {breadcrumb.parent && (
                <>
                  <Link to={breadcrumb.parent.to}>{breadcrumb.parent.label}</Link>
                  <ChevronRight size={14} aria-hidden />
                </>
              )}
              <span className="current">{breadcrumb.current}</span>
            </nav>
          </div>

          <div className="topbar-actions">
            <Link
              to="/"
              className="icon-btn"
              aria-label="Go to website home page"
              title="Website home page"
            >
              <Home size={16} aria-hidden />
            </Link>

            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search lessons, exams, formulas"
            >
              <span className="row" style={{ gap: 8 }}>
                <Search size={15} aria-hidden />
                <span className="search-label">Search lessons, exams, formulas...</span>
              </span>
              <span className="kbd">Ctrl+K</span>
            </button>

            <button
              type="button"
              className="theme-pill-btn"
              onClick={toggleTheme}
              aria-label={`Switch theme — current: ${currentThemeMeta.labelEn}`}
              title={`Current theme: ${currentThemeMeta.labelEn} — click to switch across 5 eye-comfort themes`}
            >
              <span
                className="theme-swatch-dot"
                style={{ background: currentThemeMeta.swatch, color: currentThemeMeta.swatch }}
                aria-hidden
              />
              <Palette size={15} aria-hidden />
              <span className="theme-label">{currentThemeMeta.labelEn}</span>
            </button>

            <Link to={archPath('/simulator?mode=final')} className="btn btn-primary btn-sm topbar-cta">
              <Flame size={15} aria-hidden />
              <span className="topbar-cta-full">Final Mock</span>
              <span className="topbar-cta-short">Mock</span>
            </Link>
          </div>
        </header>

        <main className="page-content" id="main-content">
          <ScrollManager />
          <ErrorBoundary>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route index element={<Dashboard />} />
                <Route path="chapter/:num" element={<ChapterPage />} />
                <Route path="lesson/:id" element={<LessonPage />} />
                <Route path="exams" element={<ExamsHubPage />} />
                <Route path="exam/:id" element={<PaperPage />} />
                <Route path="simulator" element={<ExamSimulator />} />
                <Route path="labs" element={<LabsPage />} />
                <Route path="reference" element={<ReferenceHubPage />} />

                {/* Friendly Shortcut & Legacy Redirects */}
                <Route path="formulas" element={<Navigate to={archPath('/reference?tab=formulas')} replace />} />
                <Route path="mistakes" element={<Navigate to={archPath('/reference?tab=mistakes')} replace />} />
                <Route path="mips-lab" element={<Navigate to={archPath('/labs?tab=mips')} replace />} />
                <Route path="perf-lab" element={<Navigate to={archPath('/labs?tab=perf')} replace />} />
                <Route path="performance-lab" element={<Navigate to={archPath('/labs?tab=perf')} replace />} />
                <Route path="pipeline-lab" element={<Navigate to={archPath('/labs?tab=pipeline')} replace />} />
                <Route path="past-exams" element={<Navigate to={archPath('/exams')} replace />} />
                <Route path="question-bank" element={<Navigate to={archPath('/exams?tab=textbook')} replace />} />
                <Route path="exam-simulator" element={<Navigate to={archPath('/simulator')} replace />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>

        <footer className="app-footer">
          <div>
            <strong>CS331 · Computer Architecture &amp; Organization</strong> — Final Scope: Ch 1 ·
            Ch 2 (excl. §§2.8–2.9) · Ch 4 (§4.1–§4.9) · Ch 5 (§5.1, §5.2 &amp; §5.14)
          </div>
          <div className="footer-links">
            <Link to={archPath('/exams')}>Past Exams</Link>
            <Link to={archPath('/reference?tab=formulas')}>Formula Sheet</Link>
            <Link to={archPath('/reference?tab=greencard')}>MIPS Green Card</Link>
            <button type="button" onClick={() => setDataModalOpen(true)}>
              Data &amp; Sources
            </button>
          </div>
        </footer>
      </div>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      {dataModalOpen && <DataSourcesModal onClose={() => setDataModalOpen(false)} />}
    </div>
  )
}

/** Computer Architecture & Organization (3rd year, CS331). The site router mounts it at `/3rd-year/arch/*`. */
export default function ArchApp() {
  useSubjectDocument()

  return (
    <>
      <style data-subject="arch">{subjectCss}</style>
      <ErrorBoundary>
        <ProgressProvider>
          <ArchShell />
        </ProgressProvider>
      </ErrorBoundary>
    </>
  )
}
