import { useState } from 'react'
import { RotateCcw, Send } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type Tab = 'simple' | 'unix' | 'layered' | 'microkernel' | 'modules' | 'macos' | 'mobile'

const tabs: Array<{ id: Tab; label: string; labelAr: string }> = [
  { id: 'simple', label: 'Simple · MS-DOS', labelAr: 'simple' },
  { id: 'unix', label: 'UNIX', labelAr: 'UNIX' },
  { id: 'layered', label: 'Layered', labelAr: 'layered' },
  { id: 'microkernel', label: 'Microkernel', labelAr: 'microkernel' },
  { id: 'modules', label: 'Modules · Solaris', labelAr: 'modules' },
  { id: 'macos', label: 'Hybrid · Mac OS X', labelAr: 'hybrid' },
  { id: 'mobile', label: 'iOS & Android', labelAr: 'موبايل' },
]

const band = 'rounded-lg border px-3 py-2 text-center font-display text-[0.86rem] font-semibold text-mist-50'

// ── Simple (MS-DOS · Slide 2.36 stepped widths + dual bypasses) ──
function SimpleTab() {
  const { isArabic } = useLanguage()
  const [bypass, setBypass] = useState(false)
  const layers = [
    { name: 'application program', width: 'w-[58%] sm:w-[54%]', bypassSource: true },
    { name: 'resident system program', width: 'w-[72%] sm:w-[70%]', bypassSource: true },
    { name: 'MS-DOS device drivers', width: 'w-[86%] sm:w-[85%]', bypassSource: false },
    { name: 'ROM BIOS device drivers', width: 'w-full', bypassSource: false },
  ]
  return (
    <div className="space-y-3">
      <div className="relative space-y-1.5" dir="ltr">
        {layers.map((layer, index) => (
          <div key={layer.name} className="flex items-center gap-2">
            <div
              className={cn(
                band,
                layer.width,
                'border-line bg-ink-900/60 transition-all',
                bypass && (index === 0 || index === 1 || index === 3) && 'border-rose-neon/60 bg-rose-neon/[0.1]',
                bypass && index === 2 && 'opacity-40',
              )}
            >
              {layer.name}
            </div>
            {bypass && layer.bypassSource ? (
              <span className="font-mono text-[0.64rem] text-rose-neon">↘ bypasses to ROM BIOS</span>
            ) : null}
          </div>
        ))}
      </div>
      <button
        type="button"
        className={cn('btn btn-sm inline-flex items-center gap-1.5', bypass ? 'btn-primary' : 'btn-secondary')}
        onClick={() => setBypass((v) => !v)}
        aria-pressed={bypass}
        dir="ltr"
      >
        <span>{bypass ? 'Show normal stack' : 'Show direct ROM BIOS bypasses'}</span>
        {isArabic ? (
          <>
            <span aria-hidden="true" className="opacity-50">·</span>
            <span className="font-arabic font-normal" lang="ar" dir="rtl">
              {bypass ? 'ارجع للشكل العادي' : 'وريني التخطي المباشر'}
            </span>
          </>
        ) : null}
      </button>
      <BilingualProse
        text={
          bypass
            ? {
                en: 'Nothing stops it: MS-DOS’s **interfaces and levels of functionality are not well separated**, so both applications and resident system programs can call ROM BIOS device drivers directly — a single errant program can crash the entire system.',
                ar: 'مفيش حاجة تمنع ده: المستويات والـ interfaces في MS-DOS مش مفصولة كويس، فالـ applications والـ resident system programs يقدروا ينادوا الـ ROM BIOS drivers مباشرة. وبرنامج واحد غلط ممكن يوقّع النظام كله.',
              }
            : {
                en: 'Written to provide **the most functionality in the least space**; not divided into modules.',
                ar: 'معمول عشان يدّي أكبر features في أقل مساحة، ومش متقسم modules.',
              }
        }
        className="text-[0.9rem]"
      />
    </div>
  )
}

