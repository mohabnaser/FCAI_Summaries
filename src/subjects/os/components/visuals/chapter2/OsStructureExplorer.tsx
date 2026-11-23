import { useState } from 'react'
import { RotateCcw, Send } from 'lucide-react'
import type { LText } from '../../../types'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type Tab = 'simple' | 'unix' | 'layered' | 'microkernel' | 'modules' | 'macos' | 'mobile'

const tabs: Array<{ id: Tab; label: string }> = [
  { id: 'simple', label: 'Simple · MS-DOS' },
  { id: 'unix', label: 'UNIX' },
  { id: 'layered', label: 'Layered' },
  { id: 'microkernel', label: 'Microkernel' },
  { id: 'modules', label: 'Modules · Solaris' },
  { id: 'macos', label: 'Hybrid · Mac OS X' },
  { id: 'mobile', label: 'iOS & Android' },
]

const band = 'rounded-lg border px-3 py-2 text-center font-display text-[0.86rem] font-semibold text-mist-50'

// ── Simple ───────────────────────────────────────────────
function SimpleTab() {
  const [bypass, setBypass] = useState(false)
  const layers = ['application program', 'resident system program', 'MS-DOS device drivers', 'ROM BIOS device drivers']
  return (
    <div className="space-y-3">
      <div className="relative space-y-1.5">
        {layers.map((layer, index) => (
          <div
            key={layer}
            className={cn(
              band,
              'border-line bg-ink-900/60',
              bypass && (index === 0 || index === 3) && 'border-rose-neon/60 bg-rose-neon/[0.1]',
              bypass && (index === 1 || index === 2) && 'opacity-40',
            )}
          >
            {layer}
          </div>
        ))}
        {bypass ? (
          <span className="absolute -right-1 top-4 bottom-4 w-1 rounded-full bg-rose-neon" aria-hidden="true" />
        ) : null}
      </div>
      <button type="button" className={cn('btn btn-sm', bypass ? 'btn-primary' : 'btn-secondary')} onClick={() => setBypass((v) => !v)} aria-pressed={bypass}>
        {bypass ? 'Show the normal layers' : 'Let the application call the ROM BIOS directly'}
      </button>
      <BilingualProse
        text={
          bypass
            ? {
                en: 'Nothing stops it: MS-DOS’s **interfaces and levels of functionality are not well separated**, so an application can reach the hardware drivers directly — and one bad program can bring the system down.',
                ar: 'مفيش حاجة تمنعه: **الـ `interfaces` ومستويات الوظايف في `MS-DOS` مش مفصولة كويس**، فالـ application تقدر توصل للـ drivers مباشرة — وبرنامج واحد غلط ممكن يوقّع النظام كله.',
              }
            : {
                en: 'Written to provide **the most functionality in the least space**; not divided into modules.',
                ar: 'اتكتب عشان يدي **أكبر قدر من الوظايف في أقل مساحة**؛ ومش متقسم لـ modules.',
              }
        }
        className="text-[0.9rem]"
      />
    </div>
  )
}

// ── UNIX ────────────────────────────────────────────────
type UnixPart = 'programs' | 'syscall' | 'kernel' | 'hardware'

