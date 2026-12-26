import { useState } from 'react'
import { BookOpen, PenLine, RotateCcw } from 'lucide-react'
import type { LText } from '../../../types'
import { BilingualProse } from '../../ui/Text'
import { useLanguage } from '../../../context/LanguageContext'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

/*
 * Tiny interpreter running the Readers–Writers solution against real semaphores
 * (`rw_mutex = 1`, `mutex = 1`, `read_count = 0`).
 */
type Sem = 'mutex' | 'rw_mutex'
type Instr =
  | { op: 'wait' | 'signal'; sem: Sem }
  | { op: 'inc' }
  | { op: 'dec' }
  | { op: 'waitIfFirst' }
  | { op: 'signalIfLast' }
  | { op: 'pause'; label: string }
  | { op: 'end' }

const readerCode: Instr[] = [
  { op: 'wait', sem: 'mutex' },
  { op: 'inc' },
  { op: 'waitIfFirst' },
  { op: 'signal', sem: 'mutex' },
  { op: 'pause', label: 'reading' },
  { op: 'wait', sem: 'mutex' },
  { op: 'dec' },
  { op: 'signalIfLast' },
  { op: 'signal', sem: 'mutex' },
  { op: 'end' },
]

const writerCode: Instr[] = [
  { op: 'wait', sem: 'rw_mutex' },
  { op: 'pause', label: 'writing' },
  { op: 'signal', sem: 'rw_mutex' },
  { op: 'end' },
]

interface Actor {
  id: string
  kind: 'reader' | 'writer'
  pc: number
  blockedOn: Sem | null
  done: boolean
}

interface World {
  sems: Record<Sem, { value: number; queue: string[] }>
  readCount: number
  actors: Actor[]
  log: string[]
  nextReader: number
  nextWriter: number
}

const empty = (): World => ({
  sems: { mutex: { value: 1, queue: [] }, rw_mutex: { value: 1, queue: [] } },
  readCount: 0,
  actors: [],
  log: [],
  nextReader: 1,
  nextWriter: 1,
})

function clone(world: World): World {
  return {
    ...world,
    sems: {
      mutex: { ...world.sems.mutex, queue: [...world.sems.mutex.queue] },
      rw_mutex: { ...world.sems.rw_mutex, queue: [...world.sems.rw_mutex.queue] },
    },
    actors: world.actors.map((actor) => ({ ...actor })),
    log: [...world.log],
  }
}

const code = (actor: Actor) => (actor.kind === 'reader' ? readerCode : writerCode)

/** Runs `id` until it blocks, pauses or ends. Woken actors are queued and run after. */
function run(world: World, id: string) {
  const ready = [id]
  while (ready.length) {
    const nextId = ready.shift()
    const actor = world.actors.find((entry) => entry.id === nextId)
    if (!actor) continue
    while (!actor.done && !actor.blockedOn) {
      const instr = code(actor)[actor.pc]
      if (instr.op === 'pause') break
      if (instr.op === 'end') {
        actor.done = true
        world.log.push(`${actor.id} leaves.`)
        break
      }
      const doWait = (sem: Sem) => {
        const s = world.sems[sem]
        s.value -= 1
        if (s.value < 0) {
          s.queue.push(actor.id)
          actor.blockedOn = sem
          world.log.push(`${actor.id}: wait(${sem}) → blocked.`)
          return false
        }
        return true
      }
      const doSignal = (sem: Sem) => {
        const s = world.sems[sem]
        s.value += 1
        if (s.value <= 0 && s.queue.length) {
          const wokenId = s.queue.shift()!
          const woken = world.actors.find((entry) => entry.id === wokenId)!
          woken.blockedOn = null
          woken.pc += 1
          world.log.push(`${actor.id}: signal(${sem}) → wakes ${wokenId}.`)
          ready.push(wokenId)
        }
      }
      if (instr.op === 'wait') {
        if (!doWait(instr.sem)) break
      } else if (instr.op === 'signal') doSignal(instr.sem)
      else if (instr.op === 'inc') world.readCount += 1
      else if (instr.op === 'dec') world.readCount -= 1
      else if (instr.op === 'waitIfFirst') {
        if (world.readCount === 1) {
          world.log.push(`${actor.id} is the first reader → wait(rw_mutex).`)
          if (!doWait('rw_mutex')) break
        }
      } else if (instr.op === 'signalIfLast') {
        if (world.readCount === 0) {
          world.log.push(`${actor.id} is the last reader → signal(rw_mutex).`)
          doSignal('rw_mutex')
        }
      }
      actor.pc += 1
    }
  }
}

function status(actor: Actor): string {
  if (actor.done) return 'left'
  if (actor.blockedOn) return `blocked on ${actor.blockedOn}`
  const instr = code(actor)[actor.pc]
  return instr.op === 'pause' ? instr.label : '…'
}

