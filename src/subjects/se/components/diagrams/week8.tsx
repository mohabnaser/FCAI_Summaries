import type { ReactNode } from 'react'
import type { Tone } from '../../types'
import { Arrow, Box, Label, Svg } from './kit'

type Point = [number, number]

/** Week 8 · The eight multi-agent shapes as thumbnails, coloured by who is in control. */
export function AgentGalleryDiagram() {
  const node = (x: number, y: number, tone: Tone, w = 34, solid = false) => <Box key={`${x}-${y}`} x={x - w / 2} y={y - 8} w={w} h={16} rx={4} tone={tone} solid={solid} />
  const line = (...points: Point[]) => <Arrow key={points.join('|')} points={points} head={false} width={1.5} />
  const shapes: Array<{ name: string; tone: Tone; art: ReactNode[] }> = [
    { name: 'Supervisor–worker', tone: 'blue', art: [line([100, 30], [50, 80]), line([100, 30], [100, 80]), line([100, 30], [150, 80]), node(100, 30, 'blue', 40, true), node(50, 80, 'blue'), node(100, 80, 'blue'), node(150, 80, 'blue')] },
    { name: 'Hierarchical', tone: 'blue', art: [line([100, 24], [60, 56]), line([100, 24], [140, 56]), line([60, 56], [38, 90]), line([60, 56], [80, 90]), line([140, 56], [120, 90]), line([140, 56], [162, 90]), node(100, 24, 'blue', 40, true), node(60, 56, 'blue', 34, true), node(140, 56, 'blue', 34, true), node(38, 90, 'blue', 30), node(80, 90, 'blue', 30), node(120, 90, 'blue', 30), node(162, 90, 'blue', 30)] },
    { name: 'Pipeline / DAG', tone: 'blue', art: [line([28, 56], [172, 56]), node(32, 56, 'blue'), node(78, 56, 'blue'), node(124, 56, 'blue'), node(170, 56, 'blue')] },
    { name: 'Market', tone: 'blue', art: [line([100, 30], [50, 80]), line([100, 30], [100, 80]), line([100, 30], [150, 80]), node(100, 30, 'blue', 90, true), node(50, 80, 'blue'), node(100, 80, 'lime'), node(150, 80, 'blue')] },
    { name: 'Blackboard', tone: 'amber', art: [line([50, 30], [50, 80]), line([100, 30], [100, 80]), line([150, 30], [150, 80]), node(100, 30, 'amber', 140, true), node(50, 80, 'amber'), node(100, 80, 'amber'), node(150, 80, 'amber')] },
    { name: 'Committee', tone: 'amber', art: [line([100, 24], [55, 56], [100, 90]), line([100, 24], [145, 56], [100, 90]), node(100, 24, 'amber'), node(55, 56, 'amber'), node(145, 56, 'amber'), node(100, 90, 'amber', 40, true)] },
    { name: 'Swarm', tone: 'amber', art: [line([55, 32], [145, 32], [145, 82], [55, 82], [55, 32]), line([55, 32], [145, 82]), line([145, 32], [55, 82]), node(55, 32, 'amber'), node(145, 32, 'amber'), node(55, 82, 'amber'), node(145, 82, 'amber')] },
    { name: 'Dynamic topology', tone: 'violet', art: [line([48, 56], [95, 56]), <Arrow key="up" points={[[95, 56], [140, 30]]} head={false} width={1.5} dashed />, <Arrow key="down" points={[[95, 56], [140, 82]]} head={false} width={1.5} dashed />, node(60, 56, 'violet', 44, true), <Box key="n1" x={130} y={22} w={44} h={16} rx={4} tone="violet" dashed />, <Box key="n2" x={130} y={74} w={44} h={16} rx={4} tone="violet" dashed />] },
  ]
  return (
    <Svg width={900} height={352} label="Eight multi-agent architectures. Centralized: supervisor–worker, hierarchical, pipeline and market. Decentralized: blackboard, committee and swarm. Hybrid: dynamic topology.">
      {shapes.map((shape, i) => {
        const x = 20 + (i % 4) * 218
        const y = 34 + Math.floor(i / 4) * 166
        return (
          <g key={shape.name} transform={`translate(${x} ${y})`} data-tone={shape.tone}>
            <rect x={0} y={0} width={204} height={144} rx={12} fill="none" className="svg-line" strokeWidth={1.3} />
            {shape.art}
            <text x={102} y={128} textAnchor="middle" fontSize={12.5} fontWeight={700} className="svg-tone-text">{shape.name}</text>
          </g>
        )
      })}
      <Label x={20} y={22} anchor="start" tone="blue" weight={700}>Centralized: one place decides</Label>
      <Label x={20} y={192} anchor="start" tone="amber" weight={700}>Decentralized: no central planner</Label>
      <Label x={878} y={192} anchor="end" tone="violet" weight={700}>Hybrid: rewired at runtime</Label>
    </Svg>
  )
}

