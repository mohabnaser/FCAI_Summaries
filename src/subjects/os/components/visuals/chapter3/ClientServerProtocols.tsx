import { useState } from 'react'
import { ArrowLeft, ArrowRight, Cable, Coffee, Globe, Server } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type TabId = 'sockets' | 'rpc' | 'pipes' | 'rmi'

const tabs: Array<{ id: TabId; label: string; labelAr: string; icon: typeof Globe }> = [
  { id: 'sockets', label: 'Sockets', labelAr: 'الـ Sockets', icon: Globe },
  { id: 'rpc', label: 'RPC + Matchmaker', labelAr: 'استدعاء عن بُعد', icon: Server },
  { id: 'pipes', label: 'Pipes (Ordinary & Named)', labelAr: 'القنوات', icon: Cable },
  { id: 'rmi', label: 'Java RMI', labelAr: 'استدعاء كائنات Java', icon: Coffee },
]

// ── Tab 1: Sockets (Slides 3.52–3.54) ──
type SocketPreset = 'web' | 'loopback' | 'java'

const socketPresets: Record<
  SocketPreset,
  {
    label: string
    labelAr: string
    clientHost: string
    clientEndpoint: string
    serverHost: string
    serverEndpoint: string
    badge: string
    text: LText
  }
> = {
  web: {
    label: 'Web Server (HTTP)',
    labelAr: 'خادم ويب',
    clientHost: 'host X (146.86.5.20)',
    clientEndpoint: '146.86.5.20:1625',
    serverHost: 'web server (161.25.19.8)',
    serverEndpoint: '161.25.19.8:80',
    badge: 'Port 80 < 1024 (well-known) · Port 1625 > 1024 (ephemeral)',
    text: {
      en: 'A socket is an endpoint identified by **IP address + port**. Communicating processes use a **pair of sockets** — here host X’s ephemeral port `1625` connects to the web server’s well-known port `80` (ports `< 1024` are well-known).',
      ar: 'الـ socket هو نقطة نهاية تُحدَّد بـ **عنوان IP + رقم port**. العملية المتواصلة تستخدم **زوجًا من الـ sockets** — هنا المنفذ المؤقت `1625` يتصل بالمنفذ المعروف `80` (المنافذ أقل من `1024` هي well-known).',
    },
  },
  loopback: {
    label: 'Loopback (127.0.0.1)',
    labelAr: 'نفس الجهاز',
    clientHost: 'local client',
    clientEndpoint: '127.0.0.1:52140',
    serverHost: 'local server',
    serverEndpoint: '127.0.0.1:80',
    badge: 'Special IP 127.0.0.1 = loopback (same machine)',
    text: {
      en: 'The special IP address **`127.0.0.1` (loopback)** always refers back to the same computer system the process is running on.',
      ar: 'العنوان الخاص **`127.0.0.1` (loopback)** يشير دائمًا إلى نفس الجهاز الذي تعمل عليه العملية.',
    },
  },
  java: {
    label: 'Java DateServer (6013)',
    labelAr: 'مثال Java',
    clientHost: 'Java Socket client',
    clientEndpoint: 'new Socket("127.0.0.1", 6013)',
    serverHost: 'ServerSocket(6013)',
    serverEndpoint: 'accept() → Date().toString()',
    badge: 'TCP Socket · UDP DatagramSocket · MulticastSocket',
    text: {
      en: 'Java provides three socket classes: **TCP `Socket`** (connection-oriented), **UDP `DatagramSocket`** (connectionless), and **`MulticastSocket`** (multiple recipients). In `DateServer`, the server listens on port `6013` and sends the current date.',
      ar: 'توفّر Java ثلاث فئات: **`Socket`** لـ TCP (connection-oriented)، و**`DatagramSocket`** لـ UDP (connectionless)، و**`MulticastSocket`** للإرسال لعدة مستقبلين. وفي مثال `DateServer` يستمع الخادم على المنفذ `6013`.',
    },
  },
}

