import type { Tone } from '../../types'
import { Arrow, Box, Label, Svg } from './kit'

/** Week 6 · The architecting process: four stages, left to right, with an iterate/evaluate loop back to requirements. */
export function StreamifyProcessDiagram() {
  const stages: Array<{ title: string; name: string; lines: string[]; tone: Tone }> = [
    { title: 'Stage 1', name: 'Requirements', lines: ['Functional reqs (FRs)', 'Quality attributes (QAs)', 'Constraints'], tone: 'blue' },
    { title: 'Stage 2', name: 'Decomposition', lines: ['System context', 'Subsystem boundaries', 'Structural partitions'], tone: 'teal' },
    { title: 'Stage 3', name: 'Elements', lines: ['Components', 'Connectors & interfaces', 'Data stores & state'], tone: 'amber' },
    { title: 'Stage 4', name: 'Styles', lines: ['Per-subsystem styles', 'Decision records (ADRs)', 'Trade-off analysis'], tone: 'violet' },
  ]
  return (
    <Svg width={900} height={290} label="Four stages from left to right: Stage 1 requirements, Stage 2 decomposition, Stage 3 elements, Stage 4 styles. A feedback arrow labelled iterate and evaluate, ATAM-lite, runs from Stage 4 back to Stage 1.">
      {stages.map((stage, i) => {
        const x = 20 + i * 220
        return (
          <g key={stage.name}>
            <g data-tone={stage.tone}>
              <rect x={x} y={20} width={200} height={170} rx={14} className="svg-tone-fill svg-tone-stroke" strokeWidth={1.8} />
              <text x={x + 100} y={48} textAnchor="middle" fontSize={11} className="svg-tone-text" fontWeight={700}>
                {stage.title.toUpperCase()}
              </text>
              <text x={x + 100} y={70} textAnchor="middle" fontSize={16} fontWeight={800} className="svg-text">
                {stage.name}
              </text>
              <line x1={x + 24} y1={84} x2={x + 176} y2={84} className="svg-tone-stroke" strokeWidth={1} />
            </g>
            {stage.lines.map((line, j) => (
              <Label key={line} x={x + 100} y={112 + j * 24} size={12}>
                {line}
              </Label>
            ))}
            {i < 3 ? <Arrow points={[[x + 200, 105], [x + 218, 105]]} /> : null}
          </g>
        )
      })}
      <Arrow points={[[780, 190], [780, 240], [120, 240], [120, 192]]} tone="rose" dashed />
      <Label x={450} y={232} tone="rose" size={12.5} weight={700}>
        iterate · evaluate
      </Label>
      <Label x={450} y={262} size={11.5}>
        ATAM-lite: picking a style often reveals a missing requirement
      </Label>
    </Svg>
  )
}