/** Week 8 · Supervisor–worker, and the same idea applied recursively. */
export function SupervisorDiagram() {
  return (
    <Svg width={940} height={330} label="Left: a supervisor delegates to a researcher, a coder and a reviewer and reads every result. Right: a feature manager supervises a backend lead and a frontend lead, who supervise API, Database, UI and end-to-end test agents.">
      <Label x={200} y={24} tone="blue" size={14} weight={700}>Supervisor–worker</Label>
      <Box x={125} y={44} w={150} h={54} tone="rose" solid title="Supervisor" lines={['plans · integrates']} />
      {['Researcher', 'Coder', 'Reviewer'].map((name, i) => {
        const x = 16 + i * 128
        return (
          <g key={name}>
            <Arrow points={[[170 + i * 30, 98], [x + 56, 198]]} both tone="blue" width={1.7} />
            <Box x={x} y={200} w={112} h={54} tone="blue" title={name} titleSize={13} lines={['sees its subtask']} />
          </g>
        )
      })}
      <Label x={200} y={284} size={12}>every result flows back up, so</Label>
      <Label x={200} y={302} tone="rose" weight={700}>the supervisor’s context grows fastest</Label>

      <line x1={416} y1={20} x2={416} y2={312} className="svg-line" strokeDasharray="6 6" strokeWidth={1.5} />

      <Label x={680} y={24} tone="violet" size={14} weight={700}>Hierarchical: supervisors of supervisors</Label>
      <Box x={600} y={44} w={160} h={40} tone="rose" solid title="Feature manager" titleSize={13} />
      {[
        { x: 480, name: 'Backend lead', kids: ['API', 'Database'] },
        { x: 740, name: 'Frontend lead', kids: ['UI', 'E2E tests'] },
      ].map((lead, i) => (
        <g key={lead.name}>
          <Arrow points={[[650 + i * 60, 84], [lead.x + 70, 128]]} both tone="violet" width={1.7} />
          <Box x={lead.x} y={130} w={140} h={42} tone="violet" title={lead.name} titleSize={13} />
          {lead.kids.map((kid, k) => (
            <g key={kid}>
              <Arrow points={[[lead.x + 45 + k * 50, 172], [lead.x + 10 + k * 120, 212]]} both tone="blue" width={1.7} />
              <Box x={lead.x - 45 + k * 120} y={214} w={110} h={40} tone="blue" title={kid} titleSize={13} />
            </g>
          ))}
        </g>
      ))}
      <Label x={680} y={284} size={12}>messages travel parent ↔ child only;</Label>
      <Label x={680} y={302} tone="violet" weight={700}>some context is lost at every boundary</Label>
    </Svg>
  )
}

/** Week 8 · Invoice pipeline with the one retry edge. */
export function AgentPipelineDiagram() {
  const stages: Array<{ name: string; out: string; tone: Tone }> = [
    { name: 'OCR', out: 'text', tone: 'blue' },
    { name: 'Extract fields', out: 'Invoice', tone: 'teal' },
    { name: 'Match to PO', out: 'Match', tone: 'violet' },
    { name: 'Approve', out: 'Decision', tone: 'amber' },
    { name: 'Post to ledger', out: '', tone: 'lime' },
  ]
  return (
    <Svg width={900} height={206} label="Invoice pipeline: OCR, extract fields, match to purchase order, approve, post to ledger. A retry edge goes from Approve back to OCR.">
      {stages.map((stage, i) => {
        const x = 16 + i * 178
        return (
          <g key={stage.name}>
            <Box x={x} y={46} w={130} h={52} tone={stage.tone} title={stage.name} titleSize={13} />
            {stage.out ? (
              <g>
                <Arrow points={[[x + 130, 72], [x + 176, 72]]} />
                <Label x={x + 153} y={36} mono size={10.5}>{stage.out}</Label>
              </g>
            ) : null}
          </g>
        )
      })}
      <Label x={450} y={16} size={12}>a typed contract on every arrow, so a failure points at one stage</Label>
      <Arrow points={[[615, 98], [615, 150], [81, 150], [81, 102]]} tone="rose" dashed />
      <Label x={348} y={142} tone="rose" weight={700}>retry: “the scan is unreadable”</Label>
      <Label x={450} y={186} size={12}>One retry edge beats one more agent.</Label>
    </Svg>
  )
}

