import { useEffect, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import {
  Activity,
  Binary,
  Clock,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Layers,
  Sliders,
  Sparkles,
} from 'lucide-react'
import { DRILLS } from '../data/drills'
import {
  BranchPredictorSim,
  ControlWordLab,
  InteractiveDatapath,
  PipelineTimingLab,
  SingleVsPipelinedCompare,
} from '../components/Ch4Visuals'
import { CacheLocalityLab } from '../components/Ch5Visuals'
import MipsLab from './MipsLab'
import PerformanceLab from './PerformanceLab'

type LabTab = 'mips' | 'pipeline' | 'memory' | 'perf'
type PipelineSubTab = 'datapath' | 'control' | 'timing' | 'compare' | 'predictor'

interface LabsLocationState {
  tab?: LabTab
  code?: string
  tool?: PipelineSubTab
}

function parseTabParam(raw: string | null): LabTab | null {
  if (raw === 'mips' || raw === 'pipeline' || raw === 'memory' || raw === 'perf') return raw
  return null
}

function parsePipelineToolParam(raw: string | null): PipelineSubTab | null {
  if (
    raw === 'datapath' ||
    raw === 'control' ||
    raw === 'timing' ||
    raw === 'compare' ||
    raw === 'predictor'
  ) {
    return raw
  }
  return null
}

function DatapathPipelineWorkbench({ initialTool }: { initialTool?: PipelineSubTab }) {
  const [subTab, setSubTab] = useState<PipelineSubTab>(initialTool ?? 'datapath')

  useEffect(() => {
    if (initialTool) {
      setSubTab(initialTool)
    }
  }, [initialTool])

  return (
    <div className="stack">
      <div
        className="tab-bar"
        role="tablist"
        aria-label="Chapter 4 Datapath and Pipeline interactive visualizers"
      >
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'datapath'}
          className={`tab-btn${subTab === 'datapath' ? ' active' : ''}`}
          onClick={() => setSubTab('datapath')}
        >
          <Cpu size={16} aria-hidden />
          Datapath Tracer (§4.1 &amp; §4.3)
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'control'}
          className={`tab-btn${subTab === 'control' ? ' active' : ''}`}
          onClick={() => setSubTab('control')}
        >
          <Sliders size={16} aria-hidden />
          Control Word Decoder (§4.4)
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'timing'}
          className={`tab-btn${subTab === 'timing' ? ' active' : ''}`}
          onClick={() => setSubTab('timing')}
        >
          <Layers size={16} aria-hidden />
          Forwarding &amp; Stalls (§4.7)
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'compare'}
          className={`tab-btn${subTab === 'compare' ? ' active' : ''}`}
          onClick={() => setSubTab('compare')}
        >
          <Clock size={16} aria-hidden />
          Single vs. Pipelined (§4.5)
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'predictor'}
          className={`tab-btn${subTab === 'predictor' ? ' active' : ''}`}
          onClick={() => setSubTab('predictor')}
        >
          <GitBranch size={16} aria-hidden />
          1-Bit vs 2-Bit Predictor (§4.8)
        </button>
      </div>

      <div role="tabpanel">
        {subTab === 'datapath' && <InteractiveDatapath />}
        {subTab === 'control' && <ControlWordLab />}
        {subTab === 'timing' && <PipelineTimingLab />}
        {subTab === 'compare' && <SingleVsPipelinedCompare />}
        {subTab === 'predictor' && <BranchPredictorSim />}
      </div>
    </div>
  )
}

