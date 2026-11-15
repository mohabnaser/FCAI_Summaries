import type { Tone } from '../../types'
import { Arrow, Box, Curve, Label, Svg } from './kit'

/** Week 6 · Hybrid P2P delivery (2008 – ~2014): first chunk from the servers, later chunks from other listeners' desktops. */
export function HybridP2PDiagram() {
  return (
    <Svg
      width={900}
      height={400}
      label="Hybrid peer-to-peer delivery. Streamify servers at the top hold the tracker, storage and keys and keep authority over auth, rights and fallback audio. A listener's desktop, peer C, gets the first chunk from the servers for a fast start and asks the tracker which peers hold the track. Later chunks come from peers A and B, desktops that already cache the track. The servers stay the fallback if peers are slow. Chunks are encrypted, so peers relay bytes they cannot play."
    >
      <Box x={290} y={18} w={320} h={78} tone="violet" solid titleSize={15} />
      <text x={450} y={46} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-surface">Streamify servers</text>
      <text x={450} y={68} textAnchor="middle" fontSize={11.5} className="svg-surface">tracker · storage · keys</text>
      <text x={450} y={84} textAnchor="middle" fontSize={11} className="svg-surface">authority: auth, rights, fallback audio</text>

      <Box x={50} y={160} w={210} h={60} tone="teal" title="Peer A (desktop)" lines={['cache: X, Y, Z']} titleSize={13} />
      <Box x={640} y={160} w={210} h={60} tone="teal" title="Peer B (desktop)" lines={['cache: X, Q']} titleSize={13} />
      <Box x={340} y={282} w={220} h={62} tone="blue" title="Peer C (desktop)" lines={['the listener: presses play on X']} titleSize={13} />

      {/* ① first chunk / fallback: server → C */}
      <Arrow points={[[420, 96], [420, 280]]} tone="violet" />
      <Label x={410} y={170} anchor="end" size={11.5} tone="violet" weight={700}>① first chunk</Label>
      <Label x={410} y={185} anchor="end" size={11}>fast start → QA1</Label>
      <Label x={410} y={235} anchor="end" size={11.5} tone="violet" weight={700}>③ fallback</Label>
      <Label x={410} y={250} anchor="end" size={11}>if peers are slow</Label>

      {/* ② who has track X? C → tracker */}
      <Arrow points={[[480, 282], [480, 98]]} dashed />
      <Label x={490} y={170} anchor="start" size={11.5} weight={700}>② who has track X?</Label>
      <Label x={490} y={185} anchor="start" size={11}>ask tracker + neighbours</Label>

      {/* later chunks from peers */}
      <Arrow points={[[200, 220], [350, 290]]} tone="teal" />
      <Arrow points={[[700, 220], [550, 290]]} tone="teal" />
      <Label x={230} y={278} anchor="middle" size={11.5} tone="teal" weight={700}>later chunks</Label>
      <Label x={672} y={278} anchor="middle" size={11.5} tone="teal" weight={700}>later chunks</Label>

      <Label x={450} y={372} size={11.5}>④ audio is encrypted: peers relay opaque bytes they cannot play (C1, QA7)</Label>
      <Label x={450} y={390} size={11}>⑤ reported: most plays from local cache, a large share from peers, only ≈ 1/10 from servers</Label>
    </Svg>
  )
}