/** Week 6 · Utility tree: quality attributes → concrete scenarios, each ranked (business importance, technical difficulty). */
export function UtilityTreeDiagram() {
  const leaves: Array<{ qa: string; text: string; rank: string; asr?: boolean }> = [
    { qa: 'QA1', text: 'Play ≤ 250 ms median', rank: 'H,H', asr: true },
    { qa: 'QA2', text: '< 1 % stutter on mobile', rank: 'H,M' },
    { qa: 'QA3', text: '15 M concurrent streams', rank: 'H,H', asr: true },
    { qa: 'QA4', text: 'Survives region failure', rank: 'H,M' },
    { qa: 'QA5', text: 'No loss of royalty events', rank: 'H,M', asr: true },
    { qa: 'QA6', text: 'Independent squad deploy', rank: 'M,M', asr: true },
    { qa: 'QA7', text: 'DRM / encrypted audio', rank: 'H,L' },
    { qa: 'QA8', text: 'Sub-linear cost growth', rank: 'M,H' },
  ]
  const leafY = (i: number) => 34 + i * 36
  const attributes: Array<{ name: string; leaves: number[] }> = [
    { name: 'Performance', leaves: [0, 1] },
    { name: 'Scalability', leaves: [2] },
    { name: 'Availability', leaves: [3] },
    { name: 'Reliability', leaves: [4] },
    { name: 'Modifiability', leaves: [5] },
    { name: 'Security', leaves: [6] },
    { name: 'Cost', leaves: [7] },
  ]
  const rankTone = (rank: string): Tone => (rank === 'H,H' ? 'rose' : rank === 'H,L' ? 'lime' : rank === 'M,M' ? 'teal' : 'amber')
  const rootY = 160
  return (
    <Svg width={900} height={350} label="Utility tree. The root Utility branches into seven quality attributes: performance, scalability, availability, reliability, modifiability, security and cost. Each leads to scenarios QA1 to QA8 ranked by business importance and technical difficulty. QA1 and QA3 are high-high; QA2, QA4 and QA5 high-medium; QA6 medium-medium; QA7 high-low; QA8 medium-high. QA1, QA3, QA5 and QA6 are marked as architecturally significant.">
      <Box x={14} y={rootY - 22} w={100} h={44} tone="blue" title="Utility" solid titleSize={15} />
      {attributes.map((attr) => {
        const ys = attr.leaves.map(leafY)
        const y = (ys[0] + ys[ys.length - 1]) / 2
        return (
          <g key={attr.name}>
            <path d={`M 114 ${rootY} C 150 ${rootY}, 140 ${y}, 176 ${y}`} fill="none" className="svg-ink-stroke" strokeWidth={1.4} />
            <Box x={178} y={y - 15} w={140} h={30} tone="violet" title={attr.name} titleSize={12.5} rx={8} />
            {ys.map((leaf) => (
              <path key={leaf} d={`M 318 ${y} C 340 ${y}, 336 ${leaf}, 360 ${leaf}`} fill="none" className="svg-ink-stroke" strokeWidth={1.4} />
            ))}
          </g>
        )
      })}
      {leaves.map((leaf, i) => {
        const y = leafY(i)
        const tone = rankTone(leaf.rank)
        return (
          <g key={leaf.qa}>
            <g data-tone={tone}>
              <rect x={362} y={y - 12} width={58} height={24} rx={12} className="svg-solid" />
              <text x={391} y={y + 4.5} textAnchor="middle" fontSize={12} fontWeight={700} className="svg-surface">
                ({leaf.rank})
              </text>
            </g>
            <text x={432} y={y + 4.5} fontSize={13} fontWeight={700} className="svg-text">
              {leaf.qa}
            </text>
            <text x={472} y={y + 4.5} fontSize={13} className="svg-text">
              {leaf.text}
            </text>
            {leaf.asr ? (
              <g data-tone="blue">
                <rect x={690} y={y - 11} width={52} height={22} rx={6} className="svg-tone-fill svg-tone-stroke" strokeWidth={1.4} />
                <text x={716} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={800} className="svg-tone-text">
                  ASR
                </text>
              </g>
            ) : null}
          </g>
        )
      })}
      <Label x={14} y={330} anchor="start" size={11.5}>
        (Business importance, Technical difficulty) · H = High, M = Medium, L = Low · ASR = architecturally significant (with constraint C1)
      </Label>
    </Svg>
  )
}

