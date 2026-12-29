import { useId } from 'react'
import { GitBranch } from 'lucide-react'
import type { PipeCell, PipelineSpec } from '../types'
import { BiDiText } from './BiDiText'

const MONO = 'var(--font-mono)'
const EN = 'var(--font-en)'

const CELL_W = 62
const CELL_H = 30
const COL_GAP = 12
const COL_STEP = CELL_W + COL_GAP
const HEADER_H = 38
const PAD_X = 16
const PAD_TOP = 10
const PAD_BOTTOM = 16

type ActiveStage = 'IF' | 'ID' | 'EX' | 'MEM' | 'WB'

const STAGE_VISUAL: Record<ActiveStage, { fill: string; stroke: string; accent: string }> = {
  IF: { fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)', accent: 'var(--diag-blue)' },
  ID: { fill: 'var(--diag-violet-fill)', stroke: 'var(--diag-violet)', accent: 'var(--diag-violet)' },
  EX: { fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)', accent: 'var(--diag-amber)' },
  MEM: { fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)', accent: 'var(--diag-emerald)' },
  WB: { fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)', accent: 'var(--diag-rose)' },
}

const ACTIVE_STAGES: ActiveStage[] = ['IF', 'ID', 'EX', 'MEM', 'WB']

function isActiveStage(cell: PipeCell): cell is ActiveStage {
  return cell === 'IF' || cell === 'ID' || cell === 'EX' || cell === 'MEM' || cell === 'WB'
}

interface PlacedLabel {
  gapIdx: number
  x1: number
  x2: number
}

