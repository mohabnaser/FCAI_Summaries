import type { Tone } from '../../types'
import { Arrow, Box, Label, Svg } from './kit'

type P = [number, number]

/** Three connector kinds shown under each case-study container diagram. */
function ConnectorLegend({ y }: { y: number }) {
  const items: Array<{ x: number; label: string; tone?: Tone; dashed?: boolean }> = [
    { x: 40, label: 'sync request / response (Client-Server)' },
    { x: 340, label: 'async events via the bus (Messaging)', tone: 'amber', dashed: true },
    { x: 630, label: 'stream / push', tone: 'violet' },
  ]
  return (
    <g>
      {items.map((item) => (
        <g key={item.label}>
          <Arrow points={[[item.x, y], [item.x + 34, y]]} tone={item.tone} dashed={item.dashed} />
          <Label x={item.x + 42} y={y + 4} anchor="start" size={11}>
            {item.label}
          </Label>
        </g>
      ))}
    </g>
  )
}

/** Training case · QuickBite food delivery: three apps, BFF gateway, services, order-event bus and the courier-location pipeline. */
export function FoodDiagram() {
  const services: Array<{ x: number; title: string; line: string; tone: Tone }> = [
    { x: 40, title: 'Catalog & Search', line: 'cached menus · geo', tone: 'blue' },
    { x: 207, title: 'Orders', line: 'state machine', tone: 'violet' },
    { x: 374, title: 'Payments', line: 'idempotent · ledger', tone: 'rose' },
    { x: 541, title: 'Dispatch', line: 'match courier', tone: 'lime' },
    { x: 708, title: 'Notifications', line: 'push · SMS', tone: 'amber' },
  ]
  const centre = (x: number) => x + 75
  const stages = ['Track push', 'ETA model', 'Map-match', 'GPS ingest']
  return (
    <Svg
      width={900}
      height={480}
      label="QuickBite containers. Customer app, restaurant tablet and courier app call an API gateway with backends-for-frontend using synchronous requests. The gateway calls Catalog and Search, Orders, Payments and Dispatch. Orders and Payments publish order events to a pub/sub bus; Dispatch and Notifications subscribe. Courier GPS points stream into a pipe-and-filter pipeline: GPS ingest, map-match, ETA model, track push, which pushes positions to the customer app."
    >
      <Box x={40} y={20} w={220} h={54} tone="blue" title="Customer app" lines={['browse · order · track']} titleSize={13} />
      <Box x={340} y={20} w={220} h={54} tone="teal" title="Restaurant tablet" lines={['accept · prep status']} titleSize={13} />
      <Box x={640} y={20} w={220} h={54} tone="lime" title="Courier app" lines={['jobs · GPS every 4 s']} titleSize={13} />
      {[150, 450, 750].map((x) => (
        <Arrow key={x} points={[[x, 74], [x, 108]]} both />
      ))}
      <Box x={40} y={110} w={820} h={40} tone="teal" title="API Gateway · one BFF per app · auth · rate limits" titleSize={13} />
      {services.slice(0, 4).map((s) => (
        <Arrow key={s.title} points={[[centre(s.x), 150], [centre(s.x), 188]]} />
      ))}
      {services.map((s) => (
        <Box key={s.title} x={s.x} y={190} w={150} h={62} tone={s.tone} title={s.title} lines={[s.line]} titleSize={13} />
      ))}
      <Box x={40} y={292} w={820} h={36} tone="amber" title="Event bus · order topics, partitioned by order ID" titleSize={12.5} />
      <Arrow points={[[centre(207), 252], [centre(207), 290]]} tone="amber" dashed />
      <Arrow points={[[centre(374), 252], [centre(374), 290]]} tone="amber" dashed />
      <Arrow points={[[centre(541), 292], [centre(541), 254]]} tone="amber" dashed />
      <Arrow points={[[centre(708), 292], [centre(708), 254]]} tone="amber" dashed />
      <Label x={450} y={360} size={11} weight={700} tone="violet">
        Pipe-and-Filter · courier-location stream (flows right → left)
      </Label>
      {stages.map((name, i) => (
        <Box key={name} x={40 + i * 210} y={375} w={190} h={50} tone="violet" title={name} titleSize={13} />
      ))}
      {[0, 1, 2].map((i) => (
        <Arrow key={i} points={[[40 + (i + 1) * 210, 400], [232 + i * 210, 400]]} tone="violet" />
      ))}
      {/* courier GPS lane down the right edge into the ingest filter */}
      <Arrow points={[[860, 47], [884, 47], [884, 400], [862, 400]] as P[]} tone="violet" />
      {/* pushed positions back up the left edge to the customer app */}
      <Arrow points={[[40, 400], [18, 400], [18, 47], [38, 47]] as P[]} tone="violet" />
      <ConnectorLegend y={458} />
    </Svg>
  )
}

