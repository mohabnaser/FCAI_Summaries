import { useId } from 'react'
import type { DiagramVariant } from '../types'
import { BiDiText } from './BiDiText'

const MONO = 'var(--font-mono)'
const EN = 'var(--font-en)'

const DEFAULT_TITLES: Record<DiagramVariant, string> = {
  cpu: 'Five Classic Components of a Computer',
  memory: 'CPU Registers & Word-Aligned Memory (lw & sw)',
  'chip-yield': 'Silicon Wafer & Chip Yield Equations',
  'power-wall': 'The Power Wall & Shift to Multicore',
  'amdahl-bar': "Amdahl's Law & Speedup Ceiling",
  endian: 'Byte Ordering: Big Endian vs Little Endian',
  formats: 'MIPS 32-bit Instruction Formats (R / I / J)',
  branch: 'PC-Relative Branch Target Calculation Path',
  'addressing-modes': 'Five MIPS Addressing Modes',
  'll-sc-timeline': 'Atomic Synchronization Timeline (ll / sc)',
  'translation-pipeline': 'Program Translation Pipeline (C to Memory)',
  'datapath-overview': 'Abstract MIPS Datapath & Edge-Triggered Clocking (§4.1)',
  'datapath-single-cycle': 'MIPS Single-Cycle Datapath — Black Data Paths Only (§4.3)',
  'datapath-control': 'Single-Cycle Control Unit, 2-Level ALU Control & Jump MUX (§4.4)',
  'pipeline-stages': 'Laundry Analogy & 5-Stage MIPS Pipeline Comparison (§4.5)',
  'pipelined-control': 'Pipelined Datapath, Pipeline Registers, Write-Reg Fix & EX/M/WB Control (§4.6)',
  'forwarding-paths': 'Pipeline Forwarding Unit & 3-to-1 ALU Muxes (§4.7)',
  'load-use-stall': 'Load-Use Data Hazard: Backward Fail vs. 1-Cycle Bubble (§4.7)',
  'branch-2bit-fsm': 'Early Branch Resolution (ID) & 2-Bit Saturating Counter FSM (§4.8)',
  'exception-pipeline': 'Pipelined Exception Handling: IF/ID/EX Flush, Cause, EPC & 0x80000180 (§4.9)',
  'memory-hierarchy': 'Memory Hierarchy Pyramid & Two-Level Block Transfer (§5.1)',
  'memory-tech-pyramid': 'Memory Technologies: Latency/Cost Gap & DRAM Bank Architecture (§5.2)',
  'matrix-stride-layout': 'Row-Major vs. Column-Major Layout, Loop Interchange & Cache Blocking (§5.14)',
}

function ArrowDefs({ uid }: { uid: string }) {
  const colors = [
    { key: 'blue', fill: 'var(--diag-blue)' },
    { key: 'emerald', fill: 'var(--diag-emerald)' },
    { key: 'amber', fill: 'var(--diag-amber)' },
    { key: 'rose', fill: 'var(--diag-rose)' },
    { key: 'violet', fill: 'var(--diag-violet)' },
    { key: 'muted', fill: 'var(--diag-muted)' },
  ]
  return (
    <defs>
      {colors.map((c) => (
        <marker
          key={c.key}
          id={`${uid}-${c.key}`}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={c.fill} />
        </marker>
      ))}
    </defs>
  )
}

function SvgBox({
  x,
  y,
  w,
  h,
  title,
  sub,
  fill = 'var(--diag-box)',
  stroke = 'var(--diag-stroke)',
  titleColor = 'var(--diag-ink)',
  subColor = 'var(--diag-muted)',
  titleSize = 14,
  radius = 10,
  monoTitle = false,
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  sub?: string
  fill?: string
  stroke?: string
  titleColor?: string
  subColor?: string
  titleSize?: number
  radius?: number
  monoTitle?: boolean
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={radius} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 5 : y + h / 2 + 5}
        textAnchor="middle"
        fill={titleColor}
        fontSize={titleSize}
        fontWeight={700}
        fontFamily={monoTitle ? MONO : EN}
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 16}
          textAnchor="middle"
          fill={subColor}
          fontSize={12}
          fontFamily={MONO}
        >
          {sub}
        </text>
      )}
    </g>
  )
}

/* 1. Five Classic Components of a Computer */
function CpuDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 840 375" role="img" aria-label="Five Classic Components of a Computer">
      <ArrowDefs uid={uid} />
      <text x={420} y={26} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        Five Classic Components of a Computer (Patterson &amp; Hennessy)
      </text>

      {/* Input & Output (P&H Fig. 1.5: Input -> Memory -> Output; Control directs all 4) */}
      <SvgBox
        x={22}
        y={252}
        w={136}
        h={78}
        title="Input"
        sub="Keyboard · Sensor"
        fill="var(--diag-box)"
        stroke="var(--diag-stroke)"
      />
      <SvgBox
        x={682}
        y={252}
        w={136}
        h={78}
        title="Output"
        sub="Display · Network"
        fill="var(--diag-box)"
        stroke="var(--diag-stroke)"
      />

      {/* Processor Container */}
      <rect
        x={204}
        y={46}
        width={432}
        height={162}
        rx={14}
        fill="var(--diag-box)"
        stroke="var(--diag-blue)"
        strokeWidth={2}
      />
      <rect x={338} y={54} width={164} height={24} rx={12} fill="var(--diag-blue-fill)" />
      <text x={420} y={70} textAnchor="middle" fill="var(--diag-blue)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        PROCESSOR (CPU)
      </text>

      <SvgBox
        x={226}
        y={92}
        w={170}
        h={98}
        title="Control"
        sub="Directs All 4 Units"
        fill="var(--diag-amber-fill)"
        stroke="var(--diag-amber)"
        titleColor="var(--diag-ink)"
      />
      <SvgBox
        x={430}
        y={92}
        w={186}
        h={98}
        title="Datapath"
        sub="ALU + Registers"
        fill="var(--diag-blue-fill)"
        stroke="var(--diag-blue)"
        titleColor="var(--diag-ink)"
      />

      {/* Memory */}
      <SvgBox
        x={240}
        y={260}
        w={360}
        h={70}
        title="Main Memory (DRAM)"
        sub="Stores Instructions + Data"
        fill="var(--diag-emerald-fill)"
        stroke="var(--diag-emerald)"
        titleColor="var(--diag-ink)"
      />

      {/* Solid Data Arrows: Input -> Memory -> Output (P&H Fig. 1.5) */}
      <line x1={158} y1={295} x2={237} y2={295} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <line x1={600} y1={295} x2={679} y2={295} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />

      {/* Bidirectional Datapath <-> Memory Data Bus */}
      <line x1={478} y1={208} x2={478} y2={257} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <line x1={556} y1={257} x2={556} y2={208} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <text x={470} y={238} textAnchor="end" fill="var(--diag-blue)" fontSize={12} fontFamily={MONO}>
        Addr / Store
      </text>
      <text x={564} y={238} textAnchor="start" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO}>
        Fetch / Load
      </text>

      {/* Dashed Control Signals: Control -> Datapath, Memory, Input, Output */}
      <line
        x1={396}
        y1={141}
        x2={427}
        y2={141}
        stroke="var(--diag-amber)"
        strokeWidth={2}
        strokeDasharray="5 4"
        markerEnd={`url(#${uid}-amber)`}
      />
      <path
        d="M 284 190 L 284 257"
        fill="none"
        stroke="var(--diag-amber)"
        strokeWidth={1.8}
        strokeDasharray="5 4"
        markerEnd={`url(#${uid}-amber)`}
      />
      <text x={292} y={238} fill="var(--diag-amber)" fontSize={12} fontFamily={MONO}>
        Mem Ctrl
      </text>
      <path
        d="M 226 141 L 90 141 L 90 249"
        fill="none"
        stroke="var(--diag-amber)"
        strokeWidth={1.7}
        strokeDasharray="5 4"
        markerEnd={`url(#${uid}-amber)`}
      />
      <path
        d="M 311 92 L 311 36 L 750 36 L 750 249"
        fill="none"
        stroke="var(--diag-amber)"
        strokeWidth={1.7}
        strokeDasharray="5 4"
        markerEnd={`url(#${uid}-amber)`}
      />

      {/* Legend */}
      <line x1={210} y1={362} x2={246} y2={362} stroke="var(--diag-blue)" strokeWidth={2.2} />
      <text x={254} y={366} fill="var(--diag-muted)" fontSize={12} fontFamily={EN}>
        Data &amp; Instructions
      </text>
      <line x1={430} y1={362} x2={466} y2={362} stroke="var(--diag-amber)" strokeWidth={2} strokeDasharray="5 4" />
      <text x={474} y={366} fill="var(--diag-muted)" fontSize={12} fontFamily={EN}>
        Control Signals
      </text>
    </svg>
  )
}

/* 2. FIXED: CPU Registers <-> Word-Aligned Memory (lw & sw directions) */
function MemoryDiagram({ uid }: { uid: string }) {
  const regs = [
    { name: '$zero', val: '0 (const)', hi: false },
    { name: '$t0', val: '0x00000042', hi: true },
    { name: '$s1', val: 'temp value', hi: false },
    { name: '$s3', val: 'Base = 0', hi: false },
    { name: '$sp', val: '0x7FFFFFFC', hi: false },
  ]
  const memWords = [
    { addr: '0', label: 'A[0]', val: 'Bytes 0..3', tone: 'none' as const },
    { addr: '4', label: 'A[1]', val: 'Bytes 4..7', tone: 'none' as const },
    { addr: '8', label: 'A[2]', val: '0x00000042', tone: 'emerald' as const },
    { addr: '12', label: 'A[3]', val: 'dest word', tone: 'amber' as const },
    { addr: '16', label: 'A[4]', val: 'Bytes 16..19', tone: 'none' as const },
  ]

  return (
    <svg viewBox="0 0 840 385" role="img" aria-label="CPU Registers and Word-Aligned Memory lw and sw">
      <ArrowDefs uid={uid} />
      <text x={420} y={26} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        Load / Store Architecture: Word-Aligned Memory (4 Bytes / Word)
      </text>

      {/* Register File */}
      <rect x={24} y={48} width={226} height={286} rx={14} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.8} />
      <text x={137} y={74} textAnchor="middle" fill="var(--diag-blue)" fontSize={14} fontFamily={EN} fontWeight={700}>
        CPU Registers (32×32b)
      </text>
      {regs.map((r, i) => {
        const y = 92 + i * 46
        return (
          <g key={r.name}>
            <rect
              x={38}
              y={y}
              width={198}
              height={36}
              rx={8}
              fill={r.hi ? 'var(--diag-blue-fill)' : 'var(--surface-2)'}
              stroke={r.hi ? 'var(--diag-blue)' : 'var(--diag-stroke)'}
              strokeWidth={r.hi ? 1.8 : 1.2}
            />
            <text x={50} y={y + 23} fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>
              {r.name}
            </text>
            <text x={224} y={y + 23} textAnchor="end" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              {r.val}
            </text>
          </g>
        )
      })}

      {/* Word-Aligned Memory */}
      <rect x={552} y={48} width={264} height={286} rx={14} fill="var(--diag-box)" stroke="var(--diag-emerald)" strokeWidth={1.8} />
      <text x={684} y={74} textAnchor="middle" fill="var(--diag-emerald)" fontSize={14} fontFamily={EN} fontWeight={700}>
        Main Memory (Byte-Addressed)
      </text>
      {memWords.map((w, i) => {
        const y = 92 + i * 46
        const fill =
          w.tone === 'emerald'
            ? 'var(--diag-emerald-fill)'
            : w.tone === 'amber'
              ? 'var(--diag-amber-fill)'
              : 'var(--surface-2)'
        const stroke =
          w.tone === 'emerald'
            ? 'var(--diag-emerald)'
            : w.tone === 'amber'
              ? 'var(--diag-amber)'
              : 'var(--diag-stroke)'
        return (
          <g key={w.addr}>
            <text x={582} y={y + 23} textAnchor="end" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={700}>
              {w.addr}
            </text>
            <rect x={592} y={y} width={210} height={36} rx={8} fill={fill} stroke={stroke} strokeWidth={w.tone === 'none' ? 1.2 : 1.8} />
            <text x={604} y={y + 23} fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>
              {w.label}
            </text>
            <text x={792} y={y + 23} textAnchor="end" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              {w.val}
            </text>
          </g>
        )
      })}

      {/* LW Arrow: Memory (Addr 8) -> Register ($t0) (POINTS LEFT!) */}
      <path
        d="M 550 202 C 460 202, 410 150, 254 150"
        fill="none"
        stroke="var(--diag-emerald)"
        strokeWidth={2.8}
        markerEnd={`url(#${uid}-emerald)`}
      />
      <rect x={302} y={96} width={198} height={46} rx={9} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.5} />
      <text x={401} y={116} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>
        lw $t0, 8($s3)
      </text>
      <text x={401} y={134} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={EN} fontWeight={700}>
        ← Memory to Register
      </text>

      {/* SW Arrow: Register ($t0) -> Memory (Addr 12) (POINTS RIGHT!) */}
      <path
        d="M 252 166 C 350 166, 430 248, 548 248"
        fill="none"
        stroke="var(--diag-amber)"
        strokeWidth={2.8}
        markerEnd={`url(#${uid}-amber)`}
      />
      <rect x={294} y={248} width={206} height={46} rx={9} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={1.5} />
      <text x={397} y={268} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>
        sw $t0, 12($s3)
      </text>
      <text x={397} y={286} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={EN} fontWeight={700}>
        Register to Memory →
      </text>

      <text x={420} y={365} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Effective Address = Base + Offset  ·  A[i] lives at Base + 4 × i (word-aligned)
      </text>
    </svg>
  )
}

