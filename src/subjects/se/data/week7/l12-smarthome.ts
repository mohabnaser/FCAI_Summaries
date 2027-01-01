import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck page 59: the SmartHome Hub mini-project, its rubric, and a full worked solution hidden behind practice blocks. */
export const smartHome: Lesson = {
  id: 'w7-smarthome',
  weekId: 'week-7',
  order: 12,
  title: 'Mini-Project: The SmartHome Hub, Fully Worked',
  shortTitle: 'SmartHome Hub',
  slides: [59],
  minutes: 35,
  tldr: t(
    'The take-home project asks for one hub that gathers sensor data, raises alerts, drives devices from several vendors and runs undoable routines. Each of its **seven requirements** points at a pattern: **Observer, Strategy, Abstract Factory, Command, Facade, Template Method, Composite**. Try each step yourself, then reveal the solution: the reason for the pattern, the Java, the tests and a sample design rationale.',
    'المشروع بيطلب hub واحد بيجمع داتا الحساسات، ويطلّع تنبيهات، ويشغّل أجهزة من كذا مورّد، وينفّذ routines يتعملها undo. وكل متطلب من **السبع متطلبات** بيشاور على pattern: **Observer وStrategy وAbstract Factory وCommand وFacade وTemplate Method وComposite**. جرّب كل خطوة بنفسك، وبعدين اكشف الحل: سبب الـ pattern، والـ Java، والـ tests، ونموذج design rationale.',
  ),
  blocks: [
    part(t('The brief', 'المطلوب')),
    {
      kind: 'lead',
      text: t(
        'The SmartHome Hub is one control point for a connected home. It gathers live sensor data, warns occupants when something needs attention, works with devices from different vendors, and makes everyday routines a single action that can be undone. It has to stay easy to maintain and extend as new devices and rules are added.',
        'الـ SmartHome Hub هو نقطة تحكم واحدة للبيت الذكي. بيجمع داتا الحساسات لحظيًا، ويحذّر السكان لما حاجة تحتاج انتباه، ويشتغل مع أجهزة من موردين مختلفين، ويخلّي الـ routines اليومية فعل واحد يتعمله undo. ولازم يفضل سهل في الصيانة والتوسعة مع كل جهاز وقاعدة جديدة.',
      ),
    },
    {
      kind: 'list',
      title: t('Seven requirements', 'سبع متطلبات'),
      ordered: true,
      items: [
        t('**Sensors** (Temp, Motion) publish readings to multiple dashboards.', '**حساسات** (حرارة وحركة) بتنشر القراءات لكذا dashboard.'),
        t('Dashboards evaluate **alert rules** (Threshold, Rate-of-Change).', 'الـ dashboards بتقيّم **alert rules** (Threshold وRate-of-Change).'),
        t('Regional device **protocol drivers** (`HueDriver`, `ZigbeeDriver`).', '**protocol drivers** للأجهزة حسب المنطقة (`HueDriver` و`ZigbeeDriver`).'),
        t('All user actions support **multi-level Undo/Redo**, plus a **“Goodnight” macro**.', 'كل أفعال المستخدم بتدعم **Undo/Redo بكذا مستوى**، ومعاهم **“Goodnight” macro**.'),
        t('Simplified `hub.goodnight()` and `hub.leaveHome()` operations.', 'عمليات مبسطة: `hub.goodnight()` و`hub.leaveHome()`.'),
        t('Structured device **pairing**: connect → auth → config → [hook] calibrate.', '**pairing** منظم للأجهزة: connect ← auth ← config ← [hook] calibrate.'),
        t('Nested **rooms and zones** with a recursive `turnOffAll()`.', '**أوض ومناطق** جوّه بعض مع `turnOffAll()` بالـ recursion.'),
      ],
    },
    {
      kind: 'table',
      caption: t('How it is marked', 'التصحيح'),
      headers: ['Criterion', 'Weight', 'Our tip'],
      rows: [
        [t('Pattern Structure Correctness'), t('25%'), t('The right roles, wired the right way', 'الأدوار الصح، ومتوصّلة صح')],
        [t('Principles Evidenced'), t('10%'), t('You can point at the line that shows each principle', 'تقدر تشاور على السطر اللي بيبيّن كل مبدأ')],
        [t('UML Class Diagram Clarity'), t('25%'), t('Roles labelled, correct arrow types, no crossing maze', 'الأدوار مكتوبة، وأنواع الأسهم صح، ومن غير لخبطة')],
        [t('Testing & Code Quality'), t('20%'), t('Tests per requirement, small classes', 'tests لكل متطلب، وclasses صغيرة')],
        [t('Design Rationale Document'), t('20%'), t('The change each pattern makes cheap, and the rejected alternative', 'التغيير اللي كل pattern بيرخّصه، والبديل المرفوض')],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('Use this page honestly', 'استخدم الصفحة دي بأمانة'),
      body: t('This is **one** valid solution, for checking your own. Attempt each step first, and hand in your own design, names and words. **Submission guidance:** small, safe steps, where each commit keeps the tests green. A good submission shows the history, not just the end state.', 'ده حل **واحد** صحيح من كذا حل، عشان تراجع عليه. جرّب كل خطوة الأول، وسلّم تصميمك وأساميك وكلامك انت. **إرشادات التسليم:** خطوات صغيرة وآمنة، وكل commit الـ tests فيه ناجحة. والتسليم الكويس بيبيّن الـ history، مش النتيجة النهائية بس.'),
    },

    part(t('Step 1 · Map requirements to patterns', 'خطوة 1 · اربط المتطلبات بالـ patterns')),
    {
      kind: 'practice',
      stage: 'Step 1 · Analysis',
      title: 'Which pattern answers each requirement, and why?',
      task: t('For each of the seven requirements write: the **pattern**, the **change it makes cheap**, and **one alternative you rejected**.', 'لكل متطلب من السبعة اكتب: **الـ pattern**، و**التغيير اللي بيرخّصه**، و**بديل واحد رفضته**.'),
      hints: [
        t('Use the litmus test: name a change that is certain to come. “A new vendor” is one.', 'استخدم الاختبار: سمّي تغيير أكيد جاي. “مورّد جديد” مثال.'),
        t('Requirement 4 needs undo **and** a group of actions. One pattern gives you both.', 'المتطلب 4 محتاج undo **و**مجموعة أفعال. وفيه pattern واحد بيدّيك الاتنين.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('Seven requirements, seven answers', 'سبع متطلبات وسبع إجابات'),
          headers: ['#', 'Pattern', 'The change it makes cheap', 'Rejected alternative'],
          rows: [
            [t('1'), t('**Observer**'), t('A new dashboard: zero edits to the sensors', 'dashboard جديدة: صفر تعديل في الحساسات'), t('Polling: wasteful, and stale between polls', 'Polling: هدر، والداتا قديمة بين كل سؤال والتاني')],
            [t('2'), t('**Strategy**'), t('A new alert rule, added while the app runs', 'قاعدة تنبيه جديدة، تتضاف والبرنامج شغّال'), t('A `switch` on rule type inside Dashboard', '`switch` على نوع القاعدة جوّه Dashboard')],
            [t('3'), t('**Abstract Factory**'), t('A new region or protocol, as a matching driver + pairing set', 'منطقة أو بروتوكول جديد، كمجموعة driver + pairing متناسقة'), t('Factory Method: fine for the driver alone, but nothing stops a Hue pairing with a Zigbee driver', 'الـ Factory Method: كويس للـ driver لوحده، بس مفيش حاجة تمنع Hue pairing مع Zigbee driver')],
            [t('4'), t('**Command** (+ macro)'), t('A new user action with undo for free in the history', 'فعل جديد للمستخدم والـ undo بتاعه جاهز في الـ history'), t('Saving the whole home state before each action: heavy, and it would undo other people’s changes', 'حفظ حالة البيت كله قبل كل فعل: تقيل، وهيلغي تغييرات ناس تانية')],
            [t('5'), t('**Facade**'), t('Changing what “goodnight” means, in one place', 'تغيير معنى “goodnight” في مكان واحد'), t('Every client app calling the devices itself', 'كل تطبيق ينادي الأجهزة بنفسه')],
            [t('6'), t('**Template Method**'), t('A new protocol’s steps, with the order guaranteed', 'خطوات بروتوكول جديد والترتيب مضمون'), t('Strategy: the whole algorithm does not vary, only its steps', 'الـ Strategy: الخوارزمية كلها مش بتتغير، الخطوات بس')],
            [t('7'), t('**Composite** (+ Iterator)'), t('Any nesting of zones and rooms', 'أي تداخل بين المناطق والأوض'), t('Lists of lists and a loop per level', 'ليستة جوّه ليستة وloop لكل مستوى')],
          ],
        },
        {
          kind: 'diagram',
          id: 'w7-smarthome',
          title: t('The whole design on one page', 'التصميم كله في صفحة واحدة'),
          caption: t('This is an overview. For the submitted UML, draw the classes of the steps below with their methods and the correct arrow types.', 'دي نظرة عامة. وفي الـ UML اللي هتسلّمه، ارسم الـ classes اللي في الخطوات الجاية بالـ methods وأنواع الأسهم الصح.'),
        },
      ],
    },

    part(t('Step 2 · Monitoring: sensors and alert rules', 'خطوة 2 · المراقبة: الحساسات وقواعد التنبيه')),
    {
      kind: 'practice',
      stage: 'Step 2 · Requirement 1',
      title: 'Observer: sensors publish to many dashboards',
      task: t('Write `Sensor`, two concrete sensors and the observer interface. A dashboard that throws must **not** silence the others.', 'اكتب `Sensor` واتنين concrete sensors والـ observer interface. ولو dashboard رمت exception، **مينفعش** تسكّت الباقي.'),
      hints: [t('Put the reading in one object. Adding a field later then changes no `update()` signature.', 'حط القراءة في object واحد. ساعتها إضافة field بعدين مش هتغيّر شكل أي `update()`.')],
      answer: [
        {
          kind: 'code',
          title: 'Sensor.java — the subject',
          verdict: 'good',
          highlight: [9, 18, 19],
          code: `enum Metric { TEMPERATURE, MOTION }
record Reading(String sensorId, Metric metric, double value, long atMillis) { }

interface ReadingObserver { void onReading(Reading r); }

abstract class Sensor {
    private final String id;
    private final Metric metric;
    private final List<ReadingObserver> observers = new CopyOnWriteArrayList<>();

    Sensor(String id, Metric metric) { this.id = id; this.metric = metric; }
    void register(ReadingObserver o) { observers.add(o); }
    void remove(ReadingObserver o)   { observers.remove(o); }

    void publish(double value, long atMillis) {
        Reading r = new Reading(id, metric, value, atMillis);
        for (ReadingObserver o : observers) {
            try { o.onReading(r); }
            catch (RuntimeException e) {             // isolate each observer
                System.err.println("Observer failed: " + e.getMessage());
            }
        }
    }
}
class TemperatureSensor extends Sensor {
    TemperatureSensor(String id) { super(id, Metric.TEMPERATURE); }
}
class MotionSensor extends Sensor {
    MotionSensor(String id) { super(id, Metric.MOTION); }
}`,
          notes: [
            t('**Push with one object:** `Reading` is pushed whole, so a new field does not change every `onReading()`.', '**Push بـ object واحد:** الـ `Reading` بيتبعت كله، فأي field جديد مش هيغيّر كل `onReading()`.'),
            t('`CopyOnWriteArrayList` lets a dashboard unregister **while** the loop is running.', '`CopyOnWriteArrayList` بتسمح لـ dashboard تشيل نفسها **والـ** loop شغّالة.'),
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Step 2 · Requirement 2',
      title: 'Strategy: pluggable alert rules',
      task: t('Write `AlertRule` with a Threshold and a Rate-of-Change implementation, and a `Dashboard` that can add and remove rules at runtime.', 'اكتب `AlertRule` بـ implementation للـ Threshold وواحد للـ Rate-of-Change، و`Dashboard` تقدر تضيف وتشيل قواعد وقت التشغيل.'),
      hints: [t('Rate-of-Change needs memory: the previous reading. Of which sensor?', 'الـ Rate-of-Change محتاج ذاكرة: القراءة اللي قبلها. بتاعة أنهي حساس؟')],
      answer: [
        {
          kind: 'code',
          title: 'AlertRule.java + Dashboard.java',
          verdict: 'good',
          highlight: [1, 15, 21, 34],
          code: `interface AlertRule { Optional<String> check(Reading r); }

class ThresholdRule implements AlertRule {
    private final Metric metric; private final double max;
    ThresholdRule(Metric metric, double max) { this.metric = metric; this.max = max; }
    public Optional<String> check(Reading r) {
        if (r.metric() != metric || r.value() <= max) return Optional.empty();
        return Optional.of(r.sensorId() + " is above " + max);
    }
}

class RateOfChangeRule implements AlertRule {
    private final Metric metric; private final double maxPerMinute;
    // one previous reading PER SENSOR, or two rooms would be compared with each other
    private final Map<String, Reading> previous = new HashMap<>();
    RateOfChangeRule(Metric metric, double maxPerMinute) {
        this.metric = metric; this.maxPerMinute = maxPerMinute;
    }
    public Optional<String> check(Reading r) {
        if (r.metric() != metric) return Optional.empty();
        Reading before = previous.put(r.sensorId(), r);
        if (before == null || r.atMillis() <= before.atMillis()) return Optional.empty();
        double minutes = (r.atMillis() - before.atMillis()) / 60_000.0;
        double rate = Math.abs(r.value() - before.value()) / minutes;
        return rate > maxPerMinute ? Optional.of(r.sensorId() + " is changing too fast") : Optional.empty();
    }
}

class Dashboard implements ReadingObserver {
    private final List<AlertRule> rules = new CopyOnWriteArrayList<>();
    private final List<String> alerts = new ArrayList<>();
    void addRule(AlertRule rule)    { rules.add(rule); }
    void removeRule(AlertRule rule) { rules.remove(rule); }
    public void onReading(Reading r) {
        for (AlertRule rule : rules) rule.check(r).ifPresent(alerts::add);
    }
    List<String> alerts() { return List.copyOf(alerts); }
}`,
          notes: [t('The dashboard is **an observer that holds strategies**: who is told, and how it decides, change independently.', 'الـ dashboard هي **observer ماسكة strategies**: مين بيتبلّغ، وبتقرر إزاي، بيتغيروا كل واحد لوحده.')],
        },
      ],
    },

    part(t('Step 3 · Devices: drivers and pairing', 'خطوة 3 · الأجهزة: الـ drivers والـ pairing')),
    {
      kind: 'practice',
      stage: 'Step 3 · Requirements 3 and 6',
      title: 'Abstract Factory and Template Method: a matching driver and pairing',
      task: t('Each protocol needs a **driver** and its own **pairing procedure**, and the two must match. Pairing always runs connect → auth → config, then an optional calibrate. Write both parts.', 'كل بروتوكول محتاج **driver** و**pairing procedure** خاص بيه، والاتنين لازم يبقوا متوافقين. والـ pairing دايمًا connect ← auth ← config، وبعدين calibrate اختياري. اكتب الجزئين.'),
      hints: [
        t('“A set that must match” is the signal for one pattern; “same order, different steps” for the other.', '“مجموعة لازم تبقى متوافقة” إشارة لـ pattern؛ و“نفس الترتيب وخطوات مختلفة” إشارة للتاني.'),
        t('A hook has a body. An abstract step does not.', 'الـ hook ليه body. والـ abstract step ملهاش.'),
      ],
      answer: [
        {
          kind: 'code',
          title: 'DevicePairing.java — Template Method',
          verdict: 'good',
          highlight: [2, 11],
          code: `abstract class DevicePairing {
    public final void pair(String deviceId) {       // the order can never change
        connect(deviceId);
        authenticate(deviceId);
        configure(deviceId);
        calibrate(deviceId);
    }
    protected abstract void connect(String deviceId);
    protected abstract void authenticate(String deviceId);
    protected abstract void configure(String deviceId);
    protected void calibrate(String deviceId) { }   // hook: does nothing by default
}

class HuePairing extends DevicePairing {
    private final HueDriver driver;
    HuePairing(HueDriver driver) { this.driver = driver; }
    protected void connect(String id)      { driver.send(id, "FIND_BRIDGE"); }
    protected void authenticate(String id) { driver.send(id, "PRESS_LINK_BUTTON"); }
    protected void configure(String id)    { driver.send(id, "SET_DEFAULT_SCENE"); }
    @Override protected void calibrate(String id) { driver.send(id, "CALIBRATE_COLOUR"); }
}

class ZigbeePairing extends DevicePairing {         // no calibrate: the hook stays empty
    private final ZigbeeDriver driver;
    ZigbeePairing(ZigbeeDriver driver) { this.driver = driver; }
    protected void connect(String id)      { driver.send(id, "JOIN_MESH"); }
    protected void authenticate(String id) { driver.send(id, "EXCHANGE_KEY"); }
    protected void configure(String id)    { driver.send(id, "BIND_CLUSTER"); }
}`,
        },
        {
          kind: 'code',
          title: 'ProtocolFactory.java — Abstract Factory',
          verdict: 'good',
          highlight: [13, 14, 15, 20, 21],
          code: `interface ProtocolDriver { void send(String deviceId, String message); }

class HueDriver implements ProtocolDriver {
    final List<String> log = new ArrayList<>();     // stands in for the real radio
    public void send(String deviceId, String message) { log.add("hue:" + deviceId + ":" + message); }
}
class ZigbeeDriver implements ProtocolDriver {
    final List<String> log = new ArrayList<>();
    public void send(String deviceId, String message) { log.add("zigbee:" + deviceId + ":" + message); }
}

// one factory = one matching family
interface ProtocolFactory {
    ProtocolDriver driver();
    DevicePairing pairing();
}
class HueFactory implements ProtocolFactory {
    private final HueDriver driver = new HueDriver();
    public ProtocolDriver driver() { return driver; }
    public DevicePairing pairing() { return new HuePairing(driver); }
}
class ZigbeeFactory implements ProtocolFactory {
    private final ZigbeeDriver driver = new ZigbeeDriver();
    public ProtocolDriver driver() { return driver; }
    public DevicePairing pairing() { return new ZigbeePairing(driver); }
}`,
          notes: [
            t('The region’s configuration picks **one factory**. After that, a Hue pairing with a Zigbee driver **cannot be written by accident**.', 'إعدادات المنطقة بتختار **factory واحدة**. وبعد كده Hue pairing مع Zigbee driver **مينفعش تتكتب بالغلط**.'),
            t('The message names are invented for the exercise. Real Hue and Zigbee libraries have their own calls, and each driver would **adapt** them.', 'أسامي الرسايل مؤلَّفة للتمرين. الـ libraries الحقيقية بتاعة Hue وZigbee ليها نداءاتها، وكل driver هيعملها **adapt**.'),
          ],
        },
      ],
    },

    part(t('Step 4 · The home: rooms, zones and devices', 'خطوة 4 · البيت: الأوض والمناطق والأجهزة')),
    {
      kind: 'practice',
      stage: 'Step 4 · Requirement 7',
      title: 'Composite: a recursive turnOffAll()',
      task: t('Zones contain rooms, rooms contain devices, and zones may contain other zones. Write the tree with `turnOffAll()`. Should the front-door lock be in it?', 'المناطق فيها أوض، والأوض فيها أجهزة، والمنطقة ممكن يبقى جواها منطقة. اكتب الشجرة ومعاها `turnOffAll()`. وهل قفل الباب يبقى فيها؟'),
      hints: [t('A room and a zone behave the same way. Do you need two classes?', 'الأوضة والمنطقة بيتصرفوا بنفس الشكل. محتاج اتنين classes؟')],
      answer: [
        {
          kind: 'code',
          title: 'HomeNode.java — safe Composite + Iterator',
          verdict: 'good',
          highlight: [5, 25, 28],
          code: `abstract class HomeNode implements Iterable<Device> {
    private final String name;
    HomeNode(String name) { this.name = name; }
    String name() { return name; }
    abstract void turnOffAll();
}

class Device extends HomeNode {                       // leaf: anything with on/off
    private final ProtocolDriver driver;
    private boolean on;
    Device(String name, ProtocolDriver driver) { super(name); this.driver = driver; }
    boolean isOn() { return on; }
    void setOn(boolean on) {
        driver.send(name(), on ? "ON" : "OFF");
        this.on = on;
    }
    void turnOffAll() { if (on) setOn(false); }
    public Iterator<Device> iterator() { return List.of(this).iterator(); }
}

class Zone extends HomeNode {                         // composite: a room, a floor, the home
    private final List<HomeNode> children = new ArrayList<>();
    Zone(String name) { super(name); }
    Zone add(HomeNode child) { children.add(child); return this; }
    void turnOffAll() { for (HomeNode c : children) c.turnOffAll(); }   // recursion
    public Iterator<Device> iterator() {              // every device below, flattened
        List<Device> all = new ArrayList<>();
        for (HomeNode c : children) for (Device d : c) all.add(d);
        return all.iterator();
    }
}

// Not in the tree on purpose: turnOffAll() must never touch a lock or the heating
class DoorLock {
    private final ProtocolDriver driver; private boolean locked;
    DoorLock(ProtocolDriver driver) { this.driver = driver; }
    boolean isLocked() { return locked; }
    void setLocked(boolean l) { driver.send("door", l ? "LOCK" : "UNLOCK"); locked = l; }
}
class Thermostat {
    private final ProtocolDriver driver; private int target = 22;
    Thermostat(ProtocolDriver driver) { this.driver = driver; }
    int target() { return target; }
    void setTarget(int t) { driver.send("thermostat", "TARGET " + t); target = t; }
}`,
          notes: [
            t('This is the **safe** variant: `add()` exists only in `Zone`, so adding a child to a lamp does not compile.', 'ده النوع **safe**: `add()` موجودة في `Zone` بس، فإضافة child للمبة مش هتعمل compile.'),
            t('Everything that lives in the tree must make sense for `turnOffAll()`. That one question keeps the lock out of it.', 'كل حاجة في الشجرة لازم `turnOffAll()` يبقى ليها معنى معاها. والسؤال ده لوحده هو اللي طلّع القفل برّه.'),
          ],
        },
      ],
    },

    part(t('Step 5 · Control: undo, redo and one-call routines', 'خطوة 5 · التحكم: undo وredo وroutines بنداء واحد')),
    {
      kind: 'practice',
      stage: 'Step 5 · Requirement 4',
      title: 'Command: every action can be undone, including “Goodnight”',
      task: t('Write commands for power, lock, temperature and “turn off everything”, a macro, and a history. After undoing “turn off everything”, **only the lamps that were on** may come back.', 'اكتب commands للتشغيل والقفل والحرارة و“اقفل كل حاجة”، وmacro، وhistory. وبعد undo لـ “اقفل كل حاجة”، **اللمبات اللي كانت شغّالة بس** هي اللي ترجع.'),
      hints: [t('What does `execute()` have to write down before it changes anything?', '`execute()` لازم تسجّل إيه قبل ما تغيّر أي حاجة؟')],
      answer: [
        {
          kind: 'code',
          title: 'Commands.java',
          verdict: 'good',
          highlight: [7, 30, 34, 43],
          code: `interface Command { void execute(); void undo(); }

class SetPowerCommand implements Command {
    private final Device device; private final boolean on;
    private boolean before;
    SetPowerCommand(Device device, boolean on) { this.device = device; this.on = on; }
    public void execute() { before = device.isOn(); device.setOn(on); }
    public void undo()    { device.setOn(before); }
}
class LockCommand implements Command {
    private final DoorLock lock; private boolean before;
    LockCommand(DoorLock lock) { this.lock = lock; }
    public void execute() { before = lock.isLocked(); lock.setLocked(true); }
    public void undo()    { lock.setLocked(before); }
}
class SetTemperatureCommand implements Command {
    private final Thermostat thermostat; private final int target;
    private int before;
    SetTemperatureCommand(Thermostat t, int target) { this.thermostat = t; this.target = target; }
    public void execute() { before = thermostat.target(); thermostat.setTarget(target); }
    public void undo()    { thermostat.setTarget(before); }
}
class TurnOffAllCommand implements Command {
    private final HomeNode node;
    private final List<Device> wereOn = new ArrayList<>();
    TurnOffAllCommand(HomeNode node) { this.node = node; }
    public void execute() {
        wereOn.clear();
        // the iterator walks the tree, so the command never sees zones or lists
        for (Device d : node) if (d.isOn()) wereOn.add(d);
        node.turnOffAll();
    }
    public void undo() {
        for (Device d : wereOn) d.setOn(true);
    }
}
class MacroCommand implements Command {
    private final List<Command> steps;
    MacroCommand(List<Command> steps) { this.steps = List.copyOf(steps); }
    public void execute() { for (Command c : steps) c.execute(); }
    public void undo() {
        for (int i = steps.size() - 1; i >= 0; i--)   // reverse order
            steps.get(i).undo();
    }
}`,
        },
        {
          kind: 'code',
          title: 'CommandHistory.java',
          verdict: 'good',
          highlight: [4],
          code: `class CommandHistory {
    private final Deque<Command> undo = new ArrayDeque<>();
    private final Deque<Command> redo = new ArrayDeque<>();
    void run(Command c) { c.execute(); undo.push(c); redo.clear(); }   // history forks here
    void undo() { if (!undo.isEmpty()) { Command c = undo.pop(); c.undo(); redo.push(c); } }
    void redo() { if (!redo.isEmpty()) { Command c = redo.pop(); c.execute(); undo.push(c); } }
}`,
          notes: [t('The macro is a `Command`, so “Goodnight” is **one entry** in the history and one press of undo.', 'الـ macro هو `Command`، فـ “Goodnight” بتبقى **عنصر واحد** في الـ history وضغطة undo واحدة.')],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Step 5 · Requirement 5',
      title: 'Facade: goodnight() and leaveHome()',
      task: t('Write `SmartHomeHub`. Keep it thin: which lines are allowed in it?', 'اكتب `SmartHomeHub`. وخلّيه خفيف: أنهي سطور مسموحة فيه؟'),
      answer: [
        {
          kind: 'code',
          title: 'SmartHomeHub.java',
          verdict: 'good',
          highlight: [12, 19, 26],
          code: `class SmartHomeHub {
    private final Zone home;
    private final DoorLock frontDoor;
    private final Thermostat thermostat;
    private final CommandHistory history = new CommandHistory();

    SmartHomeHub(Zone home, DoorLock frontDoor, Thermostat thermostat) {
        this.home = home; this.frontDoor = frontDoor; this.thermostat = thermostat;
    }

    void goodnight() {
        history.run(new MacroCommand(List.of(
            new TurnOffAllCommand(home),
            new LockCommand(frontDoor),
            new SetTemperatureCommand(thermostat, 18))));
    }

    void leaveHome() {
        history.run(new MacroCommand(List.of(
            new TurnOffAllCommand(home),
            new SetTemperatureCommand(thermostat, 15),
            new LockCommand(frontDoor))));
    }

    Device addDevice(String name, Zone room, ProtocolFactory protocol) {
        protocol.pairing().pair(name);
        Device device = new Device(name, protocol.driver());
        room.add(device);
        return device;
    }

    void setPower(Device d, boolean on) { history.run(new SetPowerCommand(d, on)); }
    void undo() { history.undo(); }
    void redo() { history.redo(); }
}`,
          notes: [t('The hub only **builds commands and forwards them**. It contains no protocol detail, no alert logic and no `if`. When it starts to grow, move each routine into its own small class.', 'الـ hub بس **بيبني commands ويمررها**. مفيهوش تفاصيل بروتوكول، ولا منطق تنبيهات، ولا `if`. ولما يبدأ يكبر، انقل كل routine لـ class صغير لوحده.')],
        },
      ],
    },

    part(t('Step 6 · Tests and the rationale document', 'خطوة 6 · الـ tests والـ rationale')),
    {
      kind: 'practice',
      stage: 'Step 6 · Testing & Code Quality',
      title: 'One test per promise',
      task: t('Write tests that would **fail if a pattern were wired wrongly**: a wrong undo order, a leaf that is skipped, a pairing step out of order.', 'اكتب tests **تفشل لو pattern اتوصّل غلط**: ترتيب undo غلط، أو leaf اتسابت، أو خطوة pairing في غير مكانها.'),
      hints: [t('The drivers keep a log. Compare the exact list of messages.', 'الـ drivers بتحتفظ بـ log. قارن ليستة الرسايل بالظبط.')],
      answer: [
        {
          kind: 'code',
          title: 'SmartHomeHubTest.java (JUnit 5)',
          verdict: 'good',
          highlight: [18, 29, 38, 50],
          code: `class SmartHomeHubTest {
    private final HueFactory hue = new HueFactory();
    private final Zone home = new Zone("home");
    private final Zone upstairs = new Zone("upstairs");
    private final Zone bedroom = new Zone("bedroom");
    private final DoorLock door = new DoorLock(hue.driver());
    private final Thermostat heat = new Thermostat(hue.driver());
    private final SmartHomeHub hub = new SmartHomeHub(home, door, heat);

    @Test void goodnightIsOneUndoableStepAndRestoresOnlyWhatWasOn() {
        home.add(upstairs.add(bedroom));                     // three levels deep
        Device lamp = hub.addDevice("lamp", bedroom, hue);
        Device fan  = hub.addDevice("fan", bedroom, hue);
        hub.setPower(lamp, true);                            // the fan stays off

        hub.goodnight();
        assertFalse(lamp.isOn());
        assertTrue(door.isLocked());
        assertEquals(18, heat.target());

        hub.undo();
        assertTrue(lamp.isOn());
        assertFalse(fan.isOn());
        assertFalse(door.isLocked());
        assertEquals(22, heat.target());
        hub.redo();
        assertFalse(lamp.isOn());
    }

    @Test void newActionClearsRedo() {
        Device lamp = hub.addDevice("lamp", home, hue);
        hub.setPower(lamp, true);
        hub.undo();
        hub.goodnight();
        hub.redo();                                          // nothing to redo
        assertFalse(lamp.isOn());
    }

    @Test void pairingStepsRunInOrderAndTheHookIsOptional() {
        ZigbeeFactory zigbee = new ZigbeeFactory();
        hub.addDevice("plug", home, zigbee);
        assertEquals(List.of("zigbee:plug:JOIN_MESH", "zigbee:plug:EXCHANGE_KEY", "zigbee:plug:BIND_CLUSTER"),
            ((ZigbeeDriver) zigbee.driver()).log);
    }

    @Test void oneBrokenDashboardDoesNotSilenceTheOthers() {
        Sensor sensor = new TemperatureSensor("kitchen");
        Dashboard phone = new Dashboard();
        phone.addRule(new ThresholdRule(Metric.TEMPERATURE, 40));
        phone.addRule(new RateOfChangeRule(Metric.TEMPERATURE, 5));
        sensor.register(r -> { throw new IllegalStateException("broken"); });
        sensor.register(phone);

        sensor.publish(22, 0);
        sensor.publish(45, 60_000);                          // too hot AND +23 in a minute
        assertEquals(2, phone.alerts().size());
    }
}`,
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Step 6 · Design Rationale Document',
      title: 'Write one rationale entry',
      task: t('Write the rationale for **one** pattern of your design in five parts: context, decision, principle, consequences, rejected alternative.', 'اكتب الـ rationale لـ **pattern واحد** في تصميمك في خمس أجزاء: السياق، القرار، المبدأ، النتايج، البديل المرفوض.'),
      hints: [t('It is the same shape as an ADR from the previous week.', 'نفس شكل الـ ADR بتاع الأسبوع اللي فات.')],
      answer: [
        {
          kind: 'case',
          label: 'Sample entry',
          title: 'Protocol drivers and pairing use Abstract Factory',
          beats: [
            { label: 'Context', icon: 'compass', tone: 'blue', text: t('Regions sell different devices. Hue and Zigbee differ in the driver **and** in the pairing procedure, and a mixed pair never works. New protocols are certain to come.', 'المناطق بتبيع أجهزة مختلفة. وHue وZigbee مختلفين في الـ driver **و**في الـ pairing، ولو اتخلطوا مش هيشتغلوا. وأكيد فيه بروتوكولات جديدة جاية.') },
            { label: 'Decision', icon: 'gavel', tone: 'violet', text: t('`ProtocolFactory` with `driver()` and `pairing()`. The region’s configuration selects one factory.', '`ProtocolFactory` فيها `driver()` و`pairing()`. وإعدادات المنطقة بتختار factory واحدة.') },
            { label: 'Principles', icon: 'ruler', tone: 'teal', text: t('**DIP:** `SmartHomeHub.addDevice()` names no concrete driver. **OCP:** a Matter protocol is one new factory with its driver and pairing, and the hub does not change.', '**DIP:** `SmartHomeHub.addDevice()` مبتسمّيش أي driver concrete. **OCP:** بروتوكول Matter يعني factory جديدة ومعاها driver وpairing، والـ hub مبيتغيرش.') },
            { label: 'Consequences', icon: 'scale', tone: 'amber', text: t('+ mismatched pairs are impossible · − adding a **third kind** of product (say, a firmware updater) changes the interface and every factory.', '+ مستحيل يحصل خلط · − إضافة **نوع تالت** من المنتجات (زي firmware updater) بتغيّر الـ interface وكل factory.') },
            { label: 'Rejected', icon: 'x', tone: 'rose', text: t('Two separate Factory Methods: simpler, but nothing ties the driver to the matching pairing.', 'اتنين Factory Methods منفصلين: أبسط، بس مفيش حاجة بتربط الـ driver بالـ pairing بتاعه.') },
          ],
          lesson: t('A strong entry names a **real change**, an **honest cost** and a **rejected alternative**. “We used it because it is a pattern” earns nothing.', 'الـ entry القوي بيذكر **تغيير حقيقي** و**تكلفة بصراحة** و**بديل مرفوض**. وجملة “استخدمناه عشان هو pattern” ملهاش قيمة.'),
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'Requirement → pattern map', definition: t('A table linking each requirement to its pattern, the change it makes cheap and the rejected alternative.', 'جدول بيربط كل متطلب بالـ pattern بتاعه والتغيير اللي بيرخّصه والبديل المرفوض.') },
    { term: 'Protocol family', definition: t('A driver and its matching pairing procedure, produced together by one factory.', 'driver ومعاه الـ pairing المناسب ليه، وبيطلعوا مع بعض من factory واحدة.') },
    { term: 'Captured state', definition: t('What execute() records before changing anything, so that undo() can restore it exactly.', 'اللي execute() بتسجّله قبل ما تغيّر حاجة، عشان undo() ترجّعه بالظبط.') },
    { term: 'Design rationale', definition: t('The written reason for a decision: context, decision, principle, consequences, rejected alternative.', 'السبب المكتوب لقرار: السياق والقرار والمبدأ والنتايج والبديل المرفوض.') },
    { term: 'Green commit', definition: t('A small commit after which every test still passes. A good history is made of them.', 'commit صغير وبعده كل الـ tests لسه ناجحة. والـ history الكويس معمول منها.') },
  ],
  recap: [
    t('Sensors → Observer; alert rules → Strategy; a dashboard is an observer that holds strategies.', 'الحساسات ← Observer؛ وقواعد التنبيه ← Strategy؛ والـ dashboard هي observer ماسكة strategies.'),
    t('Drivers + pairing → Abstract Factory, because they must match; the pairing itself → Template Method with a calibrate hook.', 'الـ drivers + pairing ← Abstract Factory عشان لازم يتوافقوا؛ والـ pairing نفسه ← Template Method ومعاه calibrate hook.'),
    t('Undo/redo and Goodnight → Command + macro; each command captures the state before it changes anything.', 'الـ undo/redo وGoodnight ← Command + macro؛ وكل command بيحفظ الحالة قبل ما يغيّر حاجة.'),
    t('Rooms and zones → Composite; keep the lock out of turnOffAll().', 'الأوض والمناطق ← Composite؛ وخلّي القفل برّه turnOffAll().'),
    t('goodnight() and leaveHome() → a thin Facade.', 'goodnight() وleaveHome() ← Facade خفيف.'),
    t('Test the wiring: reverse undo, deep nesting, pairing order, a broken observer.', 'اختبر التوصيل: undo بالعكس، وتداخل عميق، وترتيب الـ pairing، وobserver بايظ.'),
  ],
}