function SocketsTab() {
  const { isArabic } = useLanguage()
  const [preset, setPreset] = useState<SocketPreset>('web')
  const current = socketPresets[preset]

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5" dir="ltr">
        {(['web', 'loopback', 'java'] as SocketPreset[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setPreset(id)}
            aria-pressed={preset === id}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[0.76rem] font-semibold transition-colors',
              preset === id
                ? 'border-cyan-neon/60 bg-cyan-neon/12 text-cyan-neon'
                : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
            )}
          >
            <span>{socketPresets[id].label}</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">
                  {socketPresets[id].labelAr}
                </span>
              </>
            ) : null}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-line-soft bg-ink-950/60 p-4" dir="ltr">
        <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="rounded-xl border border-cyan-neon/40 bg-cyan-neon/[0.06] p-3 text-center">
            <p className="font-mono text-[0.66rem] uppercase tracking-wider text-cyan-neon">{current.clientHost}</p>
            <p className="mt-1.5 rounded-md border border-line bg-ink-900/80 px-2.5 py-1.5 font-mono text-[0.78rem] font-semibold text-mist-50">
              {current.clientEndpoint}
            </p>
          </div>

          <div className="flex flex-col items-center gap-1 font-mono text-[0.66rem] text-teal-neon">
            <span className="inline-flex items-center gap-1">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              socket pair
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>

          <div className="rounded-xl border border-amber-neon/40 bg-amber-neon/[0.06] p-3 text-center">
            <p className="font-mono text-[0.66rem] uppercase tracking-wider text-amber-neon">{current.serverHost}</p>
            <p className="mt-1.5 rounded-md border border-line bg-ink-900/80 px-2.5 py-1.5 font-mono text-[0.78rem] font-semibold text-mist-50">
              {current.serverEndpoint}
            </p>
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[0.7rem] text-mist-400">{current.badge}</p>
      </div>

      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
        <BilingualProse text={current.text} className="text-[0.9rem]" />
      </div>
    </div>
  )
}

// ── Tab 2: RPC + Matchmaker + Daemon (Slides 3.55 & 3.57) ──
interface RpcStep {
  active: 'client' | 'msg' | 'server'
  dir: 'right' | 'left' | 'none'
  packet: string
  serverBox: 'matchmaker' | 'daemon' | 'none'
  text: LText
}

const rpcSteps: RpcStep[] = [
  {
    active: 'client',
    dir: 'none',
    packet: 'client stub marshals parameters for RPC X',
    serverBox: 'none',
    text: {
      en: 'The user calls remote procedure **X**. The **client-side stub** hides network details, locates the server, and **marshals** the parameters.',
      ar: 'يستدعي المستخدم الإجراء البعيد **X**؛ فيتولى الـ client stub إخفاء تفاصيل الشبكة وتحديد موقع الخادم وعمل **marshalling** للـ parameters.',
    },
  },
  {
    active: 'msg',
    dir: 'right',
    packet: 'From: client → To: server · Port: matchmaker · Re: address for RPC X',
    serverBox: 'matchmaker',
    text: {
      en: '**Message 1 (Port lookup):** The client kernel sends a query to the server’s **matchmaker** asking which port handles RPC `X`.',
      ar: '**الرسالة 1 (البحث عن المنفذ):** يرسل الـ kernel استعلامًا إلى **matchmaker** على الخادم لمعرفة رقم المنفذ الخاص بالخدمة `X`.',
    },
  },
  {
    active: 'msg',
    dir: 'left',
    packet: 'From: server → To: client · Port: kernel · Re: RPC X · Port: P',
    serverBox: 'matchmaker',
    text: {
      en: '**Message 2 (Matchmaker reply):** The matchmaker returns **port `P`**, which the client kernel places into the RPC call message.',
      ar: '**الرسالة 2 (رد الـ Matchmaker):** يرد الـ matchmaker برقم المنفذ **`P`** فيضعه الـ kernel داخل رسالة الاستدعاء.',
    },
  },
  {
    active: 'msg',
    dir: 'right',
    packet: 'From: client → To: server · Port: P · <marshalled contents>',
    serverBox: 'daemon',
    text: {
      en: '**Message 3 (RPC call):** The client sends the marshalled request directly to the **daemon listening to port `P`** on the server.',
      ar: '**الرسالة 3 (إرسال الاستدعاء):** تُرسَل الرسالة مباشرة إلى الـ **daemon** المستمع على المنفذ **`P`** في الخادم.',
    },
  },
  {
    active: 'server',
    dir: 'none',
    packet: 'server stub unpacks parameters & executes procedure X',
    serverBox: 'daemon',
    text: {
      en: 'The **server-side stub** unpacks the marshalled parameters, runs procedure `X` locally on the server, and prepares `<output>`.',
      ar: 'يقوم الـ server stub بفك حزم الـ parameters وتنفيذ الإجراء `X` محليًا على الخادم وتجهيز النتيجة `<output>`.',
    },
  },
  {
    active: 'msg',
    dir: 'left',
    packet: 'From: RPC (Port P) → To: client · Port: kernel · <output>',
    serverBox: 'daemon',
    text: {
      en: '**Message 4 (Return value):** The daemon sends `<output>` back to the client kernel, which delivers the result to the calling user process.',
      ar: '**الرسالة 4 (إرجاع النتيجة):** يعيد الـ daemon النتيجة `<output>` إلى الـ client kernel ليسلّمها للعملية المستدعية.',
    },
  },
]