/* 3. Silicon Wafer -> Die Grid + 3-Equation Yield Chain */
function ChipYieldDiagram({ uid }: { uid: string }) {
  const cx = 176
  const cy = 186
  const r = 126
  const defectiveSet = new Set(['2-2', '4-1', '5-4', '1-5', '3-6'])
  const dies: { key: string; x: number; y: number; bad: boolean }[] = []

  const size = 28
  const gap = 3
  const step = size + gap
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const dx = cx - 4 * step + col * step + 1
      const dy = cy - 4 * step + row * step + 1
      // Check all 4 corners lie inside wafer radius
      const corners = [
        [dx, dy],
        [dx + size, dy],
        [dx, dy + size],
        [dx + size, dy + size],
      ]
      const inside = corners.every(([px, py]) => (px - cx) ** 2 + (py - cy) ** 2 <= (r - 4) ** 2)
      if (inside) {
        const key = `${row}-${col}`
        dies.push({ key, x: dx, y: dy, bad: defectiveSet.has(key) })
      }
    }
  }

  return (
    <svg viewBox="0 0 840 370" role="img" aria-label="Silicon Wafer Dies and Yield Cost Equations">
      <ArrowDefs uid={uid} />
      <text x={420} y={26} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        IC Manufacturing: Silicon Wafer → Yield → Cost per Good Die
      </text>

      {/* Silicon Wafer */}
      <circle cx={cx} cy={cy} r={r} fill="var(--surface-2)" stroke="var(--diag-blue)" strokeWidth={2.2} />
      {dies.map((d) => (
        <g key={d.key}>
          <rect
            x={d.x}
            y={d.y}
            width={size}
            height={size}
            rx={3}
            fill={d.bad ? 'var(--diag-rose-fill)' : 'var(--diag-emerald-fill)'}
            stroke={d.bad ? 'var(--diag-rose)' : 'var(--diag-emerald)'}
            strokeWidth={1.3}
          />
          {d.bad && (
            <text
              x={d.x + size / 2}
              y={d.y + size / 2 + 5}
              textAnchor="middle"
              fill="var(--diag-rose)"
              fontSize={14}
              fontWeight={700}
              fontFamily={MONO}
            >
              ×
            </text>
          )}
        </g>
      ))}

      {/* Wafer Legend */}
      <rect x={68} y={332} width={16} height={16} rx={3} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" />
      <text x={92} y={345} fill="var(--diag-ink)" fontSize={12} fontFamily={EN}>
        Good Die
      </text>
      <rect x={182} y={332} width={16} height={16} rx={3} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" />
      <text x={206} y={345} fill="var(--diag-ink)" fontSize={12} fontFamily={EN}>
        Defective Die
      </text>

      {/* Arrow from wafer to equation chain */}
      <line x1={308} y1={186} x2={364} y2={186} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />

      {/* 3-Equation Chain */}
      <SvgBox
        x={372}
        y={52}
        w={442}
        h={78}
        title="1. Dies per Wafer"
        sub="Dies / Wafer  ≈  Wafer Area ÷ Die Area"
        fill="var(--diag-blue-fill)"
        stroke="var(--diag-blue)"
      />
      <line x1={593} y1={130} x2={593} y2={150} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />

      <SvgBox
        x={372}
        y={154}
        w={442}
        h={78}
        title="2. Wafer Yield (Fraction Working)"
        sub="Yield = 1 / [ 1 + (Defects/Area × Die Area / 2) ]²"
        fill="var(--diag-emerald-fill)"
        stroke="var(--diag-emerald)"
      />
      <line x1={593} y1={232} x2={593} y2={252} stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-rose)`} />

      <SvgBox
        x={372}
        y={256}
        w={442}
        h={84}
        title="3. Cost per Working Die (Non-Linear, up to ~Area³)"
        sub="Cost/Die = Cost/Wafer ÷ (Dies/Wafer × Yield)"
        fill="var(--diag-rose-fill)"
        stroke="var(--diag-rose)"
      />
    </svg>
  )
}

/* 4. Power Wall & Frequency Saturation -> Shift to Multicore */
function PowerWallDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 840 375" role="img" aria-label="Power Wall and Frequency Saturation to Multicore">
      <ArrowDefs uid={uid} />
      <text x={420} y={26} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        The Power Wall (~2004): Why Clock Rates Flattened &amp; Multicore Began
      </text>

      {/* Plot area */}
      <rect x={68} y={52} width={472} height={248} rx={10} fill="var(--diag-box)" stroke="var(--diag-stroke)" strokeWidth={1.4} />

      {/* Horizontal grid lines */}
      {[102, 152, 202, 252].map((gy) => (
        <line key={gy} x1={68} y1={gy} x2={540} y2={gy} stroke="var(--diag-stroke)" strokeWidth={0.8} strokeDasharray="4 4" opacity={0.6} />
      ))}

      {/* Power Wall Vertical Line (~2004) */}
      <line x1={302} y1={52} x2={302} y2={300} stroke="var(--diag-rose)" strokeWidth={2.2} strokeDasharray="6 4" />
      <rect x={224} y={58} width={156} height={26} rx={6} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" />
      <text x={302} y={76} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={EN} fontWeight={700}>
        Power Wall (~100 W)
      </text>

      {/* Dynamic Power curve (rose) */}
      <path
        d="M 82 284 C 150 264, 232 180, 302 96 L 528 96"
        fill="none"
        stroke="var(--diag-rose)"
        strokeWidth={2.8}
      />
      <text x={426} y={90} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={EN} fontWeight={700}>
        Power Capped (~100W)
      </text>

      {/* Clock Frequency curve (blue) */}
      <path
        d="M 82 276 C 160 250, 235 162, 302 122 L 528 118"
        fill="none"
        stroke="var(--diag-blue)"
        strokeWidth={2.8}
      />
      <text x={432} y={138} textAnchor="middle" fill="var(--diag-blue)" fontSize={12} fontFamily={EN} fontWeight={700}>
        Clock Rate Flat (~3–4 GHz)
      </text>

      {/* Cores / Chip curve (emerald) */}
      <path
        d="M 82 290 L 302 286 C 360 278, 440 226, 524 156"
        fill="none"
        stroke="var(--diag-emerald)"
        strokeWidth={3}
        markerEnd={`url(#${uid}-emerald)`}
      />
      <text x={442} y={248} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={EN} fontWeight={700}>
        Cores / Chip ↑ (Multicore)
      </text>

      {/* X-axis labels */}
      {[
        { x: 86, lbl: '1986' },
        { x: 194, lbl: '1995' },
        { x: 302, lbl: '2004' },
        { x: 414, lbl: '2014' },
        { x: 522, lbl: '2024' },
      ].map((t) => (
        <text key={t.lbl} x={t.x} y={320} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
          {t.lbl}
        </text>
      ))}
      <text x={30} y={178} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={EN} transform="rotate(-90 30 178)">
        Relative Level
      </text>

      {/* Right Summary Panel */}
      <rect x={562} y={52} width={256} height={248} rx={12} fill="var(--diag-box)" stroke="var(--diag-stroke)" strokeWidth={1.5} />
      <text x={690} y={78} textAnchor="middle" fill="var(--diag-ink)" fontSize={14} fontFamily={EN} fontWeight={700}>
        Dynamic Power Formula
      </text>
      <rect x={580} y={92} width={220} height={42} rx={8} fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" />
      <text x={690} y={118} textAnchor="middle" fill="var(--diag-ink)" fontSize={15} fontFamily={MONO} fontWeight={700}>
        P = ½ · C · V² · f
      </text>

      <rect x={580} y={148} width={220} height={42} rx={8} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" />
      <text x={690} y={166} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={EN} fontWeight={700}>
        Voltage V Hit Floor (~0.9V)
      </text>
      <text x={690} y={183} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        (Static leakage too high)
      </text>

      <rect x={580} y={204} width={220} height={42} rx={8} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" />
      <text x={690} y={222} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={EN} fontWeight={700}>
        Cannot Raise f Further
      </text>
      <text x={690} y={239} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Air cooling caps ~100 W
      </text>

      <rect x={580} y={258} width={220} height={32} rx={8} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" />
      <text x={690} y={279} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={EN} fontWeight={700}>
        → Shift to Multicore Parallelism
      </text>

      <text x={420} y={356} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Lowering V cuts Power quadratically (V²); when V stopped scaling, f hit the Power Wall
      </text>
    </svg>
  )
}

/* 5. Amdahl's Law Bar Split & 1/(1-f) Ceiling */
function AmdahlBarDiagram() {
  const barX = 188
  const barW = 616
  const unenhW = Math.round(barW * 0.2) // 20% immovable wall
  const enhW = barW - unenhW // 80%
  const shrunkW = Math.round(enhW / 4) // f/4 = 20%

  return (
    <svg viewBox="0 0 840 350" role="img" aria-label="Amdahl's Law Execution Time Split and Speedup Ceiling">
      <text x={420} y={26} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        Amdahl&apos;s Law Illustrated (Example: Enhanced Fraction f = 80%, Unenhanced 1 − f = 20%)
      </text>

      {/* Row 1: Before */}
      <text x={174} y={84} textAnchor="end" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>
        Original (100%)
      </text>
      <text x={174} y={102} textAnchor="end" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Speedup = 1.0×
      </text>
      <rect x={barX} y={62} width={unenhW} height={50} rx={8} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" strokeWidth={1.8} />
      <text x={barX + unenhW / 2} y={92} textAnchor="middle" fill="var(--diag-rose)" fontSize={13} fontFamily={MONO} fontWeight={700}>
        1−f = 20%
      </text>
      <rect x={barX + unenhW + 4} y={62} width={enhW - 4} height={50} rx={8} fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={1.8} />
      <text x={barX + unenhW + enhW / 2} y={92} textAnchor="middle" fill="var(--diag-ink)" fontSize={14} fontFamily={EN} fontWeight={700}>
        Enhanced Part  f = 80%
      </text>

      {/* Row 2: s = 4x */}
      <text x={174} y={162} textAnchor="end" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>
        Improve f by 4×
      </text>
      <text x={174} y={180} textAnchor="end" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        Speedup = 2.5×
      </text>
      <rect x={barX} y={140} width={unenhW} height={50} rx={8} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" strokeWidth={1.8} />
      <text x={barX + unenhW / 2} y={170} textAnchor="middle" fill="var(--diag-rose)" fontSize={13} fontFamily={MONO} fontWeight={700}>
        20% (Fixed)
      </text>
      <rect x={barX + unenhW + 4} y={140} width={shrunkW} height={50} rx={8} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.8} />
      <text x={barX + unenhW + 4 + shrunkW / 2} y={170} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>
        f/4 = 20%
      </text>
      <rect
        x={barX + unenhW + shrunkW + 8}
        y={140}
        width={enhW - shrunkW - 8}
        height={50}
        rx={8}
        fill="none"
        stroke="var(--diag-stroke)"
        strokeWidth={1.5}
        strokeDasharray="6 4"
      />
      <text x={barX + unenhW + shrunkW + (enhW - shrunkW) / 2} y={170} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO}>
        Saved 60%  →  T_new = 40%
      </text>

      {/* Row 3: s -> infinity */}
      <text x={174} y={240} textAnchor="end" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>
        Limit  s → ∞
      </text>
      <text x={174} y={258} textAnchor="end" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        Max = 5.0×
      </text>
      <rect x={barX} y={218} width={unenhW} height={50} rx={8} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" strokeWidth={2} />
      <text x={barX + unenhW / 2} y={248} textAnchor="middle" fill="var(--diag-rose)" fontSize={13} fontFamily={MONO} fontWeight={700}>
        20% Wall
      </text>
      <rect
        x={barX + unenhW + 4}
        y={218}
        width={enhW - 4}
        height={50}
        rx={8}
        fill="none"
        stroke="var(--diag-stroke)"
        strokeWidth={1.5}
        strokeDasharray="6 4"
      />
      <text x={barX + unenhW + enhW / 2} y={248} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO}>
        f / ∞ → 0%  ·  Ceiling S_max = 1 / (1 − f) = 1 / 0.2 = 5×
      </text>

      {/* Immovable Wall Vertical Guide */}
      <line x1={barX + unenhW + 2} y1={48} x2={barX + unenhW + 2} y2={284} stroke="var(--diag-rose)" strokeWidth={2.2} strokeDasharray="5 4" />

      {/* Bottom Summary Equation */}
      <rect x={110} y={296} width={620} height={38} rx={10} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.5} />
      <text x={420} y={320} textAnchor="middle" fill="var(--diag-ink)" fontSize={14} fontFamily={MONO} fontWeight={700}>
        T_new = T_old × [ (1 − f) + f / s ]    |    Speedup ≤ 1 / (1 − f)
      </text>
    </svg>
  )
}

/* 6. Endianness: Big Endian (MIPS) vs Little Endian (x86) for 0x12345678 */
function EndianDiagram({ uid }: { uid: string }) {
  const bytes = [
    { val: '12', tag: 'MSB', fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)' },
    { val: '34', tag: 'Byte 2', fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)' },
    { val: '56', tag: 'Byte 1', fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' },
    { val: '78', tag: 'LSB', fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' },
  ]
  const littleBytes = [...bytes].reverse()

  return (
    <svg viewBox="0 0 840 365" role="img" aria-label="Big Endian vs Little Endian for 0x12345678">
      <ArrowDefs uid={uid} />
      <text x={420} y={24} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        Storing 32-bit Word 0x12345678 Starting at Byte Address 1000
      </text>

      {/* Top 32-bit Register Word */}
      <text x={220} y={48} fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        MSB (Bits 31..24)
      </text>
      <text x={620} y={48} textAnchor="end" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        LSB (Bits 7..0)
      </text>
      {bytes.map((b, i) => {
        const x = 220 + i * 100
        return (
          <g key={b.val}>
            <rect x={x} y={56} width={96} height={50} rx={8} fill={b.fill} stroke={b.stroke} strokeWidth={1.8} />
            <text x={x + 48} y={84} textAnchor="middle" fill="var(--diag-ink)" fontSize={16} fontFamily={MONO} fontWeight={700}>
              0x{b.val}
            </text>
          </g>
        )
      })}

      {/* Split Arrows */}
      <path d="M 320 108 L 214 150" fill="none" stroke="var(--diag-blue)" strokeWidth={2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 520 108 L 626 150" fill="none" stroke="var(--diag-emerald)" strokeWidth={2} markerEnd={`url(#${uid}-emerald)`} />

      {/* Left: Big Endian (MIPS) */}
      <rect x={28} y={154} width={372} height={164} rx={14} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.8} />
      <text x={214} y={180} textAnchor="middle" fill="var(--diag-blue)" fontSize={15} fontFamily={EN} fontWeight={700}>
        Big Endian (MIPS · Network)
      </text>
      <text x={214} y={200} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        MSB (0x12) at lowest address 1000
      </text>
      {bytes.map((b, i) => {
        const x = 46 + i * 86
        return (
          <g key={`big-${b.val}`}>
            <text x={x + 39} y={226} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO} fontWeight={700}>
              {1000 + i}
            </text>
            <rect x={x} y={234} width={78} height={62} rx={8} fill={b.fill} stroke={b.stroke} strokeWidth={1.6} />
            <text x={x + 39} y={266} textAnchor="middle" fill="var(--diag-ink)" fontSize={16} fontFamily={MONO} fontWeight={700}>
              {b.val}
            </text>
            <text x={x + 39} y={286} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              {b.tag}
            </text>
          </g>
        )
      })}

      {/* Right: Little Endian (x86) */}
      <rect x={440} y={154} width={372} height={164} rx={14} fill="var(--diag-box)" stroke="var(--diag-emerald)" strokeWidth={1.8} />
      <text x={626} y={180} textAnchor="middle" fill="var(--diag-emerald)" fontSize={15} fontFamily={EN} fontWeight={700}>
        Little Endian (x86 · RISC-V)
      </text>
      <text x={626} y={200} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        LSB (0x78) at lowest address 1000
      </text>
      {littleBytes.map((b, i) => {
        const x = 458 + i * 86
        return (
          <g key={`lit-${b.val}`}>
            <text x={x + 39} y={226} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO} fontWeight={700}>
              {1000 + i}
            </text>
            <rect x={x} y={234} width={78} height={62} rx={8} fill={b.fill} stroke={b.stroke} strokeWidth={1.6} />
            <text x={x + 39} y={266} textAnchor="middle" fill="var(--diag-ink)" fontSize={16} fontFamily={MONO} fontWeight={700}>
              {b.val}
            </text>
            <text x={x + 39} y={286} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              {b.tag}
            </text>
          </g>
        )
      })}

      <text x={420} y={346} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Order of bits inside each byte never reverses — only the byte order across addresses 1000..1003!
      </text>
    </svg>
  )
}

