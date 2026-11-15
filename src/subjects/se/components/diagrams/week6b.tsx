import type { ReactNode } from 'react'
import type { Tone } from '../../types'
import { Arrow, Box, Label, Svg } from './kit'

/** A dashed grouping zone (boundary, layer column, sub-group) with a small caps label on top. */
function Zone({ x, y, w, h, label, sub, tone }: { x: number; y: number; w: number; h: number; label: string; sub?: string; tone?: Tone }) {
  return (
    <g data-tone={tone}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill="none"
        className={tone ? 'svg-tone-stroke' : 'svg-line'}
        strokeWidth={1.4}
        strokeDasharray="6 5"
      />
      <text x={x + w / 2} y={y + 16} textAnchor="middle" fontSize={11} fontWeight={700} className={tone ? 'svg-tone-text' : 'svg-text'}>
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + 30} textAnchor="middle" fontSize={10.5} className="svg-muted">
          {sub}
        </text>
      ) : null}
    </g>
  )
}

/** Week 6 · Inside S1, the client runtime (C4 level 2 zoom): four layers, a media pipeline and a storage/telemetry group, talking to edge services. */
export function ClientRuntimeDiagram() {
  return (
    <Svg
      width={900}
      height={460}
      label="The S1 client runtime. The API gateway (S2) talks HTTPS or gRPC to the application layer's player and library view-models. Inside the shared client core, the media pipeline runs playback engine, audio fetcher and DRM client; the storage and telemetry group holds the cache manager, the encrypted local cache and the event logger. A platform abstraction layer (audio, network and secure storage) connects the core to the CDN edge, the key service and the event gateway."
    >
      {/* Ingress */}
      <Zone x={6} y={40} w={92} h={400} label="INGRESS" tone="amber" />
      <Box x={12} y={205} w={80} h={80} tone="amber" title="API Gateway" titleSize={11} lines={['S2 · Envoy', 'REST · gRPC']} />

      {/* Client runtime boundary */}
      <Zone x={106} y={22} w={598} h={428} label="S1 CLIENT APPLICATION RUNTIME" tone="blue" />
      <Zone x={114} y={46} w={88} h={396} label="Presentation" />
      <Zone x={208} y={46} w={88} h={396} label="Application" />
      <Zone x={302} y={46} w={290} h={396} label="Shared client core" sub="C++ / Rust" />
      <Zone x={598} y={46} w={100} h={396} label="Platform (PAL)" sub="hides the OS" />

      <Box x={118} y={110} w={80} h={70} tone="blue" title="UI Views" titleSize={11.5} lines={['controllers', 'native UI']} />
      <Box x={212} y={205} w={80} h={80} tone="blue" title="Player VMs" titleSize={11.5} lines={['UI state', 'queue', 'library']} />

      <Zone x={308} y={84} w={278} h={156} label="Media pipeline" tone="violet" />
      <Box x={314} y={110} w={84} h={110} tone="violet" title="Engine" titleSize={12} lines={['playback', 'play · seek', 'gapless', 'buffering']} />
      <Box x={406} y={110} w={84} h={110} tone="violet" title="Fetcher" titleSize={12} lines={['fetchChunk()', 'cache first,', 'then CDN']} />
      <Box x={498} y={110} w={84} h={110} tone="violet" title="DRM Client" titleSize={11.5} lines={['decrypt()', 'AES-128', 'stream']} />

      <Zone x={308} y={252} w={278} h={180} label="Storage & telemetry" tone="lime" />
      <Box x={314} y={290} w={84} h={100} tone="lime" title="Cache Mgr" titleSize={11.5} lines={['get / put', 'LRU']} />
      <Box x={406} y={290} w={84} h={100} tone="lime" title="Local Cache" titleSize={11} lines={['encrypted', 'disk']} />
      <Box x={498} y={290} w={84} h={100} tone="lime" title="Event Logger" titleSize={11} lines={['log()', 'retry queue']} />

      <Box x={604} y={110} w={88} h={64} tone="teal" title="Audio PAL" titleSize={11.5} lines={['CoreAudio', 'ALSA']} />
      <Box x={604} y={205} w={88} h={80} tone="teal" title="Network PAL" titleSize={11} lines={['HTTP/3', 'sockets']} />
      <Box x={604} y={320} w={88} h={70} tone="teal" title="Secure PAL" titleSize={11.5} lines={['Keychain', 'Keystore']} />

      {/* Cloud & edge */}
      <Zone x={712} y={40} w={182} h={400} label="CLOUD & EDGE" tone="rose" />
      <Box x={722} y={96} w={164} h={70} tone="lime" title="S7 CDN Edge" titleSize={12.5} lines={['HTTP range GET', 'audio chunks']} />
      <Box x={722} y={210} w={164} h={70} tone="violet" title="S7 Key Service" titleSize={12.5} lines={['gRPC getKey()', 'licence · HSM']} />
      <Box x={722} y={330} w={164} h={70} tone="rose" title="S9 Event Gateway" titleSize={12.5} lines={['HTTPS POST, batched', 'async ingestion']} />

      {/* Connectors */}
      <Arrow points={[[92, 262], [212, 262]]} both />
      <Label x={152} y={255} size={10}>HTTPS/gRPC</Label>
      <Arrow points={[[198, 145], [252, 145], [252, 203]]} />
      <Arrow points={[[292, 230], [304, 230], [304, 165], [312, 165]]} />
      <Arrow points={[[398, 165], [404, 165]]} tone="violet" />
      <Arrow points={[[490, 165], [496, 165]]} tone="violet" />
      <Arrow points={[[582, 142], [602, 142]]} tone="violet" />
      <Arrow points={[[560, 220], [560, 232], [602, 232]]} tone="violet" />
      <Arrow points={[[460, 220], [460, 248], [500, 248], [602, 248]]} tone="violet" />
      <Arrow points={[[425, 220], [365, 288]]} tone="lime" />
      <Arrow points={[[340, 220], [340, 288]]} tone="lime" dashed />
      <Arrow points={[[398, 340], [404, 340]]} tone="lime" both />
      <Arrow points={[[582, 355], [602, 355]]} tone="lime" />
      <Arrow points={[[692, 225], [720, 140]]} both tone="lime" />
      <Arrow points={[[692, 245], [720, 245]]} both tone="violet" />
      <Arrow points={[[692, 270], [720, 350]]} tone="rose" />
      <Arrow points={[[692, 372], [720, 372]]} tone="rose" dashed />
    </Svg>
  )
}

