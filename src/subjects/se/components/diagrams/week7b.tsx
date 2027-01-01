import type { Tone } from '../../types'
import { Arrow, Box, InheritTree, Inherits, Label, Owns, Svg, UmlClass } from './kit'

/** Week 7 · Facade: six conversations become one. */
export function FacadeDiagram() {
  const parts = ['Amplifier', 'Projector', 'Screen', 'PopcornPopper', 'TheaterLights', 'StreamingPlayer']
  return (
    <Svg width={950} height={376} label="Before: the client talks to six home theater components directly. After: the client calls watchMovie on HomeTheaterFacade, and the facade talks to the six components.">
      <Label x={200} y={26} tone="rose" size={14} weight={700}>Before · the client runs the show</Label>
      <Box x={20} y={166} w={100} h={50} tone="rose" title="Client" />
      {parts.map((part, i) => (
        <g key={part}>
          <Arrow points={[[120, 191], [236, 68 + i * 50]]} tone="rose" width={1.6} />
          <Box x={238} y={50 + i * 50} w={150} h={36} rx={8} tone="blue" title={part} titleSize={12.5} />
        </g>
      ))}
      <Label x={200} y={364} size={12}>13 calls, in the right order, in every client</Label>

      <line x1={416} y1={20} x2={416} y2={356} className="svg-line" strokeDasharray="6 6" strokeWidth={1.5} />

      <Label x={680} y={26} tone="teal" size={14} weight={700}>After · one call</Label>
      <Box x={440} y={166} w={90} h={50} tone="teal" title="Client" />
      <Arrow points={[[530, 191], [582, 191]]} tone="teal" />
      <UmlClass x={584} y={157} w={160} tone="teal" name="HomeTheaterFacade" members={['watchMovie(movie)', 'endMovie()']} />
      {parts.map((part, i) => (
        <g key={part}>
          <Arrow points={[[744, 191], [796, 68 + i * 50]]} width={1.4} />
          <Box x={798} y={50 + i * 50} w={138} h={36} rx={8} tone="blue" title={part} titleSize={12.5} />
        </g>
      ))}
      <Label x={690} y={364} size={12}>the order lives in one place; the parts stay reachable if needed</Label>
    </Svg>
  )
}

