import { Arrow, Box, Label, Svg } from './kit'

/** Training case 7 · LiveCast (live streaming): container view with the media path, control APIs, chat pub/sub and events. */
export function LiveDiagram() {
  const row1 = 60
  const w = 105
  const xs = [16, 143, 270, 397, 524, 651, 778]
  const media = [
    { title: 'Streamer', lines: ['OBS · RTMP/SRT'], tone: 'blue' as const },
    { title: 'Ingest edge', lines: ['stream-key check'], tone: 'teal' as const },
    { title: 'Transcoder', lines: ['ladder × 5'], tone: 'violet' as const },
    { title: 'Packager', lines: ['LL-HLS parts'], tone: 'violet' as const },
    { title: 'Origin', lines: ['+ origin shield'], tone: 'amber' as const },
    { title: 'CDN edges', lines: ['multi-CDN'], tone: 'amber' as const },
    { title: 'Viewer apps', lines: ['player · ABR'], tone: 'blue' as const },
  ]
  return (
    <Svg
      width={900}
      height={440}
      label="LiveCast container view. Top row, the media path from left to right: streamer, ingest edge, transcoder, packager, origin, CDN edges, viewer apps. Transcoder and packager form a real-time pipe-and-filter; origin, CDN and viewers are client-server through a CDN. The packager also records to VOD and clips. Middle row: viewer apps call the API gateway, which calls the layered domain services for channels, playback tokens, subscriptions and ads. Bottom row: viewer apps hold a WebSocket to chat edges, which exchange messages with the chat pub/sub; an AutoMod filter sits on the pub/sub; domain services publish events asynchronously to a durable event bus that feeds the data platform and payouts."
    >
      {/* style bands over the media path */}
      <Label x={132} y={34} size={11.5} weight={700} tone="teal">Client-Server (ingest)</Label>
      <Label x={386} y={34} size={11.5} weight={700} tone="violet">Pipe-and-Filter · real time</Label>
      <Label x={703} y={34} size={11.5} weight={700} tone="amber">Client-Server + CDN</Label>
      <g data-tone="violet">
        <rect x={262} y={46} width={248} height={82} rx={14} fill="none" className="svg-tone-stroke" strokeWidth={1.4} strokeDasharray="6 5" />
      </g>

      {media.map((box, i) => (
        <Box key={box.title} x={xs[i]} y={row1} w={w} h={60} tone={box.tone} title={box.title} lines={box.lines} titleSize={12.5} />
      ))}
      {xs.slice(0, -1).map((x, i) => (
        <Arrow key={x} points={[[x + w, row1 + 30], [xs[i + 1], row1 + 30]]} />
      ))}
      <Label x={134} y={140} size={10.5}>push stream</Label>
      <Label x={764} y={140} size={10.5}>HTTP segments</Label>

      {/* recording branch */}
      <Arrow points={[[449, 120], [449, 160], [106, 160], [106, 198]]} tone="lime" dashed />
      <Label x={280} y={154} size={10.5} tone="lime">record</Label>
      <Box x={16} y={200} w={180} h={56} tone="lime" title="VOD & clips" lines={['P&F batch · object store']} titleSize={12.5} />

      {/* control path */}
      <Arrow points={[[830, 120], [830, 198]]} both />
      <Label x={822} y={168} size={10.5} anchor="end">control (REST)</Label>
      <Box x={778} y={200} w={105} h={56} tone="teal" title="API gateway" lines={['auth · BFF']} titleSize={12.5} />
      <Arrow points={[[778, 228], [758, 228]]} />
      <Box x={397} y={200} w={359} h={56} tone="teal" title="Domain services (layered)" lines={['channels · playback tokens · subscriptions · ads']} titleSize={12.5} />
      <Label x={590} y={276} size={11.5} weight={700} tone="teal">Client-Server · Layered services</Label>

      {/* chat path */}
      <Arrow points={[[883, 90], [894, 90], [894, 358], [875, 358]]} both />
      <Label x={889} y={312} size={10.5} anchor="end">WebSocket</Label>
      <Box x={778} y={330} w={95} h={56} tone="rose" title="Chat edges" lines={['fan-out']} titleSize={12.5} />
      <Arrow points={[[778, 358], [742, 358]]} both />
      <Box x={600} y={330} w={140} h={56} tone="rose" title="Chat pub/sub" lines={['sharded rooms']} titleSize={12.5} />
      <Arrow points={[[600, 358], [572, 358]]} both />
      <Box x={440} y={330} w={130} h={56} tone="rose" title="AutoMod" lines={['filter · rules']} titleSize={12.5} />

      {/* events */}
      <Arrow points={[[470, 256], [470, 300], [305, 300], [305, 328]]} dashed />
      <Label x={388} y={294} size={10.5}>events (async)</Label>
      <Box x={230} y={330} w={150} h={56} tone="amber" title="Event bus" lines={['durable · at-least-once']} titleSize={12.5} />
      <Arrow points={[[230, 358], [198, 358]]} dashed />
      <Box x={16} y={330} w={180} h={56} tone="amber" title="Data & payouts" lines={['P&F batch']} titleSize={12.5} />

      <Label x={556} y={410} size={11.5} weight={700} tone="rose">Messaging · pub/sub for chat, durable bus for events</Label>
      <Label x={450} y={432} size={10.5}>solid = synchronous or streaming · dashed = asynchronous</Label>
    </Svg>
  )
}