/** Week 6 · The content-ingestion pipeline (S8): eight filters joined by durable queues. */
export function IngestionPipelineDiagram() {
  const row1 = [
    { title: 'Validate & parse', line: 'metadata' },
    { title: 'Decode', line: 'normalise format' },
    { title: 'Loudness', line: 'normalise' },
    { title: 'Transcode', line: 'N bitrates / codecs' },
  ]
  const row2 = [
    { title: 'Fingerprint', line: 'dedupe' },
    { title: 'Encrypt', line: 'DRM' },
    { title: 'Store', line: 'in object store' },
    { title: 'Publish', line: 'catalog · CDN · search' },
  ]
  const xs = [120, 315, 510, 705]
  const w = 170
  return (
    <Svg
      width={900}
      height={380}
      label="The ingestion pipeline. A label delivery of audio plus XML metadata enters a chain of filters joined by durable queues: validate and parse metadata, decode and normalise the format, loudness normalisation, transcode to several bitrates and codecs, fingerprint and dedupe, encrypt for DRM, store in the object store, and publish to the catalog, the CDN warm-up and the search index. The store step writes to S7 object storage."
    >
      <Label x={14} y={80} anchor="start" size={12.5} weight={700}>Label delivery</Label>
      <Label x={14} y={112} anchor="start" size={10.5}>audio + XML</Label>
      <Label x={14} y={126} anchor="start" size={10.5}>metadata</Label>
      <Arrow points={[[100, 92], [118, 92]]} />
      {row1.map((step, i) => (
        <g key={step.title}>
          <Box x={xs[i]} y={64} w={w} h={56} tone="violet" title={step.title} lines={[step.line]} titleSize={13} />
          {i < 3 ? <Arrow points={[[xs[i] + w, 92], [xs[i + 1] - 2, 92]]} /> : null}
        </g>
      ))}
      <Arrow points={[[xs[3] + w / 2, 120], [xs[3] + w / 2, 146], [xs[0] + w / 2, 146], [xs[0] + w / 2, 172]]} />
      {row2.map((step, i) => (
        <g key={step.title}>
          <Box x={xs[i]} y={174} w={w} h={56} tone="violet" title={step.title} lines={[step.line]} titleSize={13} />
          {i < 3 ? <Arrow points={[[xs[i] + w, 202], [xs[i + 1] - 2, 202]]} /> : null}
        </g>
      ))}
      <Arrow points={[[xs[2] + w / 2, 230], [xs[2] + w / 2, 278]]} tone="teal" />
      <Box x={xs[2]} y={280} w={w} h={50} tone="teal" title="S7 Object storage" titleSize={12.5} />
      <Arrow points={[[xs[3] + w / 2, 230], [xs[3] + w / 2, 262]]} tone="amber" dashed />
      <Label x={xs[3] + w / 2} y={278} size={11} tone="amber" weight={700}>publishes to</Label>
      <Label x={xs[3] + w / 2} y={294} size={11}>S4 Catalog</Label>
      <Label x={xs[3] + w / 2} y={309} size={11}>S7 CDN warm-up</Label>
      <Label x={xs[3] + w / 2} y={324} size={11}>S5 Search index</Label>
      <Label x={14} y={300} anchor="start" size={12} weight={700}>pipes = durable queues</Label>
      <Label x={14} y={316} anchor="start" size={11}>retries · back-pressure</Label>
      <Label x={14} y={332} anchor="start" size={11}>a crashed stage resumes</Label>
      <Label x={14} y={348} anchor="start" size={11}>from its own input</Label>
    </Svg>
  )
}

/** Week 6 · The recommendation dataflow (S10) behind a weekly personalised playlist. */
export function RecsDataflowDiagram() {
  const box = (x: number, y: number, w: number, title: string, tone: Tone = 'blue') => (
    <Box x={x} y={y} w={w} h={40} tone={tone} title={title} titleSize={12} rx={9} />
  )
  return (
    <Svg
      width={900}
      height={370}
      label="Recommendation dataflow. Play events go through clean and dedupe, sessionise, and a user-track matrix. Audio files go through audio feature extraction. Playlists go through co-occurrence and embeddings. All three branches meet at join features, then candidate generation, a ranking model, a filter for rights, already-heard and explicit tracks, and finally write per-user playlist."
    >
      <Label x={12} y={44} anchor="start" size={12} weight={700}>Play events</Label>
      <Label x={12} y={99} anchor="start" size={12} weight={700}>Audio files</Label>
      <Label x={12} y={154} anchor="start" size={12} weight={700}>Playlists</Label>
      <Arrow points={[[88, 40], [116, 40]]} />
      <Arrow points={[[88, 95], [116, 95]]} />
      <Arrow points={[[88, 150], [116, 150]]} />

      {box(118, 20, 150, 'Clean & dedupe', 'teal')}
      <Arrow points={[[268, 40], [296, 40]]} />
      {box(298, 20, 130, 'Sessionise')}
      <Arrow points={[[428, 40], [456, 40]]} />
      {box(458, 20, 160, 'User-track matrix')}
      {box(118, 75, 210, 'Audio feature extraction')}
      {box(118, 130, 210, 'Co-occurrence / embeddings')}

      <Box x={660} y={75} w={170} h={40} tone="violet" title="Join features" titleSize={12.5} rx={9} />
      <Arrow points={[[618, 40], [745, 40], [745, 73]]} />
      <Arrow points={[[328, 95], [658, 95]]} />
      <Arrow points={[[328, 150], [745, 150], [745, 117]]} />

      <Arrow points={[[830, 95], [872, 95], [872, 210], [195, 210], [195, 244]]} />
      {box(110, 246, 170, 'Candidate generation')}
      <Arrow points={[[280, 266], [306, 266]]} />
      {box(308, 246, 150, 'Ranking model')}
      <Arrow points={[[458, 266], [484, 266]]} />
      {box(486, 246, 220, 'Filter: rights, heard, explicit', 'teal')}
      <Arrow points={[[706, 266], [732, 266]]} />
      <Box x={734} y={246} w={156} h={40} tone="amber" solid title="Per-user playlist" titleSize={12} rx={9} />

      <Label x={450} y={322} size={11.5}>Built with Apache Beam / Dataflow (Scio) and orchestrated by Luigi</Label>
      <Label x={450} y={342} size={11.5} tone="teal" weight={700}>"dedupe" and "rights-filter" are the same filters the ingestion pipeline uses: write once, reuse</Label>
    </Svg>
  )
}

