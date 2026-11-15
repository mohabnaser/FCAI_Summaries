import { Arrow, Box, Label, Svg } from './kit'

/** Training case 1 · RideNow container view: interactive services, the driver stream, the event bus and its consumers. */
export function RideHailingDiagram() {
  return (
    <Svg
      width={900}
      height={490}
      label="RideNow container diagram. The rider app calls the API gateway synchronously, which routes to interactive Client-Server services: matching, trip, identity and payments. Matching reads the geo index synchronously and calls an external maps and ETA provider; payments calls an external card provider. The driver app keeps a persistent connection to the driver gateway, which publishes location updates to a pub/sub event bus partitioned by city and receives offers from it. The trip service publishes trip events to the bus. The bus feeds the geo index, a stream pipeline that computes surge per cell, a batch data platform and notifications."
    >
      <Box x={10} y={44} w={150} h={56} tone="blue" title="Rider app" lines={['Layered client']} />
      <Arrow points={[[160, 72], [198, 72]]} both />
      <Label x={179} y={62} size={10.5}>sync</Label>
      <Box x={200} y={44} w={140} h={56} tone="teal" title="API Gateway" lines={['auth · routing']} />
      <Arrow points={[[340, 72], [368, 72]]} />

      <g data-tone="violet">
        <rect x={370} y={10} width={520} height={102} rx={14} className="svg-tone-fill svg-tone-stroke" strokeWidth={1.4} strokeDasharray="6 5" />
      </g>
      <Label x={630} y={27} size={11.5} weight={700} tone="violet">Interactive services · Client-Server, Layered inside</Label>
      <Box x={382} y={36} w={116} h={62} tone="violet" title="Matching" lines={['nearby + ETA']} titleSize={13} />
      <Box x={508} y={36} w={116} h={62} tone="violet" title="Trip" lines={['state machine']} titleSize={13} />
      <Box x={634} y={36} w={116} h={62} tone="violet" title="Identity" lines={['accounts']} titleSize={13} />
      <Box x={760} y={36} w={116} h={62} tone="rose" title="Payments" lines={['ACID ledger']} titleSize={13} />

      <Box x={382} y={160} w={116} h={44} tone="teal" title="Geo index" lines={['latest only']} titleSize={12.5} />
      <Arrow points={[[440, 100], [440, 158]]} both />
      <Label x={448} y={134} size={10.5} anchor="start">sync read</Label>

      <Box x={200} y={150} w={140} h={44} tone="blue" title="Maps / ETA" lines={['external']} titleSize={12.5} dashed />
      <Arrow points={[[382, 88], [362, 88], [362, 172], [342, 172]]} />
      <Box x={760} y={160} w={116} h={44} tone="rose" title="Card provider" lines={['external · PCI']} titleSize={12} dashed />
      <Arrow points={[[818, 100], [818, 158]]} both />

      <Box x={10} y={230} w={150} h={56} tone="blue" title="Driver app" lines={['GPS every 4 s']} />
      <Arrow points={[[160, 258], [198, 258]]} both />
      <Label x={179} y={248} size={10.5}>stream</Label>
      <Box x={200} y={230} w={140} h={56} tone="teal" title="Driver gateway" lines={['persistent conn.']} titleSize={13} />

      <Box x={10} y={310} w={880} h={44} tone="amber" title="Event bus · pub/sub · topics partitioned by city (Messaging)" titleSize={13} />
      <Arrow points={[[270, 288], [270, 308]]} both />
      <Label x={280} y={302} size={10.5} anchor="start">locations ↓ · offers ↑</Label>
      <Arrow points={[[440, 308], [440, 206]]} tone="amber" dashed />
      <Label x={448} y={262} size={10.5} anchor="start">positions</Label>
      <Arrow points={[[590, 100], [590, 308]]} tone="amber" dashed />
      <Label x={598} y={262} size={10.5} anchor="start">trip events</Label>

      <Box x={190} y={390} w={230} h={60} tone="lime" title="Surge pipeline" lines={['Pipe-and-Filter · stream', 'multiplier per cell']} titleSize={13} />
      <Box x={450} y={390} w={210} h={60} tone="lime" title="Data platform" lines={['Pipe-and-Filter · batch']} titleSize={13} />
      <Box x={690} y={390} w={190} h={60} tone="rose" title="Notifications" lines={['push · SMS · email']} titleSize={13} />
      <Arrow points={[[305, 354], [305, 388]]} tone="amber" dashed />
      <Arrow points={[[555, 354], [555, 388]]} tone="amber" dashed />
      <Arrow points={[[785, 354], [785, 388]]} tone="amber" dashed />

      <Label x={450} y={478} size={11}>solid = synchronous request/response · dashed = asynchronous event through the bus · two heads = persistent two-way connection</Label>
    </Svg>
  )
}