// ── Traditional UNIX (Slide 2.38) ────────────────────────
type UnixPart = 'programs' | 'syscall' | 'kernel' | 'hardware'

const unixNotes: Record<UnixPart, LText> = {
  programs: {
    en: '**Systems programs** (shells, compilers, interpreters, system libraries) sit above the system-call interface and form the first separable part of traditional UNIX.',
    ar: 'الـ system programs (shells و compilers و libraries) فوق الـ system-call interface، وده الجزء الأول من جزئين الـ UNIX القديم.',
  },
  syscall: {
    en: 'The **system-call interface** separates user programs from the kernel. Everything below this line and above the physical hardware lives inside one monolithic kernel.',
    ar: 'الـ system-call interface بيفصل الـ user programs عن الـ kernel. وكل اللي تحته وفوق الـ hardware جوه kernel واحد كبير.',
  },
  kernel: {
    en: '**The monolithic kernel** packs file system, CPU scheduling, virtual memory, I/O systems, and device drivers into **one large level** — fast, yet hard to maintain and extend (“beyond simple, not fully layered”).',
    ar: 'الـ monolithic kernel فيه الـ file system والـ CPU scheduling والـ virtual memory والـ drivers في مستوى واحد. سريع بس صعب في الصيانة والتوسيع (أحسن من الـ simple ومش layered بالكامل).',
  },
  hardware: {
    en: '**Physical hardware** (terminal, disk, and memory controllers) sits below the kernel-to-hardware interface.',
    ar: 'الـ hardware نفسه (controllers الـ terminals والـ disk والـ memory) تحت الـ kernel.',
  },
}

function UnixTab() {
  const [selected, setSelected] = useState<UnixPart>('kernel')
  const pickCls = (part: UnixPart) =>
    selected === part ? 'ring-2 ring-cyan-neon/70' : 'opacity-85 hover:opacity-100'

  return (
    <div className="space-y-2" dir="ltr">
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
        className={cn(
          'block w-full rounded-md bg-ink-800 py-1.5 text-center font-mono text-[0.68rem] uppercase tracking-wider text-mist-200 transition-all',
          pickCls('syscall'),
        )}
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
                <p key={item} className="text-center text-[0.72rem] text-mist-200">
                  {item}
                </p>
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
        {[
          'terminal controllers · terminals',
          'device controllers · disks and tapes',
          'memory controllers · physical memory',
        ].map((item) => (
          <div key={item} className={cn(band, 'border-rose-neon/35 bg-rose-neon/[0.06] text-[0.76rem]')}>
            {item}
          </div>
        ))}
      </button>
      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3" aria-live="polite">
        <BilingualProse text={unixNotes[selected]} className="text-[0.88rem]" />
      </div>
    </div>
  )
}

