import type { Tone } from '../../types'
import { Arrow, Box, InheritTree, Inherits, Label, Svg, UmlClass } from './kit'

/** Week 7 · Strategy: Duck delegates flying and quacking to interchangeable behaviour objects. */
export function StrategyDiagram() {
  return (
    <Svg width={900} height={452} label="Duck has a FlyBehavior and a QuackBehavior. FlyWithWings, FlyNoWay and FlyRocketPowered implement FlyBehavior; Quack, Squeak and MuteQuack implement QuackBehavior. MallardDuck and RubberDuck extend Duck.">
      <UmlClass x={20} y={30} w={250} tone="blue" stereotype="abstract" name="Duck" marked={[0, 1]} members={['flyBehavior: FlyBehavior', 'quackBehavior: QuackBehavior', 'performFly()', 'performQuack()', 'setFlyBehavior(fb)', 'setQuackBehavior(qb)', 'display()  {abstract}']} />
      <InheritTree parent={[145, 185]} childX={[77, 213]} childY={300} bus={245} />
      <UmlClass x={20} y={300} w={115} tone="blue" name="MallardDuck" members={['display()']} />
      <UmlClass x={155} y={300} w={115} tone="blue" name="RubberDuck" members={['display()']} />

      <Arrow points={[[270, 62], [550, 62]]} tone="teal" />
      <Label x={400} y={54} tone="teal" weight={700}>HAS-A (delegates)</Label>
      <Arrow points={[[270, 165], [330, 165], [330, 282], [550, 282]]} tone="violet" />
      <Label x={440} y={274} tone="violet" weight={700}>HAS-A (delegates)</Label>

      <UmlClass x={550} y={30} w={180} tone="teal" stereotype="interface" name="FlyBehavior" members={['fly()']} />
      <InheritTree parent={[640, 95]} childX={[475, 640, 805]} childY={145} bus={124} dashed tone="teal" />
      <UmlClass x={400} y={145} w={150} tone="teal" name="FlyWithWings" members={['fly()']} />
      <UmlClass x={565} y={145} w={150} tone="teal" name="FlyNoWay" members={['fly()']} />
      <UmlClass x={730} y={145} w={150} tone="amber" name="FlyRocketPowered" members={['fly()']} />

      <UmlClass x={550} y={250} w={180} tone="violet" stereotype="interface" name="QuackBehavior" members={['quack()']} />
      <InheritTree parent={[640, 315]} childX={[475, 640, 805]} childY={365} bus={344} dashed tone="violet" />
      <UmlClass x={400} y={365} w={150} tone="violet" name="Quack" members={['quack()']} />
      <UmlClass x={565} y={365} w={150} tone="violet" name="Squeak" members={['quack()']} />
      <UmlClass x={730} y={365} w={150} tone="violet" name="MuteQuack" members={['quack()']} />

      <Label x={20} y={400} anchor="start" size={11}>solid line + hollow triangle: extends</Label>
      <Label x={20} y={418} anchor="start" size={11}>dashed line + hollow triangle: implements</Label>
      <Label x={20} y={436} anchor="start" size={11}>solid arrow: has-a</Label>
    </Svg>
  )
}

/** Week 7 · Observer, class view: the subject only knows the Observer interface. */
export function ObserverDiagram() {
  return (
    <Svg width={910} height={350} label="WeatherData implements Subject and keeps a list of Observer objects. CurrentConditionsDisplay, StatisticsDisplay, ForecastDisplay and a new HeatIndexDisplay all implement Observer.">
      <UmlClass x={30} y={30} w={210} tone="blue" stereotype="interface" name="Subject" members={['registerObserver(o)', 'removeObserver(o)', 'notifyObservers()']} />
      <UmlClass x={490} y={30} w={190} tone="violet" stereotype="interface" name="Observer" members={['update(t, h, p)']} />
      <Arrow points={[[240, 62], [490, 62]]} tone="violet" />
      <Label x={365} y={54} tone="violet" weight={700}>notifies 0..*</Label>
      <Inherits points={[[135, 220], [135, 125]]} dashed tone="blue" />
      <UmlClass x={30} y={220} w={210} tone="blue" name="WeatherData" members={['observers: List<Observer>', 'setMeasurements(t, h, p)', 'notifyObservers()']} />
      <InheritTree parent={[585, 95]} childX={[375, 535, 667, 812]} childY={220} bus={160} dashed tone="violet" />
      <UmlClass x={280} y={220} w={190} tone="teal" name="CurrentConditionsDisplay" members={['update(t, h, p)', 'display()']} />
      <UmlClass x={480} y={220} w={124} tone="teal" name="StatisticsDisplay" members={['update(t, h, p)', 'display()']} />
      <UmlClass x={614} y={220} w={116} tone="teal" name="ForecastDisplay" members={['update(t, h, p)', 'display()']} />
      <UmlClass x={740} y={220} w={144} tone="amber" dashed name="HeatIndexDisplay" members={['update(t, h, p)', 'display()']} />
      <Label x={812} y={306} tone="amber" weight={700}>NEW: one class</Label>
      <Label x={455} y={338} size={12}>WeatherData never names a concrete display, so adding one costs zero edits to WeatherData.</Label>
    </Svg>
  )
}