/** Training case 2 · CoWrite container view: editor clients, the push tier, one session owner per document, the op log and the event-fed pipelines. */
export function DocsDiagram() {
  return (
    <Svg
      width={900}
      height={450}
      label="CoWrite container diagram. Each editor client keeps a WebSocket to the connection tier, which pushes operations to every editor and routes by document id to the document session service, the single owner that orders operations for a document. The session service checks sharing rules synchronously and appends each operation to the event-sourced operation log with snapshots before acknowledging it. Presence and cursors stay in a separate ephemeral service. Document changes, comments and shares are published to a pub/sub event bus, which feeds a search indexing pipeline, an export and import pipeline and notifications."
    >
      <Box x={10} y={44} w={150} h={64} tone="blue" title="Editor client" lines={['local model', 'offline store']} />
      <Arrow points={[[160, 76], [198, 76]]} both />
      <Label x={180} y={36} size={10.5}>WebSocket</Label>
      <Box x={200} y={44} w={150} h={64} tone="teal" title="Connection tier" lines={['server push', 'route by docId']} titleSize={13} />
      <Arrow points={[[350, 76], [388, 76]]} both />
      <Box x={390} y={30} w={170} h={92} tone="violet" title="Doc session" lines={['one owner per doc', 'orders ops (OT)', 'Client-Server']} titleSize={13.5} />

      <Box x={600} y={30} w={140} h={56} tone="rose" title="Sharing & ACL" lines={['who may edit']} titleSize={13} />
      <Box x={750} y={30} w={140} h={56} tone="blue" title="Docs metadata" lines={['folders · titles']} titleSize={13} />
      <Arrow points={[[560, 58], [598, 58]]} both />
      <Label x={579} y={50} size={10}>check</Label>
      <Box x={600} y={110} w={140} h={56} tone="violet" title="Comments" lines={['threads · suggest']} titleSize={13} />

      <Box x={200} y={170} w={150} h={56} tone="teal" title="Presence" lines={['ephemeral · lossy']} titleSize={13} />
      <Arrow points={[[275, 108], [275, 168]]} both />
      <Box x={390} y={170} w={170} h={56} tone="lime" title="Op log + snapshots" lines={['event-sourced']} titleSize={13} />
      <Arrow points={[[475, 122], [475, 168]]} />
      <Label x={483} y={150} size={10.5} anchor="start">append, then ack</Label>

      <Box x={10} y={270} w={880} h={44} tone="amber" title="Event bus · pub/sub · DocChanged, CommentAdded, DocShared (Messaging)" titleSize={13} />
      <Arrow points={[[475, 226], [475, 268]]} tone="amber" dashed />
      <Label x={483} y={252} size={10.5} anchor="start">DocChanged (debounced)</Label>
      <Arrow points={[[670, 166], [670, 268]]} tone="amber" dashed />

      <Box x={60} y={350} w={220} h={60} tone="lime" title="Search indexing" lines={['Pipe-and-Filter']} titleSize={13} />
      <Box x={340} y={350} w={220} h={60} tone="lime" title="Export / import" lines={['docx · pdf · Pipe-and-Filter']} titleSize={13} />
      <Box x={620} y={350} w={220} h={60} tone="rose" title="Notifications" lines={['email · mentions']} titleSize={13} />
      <Arrow points={[[170, 314], [170, 348]]} tone="amber" dashed />
      <Arrow points={[[450, 314], [450, 348]]} tone="amber" dashed />
      <Arrow points={[[730, 314], [730, 348]]} tone="amber" dashed />

      <Label x={85} y={130} size={10.5}>other editors get</Label>
      <Label x={85} y={144} size={10.5}>ops pushed the same way</Label>
      <Label x={450} y={438} size={11}>solid = synchronous · dashed = asynchronous event · two heads = persistent two-way connection</Label>
    </Svg>
  )
}
