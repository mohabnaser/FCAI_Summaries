import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 12–18: Weather-O-Rama, Observer in UML and Java, push vs pull, pitfalls, real uses, the stock-ticker exercise. */
export const observer: Lesson = {
  id: 'w7-observer',
  weekId: 'week-7',
  order: 3,
  title: 'Observer: Tell Everyone Who Asked to Know',
  shortTitle: 'Observer',
  slides: [12, 13, 14, 15, 16, 17, 18],
  minutes: 20,
  tldr: t(
    'A weather station that calls three displays by name must be edited for every new display. With **Observer**, displays **register** with the subject, and the subject **notifies** everyone on its list when its state changes, knowing only the `Observer` interface. You can **push** the data or let observers **pull** it. Watch for four pitfalls: **memory leaks, ordering, threading, exceptions**.',
    'محطة طقس بتنادي تلات شاشات بأساميهم لازم تتعدّل مع كل شاشة جديدة. مع الـ **Observer**، الشاشات **بتسجّل نفسها** عند الـ subject، والـ subject **بيبلّغ** كل اللي في الليستة لما حالته تتغير، وهو مش عارف غير الـ `Observer` interface. ممكن **تزق** الداتا (push) أو تخلّي الـ observers **يسحبوها** (pull). وخد بالك من أربع مشاكل: **memory leaks والترتيب والـ threading والـ exceptions**.',
  ),
  blocks: [
    part(t('The crisis: the station knows too much', 'الأزمة: المحطة عارفة أكتر من اللازم')),
    {
      kind: 'code',
      title: 'WeatherData.java — Weather-O-Rama, naive version',
      verdict: 'bad',
      highlight: [7, 8, 9],
      code: `public class WeatherData {
    public void measurementsChanged() {
        float t = getTemperature();
        float h = getHumidity();
        float p = getPressure();
        // coding to concrete implementations!
        currentConditionsDisplay.update(t, h, p);
        statisticsDisplay.update(t, h, p);
        forecastDisplay.update(t, h, p);
    }
}`,
    },
    {
      kind: 'asks',
      title: t('What breaks when…', 'إيه اللي يتكسر لما…'),
      items: [
        { q: '…a customer wants a heat-index display?', a: t('You edit `WeatherData`, a class that should only care about weather.', 'هتعدّل `WeatherData`، وهو class المفروض يهتم بالطقس بس.') },
        { q: '…a display must be removed at runtime?', a: t('Impossible: the three calls are fixed in the source code.', 'مستحيل: التلات نداءات ثابتين في الكود.') },
        { q: '…a third-party developer writes a display?', a: t('They would need to change **your** class to plug it in.', 'هيحتاج يغيّر الـ class **بتاعك** عشان يركّبها.') },
      ],
    },
    {
      kind: 'versus',
      title: t('Two ways to learn that something changed', 'طريقتين تعرف بيهم إن فيه حاجة اتغيرت'),
      left: { title: 'Polling', tagline: t('Each display asks “changed yet?” on a timer', 'كل شاشة بتسأل “اتغيرت؟” بتايمر'), icon: 'repeat', tone: 'rose' },
      right: { title: 'Notify on change', tagline: t('The subject tells registered parties', 'الـ subject بيبلّغ اللي مسجّلين'), icon: 'megaphone', tone: 'teal' },
      rows: [
        { aspect: 'Cost', left: t('Wastes CPU and network when nothing changed.', 'بيضيّع CPU وشبكة وهو مفيش حاجة اتغيرت.'), right: t('No wasted calls.', 'مفيش نداءات ضايعة.') },
        { aspect: 'Freshness', left: t('Stale between polls.', 'الداتا قديمة بين كل سؤال والتاني.'), right: t('Up to date.', 'الداتا دايمًا محدّثة.') },
        { aspect: 'Needs', left: t('Nothing: the subject never knows who is watching.', 'ولا حاجة: الـ subject مش عارف مين بيتابع.'), right: t('A **registration contract**. That contract is Observer.', '**عقد تسجيل**. والعقد ده هو الـ Observer.') },
      ],
    },

    part(t('The pattern: subjects publish, observers subscribe', 'الـ pattern: الـ subject بينشر والـ observers بيشتركوا')),
    {
      kind: 'definition',
      term: 'Observer pattern',
      definition: t('A one-to-many dependency between objects: when the subject changes state, all its registered observers are notified and updated automatically.', 'علاقة واحد-لكتير بين objects: لما الـ subject حالته تتغير، كل الـ observers المسجّلين بيتبلّغوا ويتحدّثوا لوحدهم.'),
    },
    {
      kind: 'diagram',
      id: 'w7-observer',
      title: t('Who knows whom', 'مين عارف مين'),
      caption: t('`WeatherData` holds a list of `Observer`. The names of the displays appear nowhere in it.', 'الـ `WeatherData` ماسك ليستة `Observer`. وأسامي الشاشات مش مكتوبة فيه خالص.'),
    },
    {
      kind: 'idea',
      title: 'Subscribe once, then wait for the delivery',
      icon: 'megaphone',
      tone: 'violet',
      text: t('The publisher keeps a list of subscribers and sends each new issue to everyone on it. Subscribers join or leave without the publisher changing anything.', 'الناشر عنده ليستة مشتركين وبيبعت كل عدد جديد لكل اللي فيها. والمشتركين بيدخلوا ويخرجوا من غير ما الناشر يغيّر حاجة.'),
      analogy: t('A YouTube channel. You press **subscribe** and get a notification on every upload. The channel does not know who you are, only that you are on the list.', 'قناة يوتيوب. بتدوس **subscribe** ويجيلك إشعار مع كل فيديو. القناة مش عارفة انت مين، عارفة بس إنك في الليستة.'),
    },
    {
      kind: 'diagram',
      id: 'w7-observer-sequence',
      title: t('One new measurement, step by step', 'قياس جديد واحد، خطوة بخطوة'),
      caption: t('`setMeasurements()` triggers a simple loop over the list. Each display then decides what to do with the values.', '`setMeasurements()` بتشغّل loop بسيطة على الليستة. وبعدها كل شاشة بتقرر تعمل إيه بالقيم.'),
    },

    part(t('Observer in Java', 'الـ Observer بالـ Java')),
    {
      kind: 'code',
      title: 'WeatherData.java — the subject',
      verdict: 'good',
      highlight: [6, 12, 13],
      code: `public interface Observer {
    void update(float temp, float humidity, float pressure);
}

public class WeatherData implements Subject {
    private final List<Observer> observers = new ArrayList<>();
    private float temperature, humidity, pressure;

    public void registerObserver(Observer o) { observers.add(o); }
    public void removeObserver(Observer o)   { observers.remove(o); }
    public void notifyObservers() {
        for (Observer o : observers)
            o.update(temperature, humidity, pressure);
    }
    public void setMeasurements(float t, float h, float p) {
        temperature = t; humidity = h; pressure = p;
        notifyObservers();
    }
}`,
    },
    {
      kind: 'code',
      title: 'CurrentConditionsDisplay.java — an observer',
      verdict: 'good',
      highlight: [5],
      code: `public class CurrentConditionsDisplay implements Observer, DisplayElement {
    private float temp, humidity;

    public CurrentConditionsDisplay(Subject wd) {
        wd.registerObserver(this);   // signs itself up
    }
    public void update(float t, float h, float p) {
        this.temp = t; this.humidity = h;
        display();
    }
    public void display() { System.out.println(temp + "F, " + humidity + "% humidity"); }
}`,
      notes: [t('Adding a display is one new class and **zero edits** to `WeatherData`.', 'إضافة شاشة يعني class جديد واحد و**صفر تعديل** في `WeatherData`.')],
    },
    {
      kind: 'memorize',
      label: 'Design principle',
      text: 'Strive for loosely coupled designs between objects that interact.',
      note: t('The subject and its observers talk, and still know almost nothing about each other.', 'الـ subject والـ observers بيتكلموا مع بعض، ومع ذلك ميعرفوش عن بعض تقريبًا حاجة.'),
    },

    part(t('Push or pull, and four ways it bites', 'Push ولا pull، وأربع مشاكل بتطلع')),
    {
      kind: 'table',
      caption: t('Who carries the data?', 'مين اللي بيشيل الداتا؟'),
      headers: ['Aspect', 'Push', 'Pull'],
      rows: [
        [t('Who sends data'), t('The subject passes values in `update()`.', 'الـ subject بيبعت القيم في `update()`.'), t('The observer calls getters on the subject.', 'الـ observer بينادي getters على الـ subject.')],
        [t('Coupling'), t('Observer depends on the parameter list.', 'الـ observer معتمد على ليستة الـ parameters.'), t('Observer depends on the subject’s getters.', 'الـ observer معتمد على الـ getters بتاعة الـ subject.')],
        [t('Efficiency'), t('May send data nobody needs.', 'ممكن يبعت داتا محدش محتاجها.'), t('Observer fetches only what it needs.', 'الـ observer بياخد اللي محتاجه بس.')],
        [t('Change cost'), t('New field = change **every** `update()`.', 'field جديد = تعديل **كل** `update()`.'), t('New field = add one getter.', 'field جديد = getter واحدة زيادة.')],
      ],
    },
    {
      kind: 'cards',
      title: t('The four pitfalls', 'الأربع مشاكل'),
      columns: 2,
      items: [
        { icon: 'database', title: 'Memory leaks', tone: 'rose', tag: 'lapsed listener', body: t('A forgotten observer stays referenced by the list, so it is never garbage collected. **Always unregister**; consider weak references.', 'observer اتنسى لسه الليستة ماسكاه، فالـ garbage collector مش بيشيله. **دايمًا اعمل unregister**، وفكّر في weak references.') },
        { icon: 'split', title: 'Ordering', tone: 'amber', body: t('Never depend on who is notified first. **Order is not part of the contract.**', 'متعتمدش على مين بيتبلّغ الأول. **الترتيب مش جزء من العقد.**') },
        { icon: 'cpu', title: 'Threading', tone: 'violet', body: t('Notifying on the subject’s thread can **block it** or race with UI threads.', 'التبليغ على الـ thread بتاع الـ subject ممكن **يوقفه** أو يعمل race مع الـ UI threads.') },
        { icon: 'bug', title: 'Exceptions', tone: 'blue', body: t('One observer that throws can **stop the loop for everyone** after it. Isolate each call.', 'observer واحد رمى exception ممكن **يوقف الـ loop للي بعده كلهم**. اعزل كل نداء.') },
      ],
    },

    part(t('Observer is everywhere', 'الـ Observer في كل مكان')),
    {
      kind: 'cards',
      title: t('Same idea, growing distance', 'نفس الفكرة، والمسافة بتزيد'),
      columns: 3,
      items: [
        { icon: 'code', title: 'GUI listeners', tag: 'in process', tone: 'blue', body: t('`button.addActionListener(e -> save())`, DOM `addEventListener`, Android `onClick`. Events instead of `update()`.', '`button.addActionListener(e -> save())` و`addEventListener` في الـ DOM و`onClick` في Android. events بدل `update()`.') },
        { icon: 'activity', title: 'Reactive streams', tag: 'in process, async', tone: 'teal', body: t('RxJava, Project Reactor, the Flow API: Observable / Subscriber **with back-pressure**, and operators that compose observers.', 'RxJava وProject Reactor والـ Flow API: Observable / Subscriber **مع back-pressure**، وoperators بتركّب observers على بعض.') },
        { icon: 'network', title: 'Pub/Sub brokers', tag: 'across services', tone: 'violet', body: t('Kafka, MQTT, Google Pub/Sub. A **broker** sits between subject and observers, and **topics replace the observer list**.', 'Kafka وMQTT وGoogle Pub/Sub. فيه **broker** بين الـ subject والـ observers، والـ **topics بدل ليستة الـ observers**.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('The Messaging style is Observer at system scale', 'الـ Messaging style هو Observer على مستوى السيستم'),
      body: t('The publish/subscribe event bus in the architecture weeks is this same pattern between machines. The further apart the two sides are, the more you must handle **loss, ordering and back-pressure**.', 'الـ event bus بتاع الـ publish/subscribe في أسابيع الـ architecture هو نفس الـ pattern بس بين أجهزة. وكل ما الطرفين يبعدوا، كل ما تحتاج تتعامل مع **الفقد والترتيب والـ back-pressure**.'),
    },

    part(t('Practice: the stock ticker dashboard', 'تمرين: لوحة أسعار الأسهم')),
    {
      kind: 'practice',
      stage: 'Design exercise',
      title: 'Thousands of ticks, three dashboards, changing alert rules',
      task: t(
        'A market feed pushes **thousands of price ticks per second**. Traders open dashboards (chart, table, alert panel) and configure alert rules (threshold, % move, moving average) that **may change while the app runs**. Sketch the classes. Which part is Observer? Which is Strategy? What happens when ticks arrive faster than a slow widget can redraw?',
        'feed بتاع السوق بيبعت **آلاف الأسعار في الثانية**. والمتداولين بيفتحوا dashboards (chart وجدول وalert panel) وبيظبطوا alert rules (حد معيّن، نسبة حركة، متوسط متحرك) **ممكن تتغير والبرنامج شغّال**. ارسم الـ classes. أنهي جزء Observer؟ وأنهي Strategy؟ وإيه اللي يحصل لما الأسعار تيجي أسرع من ما widget بطيئة تقدر ترسم؟',
      ),
      hints: [
        t('Ask two questions: “who must be **told**?” and “what is computed in **different ways**?”', 'اسأل سؤالين: “مين لازم **يتبلّغ**؟” و“إيه اللي بيتحسب **بطرق مختلفة**؟”'),
        t('Does a chart that redraws 30 times a second need all the ticks in between?', 'chart بيترسم 30 مرة في الثانية محتاج كل الأسعار اللي بينهم؟'),
      ],
      answer: [
        {
          kind: 'versus',
          title: t('Two patterns, two questions', 'اتنين patterns، وسؤالين'),
          left: { title: 'Strategy', tagline: t('HOW an alert rule computes', 'قاعدة التنبيه بتتحسب إزاي'), icon: 'brain', tone: 'amber' },
          right: { title: 'Observer', tagline: t('WHO is told', 'مين بيتبلّغ'), icon: 'megaphone', tone: 'violet' },
          rows: [
            { aspect: 'Intent', left: t('Vary an algorithm.', 'تغيير خوارزمية.'), right: t('Notify dependents of a change.', 'تبليغ المعتمدين بتغيير.') },
            { aspect: 'Relationship', left: t('One context, one strategy.', 'context واحد وstrategy واحدة.'), right: t('One subject, many observers.', 'subject واحد وobservers كتير.') },
            { aspect: 'Who calls whom', left: t('Context calls the strategy when it needs a result.', 'الـ context بينادي الـ strategy لما يحتاج نتيجة.'), right: t('Subject calls observers when its state changes.', 'الـ subject بينادي الـ observers لما حالته تتغير.') },
            { aspect: 'Swap at runtime', left: t('Yes: `setStrategy()`.', 'آه: `setStrategy()`.'), right: t('Yes: register / remove.', 'آه: register / remove.') },
            { aspect: 'In the ticker', left: t('`AlertPanel` holds an `AlertRule`: Threshold, PercentMove or MovingAverage.', 'الـ `AlertPanel` ماسك `AlertRule`: Threshold أو PercentMove أو MovingAverage.'), right: t('Dashboards subscribe to the `TickerFeed`.', 'الـ dashboards مشتركة في الـ `TickerFeed`.') },
          ],
          verdict: t('**Patterns compose:** the alert panel is an observer that holds a strategy. Real designs are rarely one pattern.', '**الـ patterns بتتركّب:** الـ alert panel هو observer ماسك strategy. والتصميمات الحقيقية نادرًا ما تبقى pattern واحد.'),
        },
        {
          kind: 'table',
          caption: t('Back-pressure: the producer is faster than the consumer', 'Back-pressure: اللي بينتج أسرع من اللي بيستهلك'),
          headers: ['Option', 'What it does', 'Good for'],
          rows: [
            [t('Buffer'), t('Keep ticks in a **bounded** queue.', 'خزّن الأسعار في queue **ليها حد**.'), t('Short bursts where every tick matters.', 'زحمة قصيرة وكل سعر فيها مهم.')],
            [t('Drop'), t('Keep only the **latest** tick.', 'احتفظ **بآخر** سعر بس.'), t('A chart or a price label.', 'chart أو سعر معروض.')],
            [t('Sample'), t('Take one tick per 100 ms.', 'خد سعر واحد كل 100 ms.'), t('Smooth redraws at a fixed rate.', 'رسم منتظم بمعدل ثابت.')],
            [t('Signal upstream'), t('Ask for what you can handle: Reactive Streams `request(n)`.', 'اطلب اللي تقدر عليه: `request(n)` في الـ Reactive Streams.'), t('When the producer is able to slow down.', 'لما المنتج يقدر يبطّأ.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('The deciding sentence', 'الجملة اللي بتحسم'),
          body: t('A chart needs the **latest price, not every tick**. An alert rule may need them all, so each observer can choose its own policy.', 'الـ chart محتاج **آخر سعر مش كل سعر**. وقاعدة التنبيه ممكن تحتاجهم كلهم، فكل observer يقدر يختار سياسته.'),
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'Observer', definition: t('A one-to-many dependency: when the subject changes, every registered observer is notified.', 'علاقة واحد-لكتير: لما الـ subject يتغير، كل observer مسجّل بيتبلّغ.') },
    { term: 'Subject', definition: t('The object that holds the state and the list of observers: register, remove, notify.', 'الـ object اللي عنده الحالة وليستة الـ observers: register وremove وnotify.') },
    { term: 'Push model', definition: t('The subject sends the data as arguments of update().', 'الـ subject بيبعت الداتا كـ arguments في update().') },
    { term: 'Pull model', definition: t('The subject only says “I changed”; observers read what they need through getters.', 'الـ subject بيقول “اتغيرت” بس؛ والـ observers بيقروا اللي محتاجينه بالـ getters.') },
    { term: 'Loose coupling', definition: t('Objects interact while knowing very little about each other.', 'objects بتتعامل مع بعض وهي عارفة قليل جدًا عن بعض.') },
    { term: 'Lapsed listener', definition: t('An observer nobody unregistered: the subject’s list keeps it alive, which is a memory leak.', 'observer محدش شاله: ليستة الـ subject سايباه عايش، وده memory leak.') },
    { term: 'Polling', definition: t('Asking “changed yet?” on a timer. Wasteful, and stale between checks.', 'إنك تسأل “اتغيرت؟” بتايمر. فيه هدر، والداتا قديمة بين كل سؤال والتاني.') },
    { term: 'Back-pressure', definition: t('Handling a producer that is faster than its consumer: buffer, drop, sample or signal upstream.', 'التعامل مع منتج أسرع من المستهلك: buffer أو drop أو sample أو signal upstream.') },
  ],
  recap: [
    t('Naive WeatherData calls three concrete displays, so every new display edits it.', 'الـ WeatherData الساذج بينادي تلات شاشات بالاسم، فكل شاشة جديدة بتعدّله.'),
    t('Observer: displays register, the subject loops over List<Observer> and calls update().', 'الـ Observer: الشاشات بتسجّل، والـ subject بيلف على List<Observer> وينادي update().'),
    t('Push sends values (new field = change every update); pull uses getters (new field = one getter).', 'الـ push بيبعت القيم (field جديد = تعديل كل update)؛ والـ pull بالـ getters (field جديد = getter واحدة).'),
    t('Four pitfalls: memory leaks, ordering, threading, exceptions.', 'أربع مشاكل: memory leaks والترتيب والـ threading والـ exceptions.'),
    t('GUI listeners → reactive streams → Pub/Sub brokers: same idea, more distance, more to handle.', 'GUI listeners ← reactive streams ← Pub/Sub brokers: نفس الفكرة، مسافة أكبر، وحاجات أكتر تتعامل معاها.'),
    t('Observer = who is told. Strategy = how something is computed. They combine well.', 'الـ Observer = مين بيتبلّغ. والـ Strategy = بتتحسب إزاي. وبيتركّبوا مع بعض كويس.'),
  ],
}