/** Week 7 · Facade, Adapter and Decorator drawn side by side. */
export function WrappersDiagram() {
  return (
    <Svg width={960} height={420} label="Facade: one class in front of many subsystem classes. Adapter: implements the Target interface and delegates to one Adaptee. Decorator: implements Component and also holds a Component, so decorators can be stacked.">
      <Label x={150} y={24} tone="blue" size={14} weight={700}>Facade · simplify</Label>
      <UmlClass x={20} y={48} w={76} tone="amber" name="Client" />
      <Arrow points={[[96, 61], [134, 61]]} />
      <UmlClass x={136} y={42} w={144} tone="blue" name="Facade" members={['operationA()', 'operationB()']} />
      <g>
        <rect x={18} y={190} width={268} height={140} rx={10} fill="none" className="svg-line" strokeWidth={1.4} strokeDasharray="5 5" />
        <Label x={30} y={208} anchor="start" mono size={11}>subsystem</Label>
        <Arrow points={[[180, 110], [90, 226]]} tone="blue" />
        <Arrow points={[[208, 110], [214, 226]]} tone="blue" />
        <Arrow points={[[194, 110], [152, 282]]} tone="blue" />
        <UmlClass x={34} y={228} w={104} tone="blue" name="Class1" />
        <UmlClass x={166} y={228} w={104} tone="blue" name="Class2" />
        <UmlClass x={100} y={284} w={104} tone="blue" name="Class3" />
      </g>
      <Label x={150} y={362} size={12}>one object → many objects</Label>
      <Label x={150} y={380} size={12}>a new, simpler interface</Label>
      <Label x={150} y={402} tone="blue" weight={700}>does not stack</Label>

      <line x1={308} y1={20} x2={308} y2={404} className="svg-line" strokeDasharray="6 6" strokeWidth={1.5} />

      <Label x={470} y={24} tone="violet" size={14} weight={700}>Adapter · convert</Label>
      <UmlClass x={328} y={56} w={76} tone="amber" name="Client" />
      <Arrow points={[[404, 69], [456, 69]]} />
      <UmlClass x={458} y={42} w={146} tone="violet" stereotype="interface" name="Target" members={['request()']} />
      <Inherits points={[[531, 168], [531, 107]]} dashed tone="violet" />
      <UmlClass x={458} y={168} w={146} tone="violet" name="Adapter" members={['request()']} />
      <Arrow points={[[531, 221], [531, 276]]} tone="violet" />
      <Label x={540} y={252} anchor="start" tone="violet">has-a</Label>
      <UmlClass x={458} y={278} w={146} tone="rose" name="Adaptee" members={['specificRequest()']} />
      <Label x={388} y={188} mono size={11}>request() calls</Label>
      <Label x={388} y={204} mono size={11}>specificRequest()</Label>
      <Label x={470} y={362} size={12}>one object, different interface</Label>
      <Label x={470} y={380} size={12}>the one the client expects</Label>
      <Label x={470} y={402} tone="violet" weight={700}>rarely stacks</Label>

      <line x1={632} y1={20} x2={632} y2={404} className="svg-line" strokeDasharray="6 6" strokeWidth={1.5} />

      <Label x={796} y={24} tone="teal" size={14} weight={700}>Decorator · add</Label>
      <UmlClass x={716} y={42} w={146} tone="teal" stereotype="abstract" name="Component" members={['operation()']} />
      <InheritTree parent={[789, 107]} childX={[706, 842]} childY={168} bus={138} tone="teal" />
      <UmlClass x={644} y={168} w={124} tone="teal" name="Concrete" members={['operation()']} />
      <UmlClass x={778} y={168} w={138} tone="teal" stereotype="abstract" name="Decorator" members={['wrapped: Component', 'operation()']} marked={[0]} />
      <Arrow points={[[916, 200], [938, 200], [938, 74], [862, 74]]} tone="teal" />
      <Label x={932} y={154} anchor="end" tone="teal">has-a</Label>
      <Inherits points={[[847, 290], [847, 248]]} tone="teal" />
      <UmlClass x={768} y={290} w={158} tone="teal" name="ConcreteDecorator" members={['operation() + extra']} />
      <Label x={796} y={362} size={12}>one object, same interface</Label>
      <Label x={796} y={380} size={12}>IS-A and HAS-A Component</Label>
      <Label x={796} y={402} tone="teal" weight={700}>stacks: Mocha(Whip(DarkRoast))</Label>
    </Svg>
  )
}

/** Week 7 · Template Method: a fixed order of steps with gaps the subclasses fill. */
export function TemplateMethodDiagram() {
  const steps: Array<{ name: string; kind: string; tone: Tone; coffee?: string; tea?: string }> = [
    { name: 'boilWater()', kind: 'concrete', tone: 'blue' },
    { name: 'brew()', kind: 'abstract', tone: 'violet', coffee: 'drip coffee', tea: 'steep the tea' },
    { name: 'pourInCup()', kind: 'concrete', tone: 'blue' },
    { name: 'customerWantsCondiments()', kind: 'hook', tone: 'amber', coffee: 'asks the user', tea: 'default: true' },
    { name: 'addCondiments()', kind: 'abstract', tone: 'violet', coffee: 'sugar and milk', tea: 'lemon' },
  ]
  return (
    <Svg width={880} height={416} label="prepareRecipe is a final skeleton of five steps. boilWater and pourInCup are fixed in the superclass; brew and addCondiments are abstract and filled by Coffee and Tea; customerWantsCondiments is an optional hook.">
      <g data-tone="blue">
        <rect x={20} y={20} width={360} height={376} rx={14} fill="none" className="svg-tone-stroke" strokeWidth={1.6} />
      </g>
      <Label x={200} y={44} size={14} tone="blue" weight={700}>CaffeineBeverage (abstract)</Label>
      <Label x={200} y={62} mono size={11}>final prepareRecipe()</Label>
      <Label x={530} y={52} size={14} tone="teal" weight={700}>Coffee</Label>
      <Label x={760} y={52} size={14} tone="lime" weight={700}>Tea</Label>
      {steps.map((step, i) => {
        const y = 78 + i * 62
        return (
          <g key={step.name}>
            <Box x={40} y={y} w={320} h={46} rx={8} tone={step.tone} dashed={step.kind !== 'concrete'} title={step.name} titleSize={13} lines={[step.kind === 'concrete' ? 'concrete: written once, here' : step.kind === 'hook' ? 'hook: default here, override is optional' : 'abstract: subclass must fill it']} />
            {i < steps.length - 1 ? <Arrow points={[[200, y + 46], [200, y + 61]]} width={1.6} /> : null}
            {step.coffee ? (
              <g>
                <Arrow points={[[430, y + 23], [364, y + 23]]} tone="teal" dashed />
                <Box x={430} y={y + 4} w={200} h={38} rx={8} tone="teal" title={step.coffee} titleSize={12.5} />
                <Box x={660} y={y + 4} w={200} h={38} rx={8} tone="lime" dashed={step.tea?.startsWith('default')} title={step.tea} titleSize={12.5} />
              </g>
            ) : (
              <Label x={645} y={y + 28} size={12}>inherited, no code needed</Label>
            )}
          </g>
        )
      })}
      <Label x={645} y={398} size={12}>The superclass calls the subclass, never the other way round.</Label>
    </Svg>
  )
}

