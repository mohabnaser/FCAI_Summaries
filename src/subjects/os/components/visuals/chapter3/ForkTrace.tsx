import { useState } from 'react'
import { GitBranch, Minus, Plus, RotateCcw, Terminal } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type Mode = 'trace' | 'tree'

// ── Mode 1: Slide 3.26 C Program Trace ──
const code = [
  'int main()',
  '{',
  '    pid_t pid;',
  '    pid = fork();',
  '    if (pid < 0) {          /* error */',
  '        fprintf(stderr, "Fork Failed");',
  '        return 1;',
  '    }',
  '    else if (pid == 0) {    /* child */',
  '        execlp("/bin/ls", "ls", NULL);',
  '    }',
  '    else {                  /* parent */',
  '        wait(NULL);',
  '        printf("Child Complete");',
  '    }',
  '    return 0;',
  '}',
]

type Lane = { line: number | null; state: string; pidVar: string; program: string }

interface Step {
  parent: Lane
  child: Lane | null
  output: string[]
  note: LText
}

const PARENT = 2600
const CHILD = 2601

const steps: Step[] = [
  {
    parent: { line: 2, state: 'running', pidVar: '?', program: 'a.out' },
    child: null,
    output: [],
    note: {
      en: `One process (pid ${PARENT}) starts \`main()\` and declares \`pid_t pid\`.`,
      ar: `process واحدة (pid ${PARENT}) بتبدأ \`main()\` وبتعرّف المتغير \`pid\`.`,
    },
  },
  {
    parent: { line: 3, state: 'running', pidVar: '?', program: 'a.out' },
    child: null,
    output: [],
    note: {
      en: '`fork()` asks the OS to create a new child process — a **duplicate** of the parent’s address space.',
      ar: 'الـ `fork()` بتطلب من الـ OS child process جديدة، **نسخة** من الـ address space بتاع الـ parent.',
    },
  },
  {
    parent: { line: 11, state: 'running', pidVar: String(CHILD), program: 'a.out' },
    child: { line: 8, state: 'ready (concurrent)', pidVar: '0', program: 'a.out (copy)' },
    output: [],
    note: {
      en: `\`fork()\` returns **twice**: **${CHILD}** (child’s pid) to the parent (\`else\` branch) and **0** to the child (\`pid == 0\` branch). Both now exist concurrently.`,
      ar: `الـ \`fork()\` بترجع **مرتين**: **${CHILD}** (pid الـ child) للـ parent فيدخل الـ \`else\`، و **0** للـ child فيدخل \`pid == 0\`. والاتنين موجودين مع بعض دلوقتي.`,
    },
  },
  {
    parent: { line: 12, state: 'waiting', pidVar: String(CHILD), program: 'a.out' },
    child: { line: 9, state: 'running', pidVar: '—', program: '/bin/ls' },
    output: [],
    note: {
      en: 'The parent calls **`wait(NULL)`** and blocks until the child finishes. The child calls **`execlp()`**, replacing its entire memory space with `/bin/ls`.',
      ar: 'الـ parent بينادي **`wait(NULL)`** ويستنى، والـ child بينادي **`execlp()`** فبرنامجه كله بيتغير لـ `/bin/ls`.',
    },
  },
  {
    parent: { line: 12, state: 'waiting → ready', pidVar: String(CHILD), program: 'a.out' },
    child: { line: null, state: 'terminated', pidVar: '—', program: '/bin/ls' },
    output: ['a.out  docs  main.c  notes.txt'],
    note: {
      en: '`/bin/ls` finishes and calls `exit()`. The OS deallocates its resources and returns status to the parent via `wait()`, moving the parent back to **ready**.',
      ar: 'الـ `/bin/ls` بيخلص بـ `exit()`، والـ OS بياخد موارده ويرجّع الـ status للـ parent عن طريق `wait()`، والـ parent يبقى **ready**.',
    },
  },
  {
    parent: { line: 13, state: 'running', pidVar: String(CHILD), program: 'a.out' },
    child: null,
    output: ['a.out  docs  main.c  notes.txt', 'Child Complete'],
    note: {
      en: 'The parent resumes after `wait()` and prints `Child Complete` — guaranteed to appear after the child’s output.',
      ar: 'الـ parent بيكمّل بعد `wait()` ويطبع `Child Complete`، وأكيد دي بتطلع بعد ما الـ child يخلص.',
    },
  },
  {
    parent: { line: 15, state: 'terminated', pidVar: String(CHILD), program: 'a.out' },
    child: null,
    output: ['a.out  docs  main.c  notes.txt', 'Child Complete'],
    note: {
      en: '`return 0` terminates the parent too. Summary: **`fork()`** creates, **`exec()`** replaces, **`wait()`** synchronizes, **`exit()`** terminates.',
      ar: 'الـ `return 0` بينهي الـ parent كمان. الخلاصة: **`fork()`** بتعمل، و **`exec()`** بتغيّر البرنامج، و **`wait()`** بتستنى، و **`exit()`** بتنهي.',
    },
  },
]