// ── Layered (Slide 2.39) ────────────────────────────────
function LayeredTab() {
  const { isArabic } = useLanguage()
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
          ar: 'نفس الـ layer. اختار اتنين مختلفين.',
        }
      : allowed
        ? {
            en: `**Allowed:** ${layers[from]!.label} may call services of the lower ${layers[to]!.label}.`,
            ar: `**مسموح:** ${layers[from]!.label} تقدر تستخدم خدمات layer تحتها (${layers[to]!.label}).`,
          }
        : {
            en: `**Not allowed:** each layer uses only lower-level layers, and ${layers[to]!.label} sits above ${layers[from]!.label}.`,
            ar: `**مش مسموح:** كل layer بتستخدم اللي تحتها بس، و ${layers[to]!.label} فوق ${layers[from]!.label}.`,
          }

  return (
    <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]" dir="ltr">
      <div className="mx-auto w-full max-w-[16.5rem]">
        <svg
          viewBox="0 0 260 260"
          className="w-full select-none"
          role="img"
          aria-label="Concentric OS layers from layer 0 hardware to layer N user interface"
        >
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
            const labelY = layer.idx === 0 ? 127 : layer.idx === 3 ? 130 - layer.r + 20 : 130 - layer.r + 16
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
                  fontSize={layer.idx === 0 ? '8.8' : layer.idx === 3 ? '9.2' : '10'}
                  fontFamily="var(--font-mono)"
                  fontWeight={isFrom || isTo ? 700 : 500}
                  style={{ fill: isFrom || isTo ? 'var(--color-mist-50)' : 'var(--color-mist-300)' }}
                >
                  {layer.idx === 0 ? (
                    <>
                      <tspan x={130}>L0</tspan>
                      <tspan x={130} dy="11">hardware</tspan>
                    </>
                  ) : (
                    layer.short
                  )}
                </text>
              </g>
            )
          })}
        </svg>
        <div className="mt-1 flex justify-center gap-3 font-mono text-[0.66rem] text-mist-400">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-cyan-neon" />
            <span>caller</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic" lang="ar" dir="rtl">اللي بيطلب</span>
              </>
            ) : null}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className={cn('h-2 w-2 rounded-full', allowed ? 'bg-teal-neon' : 'bg-rose-neon')} />
            <span>target</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic" lang="ar" dir="rtl">المطلوب</span>
              </>
            ) : null}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <BilingualProse
          text={{
            en: 'Can a layer use another layer? Pick caller and target.',
            ar: 'هل layer تقدر تستخدم layer تانية؟ اختار مين بيطلب ومين المطلوب.',
          }}
          className="text-[0.86rem] text-mist-300"
        />
        {(['from', 'to'] as const).map((role) => (
          <div key={role}>
            <p className="inline-flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-wider text-mist-500">
              <span>{role === 'from' ? 'caller' : 'wants to use'}</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic normal-case tracking-normal" lang="ar" dir="rtl">
                    {role === 'from' ? 'اللي بيطلب' : 'عايز يستخدم'}
                  </span>
                </>
              ) : null}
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

// ── Microkernel (Slide 2.41 · mediated via microkernel) ──
const microSteps: Array<{ active: string[]; text: LText }> = [
  {
    active: ['app'],
    text: {
      en: 'The application wants to read a file. The file system runs as a **user-mode** module, outside the minimal kernel.',
      ar: 'الـ application عايز يقرا file، والـ file system شغّال كـ user-mode module بره الـ microkernel.',
    },
  },
  {
    active: ['app', 'ipc'],
    text: {
      en: 'Message 1: application sends a message into the microkernel’s **interprocess communication (IPC)** facility.',
      ar: 'الرسالة 1: الـ application بيبعتها للـ IPC جوه الـ microkernel.',
    },
  },
  {
    active: ['ipc', 'fs'],
    text: {
      en: 'The microkernel delivers that same message up to the user-mode **File System** service.',
      ar: 'الـ microkernel بيوصّل نفس الرسالة للـ File System في الـ user mode.',
    },
  },
  {
    active: ['fs', 'ipc', 'dd'],
    text: {
      en: 'Message 2: the File System asks the user-mode **Device Driver** — again routed through the microkernel.',
      ar: 'الرسالة 2: الـ File System بيطلب من الـ Device Driver، وبرضه عن طريق الـ microkernel.',
    },
  },
  {
    active: ['dd', 'ipc', 'hw'],
    text: {
      en: 'Message 3: the driver reaches **hardware** through the microkernel and sends its reply back to the File System.',
      ar: 'الرسالة 3: الـ driver بيوصل للـ hardware عبر الـ microkernel ويرجّع الرد للـ File System.',
    },
  },
  {
    active: ['app', 'ipc', 'fs', 'dd'],
    text: {
      en: 'Message 4 delivers the data back to the app — **4 messages and 8 user↔kernel crossings** for one read. This communication overhead is traded for extensibility, portability, reliability, and security.',
      ar: 'الرسالة 4 ترجّع البيانات للتطبيق — يعني **4 رسايل و 8 مرات عبور** بين الـ user والـ kernel عشان قراءة واحدة. الـ overhead ده هو الثمن مقابل الأمان والاعتمادية وسهولة التوسيع.',
    },
  },
]

function MicrokernelTab() {
  const { isArabic } = useLanguage()
  const [step, setStep] = useState(0)
  const current = microSteps[step]!
  const node = (id: string, label: string, tone: string) => (
    <div
      className={cn('viz-node px-2 py-2 text-center text-[0.78rem] font-semibold text-mist-50', tone)}
      data-active={current.active.includes(id)}
      data-dim={!current.active.includes(id)}
    >
      {label}
    </div>
  )
  // Every message enters the microkernel and is delivered out of it: two crossings each.
  const crossings = [0, 1, 2, 4, 6, 8][step]!
  const messages = Math.ceil(crossings / 2)
  return (
    <div className="space-y-3" dir="ltr">
      <div className="rounded-xl border border-amber-neon/30 bg-amber-neon/[0.04] p-2">
        <p className="mb-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-amber-neon">user mode</p>
        <div className="grid grid-cols-3 gap-2">
          {node('app', 'Application Program', '')}
          {node('fs', 'File System', '')}
          {node('dd', 'Device Driver', '')}
        </div>
      </div>

      {/* Dashed U-path message connectors matching Slide 2.41 */}
      <div className="grid grid-cols-3 items-center gap-2 px-3 font-mono text-[0.66rem] text-violet-neon">
        <span className="border-t border-dashed border-violet-neon/50 pt-0.5 text-center">⇅ messages</span>
        <span className="border-t border-dashed border-violet-neon/50 pt-0.5 text-center">⇅ messages</span>
        <span className="border-t border-dashed border-violet-neon/50 pt-0.5 text-center">⇅ messages</span>
      </div>

      <div className="rounded-xl border border-cyan-neon/30 bg-cyan-neon/[0.05] p-2">
        <p className="mb-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-cyan-neon">
          kernel mode — microkernel
        </p>
        <div className="grid grid-cols-3 gap-2">
          {node('ipc', 'Interprocess Communication', '')}
          <div className="viz-node px-2 py-2 text-center text-[0.78rem] text-mist-200" data-dim="true">
            memory management
          </div>
          <div className="viz-node px-2 py-2 text-center text-[0.78rem] text-mist-200" data-dim="true">
            CPU scheduling
          </div>
        </div>
      </div>
      {node('hw', 'hardware', '')}
      <div className="flex flex-wrap items-center gap-2">
        <span className="badge badge-violet">
          <Send className="h-3 w-3" aria-hidden="true" />
          <span>{messages} messages</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">رسالة</span>
            </>
          ) : null}
        </span>
        <span className="badge badge-amber">
          <span>{crossings} user↔kernel crossings</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">عبور</span>
            </>
          ) : null}
        </span>
      </div>
      <BilingualProse text={current.text} className="text-[0.9rem]" />
      <StepControls
        step={step}
        total={microSteps.length}
        onPrev={() => setStep((v) => Math.max(0, v - 1))}
        onNext={() => setStep((v) => Math.min(microSteps.length - 1, v + 1))}
        onReset={() => setStep(0)}
      />
    </div>
  )
}