/** Week 7 · Iterator: the waitress sees two interfaces and no collection. */
export function IteratorDiagram() {
  return (
    <Svg width={910} height={396} label="Waitress uses the Menu interface and the Iterator interface. PancakeHouseMenu creates a PancakeHouseMenuIterator and DinerMenu creates a DinerMenuIterator.">
      <UmlClass x={385} y={14} w={130} tone="amber" stereotype="client" name="Waitress" />
      <Arrow points={[[385, 33], [210, 33], [210, 88]]} tone="amber" />
      <Arrow points={[[515, 33], [690, 33], [690, 88]]} tone="amber" />
      <UmlClass x={110} y={90} w={200} tone="blue" stereotype="interface" name="Menu (aggregate)" members={['createIterator()']} />
      <UmlClass x={590} y={90} w={200} tone="violet" stereotype="interface" name="Iterator" members={['hasNext()', 'next()']} />
      <InheritTree parent={[210, 155]} childX={[115, 325]} childY={240} bus={198} dashed tone="blue" />
      <InheritTree parent={[690, 170]} childX={[575, 795]} childY={240} bus={204} dashed tone="violet" />
      <UmlClass x={20} y={240} w={190} tone="teal" name="PancakeHouseMenu" members={['ArrayList<MenuItem>', 'createIterator()']} />
      <UmlClass x={235} y={240} w={180} tone="rose" name="DinerMenu" members={['MenuItem[ ], max 6', 'createIterator()']} />
      <UmlClass x={485} y={240} w={180} tone="rose" name="DinerMenuIterator" members={['items, position', 'hasNext(), next()']} />
      <UmlClass x={690} y={240} w={205} tone="teal" name="PancakeHouseMenuIterator" members={['items, position', 'hasNext(), next()']} />
      <Arrow points={[[415, 274], [485, 274]]} tone="rose" dashed />
      <Label x={450} y={266} tone="rose" weight={700}>creates</Label>
      <Arrow points={[[115, 308], [115, 346], [792, 346], [792, 310]]} tone="teal" dashed />
      <Label x={450} y={339} tone="teal" weight={700}>creates</Label>
      <Label x={455} y={382} size={12}>Only a menu and its own iterator know how the items are stored.</Label>
    </Svg>
  )
}