export function ReadersWritersVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [world, setWorld] = useState<World>(empty)

  const update = (fn: (draft: World) => void) =>
    setWorld((current) => {
      const draft = clone(current)
      fn(draft)
      draft.log = draft.log.slice(-6)
      return draft
    })

  const arrive = (draft: World, kind: 'reader' | 'writer') => {
    const id = kind === 'reader' ? `R${draft.nextReader++}` : `W${draft.nextWriter++}`
    draft.actors.push({ id, kind, pc: 0, blockedOn: null, done: false })
    draft.log.push(`${id} arrives.`)
    run(draft, id)
  }

  const finish = (id: string) =>
    update((draft) => {
      const actor = draft.actors.find((entry) => entry.id === id)!
      actor.pc += 1
      run(draft, id)
    })

  const loadPreset = (which: 'writer-blocks-readers' | 'readers-block-writer') =>
    setWorld(() => {
      const draft = empty()
      if (which === 'writer-blocks-readers') {
        arrive(draft, 'writer')
        arrive(draft, 'reader')
        arrive(draft, 'reader')
        arrive(draft, 'reader')
      } else {
        arrive(draft, 'reader')
        arrive(draft, 'reader')
        arrive(draft, 'writer')
      }
      draft.log = draft.log.slice(-6)
      return draft
    })

  const visible = world.actors.filter((actor) => !actor.done)
  const blockedRw = visible.filter((actor) => actor.blockedOn === 'rw_mutex')
  const blockedMutex = visible.filter((actor) => actor.blockedOn === 'mutex')
  const readingNow = visible.filter((actor) => !actor.blockedOn && actor.kind === 'reader')
  const writingNow = visible.filter((actor) => !actor.blockedOn && actor.kind === 'writer')

  const explain: LText | null = (() => {
    if (blockedRw.some((actor) => actor.kind === 'reader') && blockedMutex.length) {
      const firstReader = blockedRw.find((a) => a.kind === 'reader')!.id
      return {
        en: `The first reader (\`${firstReader}\`) is blocked on **\`rw_mutex\`** while still holding **\`mutex\`**, so the remaining readers (${blockedMutex.map((a) => `\`${a.id}\``).join(', ')}) queue on **\`mutex\`**.`,
        ar: `أول reader (\`${firstReader}\`) متوقف على **\`rw_mutex\`** وهو ما زال ماسكًا **\`mutex\`**، ولذلك يقف باقي القراء (${blockedMutex.map((a) => `\`${a.id}\``).join(' و ')}) في طابور **\`mutex\`**.`,
      }
    }
    if (blockedRw.some((actor) => actor.kind === 'writer') && world.readCount > 0) {
      const writers = blockedRw.filter((a) => a.kind === 'writer')
      return {
        en: `${writers.map((a) => `\`${a.id}\``).join(', ')} waits on **\`rw_mutex\`** until \`read_count\` drops to \`0\`. New readers still enter immediately — continuous reader arrivals can cause **writer starvation**.`,
        ar: `الكاتب ${writers.map((a) => `\`${a.id}\``).join(' و ')} ينتظر على **\`rw_mutex\`** حتى يهبط \`read_count\` إلى \`0\`. القراء الجدد يدخلون فورًا، مما قد يسبب **starvation** للكاتب.`,
      }
    }
    if (blockedRw.length > 0 || blockedMutex.length > 0) {
      const rwListEn = blockedRw.length ? `${blockedRw.map((a) => a.id).join(', ')} on rw_mutex` : ''
      const mListEn = blockedMutex.length ? `${blockedMutex.map((a) => a.id).join(', ')} on mutex` : ''
      const rwListAr = blockedRw.length ? `${blockedRw.map((a) => `\`${a.id}\``).join(' و ')} على \`rw_mutex\`` : ''
      const mListAr = blockedMutex.length ? `${blockedMutex.map((a) => `\`${a.id}\``).join(' و ')} على \`mutex\`` : ''
      return {
        en: `Blocked queues: ${[rwListEn, mListEn].filter(Boolean).join(' · ')}. Finish the active process to release its semaphore.`,
        ar: `طوابير الانتظار: ${[rwListAr, mListAr].filter(Boolean).join(' · ')}. أنهِ العملية النشطة لتحرير الـ semaphore.`,
      }
    }
    if (readingNow.length > 0 || writingNow.length > 0) {
      return {
        en: writingNow.length
          ? `${writingNow.map((a) => `\`${a.id}\``).join(', ')} holds \`rw_mutex\` exclusively — no other reader or writer can enter.`
          : `${readingNow.map((a) => `\`${a.id}\``).join(', ')} reading concurrently (\`read_count = ${world.readCount}\`). The first reader locked \`rw_mutex\`; additional readers enter without waiting.`,
        ar: writingNow.length
          ? `${writingNow.map((a) => `\`${a.id}\``).join(' و ')} يمسك \`rw_mutex\` حصريًا — لا يُسمح لأي قارئ أو كاتب آخر بالدخول.`
          : `${readingNow.map((a) => `\`${a.id}\``).join(' و ')} يقرأون بالتوازي (\`read_count = ${world.readCount}\`). أول قارئ أغلق \`rw_mutex\` والبقية دخلوا دون انتظار.`,
      }
    }
    return null
  })()

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Add readers and writers, or load a blocking scenario to trace `rw_mutex`, `mutex`, and `read_count`.',
          ar: 'أضف قراءً وكتّابًا، أو جرّب سيناريو جاهزًا لمتابعة `rw_mutex` و `mutex` و `read_count`.',
        }
      }
    >
      <div className="flex flex-wrap gap-2" dir="ltr">
        <button type="button" className="btn btn-primary btn-sm inline-flex items-center gap-1.5" onClick={() => update((draft) => arrive(draft, 'reader'))}>
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reader arrives</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">دخول قارئ</span>
            </>
          ) : null}
        </button>
        <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={() => update((draft) => arrive(draft, 'writer'))}>
          <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Writer arrives</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">دخول كاتب</span>
            </>
          ) : null}
        </button>
        <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => loadPreset('writer-blocks-readers')}>
          <span>Writer + 3 Readers</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">كاتب + 3 قراء</span>
            </>
          ) : null}
        </button>
        <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => loadPreset('readers-block-writer')}>
          <span>2 Readers + Writer</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">قارئان + كاتب</span>
            </>
          ) : null}
        </button>
        <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => setWorld(empty())}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">إعادة</span>
            </>
          ) : null}
        </button>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3" dir="ltr">
        {(['rw_mutex', 'mutex'] as Sem[]).map((sem) => (
          <div key={sem} className="rounded-xl border border-violet-neon/60 bg-ink-850 p-3">
            <p className="font-mono text-[0.68rem] font-bold text-violet-neon">{sem}</p>
            <p className="mt-1 font-display text-[1.6rem] font-bold leading-none text-mist-50">{world.sems[sem].value}</p>
            <p className="mt-1.5 font-mono text-[0.72rem] text-mist-400">
              queue: {world.sems[sem].queue.length ? world.sems[sem].queue.join(' → ') : 'empty'}
            </p>
          </div>
        ))}
        <div className="rounded-xl border border-amber-neon/60 bg-ink-850 p-3">
          <p className="font-mono text-[0.68rem] font-bold text-amber-neon">read_count</p>
          <p className="mt-1 font-display text-[1.6rem] font-bold leading-none text-mist-50">{world.readCount}</p>
          <p className="mt-1.5 font-mono text-[0.72rem] text-mist-400">guarded by mutex</p>
        </div>
      </div>

      <div className="mt-3 grid min-h-[5.5rem] grid-cols-2 gap-2 sm:grid-cols-4" dir="ltr">
        {visible.length === 0 ? (
          <div className="col-span-full self-center text-center">
            <BilingualProse
              text={{
                en: 'No active processes yet — add a reader or a writer, or load one of the scenarios above.',
                ar: 'لا توجد عمليات نشطة الآن — أضف قارئًا أو كاتبًا، أو اختر أحد السيناريوهات الجاهزة أعلاه.',
              }}
              className="text-[0.86rem] text-mist-400"
            />
          </div>
        ) : (
          visible.map((actor) => {
            const s = status(actor)
            const paused = s === 'reading' || s === 'writing'
            return (
              <div
                key={actor.id}
                className={cn(
                  'flex flex-col gap-1.5 rounded-xl border bg-ink-850 p-2.5',
                  actor.blockedOn ? 'border-rose-neon/70' : actor.kind === 'reader' ? 'border-teal-neon/70' : 'border-cyan-neon/70',
                )}
              >
                <span className={cn('font-display text-[1rem] font-semibold', actor.kind === 'reader' ? 'text-teal-neon' : 'text-cyan-neon')}>
                  {actor.id} · {actor.kind}
                </span>
                <span className={cn('font-mono text-[0.74rem]', actor.blockedOn ? 'font-semibold text-rose-neon' : 'text-mist-200')}>{s}</span>
                {paused ? (
                  <button
                    type="button"
                    className="rounded-lg border border-line bg-ink-900 px-2 py-1 font-mono text-[0.72rem] font-semibold text-mist-100 hover:border-cyan-neon"
                    onClick={() => finish(actor.id)}
                  >
                    finish {s}
                  </button>
                ) : null}
              </div>
            )
          })
        )}
      </div>

      {explain ? (
        <div className="mt-3 rounded-xl border border-amber-neon/60 bg-amber-neon/10 p-3.5" aria-live="polite">
          <BilingualProse text={explain} className="text-[0.92rem]" />
        </div>
      ) : null}
      {world.log.length ? (
        <ol className="mt-3 space-y-0.5 rounded-xl border border-line bg-ink-900 p-3 font-mono text-[0.74rem] text-mist-300" dir="ltr">
          {world.log.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ol>
      ) : null}
    </VisualFrame>
  )
}
