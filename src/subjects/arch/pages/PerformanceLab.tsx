import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Cpu,
  Flame,
  Gauge,
  Percent,
  RotateCcw,
  Sliders,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react'
import { DRILLS } from '../data/drills'
import { gradeNumeric, type NumericGradeResult } from '../lib/grade'
import { useProgress } from '../lib/progress'
import { TOPIC_LABEL, TOPIC_MAP, type Drill } from '../types'
import { BiDiText } from '../components/BiDiText'
import { TeX } from '../components/Math'
import { WorkedSolution } from '../components/WorkedSolution'

type PerfTab = 'equation' | 'compare' | 'amdahl' | 'power-yield' | 'drills'

function fmt(val: number, maxDigits = 3): string {
  if (!Number.isFinite(val)) return '—'
  return val.toLocaleString('en-US', {
    maximumFractionDigits: maxDigits,
    minimumFractionDigits: 0,
  })
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val))
}

/* ==================== TAB 1: PERFORMANCE EQUATION + 2026 PARADOX ==================== */

function EquationAndParadoxTab() {
  // Basic CPU Performance Equation controls
  const [icG, setIcG] = useState(5)
  const [cpi, setCpi] = useState(1.5)
  const [freqGhz, setFreqGhz] = useState(2.0)

  const totalCyclesG = icG * cpi
  const execTime = freqGhz > 0 ? totalCyclesG / freqGhz : 0
  const ipsG = cpi > 0 ? freqGhz / cpi : 0
  const mipsRating = ipsG * 1000 // f(GHz) / CPI * 10^9 / 10^6 = (f / CPI) * 1000

  // Nov 2026 Q4 Paradox Explorer: IC↓ vs CPI↑
  const [oldTime, setOldTime] = useState(20)
  const [icChangePct, setIcChangePct] = useState(-40)
  const [newTime, setNewTime] = useState(16.8)

  const icRatio = Math.max(0.05, 1 + icChangePct / 100)
  const expectedTimeIfCpiConst = oldTime * icRatio
  const actualTimeRatio = oldTime > 0 ? newTime / oldTime : 0
  const cpiRatio = icRatio > 0 ? actualTimeRatio / icRatio : 0
  const cpiChangePct = (cpiRatio - 1) * 100
  const timeSavedPct = (1 - actualTimeRatio) * 100
  const barMax = Math.max(oldTime, expectedTimeIfCpiConst, newTime, 1)

  return (
    <div className="stack">
      {/* Card 1: Core CPU Performance Equation */}
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>
              CPU Performance Equation
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Adjust Instruction Count (IC), average CPI, and Clock Rate (f) to observe instant
              changes in Execution Time, IPS, and MIPS rating.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() => {
              setIcG(5)
              setCpi(1.5)
              setFreqGhz(2.0)
            }}
          >
            <RotateCcw size={14} aria-hidden />
            Reset Defaults
          </button>
        </div>

        <div className="formula-math-area" style={{ borderRadius: 12, border: '1px solid var(--border)' }}>
          <TeX display>
            {'T_{\\text{CPU}} = \\frac{IC \\times CPI}{f}, \\qquad \\text{IPS} = \\frac{f}{CPI}, \\qquad \\text{MIPS} = \\frac{f}{CPI \\times 10^6}'}
          </TeX>
        </div>

        <div className="grid-3" style={{ gap: 14 }}>
          <div className="card-pad-sm" style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <label htmlFor="perf-ic" style={{ fontSize: 14, fontWeight: 600 }}>
                Instruction Count IC (×10⁹)
              </label>
              <input
                id="perf-ic"
                type="number"
                step="0.5"
                min="0.1"
                max="100"
                className="input-field"
                dir="ltr"
                style={{ width: 84, padding: '4px 8px', fontFamily: 'var(--font-mono)', textAlign: 'center' }}
                value={icG}
                onChange={(e) => setIcG(Math.max(0.1, Number(e.target.value) || 0.1))}
              />
            </div>
            <input
              type="range"
              min={0.5}
              max={30}
              step={0.5}
              value={clamp(icG, 0.5, 30)}
              onChange={(e) => setIcG(Number(e.target.value))}
              style={{ width: '100%' }}
              aria-label="Instruction count in billions"
            />
          </div>

          <div className="card-pad-sm" style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <label htmlFor="perf-cpi" style={{ fontSize: 14, fontWeight: 600 }}>
                Average CPI (cycles/instr)
              </label>
              <input
                id="perf-cpi"
                type="number"
                step="0.1"
                min="0.2"
                max="20"
                className="input-field"
                dir="ltr"
                style={{ width: 84, padding: '4px 8px', fontFamily: 'var(--font-mono)', textAlign: 'center' }}
                value={cpi}
                onChange={(e) => setCpi(Math.max(0.2, Number(e.target.value) || 0.2))}
              />
            </div>
            <input
              type="range"
              min={0.5}
              max={6}
              step={0.1}
              value={clamp(cpi, 0.5, 6)}
              onChange={(e) => setCpi(Number(e.target.value))}
              style={{ width: '100%' }}
              aria-label="Average CPI"
            />
          </div>

          <div className="card-pad-sm" style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <label htmlFor="perf-freq" style={{ fontSize: 14, fontWeight: 600 }}>
                Clock Rate f (GHz)
              </label>
              <input
                id="perf-freq"
                type="number"
                step="0.1"
                min="0.1"
                max="20"
                className="input-field"
                dir="ltr"
                style={{ width: 84, padding: '4px 8px', fontFamily: 'var(--font-mono)', textAlign: 'center' }}
                value={freqGhz}
                onChange={(e) => setFreqGhz(Math.max(0.1, Number(e.target.value) || 0.1))}
              />
            </div>
            <input
              type="range"
              min={0.5}
              max={6}
              step={0.1}
              value={clamp(freqGhz, 0.5, 6)}
              onChange={(e) => setFreqGhz(Number(e.target.value))}
              style={{ width: '100%' }}
              aria-label="Clock rate in GHz"
            />
          </div>
        </div>

        <div className="grid-4">
          <div className="stat-card">
            <span className="stat-lbl">Execution Time</span>
            <span className="stat-val" style={{ color: 'var(--accent)' }}>
              {fmt(execTime, 3)} s
            </span>
            <span className="stat-sub">Lower is always faster</span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Total Clock Cycles</span>
            <span className="stat-val">{fmt(totalCyclesG, 2)} G</span>
            <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
              {fmt(totalCyclesG, 2)} × 10⁹ cycles
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Instruction Rate (IPS)</span>
            <span className="stat-val" style={{ color: 'var(--emerald)' }}>
              {fmt(ipsG, 3)} G
            </span>
            <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
              {fmt(ipsG, 3)} × 10⁹ instr/s
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">MIPS Rating (÷ 10⁶)</span>
            <span className="stat-val" style={{ color: 'var(--violet)' }}>
              {fmt(mipsRating, 1)}
            </span>
            <span className="stat-sub">Million instr/s (not 10⁹!)</span>
          </div>
        </div>
      </section>

      {/* Card 2: Nov 2026 Q4 Paradox Explorer */}
      <section
        className="card card-pad stack-sm"
        style={{ borderColor: 'var(--violet-border)', borderWidth: 1.5 }}
      >
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <div className="row wrap" style={{ gap: 8, marginBottom: 4 }}>
              <span className="badge violet">Nov 2026 Midterm · Q4</span>
              <span className="badge amber">IC↓ vs CPI↑ Paradox</span>
            </div>
            <h3 style={{ fontSize: 18 }}>
              Nov 2026 Midterm Paradox Explorer (IC↓ vs CPI↑)
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Why did reducing Instruction Count by 40% cut runtime by only 16% on the same machine?
              Compute the exact resulting CPI increase step by step.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setOldTime(20)
              setIcChangePct(-40)
              setNewTime(16.8)
            }}
          >
            <RotateCcw size={14} aria-hidden />
            Restore Nov 2026 Values
          </button>
        </div>

        <div className="grid-3" style={{ gap: 14 }}>
          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>Original Time T_old (s)</span>
            <input
              type="number"
              step="0.5"
              min="0.5"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={oldTime}
              onChange={(e) => setOldTime(Math.max(0.5, Number(e.target.value) || 0.5))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>
              IC Change (% — negative for reduction)
            </span>
            <input
              type="number"
              step="5"
              min="-90"
              max="200"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={icChangePct}
              onChange={(e) => setIcChangePct(clamp(Number(e.target.value) || 0, -90, 200))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>Actual New Time T_new (s)</span>
            <input
              type="number"
              step="0.2"
              min="0.1"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={newTime}
              onChange={(e) => setNewTime(Math.max(0.1, Number(e.target.value) || 0.1))}
            />
          </label>
        </div>

        <div className="grid-4">
          <div className="stat-card">
            <span className="stat-lbl">Expected Time</span>
            <span className="stat-val" style={{ color: 'var(--emerald)' }}>
              {fmt(expectedTimeIfCpiConst, 2)} s
            </span>
            <span className="stat-sub">
              If CPI constant: {fmt(oldTime, 2)} × {fmt(icRatio, 2)}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Actual Time Ratio (T_new/T_old)</span>
            <span className="stat-val">{fmt(actualTimeRatio, 3)}×</span>
            <span className="stat-sub">
              {timeSavedPct >= 0
                ? `Actual time saved: ${fmt(timeSavedPct, 1)}%`
                : `Actual slowdown: +${fmt(-timeSavedPct, 1)}%`}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">CPI Ratio</span>
            <span className="stat-val" style={{ color: 'var(--amber)' }}>
              {fmt(cpiRatio, 3)}×
            </span>
            <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
              {fmt(actualTimeRatio, 3)} / {fmt(icRatio, 2)}
            </span>
          </div>
          <div
            className="stat-card"
            style={{
              background: cpiChangePct > 0 ? 'var(--rose-soft)' : 'var(--emerald-soft)',
              borderColor: cpiChangePct > 0 ? 'var(--rose-border)' : 'var(--emerald-border)',
            }}
          >
            <span className="stat-lbl">CPI Increase %</span>
            <span
              className="stat-val"
              style={{ color: cpiChangePct > 0 ? 'var(--rose)' : 'var(--emerald)' }}
            >
              {cpiChangePct >= 0 ? `+${fmt(cpiChangePct, 1)}%` : `${fmt(cpiChangePct, 1)}%`}
            </span>
            <span className="stat-sub">
              {cpiChangePct > 0 ? 'Average CPI rose!' : 'Average CPI improved'}
            </span>
          </div>
        </div>

        {/* Visual Comparison Bars */}
        <div
          className="card-pad-sm stack-sm"
          style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}
        >
          <strong style={{ fontSize: 15 }}>Visual Runtime Comparison</strong>
          {[
            {
              label: `1. Original Runtime (T_old = ${fmt(oldTime, 2)} s)`,
              val: oldTime,
              color: 'var(--accent)',
              note: '100% (Baseline)',
            },
            {
              label: `2. Expected Time if CPI Constant (${fmt(expectedTimeIfCpiConst, 2)} s)`,
              val: expectedTimeIfCpiConst,
              color: 'var(--emerald)',
              note: `${fmt(icRatio * 100, 1)}% — IC change alone`,
            },
            {
              label: `3. Actual New Time (${fmt(newTime, 2)} s)`,
              val: newTime,
              color: cpiChangePct > 0 ? 'var(--rose)' : 'var(--violet)',
              note: `${fmt(actualTimeRatio * 100, 1)}% — gap explained by CPI Ratio = ${fmt(cpiRatio, 2)}×`,
            },
          ].map((row) => (
            <div key={row.label} className="stack-sm" style={{ gap: 4 }}>
              <div className="row between wrap" style={{ fontSize: 14 }}>
                <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{row.label}</span>
                <span className="muted" style={{ fontSize: 13.5 }}>
                  {row.note}
                </span>
              </div>
              <div className="progress-track light" style={{ height: 12 }}>
                <div
                  style={{
                    width: `${clamp((row.val / barMax) * 100, 2, 100)}%`,
                    height: '100%',
                    background: row.color,
                    borderRadius: 999,
                    transition: 'width 0.25s ease',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="formula-math-area" style={{ borderRadius: 12, border: '1px solid var(--border)' }}>
          <TeX display>
            {`\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{IC_{\\text{new}}}{IC_{\\text{old}}} \\times \\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}} \\implies \\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}} = \\frac{${fmt(newTime, 2)} / ${fmt(oldTime, 2)}}{${fmt(icRatio, 2)}} = \\frac{${fmt(actualTimeRatio, 4)}}{${fmt(icRatio, 2)}} = ${fmt(cpiRatio, 3)} \\implies \\Delta CPI = ${cpiChangePct >= 0 ? '+' : ''}${fmt(cpiChangePct, 1)}\\%`}
          </TeX>
        </div>

        <div className="callout trap" style={{ padding: '12px 16px' }}>
          <div className="callout-title" style={{ marginBottom: 4 }}>
            <AlertTriangle size={16} aria-hidden />
            <span>Trap Alert: Never Subtract Percentages!</span>
          </div>
          <p style={{ fontSize: 14.5 }}>
            <code className="code-inline">IC</code> and <code className="code-inline">CPI</code>{' '}
            combine <strong>multiplicatively</strong>, not additively: never compute{' '}
            <code className="code-inline">40% − 16% = 24%</code>! Always divide the ratios:{' '}
            <code className="code-inline">0.84 / 0.60 = 1.40</code> → <strong>+40%</strong> increase
            in CPI.
          </p>
        </div>
      </section>
    </div>
  )
}

/* ==================== TAB 2: 3-PROCESSOR COMPARISON (2017 Q3) ==================== */

interface ProcInput {
  id: string
  clockGhz: number
  cpi: number
}

const DEFAULT_2017_PROCS: ProcInput[] = [
  { id: 'P1', clockGhz: 3.0, cpi: 1.5 },
  { id: 'P2', clockGhz: 2.5, cpi: 1.0 },
  { id: 'P3', clockGhz: 4.0, cpi: 2.2 },
]

function CompareProcessorsTab() {
  const [procs, setProcs] = useState<ProcInput[]>(DEFAULT_2017_PROCS)
  const [runSec, setRunSec] = useState(10)
  const [timeRedPct, setTimeRedPct] = useState(30)
  const [cpiIncPct, setCpiIncPct] = useState(20)

  const computed = useMemo(() => {
    const mult = (1 + cpiIncPct / 100) / Math.max(0.05, 1 - timeRedPct / 100)
    const rows = procs.map((p) => {
      const ipsG = p.cpi > 0 ? p.clockGhz / p.cpi : 0
      const cyclesG = p.clockGhz * runSec
      const instrG = p.cpi > 0 ? cyclesG / p.cpi : 0
      const reqClock = p.clockGhz * mult
      return { ...p, ipsG, cyclesG, instrG, reqClock }
    })
    const sortedIps = [...rows].sort((a, b) => b.ipsG - a.ipsG)
    const rankMap = new Map<string, number>()
    sortedIps.forEach((r, idx) => rankMap.set(r.id, idx + 1))
    const maxIps = Math.max(...rows.map((r) => r.ipsG), 0.1)
    return { rows, rankMap, maxIps, mult, fastest: sortedIps[0], slowest: sortedIps[sortedIps.length - 1] }
  }, [procs, runSec, timeRedPct, cpiIncPct])

  function updateProc(index: number, field: 'clockGhz' | 'cpi', val: number) {
    setProcs((prev) =>
      prev.map((p, i) => (i === index ? { ...p, [field]: Math.max(0.1, val) } : p)),
    )
  }

  return (
    <div className="stack">
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <div className="row wrap" style={{ gap: 8, marginBottom: 4 }}>
              <span className="badge blue">Final 2017 · Q3 / P&amp;H Ex 1.5</span>
            </div>
            <h3 style={{ fontSize: 18 }}>
              3-CPU Comparison &amp; Clock/CPI Tradeoff
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Highest clock rate is not always fastest! Compare CPUs using{' '}
              <code className="code-inline">IPS = f / CPI</code> and compute the Required New Clock
              Rate to reduce runtime even when CPI increases.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setProcs(DEFAULT_2017_PROCS)
              setRunSec(10)
              setTimeRedPct(30)
              setCpiIncPct(20)
            }}
          >
            <RotateCcw size={14} aria-hidden />
            Restore Final 2017 Q3
          </button>
        </div>

        {/* Editable 3-Processor Cards */}
        <div className="grid-3" style={{ gap: 14 }}>
          {procs.map((p, idx) => {
            const rank = computed.rankMap.get(p.id) ?? idx + 1
            const row = computed.rows[idx]
            return (
              <div
                key={p.id}
                className="card card-pad-sm stack-sm"
                style={{
                  borderWidth: rank === 1 ? 2 : 1,
                  borderColor:
                    rank === 1 ? 'var(--emerald)' : rank === 3 ? 'var(--rose-border)' : 'var(--border)',
                  background: rank === 1 ? 'var(--emerald-soft)' : 'var(--surface-2)',
                }}
              >
                <div className="row between">
                  <strong style={{ fontSize: 18, fontFamily: 'var(--font-mono)' }}>
                    {p.id}
                  </strong>
                  <span
                    className={`badge ${
                      rank === 1 ? 'emerald' : rank === 2 ? 'blue' : 'rose'
                    }`}
                  >
                    {rank === 1 ? 'Fastest #1' : rank === 2 ? 'Rank #2' : 'Slowest #3'}
                  </span>
                </div>

                <div className="grid-2" style={{ gap: 8 }}>
                  <label className="stack-sm" style={{ gap: 4 }}>
                    <span style={{ fontSize: 13 }} className="muted">
                      Clock (GHz)
                    </span>
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      className="input-field"
                      dir="ltr"
                      style={{ padding: '7px 10px', fontFamily: 'var(--font-mono)' }}
                      value={p.clockGhz}
                      onChange={(e) => updateProc(idx, 'clockGhz', Number(e.target.value) || 0.1)}
                    />
                  </label>
                  <label className="stack-sm" style={{ gap: 4 }}>
                    <span style={{ fontSize: 13 }} className="muted">
                      CPI
                    </span>
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      className="input-field"
                      dir="ltr"
                      style={{ padding: '7px 10px', fontFamily: 'var(--font-mono)' }}
                      value={p.cpi}
                      onChange={(e) => updateProc(idx, 'cpi', Number(e.target.value) || 0.1)}
                    />
                  </label>
                </div>

                <div>
                  <div className="row between" style={{ fontSize: 13.5, marginBottom: 4 }}>
                    <span className="muted">IPS (×10⁹ instr/s)</span>
                    <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink)' }}>
                      {fmt(row.ipsG, 3)} × 10⁹
                    </strong>
                  </div>
                  <div className="progress-track light" style={{ height: 9 }}>
                    <div
                      style={{
                        width: `${clamp((row.ipsG / computed.maxIps) * 100, 4, 100)}%`,
                        height: '100%',
                        background:
                          rank === 1 ? 'var(--emerald)' : rank === 2 ? 'var(--accent)' : 'var(--rose)',
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Run Time & Frequency Tradeoff Controls */}
        <div className="grid-3" style={{ gap: 14 }}>
          <div className="card-pad-sm" style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Measured Runtime (s)</span>
              <span className="badge blue">
                {runSec} s
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={60}
              step={1}
              value={runSec}
              onChange={(e) => setRunSec(Number(e.target.value))}
              style={{ width: '100%' }}
              aria-label="Measured runtime in seconds"
            />
          </div>

          <div className="card-pad-sm" style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Target Time Reduction (ΔT↓)</span>
              <span className="badge emerald">
                −{timeRedPct}% (×{fmt(1 - timeRedPct / 100, 2)})
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={75}
              step={1}
              value={timeRedPct}
              onChange={(e) => setTimeRedPct(Number(e.target.value))}
              style={{ width: '100%' }}
              aria-label="Target execution time reduction percentage"
            />
          </div>

          <div className="card-pad-sm" style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>CPI Increase (ΔCPI↑)</span>
              <span className="badge amber">
                +{cpiIncPct}% (×{fmt(1 + cpiIncPct / 100, 2)})
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={cpiIncPct}
              onChange={(e) => setCpiIncPct(Number(e.target.value))}
              style={{ width: '100%' }}
              aria-label="CPI increase percentage"
            />
          </div>
        </div>

        <div className="formula-math-area" style={{ borderRadius: 12, border: '1px solid var(--border)' }}>
          <TeX display>
            {`f_{\\text{new}} = f_{\\text{old}} \\times \\frac{1 + \\Delta CPI}{1 - \\Delta T} = f_{\\text{old}} \\times \\frac{${fmt(1 + cpiIncPct / 100, 2)}}{${fmt(1 - timeRedPct / 100, 2)}} = ${fmt(computed.mult, 4)} \\times f_{\\text{old}}`}
          </TeX>
        </div>

        {/* Summary Comparison Table */}
        <div className="table-wrap">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Processor</th>
                  <th>Clock (GHz)</th>
                  <th>CPI</th>
                  <th>IPS (×10⁹)</th>
                  <th>Rank</th>
                  <th>Cycles in {runSec}s (×10⁹)</th>
                  <th>Instr in {runSec}s (×10⁹)</th>
                  <th>Required New Clock Rate</th>
                </tr>
              </thead>
              <tbody>
                {computed.rows.map((r) => {
                  const rank = computed.rankMap.get(r.id) ?? 1
                  return (
                    <tr
                      key={r.id}
                      style={{
                        background: rank === 1 ? 'var(--emerald-soft)' : undefined,
                      }}
                    >
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                        {r.id}
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>
                        {fmt(r.clockGhz, 2)} GHz
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>
                        {fmt(r.cpi, 2)}
                      </td>
                      <td
                        style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}
                      >
                        {fmt(r.ipsG, 3)}
                      </td>
                      <td>
                        <span className={`badge ${rank === 1 ? 'emerald' : rank === 2 ? 'blue' : 'rose'}`}>
                          #{rank}
                        </span>
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>
                        {fmt(r.cyclesG, 2)}
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>
                        {fmt(r.instrG, 2)}
                      </td>
                      <td
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          color: 'var(--emerald)',
                        }}
                      >
                        {fmt(r.reqClock, 3)} GHz
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="table-note">
            Result: <strong>{computed.fastest.id}</strong> is fastest (
            {fmt(computed.fastest.ipsG, 3)} × 10⁹ IPS), while{' '}
            <strong>{computed.slowest.id}</strong> is slowest ({fmt(computed.slowest.ipsG, 3)} ×
            10⁹ IPS) — even if it has the highest clock rate!
          </div>
        </div>
      </section>
    </div>
  )
}

/* ==================== TAB 3: AMDAHL'S LAW + INTERACTIVE SVG CURVE ==================== */

function AmdahlTab() {
  const [fPct, setFPct] = useState(40)
  const [sFactor, setSFactor] = useState(1024)
  const [costMult, setCostMult] = useState(100)

  const f = clamp(fPct, 0, 99) / 100
  const s = Math.max(1, sFactor)
  const unenhanced = 1 - f
  const enhancedNew = f / s
  const speedup = 1 / (unenhanced + enhancedNew)
  const pctSpeedup = (speedup - 1) * 100
  const pctTimeSaved = (1 - 1 / speedup) * 100
  const ceiling = 1 / unenhanced

  // Log2 slider mapping for smooth control from 1 to 2048
  const log2S = Math.log2(clamp(s, 1, 2048))

  // Responsive SVG chart geometry (using --diag-* theme variables!)
  const W = 680
  const H = 310
  const PAD_L = 62
  const PAD_R = 28
  const PAD_T = 28
  const PAD_B = 46
  const plotW = W - PAD_L - PAD_R
  const plotH = H - PAD_T - PAD_B
  const maxLogX = 11 // 2^11 = 2048
  const yMax = Math.max(1.35, ceiling * 1.18)

  const xOf = (sVal: number) => PAD_L + (Math.log2(clamp(sVal, 1, 2048)) / maxLogX) * plotW
  const yOf = (spVal: number) => PAD_T + plotH - (clamp(spVal, 0, yMax) / yMax) * plotH

  const curvePath = useMemo(() => {
    const pts: string[] = []
    const steps = 110
    for (let i = 0; i <= steps; i++) {
      const logVal = (i / steps) * maxLogX
      const sv = Math.pow(2, logVal)
      const sp = 1 / (1 - f + f / sv)
      const x = xOf(sv)
      const y = yOf(sp)
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    }
    return pts.join(' ')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, yMax])

  const xTicks = [1, 2, 4, 8, 16, 64, 256, 1024, 2048]
  const yTicks = useMemo(() => {
    const out: number[] = []
    const count = 4
    for (let i = 0; i <= count; i++) {
      out.push((yMax * i) / count)
    }
    return out
  }, [yMax])

  const curX = xOf(s)
  const curY = yOf(speedup)
  const ceilY = yOf(ceiling)

  return (
    <div className="stack">
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <div className="row wrap" style={{ gap: 8, marginBottom: 4 }}>
              <span className="badge blue">Final 2009 Q1 &amp; Final 2013 Q1–Q2</span>
            </div>
            <h3 style={{ fontSize: 18 }}>
              Amdahl&apos;s Law &amp; Asymptotic Speedup Ceiling
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Clearly distinguish <strong>Speedup Factor S</strong>,{' '}
              <strong>% Speedup</strong>, <strong>% Time Saved</strong>, and the{' '}
              <strong>Asymptotic Ceiling 1/(1−f)</strong>.
            </p>
          </div>
          <div className="row wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setFPct(40)
                setSFactor(1024)
                setCostMult(100)
              }}
            >
              Final 2009 (Blue Gene)
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setFPct(60)
                setSFactor(10)
                setCostMult(1)
              }}
            >
              Final 2013 (60%, 10×)
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setFPct(80)
                setSFactor(64)
                setCostMult(10)
              }}
            >
              5× Ceiling (f = 80%)
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setFPct(95)
                setSFactor(256)
                setCostMult(20)
              }}
            >
              95% Parallel
            </button>
          </div>
        </div>

        {/* Sliders & Inputs */}
        <div className="grid-3" style={{ gap: 14 }}>
          <div className="card-pad-sm" style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <label htmlFor="amd-f" style={{ fontSize: 14, fontWeight: 600 }}>
                Enhanced Fraction f (%)
              </label>
              <input
                id="amd-f"
                type="number"
                min={0}
                max={99}
                step={1}
                className="input-field"
                dir="ltr"
                style={{ width: 82, padding: '4px 8px', fontFamily: 'var(--font-mono)', textAlign: 'center' }}
                value={fPct}
                onChange={(e) => setFPct(clamp(Number(e.target.value) || 0, 0, 99))}
              />
            </div>
            <input
              type="range"
              min={0}
              max={99}
              step={1}
              value={fPct}
              onChange={(e) => setFPct(Number(e.target.value))}
              style={{ width: '100%' }}
              aria-label="Enhanced fraction percentage"
            />
            <span className="muted" style={{ fontSize: 12.5 }}>
              Serial unenhanced fraction (1 − f) = {fmt(100 - fPct, 0)}%
            </span>
          </div>

          <div className="card-pad-sm" style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <label htmlFor="amd-s" style={{ fontSize: 14, fontWeight: 600 }}>
                Enhancement Factor / Cores s
              </label>
              <input
                id="amd-s"
                type="number"
                min={1}
                max={2048}
                step={1}
                className="input-field"
                dir="ltr"
                style={{ width: 88, padding: '4px 8px', fontFamily: 'var(--font-mono)', textAlign: 'center' }}
                value={sFactor}
                onChange={(e) => setSFactor(clamp(Number(e.target.value) || 1, 1, 2048))}
              />
            </div>
            <input
              type="range"
              min={0}
              max={11}
              step={0.05}
              value={log2S}
              onChange={(e) => setSFactor(Math.round(Math.pow(2, Number(e.target.value))))}
              style={{ width: '100%' }}
              aria-label="Enhancement speedup factor"
            />
            <span className="muted" style={{ fontSize: 12.5 }}>
              Logarithmic scale from 1× to 2048×
            </span>
          </div>

          <div className="card-pad-sm" style={{ background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <label htmlFor="amd-cost" style={{ fontSize: 14, fontWeight: 600 }}>
                Cost Multiplier (Optional)
              </label>
              <input
                id="amd-cost"
                type="number"
                min={1}
                max={1000}
                step={1}
                className="input-field"
                dir="ltr"
                style={{ width: 84, padding: '4px 8px', fontFamily: 'var(--font-mono)', textAlign: 'center' }}
                value={costMult}
                onChange={(e) => setCostMult(clamp(Number(e.target.value) || 1, 1, 1000))}
              />
            </div>
            <input
              type="range"
              min={1}
              max={200}
              step={1}
              value={clamp(costMult, 1, 200)}
              onChange={(e) => setCostMult(Number(e.target.value))}
              style={{ width: '100%' }}
              aria-label="Cost multiplier"
            />
            <span className="muted" style={{ fontSize: 12.5 }}>
              Cost Efficiency (S / Cost): {fmt((speedup / costMult) * 100, 2)}%
            </span>
          </div>
        </div>

        {/* ALL FOUR METRICS SIDE-BY-SIDE */}
        <div className="grid-4">
          <div
            className="stat-card"
            style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}
          >
            <span className="stat-lbl">Speedup Factor S</span>
            <span className="stat-val" style={{ color: 'var(--accent)' }}>
              {fmt(speedup, 4)}×
            </span>
            <span className="stat-sub">
              <TeX>{'S = \\frac{1}{(1-f) + f/s}'}</TeX>
            </span>
          </div>

          <div
            className="stat-card"
            style={{ background: 'var(--emerald-soft)', borderColor: 'var(--emerald-border)' }}
          >
            <span className="stat-lbl">% Speedup (S−1)×100%</span>
            <span className="stat-val" style={{ color: 'var(--emerald)' }}>
              {fmt(pctSpeedup, 2)}%
            </span>
            <span className="stat-sub">
              <TeX>{'(S - 1) \\times 100\\%'}</TeX>
            </span>
          </div>

          <div
            className="stat-card"
            style={{ background: 'var(--amber-soft)', borderColor: 'var(--amber-border)' }}
          >
            <span className="stat-lbl">% Time Saved (1 − 1/S)×100%</span>
            <span className="stat-val" style={{ color: 'var(--amber)' }}>
              {fmt(pctTimeSaved, 2)}%
            </span>
            <span className="stat-sub">
              <TeX>{'(1 - 1/S) \\times 100\\%'}</TeX>
            </span>
          </div>

          <div
            className="stat-card"
            style={{ background: 'var(--rose-soft)', borderColor: 'var(--rose-border)' }}
          >
            <span className="stat-lbl">Asymptotic Ceiling 1/(1−f)</span>
            <span className="stat-val" style={{ color: 'var(--rose)' }}>
              {fmt(ceiling, 4)}×
            </span>
            <span className="stat-sub">
              <TeX>{'\\frac{1}{1-f}'}</TeX> (even as s → ∞!)
            </span>
          </div>
        </div>

        {/* Cost-Effectiveness Insight */}
        {costMult > 1 && (
          <div
            className={`callout ${speedup < costMult * 0.25 ? 'trap' : 'tip'}`}
            style={{ padding: '12px 16px' }}
          >
            <div className="callout-title" style={{ marginBottom: 4 }}>
              <Percent size={16} aria-hidden />
              <span>Cost-Effectiveness Analysis (Cost vs Speedup — Final 2009 Q1)</span>
            </div>
            <p style={{ fontSize: 14.5 }}>
              You paid <strong>{costMult}×</strong> the cost for only{' '}
              <strong>{fmt(speedup, 4)}×</strong> overall speedup ({fmt(pctSpeedup, 2)}% faster)
              because <strong>{fmt(unenhanced * 100, 0)}%</strong> of the program stays strictly
              serial regardless of core count!
            </p>
          </div>
        )}

        {/* Responsive Interactive SVG Curve using --diag-* CSS vars */}
        <figure className="diagram-figure">
          <div className="diagram-header">
            <strong>
              Interactive Amdahl&apos;s Law Curve — Speedup S vs s (Ceiling S_max ={' '}
              {fmt(ceiling, 2)}×)
            </strong>
            <span className="badge blue">
              f = {fPct}% · s = {s}×
            </span>
          </div>

          <div className="diagram-canvas">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label={`Amdahl's Law curve for f = ${fPct}% and s = ${s}x`}
            >
              {/* Background gridlines & Y-axis ticks */}
              {yTicks.map((val, idx) => {
                const y = yOf(val)
                return (
                  <g key={idx}>
                    <line
                      x1={PAD_L}
                      y1={y}
                      x2={W - PAD_R}
                      y2={y}
                      stroke="var(--diag-stroke)"
                      strokeWidth="1"
                      strokeOpacity="0.45"
                    />
                    <text
                      x={PAD_L - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill="var(--diag-muted)"
                      fontSize="12"
                      fontFamily="var(--font-mono)"
                    >
                      {fmt(val, val >= 10 ? 0 : 2)}×
                    </text>
                  </g>
                )
              })}

              {/* X-axis ticks */}
              {xTicks.map((tick) => {
                const x = xOf(tick)
                return (
                  <g key={tick}>
                    <line
                      x1={x}
                      y1={PAD_T}
                      x2={x}
                      y2={PAD_T + plotH}
                      stroke="var(--diag-stroke)"
                      strokeWidth="1"
                      strokeOpacity="0.3"
                    />
                    <text
                      x={x}
                      y={PAD_T + plotH + 18}
                      textAnchor="middle"
                      fill="var(--diag-muted)"
                      fontSize="11.5"
                      fontFamily="var(--font-mono)"
                    >
                      {tick}×
                    </text>
                  </g>
                )
              })}

              {/* Axes lines */}
              <line
                x1={PAD_L}
                y1={PAD_T}
                x2={PAD_L}
                y2={PAD_T + plotH}
                stroke="var(--diag-ink)"
                strokeWidth="1.5"
              />
              <line
                x1={PAD_L}
                y1={PAD_T + plotH}
                x2={W - PAD_R}
                y2={PAD_T + plotH}
                stroke="var(--diag-ink)"
                strokeWidth="1.5"
              />

              {/* Axis Labels */}
              <text
                x={PAD_L + plotW / 2}
                y={H - 8}
                textAnchor="middle"
                fill="var(--diag-ink)"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-en)"
              >
                Enhancement Factor s (log₂ scale: 1× → 2048×)
              </text>
              <text
                x={16}
                y={PAD_T + plotH / 2}
                textAnchor="middle"
                fill="var(--diag-ink)"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-en)"
                transform={`rotate(-90, 16, ${PAD_T + plotH / 2})`}
              >
                Speedup S
              </text>

              {/* Dashed Horizontal Asymptote Ceiling: S_max = 1 / (1 - f) */}
              <line
                x1={PAD_L}
                y1={ceilY}
                x2={W - PAD_R}
                y2={ceilY}
                stroke="var(--diag-rose)"
                strokeWidth="2.2"
                strokeDasharray="7 5"
              />
              <rect
                x={W - PAD_R - 178}
                y={Math.max(4, ceilY - 24)}
                width="174"
                height="20"
                rx="6"
                fill="var(--diag-rose-fill)"
                stroke="var(--diag-rose)"
                strokeWidth="1"
              />
              <text
                x={W - PAD_R - 91}
                y={Math.max(18, ceilY - 10)}
                textAnchor="middle"
                fill="var(--diag-rose)"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
              >
                Ceiling S_max = {fmt(ceiling, 2)}×
              </text>

              {/* Amdahl Curve */}
              <path
                d={curvePath}
                fill="none"
                stroke="var(--diag-blue)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Operating Point Crosshairs & Dot */}
              <line
                x1={curX}
                y1={curY}
                x2={curX}
                y2={PAD_T + plotH}
                stroke="var(--diag-emerald)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <line
                x1={PAD_L}
                y1={curY}
                x2={curX}
                y2={curY}
                stroke="var(--diag-emerald)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle
                cx={curX}
                cy={curY}
                r="7"
                fill="var(--diag-emerald)"
                stroke="var(--diag-box)"
                strokeWidth="2.5"
              />
              <rect
                x={clamp(curX - 72, PAD_L + 6, W - PAD_R - 152)}
                y={curY + 12 > PAD_T + plotH - 26 ? curY - 32 : curY + 12}
                width="146"
                height="22"
                rx="6"
                fill="var(--diag-emerald-fill)"
                stroke="var(--diag-emerald)"
                strokeWidth="1"
              />
              <text
                x={clamp(curX - 72, PAD_L + 6, W - PAD_R - 152) + 73}
                y={(curY + 12 > PAD_T + plotH - 26 ? curY - 32 : curY + 12) + 15}
                textAnchor="middle"
                fill="var(--diag-emerald)"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
              >
                s={s}× → S={fmt(speedup, 3)}×
              </text>
            </svg>
          </div>

          <figcaption className="diagram-caption">
            New execution time breakdown vs original (100%): Serial (unenhanced) ={' '}
            {fmt(unenhanced * 100, 1)}% | Enhanced portion = {fmt(enhancedNew * 100, 2)}% | Time
            saved = {fmt(pctTimeSaved, 2)}%.
          </figcaption>
        </figure>
      </section>
    </div>
  )
}