export function PipelineDiagram({
  title,
  spec,
  caption,
  compact = false,
}: {
  title?: string
  spec: PipelineSpec
  caption?: string
  compact?: boolean
}) {
  const rawId = useId()
  const uid = 'pd' + rawId.replace(/[^a-zA-Z0-9]/g, '')

  const cycles = Math.max(1, spec.cycles)
  const rows = spec.rows
  const forwards = (spec.forwards ?? []).filter(
    (f) =>
      f.fromRow >= 0 &&
      f.fromRow < rows.length &&
      f.toRow >= 0 &&
      f.toRow < rows.length &&
      f.fromCycle >= 1 &&
      f.fromCycle <= cycles &&
      f.toCycle >= 1 &&
      f.toCycle <= cycles,
  )

  const highlightSet = new Set(
    (spec.highlightCycles ?? []).filter((c) => c >= 1 && c <= cycles),
  )

  const hasStall = rows.some((r) => r.cells.some((c) => c === 'stall'))
  const hasFlush = rows.some((r) => r.cells.some((c) => c === 'flush'))
  const hasForwards = forwards.length > 0
  const hasForwardLabels = forwards.some((f) => Boolean(f.label && f.label.trim()))
  const hasNotes = rows.some((r) => Boolean(r.note && r.note.trim()))

  const maxInstrLen = rows.reduce((m, r) => Math.max(m, r.instr.length), 0)
  const instrColW = Math.max(200, Math.min(276, Math.ceil(maxInstrLen * 7.6) + 46))

  const maxNoteLen = hasNotes
    ? rows.reduce((m, r) => Math.max(m, (r.note ?? '').trim().length), 0)
    : 0
  const noteColW = hasNotes ? Math.max(116, Math.min(260, Math.ceil(maxNoteLen * 7.4) + 28)) : 0

  const rowGap = hasForwardLabels ? 24 : hasForwards ? 16 : 12
  const rowStep = CELL_H + rowGap

  const gridX = PAD_X + instrColW + 12
  const gridW = cycles * COL_STEP - COL_GAP
  const gridRight = gridX + gridW
  const noteX = gridRight + 16
  const svgW = (hasNotes ? noteX + noteColW : gridRight) + PAD_X

  const bodyTop = PAD_TOP + HEADER_H
  const bodyH = rows.length > 0 ? rows.length * rowStep - rowGap : 0
  const svgH = bodyTop + bodyH + PAD_BOTTOM + (hasForwardLabels ? 6 : 0)

  const cellX = (cycle1Based: number) => gridX + (cycle1Based - 1) * COL_STEP
  const rowTopY = (rowIdx: number) => bodyTop + rowIdx * rowStep
  const rowCenterY = (rowIdx: number) => rowTopY(rowIdx) + CELL_H / 2
  const gapCenterY = (gapIdx: number) => {
    // gapIdx = k sits between row k and row k + 1
    if (gapIdx < 0) return bodyTop - 10
    if (gapIdx >= rows.length - 1) return bodyTop + bodyH + 10
    return rowTopY(gapIdx) + CELL_H + rowGap / 2
  }

  // Track gutter occupancy so multiple arrows sharing a gutter don't overlap identically
  const gutterCounts = new Map<string, number>()
  const placedLabels: PlacedLabel[] = []

  const renderedForwards = forwards.map((f, idx) => {
    const x1 = cellX(f.fromCycle) + CELL_W
    const y1 = rowCenterY(f.fromRow)
    const x2 = cellX(f.toCycle)
    const y2 = rowCenterY(f.toRow)

    const gutterKey = `${f.fromCycle}-${f.toCycle}`
    const seen = gutterCounts.get(gutterKey) ?? 0
    gutterCounts.set(gutterKey, seen + 1)
    const jitter = seen === 0 ? 0 : seen % 2 === 1 ? 3 : -3

    const goingDown = f.toRow >= f.fromRow
    const minRow = Math.min(f.fromRow, f.toRow)
    const maxRow = Math.max(f.fromRow, f.toRow)
    const targetGapIdx = goingDown ? Math.max(0, f.toRow - 1) : Math.min(rows.length - 2, f.toRow)
    const laneY = gapCenterY(targetGapIdx) + (seen > 0 ? (seen % 2 === 1 ? -2 : 2) : 0)

    let pathD: string
    let anchorX: number

    if (f.toCycle === f.fromCycle + 1 && f.fromRow !== f.toRow) {
      // Standard adjacent-cycle forwarding (EX->EX or MEM->EX): smooth S-curve inside the vertical gutter
      const midX = (x1 + x2) / 2 + jitter
      const exitY = y1 + (goingDown ? 3 : -3)
      const enterY = y2 + (goingDown ? -2 : 2)
      pathD = `M ${x1} ${exitY} C ${midX} ${exitY}, ${midX} ${enterY}, ${x2 - 1} ${enterY}`
      anchorX = midX
    } else if (f.toCycle > f.fromCycle + 1) {
      // Multi-cycle forward: route through right gutter -> horizontal inter-row lane -> target left gutter
      const g1 = x1 + COL_GAP / 2 + jitter
      const g2 = x2 - COL_GAP / 2 + jitter
      const r = 6
      const dirY = laneY >= y1 ? 1 : -1
      const dirY2 = y2 >= laneY ? 1 : -1
      pathD = [
        `M ${x1} ${y1}`,
        `Q ${g1} ${y1}, ${g1} ${y1 + dirY * Math.min(r, Math.abs(laneY - y1) / 2)}`,
        `L ${g1} ${laneY - dirY * r}`,
        `Q ${g1} ${laneY}, ${g1 + r} ${laneY}`,
        `L ${g2 - r} ${laneY}`,
        `Q ${g2} ${laneY}, ${g2} ${laneY + dirY2 * r}`,
        `L ${g2} ${y2 - dirY2 * Math.min(r, Math.abs(y2 - laneY) / 2)}`,
        `Q ${g2} ${y2}, ${x2 - 1} ${y2}`,
      ].join(' ')
      anchorX = (g1 + g2) / 2
    } else {
      // Same-cycle or backward edge case: route cleanly via inter-row lane from right edge to left edge
      const g1 = x1 + COL_GAP / 2 + jitter
      const g2 = x2 - COL_GAP / 2 + jitter
      const r = 6
      const dirY = laneY >= y1 ? 1 : -1
      const dirY2 = y2 >= laneY ? 1 : -1
      pathD = [
        `M ${x1} ${y1}`,
        `Q ${g1} ${y1}, ${g1} ${y1 + dirY * Math.min(r, Math.abs(laneY - y1) / 2)}`,
        `L ${g1} ${laneY - dirY * r}`,
        `Q ${g1} ${laneY}, ${g1 - r} ${laneY}`,
        `L ${g2 + r} ${laneY}`,
        `Q ${g2} ${laneY}, ${g2} ${laneY + dirY2 * r}`,
        `L ${g2} ${y2 - dirY2 * Math.min(r, Math.abs(y2 - laneY) / 2)}`,
        `Q ${g2} ${y2}, ${x2 - 1} ${y2}`,
      ].join(' ')
      anchorX = (g1 + g2) / 2
    }

    // Place optional label strictly inside an inter-row horizontal gap without colliding with cells or other labels
    let labelBox: { text: string; x: number; y: number; w: number; h: number } | null = null
    const rawLabel = f.label?.trim()
    if (rawLabel) {
      const pillW = Math.max(38, Math.ceil(rawLabel.length * 7.2) + 14)
      const pillH = 18
      const candidateGaps: number[] = []
      if (f.fromRow !== f.toRow) {
        candidateGaps.push(targetGapIdx)
        for (let g = minRow; g < maxRow; g++) {
          if (g !== targetGapIdx) candidateGaps.push(g)
        }
      } else {
        candidateGaps.push(f.fromRow > 0 ? f.fromRow - 1 : 0)
      }

      const clampX = (cx: number) =>
        Math.max(gridX + pillW / 2, Math.min(gridRight - pillW / 2, cx))

      let chosenGap = candidateGaps[0] ?? 0
      let chosenCx = clampX(anchorX)
      let placed = false

      for (const gapIdx of candidateGaps) {
        const cx = clampX(anchorX)
        const lx1 = cx - pillW / 2 - 3
        const lx2 = cx + pillW / 2 + 3
        const collides = placedLabels.some(
          (p) => p.gapIdx === gapIdx && !(lx2 < p.x1 || lx1 > p.x2),
        )
        if (!collides) {
          chosenGap = gapIdx
          chosenCx = cx
          placed = true
          break
        }
      }

      if (!placed) {
        // Fallback: shift horizontally in targetGapIdx until clear
        const baseGap = candidateGaps[0] ?? 0
        chosenGap = baseGap
        let cx = clampX(anchorX)
        for (const shift of [pillW + 8, -(pillW + 8), 2 * (pillW + 8), -2 * (pillW + 8)]) {
          const tryCx = clampX(anchorX + shift)
          const lx1 = tryCx - pillW / 2 - 3
          const lx2 = tryCx + pillW / 2 + 3
          const collides = placedLabels.some(
            (p) => p.gapIdx === baseGap && !(lx2 < p.x1 || lx1 > p.x2),
          )
          if (!collides) {
            cx = tryCx
            break
          }
        }
        chosenCx = cx
      }

      placedLabels.push({
        gapIdx: chosenGap,
        x1: chosenCx - pillW / 2,
        x2: chosenCx + pillW / 2,
      })

      labelBox = {
        text: rawLabel,
        x: chosenCx,
        y: gapCenterY(chosenGap),
        w: pillW,
        h: pillH,
      }
    }

    return {
      idx,
      x1,
      y1: y1 + (f.toCycle === f.fromCycle + 1 && f.fromRow !== f.toRow ? (goingDown ? 3 : -3) : 0),
      pathD,
      labelBox,
    }
  })

  return (
    <figure className={`diagram-figure pipeline-diagram${compact ? ' pipeline-diagram--compact' : ''}`}>
      <div className="diagram-header pipeline-diagram-header">
        <div className="row" style={{ gap: 8, minWidth: 0 }}>
          <GitBranch size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} aria-hidden />
          <strong style={{ minWidth: 0 }}>
            <BiDiText text={title ?? 'Pipeline Timing Diagram'} />
          </strong>
        </div>

        <div className="pipeline-diagram-meta" dir="ltr">
          <span className="badge blue" style={{ fontFamily: MONO }}>
            {cycles} {cycles === 1 ? 'cycle' : 'cycles'}
          </span>
          {hasForwards && (
            <span className="badge emerald" style={{ fontFamily: MONO }}>
              {forwards.length} {forwards.length === 1 ? 'forward' : 'forwards'}
            </span>
          )}
        </div>
      </div>

      {/* Compact Stage Legend Strip */}
      <div className="pipeline-legend" dir="ltr" aria-hidden>
        {ACTIVE_STAGES.map((st) => (
          <span key={st} className="pipeline-legend-item">
            <span
              className="pipeline-legend-swatch"
              style={{
                background: STAGE_VISUAL[st].fill,
                borderColor: STAGE_VISUAL[st].stroke,
              }}
            />
            <span>{st}</span>
          </span>
        ))}
        {hasStall && (
          <span className="pipeline-legend-item">
            <span className="pipeline-legend-swatch pipeline-legend-swatch--stall" />
            <span>stall (bubble)</span>
          </span>
        )}
        {hasFlush && (
          <span className="pipeline-legend-item">
            <span className="pipeline-legend-swatch pipeline-legend-swatch--flush" />
            <span>flush</span>
          </span>
        )}
        {hasForwards && (
          <span className="pipeline-legend-item">
            <span className="pipeline-legend-arrow" />
            <span>forward</span>
          </span>
        )}
      </div>

      {/* Horizontally Scrollable SVG Container */}
      <div className="pipeline-diagram-scroll" dir="ltr">
        <svg
          width={svgW}
          height={svgH}
          viewBox={`0 0 ${svgW} ${svgH}`}
          role="img"
          aria-label={title ? `Pipeline timing diagram: ${title}` : `Pipeline timing diagram across ${cycles} clock cycles`}
          style={{
            display: 'block',
            width: svgW,
            minWidth: svgW,
            height: svgH,
            margin: '0 auto',
          }}
        >
          <defs>
            <pattern
              id={`${uid}-hatch`}
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="8" height="8" fill="var(--diag-box)" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="var(--diag-muted)"
                strokeWidth="2.2"
                strokeOpacity="0.34"
              />
            </pattern>

            <marker
              id={`${uid}-fwd`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diag-emerald)" />
            </marker>

            <clipPath id={`${uid}-instr-clip`}>
              <rect x={PAD_X} y={0} width={instrColW - 4} height={svgH} />
            </clipPath>
          </defs>

          {/* Highlighted cycle columns behind grid */}
          {Array.from(highlightSet).map((cc) => {
            const hx = cellX(cc) - COL_GAP / 2 + 1
            return (
              <rect
                key={`hl-${cc}`}
                x={hx}
                y={PAD_TOP + 2}
                width={COL_STEP - 2}
                height={HEADER_H + bodyH + 6}
                rx={9}
                fill="var(--accent-soft)"
                stroke="var(--accent-border)"
                strokeWidth={1}
              />
            )
          })}

          {/* Alternating subtle row stripes */}
          {rows.map((_, ri) =>
            ri % 2 === 1 ? (
              <rect
                key={`stripe-${ri}`}
                x={PAD_X - 4}
                y={rowTopY(ri) - 4}
                width={svgW - 2 * PAD_X + 8}
                height={CELL_H + 8}
                rx={7}
                fill="var(--diag-box)"
                fillOpacity={0.42}
              />
            ) : null,
          )}

          {/* Subtle vertical cycle guide lines */}
          {Array.from({ length: cycles }, (_, i) => {
            const lx = gridX + i * COL_STEP - COL_GAP / 2
            return (
              <line
                key={`vg-${i}`}
                x1={lx}
                y1={PAD_TOP + 6}
                x2={lx}
                y2={bodyTop + bodyH + 4}
                stroke="var(--diag-stroke)"
                strokeWidth={1}
                strokeOpacity={0.35}
              />
            )
          })}

          {/* Header Separator Line */}
          <line
            x1={PAD_X}
            y1={bodyTop - 8}
            x2={svgW - PAD_X}
            y2={bodyTop - 8}
            stroke="var(--diag-stroke)"
            strokeWidth={1.2}
          />

          {/* Column Headers */}
          <text
            x={PAD_X + 4}
            y={PAD_TOP + 21}
            fill="var(--diag-muted)"
            fontSize={12}
            fontFamily={MONO}
            fontWeight={700}
          >
            Instruction
          </text>

          {Array.from({ length: cycles }, (_, i) => {
            const cc = i + 1
            const isHl = highlightSet.has(cc)
            return (
              <text
                key={`cc-${cc}`}
                x={cellX(cc) + CELL_W / 2}
                y={PAD_TOP + 21}
                textAnchor="middle"
                fill={isHl ? 'var(--accent)' : 'var(--diag-muted)'}
                fontSize={12}
                fontFamily={MONO}
                fontWeight={isHl ? 800 : 700}
              >
                CC{cc}
              </text>
            )
          })}

          {hasNotes && (
            <text
              x={noteX}
              y={PAD_TOP + 21}
              fill="var(--diag-muted)"
              fontSize={12}
              fontFamily={MONO}
              fontWeight={700}
            >
              Note
            </text>
          )}

          {/* Instruction Labels, Stage Cells, and Optional Row Notes */}
          {rows.map((row, ri) => {
            const yTop = rowTopY(ri)
            const yMid = rowCenterY(ri)
            return (
              <g key={`row-${ri}`}>
                {/* Instruction column (clipped safely inside column width) */}
                <g clipPath={`url(#${uid}-instr-clip)`}>
                  <text
                    x={PAD_X + 4}
                    y={yMid + 4}
                    fill="var(--diag-muted)"
                    fontSize={12}
                    fontFamily={MONO}
                    fontWeight={600}
                  >
                    I{ri + 1}
                  </text>
                  <text
                    x={PAD_X + 30}
                    y={yMid + 4}
                    fill="var(--diag-ink)"
                    fontSize={12.5}
                    fontFamily={MONO}
                    fontWeight={600}
                  >
                    <title>{row.instr}</title>
                    {row.instr}
                  </text>
                </g>

                {/* Cycle Stage Cells */}
                {Array.from({ length: cycles }, (_, ci) => {
                  const cell: PipeCell = row.cells[ci] ?? ''
                  if (!cell) return null
                  const cx = cellX(ci + 1)

                  if (isActiveStage(cell)) {
                    const vis = STAGE_VISUAL[cell]
                    return (
                      <g key={`c-${ri}-${ci}`}>
                        <rect
                          x={cx}
                          y={yTop}
                          width={CELL_W}
                          height={CELL_H}
                          rx={7}
                          fill={vis.fill}
                          stroke={vis.stroke}
                          strokeWidth={1.65}
                        />
                        <text
                          x={cx + CELL_W / 2}
                          y={yMid + 4.5}
                          textAnchor="middle"
                          fill="var(--diag-ink)"
                          fontSize={13}
                          fontFamily={MONO}
                          fontWeight={800}
                        >
                          {cell}
                        </text>
                      </g>
                    )
                  }

                  if (cell === 'stall') {
                    return (
                      <g key={`c-${ri}-${ci}`}>
                        <rect
                          x={cx}
                          y={yTop}
                          width={CELL_W}
                          height={CELL_H}
                          rx={7}
                          fill={`url(#${uid}-hatch)`}
                          stroke="var(--diag-muted)"
                          strokeWidth={1.5}
                          strokeDasharray="4 3"
                        />
                        <rect
                          x={cx + 8}
                          y={yTop + 6}
                          width={CELL_W - 16}
                          height={CELL_H - 12}
                          rx={4}
                          fill="var(--diag-box)"
                          fillOpacity={0.9}
                        />
                        <text
                          x={cx + CELL_W / 2}
                          y={yMid + 4}
                          textAnchor="middle"
                          fill="var(--diag-ink)"
                          fontSize={12}
                          fontFamily={MONO}
                          fontWeight={700}
                        >
                          stall
                        </text>
                      </g>
                    )
                  }

                  if (cell === 'flush') {
                    return (
                      <g key={`c-${ri}-${ci}`}>
                        <rect
                          x={cx}
                          y={yTop}
                          width={CELL_W}
                          height={CELL_H}
                          rx={7}
                          fill="var(--diag-rose-fill)"
                          fillOpacity={0.65}
                          stroke="var(--diag-rose)"
                          strokeWidth={1.65}
                          strokeDasharray="5 3"
                        />
                        <text
                          x={cx + CELL_W / 2}
                          y={yMid + 4}
                          textAnchor="middle"
                          fill="var(--diag-rose)"
                          fontSize={12}
                          fontFamily={MONO}
                          fontWeight={700}
                        >
                          flush
                        </text>
                      </g>
                    )
                  }

                  return null
                })}

                {/* Optional Row Note */}
                {hasNotes && row.note && (
                  <text
                    x={noteX}
                    y={yMid + 4}
                    fill="var(--diag-muted)"
                    fontSize={12}
                    fontFamily={EN}
                    fontWeight={500}
                  >
                    {row.note}
                  </text>
                )}
              </g>
            )
          })}

          {/* Forwarding Arrows Overlay */}
          {renderedForwards.map((fw) => (
            <g key={`fw-${fw.idx}`}>
              {/* Background halo for clean schematic legibility */}
              <path
                d={fw.pathD}
                fill="none"
                stroke="var(--diag-bg)"
                strokeWidth={4.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={fw.pathD}
                fill="none"
                stroke="var(--diag-emerald)"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd={`url(#${uid}-fwd)`}
              />
              <circle
                cx={fw.x1}
                cy={fw.y1}
                r={3.2}
                fill="var(--diag-emerald)"
                stroke="var(--diag-bg)"
                strokeWidth={1.2}
              />
            </g>
          ))}

          {/* Forwarding Labels (drawn above all arrow paths so never crossed) */}
          {renderedForwards.map((fw) =>
            fw.labelBox ? (
              <g key={`fwl-${fw.idx}`}>
                <rect
                  x={fw.labelBox.x - fw.labelBox.w / 2}
                  y={fw.labelBox.y - fw.labelBox.h / 2}
                  width={fw.labelBox.w}
                  height={fw.labelBox.h}
                  rx={5}
                  fill="var(--diag-bg)"
                />
                <rect
                  x={fw.labelBox.x - fw.labelBox.w / 2}
                  y={fw.labelBox.y - fw.labelBox.h / 2}
                  width={fw.labelBox.w}
                  height={fw.labelBox.h}
                  rx={5}
                  fill="var(--diag-emerald-fill)"
                  stroke="var(--diag-emerald)"
                  strokeWidth={1.15}
                />
                <text
                  x={fw.labelBox.x}
                  y={fw.labelBox.y + 4}
                  textAnchor="middle"
                  fill="var(--diag-ink)"
                  fontSize={12}
                  fontFamily={MONO}
                  fontWeight={700}
                >
                  {fw.labelBox.text}
                </text>
              </g>
            ) : null,
          )}
        </svg>
      </div>

      {caption && (
        <figcaption className="diagram-caption">
          <BiDiText text={caption} block />
        </figcaption>
      )}
    </figure>
  )
}