export default function LabsPage() {
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const locState = location.state as LabsLocationState | null

  const initialTab: LabTab = locState?.code
    ? 'mips'
    : locState?.tab ?? parseTabParam(searchParams.get('tab')) ?? 'mips'

  const initialTool: PipelineSubTab | undefined =
    locState?.tool ?? parsePipelineToolParam(searchParams.get('tool')) ?? undefined

  const [activeTab, setActiveTab] = useState<LabTab>(initialTab)
  const [injectedCode, setInjectedCode] = useState<string | undefined>(locState?.code)

  // Sync incoming navigation state (e.g. "Try in MIPS Lab" from CodeBlock)
  useEffect(() => {
    if (locState?.code) {
      setActiveTab('mips')
      setInjectedCode(locState.code)
      if (searchParams.get('tab') !== 'mips') {
        setSearchParams({ tab: 'mips' }, { replace: true })
      }
      return
    }
    if (locState?.tab && locState.tab !== activeTab) {
      setActiveTab(locState.tab)
      if (searchParams.get('tab') !== locState.tab) {
        setSearchParams({ tab: locState.tab }, { replace: true })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key, locState?.code, locState?.tab])

  // Sync URL query param (?tab=mips|pipeline|perf)
  useEffect(() => {
    const paramTab = parseTabParam(searchParams.get('tab'))
    if (paramTab && paramTab !== activeTab && !locState?.code) {
      setActiveTab(paramTab)
    }
  }, [searchParams, activeTab, locState?.code])

  useEffect(() => {
    const titleMap: Record<LabTab, string> = {
      mips: 'MIPS Simulator & Codec · CS331 Labs',
      pipeline: 'Datapath, Control & Pipeline Lab · CS331 Labs',
      memory: 'Memory & Cache Locality Lab · CS331 Labs',
      perf: 'Performance & Amdahl Lab · CS331 Labs',
    }
    document.title = titleMap[activeTab]
  }, [activeTab])

  function handleSelectTab(nextTab: LabTab) {
    setActiveTab(nextTab)
    setSearchParams({ tab: nextTab }, { replace: true })
  }

  return (
    <div className="stack">
      {/* Workbench Hero Header */}
      <section className="hero-banner">
        <div className="row between wrap" style={{ gap: 20, alignItems: 'flex-start' }}>
          <div className="stack-sm" style={{ flex: '1 1 460px' }}>
            <span className="badge blue" style={{ alignSelf: 'flex-start' }}>
              <Sparkles size={14} aria-hidden />
              CS331 Interactive Labs
            </span>
            <h1 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.2rem)' }}>
              MIPS Simulator, Ch 4 Datapath/Control/Pipeline &amp; Ch 5 Cache Locality Workbench
            </h1>
            <p>
              Step through MIPS R2000 programs, test multicore{' '}
              <strong>ll / sc</strong> contention, encode &amp; decode 32-bit R/I/J Machine Code,
              trace the <strong>Chapter 4 Datapath, 9-Bit Control Word (`290`), 5-Stage Pipeline,
              Forwarding &amp; 2-Bit Branch Prediction (§4.1–§4.9)</strong>, run the{' '}
              <strong>Chapter 5 Egg-Carton Cache &amp; Matrix Blocking Simulator (§5.1–§5.14)</strong>,
              and drill performance equations &amp; graded calculations.
            </p>
          </div>

          <div
            className="grid-2"
            style={{
              gap: 10,
              minWidth: 'min(260px, 100%)',
              flex: '0 1 340px',
            }}
          >
            <div className="hero-stat-pill">
              <span className="val">5</span>
              <span className="lbl">Ch 4 Visualizers</span>
            </div>
            <div className="hero-stat-pill">
              <span className="val">3</span>
              <span className="lbl">Ch 5 Cache Labs</span>
            </div>
            <div className="hero-stat-pill">
              <span className="val">32-bit</span>
              <span className="lbl">R/I/J Codec</span>
            </div>
            <div className="hero-stat-pill">
              <span className="val">{DRILLS.length}</span>
              <span className="lbl">Graded Drills</span>
            </div>
          </div>
        </div>
      </section>

      {/* Four Interactive Lab Workbench Switcher Cards (2x2 Grid) */}
      <div
        className="grid-2"
        role="tablist"
        aria-label="Select interactive lab workbench"
        style={{ gap: 14 }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'mips'}
          onClick={() => handleSelectTab('mips')}
          className="card card-pad-sm card-interactive"
          style={{
            textAlign: 'start',
            cursor: 'pointer',
            borderWidth: 2,
            borderColor: activeTab === 'mips' ? 'var(--accent)' : 'var(--border)',
            background: activeTab === 'mips' ? 'var(--accent-soft)' : 'var(--surface)',
            boxShadow: activeTab === 'mips' ? 'var(--shadow)' : 'var(--shadow-sm)',
          }}
        >
          <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
                background: activeTab === 'mips' ? 'var(--accent)' : 'var(--surface-2)',
                color: activeTab === 'mips' ? 'var(--surface)' : 'var(--accent)',
                border: activeTab === 'mips' ? 'none' : '1px solid var(--border)',
              }}
            >
              <Cpu size={21} aria-hidden />
            </div>
            <div className="stack-sm" style={{ gap: 4, minWidth: 0 }}>
              <div className="row wrap" style={{ gap: 7 }}>
                <strong style={{ fontSize: 16.5, color: 'var(--ink)' }}>
                  MIPS Simulator &amp; Codec
                </strong>
                <span className={`badge ${activeTab === 'mips' ? 'blue' : ''}`}>
                  <Binary size={12} aria-hidden />
                  Ch 2 · Simulator + Codec
                </span>
              </div>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>
                Step-through R2000 simulator, atomic ll/sc contention lab, full-program Machine Code
                encoder, 32-bit Hex/Binary decoder, and addressing calculators.
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'pipeline'}
          onClick={() => handleSelectTab('pipeline')}
          className="card card-pad-sm card-interactive"
          style={{
            textAlign: 'start',
            cursor: 'pointer',
            borderWidth: 2,
            borderColor: activeTab === 'pipeline' ? 'var(--violet)' : 'var(--border)',
            background: activeTab === 'pipeline' ? 'var(--violet-soft)' : 'var(--surface)',
            boxShadow: activeTab === 'pipeline' ? 'var(--shadow)' : 'var(--shadow-sm)',
          }}
        >
          <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
                background: activeTab === 'pipeline' ? 'var(--violet)' : 'var(--surface-2)',
                color: activeTab === 'pipeline' ? 'var(--surface)' : 'var(--violet)',
                border: activeTab === 'pipeline' ? 'none' : '1px solid var(--border)',
              }}
            >
              <Layers size={21} aria-hidden />
            </div>
            <div className="stack-sm" style={{ gap: 4, minWidth: 0 }}>
              <div className="row wrap" style={{ gap: 7 }}>
                <strong style={{ fontSize: 16.5, color: 'var(--ink)' }}>
                  Datapath, Control &amp; Pipeline Lab (Ch 4)
                </strong>
                <span className={`badge ${activeTab === 'pipeline' ? 'violet' : ''}`}>
                  <Activity size={12} aria-hidden />
                  5 Interactive Visualizers
                </span>
              </div>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>
                Datapath tracer (§4.3), 9-bit Control Word decoder (§4.4), forwarding &amp; stalls
                (§4.7), speedup (§4.5), and 1-bit vs 2-bit Branch Predictor (§4.8).
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'memory'}
          onClick={() => handleSelectTab('memory')}
          className="card card-pad-sm card-interactive"
          style={{
            textAlign: 'start',
            cursor: 'pointer',
            borderWidth: 2,
            borderColor: activeTab === 'memory' ? 'var(--amber)' : 'var(--border)',
            background: activeTab === 'memory' ? 'var(--amber-soft)' : 'var(--surface)',
            boxShadow: activeTab === 'memory' ? 'var(--shadow)' : 'var(--shadow-sm)',
          }}
        >
          <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
                background: activeTab === 'memory' ? 'var(--amber)' : 'var(--surface-2)',
                color: activeTab === 'memory' ? '#0b1120' : 'var(--amber)',
                border: activeTab === 'memory' ? 'none' : '1px solid var(--border)',
              }}
            >
              <Database size={21} aria-hidden />
            </div>
            <div className="stack-sm" style={{ gap: 4, minWidth: 0 }}>
              <div className="row wrap" style={{ gap: 7 }}>
                <strong style={{ fontSize: 16.5, color: 'var(--ink)' }}>
                  Memory &amp; Cache Locality Lab (Ch 5)
                </strong>
                <span className={`badge ${activeTab === 'memory' ? 'amber' : ''}`}>
                  Ch 5 · §5.1, §5.2 &amp; §5.14
                </span>
              </div>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>
                Egg-Carton Row-Major vs. Column-Major cache simulator, Loop Interchange &amp; Cache
                Blocking (`B=32`) L1 working-set tuner, and AMAT Effective Access Time calculator.
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'perf'}
          onClick={() => handleSelectTab('perf')}
          className="card card-pad-sm card-interactive"
          style={{
            textAlign: 'start',
            cursor: 'pointer',
            borderWidth: 2,
            borderColor: activeTab === 'perf' ? 'var(--emerald)' : 'var(--border)',
            background: activeTab === 'perf' ? 'var(--emerald-soft)' : 'var(--surface)',
            boxShadow: activeTab === 'perf' ? 'var(--shadow)' : 'var(--shadow-sm)',
          }}
        >
          <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
                background: activeTab === 'perf' ? 'var(--emerald)' : 'var(--surface-2)',
                color: activeTab === 'perf' ? 'var(--surface)' : 'var(--emerald)',
                border: activeTab === 'perf' ? 'none' : '1px solid var(--border)',
              }}
            >
              <Gauge size={21} aria-hidden />
            </div>
            <div className="stack-sm" style={{ gap: 4, minWidth: 0 }}>
              <div className="row wrap" style={{ gap: 7 }}>
                <strong style={{ fontSize: 16.5, color: 'var(--ink)' }}>
                  Performance, Amdahl &amp; Drills
                </strong>
                <span className={`badge ${activeTab === 'perf' ? 'emerald' : ''}`}>
                  Ch 1 &amp; Ch 4 · {DRILLS.length} Drills
                </span>
              </div>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>
                CPU performance equation &amp; IC↓ / CPI↑ paradox, 3-CPU comparison, Amdahl&apos;s
                Law curve, Power Wall &amp; Wafer Yield, and {DRILLS.length} smart-graded drills.
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Active Lab View */}
      <div role="tabpanel">
        {activeTab === 'mips' && <MipsLab initialCode={injectedCode} />}
        {activeTab === 'pipeline' && <DatapathPipelineWorkbench initialTool={initialTool} />}
        {activeTab === 'memory' && <CacheLocalityLab />}
        {activeTab === 'perf' && <PerformanceLab />}
      </div>
    </div>
  )
}