function LaneCard({
  who,
  whoAr,
  pid,
  lane,
  tone,
  isArabic,
}: {
  who: string
  whoAr: string
  pid: number
  lane: Lane | null
  tone: 'cyan' | 'amber'
  isArabic: boolean
}) {
  const color = tone === 'cyan' ? 'border-cyan-neon/40 text-cyan-neon' : 'border-amber-neon/40 text-amber-neon'
  return (
    <div
      className={cn(
        'rounded-xl border bg-ink-900/55 px-3.5 py-3 transition-opacity',
        lane ? color : 'border-line-soft text-mist-600 opacity-60',
      )}
      dir="ltr"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-display text-[0.98rem] font-semibold">
          <span>{who}</span>
          {isArabic && /[\u0600-\u06FF]/.test(whoAr) ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.76rem] font-normal opacity-85" lang="ar" dir="rtl">
                {whoAr}
              </span>
            </>
          ) : null}
        </span>
        <span className="font-mono text-[0.7rem]">pid {pid}</span>
      </div>
      {lane ? (
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-[0.74rem] text-mist-300">
          <dt className="text-mist-500">state</dt>
          <dd className="text-mist-100">{lane.state}</dd>
          <dt className="text-mist-500">program</dt>
          <dd className="text-mist-100">{lane.program}</dd>
          <dt className="text-mist-500">pid var</dt>
          <dd className="text-mist-100">{lane.pidVar}</dd>
        </dl>
      ) : (
        <p className="mt-2 font-mono text-[0.74rem]">
          {who === 'Child' ? (isArabic ? 'not active yet / terminated' : 'not created yet / gone') : '—'}
        </p>
      )}
    </div>
  )
}

// ── Mode 2: 2^n Interactive Fork Tree Builder ──
interface TreeNode {
  id: string
  parentId: string | null
  bornAt: number
  col: number
  totalCols: number
}

const GEN_COLORS = [
  'var(--color-cyan-neon)',
  'var(--color-amber-neon)',
  'var(--color-violet-neon)',
  'var(--color-teal-neon)',
  'var(--color-rose-neon)',
]

function buildForkTree(n: number): TreeNode[] {
  let nodes: Array<{ id: string; parentId: string | null; bornAt: number }> = [
    { id: 'P0', parentId: null, bornAt: 0 },
  ]
  let nextNum = 1
  for (let call = 1; call <= n; call += 1) {
    const nextGen: Array<{ id: string; parentId: string | null; bornAt: number }> = []
    for (const parent of nodes) {
      nextGen.push(parent)
      nextGen.push({ id: `P${nextNum++}`, parentId: parent.id, bornAt: call })
    }
    nodes = nextGen
  }
  return nodes.map((node, idx) => ({ ...node, col: idx, totalCols: nodes.length }))
}