// ── Loadable Kernel Modules (Solaris · Slide 2.43 exact 7 names) ──
const solarisModules = [
  'scheduling classes',
  'file systems',
  'loadable system calls',
  'executable formats',
  'STREAMS modules',
  'miscellaneous modules',
  'device and bus drivers',
]

function ModulesTab() {
  const { isArabic } = useLanguage()
  const [loaded, setLoaded] = useState<string[]>(['scheduling classes', 'file systems', 'device and bus drivers'])
  const toggle = (name: string) =>
    setLoaded((list) => (list.includes(name) ? list.filter((entry) => entry !== name) : [...list, name]))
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
      <div className="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[22rem]" dir="ltr">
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
        <div
          className="absolute left-1/2 top-1/2 z-10 flex h-[26%] w-[28%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-amber-neon/60 bg-ink-900 px-1.5 text-center font-display text-[0.68rem] font-semibold leading-tight text-mist-50 sm:text-[0.78rem]"
          style={{ boxShadow: '0 0 22px -8px var(--color-amber-neon)' }}
        >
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
                'absolute z-10 w-[27%] -translate-x-1/2 -translate-y-1/2 rounded-full border px-1.5 py-1.5 text-center text-[0.58rem] font-semibold leading-tight transition-colors sm:px-2 sm:text-[0.68rem]',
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
            en: `${loaded.length} of ${solarisModules.length} loadable kernel modules active — click any module to load or unload it dynamically.`,
            ar: `${loaded.length} من ${solarisModules.length} kernel modules متحمّلين دلوقتي. دوس على أي module تحمّله أو تشيله.`,
          }}
          className="text-[0.82rem] text-mist-300"
        />
      </div>
      <BilingualProse
        text={{
          en: 'Uses an **object-oriented approach**: each core component is separate, communicates over **known interfaces**, and is **loadable as needed within the kernel** — more flexible than layers and faster than microkernels (no message passing).',
          ar: 'بيستخدم object-oriented approach: كل جزء منفصل وبيتكلم من خلال interfaces معروفة، وبيتحمّل جوه الـ kernel لما نحتاجه. أمرن من الـ layers وأسرع من الـ microkernel لأنه من غير message passing.',
        }}
        className="text-[0.9rem]"
      />
      <div className="flex flex-wrap gap-2" dir="ltr">
        <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={() => setLoaded([...solarisModules])}>
          <span>Load all</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">حمّل الكل</span>
            </>
          ) : null}
        </button>
        <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => setLoaded([])}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Unload all</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">شيل الكل</span>
            </>
          ) : null}
        </button>
      </div>
    </div>
  )
}