const unixNotes: Record<UnixPart, LText> = {
  programs: {
    en: '**Systems programs** (shells, compilers, interpreters, system libraries) sit above the system-call interface and form the first separable part of traditional UNIX.',
    ar: '**برامج النظام (`Systems programs`)** — زي الـ shells والـ compilers والـ libraries — موجودة فوق الـ `system-call interface` وبتمثّل الجزء الأول من جزأي UNIX التقليدي.',
  },
  syscall: {
    en: 'The **system-call interface** separates user programs from the kernel. Everything below this line and above the physical hardware lives inside one monolithic kernel.',
    ar: 'الـ **`system-call interface`** بيفصل برامج المستخدم عن الـ kernel. وكل اللي تحت الخط ده وفوق الـ hardware محشور جوه kernel واحد ضخم.',
  },
  kernel: {
    en: '**The monolithic kernel** packs file system, CPU scheduling, virtual memory, I/O systems, and device drivers into **one large level** — fast, but hard to maintain and extend (“beyond simple, not fully layered”).',
    ar: '**الـ monolithic kernel** بيحط الـ file system والـ CPU scheduling والـ virtual memory والـ drivers كلهم في **مستوى واحد كبير** — سريع، لكنه صعب في الصيانة والتعديل («أفضل من البسيط لكنه مش layered بالكامل»).',
  },
  hardware: {
    en: '**Physical hardware** (terminal, disk, and memory controllers) sits below the kernel-to-hardware interface.',
    ar: '**الـ hardware الفعلي** (controllers الشاشات والقرص والذاكرة) موجود تحت واجهة الـ kernel مع الـ hardware.',
  },
}

function UnixTab() {
  const [selected, setSelected] = useState<UnixPart>('kernel')
  const pickCls = (part: UnixPart) =>
    selected === part ? 'ring-2 ring-cyan-neon/70' : 'opacity-85 hover:opacity-100'

  return (
    <div className="space-y-2">
      <div className={cn(band, 'border-amber-neon/40 bg-amber-neon/[0.07]')}>(the users)</div>
      <button
        type="button"
        onClick={() => setSelected('programs')}
        aria-pressed={selected === 'programs'}
        className={cn(band, 'block w-full border-violet-neon/40 bg-violet-neon/[0.07] transition-all', pickCls('programs'))}
      >
        shells and commands · compilers and interpreters · system libraries
      </button>
      <button
        type="button"
        onClick={() => setSelected('syscall')}
        aria-pressed={selected === 'syscall'}
        className={cn('block w-full rounded-md bg-ink-800 py-1.5 text-center font-mono text-[0.68rem] uppercase tracking-wider text-mist-200 transition-all', pickCls('syscall'))}
      >
        system-call interface to the kernel
      </button>
      <button
        type="button"
        onClick={() => setSelected('kernel')}
        aria-pressed={selected === 'kernel'}
        className={cn('block w-full rounded-lg border border-cyan-neon/45 bg-cyan-neon/[0.08] p-2 text-left transition-all', pickCls('kernel'))}
      >
        <p className="mb-1.5 text-center font-mono text-[0.64rem] uppercase tracking-wider text-cyan-neon">
          kernel — one big level (click any band to inspect)
        </p>
        <div className="grid gap-1.5 sm:grid-cols-3">
          {[
            ['signals & terminal handling', 'character I/O system', 'terminal drivers'],
            ['file system', 'swapping & block I/O system', 'disk and tape drivers'],
            ['CPU scheduling', 'page replacement', 'demand paging & virtual memory'],
          ].map((group) => (
            <div key={group[0]} className="space-y-1 rounded-md border border-line bg-ink-900/60 p-1.5">
              {group.map((item) => (
                <p key={item} className="text-center text-[0.72rem] text-mist-200">{item}</p>
              ))}
            </div>
          ))}
        </div>
      </button>
      <div className="rounded-md bg-ink-800 py-1 text-center font-mono text-[0.66rem] uppercase tracking-wider text-mist-300">
        kernel interface to the hardware
      </div>
      <button
        type="button"
        onClick={() => setSelected('hardware')}
        aria-pressed={selected === 'hardware'}
        className={cn('grid w-full gap-1.5 rounded-lg p-0.5 transition-all sm:grid-cols-3', pickCls('hardware'))}
      >
        {['terminal controllers · terminals', 'device controllers · disks and tapes', 'memory controllers · physical memory'].map((item) => (
          <div key={item} className={cn(band, 'border-rose-neon/35 bg-rose-neon/[0.06] text-[0.76rem]')}>{item}</div>
        ))}
      </button>
      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3" aria-live="polite">
        <BilingualProse text={unixNotes[selected]} className="text-[0.88rem]" />
      </div>
    </div>
  )
}

