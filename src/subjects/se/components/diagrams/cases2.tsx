import type { Tone } from '../../types'
import { Arrow, Box, Label, Svg } from './kit'

type P = [number, number]

function Line({ a, b, tone, dashed }: { a: P; b: P; tone?: Tone; dashed?: boolean }) {
  return (
    <g data-tone={tone}>
      <line
        x1={a[0]}
        y1={a[1]}
        x2={b[0]}
        y2={b[1]}
        className={tone ? 'svg-tone-stroke' : 'svg-ink-stroke'}
        strokeWidth={1.8}
        strokeDasharray={dashed ? '6 5' : undefined}
      />
    </g>
  )
}

function LegendItem({ x, y, tone, dashed, text }: { x: number; y: number; tone?: Tone; dashed?: boolean; text: string }) {
  return (
    <g>
      <Line a={[x, y]} b={[x + 34, y]} tone={tone} dashed={dashed} />
      <Label x={x + 42} y={y + 4} anchor="start" size={11.5}>
        {text}
      </Label>
    </g>
  )
}

/** Training case · MeetLoop container view: control path, media path and event path kept apart. */
export function VideoDiagram() {
  return (
    <Svg
      width={900}
      height={440}
      label="MeetLoop containers. Two clients talk to the API gateway and the signalling service over HTTPS and WebSocket. Media flows over RTP on UDP from each client to the SFU edge, or through a TURN relay when UDP is blocked; a one-to-one call can go directly between the two clients. Signalling looks up the room registry and publishes events on the event bus, which feeds call-quality analytics. The SFU feeds a recording pipeline that writes to regional storage."
    >
      {/* clients */}
      <Box x={20} y={60} w={150} h={100} tone="blue" title="Client A" lines={['layered app', 'WebRTC engine']} />
      <Box x={20} y={270} w={150} h={100} tone="blue" title="Client B" lines={['layered app', 'WebRTC engine']} />
      <Line a={[60, 160]} b={[60, 270]} tone="teal" dashed />
      <Label x={70} y={212} anchor="start" size={11} tone="teal" weight={700}>
        1:1 direct
      </Label>
      <Label x={70} y={227} anchor="start" size={11} tone="teal" weight={700}>
        (P2P)
      </Label>

      {/* control plane */}
      <Box x={250} y={20} w={170} h={56} tone="violet" title="API Gateway" lines={['auth · routing']} titleSize={13} />
      <Box x={480} y={20} w={170} h={56} tone="violet" title="Meeting service" lines={['meetings · host controls']} titleSize={13} />
      <Box x={710} y={20} w={170} h={56} tone="violet" title="Identity" lines={['accounts · SSO']} titleSize={13} />
      <Box x={250} y={110} w={170} h={56} tone="violet" title="Signalling" lines={['join · SDP · ICE']} titleSize={13} />
      <Box x={480} y={110} w={170} h={56} tone="violet" title="Room registry" lines={['meeting → SFU node']} titleSize={13} />

      {/* media plane */}
      <Box x={250} y={210} w={170} h={56} tone="teal" title="SFU edge" lines={['selective forwarding']} titleSize={13} />
      <Box x={250} y={310} w={170} h={56} tone="teal" title="TURN relay" lines={['UDP / TCP 443 fallback']} titleSize={13} />

      {/* events and data */}
      <Box x={480} y={210} w={170} h={56} tone="amber" title="Event bus" lines={['chat · roster · telemetry']} titleSize={13} />
      <Box x={710} y={210} w={170} h={56} tone="amber" title="Quality analytics" lines={['call-quality jobs']} titleSize={13} />
      <Box x={480} y={310} w={170} h={56} tone="lime" title="Recording pipeline" lines={['demux → mix → transcribe']} titleSize={13} />
      <Box x={710} y={310} w={170} h={56} tone="lime" title="Recording store" lines={['regional object store']} titleSize={13} />

      {/* control arrows */}
      <Arrow points={[[170, 85], [210, 85], [210, 48], [250, 48]]} />
      <Arrow points={[[170, 122], [250, 138]]} both />
      <Arrow points={[[420, 48], [480, 48]]} />
      <Arrow points={[[650, 48], [710, 48]]} />
      <Arrow points={[[420, 138], [480, 138]]} />
      <Arrow points={[[420, 118], [490, 76]]} />
      <Arrow points={[[335, 166], [335, 210]]} />

      {/* media arrows */}
      <Arrow points={[[170, 150], [250, 230]]} tone="teal" width={3} both />
      <Arrow points={[[170, 300], [250, 250]]} tone="teal" width={3} both />
      <Arrow points={[[170, 345], [250, 338]]} tone="teal" dashed both />
      <Arrow points={[[335, 310], [335, 266]]} tone="teal" dashed both />

      {/* events and recording */}
      <Arrow points={[[420, 155], [490, 210]]} tone="amber" dashed />
      <Arrow points={[[650, 238], [710, 238]]} tone="amber" dashed />
      <Arrow points={[[420, 252], [482, 318]]} tone="lime" />
      <Arrow points={[[650, 338], [710, 338]]} tone="lime" />

      {/* legend */}
      <LegendItem x={20} y={410} text="control: HTTPS / WebSocket" />
      <LegendItem x={250} y={410} tone="teal" text="media: RTP over UDP" />
      <LegendItem x={460} y={410} tone="amber" dashed text="events: pub/sub" />
      <LegendItem x={650} y={410} tone="lime" text="recording: queued filters" />
    </Svg>
  )
}