function RpcTab() {
  const [step, setStep] = useState(0)
  const current = rpcSteps[step]!

  return (
    <div className="space-y-3">
      <div className="grid items-stretch gap-3 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_minmax(0,0.9fr)]" dir="ltr">
        <div className="viz-node flex flex-col justify-between p-3 text-center" data-active={current.active === 'client'} data-dim={current.active !== 'client'}>
          <p className="font-mono text-[0.64rem] uppercase tracking-wider text-cyan-neon">client</p>
          <p className="my-2 font-display text-[0.9rem] font-semibold text-mist-50">User + Client Stub</p>
          <span className="rounded bg-ink-950/70 px-2 py-1 font-mono text-[0.66rem] text-mist-300">client kernel</span>
        </div>

        <div className="viz-node flex flex-col items-center justify-center gap-2 p-3 text-center" data-active={current.active === 'msg'} data-dim={current.active !== 'msg'}>
          <p className="font-mono text-[0.62rem] uppercase tracking-wider text-amber-neon">messages</p>
          <p className="rounded-lg border border-amber-neon/40 bg-amber-neon/10 px-2.5 py-2 font-mono text-[0.7rem] leading-relaxed text-mist-50">
            {current.packet}
          </p>
          {current.dir === 'right' ? (
            <span className="inline-flex items-center gap-1 font-mono text-[0.66rem] text-cyan-neon">
              client → server <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          ) : current.dir === 'left' ? (
            <span className="inline-flex items-center gap-1 font-mono text-[0.66rem] text-teal-neon">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> server → client
            </span>
          ) : (
            <span className="font-mono text-[0.64rem] text-mist-500">local processing</span>
          )}
        </div>

        <div className="viz-node flex flex-col justify-between gap-2 p-3 text-center" data-active={current.active === 'server' || current.serverBox !== 'none'} data-dim={current.active !== 'server' && current.serverBox === 'none'}>
          <p className="font-mono text-[0.64rem] uppercase tracking-wider text-violet-neon">server</p>
          <div className={cn('rounded-md border px-2 py-1.5 font-mono text-[0.7rem]', current.serverBox === 'matchmaker' ? 'border-amber-neon bg-amber-neon/15 text-amber-100' : 'border-line bg-ink-950/60 text-mist-400')}>
            matchmaker (port lookup)
          </div>
          <div className={cn('rounded-md border px-2 py-1.5 font-mono text-[0.7rem]', current.serverBox === 'daemon' ? 'border-teal-neon bg-teal-neon/15 text-teal-100' : 'border-line bg-ink-950/60 text-mist-400')}>
            daemon listening on port P + Server Stub
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
        <BilingualProse text={current.text} className="text-[0.9rem]" />
      </div>

      <StepControls
        step={step}
        total={rpcSteps.length}
        onPrev={() => setStep((v) => Math.max(0, v - 1))}
        onNext={() => setStep((v) => Math.min(rpcSteps.length - 1, v + 1))}
        onReset={() => setStep(0)}
      />
    </div>
  )
}