function ForkTreeMode() {
  const { isArabic } = useLanguage()
  const [n, setN] = useState(3)
  const [pickedId, setPickedId] = useState<string>('P0')
  const nodes = buildForkTree(n)
  const total = 2 ** n
  const children = total - 1
  const picked = nodes.find((node) => node.id === pickedId) ?? nodes[0]!

  // Compute node lineage back to P0
  const lineage = new Set<string>()
  let cursor: TreeNode | undefined = picked
  while (cursor) {
    lineage.add(cursor.id)
    cursor = cursor.parentId ? nodes.find((c) => c.id === cursor!.parentId) : undefined
  }

  const W = 640
  const H = Math.max(150, 56 + n * 48)
  const xFor = (col: number, count: number) => ((col + 0.5) / count) * (W - 40) + 20
  const yFor = (gen: number) => 28 + gen * 46

  // Build parent → child visual lines (each node placed at row = bornAt, with bottom leaf bar at row = n)
  const nodePos = new Map(nodes.map((node) => [node.id, { x: xFor(node.col, node.totalCols), y: yFor(node.bornAt) }]))

  return (
    <div className="space-y-3">
      {/* Controls & Formula Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setN((v) => Math.max(0, v - 1))
              setPickedId('P0')
            }}
            disabled={n === 0}
            aria-label="Remove one fork call"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="rounded-lg border border-cyan-neon/40 bg-cyan-neon/10 px-3 py-1 font-mono text-[0.78rem] font-semibold text-cyan-neon">
            n = {n} fork() {n === 1 ? 'call' : 'calls'}
          </span>
          <button
            type="button"
            className="btn btn-primary btn-sm inline-flex items-center gap-1"
            onClick={() => setN((v) => Math.min(4, v + 1))}
            disabled={n === 4}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call fork()</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setN(0)
              setPickedId('P0')
            }}
            aria-label="Reset fork calls"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 font-mono text-[0.72rem]">
          <span className="badge badge-cyan">Total = 2^{n} = {total}</span>
          <span className="badge badge-amber">New children = 2^{n} − 1 = {children}</span>
          <span className="badge">Parent = 1</span>
        </div>
      </div>

      {/* Live C snippet + SVG Binary Tree */}
      <div className="grid gap-3 lg:grid-cols-[13.5rem_minmax(0,1fr)]" dir="ltr">
        <pre className="overflow-x-auto rounded-xl border border-line bg-ink-950/80 p-3 font-mono text-[0.76rem] leading-[1.7] text-mist-300">
          <span className="block text-mist-400">int main() {'{'}</span>
          {n === 0 ? (
            <span className="block pl-3 text-mist-500">{'/* no fork() yet */'}</span>
          ) : (
            Array.from({ length: n }, (_, idx) => (
              <span
                key={idx}
                className={cn(
                  'block rounded px-2',
                  idx === n - 1 ? 'bg-amber-neon/15 font-semibold text-amber-100' : 'text-mist-200',
                )}
              >
                {'  '}fork(); <span className="text-mist-500">// #{idx + 1} → ×2</span>
              </span>
            ))
          )}
          <span className="block text-mist-400">{'  return 0;\n}'}</span>
        </pre>

        <div className="overflow-x-auto rounded-xl border border-line-soft bg-ink-950/60 p-2">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mx-auto block w-full min-w-[24rem] max-w-[35rem] select-none"
            role="img"
            aria-label={`Fork tree for ${n} sequential fork calls creating ${total} total processes`}
          >
            {/* Generation row guide lines */}
            {Array.from({ length: n + 1 }, (_, gen) => (
              <g key={gen}>
                <line
                  x1={10}
                  y1={yFor(gen)}
                  x2={W - 10}
                  y2={yFor(gen)}
                  strokeDasharray="3 4"
                  strokeWidth={0.8}
                  style={{ stroke: 'var(--color-line-soft)' }}
                />
                <text x={12} y={yFor(gen) - 6} fontSize="9" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-500)' }}>
                  {gen === 0 ? 'start' : `fork #${gen}`}
                </text>
              </g>
            ))}

            {/* Edges from parent to child */}
            {nodes.map((node) => {
              if (!node.parentId) return null
              const pPos = nodePos.get(node.parentId)!
              const cPos = nodePos.get(node.id)!
              const hot = lineage.has(node.id) && lineage.has(node.parentId)
              return (
                <path
                  key={`edge-${node.id}`}
                  d={`M ${pPos.x} ${pPos.y} L ${pPos.x} ${cPos.y - 16} L ${cPos.x} ${cPos.y}`}
                  fill="none"
                  strokeWidth={hot ? 2.2 : 1.2}
                  style={{ stroke: hot ? 'var(--color-cyan-neon)' : 'var(--color-line)' }}
                />
              )
            })}

            {/* Clickable process nodes */}
            {nodes.map((node) => {
              const pos = nodePos.get(node.id)!
              const color = GEN_COLORS[node.bornAt % GEN_COLORS.length]!
              const active = node.id === picked.id
              const inLine = lineage.has(node.id)
              const radius = n >= 4 ? 13 : 16
              return (
                <g
                  key={node.id}
                  onClick={() => setPickedId(node.id)}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect process ${node.id}`}
                >
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={radius}
                    strokeWidth={active ? 2.8 : inLine ? 2 : 1.4}
                    style={{
                      fill: active ? `color-mix(in srgb, ${color} 28%, var(--color-ink-900))` : 'var(--color-ink-900)',
                      stroke: color,
                    }}
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 3.5}
                    textAnchor="middle"
                    fontSize={n >= 4 ? '9' : '10.5'}
                    fontWeight={700}
                    fontFamily="var(--font-mono)"
                    style={{ fill: 'var(--color-mist-50)' }}
                  >
                    {node.id}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      {/* Selected Node Inspector */}
      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.72rem]" dir="ltr">
          <span className="text-cyan-neon font-semibold">
            {picked.id} · {picked.parentId ? `child of ${picked.parentId} (born at fork #${picked.bornAt})` : 'original parent process'}
          </span>
          <span className="text-mist-400">
            remaining fork() calls executed: {n - picked.bornAt}
            {isArabic ? ' ' : ''}
          </span>
        </div>
        <BilingualProse
          text={{
            en: `Every sequential \`fork()\` **doubles** the number of living processes because each newly created child resumes right after the \`fork()\` that spawned it and runs all remaining \`fork()\` calls: **${n} calls → 2^${n} = ${total} total processes** (**${children}** new children + 1 parent).`,
            ar: `كل \`fork()\` **بيضاعف** عدد الـ processes، لأن كل child بيكمّل من الـ return بتاع الـ \`fork()\` اللي عملته وينفّذ الباقي: **${n} calls → \`2^${n} = ${total}\` processes في المجموع** (**${children}** children + الـ parent الأصلي).`,
          }}
          className="text-[0.88rem]"
        />
      </div>
    </div>
  )
}

export function ForkTraceVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [mode, setMode] = useState<Mode>('trace')
  const [step, setStep] = useState(0)
  const current = steps[step]!

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Step through fork()/execlp()/wait() line by line, or switch to the 2^n Fork Tree Builder.',
          ar: 'امشي مع `fork()` و `execlp()` و `wait()` سطر سطر، أو بدّل وابني الـ `2^n` tree.',
        }
      }
    >
      <div className="mb-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Fork visual mode" dir="ltr">
        {[
          { id: 'trace' as const, label: 'fork() / exec() / wait() Trace', labelAr: 'امشي مع الـ code', icon: Terminal },
          { id: 'tree' as const, label: '2^n Fork Tree Builder', labelAr: 'الـ fork tree', icon: GitBranch },
        ].map((entry) => {
          const Icon = entry.icon
          const active = mode === entry.id
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMode(entry.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
                active
                  ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon'
                  : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{entry.label}</span>
              {isArabic && /[\u0600-\u06FF]/.test(entry.labelAr) ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic text-[0.74rem] font-normal opacity-85" lang="ar" dir="rtl">
                    {entry.labelAr}
                  </span>
                </>
              ) : null}
            </button>
          )
        })}
      </div>

      {mode === 'trace' ? (
        <>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" dir="ltr">
            <pre className="overflow-x-auto rounded-xl border border-line bg-ink-950/80 py-3 font-mono text-[0.76rem] leading-[1.7] text-mist-300">
              {code.map((line, index) => {
                const p = current.parent.line === index
                const c = current.child?.line === index
                return (
                  <div
                    key={index}
                    className={cn(
                      'flex gap-2 px-3 transition-colors',
                      p && c && 'bg-violet-neon/15',
                      p && !c && 'bg-cyan-neon/12',
                      c && !p && 'bg-amber-neon/12',
                    )}
                  >
                    <span className="w-9 flex-none text-right text-[0.68rem] text-mist-600">
                      {p ? <span className="text-cyan-neon">P</span> : null}
                      {c ? <span className="text-amber-neon">C</span> : null}
                      {!p && !c ? index + 1 : null}
                    </span>
                    <span className={cn('whitespace-pre', (p || c) && 'text-mist-50')}>{line}</span>
                  </div>
                )
              })}
            </pre>
            <div className="flex flex-col gap-2.5">
              <LaneCard who="Parent" whoAr="parent" pid={PARENT} lane={current.parent} tone="cyan" isArabic={isArabic} />
              <LaneCard who="Child" whoAr="child" pid={CHILD} lane={current.child} tone="amber" isArabic={isArabic} />
              <div className="rounded-xl border border-line-soft bg-ink-950/70 px-3.5 py-2.5">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-mist-500">Terminal</p>
                <pre className="mt-1 min-h-[2.6rem] font-mono text-[0.76rem] text-teal-neon">
                  {current.output.join('\n') || ' '}
                </pre>
              </div>
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.035] p-3.5" aria-live="polite">
            <BilingualProse text={current.note} className="text-[0.92rem]" />
          </div>
          <StepControls
            step={step}
            total={steps.length}
            onPrev={() => setStep((value) => Math.max(0, value - 1))}
            onNext={() => setStep((value) => Math.min(steps.length - 1, value + 1))}
            onReset={() => setStep(0)}
          />
        </>
      ) : (
        <ForkTreeMode />
      )}
    </VisualFrame>
  )
}