/* 7. FIXED: All 3 MIPS 32-bit Instruction Formats (R, I, J) - Zero truncation, Dark Mode sharp */
function FormatsDiagram() {
  const scale = 24
  const startX = 92
  const rows = [
    {
      name: 'R-type',
      example: 'add $t0, $s1, $s2',
      fields: [
        { label: 'op', bits: 6, bin: '000000', fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' },
        { label: 'rs', bits: 5, bin: '10001', fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' },
        { label: 'rt', bits: 5, bin: '10010', fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)' },
        { label: 'rd', bits: 5, bin: '01000', fill: 'var(--diag-violet-fill)', stroke: 'var(--diag-violet)' },
        { label: 'shamt', bits: 5, bin: '00000', fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)' },
        { label: 'funct', bits: 6, bin: '100000', fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' },
      ],
    },
    {
      name: 'I-type',
      example: 'lw $t0, 32($s3)',
      fields: [
        { label: 'op', bits: 6, bin: '100011', fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' },
        { label: 'rs', bits: 5, bin: '10011', fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' },
        { label: 'rt', bits: 5, bin: '01000', fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)' },
        { label: 'constant / address (immediate)', bits: 16, bin: '0000 0000 0010 0000', fill: 'var(--diag-violet-fill)', stroke: 'var(--diag-violet)' },
      ],
    },
    {
      name: 'J-type',
      example: 'j 10000  (word index = 10000 ÷ 4 = 2500)',
      fields: [
        { label: 'op', bits: 6, bin: '000010', fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' },
        { label: 'target word address (26 bits)', bits: 26, bin: '00 0000 0000 0000 1001 1100 0100', fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)' },
      ],
    },
  ]

  const bitSpans = [
    { range: '31–26', start: 0, width: 6 },
    { range: '25–21', start: 6, width: 5 },
    { range: '20–16', start: 11, width: 5 },
    { range: '15–11', start: 16, width: 5 },
    { range: '10–6', start: 21, width: 5 },
    { range: '5–0', start: 26, width: 6 },
  ]

  return (
    <svg viewBox="0 0 884 405" role="img" aria-label="MIPS 32-bit R I J Instruction Formats">
      {/* Bit-span ruler centered over each R-format slice */}
      {bitSpans.map((sp) => (
        <text
          key={sp.range}
          x={startX + (sp.start + sp.width / 2) * scale}
          y={24}
          textAnchor="middle"
          fill="var(--diag-muted)"
          fontSize={12}
          fontFamily={MONO}
          fontWeight={700}
        >
          [{sp.range}]
        </text>
      ))}

      {rows.map((row, ri) => {
        const y = 56 + ri * 114
        let x = startX
        return (
          <g key={row.name}>
            <text x={16} y={y + 30} fill="var(--diag-blue)" fontSize={16} fontFamily={MONO} fontWeight={700}>
              {row.name}
            </text>
            <text x={startX} y={y - 8} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO} fontWeight={600}>
              Example: {row.example}
            </text>
            {row.fields.map((field) => {
              const w = field.bits * scale
              const curX = x
              x += w
              return (
                <g key={`${row.name}-${field.label}`}>
                  <rect
                    x={curX + 1}
                    y={y}
                    width={w - 2}
                    height={52}
                    rx={7}
                    fill={field.fill}
                    stroke={field.stroke}
                    strokeWidth={1.6}
                  />
                  <text
                    x={curX + w / 2}
                    y={y + 22}
                    textAnchor="middle"
                    fill="var(--diag-ink)"
                    fontSize={13}
                    fontWeight={700}
                    fontFamily={EN}
                  >
                    {field.label}
                  </text>
                  <text
                    x={curX + w / 2}
                    y={y + 42}
                    textAnchor="middle"
                    fill="var(--diag-muted)"
                    fontSize={12}
                    fontFamily={MONO}
                    fontWeight={600}
                  >
                    {field.bits} bits
                  </text>
                  <text
                    x={curX + w / 2}
                    y={y + 72}
                    textAnchor="middle"
                    fill="var(--diag-ink)"
                    fontSize={12}
                    fontFamily={MONO}
                  >
                    {field.bin}
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}

      <text x={442} y={392} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Every MIPS instruction is exactly 32 bits  ·  op (bits 31–26), rs (25–21), rt (20–16) never move!
      </text>
    </svg>
  )
}

/* 8. FIXED: PC-Relative Branch Target Path (Shift Left 2 feeds directly INTO Adder!) */
function BranchDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 860 355" role="img" aria-label="PC-Relative Branch Target Calculation Hardware Path">
      <ArrowDefs uid={uid} />
      <text x={430} y={26} textAnchor="middle" fill="var(--diag-blue)" fontSize={14} fontFamily={MONO} fontWeight={700}>
        Branch Target = (PC + 4) + (SignExtend(imm16) &lt;&lt; 2)
      </text>

      {/* Top Row: PC -> Adder (+4) -> 32-bit Branch Adder -> Target */}
      <SvgBox x={24} y={64} w={106} h={66} title="PC" sub="Current Addr" fill="var(--diag-box)" stroke="var(--diag-stroke)" />
      <SvgBox x={178} y={64} w={128} h={66} title="Adder (+4)" sub="PC + 4" fill="var(--diag-box)" stroke="var(--diag-blue)" />
      <SvgBox
        x={502}
        y={56}
        w={176}
        h={82}
        title="32-bit Branch Adder"
        sub="(PC + 4) + (imm × 4)"
        fill="var(--diag-blue-fill)"
        stroke="var(--diag-blue)"
      />
      <SvgBox
        x={724}
        y={64}
        w={116}
        h={66}
        title="Target Addr"
        sub="Next PC"
        fill="var(--diag-emerald-fill)"
        stroke="var(--diag-emerald)"
      />

      {/* Bottom Row: 16-bit Imm -> Sign-Extend -> Shift Left 2 */}
      <SvgBox
        x={24}
        y={224}
        w={144}
        h={66}
        title="16-bit Imm"
        sub="Signed Word Offset"
        fill="var(--diag-amber-fill)"
        stroke="var(--diag-amber)"
      />
      <SvgBox
        x={214}
        y={224}
        w={144}
        h={66}
        title="Sign-Extend"
        sub="16-bit → 32-bit"
        fill="var(--diag-violet-fill)"
        stroke="var(--diag-violet)"
      />
      <SvgBox
        x={404}
        y={224}
        w={144}
        h={66}
        title="Shift Left 2"
        sub="× 4 (Word → Byte)"
        fill="var(--diag-blue-fill)"
        stroke="var(--diag-blue)"
      />

      {/* Top Wires */}
      <line x1={130} y1={97} x2={175} y2={97} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <line x1={306} y1={97} x2={499} y2={97} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <text x={402} y={86} textAnchor="middle" fill="var(--diag-blue)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        PC + 4 (32 bits)
      </text>
      <line x1={678} y1={97} x2={721} y2={97} stroke="var(--diag-emerald)" strokeWidth={2.4} markerEnd={`url(#${uid}-emerald)`} />

      {/* Bottom Wires */}
      <line x1={168} y1={257} x2={211} y2={257} stroke="var(--diag-amber)" strokeWidth={2.2} markerEnd={`url(#${uid}-amber)`} />
      <line x1={358} y1={257} x2={401} y2={257} stroke="var(--diag-violet)" strokeWidth={2.2} markerEnd={`url(#${uid}-violet)`} />

      {/* FIXED Wire: Shift Left 2 -> DIRECTLY into bottom input of 32-bit Branch Adder */}
      <path
        d="M 548 257 L 590 257 L 590 141"
        fill="none"
        stroke="var(--diag-blue)"
        strokeWidth={2.4}
        markerEnd={`url(#${uid}-blue)`}
      />
      <text x={604} y={208} fill="var(--diag-blue)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        Byte Offset (imm × 4)
      </text>

      <text x={430} y={334} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Offset is always relative to (PC + 4)  ·  Negative 16-bit signed imm jumps backward for loops
      </text>
    </svg>
  )
}

/* 9. All 5 MIPS Addressing Modes */
function AddressingModesDiagram({ uid }: { uid: string }) {
  const modes = [
    {
      num: '1. Immediate',
      ex: 'addi $t0, $s1, 100',
      left: 'op | rs | rt | Imm16',
      mid: 'Direct Constant',
      right: 'Operand inside Instr.',
      fill: 'var(--diag-blue-fill)',
      stroke: 'var(--diag-blue)',
      arrow: 'blue',
    },
    {
      num: '2. Register',
      ex: 'add $t0, $s1, $s2',
      left: 'op | rs | rt | rd | ...',
      mid: 'Register Index',
      right: 'Register File [0..31]',
      fill: 'var(--diag-emerald-fill)',
      stroke: 'var(--diag-emerald)',
      arrow: 'emerald',
    },
    {
      num: '3. Base / Offset',
      ex: 'lw $t0, 8($s3)',
      left: 'Reg[rs] + SignExt(Imm16)',
      mid: 'Byte Address',
      right: 'Memory [Base + Offset]',
      fill: 'var(--diag-amber-fill)',
      stroke: 'var(--diag-amber)',
      arrow: 'amber',
    },
    {
      num: '4. PC-Relative',
      ex: 'beq $t0, $t1, Loop',
      left: '(PC + 4) + (Imm16 << 2)',
      mid: '±128 KB Range',
      right: 'Branch Target PC',
      fill: 'var(--diag-violet-fill)',
      stroke: 'var(--diag-violet)',
      arrow: 'violet',
    },
    {
      num: '5. Pseudodirect',
      ex: 'j Target',
      left: 'PC+4[31:28] || addr26 || 00',
      mid: '256 MB Block',
      right: '32-bit Jump Target',
      fill: 'var(--diag-rose-fill)',
      stroke: 'var(--diag-rose)',
      arrow: 'rose',
    },
  ]

  return (
    <svg viewBox="0 0 860 440" role="img" aria-label="Five MIPS Addressing Modes">
      <ArrowDefs uid={uid} />
      <text x={430} y={24} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        All 5 MIPS Addressing Modes — From Instruction Bits to Final Operand / Address
      </text>

      {modes.map((m, i) => {
        const y = 44 + i * 76
        return (
          <g key={m.num}>
            {/* Mode Title Box */}
            <rect x={18} y={y} width={174} height={60} rx={10} fill={m.fill} stroke={m.stroke} strokeWidth={1.6} />
            <text x={105} y={y + 25} textAnchor="middle" fill="var(--diag-ink)" fontSize={14} fontFamily={EN} fontWeight={700}>
              {m.num}
            </text>
            <text x={105} y={y + 46} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              {m.ex}
            </text>

            {/* Arrow 1 */}
            <line x1={192} y1={y + 30} x2={220} y2={y + 30} stroke={m.stroke} strokeWidth={2} markerEnd={`url(#${uid}-${m.arrow})`} />

            {/* Formula Box */}
            <rect x={224} y={y} width={250} height={60} rx={10} fill="var(--diag-box)" stroke="var(--diag-stroke)" strokeWidth={1.4} />
            <text x={349} y={y + 35} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>
              {m.left}
            </text>

            {/* Arrow 2 + Mid Label */}
            <line x1={474} y1={y + 30} x2={608} y2={y + 30} stroke={m.stroke} strokeWidth={2} markerEnd={`url(#${uid}-${m.arrow})`} />
            <text x={540} y={y + 21} textAnchor="middle" fill={m.stroke} fontSize={12} fontFamily={MONO} fontWeight={700}>
              {m.mid}
            </text>

            {/* Result Box */}
            <rect x={612} y={y} width={230} height={60} rx={10} fill={m.fill} stroke={m.stroke} strokeWidth={1.6} />
            <text x={727} y={y + 35} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>
              {m.right}
            </text>
          </g>
        )
      })}

      <text x={430} y={432} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Branch (16-bit signed words) covers ±2¹⁵ words (±128 KB)  ·  Jump (26-bit words) covers 2²⁸ bytes (256 MB)
      </text>
    </svg>
  )
}

/* 10. Atomic ll / sc Timeline (Contention / Context Switch -> Retry -> Commit) */
function LlScTimelineDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 860 415" role="img" aria-label="Atomic ll sc Timeline with Contention and Retry">
      <ArrowDefs uid={uid} />
      <text x={430} y={24} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        Atomic ll / sc Pair: How Interference Invalidates Reservation &amp; Triggers Safe Retry
      </text>

      {/* Swimlane Labels & Track Backgrounds */}
      <rect x={16} y={52} width={828} height={86} rx={12} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.4} />
      <text x={30} y={90} fill="var(--diag-blue)" fontSize={14} fontFamily={EN} fontWeight={700}>
        Core 1
      </text>
      <text x={30} y={110} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        (Thread A)
      </text>

      <rect x={16} y={154} width={828} height={78} rx={12} fill="var(--surface-2)" stroke="var(--diag-violet)" strokeWidth={1.4} />
      <text x={30} y={189} fill="var(--diag-violet)" fontSize={14} fontFamily={EN} fontWeight={700}>
        Reservation
      </text>
      <text x={30} y={209} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        HW Link Bit
      </text>

      <rect x={16} y={248} width={828} height={86} rx={12} fill="var(--diag-box)" stroke="var(--diag-rose)" strokeWidth={1.4} />
      <text x={30} y={286} fill="var(--diag-rose)" fontSize={14} fontFamily={EN} fontWeight={700}>
        Core 2 / OS
      </text>
      <text x={30} y={306} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        (Interference)
      </text>

      {/* t1: Core 1 executes ll */}
      <SvgBox x={136} y={64} w={132} h={62} title="ll $t1, 0($s1)" sub="Load Linked" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={13} monoTitle />
      <line x1={202} y1={126} x2={202} y2={166} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <SvgBox x={136} y={168} w={132} h={50} title="Res = 1 (Valid)" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={13} monoTitle />

      {/* t2: Core 2 writes or OS switches context -> clears reservation */}
      <SvgBox x={282} y={260} w={152} h={62} title="sw / Context Sw." sub="Writes 0($s1)!" fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" titleSize={13} />
      <line x1={358} y1={260} x2={358} y2={220} stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-rose)`} />
      <SvgBox x={286} y={168} w={144} h={50} title="Res = 0 (Cleared)" fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" titleSize={13} monoTitle />

      {/* t3: Core 1 attempts sc -> FAILS ($t0 = 0) */}
      <SvgBox x={442} y={64} w={132} h={62} title="sc $t0, 0($s1)" sub="FAILS → $t0 = 0" fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" titleSize={13} monoTitle />
      <path d="M 430 193 L 508 193 L 508 129" fill="none" stroke="var(--diag-rose)" strokeWidth={2} strokeDasharray="4 3" markerEnd={`url(#${uid}-rose)`} />

      {/* t4: Core 1 branches back to again */}
      <SvgBox x={586} y={64} w={116} h={62} title="beq $t0,$0" sub="Retry again:" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" titleSize={13} monoTitle />
      <line x1={574} y1={95} x2={583} y2={95} stroke="var(--diag-amber)" strokeWidth={2} markerEnd={`url(#${uid}-amber)`} />

      {/* t5: Core 1 retries ll -> sc -> SUCCEEDS ($t0 = 1) */}
      <SvgBox x={714} y={64} w={118} h={62} title="ll → sc OK!" sub="Commit $t0 = 1" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={13} monoTitle />
      <line x1={702} y1={95} x2={711} y2={95} stroke="var(--diag-emerald)" strokeWidth={2} markerEnd={`url(#${uid}-emerald)`} />
      <SvgBox x={714} y={168} w={118} h={50} title="Res = 1 → OK" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={13} monoTitle />
      <line x1={773} y1={126} x2={773} y2={165} stroke="var(--diag-emerald)" strokeWidth={2} markerEnd={`url(#${uid}-emerald)`} />

      {/* Time axis */}
      <line x1={136} y1={364} x2={826} y2={364} stroke="var(--diag-muted)" strokeWidth={1.8} markerEnd={`url(#${uid}-muted)`} />
      {[
        { x: 202, t: 't1: Reserve' },
        { x: 358, t: 't2: Invalidate' },
        { x: 508, t: 't3: sc → 0' },
        { x: 644, t: 't4: Loop' },
        { x: 773, t: 't5: sc → 1' },
      ].map((step) => (
        <text key={step.t} x={step.x} y={390} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>
          {step.t}
        </text>
      ))}
    </svg>
  )
}

/* 11. Translation Pipeline: C -> Compiler -> ASM -> Assembler -> .o -> Linker -> Exec -> Loader -> Memory */
function TranslationPipelineDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 860 355" role="img" aria-label="C to Memory Translation Pipeline">
      <ArrowDefs uid={uid} />
      <text x={430} y={24} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        Translation Hierarchy: C Program → Compiler → Assembler → Linker → Loader → Memory
      </text>

      {/* Row 1: C -> Compiler -> Assembly -> Assembler */}
      <SvgBox x={20} y={54} w={154} h={66} title="C Program (.c)" sub="High-Level Source" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" />
      <line x1={174} y1={87} x2={212} y2={87} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />

      <SvgBox x={216} y={54} w={162} h={66} title="Compiler" sub="Optimizes → ASM" fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" />
      <line x1={378} y1={87} x2={416} y2={87} stroke="var(--diag-violet)" strokeWidth={2.2} markerEnd={`url(#${uid}-violet)`} />

      <SvgBox x={420} y={54} w={174} h={66} title="MIPS ASM (.s)" sub="Uses Pseudoinstr." fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" />
      <line x1={594} y1={87} x2={632} y2={87} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />

      <SvgBox x={636} y={54} w={202} h={66} title="Assembler" sub="Expand + Symbol Table" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" />

      {/* Clean S-route connecting Row 1 Assembler to Row 2 Object File */}
      <path
        d="M 737 120 L 737 148 L 97 148 L 97 174"
        fill="none"
        stroke="var(--diag-amber)"
        strokeWidth={2.2}
        markerEnd={`url(#${uid}-amber)`}
      />

      {/* Row 2: Object (.o) + Libraries -> Linker -> Executable -> Loader -> Memory */}
      <SvgBox x={20} y={178} w={154} h={66} title="Object (.o)" sub="Machine + Unresolved" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" />
      <line x1={174} y1={211} x2={212} y2={211} stroke="var(--diag-amber)" strokeWidth={2.2} markerEnd={`url(#${uid}-amber)`} />

      {/* Static Libraries side input into Linker */}
      <SvgBox x={216} y={272} w={162} h={46} title="Libraries (.a / .lib)" fill="var(--surface-2)" stroke="var(--diag-stroke)" titleSize={13} />
      <line x1={297} y1={272} x2={297} y2={247} stroke="var(--diag-violet)" strokeWidth={2} markerEnd={`url(#${uid}-violet)`} />

      <SvgBox x={216} y={178} w={162} h={66} title="Linker" sub="Resolve & Relocate" fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" />
      <line x1={378} y1={211} x2={416} y2={211} stroke="var(--diag-violet)" strokeWidth={2.2} markerEnd={`url(#${uid}-violet)`} />

      <SvgBox x={420} y={178} w={174} h={66} title="Executable" sub="Complete Binary" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" />
      <line x1={594} y1={211} x2={632} y2={211} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />

      <SvgBox x={636} y={178} w={202} h={66} title="Loader → Memory" sub="Map RAM + Init $sp/$gp" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" />

      <text x={560} y={302} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Dynamic Linking (DLL) defers library linking until runtime!
      </text>
      <text x={430} y={342} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Assembler uses $at for pseudoinstructions  ·  Linker patches external jal / lw addresses
      </text>
    </svg>
  )
}

/* 12. §4.1 Abstract MIPS Datapath Overview & Rising-Edge Clocking */
function DatapathOverviewDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 880 426" role="img" aria-label="Abstract MIPS Datapath with 3 Muxes and Clocking Methodology">
      <ArrowDefs uid={uid} />
      <text x={440} y={24} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        §4.1 Abstract MIPS Datapath: 5 Core Stages, 3 Convergence Muxes &amp; Edge-Triggered Clocking
      </text>

      {/* Top PC Update & Branch Path (Two Separate Adders -> Two Inputs into Mux 3) */}
      <SvgBox x={115} y={44} w={92} h={50} title="+4 Adder" sub="PC + 4" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={13} />
      <SvgBox x={232} y={44} w={110} h={50} title="Branch Add" sub="PC+4 + off<<2" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={12.5} />
      <SvgBox x={388} y={44} w={132} h={50} title="Mux 3: Next PC" sub="PC+4 vs Branch" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" titleSize={13} />

      {/* Next-PC feedback loop */}
      <path d="M 520 69 L 542 69 L 542 32 L 10 32 L 10 166 L 20 166" fill="none" stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 60 132 L 60 69 L 112 69" fill="none" stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      {/* +4 -> Branch Adder & directly to Mux 3 top input */}
      <line x1={207} y1={69} x2={229} y2={69} stroke="var(--diag-blue)" strokeWidth={2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 218 69 L 218 39 L 364 39 L 364 56 L 385 56" fill="none" stroke="var(--diag-blue)" strokeWidth={2} markerEnd={`url(#${uid}-blue)`} />
      {/* Branch Adder -> Mux 3 bottom input */}
      <path d="M 342 78 L 385 78" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />

      {/* Core 5-Unit Row */}
      <SvgBox x={22} y={132} w={62} h={68} title="PC" sub="State" fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" titleSize={14} monoTitle />
      <line x1={84} y1={166} x2={112} y2={166} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />

      <SvgBox x={115} y={126} w={122} h={80} title="Instruction" sub="Memory" fill="var(--diag-box)" stroke="var(--diag-blue)" titleSize={13.5} />
      <line x1={237} y1={166} x2={266} y2={166} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />

      <SvgBox x={269} y={126} w={124} h={80} title="Register File" sub="32 × 32-bit" fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" titleSize={13.5} />

      {/* RegFile -> ALU top, Mux 1 bottom, and sw Write Data -> Data Memory */}
      <line x1={393} y1={148} x2={545} y2={148} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 393 182 L 420 182" fill="none" stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 407 182 L 407 238 L 664 238 L 664 190 L 676 190" fill="none" stroke="var(--diag-amber)" strokeWidth={1.9} markerEnd={`url(#${uid}-amber)`} />
      <text x={556} y={232} textAnchor="middle" fill="var(--diag-amber)" fontSize={11.5} fontFamily={MONO}>
        sw Write Data (RD2)
      </text>
      <text x={470} y={226} textAnchor="middle" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>
        Imm16
      </text>
      <path d="M 470 218 L 470 215" fill="none" stroke="var(--diag-amber)" strokeWidth={2} markerEnd={`url(#${uid}-amber)`} />

      <SvgBox x={423} y={162} w={94} h={52} title="Mux 1" sub="RD2 / Imm" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" titleSize={13} />
      <line x1={517} y1={188} x2={545} y2={188} stroke="var(--diag-amber)" strokeWidth={2.2} markerEnd={`url(#${uid}-amber)`} />

      {/* Main ALU */}
      <SvgBox x={548} y={126} w={96} h={80} title="Main ALU" sub="Op / Addr" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={14} />

      {/* ALU -> Data Memory & Bypass to Mux 2 */}
      <line x1={644} y1={160} x2={676} y2={160} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 658 160 L 658 228 L 796 228 L 796 184 L 804 184" fill="none" stroke="var(--diag-emerald)" strokeWidth={2} markerEnd={`url(#${uid}-emerald)`} />

      {/* Data Memory */}
      <SvgBox x={679} y={126} w={104} h={80} title="Data" sub="Memory" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={13.5} />
      <line x1={783} y1={156} x2={804} y2={156} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />

      {/* Mux 2 Write-Back */}
      <SvgBox x={807} y={136} w={58} h={64} title="Mux 2" sub="WB" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" titleSize={12.5} />

      {/* Write-back feedback loop */}
      <path d="M 865 168 L 872 168 L 872 260 L 331 260 L 331 209" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <text x={600} y={278} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={600}>
        Write-Back Bus (ALU Result or Loaded Word) → Register File
      </text>

      {/* Bottom Edge-Triggered Clocking Strip */}
      <rect x={22} y={294} width={836} height={116} rx={13} fill="var(--surface-2)" stroke="var(--diag-stroke)" strokeWidth={1.5} />
      <text x={440} y={316} textAnchor="middle" fill="var(--diag-ink)" fontSize={13.5} fontFamily={EN} fontWeight={700}>
        Edge-Triggered Clocking Methodology (Same-Cycle Read &amp; Write Without Races!)
      </text>

      <SvgBox x={42} y={332} w={164} h={60} title="State Element 1" sub="PC / Reg (Read)" fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" titleSize={13} />
      <line x1={206} y1={362} x2={244} y2={362} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />

      <SvgBox x={247} y={332} w={196} h={60} title="Combinational Logic" sub="ALU · Adders · Muxes" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={13} />
      <line x1={443} y1={362} x2={481} y2={362} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />

      <SvgBox x={484} y={332} w={172} h={60} title="State Element 2" sub="Write on Rising Edge ↑" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={13} />

      {/* Clock Waveform */}
      <path d="M 678 380 L 704 380 L 704 342 L 758 342 L 758 380 L 788 380 L 788 342 L 838 342" fill="none" stroke="var(--diag-amber)" strokeWidth={2.4} />
      <text x={704} y={336} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={MONO} fontWeight={700}>↑ Edge</text>
      <text x={788} y={336} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={MONO} fontWeight={700}>↑ Next</text>
      <text x={758} y={398} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>1 Clock Cycle</text>
    </svg>
  )
}

/* 13. §4.3 Complete Black-Lines-Only MIPS Single-Cycle Datapath (ZERO Blue Control Lines!) */
function DatapathSingleCycleDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 920 440" role="img" aria-label="MIPS Single-Cycle Datapath Black Data Paths Only">
      <ArrowDefs uid={uid} />
      <rect x={120} y={4} width={680} height={22} rx={11} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={1.3} />
      <text x={460} y={19} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        §4.3 MIPS Single-Cycle Datapath — Black Data Paths Only (Blue Control Wires Excluded)
      </text>

      {/* Next-PC Top Loop */}
      <path d="M 818 76 L 896 76 L 896 36 L 14 36 L 14 240 L 29 240" fill="none" stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />

      {/* PC -> I-Mem & +4 Adder */}
      <line x1={82} y1={240} x2={112} y2={240} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 96 240 L 96 76 L 122 76" fill="none" stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />

      {/* +4 Adder -> Branch Adder & Next-PC Mux */}
      <line x1={212} y1={76} x2={560} y2={76} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 526 76 L 526 48 L 732 48 L 732 62 L 764 62" fill="none" stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <text x={370} y={69} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO} fontWeight={600}>PC + 4</text>

      {/* Branch Adder -> Next-PC Mux */}
      <path d="M 678 82 L 732 82 L 732 92 L 764 92" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />

      {/* Instruction Bit Slices */}
      <line x1={226} y1={240} x2={248} y2={240} stroke="var(--diag-ink)" strokeWidth={2.2} />
      <line x1={248} y1={194} x2={248} y2={366} stroke="var(--diag-ink)" strokeWidth={2} />
      <line x1={248} y1={194} x2={332} y2={194} stroke="var(--diag-ink)" strokeWidth={2} markerEnd={`url(#${uid}-muted)`} />
      <text x={288} y={187} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={600}>[25:21] rs</text>

      <line x1={248} y1={224} x2={332} y2={224} stroke="var(--diag-ink)" strokeWidth={2} markerEnd={`url(#${uid}-muted)`} />
      <text x={288} y={217} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={600}>[20:16] rt</text>

      <path d="M 262 224 L 262 258 L 281 258" fill="none" stroke="var(--diag-ink)" strokeWidth={1.8} markerEnd={`url(#${uid}-muted)`} />
      <line x1={248} y1={284} x2={281} y2={284} stroke="var(--diag-ink)" strokeWidth={1.8} markerEnd={`url(#${uid}-muted)`} />
      <text x={238} y={310} textAnchor="end" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>[15:11] rd</text>
      <line x1={317} y1={271} x2={332} y2={271} stroke="var(--diag-amber)" strokeWidth={2} markerEnd={`url(#${uid}-amber)`} />

      <line x1={248} y1={366} x2={340} y2={366} stroke="var(--diag-violet)" strokeWidth={2} markerEnd={`url(#${uid}-violet)`} />
      <text x={238} y={371} textAnchor="end" fill="var(--diag-violet)" fontSize={11.5} fontFamily={MONO} fontWeight={600}>[15:0] imm</text>

      {/* RegFile -> ALU & ALU Src Mux & Data Memory Write Data */}
      <line x1={460} y1={202} x2={564} y2={202} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <line x1={460} y1={250} x2={502} y2={250} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 484 250 L 484 318 L 692 318 L 692 294 L 700 294" fill="none" stroke="var(--diag-amber)" strokeWidth={2} markerEnd={`url(#${uid}-amber)`} />

      {/* Sign-Extend -> Shift Left 2 & ALU Src Mux */}
      <path d="M 456 366 L 472 366 L 472 132 L 484 132" fill="none" stroke="var(--diag-violet)" strokeWidth={2} markerEnd={`url(#${uid}-violet)`} />
      <line x1={472} y1={276} x2={502} y2={276} stroke="var(--diag-violet)" strokeWidth={2} markerEnd={`url(#${uid}-violet)`} />
      <path d="M 520 112 L 520 92 L 560 92" fill="none" stroke="var(--diag-emerald)" strokeWidth={2} markerEnd={`url(#${uid}-emerald)`} />

      {/* ALU Src Mux -> ALU -> DMem & Bypass -> WB Mux -> Bottom Loop */}
      <line x1={538} y1={263} x2={564} y2={263} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <line x1={666} y1={240} x2={700} y2={240} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 676 240 L 676 348 L 824 348 L 824 264 L 838 264" fill="none" stroke="var(--diag-blue)" strokeWidth={2} markerEnd={`url(#${uid}-blue)`} />
      <line x1={812} y1={232} x2={838} y2={232} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <path d="M 876 248 L 898 248 L 898 416 L 320 416 L 320 302 L 332 302" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <text x={610} y={410} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={600}>
        Write-Back Data Bus (32-bit) → Register File Write Data
      </text>

      {/* Hardware Blocks */}
      <SvgBox x={30} y={202} w={52} h={76} title="PC" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={15} monoTitle />
      <SvgBox x={124} y={50} w={88} h={52} title="+4 Adder" sub="PC + 4" fill="var(--diag-box)" stroke="var(--diag-blue)" titleSize={13} />
      <SvgBox x={114} y={184} w={112} h={112} title="Instruction" sub="Memory" fill="var(--diag-box)" stroke="var(--diag-blue)" titleSize={13.5} />

      <rect x={283} y={246} width={34} height={50} rx={12} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={1.7} />
      <text x={300} y={262} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>rt</text>
      <text x={300} y={276} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={800}>M</text>
      <text x={300} y={290} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>rd</text>

      <rect x={334} y={158} width={126} height={162} rx={11} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.8} />
      <text x={397} y={177} textAnchor="middle" fill="var(--diag-ink)" fontSize={13.5} fontFamily={EN} fontWeight={700}>Register File</text>
      <text x={342} y={198} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>RR1</text>
      <text x={342} y={228} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>RR2</text>
      <text x={342} y={275} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>WReg</text>
      <text x={342} y={306} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>WData</text>
      <text x={452} y={206} textAnchor="end" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={600}>RD1</text>
      <text x={452} y={254} textAnchor="end" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={600}>RD2</text>

      <rect x={342} y={342} width={114} height={48} rx={22} fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" strokeWidth={1.7} />
      <text x={399} y={363} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>Sign-Extend</text>
      <text x={399} y={380} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>16 → 32</text>

      <rect x={486} y={112} width={68} height={38} rx={17} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.7} />
      <text x={520} y={135} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>&lt;&lt; 2</text>

      <SvgBox x={562} y={54} w={116} h={54} title="Branch Adder" sub="PC+4 + off<<2" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={13} />

      <rect x={766} y={46} width={52} height={60} rx={13} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={1.8} />
      <text x={792} y={63} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>0:+4</text>
      <text x={792} y={80} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={800}>MUX</text>
      <text x={792} y={97} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>1:Br</text>

      <rect x={504} y={234} width={34} height={58} rx={12} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={1.7} />
      <text x={521} y={251} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>R2</text>
      <text x={521} y={267} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={800}>M</text>
      <text x={521} y={284} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>Im</text>

      <polygon points="566,178 666,204 666,270 566,296 566,252 584,237 566,222" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={2} strokeLinejoin="round" />
      <text x={622} y={234} textAnchor="middle" fill="var(--diag-ink)" fontSize={15} fontFamily={EN} fontWeight={800}>ALU</text>
      <text x={622} y={253} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>Zero / Res</text>

      <rect x={702} y={190} width={110} height={126} rx={11} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.8} />
      <text x={757} y={212} textAnchor="middle" fill="var(--diag-ink)" fontSize={13.5} fontFamily={EN} fontWeight={700}>Data Memory</text>
      <text x={710} y={244} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>Addr</text>
      <text x={710} y={299} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>WData</text>
      <text x={804} y={236} textAnchor="end" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>RData</text>

      <rect x={840} y={216} width={36} height={64} rx={12} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={1.7} />
      <text x={858} y={236} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>M</text>
      <text x={858} y={252} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={800}>WB</text>
      <text x={858} y={269} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>A</text>
    </svg>
  )
}