// ── Layered ─────────────────────────────────────────────
function LayeredTab() {
  const layers = [
    { idx: 0, label: 'layer 0 — hardware', short: 'L0 · hardware', r: 34, fill: 'var(--color-rose-neon)' },
    { idx: 1, label: 'layer 1', short: 'L1', r: 62, fill: 'var(--color-cyan-neon)' },
    { idx: 2, label: 'layer 2', short: 'L2', r: 90, fill: 'var(--color-violet-neon)' },
    { idx: 3, label: 'layer N — user interface', short: 'LN · user interface', r: 118, fill: 'var(--color-amber-neon)' },
  ]
  const [from, setFrom] = useState(3)
  const [to, setTo] = useState(0)
  const allowed = to < from

  const verdict: LText =
    from === to
      ? {
          en: 'Same layer — pick two different layers to test the rule.',
          ar: 'نفس الطبقة — اختار طبقتين مختلفتين عشان تجرّب القاعدة.',
        }
      : allowed
        ? {
            en: `**Allowed:** ${layers[from].label} may use the lower ${layers[to].label}.`,
            ar: `**مسموح:** \`${layers[from].label}\` تقدر تستخدم الطبقة الأقل منها \`${layers[to].label}\`.`,
          }
        : {
            en: `**Not allowed:** a layer uses only lower-level layers, and ${layers[to].label} is above ${layers[from].label}.`,
            ar: `**غير مسموح:** أي طبقة تستخدم الطبقات الأقل منها بس، و\`${layers[to].label}\` أعلى من \`${layers[from].label}\`.`,
          }

  return (
    <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="mx-auto w-full max-w-[18.5rem]">
        <svg viewBox="0 0 260 260" className="w-full select-none" role="img" aria-label="Concentric OS layers from layer 0 hardware to layer N user interface">
          {[...layers].reverse().map((layer) => {
            const isFrom = from === layer.idx
            const isTo = to === layer.idx
            const strokeColor = isFrom
              ? 'var(--color-cyan-neon)'
              : isTo
                ? allowed
                  ? 'var(--color-teal-neon)'
                  : 'var(--color-rose-neon)'
                : layer.fill
            const fillOpacity = isFrom || isTo ? 0.18 : 0.06
            const strokeWidth = isFrom || isTo ? 2.8 : 1.3
            const labelY = layer.idx === 0 ? 133 : 130 - layer.r + 16
            return (
              <g key={layer.idx}>
                <circle
                  cx={130}
                  cy={130}
                  r={layer.r}
                  style={{
                    fill: `color-mix(in srgb, ${strokeColor} ${Math.round(fillOpacity * 100)}%, var(--color-ink-900))`,
                    stroke: strokeColor,
                  }}
                  strokeWidth={strokeWidth}
                />
                <text
                  x={130}
                  y={labelY}
                  textAnchor="middle"
                  fontSize={layer.idx === 0 ? '9.5' : '10'}
                  fontFamily="var(--font-mono)"
                  fontWeight={isFrom || isTo ? 700 : 500}
                  style={{ fill: isFrom || isTo ? 'var(--color-mist-50)' : 'var(--color-mist-300)' }}
                >
                  {layer.short}
                </text>
              </g>
            )
          })}
        </svg>
        <div className="mt-1 flex justify-center gap-3 font-mono text-[0.66rem] text-mist-400">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-cyan-neon" /> caller
          </span>
          <span className="inline-flex items-center gap-1">
            <span className={cn('h-2 w-2 rounded-full', allowed ? 'bg-teal-neon' : 'bg-rose-neon')} /> target
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <BilingualProse
          text={{
            en: 'Can a layer use another layer? Pick caller and target.',
            ar: 'هل طبقة تقدر تستخدم طبقة تانية؟ اختار الطبقة الطالبة والمطلوبة.',
          }}
          className="text-[0.86rem] text-mist-300"
        />
        {(['from', 'to'] as const).map((role) => (
          <div key={role}>
            <p className="font-mono text-[0.62rem] uppercase tracking-wider text-mist-500">
              {role === 'from' ? 'caller' : 'wants to use'}
            </p>
            <div className="mt-1 flex flex-wrap gap-1">
              {layers.map((layer) => {
                const active = (role === 'from' ? from : to) === layer.idx
                return (
                  <button
                    key={layer.label}
                    type="button"
                    onClick={() => (role === 'from' ? setFrom(layer.idx) : setTo(layer.idx))}
                    aria-pressed={active}
                    className={cn(
                      'rounded-md border px-2 py-1 text-[0.74rem] transition-colors',
                      active
                        ? role === 'from'
                          ? 'border-cyan-neon/60 bg-cyan-neon/12 text-cyan-neon'
                          : allowed
                            ? 'border-teal-neon/60 bg-teal-neon/12 text-teal-neon'
                            : 'border-rose-neon/60 bg-rose-neon/12 text-rose-neon'
                        : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
                    )}
                  >
                    {layer.label}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
        <div
          className={cn(
            'rounded-lg border p-3 text-[0.86rem]',
            from === to
              ? 'border-line bg-ink-900/60 text-mist-200'
              : allowed
                ? 'border-teal-neon/40 bg-teal-neon/[0.06] text-teal-neon'
                : 'border-rose-neon/40 bg-rose-neon/[0.06] text-rose-neon',
          )}
          aria-live="polite"
        >
          <BilingualProse text={verdict} className="text-[0.86rem]" />
        </div>
      </div>
    </div>
  )
}

// ── Microkernel ─────────────────────────────────────────
const microSteps: Array<{ active: string[]; text: LText }> = [
  {
    active: ['app'],
    text: {
      en: 'The application wants to read a file. The file system is a **user-mode** module, not part of the kernel.',
      ar: 'الـ application عايزة تقرأ ملف. والـ `file system` هنا **module شغّال في `user mode`**، مش جزء من الـ kernel.',
    },
  },
  {
    active: ['app', 'ipc'],
    text: {
      en: 'Message 1: application → microkernel **interprocess communication**.',
      ar: 'رسالة 1: من الـ `application` إلى الـ **interprocess communication** جوه الـ `microkernel` (`app → IPC`).',
    },
  },
  {
    active: ['ipc', 'fs'],
    text: {
      en: 'Message 2: microkernel → file-system module.',
      ar: 'رسالة 2: من الـ `microkernel` إلى الـ `file-system module` (`IPC → FS`).',
    },
  },
  {
    active: ['fs', 'ipc', 'dd'],
    text: {
      en: 'Messages 3–4: the file system asks the device driver — again through the microkernel.',
      ar: 'رسالتان 3–4: الـ `file system` بيطلب من الـ `device driver` — برضه عن طريق الـ `microkernel`.',
    },
  },
  {
    active: ['dd', 'hw'],
    text: {
      en: 'The driver talks to the hardware; the data then travels back the same way.',
      ar: 'الـ `driver` بيكلم الـ `hardware`؛ وبعدين البيانات بترجع بنفس الطريق تاني.',
    },
  },
  {
    active: ['app', 'ipc', 'fs', 'dd'],
    text: {
      en: 'Many messages and user↔kernel crossings for one read: that is the **performance overhead** listed as the detriment — paid for extensibility, portability, reliability and security.',
      ar: 'رسايل كتير وعبور متكرر بين `user mode` والـ `kernel mode` عشان قراية واحدة: ده الـ **`performance overhead`** اللي يُعتبر العيب الرئيسي — مقابل سهولة التوسيع والـ portability والـ reliability والـ security.',
    },
  },
]

function MicrokernelTab() {
  const [step, setStep] = useState(0)
  const current = microSteps[step]
  const node = (id: string, label: string, tone: string) => (
    <div className={cn('viz-node px-2 py-2 text-center text-[0.8rem] font-semibold text-mist-50', tone)} data-active={current.active.includes(id)} data-dim={!current.active.includes(id)}>
      {label}
    </div>
  )
  const messages = [0, 1, 2, 4, 4, 8][step]
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-amber-neon/30 bg-amber-neon/[0.04] p-2">
        <p className="mb-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-amber-neon">user mode</p>
        <div className="grid grid-cols-3 gap-2">
          {node('app', 'Application Program', '')}
          {node('fs', 'File System', '')}
          {node('dd', 'Device Driver', '')}
        </div>
      </div>
      <p className="text-center font-mono text-[0.68rem] text-violet-neon">⇅ messages ⇅</p>
      <div className="rounded-xl border border-cyan-neon/30 bg-cyan-neon/[0.05] p-2">
        <p className="mb-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-cyan-neon">kernel mode — microkernel</p>
        <div className="grid grid-cols-3 gap-2">
          {node('ipc', 'Interprocess Communication', '')}
          <div className="viz-node px-2 py-2 text-center text-[0.8rem] text-mist-200" data-dim="true">memory management</div>
          <div className="viz-node px-2 py-2 text-center text-[0.8rem] text-mist-200" data-dim="true">CPU scheduling</div>
        </div>
      </div>
      {node('hw', 'hardware', '')}
      <div className="flex flex-wrap items-center gap-2">
        <span className="badge badge-violet"><Send className="h-3 w-3" aria-hidden="true" /> {messages} messages</span>
        <span className="badge badge-amber">{messages} user↔kernel crossings</span>
      </div>
      <BilingualProse text={current.text} className="text-[0.9rem]" />
      <StepControls step={step} total={microSteps.length} onPrev={() => setStep((v) => Math.max(0, v - 1))} onNext={() => setStep((v) => Math.min(microSteps.length - 1, v + 1))} onReset={() => setStep(0)} />
    </div>
  )
}

// ── Modules ─────────────────────────────────────────────
const solarisModules = [
  'scheduling classes',
  'file systems',
  'loadable syscalls',
  'executable formats',
  'STREAMS modules',
  'misc. modules',
  'device & bus drivers',
]

function ModulesTab() {
  const [loaded, setLoaded] = useState<string[]>(['scheduling classes', 'file systems', 'device & bus drivers'])
  const toggle = (name: string) => setLoaded((list) => (list.includes(name) ? list.filter((entry) => entry !== name) : [...list, name]))
  const points = solarisModules.map((name, index) => {
    const angle = (index / solarisModules.length) * Math.PI * 2 - Math.PI / 2
    return {
      name,
      x: 50 + Math.cos(angle) * 35.5,
      y: 50 + Math.sin(angle) * 36.5,
    }
  })

  return (
    <div className="space-y-3">
      <div className="relative mx-auto aspect-square w-full max-w-[23.5rem] sm:max-w-[25.5rem]">
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {points.map((pt) => {
            const on = loaded.includes(pt.name)
            return (
              <line
                key={pt.name}
                x1={50}
                y1={50}
                x2={pt.x}
                y2={pt.y}
                strokeWidth={on ? 0.9 : 0.55}
                strokeDasharray={on ? undefined : '1.6 1.6'}
                style={{ stroke: on ? 'var(--color-teal-neon)' : 'var(--color-line)', opacity: on ? 0.85 : 0.6 }}
              />
            )
          })}
        </svg>
        <div className="absolute left-1/2 top-1/2 z-10 flex h-[26%] w-[28%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-amber-neon/60 bg-ink-900 px-1.5 text-center font-display text-[0.68rem] font-semibold leading-tight text-mist-50 sm:text-[0.78rem]" style={{ boxShadow: '0 0 22px -8px var(--color-amber-neon)' }}>
          core Solaris kernel
        </div>
        {points.map((pt) => {
          const on = loaded.includes(pt.name)
          return (
            <button
              key={pt.name}
              type="button"
              onClick={() => toggle(pt.name)}
              aria-pressed={on}
              className={cn(
                'absolute z-10 w-[26%] -translate-x-1/2 -translate-y-1/2 rounded-full border px-1.5 py-1.5 text-center text-[0.6rem] font-semibold leading-tight transition-colors sm:px-2 sm:text-[0.7rem]',
                on
                  ? 'border-teal-neon/65 bg-ink-900 text-teal-neon'
                  : 'border-dashed border-line bg-ink-900/90 text-mist-400 hover:text-mist-200',
              )}
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
            >
              {pt.name}
            </button>
          )
        })}
      </div>
      <div className="text-center">
        <BilingualProse
          text={{
            en: `${loaded.length} of ${solarisModules.length} loadable kernel modules active — click any module to load or unload it.`,
            ar: `${loaded.length} من أصل ${solarisModules.length} \`kernel modules\` متحمّلين دلوقتي — اضغط على أي module عشان تحمّله أو تشيله.`,
          }}
          className="text-[0.82rem] text-mist-300"
        />
      </div>
      <BilingualProse
        text={{
          en: 'Each core component is separate, talks to the others over **known interfaces**, and is **loadable as needed within the kernel**. Every module connects straight to the core — like layers, but more flexible.',
          ar: 'كل مكون أساسي منفصل، وبيتكلم مع التانيين عن طريق **interfaces معروفة**، **وبيتحمّل وقت الحاجة جوه الـ kernel**. وكل module متوصل بالـ core مباشرة — زي الـ layers بس أكثر مرونة.',
        }}
        className="text-[0.9rem]"
      />
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setLoaded([...solarisModules])}>
          Load all
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setLoaded([])}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Unload all
        </button>
      </div>
    </div>
  )
}

// ── Mac OS X ────────────────────────────────────────────
function MacTab() {
  return (
    <div className="space-y-1.5">
      <div className={cn(band, 'border-amber-neon/40 bg-amber-neon/[0.07]')}>graphical user interface · <span className="text-amber-neon">Aqua</span></div>
      <div className="rounded-lg border border-violet-neon/40 bg-violet-neon/[0.07] p-2">
        <p className="mb-1.5 text-center font-mono text-[0.6rem] uppercase tracking-wider text-violet-neon">application environments and services</p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {['Java', 'Cocoa', 'Quicktime', 'BSD'].map((item) => (
            <span key={item} className="rounded-full border border-line bg-ink-900/60 py-1 text-center text-[0.78rem] text-mist-100">{item}</span>
          ))}
        </div>
      </div>
      <div className="rounded-lg border border-cyan-neon/40 bg-cyan-neon/[0.07] p-2">
        <p className="mb-1.5 text-center font-mono text-[0.6rem] uppercase tracking-wider text-cyan-neon">kernel environment</p>
        <div className="grid grid-cols-2 gap-1.5">
          <span className="rounded-md border border-line bg-ink-900/60 py-1.5 text-center text-[0.8rem] text-mist-100">Mach</span>
          <span className="rounded-md border border-line bg-ink-900/60 py-1.5 text-center text-[0.8rem] text-mist-100">BSD</span>
          <span className="rounded-md border border-line bg-ink-900/60 py-1.5 text-center text-[0.8rem] text-mist-100">I/O kit</span>
          <span className="rounded-md border border-line bg-ink-900/60 py-1.5 text-center text-[0.8rem] text-mist-100">kernel extensions</span>
        </div>
      </div>
      <BilingualProse
        text={{
          en: '**Hybrid and layered**: a Mach microkernel and BSD UNIX parts together in one kernel environment, plus the I/O kit and dynamically loadable **kernel extensions**.',
          ar: '**هجين ومتعدد الطبقات (`Hybrid & layered`)**: بيجمع بين `Mach microkernel` وأجزاء من `BSD UNIX` في بيئة `kernel` واحدة، ومعاهم الـ `I/O kit` والـ **`kernel extensions`** اللي بتتحمّل وقت التشغيل.',
        }}
        className="pt-1 text-[0.9rem]"
      />
    </div>
  )
}

// ── Mobile ──────────────────────────────────────────────
type MobilePart =
  | 'ios-cocoa'
  | 'ios-media'
  | 'ios-core'
  | 'ios-kernel'
  | 'and-framework'
  | 'and-libs'
  | 'and-runtime'
  | 'and-kernel'

const mobileNotes: Record<MobilePart, LText> = {
  'ios-cocoa': {
    en: '**iOS · Cocoa Touch:** API for Objective-C / Swift apps providing multi-touch interface support and high-level UI frameworks.',
    ar: '**`iOS · Cocoa Touch`:** واجهة برمجية لتطبيقات Objective-C بتوفر دعم شاشات اللمس (`touch`) ومكونات الواجهة الرسومية.',
  },
  'ios-media': {
    en: '**iOS · Media Services:** handles graphics, audio, and video rendering for iOS apps.',
    ar: '**`iOS · Media Services`:** مسؤولة عن خدمات الجرافيكس والصوت والفيديو لتطبيقات iOS.',
  },
  'ios-core': {
    en: '**iOS · Core Services:** provides foundational services including cloud computing and databases.',
    ar: '**`iOS · Core Services`:** بتوفر الخدمات الأساسية زي الـ `cloud computing` وقواعد البيانات (`databases`).',
  },
  'ios-kernel': {
    en: '**iOS · Core OS:** built on the **Mac OS X (Darwin) kernel**, adapted for mobile hardware and power limits.',
    ar: '**`iOS · Core OS`:** مبنية على نواة **`Mac OS X`** مع تعديلات تناسب أجهزة الموبايل وإدارة الطاقة.',
  },
  'and-framework': {
    en: '**Android · Application Framework:** Java API layer that apps call; Java code compiles to bytecode and is then translated to run inside the Dalvik VM.',
    ar: '**`Android · Application Framework`:** طبقة الـ Java API اللي التطبيقات بتستخدمها؛ كود Java بيتحول لـ `bytecode` وبعدها يشتغل جوه الـ `Dalvik VM`.',
  },
  'and-libs': {
    en: '**Android · Libraries:** native C/C++ libraries for browsers (`WebKit`), database (`SQLite`), 3D graphics (`OpenGL`), media, surface manager, and `libc`.',
    ar: '**`Android · Libraries`:** مكتبات جاهزة للمتصفح (`WebKit`) وقواعد البيانات (`SQLite`) والجرافيكس (`OpenGL`) والميديا و`libc`.',
  },
  'and-runtime': {
    en: '**Android Runtime:** combines **Core Libraries** and the **Dalvik Virtual Machine**, designed for mobile memory and CPU constraints.',
    ar: '**`Android Runtime`:** بيضم الـ **`Core Libraries`** والـ **`Dalvik Virtual Machine`** المصممة لموارد الموبايل المحدودة.',
  },
  'and-kernel': {
    en: '**Android · Linux Kernel:** a **modified Linux kernel** with mobile-specific additions such as **power management** and IPC drivers.',
    ar: '**`Android · Linux Kernel`:** نواة **`Linux` معدّلة** مضاف ليها إدارة الطاقة (`power management`) ودرايفرات الموبايل.',
  },
}

function MobileTab() {
  const [selected, setSelected] = useState<MobilePart>('ios-cocoa')
  const activeCls = (part: MobilePart) =>
    selected === part ? 'ring-2 ring-cyan-neon/75' : 'opacity-85 hover:opacity-100'

  const iosLayers: Array<{ id: MobilePart; label: string; tone: string }> = [
    { id: 'ios-cocoa', label: 'Cocoa Touch', tone: 'border-amber-neon/40 bg-amber-neon/[0.07]' },
    { id: 'ios-media', label: 'Media Services', tone: 'border-violet-neon/40 bg-violet-neon/[0.07]' },
    { id: 'ios-core', label: 'Core Services', tone: 'border-teal-neon/40 bg-teal-neon/[0.07]' },
    { id: 'ios-kernel', label: 'Core OS', tone: 'border-cyan-neon/40 bg-cyan-neon/[0.07]' },
  ]

  return (
    <div className="space-y-3">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <p className="font-display text-[0.95rem] font-semibold text-mist-50">iOS</p>
          {iosLayers.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelected(layer.id)}
              aria-pressed={selected === layer.id}
              className={cn(band, 'block w-full transition-all', layer.tone, activeCls(layer.id))}
            >
              {layer.label}
            </button>
          ))}
        </div>
        <div className="space-y-1.5">
          <p className="font-display text-[0.95rem] font-semibold text-mist-50">Android</p>
          <button
            type="button"
            onClick={() => setSelected('and-framework')}
            aria-pressed={selected === 'and-framework'}
            className={cn(band, 'block w-full border-amber-neon/40 bg-amber-neon/[0.07] transition-all', activeCls('and-framework'))}
          >
            Application Framework
          </button>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setSelected('and-libs')}
              aria-pressed={selected === 'and-libs'}
              className={cn('rounded-lg border border-violet-neon/40 bg-violet-neon/[0.07] p-1.5 text-left transition-all', activeCls('and-libs'))}
            >
              <p className="text-center font-mono text-[0.6rem] uppercase text-violet-neon">Libraries</p>
              <div className="mt-1 flex flex-wrap justify-center gap-1">
                {['SQLite', 'OpenGL', 'surface mgr', 'media', 'WebKit', 'libc'].map((lib) => (
                  <span key={lib} className="vb-chip !text-[0.6rem]">{lib}</span>
                ))}
              </div>
            </button>
            <button
              type="button"
              onClick={() => setSelected('and-runtime')}
              aria-pressed={selected === 'and-runtime'}
              className={cn('rounded-lg border border-teal-neon/40 bg-teal-neon/[0.07] p-1.5 text-left transition-all', activeCls('and-runtime'))}
            >
              <p className="text-center font-mono text-[0.6rem] uppercase text-teal-neon">Android runtime</p>
              <div className="mt-1 space-y-1">
                <span className="block rounded bg-ink-900/60 py-0.5 text-center text-[0.68rem] text-mist-100">Core Libraries</span>
                <span className="block rounded bg-ink-900/60 py-1.5 text-center text-[0.7rem] text-mist-100">Dalvik VM</span>
              </div>
            </button>
          </div>
          <button
            type="button"
            onClick={() => setSelected('and-kernel')}
            aria-pressed={selected === 'and-kernel'}
            className={cn(band, 'block w-full border-cyan-neon/40 bg-cyan-neon/[0.07] transition-all', activeCls('and-kernel'))}
          >
            Linux kernel (modified, + power management)
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3" aria-live="polite">
        <BilingualProse text={mobileNotes[selected]} className="text-[0.88rem]" />
      </div>
    </div>
  )
}

const panels: Record<Tab, () => React.ReactElement> = {
  simple: SimpleTab,
  unix: UnixTab,
  layered: LayeredTab,
  microkernel: MicrokernelTab,
  modules: ModulesTab,
  macos: MacTab,
  mobile: MobileTab,
}

export function OsStructureExplorerVisual({ title, hint }: { title: LText; hint?: LText }) {
  const [tab, setTab] = useState<Tab>('layered')
  const Panel = panels[tab]
  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Pick a structure; click layers or modules to inspect each design.',
          ar: 'اختار معمارية؛ واضغط على الطبقات أو الـ modules عشان تفحص كل تصميم.',
        }
      }
    >
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Operating-system structure">
        {tabs.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={tab === entry.id}
            onClick={() => setTab(entry.id)}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
              tab === entry.id ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon' : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
            )}
          >
            {entry.label}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-line-soft bg-ink-950/50 p-3 sm:p-4">
        <Panel key={tab} />
      </div>
    </VisualFrame>
  )
}