/** Week 6 · Event Delivery (S9): producers publish to topics on a durable, partitioned bus; consumers subscribe. */
export function EventBusDiagram() {
  const producers = ['Clients (event gw)', 'Ads service', 'Ingestion', 'Playlist service']
  const verbs = ['Play', 'Impr', 'Trk', 'Chg']
  const topics = ['playback.events', 'ads.impressions', 'catalog.track-published', 'playlist.changes']
  const consumers: Array<Array<{ name: string; y: number }>> = [
    [{ name: 'Royalty aggregator', y: 40 }, { name: 'Recs input', y: 76 }],
    [{ name: 'Ads reporting', y: 128 }],
    [{ name: 'Search indexer', y: 180 }, { name: 'CDN warm-up', y: 216 }],
    [{ name: 'Notifications, Recs', y: 268 }],
  ]
  return (
    <Svg
      width={900}
      height={370}
      label="Event delivery as publish/subscribe. Producers on the left (clients through the event gateway, the ads service, ingestion and the playlist service) publish to topics on a durable, partitioned event bus: playback.events, ads.impressions, catalog.track-published and playlist.changes. Consumers on the right subscribe: the royalty aggregator and recommendations read playback events, ads reporting reads impressions, the search indexer and CDN warm-up read track-published, notifications and recommendations read playlist changes. Retention lets consumers replay events."
    >
      <Label x={105} y={20} size={11} mono>PRODUCERS</Label>
      <Label x={430} y={20} size={11} mono>EVENT BUS (durable, partitioned)</Label>
      <Label x={775} y={20} size={11} mono>CONSUMERS</Label>
      <g data-tone="rose">
        <rect x={290} y={30} width={280} height={290} rx={12} className="svg-tone-fill svg-tone-stroke" strokeWidth={1.6} />
      </g>
      {producers.map((name, i) => {
        const cy = 73 + i * 70
        return (
          <g key={name}>
            <Box x={20} y={cy - 23} w={180} h={46} tone="blue" title={name} titleSize={12.5} />
            <Arrow points={[[200, cy], [303, cy]]} />
            <Label x={250} y={cy - 7} size={10.5}>{verbs[i]}</Label>
            <Box x={305} y={cy - 19} w={250} h={38} tone="rose" solid title={topics[i]} titleSize={12.5} rx={8} />
            {consumers[i].map((c) => (
              <g key={c.name}>
                <Curve from={[555, cy]} control={[620, c.y + 15]} to={[668, c.y + 15]} />
                <Box x={670} y={c.y} w={210} h={30} tone="teal" title={c.name} titleSize={12} rx={8} />
              </g>
            ))}
          </g>
        )
      })}
      <Arrow points={[[430, 352], [430, 324]]} tone="rose" />
      <Label x={442} y={352} anchor="start" size={11.5}>retention + replay: re-run a consumer after a bug fix</Label>
    </Svg>
  )
}