const lifelines: Array<{ name: string; sub: string; tone: Tone }> = [
  { name: 'Engine', sub: 'S1 player', tone: 'blue' },
  { name: 'Cache', sub: 'S1 local', tone: 'blue' },
  { name: 'Gateway', sub: 'S2 API', tone: 'amber' },
  { name: 'Catalog', sub: 'S4 service', tone: 'violet' },
  { name: 'Resolver', sub: 'S7 storage', tone: 'violet' },
  { name: 'KeySvc', sub: 'S7 DRM keys', tone: 'violet' },
  { name: 'CDN', sub: 'S7 edge', tone: 'lime' },
  { name: 'Bus', sub: 'S9 events', tone: 'rose' },
]
const lx = (i: number) => 58 + i * 111

function Msg({ from, to, y, text, dashed, tone }: { from: number; to: number; y: number; text: ReactNode; dashed?: boolean; tone?: Tone }) {
  const right = to > from
  const x1 = lx(from) + (right ? 6 : -6)
  const x2 = lx(to) + (right ? -6 : 6)
  return (
    <g>
      <Arrow points={[[x1, y], [x2, y]]} dashed={dashed} tone={tone} width={1.6} />
      <Label x={Math.min(x1, x2) + 8} y={y - 6} anchor="start" size={11.5} tone={tone}>
        {text}
      </Label>
    </g>
  )
}