/* 14. §4.5 Laundry Analogy + 5-Stage MIPS Pipeline (800ps vs 200ps Bar Comparison) */
function PipelineStagesDiagram() {
  const laundryColors = [
    { lbl: 'Wash', fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' },
    { lbl: 'Dry', fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)' },
    { lbl: 'Fold', fill: 'var(--diag-violet-fill)', stroke: 'var(--diag-violet)' },
    { lbl: 'Store', fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' },
  ]
  const mipsStages = [
    { name: 'IF', ps: 200, fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' },
    { name: 'ID', ps: 100, fill: 'var(--diag-violet-fill)', stroke: 'var(--diag-violet)' },
    { name: 'EX', ps: 200, fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)' },
    { name: 'MEM', ps: 200, fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' },
    { name: 'WB', ps: 100, fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)' },
  ]

  return (
    <svg viewBox="0 0 920 434" role="img" aria-label="Laundry Analogy and 5-Stage MIPS Pipeline Timing Comparison">
      <text x={460} y={24} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        §4.5 Pipelining: Overlapping Execution (Throughput ↑, Single-Task Latency Unchanged or Slightly Higher)
      </text>

      {/* Top Panel: Laundry Analogy */}
      <rect x={18} y={40} width={884} height={144} rx={13} fill="var(--diag-box)" stroke="var(--diag-stroke)" strokeWidth={1.5} />
      <text x={34} y={64} fill="var(--diag-blue)" fontSize={14} fontFamily={EN} fontWeight={700}>
        1. Classic Laundry Analogy (4 Stages × 30 min = 2 hrs / load)
      </text>
      <text x={886} y={64} textAnchor="end" fill="var(--diag-emerald)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>
        4 Loads: 8 hrs → 3.5 hrs (2.3× · → 4× steady)
      </text>

      {[0, 1, 2, 3].map((load) => {
        const y = 76 + load * 24
        return (
          <g key={load}>
            <text x={34} y={y + 16} fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>
              Load {load + 1}
            </text>
            {laundryColors.map((st, si) => {
              const x = 120 + (load + si) * 98
              return (
                <g key={st.lbl}>
                  <rect x={x} y={y} width={94} height={20} rx={5} fill={st.fill} stroke={st.stroke} strokeWidth={1.4} />
                  <text x={x + 47} y={y + 14} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={600}>
                    {st.lbl} 30m
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}

      {/* Bottom Panel: 5 MIPS Stages (800ps Single-Cycle vs 200ps Pipelined) */}
      <rect x={18} y={198} width={884} height={222} rx={13} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.5} />
      <text x={34} y={222} fill="var(--diag-ink)" fontSize={14} fontFamily={EN} fontWeight={700}>
        2. MIPS 5 Stages (IF 200 · ID 100 · EX 200 · MEM 200 · WB 100 ps) — 3 lw Instructions
      </text>

      {/* Single-Cycle Bar: 3 x 800ps = 2400ps (scale: 0.285px/ps -> 684px, ends at x=832) */}
      <text x={34} y={255} fill="var(--diag-rose)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>
        Single-Cycle
      </text>
      <text x={34} y={271} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        800 ps/instr
      </text>
      {[0, 1, 2].map((idx) => {
        const base = 148 + idx * 228
        let cx = base
        return (
          <g key={`sc-${idx}`}>
            {mipsStages.map((s) => {
              const w = s.ps * 0.285
              const cur = cx
              cx += w
              return (
                <g key={s.name}>
                  <rect x={cur + 0.5} y={240} width={w - 1} height={36} rx={4} fill={s.fill} stroke={s.stroke} strokeWidth={1.2} />
                  <text x={cur + w / 2} y={262} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>
                    {s.name}
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}
      <text x={890} y={263} textAnchor="end" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        2400 ps
      </text>

      {/* Pipelined Rows: 200ps slots = 56px each! */}
      <text x={34} y={322} fill="var(--diag-emerald)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>
        Pipelined
      </text>
      <text x={34} y={338} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        200 ps clock
      </text>
      {[0, 1, 2].map((idx) => {
        const y = 294 + idx * 28
        return (
          <g key={`p-${idx}`}>
            {mipsStages.map((s, si) => {
              const x = 148 + (idx + si) * 56
              const activeW = s.ps === 100 ? 28 : 54
              // Split-Cycle Register File: WB writes in 1st half (left), ID reads in 2nd half (right)
              const activeX = s.name === 'ID' ? x + 26 : x
              return (
                <g key={`${idx}-${s.name}`}>
                  <rect x={x} y={y} width={54} height={22} rx={4} fill="var(--surface-2)" stroke={s.stroke} strokeWidth={1.2} strokeDasharray={s.ps === 100 ? '3 2' : undefined} />
                  <rect x={activeX} y={y} width={activeW} height={22} rx={4} fill={s.fill} stroke={s.stroke} strokeWidth={1.3} />
                  <text x={x + 27} y={y + 15} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>
                    {s.name}
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}

      {/* 1400ps finish guide */}
      <line x1={148 + 7 * 56} y1={288} x2={148 + 7 * 56} y2={384} stroke="var(--diag-emerald)" strokeWidth={2} strokeDasharray="5 4" />
      <rect x={556} y={298} width={332} height={76} rx={10} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.5} />
      <text x={722} y={320} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>
        3 lw finish at 1400 ps (1.71×)
      </text>
      <text x={722} y={341} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO}>
        1 lw latency: 800 → 1000 ps (+25%)
      </text>
      <text x={722} y={362} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        Steady Speedup = 800/200 = 4.0× (not 5×!)
      </text>

      <text x={460} y={406} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        Unbalanced ID (100ps) &amp; WB (100ps) waste 100ps padding per cycle — slowest stage (200ps) sets the clock!
      </text>
    </svg>
  )
}

/* 15. §4.7 Pipeline Forwarding Paths (ID/EX, EX/MEM, MEM/WB + ForwardA/ForwardB Muxes) */
function ForwardingPathsDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 880 462" role="img" aria-label="MIPS Pipeline Forwarding Unit and 3-to-1 ALU Muxes">
      <ArrowDefs uid={uid} />
      <text x={440} y={22} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        §4.7 Forwarding Architecture: Bypassing EX/MEM (10) &amp; MEM/WB (01) Directly Into ALU Inputs
      </text>

      {/* Pipeline Register Columns */}
      <rect x={28} y={76} width={66} height={224} rx={10} fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" strokeWidth={2} />
      <text x={61} y={102} textAnchor="middle" fill="var(--diag-ink)" fontSize={13.5} fontFamily={MONO} fontWeight={800}>ID/EX</text>
      <text x={61} y={136} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>RD1</text>
      <text x={61} y={230} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>RD2</text>
      <text x={61} y={270} textAnchor="middle" fill="var(--diag-violet)" fontSize={12} fontFamily={MONO} fontWeight={700}>Rs</text>
      <text x={61} y={290} textAnchor="middle" fill="var(--diag-violet)" fontSize={12} fontFamily={MONO} fontWeight={700}>Rt</text>

      <rect x={476} y={76} width={74} height={224} rx={10} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={2} />
      <text x={513} y={102} textAnchor="middle" fill="var(--diag-ink)" fontSize={13.5} fontFamily={MONO} fontWeight={800}>EX/MEM</text>
      <text x={513} y={192} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>ALU Res</text>
      <text x={513} y={270} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>Rd</text>
      <text x={513} y={290} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO}>RegWr</text>

      <rect x={718} y={76} width={74} height={224} rx={10} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={2} />
      <text x={755} y={102} textAnchor="middle" fill="var(--diag-ink)" fontSize={13.5} fontFamily={MONO} fontWeight={800}>MEM/WB</text>
      <text x={755} y={192} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>WB Data</text>
      <text x={755} y={270} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={MONO} fontWeight={700}>Rd</text>
      <text x={755} y={290} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={MONO}>RegWr</text>

      {/* Normal 00 paths from ID/EX -> ForwardA & ForwardB Muxes */}
      <line x1={94} y1={132} x2={208} y2={132} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <text x={115} y={123} textAnchor="middle" fill="var(--diag-blue)" fontSize={12} fontFamily={MONO} fontWeight={700}>00</text>

      <line x1={94} y1={226} x2={208} y2={226} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <text x={115} y={217} textAnchor="middle" fill="var(--diag-blue)" fontSize={12} fontFamily={MONO} fontWeight={700}>00</text>

      {/* ForwardA 3-to-1 Mux */}
      <rect x={212} y={114} width={58} height={74} rx={12} fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={1.8} />
      <text x={241} y={135} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>00</text>
      <text x={241} y={155} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={800}>10</text>
      <text x={241} y={175} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={MONO} fontWeight={800}>01</text>
      <text x={241} y={104} textAnchor="middle" fill="var(--diag-blue)" fontSize={12} fontFamily={MONO} fontWeight={700}>ForwardA</text>

      {/* ForwardB 3-to-1 Mux */}
      <rect x={212} y={208} width={58} height={74} rx={12} fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={1.8} />
      <text x={241} y={229} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>00</text>
      <text x={241} y={249} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={800}>10</text>
      <text x={241} y={269} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={MONO} fontWeight={800}>01</text>
      <text x={232} y={298} textAnchor="end" fill="var(--diag-blue)" fontSize={12} fontFamily={MONO} fontWeight={700}>ForwardB</text>

      {/* Main ALU */}
      <polygon points="318,128 426,158 426,234 318,264 318,214 338,196 318,178" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={2.2} strokeLinejoin="round" />
      <text x={378} y={192} textAnchor="middle" fill="var(--diag-ink)" fontSize={16} fontFamily={EN} fontWeight={800}>ALU</text>
      <text x={378} y={212} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>EX Stage</text>

      <line x1={270} y1={152} x2={315} y2={152} stroke="var(--diag-blue)" strokeWidth={2.4} markerEnd={`url(#${uid}-blue)`} />
      <line x1={270} y1={244} x2={315} y2={244} stroke="var(--diag-blue)" strokeWidth={2.4} markerEnd={`url(#${uid}-blue)`} />
      <line x1={426} y1={190} x2={473} y2={190} stroke="var(--diag-emerald)" strokeWidth={2.4} markerEnd={`url(#${uid}-emerald)`} />

      {/* Data Memory between EX/MEM and MEM/WB + ALU-result bypass around Data Memory */}
      <SvgBox x={586} y={144} w={96} h={90} title="Data" sub="Memory" fill="var(--diag-box)" stroke="var(--diag-emerald)" titleSize={13.5} />
      <line x1={550} y1={190} x2={583} y2={190} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <path d="M 566 190 L 566 254 L 698 254 L 698 214 L 715 214" fill="none" stroke="var(--diag-emerald)" strokeWidth={1.8} strokeDasharray="4 3" markerEnd={`url(#${uid}-emerald)`} />
      <line x1={682} y1={190} x2={715} y2={190} stroke="var(--diag-amber)" strokeWidth={2.2} markerEnd={`url(#${uid}-amber)`} />

      {/* EX/MEM -> EX Forwarding Feedback Bus (10 - Emerald) */}
      <path
        d="M 566 190 L 566 56 L 166 56 L 166 152 L 208 152"
        fill="none"
        stroke="var(--diag-emerald)"
        strokeWidth={2.6}
        markerEnd={`url(#${uid}-emerald)`}
      />
      <path d="M 166 152 L 166 246 L 208 246" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.4} markerEnd={`url(#${uid}-emerald)`} />
      <text x={366} y={46} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        EX Hazard Bypass (Forward = 10): EX/MEM.ALU → ALU
      </text>

      {/* MEM/WB -> EX Forwarding Feedback Bus (01 - Amber) */}
      <path
        d="M 792 190 L 838 190 L 838 334 L 138 334 L 138 172 L 208 172"
        fill="none"
        stroke="var(--diag-amber)"
        strokeWidth={2.6}
        markerEnd={`url(#${uid}-amber)`}
      />
      <path d="M 138 266 L 208 266" fill="none" stroke="var(--diag-amber)" strokeWidth={2.4} markerEnd={`url(#${uid}-amber)`} />
      <text x={634} y={324} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        MEM Bypass (01): MEM/WB → ALU
      </text>

      {/* Bottom Forwarding Unit + Double Hazard Priority Callout */}
      <SvgBox
        x={168}
        y={366}
        w={366}
        h={74}
        title="Forwarding Unit"
        sub="ID/EX.(Rs,Rt) vs EX/MEM.Rd & MEM/WB.Rd"
        fill="var(--diag-violet-fill)"
        stroke="var(--diag-violet)"
        titleSize={14}
      />
      <path d="M 61 300 L 61 403 L 164 403" fill="none" stroke="var(--diag-violet)" strokeWidth={1.9} markerEnd={`url(#${uid}-violet)`} />
      <path d="M 513 300 L 513 363" fill="none" stroke="var(--diag-emerald)" strokeWidth={1.9} markerEnd={`url(#${uid}-emerald)`} />
      <path d="M 755 300 L 755 350 L 454 350 L 454 363" fill="none" stroke="var(--diag-amber)" strokeWidth={1.9} markerEnd={`url(#${uid}-amber)`} />
      {/* Forwarding Unit -> ForwardA & ForwardB select control wires */}
      <path d="M 248 366 L 248 285" fill="none" stroke="var(--diag-violet)" strokeWidth={1.8} strokeDasharray="4 3" markerEnd={`url(#${uid}-violet)`} />
      <path d="M 284 366 L 284 196 L 252 196 L 252 191" fill="none" stroke="var(--diag-violet)" strokeWidth={1.8} strokeDasharray="4 3" markerEnd={`url(#${uid}-violet)`} />
      <text x={292} y={322} fill="var(--diag-violet)" fontSize={11.5} fontFamily={MONO} fontWeight={700}>FwdA/B</text>

      <rect x={556} y={366} width={302} height={74} rx={11} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" strokeWidth={1.8} />
      <text x={707} y={390} textAnchor="middle" fill="var(--diag-rose)" fontSize={13} fontFamily={EN} fontWeight={800}>
        Double Data Hazard Rule (Exam Trap!)
      </text>
      <text x={707} y={411} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        EX Hazard (10) ALWAYS beats MEM (01)
      </text>
      <text x={707} y={429} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        (And NEVER forward if Rd == $zero!)
      </text>
    </svg>
  )
}

/* 16. §4.7 Load-Use Data Hazard: Impossible Backward Arrow vs. 1-Cycle Bubble (NOP) */
function LoadUseStallDiagram({ uid }: { uid: string }) {
  const cellW = 86
  const startX = 186
  const stageColor = (s: string) => {
    if (s === 'IF') return { fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' }
    if (s === 'ID') return { fill: 'var(--diag-violet-fill)', stroke: 'var(--diag-violet)' }
    if (s === 'EX') return { fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)' }
    if (s === 'MEM') return { fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' }
    if (s === 'BUBBLE') return { fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)' }
    return { fill: 'var(--surface-2)', stroke: 'var(--diag-blue)' }
  }

  return (
    <svg viewBox="0 0 880 445" role="img" aria-label="Load-Use Hazard Impossible Backward Forward vs 1-Cycle Bubble Solution">
      <ArrowDefs uid={uid} />
      <text x={440} y={24} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        §4.7 Why Load-Use (lw → and) MUST Stall 1 Cycle Even With Full Hardware Forwarding
      </text>

      {/* TOP PANEL: IMPOSSIBLE BACKWARD ARROW */}
      <rect x={18} y={40} width={844} height={164} rx={13} fill="var(--diag-box)" stroke="var(--diag-rose)" strokeWidth={1.8} />
      <text x={34} y={64} fill="var(--diag-rose)" fontSize={14} fontFamily={EN} fontWeight={700}>
        1. Problem: Forwarding Alone Goes BACKWARD in Time! (Physically Impossible)
      </text>

      {[1, 2, 3, 4, 5, 6].map((cc) => (
        <text key={`t-${cc}`} x={startX + (cc - 1) * cellW + cellW / 2} y={88} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO} fontWeight={700}>
          CC{cc}
        </text>
      ))}

      {/* lw row */}
      <text x={34} y={118} fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>lw  $2, 20($1)</text>
      {['IF', 'ID', 'EX', 'MEM', 'WB'].map((st, i) => {
        const c = stageColor(st)
        const x = startX + i * cellW
        return (
          <g key={`p1-${st}`}>
            <rect x={x + 4} y={96} width={cellW - 8} height={32} rx={7} fill={c.fill} stroke={c.stroke} strokeWidth={1.6} />
            <text x={x + cellW / 2} y={117} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>{st}</text>
          </g>
        )
      })}

      {/* and row (no stall) */}
      <text x={34} y={176} fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>and $4, $2, $5</text>
      {['IF', 'ID', 'EX', 'MEM', 'WB'].map((st, i) => {
        const c = stageColor(st)
        const x = startX + (i + 1) * cellW
        return (
          <g key={`p2-${st}`}>
            <rect x={x + 4} y={154} width={cellW - 8} height={32} rx={7} fill={c.fill} stroke={c.stroke} strokeWidth={1.6} />
            <text x={x + cellW / 2} y={175} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>{st}</text>
          </g>
        )
      })}

      {/* IMPOSSIBLE BACKWARD ARROW: End of CC4 (lw MEM) -> Start of CC4 (and EX)! */}
      <path
        d={`M ${startX + 4 * cellW - 6} 128 C ${startX + 4 * cellW - 2} 144, ${startX + 3 * cellW + 2} 140, ${startX + 3 * cellW + 8} 153`}
        fill="none"
        stroke="var(--diag-rose)"
        strokeWidth={3.2}
        strokeDasharray="5 3"
        markerEnd={`url(#${uid}-rose)`}
      />
      <rect x={632} y={92} width={216} height={52} rx={9} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" strokeWidth={1.5} />
      <text x={740} y={113} textAnchor="middle" fill="var(--diag-rose)" fontSize={12.5} fontFamily={MONO} fontWeight={800}>
        ✘ BACKWARD IN TIME!
      </text>
      <text x={740} y={133} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO}>
        MEM ends CC4 → EX starts CC4
      </text>

      {/* BOTTOM PANEL: SOLUTION WITH 1 BUBBLE */}
      <rect x={18} y={218} width={844} height={214} rx={13} fill="var(--diag-box)" stroke="var(--diag-emerald)" strokeWidth={1.8} />
      <text x={34} y={242} fill="var(--diag-emerald)" fontSize={14} fontFamily={EN} fontWeight={700}>
        2. Solution: Hazard Detection Unit Inserts 1 Bubble (NOP), Then MEM/WB → EX Forwards!
      </text>

      {[1, 2, 3, 4, 5, 6, 7].map((cc) => (
        <text key={`b-${cc}`} x={startX + (cc - 1) * cellW + cellW / 2} y={266} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO} fontWeight={700}>
          CC{cc}
        </text>
      ))}

      {/* lw row */}
      <text x={34} y={296} fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>lw  $2, 20($1)</text>
      {['IF', 'ID', 'EX', 'MEM', 'WB'].map((st, i) => {
        const c = stageColor(st)
        const x = startX + i * cellW
        return (
          <g key={`s1-${st}`}>
            <rect x={x + 4} y={274} width={cellW - 8} height={32} rx={7} fill={c.fill} stroke={c.stroke} strokeWidth={1.6} />
            <text x={x + cellW / 2} y={295} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>{st}</text>
          </g>
        )
      })}

      {/* and row WITH 1 BUBBLE at CC4 */}
      <text x={34} y={354} fill="var(--diag-ink)" fontSize={13} fontFamily={MONO} fontWeight={700}>and $4, $2, $5</text>
      {['IF', 'ID', 'BUBBLE', 'EX', 'MEM', 'WB'].map((st, i) => {
        const c = stageColor(st)
        const x = startX + (i + 1) * cellW
        return (
          <g key={`s2-${st}`}>
            <rect
              x={x + 4}
              y={332}
              width={cellW - 8}
              height={32}
              rx={7}
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth={1.6}
              strokeDasharray={st === 'BUBBLE' ? '5 3' : undefined}
            />
            <text x={x + cellW / 2} y={353} textAnchor="middle" fill={st === 'BUBBLE' ? 'var(--diag-rose)' : 'var(--diag-ink)'} fontSize={12.5} fontFamily={MONO} fontWeight={700}>
              {st}
            </text>
          </g>
        )
      })}

      {/* VALID FORWARD ARROW: End of CC4 (lw MEM) -> Start of CC5 (and EX) */}
      <path
        d={`M ${startX + 4 * cellW - 6} 306 C ${startX + 4 * cellW} 318, ${startX + 4 * cellW + 4} 318, ${startX + 4 * cellW + 8} 331`}
        fill="none"
        stroke="var(--diag-emerald)"
        strokeWidth={3}
        markerEnd={`url(#${uid}-emerald)`}
      />
      <text x={startX + 5 * cellW + 78} y={323} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
        ✓ Valid MEM/WB → EX Forward!
      </text>

      {/* Bottom 3-Action Hardware Strip */}
      <rect x={34} y={380} width={812} height={38} rx={9} fill="var(--surface-2)" stroke="var(--diag-stroke)" strokeWidth={1.3} />
      <text x={440} y={404} textAnchor="middle" fill="var(--diag-ink)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>
        Hazard Unit Actions:  1) PCWrite = 0   ·   2) IF/IDWrite = 0   ·   3) Zero ID/EX Controls (NOP Bubble)
      </text>
    </svg>
  )
}

/* 17. §4.8 Dual Panel: Early Branch Resolution (MEM -> ID) + 2-Bit Saturating Counter FSM */
function Branch2BitFsmDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 900 420" role="img" aria-label="Early Branch Resolution in ID and 2-Bit Saturating Counter FSM">
      <ArrowDefs uid={uid} />
      <text x={450} y={24} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        §4.8 Control Hazards: Slashing Branch Penalty (3 → 1 Flush) &amp; 2-Bit Saturating Branch Predictor
      </text>

      {/* LEFT PANEL: Moving beq from MEM (3 Flushes) -> ID (1 Flush) */}
      <rect x={16} y={42} width={402} height={362} rx={14} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.6} />
      <text x={217} y={68} textAnchor="middle" fill="var(--diag-blue)" fontSize={14} fontFamily={EN} fontWeight={700}>
        1. Early Branch Resolution (MEM → ID)
      </text>

      {/* Before: MEM Resolution = 3 Flushes */}
      <rect x={32} y={84} width={370} height={114} rx={10} fill="var(--surface-2)" stroke="var(--diag-rose)" strokeWidth={1.4} />
      <text x={46} y={106} fill="var(--diag-rose)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>
        Standard beq in MEM: 3 Flushed Instructions!
      </text>
      {['IF', 'ID', 'EX', 'MEM'].map((st, i) => (
        <g key={`m-${st}`}>
          <rect x={110 + i * 68} y={116} width={60} height={24} rx={5} fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={1.3} />
          <text x={140 + i * 68} y={132} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>{st}</text>
        </g>
      ))}
      <text x={46} y={132} fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>beq</text>
      <text x={46} y={172} fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>Wrong</text>
      {['FLUSH 1', 'FLUSH 2', 'FLUSH 3'].map((f, i) => (
        <g key={f}>
          <rect x={178 + i * 68} y={154} width={60} height={26} rx={5} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" strokeWidth={1.3} strokeDasharray="4 2" />
          <text x={208 + i * 68} y={171} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>FL{i + 1}</text>
        </g>
      ))}

      {/* Down arrow split cleanly around pill */}
      <line x1={217} y1={198} x2={217} y2={204} stroke="var(--diag-emerald)" strokeWidth={2.2} />
      <rect x={36} y={204} width={362} height={24} rx={12} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.3} />
      <text x={217} y={220} textAnchor="middle" fill="var(--diag-emerald)" fontSize={11} fontFamily={MONO} fontWeight={700}>
        Add XOR/OR Equality Comparator + Adder in ID
      </text>
      <line x1={217} y1={228} x2={217} y2={239} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />

      {/* After: ID Resolution = 1 Flush Only */}
      <rect x={32} y={242} width={370} height={146} rx={10} fill="var(--surface-2)" stroke="var(--diag-emerald)" strokeWidth={1.5} />
      <text x={46} y={264} fill="var(--diag-emerald)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>
        Moved to ID: Only 1 Flush (IF.Flush)!
      </text>
      <text x={46} y={296} fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>beq</text>
      {['IF', 'ID (EQ)'].map((st, i) => (
        <g key={`d-${st}`}>
          <rect x={110 + i * 82} y={278} width={74} height={26} rx={6} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.5} />
          <text x={147 + i * 82} y={295} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>{st}</text>
        </g>
      ))}

      <text x={46} y={332} fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>PC+4</text>
      <rect x={192} y={314} width={74} height={26} rx={6} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" strokeWidth={1.5} strokeDasharray="4 2" />
      <text x={229} y={331} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>IF.Flush</text>

      <text x={46} y={368} fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>Target</text>
      <rect x={274} y={350} width={110} height={26} rx={6} fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={1.5} />
      <text x={329} y={367} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>IF (CC3 OK!)</text>

      {/* RIGHT PANEL: 2-BIT SATURATING COUNTER FSM (P&H Fig 4.63) */}
      <rect x={434} y={42} width={450} height={362} rx={14} fill="var(--diag-box)" stroke="var(--diag-amber)" strokeWidth={1.6} />
      <text x={659} y={68} textAnchor="middle" fill="var(--diag-amber)" fontSize={14} fontFamily={EN} fontWeight={700}>
        2. 2-Bit Saturating Counter FSM (11 ↔ 10 ↔ 01 ↔ 00)
      </text>

      {/* Midline */}
      <line x1={452} y1={226} x2={866} y2={226} stroke="var(--diag-stroke)" strokeWidth={1.3} strokeDasharray="6 4" />
      <text x={460} y={217} fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>▲ Predict T</text>
      <text x={460} y={243} fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>▼ Predict NT</text>

      {/* Self-loop 11 (T) */}
      <path d="M 520 116 C 496 84, 566 82, 558 114" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <text x={534} y={81} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>T</text>

      {/* Self-loop 00 (NT) */}
      <path d="M 520 336 C 496 368, 566 370, 558 338" fill="none" stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-rose)`} />
      <text x={534} y={381} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>NT</text>

      {/* 11 <-> 10 */}
      <path d="M 610 132 Q 664 108 712 132" fill="none" stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-rose)`} />
      <text x={661} y={114} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>NT</text>
      <path d="M 712 162 Q 664 186 610 162" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <text x={661} y={184} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>T</text>

      {/* 10 <-> 01 */}
      <path d="M 800 180 Q 828 226 800 272" fill="none" stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-rose)`} />
      <text x={834} y={230} fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>NT</text>
      <path d="M 762 272 Q 734 226 762 180" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <text x={732} y={230} textAnchor="end" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>T</text>

      {/* 01 <-> 00 */}
      <path d="M 712 318 Q 664 342 610 318" fill="none" stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-rose)`} />
      <text x={661} y={342} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>NT</text>
      <path d="M 610 290 Q 664 266 712 290" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <text x={661} y={272} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>T</text>

      {/* 4 State Boxes */}
      <SvgBox x={474} y={116} w={134} h={62} title="11 Strong T" sub="Predict Taken" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={13} monoTitle />
      <SvgBox x={716} y={116} w={134} h={62} title="10 Weak T" sub="Predict Taken" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={13} monoTitle />
      <SvgBox x={716} y={274} w={134} h={62} title="01 Weak NT" sub="Predict NT" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" titleSize={13} monoTitle />
      <SvgBox x={474} y={274} w={134} h={62} title="00 Strong NT" sub="Predict NT" fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" titleSize={13} monoTitle />

      <text x={659} y={394} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
        From Strong (11/00), requires 2 consecutive misses to flip!
      </text>
    </svg>
  )
}

/* 18. §4.4 Single-Cycle Control Unit + 2-Level ALU Control + Jump MUX (Fig. 4.17 & 4.24) */
function DatapathControlDiagram({ uid }: { uid: string }) {
  const sigs = [
    { name: 'RegDst', dest: 'Write-Reg Mux (rt vs rd)' },
    { name: 'Jump', dest: 'Jump Mux (Br/Seq vs Jump)' },
    { name: 'Branch', dest: 'AND(Branch, Zero) → PC Mux' },
    { name: 'MemRead', dest: 'Data Memory Read Enable' },
    { name: 'MemtoReg', dest: 'WB Mux (ALU vs D-Mem)' },
    { name: 'ALUOp[1:0]', dest: '2-bit → ALU Control Unit' },
    { name: 'MemWrite', dest: 'Data Memory Write Enable' },
    { name: 'ALUSrc', dest: 'ALU 2nd Input (RD2 vs Imm)' },
    { name: 'RegWrite', dest: 'Register File Write Enable' },
  ]
  return (
    <svg viewBox="0 0 900 462" role="img" aria-label="MIPS Single-Cycle Main Control Unit, Two-Level ALU Control, and Jump Datapath">
      <ArrowDefs uid={uid} />
      <text x={450} y={22} textAnchor="middle" fill="var(--diag-blue)" fontSize={13.5} fontFamily={MONO} fontWeight={700}>
        §4.4 Two-Level Control Architecture: Main Control (Op[31:26]) + ALU Control + Jump MUX (Fig. 4.24)
      </text>

      {/* Left: Instruction [31:0] splitter */}
      <SvgBox x={20} y={56} w={132} h={76} title="Instruction" sub="32-bit Word" fill="var(--diag-box)" stroke="var(--diag-blue)" />
      {/* Op[31:26] -> Main Control */}
      <path d="M 152 80 L 210 80" fill="none" stroke="var(--diag-blue)" strokeWidth={2.4} markerEnd={`url(#${uid}-blue)`} />
      <text x={180} y={72} textAnchor="middle" fill="var(--diag-blue)" fontSize={11.5} fontFamily={MONO} fontWeight={700}>[31:26]</text>

      {/* Main Control Unit Oval/Box */}
      <rect x={214} y={44} width={174} height={110} rx={22} fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={2.2} />
      <text x={301} y={82} textAnchor="middle" fill="var(--diag-ink)" fontSize={15} fontFamily={EN} fontWeight={800}>Main Control</text>
      <text x={301} y={102} textAnchor="middle" fill="var(--diag-blue)" fontSize={12} fontFamily={MONO} fontWeight={700}>6-bit Opcode</text>
      <text x={301} y={122} textAnchor="middle" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>→ 9 Signals (+Jump)</text>
      <text x={301} y={140} textAnchor="middle" fill="var(--diag-emerald)" fontSize={11.5} fontFamily={MONO} fontWeight={700}>Mid2 Q2: 290 → R-type</text>

      {/* Right panel: 9 Control Signals Table */}
      <rect x={434} y={42} width={446} height={248} rx={13} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.6} />
      <text x={657} y={64} textAnchor="middle" fill="var(--diag-blue)" fontSize={13} fontFamily={MONO} fontWeight={700}>
        Blue Control Lines Generated from Opcode[31:26]
      </text>
      {sigs.map((s, i) => {
        const y = 84 + i * 22
        return (
          <g key={s.name}>
            <circle cx={452} cy={y - 4} r={3.5} fill={s.name === 'Jump' ? 'var(--diag-violet)' : s.name.startsWith('ALUOp') ? 'var(--diag-amber)' : 'var(--diag-blue)'} />
            <text x={464} y={y} fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>{s.name}</text>
            <text x={564} y={y} fill="var(--diag-muted)" fontSize={12} fontFamily={EN}>{s.dest}</text>
          </g>
        )
      })}
      <line x1={388} y1={100} x2={430} y2={100} stroke="var(--diag-blue)" strokeWidth={2.4} markerEnd={`url(#${uid}-blue)`} />

      {/* Bottom Left: 2-Level ALU Control */}
      <rect x={16} y={198} width={402} height={132} rx={13} fill="var(--surface-2)" stroke="var(--diag-amber)" strokeWidth={1.8} />
      <text x={217} y={220} textAnchor="middle" fill="var(--diag-amber)" fontSize={13} fontFamily={EN} fontWeight={800}>
        Level 2: Dedicated ALU Control (Smaller &amp; Faster!)
      </text>
      <SvgBox x={28} y={236} w={116} h={76} title="ALU Control" sub="2+6 → 4 bits" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" titleSize={13} />

      {/* Clean non-colliding ALUOp[1:0] wire (enters top-right of ALU Control at x=116) */}
      <path d="M 301 154 L 301 182 L 116 182 L 116 232" fill="none" stroke="var(--diag-amber)" strokeWidth={2} markerEnd={`url(#${uid}-amber)`} />
      <text x={264} y={175} textAnchor="middle" fill="var(--diag-amber)" fontSize={11} fontFamily={MONO} fontWeight={700}>
        ALUOp[1:0] (00=add, 01=sub, 10=funct)
      </text>

      {/* Clean non-colliding funct[5:0] wire (enters top-left of ALU Control at x=56) */}
      <path d="M 56 132 L 56 232" fill="none" stroke="var(--diag-muted)" strokeWidth={1.8} markerEnd={`url(#${uid}-muted)`} />
      <text x={48} y={175} textAnchor="end" fill="var(--diag-muted)" fontSize={11} fontFamily={MONO} fontWeight={700}>[5:0]</text>

      {/* 4-bit ALU Control -> Main ALU (spacious 214x78 box holding all 6 ops cleanly inside!) */}
      <line x1={144} y1={274} x2={186} y2={274} stroke="var(--diag-emerald)" strokeWidth={2.4} markerEnd={`url(#${uid}-emerald)`} />
      <text x={165} y={265} textAnchor="middle" fill="var(--diag-emerald)" fontSize={11} fontFamily={MONO} fontWeight={700}>4-bit</text>
      <rect x={190} y={234} width={216} height={82} rx={11} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.8} />
      <text x={298} y={256} textAnchor="middle" fill="var(--diag-ink)" fontSize={14} fontFamily={EN} fontWeight={800}>Main ALU</text>
      <text x={298} y={278} textAnchor="middle" fill="var(--diag-ink)" fontSize={10.5} fontFamily={MONO} fontWeight={600}>0000 AND · 0001 OR · 0010 add</text>
      <text x={298} y={298} textAnchor="middle" fill="var(--diag-muted)" fontSize={10.5} fontFamily={MONO} fontWeight={600}>0110 sub · 0111 slt · 1100 NOR</text>

      {/* Bottom Strip: Fig. 4.24 Jump Datapath Extension (Final 2009 Q3!) */}
      <rect x={16} y={346} width={864} height={102} rx={13} fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" strokeWidth={1.8} />
      <text x={448} y={368} textAnchor="middle" fill="var(--diag-violet)" fontSize={13.5} fontFamily={EN} fontWeight={800}>
        Adding Jump (j) to Next-PC Path (Fig. 4.24 — Final 2009 Q3): Two 2:1 Muxes (Mergeable to One 3:1 Mux!)
      </text>
      <SvgBox x={34} y={380} w={172} h={52} title="(PC+4)[31:28]" sub="Top 4 bits" fill="var(--diag-box)" stroke="var(--diag-blue)" titleSize={12.5} monoTitle />
      <text x={220} y={411} textAnchor="middle" fill="var(--diag-violet)" fontSize={16} fontFamily={MONO} fontWeight={800}>||</text>
      <SvgBox x={234} y={380} w={176} h={52} title="Instr[25:0] << 2" sub="28-bit Target Offset" fill="var(--diag-box)" stroke="var(--diag-violet)" titleSize={12.5} monoTitle />
      <line x1={410} y1={406} x2={452} y2={406} stroke="var(--diag-violet)" strokeWidth={2.2} markerEnd={`url(#${uid}-violet)`} />
      <SvgBox x={456} y={380} w={146} h={52} title="Mux 1: PCSrc" sub="PC+4 vs Branch" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" titleSize={12.5} />
      <line x1={602} y1={406} x2={640} y2={406} stroke="var(--diag-amber)" strokeWidth={2.2} markerEnd={`url(#${uid}-amber)`} />
      <SvgBox x={644} y={380} w={132} h={52} title="Mux 2: Jump" sub="0:Mux1 · 1:J-Tgt" fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" titleSize={12.5} />
      <line x1={776} y1={406} x2={808} y2={406} stroke="var(--diag-emerald)" strokeWidth={2.4} markerEnd={`url(#${uid}-emerald)`} />
      <SvgBox x={812} y={380} w={50} h={52} title="PC" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={13.5} monoTitle />
    </svg>
  )
}

/* 19. §4.6 Pipelined Datapath, Pipeline Registers, Write-Reg Fix & EX/M/WB Staged Control */
function PipelinedControlDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 900 444" role="img" aria-label="Pipelined Datapath with 4 Pipeline Registers, Write-Register Return Path, and EX M WB Control Propagation">
      <ArrowDefs uid={uid} />
      <text x={450} y={22} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        §4.6 Pipelined Datapath &amp; Control: 4 Stage Registers + Staged Control (EX / M / WB) + Write-Reg Return Fix
      </text>

      {/* Top Staged Control Propagation Bus */}
      <SvgBox x={182} y={42} w={106} h={52} title="Control (ID)" sub="Generates 9b" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={13} />
      <line x1={288} y1={68} x2={330} y2={68} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />

      {/* Control Pipeline Register Slices (EX, M, WB) */}
      <rect x={334} y={42} width={54} height={60} rx={8} fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={1.8} />
      <text x={361} y={58} textAnchor="middle" fill="var(--diag-emerald)" fontSize={11.5} fontFamily={MONO} fontWeight={800}>WB(2)</text>
      <text x={361} y={75} textAnchor="middle" fill="var(--diag-amber)" fontSize={11.5} fontFamily={MONO} fontWeight={800}>M(3)</text>
      <text x={361} y={92} textAnchor="middle" fill="var(--diag-blue)" fontSize={11.5} fontFamily={MONO} fontWeight={800}>EX(4)</text>

      <line x1={388} y1={64} x2={530} y2={64} stroke="var(--diag-amber)" strokeWidth={2} markerEnd={`url(#${uid}-amber)`} />
      <line x1={388} y1={88} x2={428} y2={88} stroke="var(--diag-blue)" strokeWidth={2} />
      <path d="M 428 88 L 428 148" fill="none" stroke="var(--diag-blue)" strokeWidth={1.8} strokeDasharray="4 3" markerEnd={`url(#${uid}-blue)`} />

      <rect x={534} y={42} width={54} height={44} rx={8} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={1.8} />
      <text x={561} y={59} textAnchor="middle" fill="var(--diag-emerald)" fontSize={11.5} fontFamily={MONO} fontWeight={800}>WB(2)</text>
      <text x={561} y={76} textAnchor="middle" fill="var(--diag-amber)" fontSize={11.5} fontFamily={MONO} fontWeight={800}>M(3)</text>

      <line x1={588} y1={56} x2={724} y2={56} stroke="var(--diag-emerald)" strokeWidth={2} markerEnd={`url(#${uid}-emerald)`} />
      <path d="M 588 74 L 642 74 L 642 148" fill="none" stroke="var(--diag-amber)" strokeWidth={1.8} strokeDasharray="4 3" markerEnd={`url(#${uid}-amber)`} />

      <rect x={728} y={42} width={54} height={28} rx={8} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.8} />
      <text x={755} y={60} textAnchor="middle" fill="var(--diag-emerald)" fontSize={11.5} fontFamily={MONO} fontWeight={800}>WB(2)</text>
      <path d="M 782 56 L 832 56 L 832 148" fill="none" stroke="var(--diag-emerald)" strokeWidth={1.8} strokeDasharray="4 3" markerEnd={`url(#${uid}-emerald)`} />

      {/* 5 Stage Boxes + 4 Pipeline Register Tall Columns */}
      <SvgBox x={20} y={152} w={98} h={148} title="1. IF" sub="PC + I-Mem" fill="var(--diag-box)" stroke="var(--diag-blue)" />
      <rect x={132} y={114} width={44} height={224} rx={8} fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" strokeWidth={2} />
      <text x={154} y={222} textAnchor="middle" fill="var(--diag-ink)" fontSize={12.5} fontFamily={MONO} fontWeight={800}>IF/ID</text>
      <text x={154} y={242} textAnchor="middle" fill="var(--diag-muted)" fontSize={11} fontFamily={MONO}>64b</text>

      <SvgBox x={190} y={152} w={128} h={148} title="2. ID" sub="RegFile + SExt" fill="var(--diag-box)" stroke="var(--diag-violet)" />
      <rect x={334} y={114} width={54} height={224} rx={8} fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" strokeWidth={2} />
      <text x={361} y={222} textAnchor="middle" fill="var(--diag-ink)" fontSize={12.5} fontFamily={MONO} fontWeight={800}>ID/EX</text>
      <text x={361} y={242} textAnchor="middle" fill="var(--diag-muted)" fontSize={11} fontFamily={MONO}>~128b</text>

      <SvgBox x={402} y={152} w={118} h={148} title="3. EX" sub="ALU + BrAdd" fill="var(--diag-box)" stroke="var(--diag-amber)" />
      <rect x={534} y={114} width={54} height={224} rx={8} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={2} />
      <text x={561} y={222} textAnchor="middle" fill="var(--diag-ink)" fontSize={12.5} fontFamily={MONO} fontWeight={800}>EX/MEM</text>
      <text x={561} y={242} textAnchor="middle" fill="var(--diag-muted)" fontSize={11} fontFamily={MONO}>~97b</text>

      <SvgBox x={602} y={152} w={112} h={148} title="4. MEM" sub="Data Memory" fill="var(--diag-box)" stroke="var(--diag-emerald)" />
      <rect x={728} y={114} width={54} height={224} rx={8} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={2} />
      <text x={755} y={222} textAnchor="middle" fill="var(--diag-ink)" fontSize={12.5} fontFamily={MONO} fontWeight={800}>MEM/WB</text>
      <text x={755} y={242} textAnchor="middle" fill="var(--diag-muted)" fontSize={11} fontFamily={MONO}>~71b</text>

      <SvgBox x={796} y={152} w={84} h={148} title="5. WB" sub="WB Mux" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" />

      {/* Stage-to-stage arrows */}
      {[118, 176, 318, 388, 520, 588, 714, 782].map((ax, idx) => (
        <line key={ax} x1={ax} y1={226} x2={ax + (idx % 2 === 0 ? 11 : 11)} y2={226} stroke="var(--diag-ink)" strokeWidth={2} markerEnd={`url(#${uid}-muted)`} />
      ))}

      {/* CRITICAL §4.6 FIX: Write-Register Number (5-bit rd/rt) carried to MEM/WB and returned to ID RegFile! */}
      <path
        d="M 361 338 L 361 364 L 755 364 L 755 338"
        fill="none"
        stroke="var(--diag-rose)"
        strokeWidth={2.4}
      />
      <path
        d="M 755 364 L 755 382 L 254 382 L 254 303"
        fill="none"
        stroke="var(--diag-rose)"
        strokeWidth={2.6}
        markerEnd={`url(#${uid}-rose)`}
      />
      <rect x={198} y={396} width={544} height={32} rx={10} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" strokeWidth={1.6} />
      <text x={470} y={417} textAnchor="middle" fill="var(--diag-rose)" fontSize={11.5} fontFamily={MONO} fontWeight={800}>
        Fig. 4.41 Fix: Carry WriteReg# (rt/rd) → MEM/WB → Back to RegFile!
      </text>
    </svg>
  )
}