// ── Mac OS X (Slide 2.45 · L-shaped Mach/BSD + interactive notes) ──
type MacPart = 'aqua' | 'apps' | 'mach' | 'bsd' | 'iokit' | 'kext'

const macNotes: Record<MacPart, LText> = {
  aqua: {
    en: '**Aqua:** Mac OS X’s graphical user interface layer sitting above application environments.',
    ar: '**Aqua:** الـ GUI بتاعة Mac OS X، فوق خالص.',
  },
  apps: {
    en: '**Application environments & services:** Java, **Cocoa** (Objective-C programming environment), QuickTime, and BSD command-line/POSIX services.',
    ar: '**الـ application environments والخدمات:** Java و **Cocoa** (الأساسية للتطوير) و QuickTime وخدمات BSD.',
  },
  mach: {
    en: '**Mach microkernel (Darwin core):** provides memory management, RPC, and IPC — wrapping underneath BSD inside the kernel environment.',
    ar: '**الـ Mach microkernel (في Darwin):** بيدير الـ memory والـ IPC والـ RPC، وحواليه BSD جوه الـ kernel.',
  },
  bsd: {
    en: '**BSD UNIX subsystem:** provides POSIX API, networking, file systems, and command-line utilities — linked directly to user-space BSD.',
    ar: '**BSD UNIX:** بيقدّم POSIX والـ networking والـ file systems والـ command line.',
  },
  iokit: {
    en: '**I/O Kit:** object-oriented framework for developing device drivers.',
    ar: '**I/O Kit:** object-oriented framework لكتابة الـ device drivers.',
  },
  kext: {
    en: '**Kernel extensions (kexts):** dynamically loadable kernel modules added to the running Mac OS X kernel as needed.',
    ar: '**Kernel extensions:** modules بتتحمّل جوه kernel الـ Mac OS X لما نحتاجها.',
  },
}