// ── Tab 3: Pipes — Ordinary vs Named UNIX FIFO vs Named Windows (Slides 3.58–3.60) ──
type PipeMode = 'ordinary' | 'fifo' | 'windows'

const pipeModes: Record<
  PipeMode,
  {
    label: string
    labelAr: string
    issues: [string, string, string, string]
    text: LText
  }
> = {
  ordinary: {
    label: 'Ordinary Pipe (UNIX)',
    labelAr: 'قناة عادية',
    issues: ['Unidirectional (2 pipes for 2-way)', 'Half-duplex per pipe', 'Parent–child required', 'Same machine only'],
    text: {
      en: 'Producer writes to **write-end `fd(1)`** and consumer reads from **read-end `fd(0)`**. Unidirectional (two-way needs 2 pipes), requires a **parent–child** relationship, and is accessed as a special UNIX file via `read()` and `write()`.',
      ar: 'الـ producer يكتب في طرف الكتابة **`fd(1)`** والـ consumer يقرأ من طرف القراءة **`fd(0)`**. أحادية الاتجاه، وتشترط علاقة **أب وابن**، وتُعامل في UNIX كملف خاص عبر `read()` و`write()`.',
    },
  },
  fifo: {
    label: 'Named Pipe (UNIX FIFO)',
    labelAr: 'قناة مسمّاة UNIX',
    issues: ['Bidirectional', 'Half-duplex', 'No parent–child required', 'Same machine only'],
    text: {
      en: 'Named pipes are more powerful than ordinary pipes: **bidirectional**, **no parent–child relationship needed**, and **several processes** can share them. UNIX **FIFOs** are manipulated via `open()`, `read()`, `write()`, and `close()`.',
      ar: 'القنوات المسمّاة (Named pipes) ثنائية الاتجاه ولا تشترط علاقة أب وابن ويمكن لعدة عمليات استخدامها. في UNIX تُسمى **FIFOs** وتُدار بدوال `open()` و`read()` و`write()` و`close()`.',
    },
  },
  windows: {
    label: 'Named Pipe (Windows)',
    labelAr: 'قناة مسمّاة Windows',
    issues: ['Bidirectional', 'Full-duplex', 'No parent–child required', 'Same OR different machines'],
    text: {
      en: 'Windows named pipes offer a richer mechanism than UNIX FIFOs: **full-duplex**, communicating processes can sit on the **same or different machines**, and data can be **byte- or message-oriented**.',
      ar: 'قنوات Windows المسمّاة أغنى من UNIX FIFOs: تدعم **full-duplex**، وتعمل على **نفس الجهاز أو عبر أجهزة مختلفة**، وتدعم نقل البيانات كـ **byte- أو message-oriented**.',
    },
  },
}