/** Week 7 · Observer, time view: one setMeasurements call fans out to every registered display. */
export function ObserverSequenceDiagram() {
  const lanes: Array<{ x: number; name: string; tone: Tone }> = [
    { x: 150, name: 'WeatherData', tone: 'blue' },
    { x: 430, name: 'CurrentConditions', tone: 'teal' },
    { x: 690, name: 'Statistics', tone: 'teal' },
  ]
  const self = (x: number, y: number, text: string, tone: Tone) => (
    <g>
      <Arrow points={[[x, y], [x + 34, y], [x + 34, y + 20], [x + 4, y + 20]]} tone={tone} />
      <Label x={x + 42} y={y + 14} anchor="start" tone={tone}>{text}</Label>
    </g>
  )
  return (
    <Svg width={840} height={372} label="Sequence: setMeasurements(80, 65, 30.4) makes WeatherData notify its observers; it calls update on CurrentConditions, which displays, then update on Statistics, which displays.">
      {lanes.map((lane) => (
        <g key={lane.name}>
          <line x1={lane.x} y1={56} x2={lane.x} y2={336} className="svg-ink-stroke" strokeDasharray="4 5" strokeWidth={1.4} />
          <Box x={lane.x - 80} y={20} w={160} h={38} tone={lane.tone} title={lane.name} titleSize={13} />
        </g>
      ))}
      <Arrow points={[[20, 88], [146, 88]]} tone="amber" />
      <Label x={14} y={80} anchor="start" size={11} tone="amber" weight={700}>setMeasurements</Label>
      <Label x={14} y={104} anchor="start" size={11}>(80, 65, 30.4)</Label>
      {self(150, 112, 'notifyObservers()', 'blue')}
      <Arrow points={[[150, 168], [426, 168]]} tone="violet" />
      <Label x={290} y={160} tone="violet" weight={700}>update(80, 65, 30.4)</Label>
      {self(430, 184, 'display()', 'teal')}
      <Arrow points={[[150, 244], [686, 244]]} tone="violet" />
      <Label x={290} y={236} tone="violet" weight={700}>update(80, 65, 30.4)</Label>
      {self(690, 260, 'display()', 'teal')}
      <g data-tone="violet">
        <rect x={96} y={142} width={726} height={156} rx={10} fill="none" className="svg-tone-stroke" strokeWidth={1.2} strokeDasharray="3 5" />
        <text x={106} y={291} fontSize={11} className="svg-mono">loop: for each observer in the list</text>
      </g>
      <Label x={420} y={360} size={12}>Push style: the subject sends the three values; nobody polls.</Label>
    </Svg>
  )
}

/** Week 7 · Factory Method: parallel creator and product hierarchies. */
export function FactoryMethodDiagram() {
  return (
    <Svg width={920} height={410} label="PizzaStore declares the abstract createPizza method and is extended by NYPizzaStore and ChicagoPizzaStore. Each store creates its own family of pizzas, and every pizza extends the abstract Pizza.">
      <Label x={230} y={18} mono size={11}>CREATORS</Label>
      <UmlClass x={110} y={28} w={240} tone="blue" stereotype="abstract" name="PizzaStore" marked={[1]} members={['orderPizza()  {final}', 'createPizza(type)  {abstract}']} />
      <InheritTree parent={[230, 108]} childX={[105, 345]} childY={180} bus={146} tone="blue" />
      <UmlClass x={20} y={180} w={170} tone="teal" name="NYPizzaStore" members={['createPizza(type)']} />
      <UmlClass x={260} y={180} w={170} tone="amber" name="ChicagoPizzaStore" members={['createPizza(type)']} />

      <Label x={700} y={18} mono size={11}>PRODUCTS</Label>
      <UmlClass x={610} y={28} w={180} tone="violet" stereotype="abstract" name="Pizza" members={['prepare()', 'bake()', 'cut()', 'box()']} />
      <InheritTree parent={[700, 138]} childX={[590, 810]} childY={196} bus={168} tone="violet" />
      {[
        { x: 490, tone: 'amber' as Tone, style: 'Chicago style', items: ['ChicagoStyleCheesePizza', 'ChicagoStyleClamPizza'] },
        { x: 710, tone: 'teal' as Tone, style: 'New York style', items: ['NYStyleCheesePizza', 'NYStyleClamPizza'] },
      ].map((group) => (
        <g key={group.style} data-tone={group.tone}>
          <rect x={group.x} y={196} width={200} height={112} rx={10} fill="none" className="svg-tone-stroke" strokeWidth={1.4} strokeDasharray="5 5" />
          <text x={group.x + 100} y={214} textAnchor="middle" fontSize={11} className="svg-mono">{group.style}</text>
          <UmlClass x={group.x + 8} y={224} w={184} tone={group.tone} name={group.items[0]} />
          <UmlClass x={group.x + 8} y={264} w={184} tone={group.tone} name={group.items[1]} />
        </g>
      ))}
      <Arrow points={[[345, 233], [345, 338], [590, 338], [590, 310]]} tone="amber" dashed />
      <Label x={462} y={331} tone="amber" weight={700}>creates</Label>
      <Arrow points={[[105, 233], [105, 372], [810, 372], [810, 310]]} tone="teal" dashed />
      <Label x={462} y={365} tone="teal" weight={700}>creates</Label>
      <Label x={460} y={400} size={12}>orderPizza() only ever sees a Pizza. Each store decides which one.</Label>
    </Svg>
  )
}