function MacTab() {
  const [selected, setSelected] = useState<MacPart>('mach')
  const pickCls = (part: MacPart) =>
    selected === part ? 'ring-2 ring-cyan-neon/75' : 'opacity-85 hover:opacity-100'

  return (
    <div className="space-y-2" dir="ltr">
      <button
        type="button"
        onClick={() => setSelected('aqua')}
        aria-pressed={selected === 'aqua'}
        className={cn(band, 'block w-full border-amber-neon/40 bg-amber-neon/[0.07] transition-all', pickCls('aqua'))}
      >
        graphical user interface · <span className="text-amber-neon">Aqua</span>
      </button>

      <button
        type="button"
        onClick={() => setSelected('apps')}
        aria-pressed={selected === 'apps'}
        className={cn('block w-full rounded-lg border border-violet-neon/40 bg-violet-neon/[0.07] p-2 transition-all', pickCls('apps'))}
      >
        <p className="mb-1.5 text-center font-mono text-[0.6rem] uppercase tracking-wider text-violet-neon">
          application environments and services
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {['Java', 'Cocoa', 'QuickTime', 'BSD'].map((item) => (
            <span
              key={item}
              className={cn(
                'rounded-full border py-1 text-center text-[0.78rem] text-mist-100',
                item === 'BSD' ? 'border-cyan-neon/50 bg-cyan-neon/10' : 'border-line bg-ink-900/60',
              )}
            >
              {item}
            </span>
          ))}
        </div>
      </button>

      {/* Faithful Slide 2.45 kernel layout: BSD linked downward + Mach wrapping left & beneath */}
      <div className="rounded-lg border border-cyan-neon/40 bg-cyan-neon/[0.06] p-2.5">
        <div className="mb-1.5 flex items-center justify-between px-1">
          <span className="font-mono text-[0.6rem] uppercase tracking-wider text-cyan-neon">
            kernel environment (click to inspect)
          </span>
          <span className="font-mono text-[0.58rem] text-cyan-200/80">┆ BSD link</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setSelected('mach')}
            aria-pressed={selected === 'mach'}
            className={cn(
              'row-span-2 flex flex-col items-center justify-center rounded-md border border-cyan-neon/45 bg-ink-900/75 py-3 text-center text-[0.82rem] font-semibold text-mist-50 transition-all',
              pickCls('mach'),
            )}
          >
            <span>Mach</span>
            <span className="mt-0.5 font-mono text-[0.62rem] font-normal text-mist-400">microkernel core</span>
          </button>
          <button
            type="button"
            onClick={() => setSelected('bsd')}
            aria-pressed={selected === 'bsd'}
            className={cn(
              'rounded-md border border-dashed border-cyan-neon/55 bg-ink-900/75 py-2 text-center text-[0.82rem] font-semibold text-mist-50 transition-all',
              pickCls('bsd'),
            )}
          >
            BSD
          </button>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setSelected('iokit')}
              aria-pressed={selected === 'iokit'}
              className={cn(
                'rounded-md border border-line bg-ink-900/70 py-1.5 text-center text-[0.74rem] text-mist-100 transition-all',
                pickCls('iokit'),
              )}
            >
              I/O kit
            </button>
            <button
              type="button"
              onClick={() => setSelected('kext')}
              aria-pressed={selected === 'kext'}
              className={cn(
                'rounded-md border border-line bg-ink-900/70 py-1.5 text-center text-[0.74rem] text-mist-100 transition-all',
                pickCls('kext'),
              )}
            >
              kernel extensions
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3" aria-live="polite">
        <BilingualProse text={macNotes[selected]} className="text-[0.88rem]" />
      </div>
    </div>
  )
}