function PipesTab() {
  const { isArabic } = useLanguage()
  const [mode, setMode] = useState<PipeMode>('ordinary')
  const current = pipeModes[mode]

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5" dir="ltr">
        {(['ordinary', 'fifo', 'windows'] as PipeMode[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            aria-pressed={mode === id}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[0.76rem] font-semibold transition-colors',
              mode === id
                ? 'border-cyan-neon/60 bg-cyan-neon/12 text-cyan-neon'
                : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
            )}
          >
            <span>{pipeModes[id].label}</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">
                  {pipeModes[id].labelAr}
                </span>
              </>
            ) : null}
          </button>
        ))}
      </div>

      {/* Visual Pipe Schematic (Slide 3.59 / 3.60) */}
      <div className="rounded-xl border border-line-soft bg-ink-950/60 p-4" dir="ltr">
        {mode === 'ordinary' ? (
          <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="rounded-xl border border-cyan-neon/40 bg-cyan-neon/[0.06] p-3 text-center">
              <p className="font-display text-[0.92rem] font-semibold text-mist-50">parent</p>
              <div className="mt-1.5 flex justify-center gap-1.5 font-mono text-[0.7rem]">
                <span className="rounded border border-line bg-ink-900 px-2 py-0.5 text-mist-500">fd(0)</span>
                <span className="rounded border border-amber-neon/50 bg-amber-neon/15 px-2 py-0.5 text-amber-100">fd(1) write →</span>
              </div>
            </div>
            <div className="rounded-full border-2 border-teal-neon/50 bg-teal-neon/10 px-5 py-2 text-center font-mono text-[0.76rem] font-bold text-teal-neon">
              pipe (1-way) →
            </div>
            <div className="rounded-xl border border-violet-neon/40 bg-violet-neon/[0.06] p-3 text-center">
              <p className="font-display text-[0.92rem] font-semibold text-mist-50">child</p>
              <div className="mt-1.5 flex justify-center gap-1.5 font-mono text-[0.7rem]">
                <span className="rounded border border-teal-neon/50 bg-teal-neon/15 px-2 py-0.5 text-teal-100">→ fd(0) read</span>
                <span className="rounded border border-line bg-ink-900 px-2 py-0.5 text-mist-500">fd(1)</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="rounded-xl border border-cyan-neon/40 bg-cyan-neon/[0.06] p-3 text-center font-mono text-[0.76rem] text-mist-100">
              Process A {mode === 'windows' ? '(Host 1)' : '(unrelated)'}
            </div>
            <div className="rounded-full border-2 border-amber-neon/50 bg-amber-neon/10 px-4 py-2 text-center font-mono text-[0.74rem] font-bold text-amber-neon">
              {mode === 'fifo' ? '⇄ UNIX FIFO (half-duplex)' : '⇄ Windows Named Pipe (full-duplex)'}
            </div>
            <div className="rounded-xl border border-violet-neon/40 bg-violet-neon/[0.06] p-3 text-center font-mono text-[0.76rem] text-mist-100">
              Process B / C {mode === 'windows' ? '(Host 1 or Host 2)' : '(unrelated)'}
            </div>
          </div>
        )}

        {/* 4 Pipe Design Issues (Slide 3.58) */}
        <div className="mt-3 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
          {['Direction', 'Duplex', 'Relationship', 'Scope'].map((heading, idx) => (
            <div key={heading} className="rounded-lg border border-line-soft bg-ink-900/60 px-2.5 py-1.5">
              <p className="font-mono text-[0.58rem] uppercase tracking-wider text-mist-500">{heading}</p>
              <p className="mt-0.5 font-mono text-[0.7rem] text-mist-100">{current.issues[idx]}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
        <BilingualProse text={current.text} className="text-[0.9rem]" />
      </div>
    </div>
  )
}

// ── Tab 4: Java RMI Stub ↔ Skeleton (Slides 3.61–3.62) ──
const rmiSteps: Array<{
  active: 'client' | 'stub' | 'wire-out' | 'skeleton' | 'remote' | 'wire-in'
  text: LText
}> = [
  {
    active: 'client',
    text: {
      en: 'A Java program in one **JVM** invokes `val = server.someMethod(A, B)` as if `server` were a local Java object.',
      ar: 'يستدعي برنامج Java داخل الـ JVM الأولى الدالة `val = server.someMethod(A, B)` كما لو كان `server` كائنًا محليًا.',
    },
  },
  {
    active: 'stub',
    text: {
      en: 'The client-side **stub** acts as proxy for the remote object and **marshals** parameters `A`, `B`, and method name `someMethod` into a parcel.',
      ar: 'يعمل الـ **stub** كوكيل (proxy) للكائن البعيد فيحزم المعاملات `A` و`B` واسم الدالة `someMethod` في حزمة قابلة للإرسال.',
    },
  },
  {
    active: 'wire-out',
    text: {
      en: 'The parcel `[ A, B, someMethod ]` travels across the network from the client JVM’s **stub** to the server JVM’s **skeleton**.',
      ar: 'تنتقل الحزمة `[ A, B, someMethod ]` عبر الشبكة من الـ **stub** إلى الـ **skeleton** في الـ JVM الأخرى.',
    },
  },
  {
    active: 'skeleton',
    text: {
      en: 'The server-side **skeleton** unmarshals the parameters and calls `boolean someMethod(Object x, Object y)` on the **remote object**.',
      ar: 'يفك الـ **skeleton** حزم المعاملات ويستدعي الدالة `boolean someMethod(Object x, Object y)` على الكائن البعيد (remote object).',
    },
  },
  {
    active: 'wire-in',
    text: {
      en: 'The skeleton marshals the **`boolean return value`** back to the client stub, which hands it back as `val` in the caller.',
      ar: 'يحزم الـ skeleton قيمة الرجوع (`boolean return value`) ويعيدها للـ stub ليسلّمها للمستدعي في `val`.',
    },
  },
]

function RmiTab() {
  const [step, setStep] = useState(0)
  const current = rmiSteps[step]!

  return (
    <div className="space-y-3">
      <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,1fr)]" dir="ltr">
        {/* Client JVM */}
        <div className="space-y-2 rounded-xl border border-cyan-neon/35 bg-cyan-neon/[0.05] p-3">
          <p className="text-center font-mono text-[0.62rem] uppercase tracking-wider text-cyan-neon">client (JVM 1)</p>
          <div className="viz-node p-2 text-center font-mono text-[0.72rem] text-mist-100" data-active={current.active === 'client'} data-dim={current.active !== 'client'}>
            val = server.someMethod(A, B)
          </div>
          <div className="viz-node p-2 text-center font-mono text-[0.76rem] font-bold text-cyan-neon" data-active={current.active === 'stub'} data-dim={current.active !== 'stub'}>
            stub (marshals params)
          </div>
        </div>

        {/* Network Parcels */}
        <div className="space-y-2 text-center font-mono text-[0.7rem]">
          <div className={cn('rounded-lg border px-2.5 py-2 transition-all', current.active === 'wire-out' ? 'border-amber-neon bg-amber-neon/15 text-amber-100' : 'border-line-soft bg-ink-950/60 text-mist-400')}>
            [ A, B, someMethod ] →
          </div>
          <div className={cn('rounded-lg border px-2.5 py-2 transition-all', current.active === 'wire-in' ? 'border-teal-neon bg-teal-neon/15 text-teal-100' : 'border-line-soft bg-ink-950/60 text-mist-400')}>
            ← [ boolean return value ]
          </div>
        </div>

        {/* Remote JVM */}
        <div className="space-y-2 rounded-xl border border-violet-neon/35 bg-violet-neon/[0.05] p-3">
          <p className="text-center font-mono text-[0.62rem] uppercase tracking-wider text-violet-neon">remote object (JVM 2)</p>
          <div className="viz-node p-2 text-center font-mono text-[0.7rem] text-mist-100" data-active={current.active === 'remote'} data-dim={current.active !== 'remote'}>
            boolean someMethod(Object x, Object y)
          </div>
          <div className="viz-node p-2 text-center font-mono text-[0.76rem] font-bold text-violet-neon" data-active={current.active === 'skeleton'} data-dim={current.active !== 'skeleton'}>
            skeleton (unmarshals & invokes)
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
        <BilingualProse text={current.text} className="text-[0.9rem]" />
      </div>

      <StepControls
        step={step}
        total={rmiSteps.length}
        onPrev={() => setStep((v) => Math.max(0, v - 1))}
        onNext={() => setStep((v) => Math.min(rmiSteps.length - 1, v + 1))}
        onReset={() => setStep(0)}
      />
    </div>
  )
}

export function ClientServerProtocolsVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<TabId>('sockets')

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Inspect all four client–server communication techniques: Sockets, RPC with Matchmaker, Pipes, and Java RMI.',
          ar: 'استكشف تقنيات اتصال Client–Server الأربع: الـ Sockets، والـ RPC مع Matchmaker، والقنوات العادية والمسمّاة، و Java RMI.',
        }
      }
    >
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Client-server technique" dir="ltr">
        {tabs.map((entry) => {
          const Icon = entry.icon
          const active = tab === entry.id
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(entry.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
                active
                  ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon'
                  : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{entry.label}</span>
              {isArabic ? (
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

      <div className="mt-4">
        {tab === 'sockets' ? <SocketsTab /> : null}
        {tab === 'rpc' ? <RpcTab /> : null}
        {tab === 'pipes' ? <PipesTab /> : null}
        {tab === 'rmi' ? <RmiTab /> : null}
      </div>
    </VisualFrame>
  )
}