/** Week 8 · A GPU job auction: the cheapest bid that meets the deadline wins. */
export function AuctionDiagram() {
  const bids: Array<{ name: string; price: string; eta: string; verdict: string; tone: Tone }> = [
    { name: 'T4 node', price: '$0.05', eta: 'ETA 10 s', verdict: 'cheapest, but misses 5 s', tone: 'rose' },
    { name: 'A100 node', price: '$0.20', eta: 'ETA 3 s', verdict: 'wins: cheapest under 5 s', tone: 'teal' },
    { name: 'H100 node', price: '$0.40', eta: 'ETA 1 s', verdict: 'fast enough, costs more', tone: 'blue' },
  ]
  return (
    <Svg width={820} height={290} label="An auctioneer announces a training job with a deadline of under 5 seconds. T4 bids 5 cents and 10 seconds, A100 bids 20 cents and 3 seconds, H100 bids 40 cents and 1 second. The A100 wins.">
      <Box x={230} y={14} w={360} h={60} tone="violet" solid title="“Who can run this training job?”" lines={['rule: cheapest bid under 5 s wins']} />
      {bids.map((bid, i) => {
        const x = 30 + i * 265
        return (
          <g key={bid.name}>
            <Arrow points={[[330 + i * 80, 74], [x + 105, 142]]} both tone={bid.tone} />
            <Box x={x} y={144} w={230} h={68} tone={bid.tone} title={bid.name} lines={[`${bid.price} · ${bid.eta}`]} />
            <Label x={x + 115} y={236} tone={bid.tone} weight={700}>{bid.verdict}</Label>
          </g>
        )
      })}
      <Label x={410} y={274} size={12}>Down: the announcement is broadcast. Up: each agent sends a bid it wrote about itself.</Label>
    </Svg>
  )
}

/** Week 8 · Blackboard on the left, committee on the right. */
export function SharedStateDiagram() {
  return (
    <Svg width={920} height={300} label="Left: a Git repository holds the task list, commits and history; a feature agent, a refactor agent and a test agent read and write it. Right: two independent graders score the same essay and a judge resolves the disagreement.">
      <Label x={230} y={24} tone="teal" size={14} weight={700}>Blackboard: agents sharing a Git repo</Label>
      <Box x={60} y={42} w={340} h={62} tone="teal" solid title="Git repository" lines={['task list · commits · history']} />
      {['Feature agent', 'Refactor agent', 'Test agent'].map((name, i) => (
        <g key={name}>
          <Arrow points={[[90 + i * 140, 106], [90 + i * 140, 170]]} both tone="teal" />
          <Box x={28 + i * 140} y={172} w={126} h={46} tone="blue" title={name} titleSize={12.5} />
        </g>
      ))}
      <Label x={230} y={252} size={12}>no agent messages another agent;</Label>
      <Label x={230} y={270} tone="teal" weight={700}>they read and write the workspace</Label>

      <line x1={468} y1={20} x2={468} y2={284} className="svg-line" strokeDasharray="6 6" strokeWidth={1.5} />

      <Label x={690} y={24} tone="amber" size={14} weight={700}>Committee: grading an essay</Label>
      <Box x={500} y={42} w={170} h={62} tone="blue" title="Grader A" lines={['proposes a grade']} />
      <Box x={720} y={42} w={170} h={62} tone="violet" title="Grader B" lines={['proposes a grade']} />
      <Arrow points={[[672, 73], [718, 73]]} both />
      <Label x={695} y={122} size={11}>discuss</Label>
      <Arrow points={[[585, 104], [650, 170]]} tone="blue" />
      <Arrow points={[[805, 104], [740, 170]]} tone="violet" />
      <Box x={610} y={172} w={170} h={46} tone="amber" solid title="Judge" />
      <Label x={695} y={252} size={12}>same model + same context in both graders</Label>
      <Label x={695} y={270} tone="rose" weight={700}>= same blind spot, and false agreement</Label>
    </Svg>
  )
}