/** Training case · ExamHall online exams: pre-loaded bundles from a CDN, gateway, session/answer/integrity/results services, the answer-event bus and the grading pipeline. */
export function ExamDiagram() {
  const services: Array<{ x: number; title: string; line: string; tone: Tone }> = [
    { x: 40, title: 'Exam Session', line: 'start · key · server time', tone: 'blue' },
    { x: 250, title: 'Answer Service', line: 'idempotent append', tone: 'violet' },
    { x: 460, title: 'Integrity', line: 'shuffle · signals', tone: 'rose' },
    { x: 670, title: 'Results', line: 'relational · audited', tone: 'lime' },
  ]
  const centre = (x: number) => x + 95
  const stages = ['Auto-grade MCQ', 'Similarity check', 'Manual review', 'Publish']
  return (
    <Svg
      width={900}
      height={480}
      label="ExamHall containers. The student browser app pre-loads an encrypted exam bundle from a CDN before the exam and keeps a local answer journal. The student app and the staff portal call an API gateway with admission control. The gateway calls Exam Session, Answer Service, Integrity and Results. Exam Session and Answer Service publish events to a bus; Integrity subscribes, and at the end the bus feeds a grading pipeline: auto-grade, similarity check, manual review and publish, which writes final grades into Results."
    >
      <Box x={40} y={20} w={300} h={54} tone="blue" title="Student exam app" lines={['encrypted bundle · answer journal']} titleSize={13} />
      <Box x={380} y={20} w={170} h={54} tone="teal" title="CDN" lines={['bundles, pre-loaded']} titleSize={13} />
      <Box x={590} y={20} w={270} h={54} tone="lime" title="Staff portal" lines={['author · monitor · grade']} titleSize={13} />
      <Arrow points={[[340, 47], [378, 47]]} tone="violet" both />
      <Label x={360} y={92} size={10.5}>pre-load</Label>
      <Arrow points={[[190, 74], [190, 108]]} both />
      <Arrow points={[[725, 74], [725, 108]]} both />
      <Box x={40} y={110} w={820} h={40} tone="teal" title="API Gateway · SSO · admission control · waiting-room push" titleSize={13} />
      {services.map((s) => (
        <Arrow key={s.title} points={[[centre(s.x), 150], [centre(s.x), 188]]} />
      ))}
      {services.map((s) => (
        <Box key={s.title} x={s.x} y={190} w={190} h={62} tone={s.tone} title={s.title} lines={[s.line]} titleSize={13} />
      ))}
      <Box x={40} y={292} w={820} h={36} tone="amber" title="Event bus · answer.saved · exam.submitted · integrity.signal" titleSize={12.5} />
      <Arrow points={[[centre(40), 252], [centre(40), 290]]} tone="amber" dashed />
      <Arrow points={[[centre(250), 252], [centre(250), 290]]} tone="amber" dashed />
      <Arrow points={[[centre(460), 292], [centre(460), 254]]} tone="amber" dashed />
      <Label x={450} y={360} size={11} weight={700} tone="violet">
        Pipe-and-Filter · grading pipeline (durable queues between stages)
      </Label>
      <Arrow points={[[centre(40) - 40, 328], [centre(40) - 40, 373]]} tone="amber" dashed />
      {stages.map((name, i) => (
        <Box key={name} x={40 + i * 210} y={375} w={190} h={50} tone="violet" title={name} titleSize={13} />
      ))}
      {[0, 1, 2].map((i) => (
        <Arrow key={i} points={[[230 + i * 210, 400], [248 + i * 210, 400]]} tone="violet" />
      ))}
      {/* published grades go up the right edge into Results */}
      <Arrow points={[[860, 400], [884, 400], [884, 221], [862, 221]] as P[]} tone="violet" />
      <ConnectorLegend y={458} />
    </Svg>
  )
}