/* 20. §4.9 Pipelined Exception Handling (IF.Flush, ID.Flush, EX.Flush, Cause, EPC, 0x80000180) */
function ExceptionPipelineDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 880 426" role="img" aria-label="Pipelined Exception Handling with IF ID EX Flush, EPC, Cause, and 0x80000180 Handler">
      <ArrowDefs uid={uid} />
      <text x={440} y={22} textAnchor="middle" fill="var(--diag-rose)" fontSize={13.5} fontFamily={MONO} fontWeight={700}>
        §4.9 Overflow Exception in EX (Clock 6 → Clock 7): Flush IF/ID/EX, Complete MEM/WB, Jump to 0x80000180
      </text>

      {/* Pipeline snapshot in Clock 6 when add $1,$2,$1 overflows in EX */}
      {[
        { x: 24, stage: 'IF (Flushed)', instr: 'lw $16, 50($7)', pc: '0x54', action: 'IF.Flush → NOP', fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)' },
        { x: 192, stage: 'ID (Flushed)', instr: 'slt $15, $6, $7', pc: '0x50', action: 'ID.Flush → NOP', fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)' },
        { x: 360, stage: 'EX (OFFENDING)', instr: 'add $1, $2, $1', pc: '0x4C', action: 'EX.Flush (No WB!)', fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-rose)' },
        { x: 528, stage: 'MEM (Completes)', instr: 'or $13, $2, $6', pc: '0x48', action: '✓ Finishes Safely', fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' },
        { x: 696, stage: 'WB (Completes)', instr: 'and $12, $2, $5', pc: '0x44', action: '✓ Writes $12', fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' },
      ].map((b) => (
        <g key={b.stage}>
          <rect x={b.x} y={44} width={156} height={116} rx={12} fill={b.fill} stroke={b.stroke} strokeWidth={2} />
          <text x={b.x + 78} y={66} textAnchor="middle" fill={b.stroke} fontSize={12.5} fontFamily={MONO} fontWeight={800}>{b.stage}</text>
          <text x={b.x + 78} y={92} textAnchor="middle" fill="var(--diag-ink)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>{b.instr}</text>
          <text x={b.x + 78} y={114} textAnchor="middle" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>PC = {b.pc}</text>
          <text x={b.x + 78} y={142} textAnchor="middle" fill={b.stroke} fontSize={11.5} fontFamily={MONO} fontWeight={700}>{b.action}</text>
        </g>
      ))}

      {/* Arrows down from EX Overflow detection to 3 hardware actions */}
      <path d="M 438 160 L 438 206" fill="none" stroke="var(--diag-rose)" strokeWidth={2.6} markerEnd={`url(#${uid}-rose)`} />
      <path d="M 438 184 L 160 184 L 160 206" fill="none" stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <path d="M 438 184 L 716 184 L 716 206" fill="none" stroke="var(--diag-violet)" strokeWidth={2.2} markerEnd={`url(#${uid}-violet)`} />

      {/* 3 Hardware Exception Actions */}
      <SvgBox x={34} y={210} w={252} h={84} title="1. Save EPC Register" sub="EPC = 0x4C + 4 = 0x50 (OS subs 4)" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={13.5} />
      <SvgBox x={314} y={210} w={252} h={84} title="2. Set Cause Register" sub="12 = Overflow · 10 = Undefined Op" fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" titleSize={13.5} />
      <SvgBox x={594} y={210} w={252} h={84} title="3. Force PC ← 0x80000180" sub="Fetch OS Handler (Clock 7)" fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" titleSize={13.5} />

      {/* Bottom Precise Exception Contract Strip (2 crisp lines inside box!) */}
      <rect x={34} y={316} width={812} height={92} rx={12} fill="var(--surface-2)" stroke="var(--diag-stroke)" strokeWidth={1.5} />
      <text x={440} y={341} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={800}>
        Precise Exception Contract (MIPS Hardware + OS)
      </text>
      <text x={440} y={366} textAnchor="middle" fill="var(--diag-ink)" fontSize={11.5} fontFamily={MONO} fontWeight={600}>
        Prior instructions (and, or) complete  ·  Offending (add) prevented from writing $1
      </text>
      <text x={440} y={389} textAnchor="middle" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>
        Later instructions (slt, lw) flushed  ·  Simultaneous exceptions → earliest instruction wins!
      </text>
    </svg>
  )
}