/** Week 8 · Why all-to-all talk does not scale: links grow with the square of the agents. */
export function SwarmDiagram() {
  const ring = (cx: number, cy: number, r: number, n: number): Point[] =>
    Array.from({ length: n }, (_, i) => {
      const angle = (2 * Math.PI * i) / n - Math.PI / 2 + Math.PI / n
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)]
    })
  const groups = [
    { n: 4, cx: 160, tone: 'teal' as Tone },
    { n: 8, cx: 440, tone: 'amber' as Tone },
    { n: 16, cx: 720, tone: 'rose' as Tone },
  ]
  return (
    <Svg width={880} height={330} label="All-to-all links between agents: 4 agents have 6 links, 8 agents have 28 links and 16 agents have 120 links.">
      {groups.map((group) => {
        const points = ring(group.cx, 138, 104, group.n)
        return (
          <g key={group.n} data-tone={group.tone}>
            {points.flatMap((a, i) =>
              points.slice(i + 1).map((b, j) => <line key={`${i}-${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="svg-tone-stroke" strokeWidth={group.n > 8 ? 0.7 : 1.3} opacity={0.65} />),
            )}
            {points.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={group.n > 8 ? 8 : 12} className="svg-solid" />
            ))}
            <text x={group.cx} y={278} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-tone-text">{`${group.n} agents · ${(group.n * (group.n - 1)) / 2} links`}</text>
          </g>
        )
      })}
      <Label x={440} y={314} size={12}>links = n(n − 1) / 2, which is O(n²): double the agents, about four times the talking</Label>
    </Svg>
  )
}

/** Week 8 · Dynamic topology: the support bot grows only when a ticket escalates. */
export function DynamicTopologyDiagram() {
  return (
    <Svg width={860} height={230} label="Routine ticket: the support bot works alone. When a ticket escalates, a billing agent and a log agent are added under the support bot.">
      <Label x={130} y={28} tone="teal" size={13} weight={700}>Routine ticket</Label>
      <Box x={40} y={74} w={180} h={54} tone="teal" title="Support bot" lines={['one agent, cheap']} />
      <Arrow points={[[250, 101], [420, 101]]} tone="rose" width={3} />
      <Label x={335} y={88} tone="rose" weight={700}>ticket escalates</Label>
      <Label x={640} y={28} tone="violet" size={13} weight={700}>After escalation</Label>
      <Box x={550} y={44} w={180} h={46} tone="teal" title="Support bot" />
      <Arrow points={[[610, 90], [550, 138]]} both tone="violet" dashed />
      <Arrow points={[[670, 90], [730, 138]]} both tone="violet" dashed />
      <Box x={450} y={140} w={180} h={46} tone="amber" dashed title="Billing agent" />
      <Box x={650} y={140} w={180} h={46} tone="blue" dashed title="Log agent" />
      <Label x={430} y={218} size={12}>The team’s shape depends on the ticket, so two runs of the same bot can look different.</Label>
    </Svg>
  )
}

/** Week 8 · A realistic hybrid: hierarchy, a dynamic DAG and shared memory in one system. */
export function HybridAgentsDiagram() {
  return (
    <Svg width={860} height={470} label="A supervisor sits above a planner agent, which builds a dynamic task DAG. A coder, a researcher and a tester run tasks and share work through Git. A reviewer checks the result and sends it back to the planner if a re-plan is needed.">
      <Box x={310} y={14} w={200} h={42} tone="rose" solid title="Supervisor" />
      <Arrow points={[[410, 56], [410, 82]]} />
      <Box x={310} y={84} w={200} h={42} tone="violet" title="Planner agent" />
      <Arrow points={[[410, 126], [410, 152]]} />
      <Box x={290} y={154} w={240} h={46} tone="amber" title="Dynamic task DAG" />
      {['Coder', 'Researcher', 'Tester'].map((name, i) => (
        <g key={name}>
          <Arrow points={[[350 + i * 60, 200], [220 + i * 190, 236]]} />
          <Box x={145 + i * 190} y={238} w={150} h={42} tone="blue" title={name} titleSize={13} />
          <Arrow points={[[220 + i * 190, 280], [350 + i * 60, 318]]} both />
        </g>
      ))}
      <Box x={290} y={320} w={240} h={46} tone="teal" solid title="Shared Git" />
      <Arrow points={[[410, 366], [410, 392]]} />
      <Box x={310} y={394} w={200} h={42} tone="lime" title="Reviewer" />
      <Arrow points={[[510, 415], [736, 415], [736, 105], [512, 105]]} tone="rose" dashed />
      <Label x={746} y={256} anchor="start" tone="rose" weight={700}>re-plan</Label>
      <Label x={746} y={272} anchor="start" tone="rose" weight={700}>if needed</Label>
      <Label x={20} y={40} anchor="start" tone="rose" weight={700}>hierarchy</Label>
      <Label x={20} y={57} anchor="start" size={11}>supervisor → planner</Label>
      <Label x={20} y={176} anchor="start" tone="amber" weight={700}>pipeline / DAG</Label>
      <Label x={20} y={193} anchor="start" size={11}>tasks with dependencies</Label>
      <Label x={20} y={342} anchor="start" tone="teal" weight={700}>shared memory</Label>
      <Label x={20} y={359} anchor="start" size={11}>work meets in the repo</Label>
      <Label x={410} y={460} size={12}>Three architectures, each used for the part it is good at.</Label>
    </Svg>
  )
}

/** Week 8 · Three different failures that look identical to the caller. */
export function LostReplyDiagram() {
  const cases: Array<{ title: string; reach: number; back: number | null; b: string; tone: Tone; done: string }> = [
    { title: 'Request lost', reach: 0.5, back: null, b: 'never heard of it', tone: 'blue', done: '0 purchases' },
    { title: 'B crashed while working', reach: 1, back: null, b: 'maybe half done', tone: 'amber', done: '0 or 1 purchase' },
    { title: 'Reply lost', reach: 1, back: 0.5, b: 'did it', tone: 'rose', done: '1 purchase already' },
  ]
  return (
    <Svg width={930} height={290} label="Agent A asks Agent B to purchase 8 GPU instances and times out. Three causes look the same to A: the request was lost, B crashed while working, or B finished and the reply was lost.">
      {cases.map((item, i) => {
        const x = 14 + i * 306
        const from = x + 62
        const to = x + 228
        return (
          <g key={item.title} data-tone={item.tone}>
            <rect x={x} y={12} width={290} height={216} rx={14} fill="none" className="svg-line" strokeWidth={1.4} />
            <text x={x + 145} y={38} textAnchor="middle" fontSize={13.5} fontWeight={700} className="svg-tone-text">{item.title}</text>
            <Box x={x + 12} y={62} w={50} h={100} tone="blue" solid title="A" />
            <Box x={x + 228} y={62} w={50} h={100} tone={item.tone} title="B" dashed={item.title.includes('crashed')} />
            <Arrow points={[[from, 88], [from + (to - from) * item.reach, 88]]} tone="blue" />
            <text x={x + 145} y={78} textAnchor="middle" fontSize={11} className="svg-muted">buy 8 GPUs</text>
            {item.reach < 1 ? <text x={from + (to - from) * item.reach + 14} y={94} textAnchor="middle" fontSize={17} fontWeight={800} className="svg-tone-text">✗</text> : null}
            {item.back !== null ? (
              <g>
                <Arrow points={[[to, 136], [to - (to - from) * item.back, 136]]} tone="rose" dashed />
                <text x={to - (to - from) * item.back - 14} y={142} textAnchor="middle" fontSize={17} fontWeight={800} className="svg-tone-text">✗</text>
              </g>
            ) : null}
            <text x={x + 145} y={188} textAnchor="middle" fontSize={12} className="svg-muted">{`B: ${item.b}`}</text>
            <text x={x + 145} y={210} textAnchor="middle" fontSize={12.5} fontWeight={700} className="svg-tone-text">{item.done}</text>
          </g>
        )
      })}
      <Label x={465} y={258} size={13} weight={700}>What A sees in all three: a timeout.</Label>
      <Label x={465} y={278} size={12}>A cannot tell them apart, so a blind retry may buy 8 more.</Label>
    </Svg>
  )
}

/** Week 8 · The A2A conversation. */
export function A2ASequenceDiagram() {
  const steps: Array<{ text: string; note: string; back?: boolean }> = [
    { text: 'discover capabilities', note: 'read B’s agent card' },
    { text: 'send message, create task', note: 'the task gets an ID' },
    { text: 'progress updates', note: 'while it is working', back: true },
    { text: 'return artifact', note: 'the result', back: true },
  ]
  return (
    <Svg width={720} height={344} label="A2A sequence: Agent A discovers Agent B’s capabilities, sends a message that creates a task, receives progress updates and finally receives an artifact.">
      {[120, 600].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={58} x2={x} y2={326} className="svg-ink-stroke" strokeDasharray="4 5" strokeWidth={1.4} />
          <Box x={x - 90} y={16} w={180} h={44} tone={i ? 'teal' : 'blue'} solid={!i} title={i ? 'Agent B (server)' : 'Agent A (client)'} titleSize={13} />
        </g>
      ))}
      {steps.map((step, i) => {
        const y = 104 + i * 62
        return (
          <g key={step.text}>
            <Arrow points={step.back ? [[600, y], [124, y]] : [[120, y], [596, y]]} tone={step.back ? 'teal' : 'blue'} />
            <Label x={360} y={y - 9} tone={step.back ? 'teal' : 'blue'} weight={700} size={13}>{step.text}</Label>
            <Label x={360} y={y + 17} size={11}>{step.note}</Label>
          </g>
        )
      })}
    </Svg>
  )
}

/** Week 8 · The states an A2A task moves through. */
export function TaskLifecycleDiagram() {
  const ends: Array<{ name: string; tone: Tone }> = [
    { name: 'Completed', tone: 'teal' },
    { name: 'Failed', tone: 'rose' },
    { name: 'Rejected', tone: 'rose' },
    { name: 'Canceled', tone: 'rose' },
  ]
  return (
    <Svg width={900} height={326} label="A2A task lifecycle: Submitted goes to Working. Working can pause in Input required or Auth required and come back. It ends in Completed, Failed, Rejected or Canceled.">
      <Box x={20} y={126} w={140} h={50} tone="blue" title="Submitted" />
      <Arrow points={[[160, 151], [228, 151]]} />
      <Box x={230} y={126} w={140} h={50} tone="teal" solid title="Working" />
      <Box x={440} y={36} w={160} h={50} tone="amber" title="Input required" titleSize={13} />
      <Box x={440} y={216} w={160} h={50} tone="amber" title="Auth required" titleSize={13} />
      <Arrow points={[[330, 126], [438, 66]]} both tone="amber" />
      <Arrow points={[[330, 176], [438, 236]]} both tone="amber" />
      <Label x={520} y={24} tone="amber" weight={700}>“Which date?”</Label>
      <Label x={520} y={284} tone="amber" weight={700}>“Sign in first”</Label>
      <Arrow points={[[370, 151], [680, 151]]} head={false} />
      {ends.map((end, i) => {
        const y = 36 + i * 62
        return (
          <g key={end.name}>
            <Arrow points={[[680, 151], [680, y + 22], [728, y + 22]]} />
            <Box x={730} y={y} w={150} h={44} tone={end.tone} title={end.name} titleSize={13} />
          </g>
        )
      })}
      <Label x={230} y={312} size={12}>amber: paused, the task keeps its ID and resumes</Label>
      <Label x={805} y={312} size={12}>final states</Label>
    </Svg>
  )
}

/** Week 8 · A2A between agents, MCP between an agent and its tools. */
export function McpA2ADiagram() {
  const side = (x: number, name: string, tone: Tone, tools: string[]) => (
    <g>
      <Box x={x + 75} y={40} w={180} h={62} tone={tone} solid title={name} lines={['own model, own memory']} />
      {tools.map((tool, i) => (
        <g key={tool}>
          <Arrow points={[[x + 125 + i * 40, 102], [x + 50 + i * 115, 200]]} both tone="amber" />
          <Box x={x + i * 115} y={202} w={100} h={42} tone="amber" title={tool} titleSize={12.5} />
        </g>
      ))}
      <Label x={x + 262} y={146} anchor="start" tone="amber" weight={700}>MCP</Label>
    </g>
  )
  return (
    <Svg width={900} height={310} label="Two agents talk to each other with A2A. Each agent uses MCP to reach its own tools: the research agent uses a browser, GitHub and a filesystem; the finance agent uses a database, a price API and a spreadsheet.">
      {side(20, 'Research agent', 'blue', ['browser', 'GitHub', 'filesystem'])}
      {side(540, 'Finance agent', 'teal', ['database', 'price API', 'spreadsheet'])}
      <Arrow points={[[277, 71], [613, 71]]} both tone="violet" width={3} />
      <Label x={445} y={58} tone="violet" weight={700} size={15}>A2A</Label>
      <Label x={445} y={94} size={12}>agent ↔ agent: a long-running task</Label>
      <Label x={450} y={276} size={12}>agent ↔ capability: one tool call, one result</Label>
      <Label x={450} y={296} size={12}>The finance agent’s tools stay invisible to the research agent.</Label>
    </Svg>
  )
}
