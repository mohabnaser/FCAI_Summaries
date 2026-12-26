import { useState } from 'react'
import { ArrowRight, RefreshCw } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type ArchMode = 'amp' | 'smp-common' | 'smp-private' | 'numa'

interface TaskChip {
  id: string
  affinity: 'soft' | 'hard'
  homeCpu: 0 | 1
}

const INITIAL_CPU0: TaskChip[] = [
  { id: 'P1', affinity: 'hard', homeCpu: 0 },
  { id: 'P2', affinity: 'soft', homeCpu: 0 },
  { id: 'P3', affinity: 'soft', homeCpu: 0 },
  { id: 'P4', affinity: 'soft', homeCpu: 0 },
]

export function MultiprocessorLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [mode, setMode] = useState<ArchMode>('smp-private')
  const [cpu0, setCpu0] = useState<TaskChip[]>(INITIAL_CPU0)
  const [cpu1, setCpu1] = useState<TaskChip[]>([])
  const [lastAction, setLastAction] = useState<LText>({
    en: 'CPU 0’s private queue is overloaded (`4` tasks) while CPU 1 is idle (`0` tasks). Try **Push** or **Pull migration** — notice `P1` has **hard affinity** to CPU 0 so it cannot migrate, while soft-affinity tasks can.',
    ar: 'الطابور الخاص بـ `CPU 0` مزدحم (`4` عمليات) بينما `CPU 1` فارغ (`0` عمليات). جرّب **Push** أو **Pull migration** — ولاحظ أن `P1` لديها **hard affinity** لـ `CPU 0` فلا تنتقل، بينما عمليات الـ soft affinity يمكن نقلها.',
  })
  const [numaPath, setNumaPath] = useState<'local' | 'remote'>('local')

  const migrateOne = (kind: 'push' | 'pull') => {
    const movableIdx = cpu0.findIndex((task) => task.affinity === 'soft')
    if (movableIdx === -1) {
      setLastAction({
        en: 'No soft-affinity task remains on CPU 0! `P1` is pinned by **hard affinity** (e.g., processor set) and stays on CPU 0.',
        ar: 'لم تتبقَّ عمليات soft affinity على `CPU 0`! العملية `P1` مثبّتة بـ **hard affinity** وتبقى على `CPU 0`.',
      })
      return
    }
    const moved = cpu0[movableIdx]!
    setCpu0((prev) => prev.filter((_, idx) => idx !== movableIdx))
    setCpu1((prev) => [...prev, moved])
    setLastAction(
      kind === 'push'
        ? {
            en: `**Push migration:** periodic balancer detected imbalance and pushed **${moved.id}** from overloaded CPU 0 → CPU 1. Load is more balanced, but **${moved.id}**’s warm cache on CPU 0 is invalidated.`,
            ar: `**Push migration:** فحصت المهمة الدورية الحمل ودفعت **${moved.id}** من \`CPU 0\` المزدحم إلى \`CPU 1\`. تحسّن توازن الحمل لكن الـ cache الدافئ للعملية على \`CPU 0\` فُقد.`,
          }
        : {
            en: `**Pull migration:** idle/less-busy CPU 1 proactively pulled waiting task **${moved.id}** from busy CPU 0. Balances load at the cost of breaking **soft processor affinity**.`,
            ar: `**Pull migration:** قام \`CPU 1\` الفارغ بسحب العملية المنتظرة **${moved.id}** من طابور \`CPU 0\` المشغول. يتوازن الحمل مقابل التضحية بالـ **soft processor affinity**.`,
          },
    )
  }

  const resetQueues = () => {
    setCpu0(INITIAL_CPU0)
    setCpu1([])
    setLastAction({
      en: 'Reset to initial imbalance (`CPU 0: 4`, `CPU 1: 0`) with warm cache on CPU 0.',
      ar: 'تمت إعادة الضبط لحالة عدم التوازن المبدئية (`CPU 0: 4` و `CPU 1: 0`).',
    })
  }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Compare AMP, SMP common vs private queues (with Push/Pull migration and affinity), and NUMA locality.',
          ar: 'قارن بين AMP و SMP بالطابور المشترك مقابل الخاص (مع Push/Pull migration والـ affinity) ومحلية الذاكرة في NUMA.',
        }
      }
    >
      <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Multiprocessor architecture mode">
        {(
          [
            { id: 'amp' as const, en: 'Asymmetric (AMP)', ar: 'غير متماثل (AMP)' },
            { id: 'smp-common' as const, en: 'SMP · Common Queue', ar: 'SMP · طابور مشترك' },
            { id: 'smp-private' as const, en: 'SMP · Private Queues', ar: 'SMP · طوابير خاصة' },
            { id: 'numa' as const, en: 'NUMA Locality', ar: 'ذاكرة NUMA' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => setMode(tab.id)}
            className={cn(
              'rounded-xl border px-2.5 py-2 text-left text-[0.8rem] transition-all',
              mode === tab.id
                ? 'border-cyan-neon bg-cyan-neon/14 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="block font-semibold">{tab.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.72rem] text-mist-400" lang="ar" dir="rtl">
                {tab.ar}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {mode === 'amp' ? (
        <div className="mt-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-3" dir="ltr">
            <div className="rounded-xl border border-amber-neon/60 bg-amber-neon/[0.08] p-3">
              <p className="font-mono text-[0.68rem] uppercase text-amber-neon">Master CPU</p>
              <p className="mt-1 font-display text-[1rem] font-bold text-mist-50">CPU 0 (Master)</p>
              <p className="mt-1 text-[0.78rem] text-mist-300">Sole access to OS scheduling structures & I/O.</p>
            </div>
            <div className="rounded-xl border border-line bg-ink-950/45 p-3">
              <p className="font-mono text-[0.68rem] uppercase text-mist-400">Worker CPU</p>
              <p className="mt-1 font-display text-[1rem] font-bold text-mist-100">CPU 1</p>
              <p className="mt-1 text-[0.78rem] text-mist-400">Executes user code only.</p>
            </div>
            <div className="rounded-xl border border-line bg-ink-950/45 p-3">
              <p className="font-mono text-[0.68rem] uppercase text-mist-400">Worker CPU</p>
              <p className="mt-1 font-display text-[1rem] font-bold text-mist-100">CPU 2</p>
              <p className="mt-1 text-[0.78rem] text-mist-400">Executes user code only.</p>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={{
                en: '**Asymmetric multiprocessing (AMP):** Only the single master processor accesses system data structures, eliminating data-sharing complexity — but the master becomes a bottleneck under heavy scheduling load.',
                ar: '**تعدد المعالجات غير المتماثل (AMP):** معالج رئيسي واحد فقط يصل لهياكل بيانات النظام مما يبسّط التزامن، بينما تنفذ باقي المعالجات كود المستخدم فقط — لكن المعالج الرئيسي قد يصبح عنق زجاجة.',
              }}
              className="text-[0.9rem]"
            />
          </div>
        </div>
      ) : null}

      {mode === 'smp-common' ? (
        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-cyan-neon/40 bg-cyan-neon/[0.06] p-3.5" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[0.74rem] font-bold uppercase text-cyan-neon">
                Single Common Ready Queue (Synchronized Lock)
              </span>
              <span className="badge badge-teal">Naturally balanced — no load balancing needed</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {['P1', 'P2', 'P3', 'P4'].map((pid) => (
                <span key={pid} className="rounded-md border border-cyan-neon/50 bg-ink-900 px-2.5 py-1 font-mono text-[0.8rem] font-bold text-mist-100">
                  {pid}
                </span>
              ))}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-ink-950/50 px-3 py-2 font-mono text-[0.78rem] text-mist-200">
                CPU 0 (self-scheduling) → acquires queue lock
              </div>
              <div className="rounded-lg border border-line bg-ink-950/50 px-3 py-2 font-mono text-[0.78rem] text-mist-200">
                CPU 1 (self-scheduling) → waits for lock
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={{
                en: '**SMP with a common ready queue:** Every processor is **self-scheduling** and pulls from one shared queue, so load balances automatically — **load balancing is NOT needed**. The drawback is lock contention so two CPUs never select the same process.',
                ar: '**SMP بطابور مشترك واحد:** كل معالج يجدول نفسه (**self-scheduling**) ويسحب من نفس الطابور، لذا يتوازن الحمل تلقائيًا ولا نحتاج **load balancing** — لكن العيب هو التزاحم على القفل (lock contention) لمنع اختيار نفس العملية مرتين.',
              }}
              className="text-[0.9rem]"
            />
          </div>
        </div>
      ) : null}

      {mode === 'smp-private' ? (
        <div className="mt-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2" dir="ltr">
            {(
              [
                { cpu: 0 as const, label: 'CPU 0 · Private Queue', tasks: cpu0 },
                { cpu: 1 as const, label: 'CPU 1 · Private Queue', tasks: cpu1 },
              ] as const
            ).map((col) => (
              <div
                key={col.cpu}
                className={cn(
                  'rounded-xl border p-3.5',
                  col.tasks.length === 0
                    ? 'border-amber-neon/50 bg-amber-neon/[0.05]'
                    : col.tasks.length >= 3
                      ? 'border-rose-neon/50 bg-rose-neon/[0.05]'
                      : 'border-teal-neon/50 bg-teal-neon/[0.05]',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[0.96rem] font-bold text-mist-50">{col.label}</span>
                  <span className="font-mono text-[0.72rem] text-mist-400">{col.tasks.length} queued</span>
                </div>
                <div className="mt-2.5 flex min-h-[2.4rem] flex-wrap items-center gap-1.5">
                  {col.tasks.length === 0 ? (
                    <span className="font-mono text-[0.76rem] italic text-amber-neon">Idle — waiting for work</span>
                  ) : (
                    col.tasks.map((task) => {
                      const cacheWarm = task.homeCpu === col.cpu
                      return (
                        <span
                          key={task.id}
                          className={cn(
                            'inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[0.76rem] font-bold',
                            task.affinity === 'hard'
                              ? 'border-violet-neon/60 bg-violet-neon/15 text-violet-neon'
                              : cacheWarm
                                ? 'border-cyan-neon/60 bg-cyan-neon/15 text-cyan-neon'
                                : 'border-amber-neon/60 bg-amber-neon/15 text-amber-neon',
                          )}
                        >
                          {task.id}
                          <span className="text-[0.62rem] font-normal opacity-85">
                            {task.affinity === 'hard' ? 'hard' : cacheWarm ? 'warm' : 'cold'}
                          </span>
                        </span>
                      )
                    })
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => migrateOne('push')} disabled={cpu0.length <= 1}>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Push Migration</span>
              {isArabic ? <span lang="ar" dir="rtl" className="text-[0.76rem] opacity-90">· دفع الحمل</span> : null}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => migrateOne('pull')} disabled={cpu0.length <= 1}>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pull Migration</span>
              {isArabic ? <span lang="ar" dir="rtl" className="text-[0.76rem] opacity-90">· سحب من مشغول</span> : null}
            </button>
            <button type="button" className="btn btn-ghost btn-sm ms-auto" onClick={resetQueues}>
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              {isArabic ? 'إعادة الضبط' : 'Reset'}
            </button>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <BilingualProse text={lastAction} className="text-[0.9rem]" />
          </div>
        </div>
      ) : null}

      {mode === 'numa' ? (
        <div className="mt-4 space-y-3">
          <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="NUMA access path">
            {(
              [
                { id: 'local' as const, en: 'Local Memory Access (Fast)', ar: 'وصول للذاكرة المحلية (سريع)' },
                { id: 'remote' as const, en: 'Remote Memory Access (Slow)', ar: 'وصول لذاكرة عقدة بعيدة (بطيء)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={numaPath === opt.id}
                onClick={() => setNumaPath(opt.id)}
                className={cn(
                  'rounded-xl border px-3 py-2 text-left text-[0.82rem] transition-all',
                  numaPath === opt.id
                    ? opt.id === 'local'
                      ? 'border-teal-neon bg-teal-neon/12 text-mist-50'
                      : 'border-rose-neon bg-rose-neon/12 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                <span className="block font-semibold">{opt.en}</span>
                {isArabic ? (
                  <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                    {opt.ar}
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div dir="ltr" className="overflow-x-auto">
            <svg viewBox="0 0 560 175" className="mx-auto block w-full min-w-[24rem] max-w-[33rem]" role="img" aria-label="NUMA two-node CPU and memory latency diagram">
              {/* Node 0 */}
              <rect x={24} y={18} width={220} height={138} rx={12} strokeWidth={1.5} style={{ fill: 'var(--color-ink-950)', stroke: 'var(--color-line)' }} />
              <text x={134} y={36} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
                NODE 0
              </text>
              <rect x={44} y={48} width={84} height={42} rx={8} strokeWidth={2} style={{ fill: 'color-mix(in srgb, var(--color-cyan-neon) 18%, var(--color-ink-900))', stroke: 'var(--color-cyan-neon)' }} />
              <text x={86} y={73} textAnchor="middle" fontSize="13" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>
                CPU 0
              </text>
              <rect x={146} y={48} width={82} height={42} rx={8} strokeWidth={numaPath === 'local' ? 2.4 : 1.3} style={{ fill: numaPath === 'local' ? 'color-mix(in srgb, var(--color-teal-neon) 20%, var(--color-ink-900))' : 'var(--color-ink-900)', stroke: numaPath === 'local' ? 'var(--color-teal-neon)' : 'var(--color-line)' }} />
              <text x={187} y={73} textAnchor="middle" fontSize="12" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>
                Memory 0
              </text>

              {/* Node 1 */}
              <rect x={316} y={18} width={220} height={138} rx={12} strokeWidth={1.5} style={{ fill: 'var(--color-ink-950)', stroke: 'var(--color-line)' }} />
              <text x={426} y={36} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
                NODE 1
              </text>
              <rect x={336} y={48} width={84} height={42} rx={8} strokeWidth={1.3} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-line)' }} />
              <text x={378} y={73} textAnchor="middle" fontSize="13" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-300)' }}>
                CPU 1
              </text>
              <rect x={438} y={48} width={82} height={42} rx={8} strokeWidth={numaPath === 'remote' ? 2.4 : 1.3} style={{ fill: numaPath === 'remote' ? 'color-mix(in srgb, var(--color-rose-neon) 22%, var(--color-ink-900))' : 'var(--color-ink-900)', stroke: numaPath === 'remote' ? 'var(--color-rose-neon)' : 'var(--color-line)' }} />
              <text x={479} y={73} textAnchor="middle" fontSize="12" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>
                Memory 1
              </text>

              {/* Fast local path */}
              <line x1={128} y1={69} x2={146} y2={69} strokeWidth={numaPath === 'local' ? 3.2 : 1.5} style={{ stroke: numaPath === 'local' ? 'var(--color-teal-neon)' : 'var(--color-line)' }} />
              <text x={134} y={114} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: numaPath === 'local' ? 'var(--color-teal-neon)' : 'var(--color-mist-500)' }}>
                fast local access
              </text>

              {/* Slow remote interconnect */}
              <path
                d="M 86 90 L 86 136 L 479 136 L 479 90"
                fill="none"
                strokeWidth={numaPath === 'remote' ? 3.2 : 1.5}
                strokeDasharray={numaPath === 'remote' ? undefined : '5 5'}
                style={{ stroke: numaPath === 'remote' ? 'var(--color-rose-neon)' : 'var(--color-line)' }}
              />
              <text x={280} y={128} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: numaPath === 'remote' ? 'var(--color-rose-neon)' : 'var(--color-mist-500)' }}>
                slow remote access (across interconnect)
              </text>
            </svg>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={
                numaPath === 'local'
                  ? {
                      en: '**Fast local access:** When the OS schedules a process on the same CPU node where its pages are allocated, memory access avoids the system interconnect. Memory-placement algorithms therefore coordinate with **processor affinity**.',
                      ar: '**وصول محلي سريع:** عندما يجدول النظام العملية على نفس عقدة المعالج التي خُصّصت ذاكرتها عليها، تتجنب عبور وصلة الربط. لذلك تراعي خوارزميات تخصيص الذاكرة مبدأ **processor affinity**.',
                    }
                  : {
                      en: '**Slow remote access:** Migrating a process to another NUMA node forces CPU 0/1 to cross the interconnect for every memory fetch — significantly increasing latency.',
                      ar: '**وصول بعيد بطيء:** نقل العملية إلى عقدة NUMA أخرى يضطر المعالج لعبور وصلة الربط عند كل قراءة من الذاكرة، مما يزيد زمن الوصول بوضوح.',
                    }
              }
              className="text-[0.9rem]"
            />
          </div>
        </div>
      ) : null}
    </VisualFrame>
  )
}