/* 21. §5.1 Memory Hierarchy Pyramid & Two-Level Block Transfer (Fig. 5.1 & 5.2) */
function MemoryHierarchyDiagram({ uid }: { uid: string }) {
  const levels = [
    { w: 150, y: 56, title: 'CPU Registers', sub: '< 0.5 ns · ~1 KB', fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)' },
    { w: 230, y: 120, title: 'L1 / L2 / L3 Cache (SRAM)', sub: '0.5–10 ns · KB–MB', fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)' },
    { w: 310, y: 184, title: 'Main Memory (DRAM)', sub: '50–70 ns · GBs', fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' },
    { w: 390, y: 248, title: 'Flash SSD / Magnetic Disk', sub: '5 µs – 20 ms · TBs', fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' },
  ]
  return (
    <svg viewBox="0 0 880 390" role="img" aria-label="Memory Hierarchy Pyramid and Two-Level Block Transfer Model">
      <ArrowDefs uid={uid} />
      <text x={440} y={22} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        §5.1 Exploiting Locality: Illusion of Fast (SRAM Speed) + Large (Disk Capacity) at Low Cost/Byte
      </text>

      {/* Left: Pyramid */}
      {levels.map((lv) => (
        <SvgBox
          key={lv.title}
          x={225 - lv.w / 2}
          y={lv.y}
          w={lv.w}
          h={52}
          title={lv.title}
          sub={lv.sub}
          fill={lv.fill}
          stroke={lv.stroke}
          titleSize={13}
        />
      ))}
      {/* Left/Right vertical gradient labels */}
      <line x1={22} y1={296} x2={22} y2={62} stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-rose)`} />
      <text x={14} y={180} textAnchor="middle" fill="var(--diag-rose)" fontSize={11.5} fontFamily={MONO} fontWeight={700} transform="rotate(-90 14 180)">
        Faster · $/Bit ↑
      </text>
      <line x1={432} y1={62} x2={432} y2={296} stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-emerald)`} />
      <text x={442} y={180} textAnchor="middle" fill="var(--diag-emerald)" fontSize={11.5} fontFamily={MONO} fontWeight={700} transform="rotate(90 442 180)">
        Bigger · Cheaper
      </text>

      {/* Right Panel: Fig. 5.2 Two-Level Transfer & Inclusion Property */}
      <rect x={476} y={48} width={384} height={260} rx={14} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.6} />
      <text x={668} y={74} textAnchor="middle" fill="var(--diag-blue)" fontSize={14} fontFamily={EN} fontWeight={800}>
        Two-Level Transfer Unit: Block (Line)
      </text>
      <SvgBox x={582} y={88} w={172} h={42} title="Processor" fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" titleSize={13} />
      <line x1={668} y1={130} x2={668} y2={156} stroke="var(--diag-blue)" strokeWidth={2.2} markerEnd={`url(#${uid}-blue)`} />
      <text x={744} y={148} fill="var(--diag-emerald)" fontSize={11.5} fontFamily={MONO} fontWeight={700}>Hit: Hit Time</text>

      <SvgBox x={526} y={160} w={284} h={52} title="Upper Level (Cache)" sub="Subset of Lower Level (Inclusion)" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" titleSize={13} />
      <line x1={668} y1={212} x2={668} y2={242} stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-rose)`} />
      <text x={758} y={232} fill="var(--diag-rose)" fontSize={11.5} fontFamily={MONO} fontWeight={700}>Miss: Fetch Block</text>

      <SvgBox x={502} y={246} w={332} h={48} title="Lower Level (Main Memory)" sub="Miss Penalty = Access + Transfer + Fill" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={13} />

      {/* Bottom Summary Strip */}
      <rect x={22} y={324} width={838} height={50} rx={11} fill="var(--surface-2)" stroke="var(--diag-stroke)" strokeWidth={1.4} />
      <text x={441} y={346} textAnchor="middle" fill="var(--diag-ink)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>
        Temporal Locality (Reuse Soon → Keep in Upper Level)   |   Spatial Locality (Nearby Addrs → Fetch Whole Block)
      </text>
      <text x={441} y={365} textAnchor="middle" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>
        Miss Rate = 1 − Hit Rate   ·   AMAT = Hit Time + (Miss Rate × Miss Penalty)
      </text>
    </svg>
  )
}

/* 22. §5.2 Memory Technologies: Log-Scale Latency/Cost + DRAM Bank Architecture */
function MemoryTechPyramidDiagram({ uid }: { uid: string }) {
  const rows = [
    { name: 'SRAM (Cache)', time: '0.5–2.5 ns', cost: '$500–$1000 / GiB', bar: 44, fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)', note: '6–8T · No refresh' },
    { name: 'DRAM (RAM)', time: '50–70 ns (~50×)', cost: '$10–$20 / GiB', bar: 108, fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)', note: '1T+1C · Refresh' },
    { name: 'Flash (SSD)', time: '5k–50k ns (~1000×)', cost: '$0.75–$1.00 / GiB', bar: 176, fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)', note: 'Wear leveling' },
    { name: 'Magnetic Disk', time: '5M–20M ns (~10⁵×)', cost: '$0.05–$0.10 / GiB', bar: 232, fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)', note: 'Seek + Rotate' },
  ]
  return (
    <svg viewBox="0 0 900 398" role="img" aria-label="Memory Technologies Access Time and Cost Comparison plus DRAM Bank Organization">
      <ArrowDefs uid={uid} />
      <text x={450} y={22} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        §5.2 Memory Technologies (P&amp;H 2012 Baseline): 7 Orders of Magnitude in Latency &amp; 10,000× in Cost/GiB
      </text>

      {/* Top Panel: Log-scale bars */}
      <rect x={18} y={38} width={864} height={206} rx={13} fill="var(--diag-box)" stroke="var(--diag-stroke)" strokeWidth={1.5} />
      <text x={36} y={62} fill="var(--diag-ink)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>Technology</text>
      <text x={172} y={62} fill="var(--diag-blue)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>Typical Access Time (Log Scale)</text>
      <text x={582} y={62} fill="var(--diag-emerald)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>Cost / GiB (2012)</text>
      <text x={744} y={62} fill="var(--diag-muted)" fontSize={12.5} fontFamily={MONO} fontWeight={700}>Key Trait</text>

      {rows.map((r, i) => {
        const y = 78 + i * 39
        return (
          <g key={r.name}>
            <text x={36} y={y + 20} fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>{r.name}</text>
            <rect x={172} y={y + 3} width={r.bar} height={24} rx={6} fill={r.fill} stroke={r.stroke} strokeWidth={1.6} />
            <text x={172 + r.bar + 8} y={y + 20} fill={r.stroke} fontSize={11.5} fontFamily={MONO} fontWeight={700}>{r.time}</text>
            <text x={582} y={y + 20} fill="var(--diag-ink)" fontSize={11.5} fontFamily={MONO} fontWeight={600}>{r.cost}</text>
            <text x={744} y={y + 20} fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>{r.note}</text>
          </g>
        )
      })}

      {/* Bottom Panel: DRAM Row Buffer + DDR4 Interleaving + Disk Access Time */}
      <rect x={18} y={258} width={426} height={124} rx={13} fill="var(--surface-2)" stroke="var(--diag-blue)" strokeWidth={1.6} />
      <text x={231} y={280} textAnchor="middle" fill="var(--diag-blue)" fontSize={13} fontFamily={EN} fontWeight={800}>
        DRAM Speed Tricks (Fig. 5.4)
      </text>
      <SvgBox x={34} y={292} w={116} h={48} title="Activate Row" sub="35 ns (New Row)" fill="var(--diag-blue-fill)" stroke="var(--diag-blue)" titleSize={12} />
      <line x1={150} y1={316} x2={176} y2={316} stroke="var(--diag-blue)" strokeWidth={2} markerEnd={`url(#${uid}-blue)`} />
      <SvgBox x={180} y={292} w={114} h={48} title="Row Buffer" sub="0.8 ns Burst!" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={12} />
      <line x1={294} y1={316} x2={320} y2={316} stroke="var(--diag-emerald)" strokeWidth={2} markerEnd={`url(#${uid}-emerald)`} />
      <SvgBox x={324} y={292} w={104} h={48} title="DDR4 ×2" sub="↑ & ↓ Edges" fill="var(--diag-violet-fill)" stroke="var(--diag-violet)" titleSize={12} />
      <text x={231} y={366} textAnchor="middle" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>
        DDR4-3200 (1600 MHz) × 8 B DIMM = PC25600 (25.6 GB/s)
      </text>

      <rect x={458} y={258} width={424} height={124} rx={13} fill="var(--surface-2)" stroke="var(--diag-emerald)" strokeWidth={1.6} />
      <text x={670} y={280} textAnchor="middle" fill="var(--diag-emerald)" fontSize={13} fontFamily={EN} fontWeight={800}>
        Magnetic Disk Access Time Formula (§5.2)
      </text>
      <SvgBox x={474} y={292} w={118} h={48} title="1. Seek Time" sub="3–13 ms (Track)" fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" titleSize={12} />
      <text x={604} y={321} textAnchor="middle" fill="var(--diag-ink)" fontSize={15} fontFamily={MONO} fontWeight={800}>+</text>
      <SvgBox x={616} y={292} w={128} h={48} title="2. Rotation" sub="0.5 / (RPM/60)" fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" titleSize={12} />
      <text x={756} y={321} textAnchor="middle" fill="var(--diag-ink)" fontSize={15} fontFamily={MONO} fontWeight={800}>+</text>
      <SvgBox x={768} y={292} w={98} h={48} title="3. Transfer" sub="Size / Rate" fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" titleSize={12} />
      <text x={670} y={366} textAnchor="middle" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>
        5400 RPM avg rotation = 0.5 / (5400/60) = 5.56 ms
      </text>
    </svg>
  )
}

