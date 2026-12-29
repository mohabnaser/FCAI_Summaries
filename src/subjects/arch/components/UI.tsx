import type { ReactNode } from 'react'

export type BadgeTone = 'default' | 'blue' | 'emerald' | 'amber' | 'rose' | 'violet'

export function Badge({
  children,
  tone = 'default',
  className,
}: {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}) {
  const toneCls = tone === 'default' ? '' : ` ${tone}`
  const extra = className ? ` ${className}` : ''
  return <span className={`badge${toneCls}${extra}`}>{children}</span>
}

const STAT_TONE_BORDER: Record<Exclude<BadgeTone, 'default'>, string> = {
  blue: 'var(--accent)',
  emerald: 'var(--emerald)',
  amber: 'var(--amber)',
  rose: 'var(--rose)',
  violet: 'var(--violet)',
}

export function StatCard({
  label,
  value,
  sub,
  detail,
  tone,
  icon,
}: {
  label: string
  value: ReactNode
  sub?: ReactNode
  detail?: ReactNode
  tone?: Exclude<BadgeTone, 'default'>
  icon?: ReactNode
}) {
  const caption = sub ?? detail
  return (
    <div
      className="stat-card"
      style={tone ? { borderTop: `3px solid ${STAT_TONE_BORDER[tone]}` } : undefined}
    >
      <div className="row between" style={{ gap: 8 }}>
        <span className="stat-lbl">{label}</span>
        {icon && <span style={{ color: tone ? STAT_TONE_BORDER[tone] : 'var(--accent)' }}>{icon}</span>}
      </div>
      <div className="stat-val">{value}</div>
      {caption && <div className="stat-sub">{caption}</div>}
    </div>
  )
}

const PROGRESS_TONE_BG: Record<Exclude<BadgeTone, 'default'>, string> = {
  blue: 'linear-gradient(90deg, var(--accent), #3b82f6)',
  emerald: 'linear-gradient(90deg, var(--emerald), #10b981)',
  amber: 'linear-gradient(90deg, var(--amber), #f59e0b)',
  rose: 'linear-gradient(90deg, var(--rose), #f43f5e)',
  violet: 'linear-gradient(90deg, var(--violet), #8b5cf6)',
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showPercent = false,
  light = true,
  tone,
}: {
  value: number
  max?: number
  label?: string
  showPercent?: boolean
  light?: boolean
  tone?: Exclude<BadgeTone, 'default'>
}) {
  const pct = max > 0 ? Math.max(0, Math.min(100, Math.round((value / max) * 100))) : 0
  return (
    <div className="stack-sm" style={{ gap: 6 }}>
      {(label || showPercent) && (
        <div className="row between" style={{ fontSize: 'var(--text-xs)', color: 'var(--muted)' }}>
          <span>{label}</span>
          {showPercent && (
            <strong dir="ltr" style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink)' }}>
              {pct}%
            </strong>
          )}
        </div>
      )}
      <div
        className={`progress-track${light ? ' light' : ''}`}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Progress'}
      >
        <div
          className="progress-fill"
          style={{
            width: `${pct}%`,
            background: tone ? PROGRESS_TONE_BG[tone] : undefined,
          }}
        />
      </div>
    </div>
  )
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  children,
}: {
  icon?: ReactNode
  title: string
  description?: ReactNode
  action?: ReactNode
  children?: ReactNode
}) {
  return (
    <div
      className="card card-pad"
      style={{
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
        padding: '36px 24px',
      }}
    >
      {icon && (
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: 'var(--accent-soft)',
            color: 'var(--accent)',
            border: '1px solid var(--accent-border)',
            display: 'grid',
            placeItems: 'center',
          }}
          aria-hidden
        >
          {icon}
        </div>
      )}
      <h3 style={{ fontSize: 'var(--text-lg)' }}>{title}</h3>
      {(description || children) && (
        <p className="muted" style={{ maxWidth: '48ch', fontSize: 15.5 }}>
          {description ?? children}
        </p>
      )}
      {action && <div style={{ marginTop: 4 }}>{action}</div>}
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  as = 'h2',
}: {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  action?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
}) {
  const HeadingTag = as
  return (
    <div className="row between wrap" style={{ gap: 14, alignItems: 'flex-end' }}>
      <div className="stack-sm" style={{ gap: 4 }}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <HeadingTag>{title}</HeadingTag>
        {subtitle && (
          <p className="muted" style={{ fontSize: 15.5 }}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="row wrap">{action}</div>}
    </div>
  )
}

export function ProgressRing({
  value,
  size = 84,
  stroke = 6,
  sublabel = 'Complete',
}: {
  value: number
  size?: number
  stroke?: number
  sublabel?: string
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (clamped / 100) * circumference

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
      }}
      role="img"
      aria-label={`${clamped}% ${sublabel}`}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth={stroke}
          opacity={0.55}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          lineHeight: 1.15,
        }}
      >
        <span
          dir="ltr"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: size >= 80 ? 18 : 15,
            fontWeight: 800,
            color: 'var(--ink)',
          }}
        >
          {clamped}%
        </span>
        <span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>{sublabel}</span>
      </div>
    </div>
  )
}
