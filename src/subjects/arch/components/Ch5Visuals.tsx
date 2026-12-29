import { useMemo, useState, type CSSProperties } from 'react'
import { ChevronLeft, ChevronRight, Cpu, Gauge, Layers, RotateCcw, Sparkles } from 'lucide-react'
import { BiDiText } from './BiDiText'

const MONO = 'var(--font-mono)'

type Ch5Tab = 'eggs' | 'matmul' | 'amat'
type TraverseOrder = 'row-major' | 'col-major'
type LoopOrder = 'ijk' | 'ikj' | 'blocked'

const MATRIX_N = 4
const CACHE_SLOTS = 2 // 2 cache lines ("egg cartons") fit on the table at once; each carton holds 4 elements (1 row)

interface AccessEvent {
  step: number
  r: number
  c: number
  addrIndex: number
  lineId: number
  hit: boolean
  evictedLine: number | null
  tableAfter: number[]
}

function simulateMatrixWalk(order: TraverseOrder): AccessEvent[] {
  const events: AccessEvent[] = []
  const lruTable: number[] = [] // most-recently-used at end
  let step = 0
  for (let outer = 0; outer < MATRIX_N; outer++) {
    for (let inner = 0; inner < MATRIX_N; inner++) {
      const r = order === 'row-major' ? outer : inner
      const c = order === 'row-major' ? inner : outer
      const addrIndex = r * MATRIX_N + c
      const lineId = Math.floor(addrIndex / 4) // 4 ints per cache line (= 1 full row)
      const hitIdx = lruTable.indexOf(lineId)
      const hit = hitIdx >= 0
      let evictedLine: number | null = null
      if (hit) {
        lruTable.splice(hitIdx, 1)
        lruTable.push(lineId)
      } else {
        if (lruTable.length >= CACHE_SLOTS) {
          evictedLine = lruTable.shift() ?? null
        }
        lruTable.push(lineId)
      }
      events.push({
        step: ++step,
        r,
        c,
        addrIndex,
        lineId,
        hit,
        evictedLine,
        tableAfter: [...lruTable],
      })
    }
  }
  return events
}

const TECH_PRESETS = [
  { id: 'l1-dram', label: 'L1 SRAM → Main DRAM', hitNs: 1, penaltyNs: 60, defaultHit: 96 },
  { id: 'l2-dram', label: 'L2 SRAM → Main DRAM', hitNs: 4, penaltyNs: 65, defaultHit: 92 },
  { id: 'dram-flash', label: 'Main DRAM → Flash SSD', hitNs: 60, penaltyNs: 25000, defaultHit: 99.5 },
  { id: 'dram-hdd', label: 'Main DRAM → Magnetic Disk', hitNs: 60, penaltyNs: 10000000, defaultHit: 99.99 },
] as const