/* ==================== TAB 4: DYNAMIC POWER WALL & WAFER YIELD ==================== */

function PowerAndYieldTab() {
  // Dynamic Power Calculator
  const [cRatio, setCRatio] = useState(1.0)
  const [v1, setV1] = useState(1.25)
  const [v2, setV2] = useState(0.9)
  const [f1, setF1] = useState(3.6)
  const [f2, setF2] = useState(3.4)
  const [p1, setP1] = useState(90)

  const vRatio = v1 > 0 ? v2 / v1 : 0
  const fRatio = f1 > 0 ? f2 / f1 : 0
  const powerRatio = cRatio * vRatio * vRatio * fRatio
  const newPower = p1 * powerRatio
  const powerSavedPct = (1 - powerRatio) * 100

  // Silicon Wafer Yield & Cost per Die Calculator (P&H 5th Ed §1.5 / Ex 1.10)
  const [waferDia, setWaferDia] = useState(15)
  const [dieArea, setDieArea] = useState(2.104)
  const [defects, setDefects] = useState(0.02)
  const [waferCost, setWaferCost] = useState(12)

  const waferRadius = waferDia / 2
  const waferArea = Math.PI * waferRadius * waferRadius
  const diesExact = dieArea > 0 ? waferArea / dieArea : 0
  const diesPerWafer = Math.max(1, Math.round(diesExact))
  const yieldFrac = 1 / Math.pow(1 + (defects * dieArea) / 2, 2)
  const yieldPct = yieldFrac * 100
  const goodDies = diesExact * yieldFrac
  const costPerDie = goodDies > 0 ? waferCost / goodDies : 0

  return (
    <div className="stack">
      {/* 1. Dynamic Power Wall Calculator */}
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <div className="row wrap" style={{ gap: 8, marginBottom: 4 }}>
              <span className="badge rose">
                <Flame size={13} aria-hidden />
                Power Wall · P&amp;H §1.7 / Ex 1.8–1.9
              </span>
            </div>
            <h3 style={{ fontSize: 18 }}>
              Dynamic Power Calculator (P = C × V² × f)
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Voltage <code className="code-inline">V</code> is squared! Lowering supply voltage is
              the most effective way to slash dynamic power and heat.
            </p>
          </div>
          <div className="row wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setCRatio(1.0)
                setV1(1.25)
                setV2(0.9)
                setF1(3.6)
                setF2(3.4)
                setP1(90)
              }}
            >
              Ex 1.8 (P4 → i5)
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setCRatio(1.0)
                setV1(1.0)
                setV2(0.8)
                setF1(2.0)
                setF2(1.5)
                setP1(100)
              }}
            >
              V↓20%, f↓25% (48%)
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setCRatio(1.0)
                setV1(1.0)
                setV2(1.15)
                setF1(3.0)
                setF2(4.0)
                setP1(100)
              }}
            >
              Power Wall!
            </button>
          </div>
        </div>

        <div className="formula-math-area" style={{ borderRadius: 12, border: '1px solid var(--border)' }}>
          <TeX display>
            {`\\frac{P_2}{P_1} = \\frac{C_2}{C_1} \\times \\left(\\frac{V_2}{V_1}\\right)^2 \\times \\frac{f_2}{f_1} = ${fmt(cRatio, 2)} \\times \\left(\\frac{${fmt(v2, 2)}}{${fmt(v1, 2)}}\\right)^2 \\times \\frac{${fmt(f2, 2)}}{${fmt(f1, 2)}} = ${fmt(powerRatio, 4)}`}
          </TeX>
        </div>

        <div className="grid-3" style={{ gap: 12 }}>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Capacitance Ratio (C₂ / C₁)</span>
            <input
              type="number"
              step="0.05"
              min="0.1"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={cRatio}
              onChange={(e) => setCRatio(Math.max(0.1, Number(e.target.value) || 0.1))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Old Voltage V₁ (V)</span>
            <input
              type="number"
              step="0.05"
              min="0.1"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={v1}
              onChange={(e) => setV1(Math.max(0.1, Number(e.target.value) || 0.1))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>New Voltage V₂ (V)</span>
            <input
              type="number"
              step="0.05"
              min="0.1"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={v2}
              onChange={(e) => setV2(Math.max(0.1, Number(e.target.value) || 0.1))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Old Clock f₁ (GHz)</span>
            <input
              type="number"
              step="0.1"
              min="0.1"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={f1}
              onChange={(e) => setF1(Math.max(0.1, Number(e.target.value) || 0.1))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>New Clock f₂ (GHz)</span>
            <input
              type="number"
              step="0.1"
              min="0.1"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={f2}
              onChange={(e) => setF2(Math.max(0.1, Number(e.target.value) || 0.1))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Original Power P₁ (W)</span>
            <input
              type="number"
              step="5"
              min="1"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={p1}
              onChange={(e) => setP1(Math.max(1, Number(e.target.value) || 1))}
            />
          </label>
        </div>

        <div className="grid-4">
          <div className="stat-card">
            <span className="stat-lbl">Squared Voltage (V₂/V₁)²</span>
            <span className="stat-val" style={{ color: 'var(--amber)' }}>
              {fmt(vRatio * vRatio, 3)}×
            </span>
            <span className="stat-sub">V₂/V₁ = {fmt(vRatio, 3)}</span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Power Ratio (P₂ / P₁)</span>
            <span className="stat-val" style={{ color: 'var(--accent)' }}>
              {fmt(powerRatio * 100, 1)}%
            </span>
            <span className="stat-sub">{fmt(powerRatio, 4)}× of original</span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">New Power P₂</span>
            <span className="stat-val">{fmt(newPower, 1)} W</span>
            <span className="stat-sub">Original was {fmt(p1, 1)} W</span>
          </div>
          <div
            className="stat-card"
            style={{
              background: powerSavedPct >= 0 ? 'var(--emerald-soft)' : 'var(--rose-soft)',
              borderColor: powerSavedPct >= 0 ? 'var(--emerald-border)' : 'var(--rose-border)',
            }}
          >
            <span className="stat-lbl">{powerSavedPct >= 0 ? 'Power Saved' : 'Power Increase!'}</span>
            <span
              className="stat-val"
              style={{ color: powerSavedPct >= 0 ? 'var(--emerald)' : 'var(--rose)' }}
            >
              {powerSavedPct >= 0 ? `−${fmt(powerSavedPct, 1)}%` : `+${fmt(-powerSavedPct, 1)}%`}
            </span>
            <span className="stat-sub">
              {powerSavedPct >= 0 ? 'Strong thermal reduction' : 'Thermal Risk (Power Wall)'}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Silicon Wafer Yield & Cost per Die */}
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <div className="row wrap" style={{ gap: 8, marginBottom: 4 }}>
              <span className="badge emerald">
                <Cpu size={13} aria-hidden />
                Chip Manufacturing · P&amp;H §1.5 / Ex 1.10
              </span>
            </div>
            <h3 style={{ fontSize: 18 }}>
              Silicon Wafer Yield &amp; Cost per Die
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              As Die Area increases, fewer dies fit per wafer and Yield falls — causing Cost per Die
              to grow nonlinearly!
            </p>
          </div>
          <div className="row wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setWaferDia(15)
                setDieArea(2.104)
                setDefects(0.02)
                setWaferCost(12)
              }}
            >
              Ex 1.10 Wafer 1 (15 cm)
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setWaferDia(20)
                setDieArea(3.142)
                setDefects(0.031)
                setWaferCost(15)
              }}
            >
              Ex 1.10 Wafer 2 (20 cm)
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setWaferDia(30)
                setDieArea(6.0)
                setDefects(0.08)
                setWaferCost(5000)
              }}
            >
              Large Die (30 cm)
            </button>
          </div>
        </div>

        <div className="formula-math-area" style={{ borderRadius: 12, border: '1px solid var(--border)' }}>
          <TeX display>
            {'\\text{Yield} = \\frac{1}{\\left(1 + \\frac{\\text{Defects} \\times \\text{Die Area}}{2}\\right)^2}, \\qquad \\text{Cost per Die} = \\frac{\\text{Cost per Wafer}}{\\text{Dies per Wafer} \\times \\text{Yield}}'}
          </TeX>
        </div>

        <div className="grid-4" style={{ gap: 12 }}>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Wafer Diameter (cm)</span>
            <input
              type="number"
              step="1"
              min="1"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={waferDia}
              onChange={(e) => setWaferDia(Math.max(1, Number(e.target.value) || 1))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Die Area (cm²)</span>
            <input
              type="number"
              step="0.1"
              min="0.05"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={dieArea}
              onChange={(e) => setDieArea(Math.max(0.05, Number(e.target.value) || 0.05))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Defect Density (defects/cm²)</span>
            <input
              type="number"
              step="0.005"
              min="0"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={defects}
              onChange={(e) => setDefects(Math.max(0, Number(e.target.value) || 0))}
            />
          </label>
          <label className="stack-sm" style={{ gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Wafer Cost ($)</span>
            <input
              type="number"
              step="1"
              min="1"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={waferCost}
              onChange={(e) => setWaferCost(Math.max(1, Number(e.target.value) || 1))}
            />
          </label>
        </div>

        <div className="grid-4">
          <div className="stat-card">
            <span className="stat-lbl">Wafer Area (πr²)</span>
            <span className="stat-val">{fmt(waferArea, 2)} cm²</span>
            <span className="stat-sub">Radius r = {fmt(waferRadius, 2)} cm</span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Dies per Wafer</span>
            <span className="stat-val" style={{ color: 'var(--accent)' }}>
              {diesPerWafer}
            </span>
            <span className="stat-sub">Exact: {fmt(diesExact, 2)} dies</span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Yield</span>
            <span className="stat-val" style={{ color: 'var(--emerald)' }}>
              {fmt(yieldPct, 2)}%
            </span>
            <span className="stat-sub">Good dies ≈ {fmt(goodDies, 1)}</span>
          </div>
          <div
            className="stat-card"
            style={{ background: 'var(--amber-soft)', borderColor: 'var(--amber-border)' }}
          >
            <span className="stat-lbl">Cost per Die</span>
            <span className="stat-val" style={{ color: 'var(--amber)' }}>
              ${fmt(costPerDie, 3)}
            </span>
            <span className="stat-sub">Per working die</span>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ==================== TAB 5: INTERACTIVE GRADED DRILLS (CH 1 & CH 4) ==================== */

const LEVEL_META: Record<Drill['level'], { label: string; badge: string }> = {
  basic: { label: 'Basic', badge: 'emerald' },
  medium: { label: 'Medium', badge: 'amber' },
  exam: { label: 'Exam', badge: 'violet' },
  challenge: { label: 'Challenge', badge: 'rose' },
}

function InteractiveDrillCard({
  drill,
  isDone,
  onSolved,
}: {
  drill: Drill
  isDone: boolean
  onSolved: (drillId: string) => void
}) {
  const [answerInput, setAnswerInput] = useState('')
  const [result, setResult] = useState<NumericGradeResult | null>(null)
  const meta = LEVEL_META[drill.level]
  const chapterNum = TOPIC_MAP[drill.topic]?.chapter ?? 1

  function handleCheck() {
    const graded = gradeNumeric(answerInput, drill.answer, {
      tolerance: drill.tolerance,
      expectFormat: drill.expectFormat,
      diagnoseWrong: drill.diagnoseWrong,
      unit: drill.unit,
    })
    setResult(graded)
    if (graded.ok) {
      onSolved(drill.id)
    }
  }

  return (
    <article
      className="card card-pad stack-sm"
      style={{
        borderColor: isDone ? 'var(--emerald-border)' : 'var(--border)',
      }}
    >
      <div className="row between wrap" style={{ gap: 8 }}>
        <div className="row wrap" style={{ gap: 7 }}>
          <span className={`badge ${chapterNum === 4 ? 'violet' : 'amber'}`}>
            Ch {chapterNum}
          </span>
          <span className={`badge ${meta.badge}`}>{meta.label}</span>
          <span className="badge blue">{TOPIC_LABEL[drill.topic]}</span>
          {drill.source && (
            <span className="badge">
              {drill.source}
            </span>
          )}
        </div>
        {isDone && (
          <span className="badge emerald">
            <CheckCircle2 size={14} aria-hidden />
            Solved
          </span>
        )}
      </div>

      <h3 style={{ fontSize: 18 }}>
        <BiDiText text={drill.title} block />
      </h3>

      <div style={{ fontSize: 16, color: 'var(--ink-2)', lineHeight: 1.75 }}>
        <BiDiText text={drill.prompt} block />
      </div>

      {/* Given Chips */}
      <div className="row wrap" style={{ gap: 7 }}>
        <span className="muted" style={{ fontSize: 13.5, fontWeight: 600 }}>
          Given:
        </span>
        {drill.given.map((item) => (
          <span key={item} className="badge" style={{ fontFamily: 'var(--font-mono)' }}>
            {item}
          </span>
        ))}
      </div>

      {/* Numeric Grader Input Row */}
      <div
        className="card-pad-sm stack-sm"
        style={{
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          borderRadius: 12,
        }}
      >
        <div className="row wrap" style={{ gap: 10 }}>
          <div style={{ flex: '1 1 220px', position: 'relative' }}>
            <input
              type="text"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 15.5 }}
              value={answerInput}
              onChange={(e) => setAnswerInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCheck()
              }}
              placeholder="Enter numeric answer (e.g., 3.57, 11, or 14/10)..."
              aria-label={`Numeric answer for ${drill.title}`}
            />
          </div>

          <span
            className="badge blue"
            style={{ fontFamily: 'var(--font-mono)', padding: '8px 13px', fontSize: 13.5 }}
          >
            {drill.unit}
          </span>

          <button type="button" className="btn btn-sm btn-primary" onClick={handleCheck}>
            <CheckCircle2 size={15} aria-hidden />
            Check Answer
          </button>

          {result && (
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => {
                setAnswerInput('')
                setResult(null)
              }}
            >
              <RotateCcw size={14} aria-hidden />
              Clear
            </button>
          )}
        </div>

        {result && (
          <div
            className={`feedback-box ${
              result.ok ? 'ok' : result.diagnosed ? 'partial' : 'bad'
            }`}
            style={{ marginTop: 4 }}
          >
            <div className="row" style={{ gap: 8, marginBottom: 4 }}>
              {result.ok ? (
                <CheckCircle2 size={17} style={{ color: 'var(--emerald)' }} aria-hidden />
              ) : (
                <AlertTriangle
                  size={17}
                  style={{ color: result.diagnosed ? 'var(--amber)' : 'var(--rose)' }}
                  aria-hidden
                />
              )}
              <strong
                style={{
                  color: result.ok
                    ? 'var(--emerald)'
                    : result.diagnosed
                      ? 'var(--amber)'
                      : 'var(--rose)',
                }}
              >
                {result.ok
                  ? 'Correct!'
                  : result.diagnosed
                    ? 'Common Mistake Diagnosed:'
                    : 'Try Again:'}
              </strong>
            </div>
            <div style={{ fontSize: 15, color: 'var(--ink)' }}>
              <BiDiText text={result.feedbackAr} block />
            </div>
          </div>
        )}
      </div>

      {/* Step-by-step Worked Solution */}
      <WorkedSolution
        steps={drill.steps}
        final={drill.final}
        verify={drill.verify}
        shortcut={drill.shortcut}
        trap={drill.trap}
        title="Step-by-Step Solution"
      />
    </article>
  )
}