/** Week 6 · The integrated heterogeneous architecture: five styles, one system. */
export function IntegratedArchitectureDiagram() {
  return (
    <Svg
      width={900}
      height={410}
      label="The integrated architecture. At the top, S1 the client is layered: presentation, features, core and platform, with playback, fetcher, DRM, cache and event logger in the core. Three connector types leave it: synchronous client-server API calls to S2, the API gateway and BFF in front of the layered domain services; client-server delivery of audio bytes from the S7 CDN edge, historically plus P2P; and asynchronous messaging of events to S9, the event gateway and bus. S8 ingestion is a pipe-and-filter pipeline that publishes to the CDN and emits events. The bus feeds S12 royalty (pipe-and-filter batch), S11 ads reporting and S10 data platform (pipe-and-filter dataflows), whose recommendations are served back through client-server."
    >
      <Box x={180} y={14} w={540} h={66} tone="blue" solid titleSize={14.5} />
      <text x={450} y={38} textAnchor="middle" fontSize={14.5} fontWeight={700} className="svg-surface">S1 Client (Layered)</text>
      <text x={450} y={58} textAnchor="middle" fontSize={11.5} className="svg-surface">Presentation → Features → Core → Platform</text>
      <text x={450} y={73} textAnchor="middle" fontSize={11} className="svg-surface">Core = Playback · Fetcher · DRM · Cache · EventLogger</text>

      <Arrow points={[[260, 80], [260, 138]]} tone="blue" />
      <Label x={268} y={104} anchor="start" size={11} weight={700}>CLIENT-SERVER</Label>
      <Label x={268} y={118} anchor="start" size={10.5}>sync API calls</Label>
      <Arrow points={[[450, 80], [450, 138]]} tone="teal" />
      <Label x={458} y={104} anchor="start" size={11} weight={700}>CLIENT-SERVER (CDN)</Label>
      <Label x={458} y={118} anchor="start" size={10.5}>historically + P2P</Label>
      <Arrow points={[[660, 80], [660, 138]]} tone="rose" />
      <Label x={668} y={104} anchor="start" size={11} weight={700}>MESSAGING</Label>
      <Label x={668} y={118} anchor="start" size={10.5}>async events</Label>

      <Box x={40} y={140} w={310} h={120} tone="blue" title="S2 API Gateway / BFF" lines={['domain services, each Layered:', 'S3 Identity · S4 Catalog · S5 Search', 'S6 Playlist · S11 Ads · Key Service']} titleSize={13.5} />
      <Box x={375} y={140} w={160} h={50} tone="teal" title="S7 CDN edge" lines={['← object store']} titleSize={13} />
      <Box x={565} y={140} w={300} h={50} tone="rose" solid titleSize={13} />
      <text x={715} y={162} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-surface">S9 Event Gateway → Bus</text>
      <text x={715} y={181} textAnchor="middle" fontSize={11} className="svg-surface">pub/sub topics</text>

      <Box x={375} y={240} w={160} h={50} tone="violet" title="S8 Ingestion" lines={['Pipe-and-Filter']} titleSize={13} />
      <Arrow points={[[455, 240], [455, 192]]} tone="violet" />
      <Label x={462} y={222} anchor="start" size={10.5}>publish</Label>
      <Arrow points={[[535, 265], [550, 265], [550, 172], [563, 172]]} tone="violet" />

      <Arrow points={[[610, 190], [610, 238]]} tone="rose" />
      <Arrow points={[[710, 190], [710, 238]]} tone="rose" />
      <Arrow points={[[815, 190], [815, 238]]} tone="rose" />
      <Box x={565} y={240} w={92} h={50} tone="amber" title="S12 Royalty" lines={['P&F batch']} titleSize={12} />
      <Box x={665} y={240} w={90} h={50} tone="amber" title="S11 Ads" lines={['reporting']} titleSize={12} />
      <Box x={763} y={240} w={120} h={50} tone="lime" title="S10 Data" lines={['platform · P&F']} titleSize={12} />

      <Arrow points={[[200, 260], [200, 322], [430, 322], [430, 292]]} tone="rose" dashed />
      <Label x={315} y={316} size={10.5}>domain events (Messaging)</Label>
      <Arrow points={[[823, 290], [823, 372], [110, 372], [110, 262]]} tone="blue" dashed />
      <Label x={470} y={366} size={10.5}>recommendations served back via Client-Server</Label>
      <Label x={450} y={400} size={11}>Read it top-down: one layered client → three connector types → layered services, P&F pipelines, a messaging backbone</Label>
    </Svg>
  )
}