/** Week 6 · C4 Level 1: Streamify as one box, with the people and external systems around it. */
export function C4ContextDiagram() {
  return (
    <Svg width={900} height={380} label="C4 system context. The Listener on mobile, desktop, web, car or speaker streams, searches and manages playlists on the Streamify platform. Labels and distributors send audio and metadata; advertisers send ads. Streamify sends payment authorisations to payment providers, cache replication and purge commands to CDN providers, and stream audit reports to royalty and rights societies.">
      <Box x={330} y={8} w={240} h={66} tone="blue" title="Listener" lines={['«actor»', 'mobile · desktop · web · car · speaker']} titleSize={14} />
      <Arrow points={[[450, 74], [450, 118]]} tone="blue" />
      <Label x={460} y={100} anchor="start" size={11}>
        streams, searches, playlists
      </Label>

      <Box x={350} y={120} w={200} h={140} tone="teal" title="Streamify Platform" lines={['«system»', 'one box at this level']} titleSize={15} solid={false} />

      <Box x={14} y={120} w={200} h={50} tone="violet" title="Labels / Distributors" lines={['«external»']} titleSize={12.5} />
      <Arrow points={[[214, 145], [348, 145]]} />
      <Label x={281} y={138} size={10.5}>
        audio + metadata
      </Label>
      <Box x={14} y={210} w={200} h={50} tone="violet" title="Advertisers" lines={['«external»']} titleSize={12.5} />
      <Arrow points={[[214, 235], [348, 235]]} />
      <Label x={281} y={228} size={10.5}>
        ads
      </Label>

      <Box x={686} y={120} w={200} h={50} tone="violet" title="Payment Providers" lines={['«external» · cards, app stores']} titleSize={12.5} />
      <Arrow points={[[550, 145], [684, 145]]} />
      <Label x={617} y={138} size={10}>
        payments & settlements
      </Label>
      <Box x={686} y={210} w={200} h={50} tone="violet" title="CDN Providers" lines={['«external»']} titleSize={12.5} />
      <Arrow points={[[550, 235], [684, 235]]} />
      <Label x={617} y={228} size={10}>
        cache replication, purge
      </Label>

      <Box x={636} y={300} w={250} h={50} tone="violet" title="Royalty / Rights Societies" lines={['«external»']} titleSize={12.5} />
      <Arrow points={[[450, 260], [450, 325], [634, 325]]} />
      <Label x={542} y={318} size={10.5}>
        stream audit reports
      </Label>
      <Label x={14} y={330} anchor="start" size={11.5}>
        C4 Level 1 shows only who interacts —
      </Label>
      <Label x={14} y={348} anchor="start" size={11.5}>
        not how it works inside.
      </Label>
    </Svg>
  )
}