// ── Mobile (iOS & Android · Slides 2.46–2.48) ────────────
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
    en: '**iOS · Cocoa Touch:** Objective-C API providing multi-touch interface support and high-level UI frameworks.',
    ar: '**iOS · Cocoa Touch:** الـ API بلغة Objective-C للـ touchscreen وأجزاء الواجهة.',
  },
  'ios-media': {
    en: '**iOS · Media Services:** handles graphics, audio, and video services for iOS apps.',
    ar: '**iOS · Media Services:** الـ graphics والـ audio والـ video.',
  },
  'ios-core': {
    en: '**iOS · Core Services:** provides cloud computing and database services.',
    ar: '**iOS · Core Services:** الـ cloud والـ databases.',
  },
  'ios-kernel': {
    en: '**iOS · Core OS:** structured on the **Mac OS X kernel**, adapted for mobile ARM hardware (cannot run Intel OS X apps natively).',
    ar: '**iOS · Core OS:** مبني على kernel الـ Mac OS X ومعمول لـ ARM (عشان كده مبيشغّلش برامج OS X بتاعة Intel مباشرة).',
  },
  'and-framework': {
    en: '**Android · Application Framework:** apps written in Java + Android API compile to Java bytecode, then translate into executables for the Dalvik VM.',
    ar: '**Android · Application Framework:** الـ apps بـ Java + Android API، وبتتحوّل Java bytecode وبعدين executable بيشتغل على الـ Dalvik VM.',
  },
  'and-libs': {
    en: '**Android · Libraries:** WebKit (web browsers), SQLite (database), OpenGL, surface manager, media framework, and a smaller standard C library (libc).',
    ar: '**Android · Libraries:** WebKit للـ browsers و SQLite للـ databases و OpenGL و multimedia و libc صغيرة.',
  },
  'and-runtime': {
    en: '**Android Runtime:** combines **Core Libraries** and the **Dalvik Virtual Machine**, engineered for mobile memory and CPU limits.',
    ar: '**Android Runtime:** فيه Core Libraries والـ Dalvik Virtual Machine المعمولة لموارد الموبايل القليلة.',
  },
  'and-kernel': {
    en: '**Android · Linux Kernel:** a **modified Linux kernel** adding mobile **power management** alongside process, memory, and device-driver management.',
    ar: '**Android · Linux Kernel:** Linux kernel متعدّل ومتزوّد عليه power management، جنب إدارة الـ processes والـ memory والـ drivers.',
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
    <div className="space-y-3" dir="ltr">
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
                {['SQLite', 'openGL', 'surface mgr', 'media', 'webkit', 'libc'].map((lib) => (
                  <span key={lib} className="vb-chip !text-[0.6rem]">
                    {lib}
                  </span>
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
                <span className="block rounded bg-ink-900/60 py-0.5 text-center text-[0.68rem] text-mist-100">
                  Core Libraries
                </span>
                <span className="block rounded bg-ink-900/60 py-1.5 text-center text-[0.7rem] text-mist-100">
                  Dalvik VM
                </span>
              </div>
            </button>
          </div>
          <button
            type="button"
            onClick={() => setSelected('and-kernel')}
            aria-pressed={selected === 'and-kernel'}
            className={cn(band, 'block w-full border-cyan-neon/40 bg-cyan-neon/[0.07] transition-all', activeCls('and-kernel'))}
          >
            Linux kernel (modified + power management)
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
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<Tab>('layered')
  const Panel = panels[tab]
  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Pick an OS structure and click layers or modules to inspect each design.',
          ar: 'اختار structure ودوس على الـ layers أو الـ modules.',
        }
      }
    >
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Operating-system structure" dir="ltr">
        {tabs.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={tab === entry.id}
            onClick={() => setTab(entry.id)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
              tab === entry.id
                ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon'
                : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
            )}
          >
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
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-line-soft bg-ink-950/50 p-3 sm:p-4">
        <Panel key={tab} />
      </div>
    </VisualFrame>
  )
}