/** Week 7 · Composite as an object tree: menus inside menus. */
export function CompositeTreeDiagram() {
  return (
    <Svg width={880} height={366} label="All Menus contains the Pancake House Menu, the Diner Menu and the Café Menu. The Diner Menu contains menu items and a Dessert Menu, which contains Apple Pie, Cheesecake and Sorbet.">
      {[
        [[440, 56], [140, 96]],
        [[440, 56], [440, 96]],
        [[440, 56], [740, 96]],
        [[140, 136], [140, 176]],
        [[440, 136], [350, 176]],
        [[440, 136], [540, 176]],
        [[740, 136], [740, 176]],
        [[540, 216], [390, 256]],
        [[540, 216], [540, 256]],
        [[540, 216], [690, 256]],
      ].map((points, i) => (
        <Arrow key={i} points={points as Array<[number, number]>} head={false} width={1.7} />
      ))}
      <Box x={350} y={16} w={180} h={40} tone="violet" solid title="All Menus" />
      <Box x={50} y={96} w={180} h={40} tone="violet" solid title="Pancake House Menu" titleSize={13} />
      <Box x={350} y={96} w={180} h={40} tone="violet" solid title="Diner Menu" />
      <Box x={650} y={96} w={180} h={40} tone="violet" solid title="Café Menu" />
      <Box x={80} y={176} w={120} h={40} tone="teal" title="MenuItems" titleSize={13} />
      <Box x={290} y={176} w={120} h={40} tone="teal" title="MenuItems" titleSize={13} />
      <Box x={450} y={176} w={180} h={40} tone="violet" solid title="Dessert Menu" />
      <Box x={680} y={176} w={120} h={40} tone="teal" title="MenuItems" titleSize={13} />
      <Box x={330} y={256} w={120} h={40} tone="teal" title="Apple Pie" titleSize={13} />
      <Box x={480} y={256} w={120} h={40} tone="teal" title="Cheesecake" titleSize={13} />
      <Box x={630} y={256} w={120} h={40} tone="teal" title="Sorbet" titleSize={13} />
      <Box x={50} y={276} w={26} h={18} rx={4} tone="violet" solid />
      <Label x={84} y={290} anchor="start">Menu: a composite, has children</Label>
      <Box x={50} y={304} w={26} h={18} rx={4} tone="teal" />
      <Label x={84} y={318} anchor="start">MenuItem: a leaf</Label>
      <Label x={440} y={352} size={12}>allMenus.print() visits every node. A node prints itself, then asks its children to do the same.</Label>
    </Svg>
  )
}

/** Week 7 · Transparent vs safe Composite: where add/remove/getChild live decides when a mistake is caught. */
export function CompositeTwoWaysDiagram() {
  const child = 'add, remove, getChild'
  return (
    <Svg width={940} height={400} label="Transparent composite: add, remove and getChild are declared in MenuComponent, so calling add on a leaf compiles and throws at runtime. Safe composite: they are declared only in Menu, so calling add on a leaf does not compile.">
      <Label x={225} y={24} tone="blue" size={14} weight={700}>1 · Transparent (Head First)</Label>
      <UmlClass x={95} y={42} w={230} tone="blue" stereotype="abstract" name="MenuComponent" marked={[2]} members={['getName()', 'print()', child]} />
      <InheritTree parent={[210, 137]} childX={[100, 315]} childY={206} bus={170} tone="blue" />
      <UmlClass x={15} y={206} w={170} tone="teal" name="MenuItem (leaf)" members={['print()', 'inherits add() → throws']} />
      <UmlClass x={230} y={206} w={170} tone="violet" name="Menu (composite)" members={['children', 'print()', child]} />
      <Owns points={[[400, 240], [436, 240], [436, 84], [325, 84]]} tone="violet" />
      <Label x={430} y={166} anchor="end" tone="violet">children</Label>
      <Label x={225} y={324} mono size={11}>menuItem.add(x)</Label>
      <Box x={60} y={336} w={120} h={40} rx={8} tone="teal" title="compiles ✓" titleSize={12.5} />
      <Arrow points={[[180, 356], [222, 356]]} />
      <Box x={224} y={336} w={190} h={40} rx={8} tone="rose" title="throws at runtime ✗" titleSize={12.5} />

      <line x1={470} y1={16} x2={470} y2={386} className="svg-line" strokeDasharray="6 6" strokeWidth={1.5} />

      <Label x={700} y={24} tone="amber" size={14} weight={700}>2 · Safe (GoF alternative)</Label>
      <UmlClass x={570} y={57} w={230} tone="blue" stereotype="abstract" name="MenuComponent" members={['getName()', 'print()']} />
      <InheritTree parent={[685, 137]} childX={[575, 790]} childY={206} bus={170} tone="blue" />
      <UmlClass x={490} y={206} w={170} tone="teal" name="MenuItem (leaf)" members={['print()']} />
      <UmlClass x={705} y={206} w={170} tone="violet" name="Menu (composite)" marked={[2]} members={['children', 'print()', child]} />
      <Owns points={[[875, 240], [911, 240], [911, 94], [800, 94]]} tone="violet" />
      <Label x={905} y={166} anchor="end" tone="violet">children</Label>
      <Label x={700} y={324} mono size={11}>menuItem.add(x)</Label>
      <Box x={600} y={336} w={200} h={40} rx={8} tone="rose" title="does not compile ✗" titleSize={12.5} />
    </Svg>
  )
}