/** Week 6 · "User presses play" (cache-miss case) as a sequence diagram: control via the gateway, audio bytes straight from the CDN, logging asynchronous. */
export function PressPlayDiagram() {
  return (
    <Svg
      width={900}
      height={540}
      label="Sequence for pressing play on a track not in the cache. 1: engine asks the local cache, cache miss. 2: engine asks the gateway to resolve the track for market and quality. 3 and 4: gateway checks rights with the catalog, allowed. 5: gateway asks the storage resolver for the file. 6: engine gets a signed CDN URL and file id. 7a and 7b, in parallel: engine asks the key service for the key and the CDN for the first byte range. 8: CDN returns the encrypted first chunk. 9: engine decrypts, decodes and plays within 250 milliseconds. 10: engine logs PlayStarted asynchronously, batched, to the event bus."
    >
      {lifelines.map((l, i) => (
        <g key={l.name}>
          <line x1={lx(i)} y1={56} x2={lx(i)} y2={484} className="svg-line" strokeDasharray="4 5" strokeWidth={1.3} />
          <Box x={lx(i) - 50} y={8} w={100} h={46} tone={l.tone} title={l.name} titleSize={13} lines={[l.sub]} rx={8} />
        </g>
      ))}
      {/* activation bars */}
      <g data-tone="blue">
        <rect x={lx(0) - 5} y={66} width={10} height={410} className="svg-solid" opacity={0.85} />
      </g>
      <g data-tone="amber">
        <rect x={lx(2) - 5} y={112} width={10} height={160} className="svg-solid" opacity={0.85} />
      </g>

      {/* parallel frame */}
      <g data-tone="violet">
        <rect x={20} y={284} width={860} height={98} rx={8} className="svg-tone-fill svg-tone-stroke" strokeWidth={1.2} strokeDasharray="6 5" opacity={0.9} />
      </g>
      <Label x={872} y={300} anchor="end" tone="violet" size={11} weight={700}>sent in PARALLEL</Label>

      <Msg from={0} to={1} y={86} text="① get(t42)" />
      <Label x={lx(1) + 8} y={104} anchor="start" size={11} tone="rose" weight={700}>cache MISS</Label>
      <Msg from={0} to={2} y={126} text="② resolve(t42, market, quality)" />
      <Msg from={2} to={3} y={162} text="③ check rights (market / C1)" />
      <Msg from={3} to={2} y={196} text="④ allowed" dashed />
      <Msg from={2} to={4} y={230} text="⑤ resolve file" />
      <Msg from={4} to={0} y={266} text="⑥ signed CDN URL + fileId" />
      <Msg from={0} to={5} y={316} text="⑦a getKey(fileId)" tone="violet" />
      <Msg from={0} to={6} y={344} text="⑦b GET range 0–N" tone="violet" />
      <Msg from={6} to={0} y={372} text="⑧ encrypted first chunk" tone="lime" />

      {/* self call */}
      <polyline points={`${lx(0) + 6},404 ${lx(0) + 40},404 ${lx(0) + 40},424 ${lx(0) + 6},424`} fill="none" className="svg-ink-stroke" strokeWidth={1.6} />
      <Arrow points={[[lx(0) + 20, 424], [lx(0) + 7, 424]]} width={1.6} />
      <Label x={lx(0) + 48} y={418} anchor="start" size={11.5}>⑨ decrypt + decode + PLAY ≤ 250 ms</Label>

      <Msg from={0} to={7} y={458} text="⑩ log(PlayStarted): async batch, never blocks playback" dashed tone="rose" />

      <Label x={20} y={508} anchor="start" size={11.5} tone="amber" weight={700}>Control path ②–⑥ goes through the Gateway</Label>
      <Label x={20} y={526} anchor="start" size={11.5} tone="lime" weight={700}>Audio bytes ⑦b–⑧ come straight from the CDN</Label>
      <Label x={880} y={508} anchor="end" size={11.5} tone="rose" weight={700}>┄ dashed = asynchronous</Label>
      <Label x={880} y={526} anchor="end" size={11.5}>budget: ≤ 250 ms median on a cache miss</Label>
    </Svg>
  )
}