/** Week 6 · C4 Level 2: the twelve subsystems and the three paths — control via the gateway, audio bytes straight from S7, events through the S9 bus. */
export function C4ContainersDiagram() {
  const clients = ['Mobile app', 'Desktop app', 'Web player', 'Embedded']
  const services: Array<{ id: string; name: string; sub: string; tone: Tone }> = [
    { id: 'S3', name: 'S3 Identity', sub: 'auth & accounts', tone: 'blue' },
    { id: 'S4', name: 'S4 Catalog', sub: 'music & rights', tone: 'blue' },
    { id: 'S5', name: 'S5 Search', sub: 'search index', tone: 'blue' },
    { id: 'S6', name: 'S6 Playlists', sub: 'user playlists', tone: 'blue' },
    { id: 'S11', name: 'S11 Ads', sub: 'ad insertion', tone: 'blue' },
  ]
  const sx = (i: number) => 36 + i * 136
  const consumers = [
    { name: 'S10 Data & Recs', x: 290 },
    { name: 'S12 Royalty', x: 480 },
    { name: 'S11 Ads reporting', x: 670 },
  ]
  return (
    <Svg width={900} height={540} label="C4 container view. Clients S1 (mobile, desktop, web player, embedded) send control requests over HTTPS or gRPC to the edge API gateway S2, which routes to identity S3, catalog S4, search S5, playlists S6 and ads S11. Audio bytes go directly from audio delivery S7, the CDN, storage and key service, to the clients, bypassing the gateway. The content ingestion pipeline S8 receives audio and metadata from labels and publishes to catalog, search and audio delivery. Clients and services send events to the S9 event bus, which feeds data and recommendations S10, royalty S12 and ads reporting.">
      {/* S1 clients */}
      <rect x={14} y={10} width={872} height={70} rx={12} fill="none" className="svg-ink-stroke" strokeDasharray="5 5" strokeWidth={1.2} />
      <Label x={24} y={26} anchor="start" mono size={10.5}>
        CLIENTS (S1)
      </Label>
      {clients.map((name, i) => (
        <Box key={name} x={36 + i * 214} y={32} w={186} h={40} tone="violet" title={name} titleSize={12.5} rx={8} />
      ))}

      {/* platform boundary */}
      <rect x={30} y={96} width={856} height={270} rx={14} fill="none" className="svg-ink-stroke" strokeDasharray="5 5" strokeWidth={1.2} />
      <Label x={876} y={358} anchor="end" mono size={10.5}>
        STREAMIFY PLATFORM
      </Label>

      {/* control path */}
      {[0, 1, 2].map((i) => (
        <Arrow key={i} points={[[129 + i * 214, 72], [129 + i * 214, 122]]} tone="blue" />
      ))}
      <Label x={136} y={104} anchor="start" size={10}>
        HTTPS / gRPC
      </Label>
      <Box x={36} y={124} w={660} h={36} tone="blue" title="S2 Edge / API Gateway" titleSize={13} rx={8} solid />
      {services.map((service, i) => (
        <g key={service.id}>
          <Arrow points={[[sx(i) + 62, 160], [sx(i) + 62, 196]]} tone="blue" />
          <Box x={sx(i)} y={198} w={124} h={52} tone={service.tone} title={service.name} lines={[service.sub]} titleSize={12} rx={8} />
        </g>
      ))}

      {/* audio path: S7 straight to clients */}
      <Box x={716} y={170} w={160} h={80} tone="teal" title="S7 Audio Delivery" lines={['CDN + storage', '+ key service']} titleSize={12.5} rx={8} solid />
      <Arrow points={[[796, 170], [796, 74]]} tone="teal" width={2.6} />
      <Label x={790} y={134} anchor="end" tone="teal" size={10.5} weight={700}>
        audio bytes
      </Label>
      <Label x={790} y={148} anchor="end" tone="teal" size={10}>
        (bypass gateway)
      </Label>

      {/* S8 ingestion */}
      <Box x={200} y={300} w={420} h={44} tone="amber" title="S8 Content Ingestion Pipeline" titleSize={13} rx={8} />
      <Arrow points={[[44, 322], [198, 322]]} />
      <Label x={120} y={314} size={10}>
        labels: audio + metadata
      </Label>
      <Arrow points={[[250, 300], [234, 252]]} />
      <Arrow points={[[372, 300], [372, 252]]} />
      <Label x={302} y={282} size={10}>
        publish
      </Label>
      <Label x={392} y={282} anchor="start" size={10}>
        index
      </Label>
      <Arrow points={[[620, 318], [796, 318], [796, 252]]} />
      <Label x={708} y={310} size={10}>
        publish audio
      </Label>

      {/* events path */}
      <Arrow points={[[22, 80], [22, 426], [34, 426]]} tone="amber" dashed />
      <Label x={28} y={392} anchor="start" tone="amber" size={10.5} weight={700}>
        events
      </Label>
      <Box x={36} y={400} w={200} h={52} tone="amber" title="S9 Event Delivery" lines={['message bus']} titleSize={13} rx={8} solid />
      <polyline points="236,426 262,426 262,486 760,486" fill="none" data-tone="amber" className="svg-tone-stroke" strokeWidth={2} />
      {consumers.map((consumer) => (
        <g key={consumer.name}>
          <Arrow points={[[consumer.x + 80, 486], [consumer.x + 80, 454]]} tone="amber" />
          <Box x={consumer.x} y={400} w={160} h={52} tone="amber" title={consumer.name} titleSize={12} rx={8} />
        </g>
      ))}
      <Label x={520} y={504} tone="amber" size={10.5}>
        consumers subscribe to the bus
      </Label>

      {/* legend */}
      {([
        ['control → gateway', 'blue', 40],
        ['audio bytes → S7 directly', 'teal', 260],
        ['events → S9 bus → consumers', 'amber', 520],
      ] as Array<[string, Tone, number]>).map(([text, tone, x]) => (
        <g key={text}>
          <Arrow points={[[x, 528], [x + 36, 528]]} tone={tone} dashed={tone === 'amber'} />
          <Label x={x + 44} y={532} anchor="start" size={11.5}>
            {text}
          </Label>
        </g>
      ))}
    </Svg>
  )
}