/** Training case · Mesh vs SFU vs MCU for a four-person call, with the stream counts. */
export function VideoTopologiesDiagram() {
  const panels: Array<{ cx: number; name: string; server?: string; tone: Tone; lines: string[] }> = [
    { cx: 150, name: 'Mesh (pure P2P)', tone: 'teal', lines: ['each uploads 3 · downloads 3', '12 streams, no server', 'upload grows with N − 1'] },
    { cx: 450, name: 'SFU (forwarding server)', server: 'SFU', tone: 'violet', lines: ['each uploads 1 · downloads 3', 'server: 4 in, 12 out', 'forwards, never decodes'] },
    { cx: 750, name: 'MCU (mixing server)', server: 'MCU', tone: 'amber', lines: ['each uploads 1 · downloads 1', 'server: decode 4, mix, encode', 'heavy CPU, extra delay'] },
  ]
  return (
    <Svg
      width={900}
      height={300}
      label="Three ways to connect four participants. Mesh: every participant connects to every other, uploading three streams and downloading three, twelve streams in total and no server. SFU: every participant uploads one stream to a forwarding server and downloads three; the server receives four and sends twelve without decoding. MCU: every participant uploads one and downloads one mixed stream; the server decodes four streams, mixes and re-encodes them."
    >
      {panels.map((panel) => {
        const { cx } = panel
        const corners: P[] = [
          [cx - 70, 72],
          [cx + 70, 72],
          [cx - 70, 192],
          [cx + 70, 192],
        ]
        const hub: P = [cx, 132]
        return (
          <g key={panel.name}>
            <Label x={cx} y={28} size={13} weight={700} tone={panel.tone}>
              {panel.name}
            </Label>
            {panel.server
              ? corners.map((c, i) => <Line key={i} a={c} b={hub} tone={panel.tone} />)
              : corners.flatMap((c, i) => corners.slice(i + 1).map((d, j) => <Line key={`${i}-${j}`} a={c} b={d} tone={panel.tone} />))}
            {panel.server ? <Box x={cx - 40} y={112} w={80} h={40} tone={panel.tone} solid title={panel.server} titleSize={13} /> : null}
            {corners.map((c, i) => (
              <Box key={i} x={c[0] - 17} y={c[1] - 17} w={34} h={34} rx={17} tone="blue" solid title={'ABCD'[i]} titleSize={13} />
            ))}
            {panel.lines.map((line, i) => (
              <Label key={line} x={cx} y={240 + i * 18} size={11.5} weight={i === 0 ? 700 : undefined}>
                {line}
              </Label>
            ))}
          </g>
        )
      })}
    </Svg>
  )
}