function LayerStack({
  layers,
  notes,
}: {
  layers: Array<{ title: string; line: string; tone: Tone }>
  notes: Array<{ at: number; text: string[]; tone?: Tone }>
}) {
  const y0 = 34
  const step = 74
  return (
    <>
      {layers.map((layer, i) => (
        <g key={layer.title}>
          <Box x={30} y={y0 + i * step} w={500} h={58} tone={layer.tone} title={layer.title} titleSize={14} lines={[layer.line]} rx={8} />
          {i < layers.length - 1 ? <Arrow points={[[280, y0 + i * step + 58], [280, y0 + (i + 1) * step - 2]]} width={1.8} /> : null}
        </g>
      ))}
      {notes.map((note) => (
        <g key={note.at}>
          <Arrow points={[[586, y0 + note.at * step + 29], [538, y0 + note.at * step + 29]]} tone={note.tone} width={1.6} />
          {note.text.map((line, j) => (
            <Label key={j} x={594} y={y0 + note.at * step + 25 + j * 15 - (note.text.length - 1) * 6} anchor="start" size={12} tone={j === 0 ? note.tone : undefined} weight={j === 0 ? 700 : undefined}>
              {line}
            </Label>
          ))}
        </g>
      ))}
    </>
  )
}

/** Week 6 · Layered style inside each client app: only the top (UI) and bottom (OS) layers change per platform. */
export function LayeredClientDiagram() {
  return (
    <Svg
      width={820}
      height={340}
      label="Four client layers from top to bottom: presentation layer with platform-native UI, which changes often per platform; application or feature layer with search, library, player and home feed view-models; core services layer with playback engine, audio fetcher, DRM, cache, event logger and auth, a shared C++ core reused across platforms; and the platform abstraction layer for network, filesystem, audio output, crypto and threading, which hides OS differences. Each layer uses the layer below."
    >
      <Label x={30} y={22} anchor="start" mono size={11}>LAYERS · each uses the one below</Label>
      <LayerStack
        layers={[
          { title: 'Presentation layer', line: 'platform-native UI: iOS, Android, web/desktop, car', tone: 'rose' },
          { title: 'Application / feature layer', line: 'Search, Library, Player, Home-feed view-models', tone: 'blue' },
          { title: 'Core services layer', line: 'playback engine, fetcher, DRM, cache, event logger, auth', tone: 'lime' },
          { title: 'Platform abstraction layer', line: 'network, filesystem, audio output, crypto, threading', tone: 'rose' },
        ]}
        notes={[
          { at: 0, text: ['changes often,', 'per platform'], tone: 'rose' },
          { at: 2, text: ['written once,', 'shared C++ core', '(portability)'], tone: 'lime' },
          { at: 3, text: ['changes per OS:', 'hides OS differences'], tone: 'rose' },
        ]}
      />
    </Svg>
  )
}

/** Week 6 · Layered style inside a backend service (Playlist Service): API → domain → persistence → infrastructure. */
export function LayeredServiceDiagram() {
  return (
    <Svg
      width={820}
      height={340}
      label="Playlist Service layers from top to bottom: API layer with gRPC and REST handlers, validation and auth context; domain layer with playlist rules, versioning and collaboration logic; persistence layer with repository interfaces; infrastructure with the NoSQL driver, cache client and bus publisher. Domain logic is isolated from transport above and storage below, so swapping the NoSQL driver does not touch playlist rules."
    >
      <Label x={30} y={22} anchor="start" mono size={11}>PLAYLIST SERVICE · requests flow down</Label>
      <LayerStack
        layers={[
          { title: 'API layer', line: 'gRPC/REST handlers, validation, auth context', tone: 'blue' },
          { title: 'Domain layer', line: 'playlist rules, versioning, collaboration logic', tone: 'violet' },
          { title: 'Persistence layer', line: 'repository interfaces', tone: 'teal' },
          { title: 'Infrastructure', line: 'NoSQL driver, cache client, bus publisher', tone: 'amber' },
        ]}
        notes={[
          { at: 0, text: ['transport', '(how requests arrive)'], tone: 'blue' },
          { at: 1, text: ['isolated core:', 'the business rules'], tone: 'violet' },
          { at: 3, text: ['swap the NoSQL driver', 'here, rules untouched'], tone: 'amber' },
        ]}
      />
    </Svg>
  )
}