export function CacheLocalityLab({
  title = 'Interactive Memory Hierarchy & Cache Locality Lab (§5.1, §5.2 & §5.14)',
  subtitle = 'Step through Row-Major vs. Column-Major "Egg-Carton" cache lines, compare i-j-k vs. i-k-j Matrix Multiply, and tune AMAT',
}: {
  title?: string
  subtitle?: string
}) {
  const [tab, setTab] = useState<Ch5Tab>('eggs')

  // Tab 1: Egg-carton / 2D walk state
  const [walkOrder, setWalkOrder] = useState<TraverseOrder>('row-major')
  const [stepIdx, setStepIdx] = useState(4) // 1..16
  const walkEvents = useMemo(() => simulateMatrixWalk(walkOrder), [walkOrder])
  const currentEvent = walkEvents[Math.min(Math.max(stepIdx - 1, 0), walkEvents.length - 1)]
  const prefixEvents = walkEvents.slice(0, stepIdx)
  const hitsSoFar = prefixEvents.filter((e) => e.hit).length
  const missesSoFar = prefixEvents.length - hitsSoFar
  const hitRatePct = prefixEvents.length > 0 ? Math.round((hitsSoFar / prefixEvents.length) * 100) : 0

  // Tab 2: Matrix multiply loop interchange & blocking
  const [loopOrder, setLoopOrder] = useState<LoopOrder>('ikj')
  const [blockB, setBlockB] = useState(32)
  const workingSetKB = (3 * blockB * blockB * 8) / 1024
  const fitsL1 = workingSetKB <= 32

  // Tab 3: Effective Access Time (AMAT)
  const [presetId, setPresetId] = useState<string>('l1-dram')
  const [hitTimeNs, setHitTimeNs] = useState(1)
  const [missPenaltyNs, setMissPenaltyNs] = useState(60)
  const [hitRateInput, setHitRateInput] = useState(96)
  const missRate = Math.max(0, Math.min(1, (100 - hitRateInput) / 100))
  const amatNs = hitTimeNs + missRate * missPenaltyNs

  function applyPreset(id: string) {
    const p = TECH_PRESETS.find((x) => x.id === id)
    if (!p) return
    setPresetId(id)
    setHitTimeNs(p.hitNs)
    setMissPenaltyNs(p.penaltyNs)
    setHitRateInput(p.defaultHit)
  }

  return (
    <section
      className="diagram-figure"
      dir="ltr"
      style={{ border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow)' }}
    >
      <div className="diagram-header" style={{ flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge emerald" style={{ fontFamily: MONO }}>
              <Sparkles size={13} aria-hidden /> CHAPTER 5 INTERACTIVE LAB
            </span>
            <span className="badge blue" style={{ fontFamily: MONO }}>
              Dr. Ahmed Moussa Lecture · §§5.1, 5.2 &amp; 5.14
            </span>
          </div>
          <strong style={{ fontSize: 17, color: 'var(--ink)' }}>{title}</strong>
          {subtitle && <span style={{ fontSize: 13.5, color: 'var(--muted)' }}>{subtitle}</span>}
        </div>
      </div>

      <div style={{ padding: '16px 18px 18px', background: 'var(--surface)', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Sub-Tab Selector */}
        <div className="tab-bar" role="tablist" aria-label="Chapter 5 interactive labs">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'eggs'}
            className={`tab-btn${tab === 'eggs' ? ' active' : ''}`}
            onClick={() => setTab('eggs')}
          >
            <Layers size={15} aria-hidden />
            1. Row vs. Column (&quot;Egg Carton&quot; Cache)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'matmul'}
            className={`tab-btn${tab === 'matmul' ? ' active' : ''}`}
            onClick={() => setTab('matmul')}
          >
            <Cpu size={15} aria-hidden />
            2. Loop Interchange &amp; Blocking (§5.14)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'amat'}
            className={`tab-btn${tab === 'amat' ? ' active' : ''}`}
            onClick={() => setTab('amat')}
          >
            <Gauge size={15} aria-hidden />
            3. Effective Access Time (AMAT)
          </button>
        </div>

        {/* ==================== TAB 1: EGG CARTON / ROW VS COL ==================== */}
        {tab === 'eggs' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${walkOrder === 'row-major' ? 'btn-emerald' : ''}`}
                  onClick={() => {
                    setWalkOrder('row-major')
                    setStepIdx(16)
                  }}
                >
                  Good: Row-Major `a[i][j]` (Unit Stride)
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${walkOrder === 'col-major' ? 'btn-rose' : ''}`}
                  onClick={() => {
                    setWalkOrder('col-major')
                    setStepIdx(16)
                  }}
                >
                  Poor: Column-Major `a[j][i]` (Stride N)
                </button>
              </div>

              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setStepIdx((s) => Math.max(1, s - 1))}
                  disabled={stepIdx <= 1}
                >
                  <ChevronLeft size={14} aria-hidden /> Prev
                </button>
                <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, paddingInline: 8 }}>
                  Access {stepIdx} / 16
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => setStepIdx((s) => Math.min(16, s + 1))}
                  disabled={stepIdx >= 16}
                >
                  Next <ChevronRight size={14} aria-hidden />
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setStepIdx(1)}
                  title="Reset to access 1"
                >
                  <RotateCcw size={13} aria-hidden />
                </button>
              </div>
            </div>

            {/* 2-Column Visual: 4x4 Matrix + Table (2 Cache Lines) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
              {/* 4x4 Matrix */}
              <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
                <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: 'var(--muted)', marginBottom: 10 }}>
                  C 2D ARRAY `a[4][4]` (1 Row = 1 Cache Line / Carton)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
                  {Array.from({ length: 16 }).map((_, idx) => {
                    const r = Math.floor(idx / 4)
                    const c = idx % 4
                    const visit = prefixEvents.find((e) => e.r === r && e.c === c)
                    const isCurrent = currentEvent.r === r && currentEvent.c === c
                    const inCache = currentEvent.tableAfter.includes(r)
                    return (
                      <div
                        key={idx}
                        style={{
                          padding: '8px 6px',
                          borderRadius: 8,
                          textAlign: 'center',
                          fontFamily: MONO,
                          fontSize: 12,
                          border: isCurrent
                            ? `2px solid ${currentEvent.hit ? 'var(--emerald)' : 'var(--rose)'}`
                            : inCache
                              ? '1.5px solid var(--accent)'
                              : '1px solid var(--border)',
                          background: visit
                            ? visit.hit
                              ? 'var(--emerald-soft)'
                              : 'var(--rose-soft)'
                            : inCache
                              ? 'var(--accent-soft)'
                              : 'var(--surface)',
                          fontWeight: isCurrent ? 800 : 600,
                          color: 'var(--ink)',
                        }}
                      >
                        <div>[{r}][{c}]</div>
                        <div style={{ fontSize: 10.5, color: visit ? (visit.hit ? 'var(--emerald)' : 'var(--rose)') : 'var(--muted)' }}>
                          {visit ? (visit.hit ? `#${visit.step} HIT` : `#${visit.step} MISS`) : inCache ? 'In Cache' : `Line ${r}`}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Cache Table ("2 Egg Cartons fit on the Table") + Live Stats */}
              <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-subtle)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: 'var(--muted)' }}>
                  CACHE &quot;TABLE&quot; (Holds {CACHE_SLOTS} Cartons / Lines of 4 Elements)
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[0, 1].map((slot) => {
                    const lineId = currentEvent.tableAfter[slot]
                    return (
                      <div
                        key={slot}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 10,
                          border: lineId !== undefined ? '1.5px solid var(--accent)' : '1px dashed var(--border)',
                          background: lineId !== undefined ? 'var(--surface)' : 'transparent',
                          fontFamily: MONO,
                          fontSize: 12.5,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span style={{ color: 'var(--muted)' }}>Slot {slot}:</span>
                        <strong style={{ color: lineId !== undefined ? 'var(--ink)' : 'var(--muted)' }}>
                          {lineId !== undefined ? `Carton (Row ${lineId}): [${lineId}][0..3]` : 'Empty'}
                        </strong>
                      </div>
                    )
                  })}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                  <div className="stat-card" style={{ padding: '10px 12px' }}>
                    <span className="stat-lbl">Hits</span>
                    <span className="stat-val" style={{ fontSize: 22, color: 'var(--emerald)' }}>{hitsSoFar}</span>
                  </div>
                  <div className="stat-card" style={{ padding: '10px 12px' }}>
                    <span className="stat-lbl">Misses</span>
                    <span className="stat-val" style={{ fontSize: 22, color: 'var(--rose)' }}>{missesSoFar}</span>
                  </div>
                  <div className="stat-card" style={{ padding: '10px 12px' }}>
                    <span className="stat-lbl">Hit Rate</span>
                    <span className="stat-val" style={{ fontSize: 22, color: hitRatePct >= 50 ? 'var(--emerald)' : 'var(--rose)' }}>
                      {hitRatePct}%
                    </span>
                  </div>
                </div>

                <div style={{ fontFamily: MONO, fontSize: 12, color: currentEvent.hit ? 'var(--emerald)' : 'var(--rose)', fontWeight: 700 }}>
                  Step #{currentEvent.step}: Read a[{currentEvent.r}][{currentEvent.c}] (Line {currentEvent.lineId}) →{' '}
                  {currentEvent.hit
                    ? 'CACHE HIT ✓ (Already on table!)'
                    : `CACHE MISS ✗${currentEvent.evictedLine !== null ? ` (Evicted Line ${currentEvent.evictedLine}!)` : ' (Loaded from RAM)'}`}
                </div>
              </div>
            </div>

            <div className="arabic-note" style={{ '--card-accent': walkOrder === 'row-major' ? 'var(--emerald)' : 'var(--rose)' } as CSSProperties}>
              <BiDiText
                text={
                  walkOrder === 'row-major'
                    ? 'في **Row-Major (`a[i][j]`)**: كل كرتونة بيض (Cache Line) بتتشال من التلاجة (RAM) وتتحط على الترابيزة (Cache) بنستخدم **الـ 4 عناصر كلهم ورا بعض** ← `4 Misses` فقط و **`12 Hits` (`75%` Hit Rate)**! ده معنى **Unit Stride** و **Spatial Locality**.'
                    : 'في **Column-Major (`a[j][i]`)** في لغة C: كل خطوة بتنط لصف تاني (كرتونة جديدة!) فتتملي الترابيزة وتطرد الكرتونة القديمة قبل ما تستخدم باقي عناصرها ← **`16 Misses` و `0 Hits` (`0%` Hit Rate — Cache Thrashing)**!'
                }
                block
              />
            </div>
          </div>
        )}

        {/* ==================== TAB 2: MATRIX MULTIPLY LOOP INTERCHANGE & BLOCKING ==================== */}
        {tab === 'matmul' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className={`btn btn-sm ${loopOrder === 'ijk' ? 'btn-rose' : ''}`}
                onClick={() => setLoopOrder('ijk')}
              >
                1. Naive `i → j → k` (Thrashing B)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${loopOrder === 'ikj' ? 'btn-emerald' : ''}`}
                onClick={() => setLoopOrder('ikj')}
              >
                2. Interchanged `i → k → j` (Unit Stride!)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${loopOrder === 'blocked' ? 'btn-primary' : ''}`}
                onClick={() => setLoopOrder('blocked')}
              >
                3. Cache Blocked / Tiled (§5.14, B×B)
              </button>
            </div>

            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th className="ltr-cell">Matrix Operand</th>
                    <th className="ltr-cell">Access Pattern (Inner Loop)</th>
                    <th className="ltr-cell">Memory Stride in C</th>
                    <th>Cache Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="ltr-cell"><strong>A[i][k]</strong></td>
                    <td className="ltr-cell">
                      {loopOrder === 'ijk' ? 'Varies with k (row walk)' : loopOrder === 'ikj' ? 'Constant across inner j!' : 'Reused B times inside tile'}
                    </td>
                    <td className="ltr-cell">
                      {loopOrder === 'ijk' ? 'Stride 1 (+8 B)' : loopOrder === 'ikj' ? 'Stride 0 (Register!)' : 'Tile fits L1'}
                    </td>
                    <td dir="rtl" style={{ textAlign: 'right' }}>
                      <BiDiText text={loopOrder === 'ikj' ? 'ممتاز — يتخزن في Register واحد (`r = A[i][k]`)' : 'جيد (Spatial/Temporal Locality)'} />
                    </td>
                  </tr>
                  <tr>
                    <td className="ltr-cell"><strong>B[k][j]</strong></td>
                    <td className="ltr-cell">
                      {loopOrder === 'ijk' ? 'Varies with k (COLUMN walk!)' : loopOrder === 'ikj' ? 'Varies with j (row walk!)' : 'B×B submatrix stays in L1'}
                    </td>
                    <td className="ltr-cell" style={{ color: loopOrder === 'ijk' ? 'var(--rose)' : 'var(--emerald)', fontWeight: 700 }}>
                      {loopOrder === 'ijk' ? 'Stride N (+8·N bytes) ✘' : loopOrder === 'ikj' ? 'Stride 1 (+8 B) ✓' : 'Blocked in L1 ✓'}
                    </td>
                    <td dir="rtl" style={{ textAlign: 'right' }}>
                      <BiDiText
                        text={
                          loopOrder === 'ijk'
                            ? '**كارثة Cache Misses!** في كل خطوة بينط صف كامل (`8×N` بايت)'
                            : '**ممتاز!** قراءة متتالية بتستغل الـ Cache Line بالكامل'
                        }
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="ltr-cell"><strong>C[i][j]</strong></td>
                    <td className="ltr-cell">
                      {loopOrder === 'ijk' ? 'Constant across inner k' : loopOrder === 'ikj' ? 'Varies with j (row walk!)' : 'B×B output tile stays in L1'}
                    </td>
                    <td className="ltr-cell">
                      {loopOrder === 'ijk' ? 'Stride 0 (Register)' : loopOrder === 'ikj' ? 'Stride 1 (+8 B) ✓' : 'Blocked in L1 ✓'}
                    </td>
                    <td dir="rtl" style={{ textAlign: 'right' }}>
                      <BiDiText text="قراءة/كتابة سريعة بدون قفزات عشوائية" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {loopOrder === 'blocked' && (
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: `1.5px solid ${fitsL1 ? 'var(--emerald)' : 'var(--rose)'}`,
                  background: fitsL1 ? 'var(--emerald-soft)' : 'var(--rose-soft)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontFamily: MONO, fontSize: 13 }}>
                  <strong>Tile Size B = {blockB} × {blockB} doubles (8 B each)</strong>
                  <strong style={{ color: fitsL1 ? 'var(--emerald)' : 'var(--rose)' }}>
                    3 Tiles Working Set = {workingSetKB.toFixed(1)} KB {fitsL1 ? '≤ 32 KB L1 ✓' : '> 32 KB L1 (Spills!) ✘'}
                  </strong>
                </div>
                <input
                  type="range"
                  min={8}
                  max={64}
                  step={4}
                  value={blockB}
                  onChange={(e) => setBlockB(Number(e.target.value))}
                  aria-label="Cache blocking tile size B"
                />
                <span style={{ fontFamily: MONO, fontSize: 12, color: 'var(--ink-2)' }}>
                  P&amp;H §5.14 uses BLOCKSIZE = 32 (24 KB ≤ 32 KB L1) → jumps from 0.8 GFLOPS to 12.0 GFLOPS (15× speedup on 960×960!).
                </span>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 3: AMAT CALCULATOR ==================== */}
        {tab === 'amat' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {TECH_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`btn btn-sm ${presetId === p.id ? 'btn-primary' : ''}`}
                  onClick={() => applyPreset(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: MONO, fontSize: 12.5 }}>
                <span style={{ color: 'var(--muted)' }}>Hit Time (ns): <strong>{hitTimeNs} ns</strong></span>
                <input
                  type="number"
                  min={0.1}
                  step={0.5}
                  value={hitTimeNs}
                  onChange={(e) => setHitTimeNs(Math.max(0.1, Number(e.target.value) || 0.1))}
                  style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--surface-2)', color: 'var(--ink)', fontFamily: MONO }}
                />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: MONO, fontSize: 12.5 }}>
                <span style={{ color: 'var(--muted)' }}>Miss Penalty (ns): <strong>{missPenaltyNs} ns</strong></span>
                <input
                  type="number"
                  min={1}
                  step={10}
                  value={missPenaltyNs}
                  onChange={(e) => setMissPenaltyNs(Math.max(1, Number(e.target.value) || 1))}
                  style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--surface-2)', color: 'var(--ink)', fontFamily: MONO }}
                />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: MONO, fontSize: 12.5 }}>
                <span style={{ color: 'var(--muted)' }}>Hit Rate: <strong>{hitRateInput}%</strong> (Miss: {(missRate * 100).toFixed(2)}%)</span>
                <input
                  type="range"
                  min={50}
                  max={99.99}
                  step={0.1}
                  value={hitRateInput}
                  onChange={(e) => setHitRateInput(Number(e.target.value))}
                />
              </label>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
              <div className="stat-card" style={{ padding: '12px 14px' }}>
                <span className="stat-lbl">Effective Access Time (AMAT)</span>
                <span className="stat-val" style={{ fontSize: 24, color: 'var(--accent)' }}>
                  {amatNs >= 1000 ? `${(amatNs / 1000).toFixed(2)} µs` : `${amatNs.toFixed(2)} ns`}
                </span>
                <span className="stat-sub" style={{ fontFamily: MONO }}>
                  = {hitTimeNs} + {(missRate * 100).toFixed(2)}% × {missPenaltyNs}
                </span>
              </div>
              <div className="stat-card" style={{ padding: '12px 14px' }}>
                <span className="stat-lbl">Speedup vs. Lower Level Alone</span>
                <span className="stat-val" style={{ fontSize: 24, color: 'var(--emerald)' }}>
                  {(missPenaltyNs / Math.max(0.01, amatNs)).toFixed(1)}×
                </span>
                <span className="stat-sub" style={{ fontFamily: MONO }}>
                  Lower alone = {missPenaltyNs} ns
                </span>
              </div>
            </div>

            <div className="arabic-note" style={{ '--card-accent': 'var(--accent)' } as CSSProperties}>
              <BiDiText
                text={`شوف قوة الهرمية الذاكرية في القيم الحالية: رغم إن المستوى الأبطأ بياخد \`${missPenaltyNs} ns\` مقارنة بـ \`${hitTimeNs} ns\` في المستوى الأعلى، بمجرد ما الـ **Hit Rate** يوصل \`${hitRateInput.toFixed(2)}%\` بينزل متوسط زمن الوصول لـ **\`${amatNs >= 1000 ? `${(amatNs / 1000).toFixed(2)} µs` : `${amatNs.toFixed(2)} ns`}\`** فقط — يعني تسريع **\`${(missPenaltyNs / Math.max(0.01, amatNs)).toFixed(1)}×\`** بسرعة قريبة من المستوى السريع وبسعة وسعر المستوى الأرخص!`}
                block
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