/** Training case · FleetLink: cloud release pipeline and control plane, CDN, telemetry bus, and the layered vehicle stack. */
export function OtaDiagram() {
  const filters = ['Intake', 'Scan & test', 'Delta build', 'Approve & sign', 'Origin store']
  return (
    <Svg
      width={900}
      height={470}
      label="FleetLink containers. In the cloud, a release pipeline of five filters linked by queues: intake, scan and test, delta build, approve and sign, origin store. The origin feeds the CDN. When a release is ready the campaign orchestrator plans waves, using the vehicle registry and audit log; the update director hands each vehicle its manifest. Vehicles pull manifests from the director over mutual TLS, download update bytes from the CDN with resumable range requests, and publish telemetry over MQTT to the telemetry bus, which feeds health analytics; analytics can halt a campaign. The vehicle runs a layered stack: apps, update agent, telemetry agent, operating system and ECU adapters with A/B images."
    >
      {/* zones */}
      <rect x={10} y={10} width={590} height={452} rx={14} className="svg-line" fill="none" strokeDasharray="5 6" strokeWidth={1.3} />
      <Label x={24} y={28} anchor="start" mono size={11}>
        CLOUD
      </Label>
      <g data-tone="blue">
        <rect x={640} y={30} width={250} height={372} rx={14} className="svg-tone-fill svg-tone-stroke" strokeWidth={1.4} strokeDasharray="6 5" />
      </g>
      <Label x={765} y={52} size={12} weight={700}>
        Vehicle · layered stack
      </Label>

      {/* release pipeline */}
      {filters.map((name, i) => (
        <g key={name}>
          <Box x={20 + i * 115} y={40} w={100} h={56} tone="violet" title={name} titleSize={11.5} lines={i === 3 ? ['HSM keys'] : i === 4 ? ['immutable'] : []} />
          {i < filters.length - 1 ? <Arrow points={[[120 + i * 115, 68], [135 + i * 115, 68]]} tone="violet" /> : null}
        </g>
      ))}

      {/* control plane */}
      <Box x={20} y={150} w={170} h={56} tone="rose" title="Registry & audit" lines={['VIN → versions']} titleSize={12.5} />
      <Box x={215} y={150} w={170} h={56} tone="rose" title="Campaign orchestrator" lines={['targets · waves · halt']} titleSize={12} />
      <Box x={410} y={150} w={170} h={56} tone="teal" title="CDN" lines={['edge caches']} titleSize={13} />
      <Box x={20} y={240} w={170} h={56} tone="rose" title="Fleet console" lines={['operators · REST']} titleSize={12.5} />
      <Box x={215} y={240} w={170} h={56} tone="lime" title="Health analytics" lines={['failure rates']} titleSize={12.5} />
      <Box x={410} y={240} w={170} h={56} tone="rose" title="Update director" lines={['per-vehicle manifest']} titleSize={12.5} />
      <Box x={410} y={330} w={170} h={56} tone="amber" title="Telemetry bus" lines={['MQTT + durable log']} titleSize={12.5} />

      <Arrow points={[[400, 96], [400, 125], [300, 125], [300, 150]]} />
      <Label x={290} y={120} anchor="end" size={10.5}>
        release ready
      </Label>
      <Arrow points={[[530, 96], [530, 150]]} tone="teal" />
      <Arrow points={[[190, 178], [215, 178]]} both />
      <Arrow points={[[105, 240], [105, 206]]} />
      <Arrow points={[[385, 178], [398, 178], [398, 268], [410, 268]]} />
      <Arrow points={[[410, 358], [300, 358], [300, 296]]} tone="amber" dashed />
      <Arrow points={[[300, 240], [300, 206]]} tone="rose" />
      <Label x={308} y={228} anchor="start" size={10.5} tone="rose" weight={700}>
        halt
      </Label>

      {/* vehicle stack */}
      <Box x={655} y={66} w={220} h={56} tone="blue" title="Apps & HMI" lines={['consent prompt']} titleSize={12.5} />
      <Box x={655} y={132} w={220} h={56} tone="blue" title="Update agent" lines={['client · verifier · installer']} titleSize={12.5} />
      <Box x={655} y={198} w={220} h={56} tone="blue" title="Telemetry agent" lines={['store-and-forward buffer']} titleSize={12.5} />
      <Box x={655} y={264} w={220} h={56} tone="blue" title="OS & middleware" lines={['safe-state checks']} titleSize={12.5} />
      <Box x={655} y={330} w={220} h={56} tone="blue" title="ECU adapters" lines={['ECUs with A/B images']} titleSize={12.5} />

      {/* vehicle ↔ cloud */}
      <Arrow points={[[655, 160], [580, 160]]} tone="teal" width={2.6} />
      <Arrow points={[[655, 178], [612, 178], [612, 268], [580, 268]]} both />
      <Arrow points={[[655, 226], [635, 226], [635, 358], [580, 358]]} tone="amber" dashed />

      {/* legend */}
      <LegendItem x={30} y={420} tone="teal" text="update bytes: CDN, resumable" />
      <LegendItem x={310} y={420} text="control: HTTPS + mTLS, car pulls" />
      <LegendItem x={30} y={446} tone="amber" dashed text="telemetry: MQTT pub/sub" />
      <LegendItem x={310} y={446} tone="violet" text="pipeline: durable queues" />
    </Svg>
  )
}