/** Week 7 · The build pipeline: eight patterns, each answering one change request. */
export function BuildPipelineDiagram() {
  return (
    <Svg width={950} height={492} label="Pipeline is the facade and uses TaskFactory to create Task commands. AbstractTask implements Task as a template method and notifies TaskListener observers. ShellTask and the TaskGroup composite extend AbstractTask. TaskGroup holds child tasks and delegates to an ExecutionStrategy: Sequential, Parallel or FailFast.">
      <UmlClass x={20} y={20} w={180} tone="lime" stereotype="Facade" name="Pipeline" members={['run(yamlFile)']} />
      <Arrow points={[[110, 85], [110, 150]]} tone="lime" />
      <Label x={120} y={122} anchor="start">uses</Label>
      <UmlClass x={20} y={152} w={180} tone="amber" stereotype="Factory" name="TaskFactory" members={['fromYaml(file): Task', 'create(spec): Task']} />
      <Arrow points={[[200, 192], [250, 192], [250, 60], [308, 60]]} tone="amber" dashed />
      <Label x={256} y={138} anchor="start" size={11}>creates</Label>

      <UmlClass x={310} y={20} w={190} tone="violet" stereotype="interface · Command" name="Task" members={['execute()', 'undo()']} />
      <Inherits points={[[405, 152], [405, 100]]} dashed tone="violet" />
      <UmlClass x={300} y={152} w={210} tone="blue" stereotype="abstract · Template Method" name="AbstractTask" members={['execute()  {final}', 'before(), after()', 'doRun()  {abstract}', 'listeners']} />
      <InheritTree parent={[405, 262]} childX={[310, 500]} childY={340} bus={302} tone="blue" />
      <UmlClass x={245} y={340} w={130} tone="blue" name="ShellTask" members={['doRun()', 'undo()']} />
      <UmlClass x={400} y={340} w={200} tone="teal" stereotype="Composite + Iterator" name="TaskGroup" members={['children: List<Task>', 'strategy', 'add(task)', 'iterator()']} />
      <Owns points={[[600, 366], [632, 366], [632, 60], [502, 60]]} tone="teal" />
      <Label x={626} y={310} anchor="end" tone="teal" size={11}>children 0..*</Label>

      <UmlClass x={710} y={20} w={210} tone="rose" stereotype="interface · Observer" name="TaskListener" members={['onStarted(t)', 'onFinished(t, duration)', 'onFailed(t, error)']} />
      <Arrow points={[[510, 200], [670, 200], [670, 66], [708, 66]]} tone="rose" />
      <Label x={560} y={192} tone="rose" size={11}>notifies 0..*</Label>
      <InheritTree parent={[815, 115]} childX={[755, 875]} childY={170} bus={146} dashed tone="rose" />
      <UmlClass x={700} y={170} w={110} tone="rose" name="IdeListener" />
      <UmlClass x={820} y={170} w={110} tone="rose" name="SlackListener" />

      <UmlClass x={710} y={280} w={210} tone="amber" stereotype="interface · Strategy" name="ExecutionStrategy" members={['run(Iterator<Task>)']} />
      <Arrow points={[[600, 424], [670, 424], [670, 312], [708, 312]]} tone="amber" />
      <Label x={664} y={440} anchor="end" tone="amber" size={11}>delegates</Label>
      <InheritTree parent={[815, 345]} childX={[735, 825, 905]} childY={404} bus={376} dashed tone="amber" />
      <UmlClass x={690} y={404} w={90} tone="amber" name="Sequential" />
      <UmlClass x={790} y={404} w={70} tone="amber" name="Parallel" />
      <UmlClass x={870} y={404} w={70} tone="amber" name="FailFast" />
      <Label x={475} y={480} size={12}>Pipeline also picks the strategy and registers the listeners, so CI sees only run(&quot;build.yaml&quot;).</Label>
    </Svg>
  )
}