function DrillsTab() {
  const { state, recordDrill } = useProgress()
  const [chapter, setChapter] = useState<'all' | 1 | 4>('all')
  const [level, setLevel] = useState<'all' | Drill['level']>('all')

  const chapterScoped = useMemo(
    () =>
      chapter === 'all'
        ? DRILLS
        : DRILLS.filter((d) => (TOPIC_MAP[d.topic]?.chapter ?? 1) === chapter),
    [chapter],
  )

  const filtered = useMemo(
    () => (level === 'all' ? chapterScoped : chapterScoped.filter((d) => d.level === level)),
    [chapterScoped, level],
  )

  const doneCount = useMemo(
    () => DRILLS.filter((d) => state.drillDone.includes(d.id)).length,
    [state.drillDone],
  )

  const pctDone = DRILLS.length > 0 ? Math.round((doneCount / DRILLS.length) * 100) : 0

  const countByChapter = (ch: 1 | 4) =>
    DRILLS.filter((d) => (TOPIC_MAP[d.topic]?.chapter ?? 1) === ch).length

  const countByLevel = (lv: Drill['level']) => chapterScoped.filter((d) => d.level === lv).length

  return (
    <div className="stack">
      {/* Progress & Filter Header */}
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 12 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>
              Graded Performance &amp; Pipeline Drills ({DRILLS.length} Problems)
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Covers Chapter 1 (CPU Equation, Amdahl, Power Wall, Wafer Yield) and Chapter 4 up to
              §4.7 (Unbalanced Pipelining, Forwarding Speedup, Cycle Counting &amp; Load-Use
              Scheduling) with instant trap diagnosis.
            </p>
          </div>
          <span className="badge emerald" style={{ fontSize: 14, padding: '6px 13px' }}>
            <Award size={15} aria-hidden />
            Completed {doneCount} / {DRILLS.length} ({pctDone}%)
          </span>
        </div>

        <div className="progress-track light" style={{ height: 10 }}>
          <div className="progress-fill" style={{ width: `${pctDone}%` }} />
        </div>

        <div className="row between wrap" style={{ gap: 10 }}>
          <div className="tab-bar" role="tablist" aria-label="Filter drills by chapter">
            {(
              [
                { id: 'all', label: `All Chapters (${DRILLS.length})` },
                { id: 1, label: `Chapter 1 (${countByChapter(1)})` },
                { id: 4, label: `Chapter 4 (${countByChapter(4)})` },
              ] as const
            ).map((item) => (
              <button
                key={String(item.id)}
                type="button"
                role="tab"
                aria-selected={chapter === item.id}
                className={`tab-btn${chapter === item.id ? ' active' : ''}`}
                onClick={() => {
                  setChapter(item.id)
                  setLevel('all')
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="tab-bar" role="tablist" aria-label="Filter drills by difficulty">
            {(
              [
                { id: 'all', label: `All (${chapterScoped.length})` },
                { id: 'basic', label: `Basic (${countByLevel('basic')})` },
                { id: 'medium', label: `Medium (${countByLevel('medium')})` },
                { id: 'exam', label: `Exam (${countByLevel('exam')})` },
                { id: 'challenge', label: `Challenge (${countByLevel('challenge')})` },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={level === item.id}
                className={`tab-btn${level === item.id ? ' active' : ''}`}
                onClick={() => setLevel(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="stack">
        {filtered.map((drill) => (
          <InteractiveDrillCard
            key={drill.id}
            drill={drill}
            isDone={state.drillDone.includes(drill.id)}
            onSolved={recordDrill}
          />
        ))}
      </div>
    </div>
  )
}

/* ==================== MAIN PERFORMANCE LAB CONTAINER ==================== */

export function PerformanceLab() {
  const { state } = useProgress()
  const [tab, setTab] = useState<PerfTab>('equation')

  const doneCount = useMemo(
    () => DRILLS.filter((d) => state.drillDone.includes(d.id)).length,
    [state.drillDone],
  )

  return (
    <div className="stack">
      {/* 5 Clean Interactive Sub-Tabs */}
      <div className="tab-bar" role="tablist" aria-label="Performance Lab tools">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'equation'}
          className={`tab-btn${tab === 'equation' ? ' active' : ''}`}
          onClick={() => setTab('equation')}
        >
          <Sliders size={16} aria-hidden />
          CPU Equation &amp; 2026 Paradox
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'compare'}
          className={`tab-btn${tab === 'compare' ? ' active' : ''}`}
          onClick={() => setTab('compare')}
        >
          <Gauge size={16} aria-hidden />
          3-CPU Comparison (2017 Q3)
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'amdahl'}
          className={`tab-btn${tab === 'amdahl' ? ' active' : ''}`}
          onClick={() => setTab('amdahl')}
        >
          <TrendingUp size={16} aria-hidden />
          Amdahl&apos;s Law Curve
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'power-yield'}
          className={`tab-btn${tab === 'power-yield' ? ' active' : ''}`}
          onClick={() => setTab('power-yield')}
        >
          <Zap size={16} aria-hidden />
          Power Wall &amp; Wafer Yield
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'drills'}
          className={`tab-btn${tab === 'drills' ? ' active' : ''}`}
          onClick={() => setTab('drills')}
        >
          <Sparkles size={16} aria-hidden />
          Graded Drills ({doneCount}/{DRILLS.length})
        </button>
      </div>

      {tab === 'equation' && <EquationAndParadoxTab />}
      {tab === 'compare' && <CompareProcessorsTab />}
      {tab === 'amdahl' && <AmdahlTab />}
      {tab === 'power-yield' && <PowerAndYieldTab />}
      {tab === 'drills' && <DrillsTab />}
    </div>
  )
}

export default PerformanceLab