/** Week 7 · Abstract Factory: each concrete factory makes one matching row of products. */
export function AbstractFactoryDiagram() {
  const columns = [
    { x: 478, name: 'Dough', ny: 'ThinCrust', chicago: 'ThickCrust' },
    { x: 622, name: 'Sauce', ny: 'Marinara', chicago: 'PlumTomato' },
    { x: 766, name: 'Cheese', ny: 'Reggiano', chicago: 'Mozzarella' },
  ]
  return (
    <Svg width={920} height={470} label="A Pizza has a PizzaIngredientFactory. NYPizzaIngredientFactory creates thin crust dough, marinara sauce and Reggiano cheese; ChicagoPizzaIngredientFactory creates thick crust dough, plum tomato sauce and mozzarella.">
      <UmlClass x={40} y={20} w={250} tone="violet" stereotype="abstract" name="Pizza" marked={[0]} members={['ingredientFactory', 'prepare()  {abstract}']} />
      <Arrow points={[[165, 100], [165, 158]]} tone="violet" />
      <Label x={175} y={134} anchor="start" tone="violet" weight={700}>HAS-A</Label>
      <UmlClass x={40} y={160} w={250} tone="blue" stereotype="interface" name="PizzaIngredientFactory" members={['createDough()', 'createSauce()', 'createCheese()', 'createClam()']} />
      <Arrow points={[[40, 346], [18, 346]]} head={false} dashed width={1.7} tone="blue" />
      <Arrow points={[[40, 416], [18, 416], [18, 215]]} head={false} dashed width={1.7} tone="blue" />
      <Inherits points={[[18, 215], [40, 215]]} tone="blue" />
      <UmlClass x={40} y={333} w={250} tone="teal" name="NYPizzaIngredientFactory" />
      <UmlClass x={40} y={403} w={250} tone="amber" name="ChicagoPizzaIngredientFactory" />

      {columns.map((column) => (
        <g key={column.name}>
          <UmlClass x={column.x} y={196} w={124} tone="blue" stereotype="interface" name={column.name} />
          <Inherits points={[[column.x + 62, 330], [column.x + 62, 234]]} dashed tone="blue" />
          <Arrow points={[[column.x + 124, 416], [column.x + 134, 416], [column.x + 134, 284], [column.x + 62, 284]]} head={false} dashed width={1.7} tone="blue" />
        </g>
      ))}
      {[
        { y: 316, tone: 'teal' as Tone, key: 'ny' as const, label: 'New York family' },
        { y: 386, tone: 'amber' as Tone, key: 'chicago' as const, label: 'Chicago family' },
      ].map((row) => (
        <g key={row.label} data-tone={row.tone}>
          <rect x={462} y={row.y} width={446} height={60} rx={10} className="svg-tone-fill svg-tone-stroke" strokeWidth={1.3} strokeDasharray="5 5" />
          <Arrow points={[[290, row.y + 30], [460, row.y + 30]]} tone={row.tone} dashed />
          <Label x={375} y={row.y + 22} tone={row.tone} weight={700}>creates all</Label>
          {columns.map((column) => (
            <UmlClass key={column.name} x={column.x} y={row.y + 17} w={124} tone={row.tone} name={column[row.key]} />
          ))}
        </g>
      ))}
      <Label x={685} y={150} size={12}>columns = kinds of product</Label>
      <Label x={685} y={168} size={12}>rows = matching families</Label>
      <Label x={685} y={464} size={12}>Swap the factory and the whole row changes together.</Label>
    </Svg>
  )
}