/** Week 7 · SmartHome Hub: where each pattern sits in the worked solution. */
export function SmartHomeDiagram() {
  return (
    <Svg width={940} height={506} label="SmartHomeHub is the facade. It runs commands through a history. Commands act on the zone tree of devices, and devices talk through a ProtocolDriver. ProtocolFactory creates a matching driver and pairing procedure. Sensors notify dashboards, which hold alert rules.">
      <Box x={340} y={16} w={260} h={64} tone="lime" title="SmartHomeHub" lines={['Facade · goodnight(), leaveHome()']} />

      <Label x={130} y={114} mono size={11}>MONITORING</Label>
      <Box x={20} y={130} w={220} h={64} tone="rose" title="Sensor" lines={['Observer · subject']} />
      <Arrow points={[[130, 194], [130, 256]]} tone="rose" />
      <Label x={140} y={230} anchor="start" tone="rose" weight={700}>onReading(r)</Label>
      <Box x={20} y={258} w={220} h={64} tone="rose" title="Dashboard" lines={['Observer · observer']} />
      <Arrow points={[[130, 322], [130, 384]]} tone="amber" />
      <Label x={140} y={358} anchor="start" tone="amber" weight={700}>check(r)</Label>
      <Box x={20} y={386} w={220} h={78} tone="amber" title="AlertRule" lines={['Strategy', 'Threshold, RateOfChange']} />

      <Label x={480} y={114} anchor="start" mono size={11}>CONTROL</Label>
      <Arrow points={[[470, 80], [470, 128]]} tone="lime" />
      <Box x={340} y={130} w={260} h={64} tone="violet" title="CommandHistory → Command" titleSize={13.5} lines={['Command · undo, redo, macro']} />
      <Arrow points={[[470, 194], [470, 256]]} tone="violet" />
      <Label x={480} y={230} anchor="start" tone="violet" weight={700}>execute / undo</Label>
      <Box x={340} y={258} w={260} h={64} tone="teal" title="Zone ▸ Zone ▸ Device" lines={['Composite + Iterator · turnOffAll()']} />
      <Arrow points={[[470, 322], [470, 384]]} tone="teal" />
      <Label x={480} y={358} anchor="start" tone="teal" weight={700}>send(id, message)</Label>
      <Box x={340} y={386} w={260} h={78} tone="blue" title="ProtocolDriver" lines={['HueDriver, ZigbeeDriver']} />

      <Label x={796} y={114} anchor="end" mono size={11}>DEVICES BY REGION</Label>
      <Box x={690} y={130} w={230} h={64} tone="blue" title="ProtocolFactory" lines={['Abstract Factory']} />
      <Arrow points={[[720, 194], [720, 225], [650, 225], [650, 425], [602, 425]]} tone="blue" dashed />
      <Arrow points={[[805, 194], [805, 256]]} tone="blue" dashed />
      <Label x={815} y={230} anchor="start" tone="blue" weight={700}>creates</Label>
      <Box x={690} y={258} w={230} h={100} tone="amber" title="DevicePairing" lines={['Template Method', 'connect → auth → config', '→ [hook] calibrate']} />
      <Arrow points={[[600, 48], [805, 48], [805, 128]]} tone="lime" />
      <Label x={700} y={40} tone="lime" weight={700}>addDevice(…)</Label>
      <Label x={470} y={494} size={12}>Dashed arrows create objects; solid arrows call them. Each box changes for one reason.</Label>
    </Svg>
  )
}