/* 23. §5.14 C Row-Major Layout, Loop Interchange (i-j-k vs i-k-j) & Cache Blocking */
function MatrixStrideLayoutDiagram({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 900 416" role="img" aria-label="Row-Major Memory Layout, Loop Interchange Stride Comparison, and Cache Blocking">
      <ArrowDefs uid={uid} />
      <text x={450} y={22} textAnchor="middle" fill="var(--diag-muted)" fontSize={13} fontFamily={MONO} fontWeight={600}>
        §5.14 Cache-Friendly Matrix Code: C Row-Major Layout, Unit-Stride Loop Interchange &amp; B×B Blocking
      </text>

      {/* Top Panel: 2D Matrix flattened into 1D Row-Major Cache Lines */}
      <rect x={18} y={38} width={864} height={116} rx={13} fill="var(--diag-box)" stroke="var(--diag-blue)" strokeWidth={1.6} />
      <text x={36} y={62} fill="var(--diag-blue)" fontSize={13} fontFamily={EN} fontWeight={800}>
        1. C/C++ Row-Major Memory Layout (Adjacent Columns Share the Same Cache Line / &quot;Egg Carton&quot;!)
      </text>
      {[
        { label: 'Row 0 (Line 0)', cells: ['[0][0]', '[0][1]', '[0][2]', '[0][3]'], x: 36, fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)' },
        { label: 'Row 1 (Line 1)', cells: ['[1][0]', '[1][1]', '[1][2]', '[1][3]'], x: 320, fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)' },
        { label: 'Row 2 (Line 2)', cells: ['[2][0]', '[2][1]', '[2][2]', '[2][3]'], x: 604, fill: 'var(--diag-violet-fill)', stroke: 'var(--diag-violet)' },
      ].map((blk) => (
        <g key={blk.label}>
          <text x={blk.x + 128} y={84} textAnchor="middle" fill={blk.stroke} fontSize={11.5} fontFamily={MONO} fontWeight={700}>{blk.label}</text>
          {blk.cells.map((c, ci) => (
            <g key={c}>
              <rect x={blk.x + ci * 64} y={92} width={60} height={34} rx={6} fill={blk.fill} stroke={blk.stroke} strokeWidth={1.5} />
              <text x={blk.x + ci * 64 + 30} y={113} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>{c}</text>
            </g>
          ))}
        </g>
      ))}
      <text x={450} y={145} textAnchor="middle" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>
        Row walk (j++): Stride 1 (1 Miss → 3 Hits per 4-elem line!)   ·   Column walk (i++): Stride N (Miss on EVERY step!)
      </text>

      {/* Bottom Left: i-j-k vs i-k-j Loop Interchange */}
      <rect x={18} y={168} width={446} height={232} rx={13} fill="var(--diag-box)" stroke="var(--diag-amber)" strokeWidth={1.6} />
      <text x={241} y={192} textAnchor="middle" fill="var(--diag-amber)" fontSize={13.5} fontFamily={EN} fontWeight={800}>
        2. Loop Interchange: C[i][j] += A[i][k] * B[k][j]
      </text>

      {/* Bad i-j-k */}
      <rect x={34} y={206} width={414} height={82} rx={10} fill="var(--diag-rose-fill)" stroke="var(--diag-rose)" strokeWidth={1.5} />
      <text x={48} y={228} fill="var(--diag-rose)" fontSize={12.5} fontFamily={MONO} fontWeight={800}>✘ Naive i → j → k (Inner loop = k)</text>
      <text x={48} y={250} fill="var(--diag-ink)" fontSize={12} fontFamily={MONO}>A[i][k]: Stride 1 ✓  |  C[i][j]: Stride 0 (Reg) ✓</text>
      <text x={48} y={272} fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>B[k][j]: Stride N ✘ (Jumps rows → Cache Thrash!)</text>

      {/* Good i-k-j */}
      <rect x={34} y={302} width={414} height={84} rx={10} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.6} />
      <text x={48} y={324} fill="var(--diag-emerald)" fontSize={12.5} fontFamily={MONO} fontWeight={800}>✓ Interchanged i → k → j (Inner loop = j)</text>
      <text x={48} y={346} fill="var(--diag-ink)" fontSize={12} fontFamily={MONO}>A[i][k]: Stride 0 (Held in Register!) ✓</text>
      <text x={48} y={368} fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>B[k][j] &amp; C[i][j]: BOTH Unit Stride (+1) ✓ (&gt;10×!)</text>

      {/* Bottom Right: Cache Blocking / Tiling (§5.14 Fig. 5.47–5.48) */}
      <rect x={478} y={168} width={404} height={232} rx={13} fill="var(--diag-box)" stroke="var(--diag-violet)" strokeWidth={1.6} />
      <text x={680} y={192} textAnchor="middle" fill="var(--diag-violet)" fontSize={13.5} fontFamily={EN} fontWeight={800}>
        3. Cache Blocking / Tiling (§5.14, B = 32)
      </text>
      {/* 3 mini tiled matrices C += A x B */}
      {[
        { title: 'C (N×N)', x: 500, hlX: 540, hlY: 244, col: 'var(--diag-emerald)' },
        { title: 'A (N×N)', x: 632, hlX: 672, hlY: 244, col: 'var(--diag-blue)' },
        { title: 'B (N×N)', x: 764, hlX: 804, hlY: 266, col: 'var(--diag-amber)' },
      ].map((m) => (
        <g key={m.title}>
          <text x={m.x + 48} y={214} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>{m.title}</text>
          <rect x={m.x} y={222} width={96} height={96} rx={6} fill="var(--surface-2)" stroke="var(--diag-stroke)" strokeWidth={1.5} />
          {/* Grid lines */}
          {[32, 64].map((o) => (
            <g key={o}>
              <line x1={m.x + o} y1={222} x2={m.x + o} y2={318} stroke="var(--diag-stroke)" strokeWidth={0.9} strokeDasharray="3 2" />
              <line x1={m.x} y1={222 + o} x2={m.x + 96} y2={222 + o} stroke="var(--diag-stroke)" strokeWidth={0.9} strokeDasharray="3 2" />
            </g>
          ))}
          <rect x={m.hlX - 8} y={m.hlY} width={32} height={32} rx={4} fill={m.col} opacity={0.35} stroke={m.col} strokeWidth={2} />
          <text x={m.hlX + 8} y={m.hlY + 20} textAnchor="middle" fill="var(--diag-ink)" fontSize={11} fontFamily={MONO} fontWeight={800}>B×B</text>
        </g>
      ))}
      <text x={614} y={276} textAnchor="middle" fill="var(--diag-ink)" fontSize={14} fontFamily={MONO} fontWeight={800}>+=</text>
      <text x={746} y={276} textAnchor="middle" fill="var(--diag-ink)" fontSize={14} fontFamily={MONO} fontWeight={800}>×</text>

      <rect x={490} y={332} width={380} height={54} rx={9} fill="var(--surface-2)" stroke="var(--diag-violet)" strokeWidth={1.3} />
      <text x={680} y={354} textAnchor="middle" fill="var(--diag-ink)" fontSize={11.5} fontFamily={MONO} fontWeight={700}>
        3 Active Tiles (32×32 doubles) = 24 KB ≤ 32 KB L1!
      </text>
      <text x={680} y={374} textAnchor="middle" fill="var(--diag-emerald)" fontSize={10.8} fontFamily={MONO} fontWeight={700}>
        P&amp;H Fig. 5.49: Unblocked 0.8 → Blocked 12.0 GFLOPS (15×!)
      </text>
    </svg>
  )
}