/** Week 7 · Command: the remote calls execute() and never meets the light. */
export function CommandDiagram() {
  return (
    <Svg width={910} height={392} label="The client creates LightOnCommand, binds it to the Light receiver and loads it into the RemoteControl invoker. The remote only knows the Command interface with execute and undo. LightOnCommand, NoCommand and MacroCommand implement it.">
      <UmlClass x={20} y={36} w={130} tone="amber" stereotype="client" name="Setup code" />
      <UmlClass x={260} y={20} w={230} tone="blue" stereotype="invoker" name="RemoteControl" members={['onCommands: Command[ ]', 'setCommand(slot, on, off)', 'onButtonWasPushed(slot)', 'undoButtonWasPushed()']} />
      <UmlClass x={630} y={20} w={180} tone="violet" stereotype="interface" name="Command" members={['execute()', 'undo()']} />
      <Arrow points={[[150, 56], [260, 56]]} tone="amber" />
      <Label x={205} y={48} tone="amber" weight={700}>loads</Label>
      <Arrow points={[[490, 60], [630, 60]]} tone="blue" />
      <Label x={560} y={52} tone="blue" weight={700}>calls execute()</Label>

      <InheritTree parent={[720, 100]} childX={[490, 680, 826]} childY={250} bus={176} dashed tone="violet" />
      <UmlClass x={380} y={250} w={220} tone="violet" name="LightOnCommand" members={['light: Light', 'execute() → light.on()', 'undo() → light.off()']} />
      <UmlClass x={615} y={250} w={130} tone="violet" name="NoCommand" members={['execute() { }', 'undo() { }']} />
      <UmlClass x={760} y={250} w={132} tone="violet" name="MacroCommand" members={['commands[ ]', 'execute() in order', 'undo() reversed']} />

      <Arrow points={[[120, 74], [120, 208], [430, 208], [430, 250]]} tone="amber" dashed />
      <Label x={280} y={200} tone="amber" weight={700}>creates, binds the receiver</Label>
      <UmlClass x={20} y={250} w={170} tone="teal" stereotype="receiver" name="Light" members={['on()', 'off()']} />
      <Arrow points={[[380, 292], [190, 292]]} tone="teal" />
      <Label x={285} y={284} tone="teal" weight={700}>does the real work</Label>
      <Label x={455} y={374} size={12}>No arrow goes from RemoteControl to Light: the requester and the performer never meet.</Label>
    </Svg>
  )
}

/** Week 7 · Undo and redo as two stacks, in three moments. */
export function UndoRedoDiagram() {
  const panels: Array<{ title: string; note: string[]; undo: string[]; redo: string[]; fresh?: string; tone: Tone }> = [
    { title: '1 · after four commands', note: ['each run: execute, push on undo'], undo: ["Type('Hel')", "Type('lo')", 'Bold(word)', 'Delete(line 3)'], redo: [], tone: 'blue' },
    { title: '2 · undo()', note: ['pop, call undo(), push on redo'], undo: ["Type('Hel')", "Type('lo')", 'Bold(word)'], redo: ['Delete(line 3)'], fresh: 'Delete(line 3)', tone: 'violet' },
    { title: "3 · a new command: Type('!')", note: ['redo is cleared: history forked'], undo: ["Type('Hel')", "Type('lo')", 'Bold(word)', "Type('!')"], redo: [], fresh: "Type('!')", tone: 'teal' },
  ]
  return (
    <Svg width={930} height={300} label="Undo and redo stacks at three moments. After four commands the undo stack holds all four. After one undo, Delete moves to the redo stack. After a new command, the redo stack is cleared.">
      {panels.map((panel, p) => {
        const x = 14 + p * 306
        return (
          <g key={panel.title} data-tone={panel.tone}>
            <rect x={x} y={12} width={290} height={276} rx={14} fill="none" className="svg-line" strokeWidth={1.4} />
            <text x={x + 145} y={36} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-tone-text">{panel.title}</text>
            {(['undo', 'redo'] as const).map((stack, s) => {
              const sx = x + 14 + s * 134
              return (
                <g key={stack}>
                  <path d={`M ${sx} 84 V 232 H ${sx + 126} V 84`} fill="none" className="svg-ink-stroke" strokeWidth={1.6} />
                  <text x={sx + 63} y={68} textAnchor="middle" fontSize={11} className="svg-mono">{`${stack} stack`}</text>
                  {panel[stack].map((command, i) => (
                    <Box key={command} x={sx + 7} y={196 - i * 34} w={112} h={30} rx={6} tone={command === panel.fresh ? 'amber' : 'blue'} title={command} titleSize={11} />
                  ))}
                  {panel[stack].length === 0 ? <text x={sx + 63} y={162} textAnchor="middle" fontSize={11} className="svg-muted">empty</text> : null}
                </g>
              )
            })}
            {panel.note.map((line) => (
              <text key={line} x={x + 145} y={262} textAnchor="middle" fontSize={12} className="svg-muted">{line}</text>
            ))}
          </g>
        )
      })}
    </Svg>
  )
}