export function Diagram({
  variant,
  title,
  caption,
}: {
  variant: DiagramVariant
  title?: string
  caption?: string
}) {
  const rawId = useId()
  const uid = 'diag' + rawId.replace(/[^a-zA-Z0-9]/g, '')
  const heading = title ?? DEFAULT_TITLES[variant]

  return (
    <figure className="diagram-figure">
      <figcaption className="diagram-header">
        <strong>
          <BiDiText text={heading} />
        </strong>
        <span className="badge blue">Architecture Diagram</span>
      </figcaption>

      <div className="diagram-canvas">
        {variant === 'cpu' && <CpuDiagram uid={uid} />}
        {variant === 'memory' && <MemoryDiagram uid={uid} />}
        {variant === 'chip-yield' && <ChipYieldDiagram uid={uid} />}
        {variant === 'power-wall' && <PowerWallDiagram uid={uid} />}
        {variant === 'amdahl-bar' && <AmdahlBarDiagram />}
        {variant === 'endian' && <EndianDiagram uid={uid} />}
        {variant === 'formats' && <FormatsDiagram />}
        {variant === 'branch' && <BranchDiagram uid={uid} />}
        {variant === 'addressing-modes' && <AddressingModesDiagram uid={uid} />}
        {variant === 'll-sc-timeline' && <LlScTimelineDiagram uid={uid} />}
        {variant === 'translation-pipeline' && <TranslationPipelineDiagram uid={uid} />}
        {variant === 'datapath-overview' && <DatapathOverviewDiagram uid={uid} />}
        {variant === 'datapath-single-cycle' && <DatapathSingleCycleDiagram uid={uid} />}
        {variant === 'datapath-control' && <DatapathControlDiagram uid={uid} />}
        {variant === 'pipeline-stages' && <PipelineStagesDiagram />}
        {variant === 'pipelined-control' && <PipelinedControlDiagram uid={uid} />}
        {variant === 'forwarding-paths' && <ForwardingPathsDiagram uid={uid} />}
        {variant === 'load-use-stall' && <LoadUseStallDiagram uid={uid} />}
        {variant === 'branch-2bit-fsm' && <Branch2BitFsmDiagram uid={uid} />}
        {variant === 'exception-pipeline' && <ExceptionPipelineDiagram uid={uid} />}
        {variant === 'memory-hierarchy' && <MemoryHierarchyDiagram uid={uid} />}
        {variant === 'memory-tech-pyramid' && <MemoryTechPyramidDiagram uid={uid} />}
        {variant === 'matrix-stride-layout' && <MatrixStrideLayoutDiagram uid={uid} />}
      </div>

      {caption && (
        <div className="diagram-caption">
          <BiDiText text={caption} block />
        </div>
      )}
    </figure>
  )
}
