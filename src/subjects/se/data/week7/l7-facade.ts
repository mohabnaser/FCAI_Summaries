import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 35–39: the home theater, Facade in Java, Law of Demeter, Facade vs Adapter vs Decorator. */
export const facade: Lesson = {
  id: 'w7-facade',
  weekId: 'week-7',
  order: 7,
  title: 'Facade: One Simple Door to a Complex Subsystem',
  shortTitle: 'Facade',
  slides: [35, 36, 37, 38, 39],
  minutes: 14,
  tldr: t(
    'Watching one movie takes **thirteen calls** to the home theater. A **Facade** offers one simple interface, `watchMovie()`, over the whole subsystem. Behind it is the **Law of Demeter**: talk only to your immediate friends. Do not confuse the three wrappers: **Facade simplifies** many objects, **Adapter converts** one interface into another, **Decorator adds** responsibilities and keeps the interface.',
    'عشان تتفرج على فيلم واحد محتاج **تلاتاشر نداء** للـ home theater. الـ **Facade** بيقدّم interface بسيطة واحدة، `watchMovie()`، فوق الـ subsystem كله. ووراه **Law of Demeter**: كلّم أصحابك القريبين بس. ومتلخبطش بين التلات wrappers: **Facade بيبسّط** objects كتير، و**Adapter بيحوّل** interface لـ interface تانية، و**Decorator بيضيف** مسؤوليات ويسيب الـ interface زي ما هي.',
  ),
  blocks: [
    part(t('The crisis: thirteen calls to watch one movie', 'الأزمة: تلاتاشر نداء عشان فيلم واحد')),
    {
      kind: 'code',
      title: 'Client code: “I just want to watch a movie”',
      verdict: 'bad',
      code: `popper.on();
popper.pop();
lights.dim(10);
screen.down();
projector.on();
projector.setInput(player);
projector.wideScreenMode();
amp.on();
amp.setStreamingPlayer(player);
amp.setSurroundSound();
amp.setVolume(5);
player.on();
player.play(movie);
// ...and endMovie() needs it all in reverse`,
      notes: [t('The client must know **six classes, thirteen methods and their order**. Every other client that wants a movie copies all of it.', 'الـ client لازم يعرف **ست classes وتلاتاشر method وترتيبهم**. وأي client تاني عايز فيلم هينسخ كل ده.')],
    },
    {
      kind: 'memorize',
      label: 'Facade',
      text: 'Facade provides a unified interface to a set of interfaces in a subsystem. It defines a higher-level interface that makes the subsystem easier to use.',
      source: 'Head First Design Patterns, Ch. 7',
    },
    {
      kind: 'diagram',
      id: 'w7-facade',
      title: t('Six conversations become one', 'ست محادثات بقوا واحدة'),
      caption: t('The facade does not hide the parts. A client with a special need can still talk to the subsystem directly.', 'الـ facade مش بيقفل على الأجزاء. والـ client اللي محتاج حاجة خاصة يقدر يكلّم الـ subsystem مباشرة.'),
    },
    {
      kind: 'code',
      title: 'HomeTheaterFacade.java',
      verdict: 'good',
      highlight: [7, 16],
      code: `public class HomeTheaterFacade {
    private final Amplifier amp;
    private final Projector projector;
    private final StreamingPlayer player;
    // ... the constructor injects every subsystem part

    public void watchMovie(String movie) {
        lights.dim(10);
        screen.down();
        projector.on();
        amp.on(); amp.setVolume(5);
        player.on(); player.play(movie);
    }
}

// Client: homeTheater.watchMovie("Raiders");`,
    },

    part(t('The principle: talk only to your friends', 'المبدأ: كلّم أصحابك بس')),
    {
      kind: 'memorize',
      label: 'Principle of Least Knowledge (Law of Demeter)',
      text: 'Talk only to your immediate friends.',
    },
    {
      kind: 'cards',
      title: t('Inside a method, call methods only on…', 'جوّه أي method، نادي methods بس على…'),
      numbered: true,
      columns: 2,
      items: [
        { title: 'The object itself', tone: 'blue', tag: 'this', body: t('Your own methods.', 'الـ methods بتاعتك.') },
        { title: 'Objects passed in as a parameter', tone: 'teal', tag: 'parameter', body: t('Someone handed you this friend.', 'حد عرّفك على الصاحب ده.') },
        { title: 'Any object the method creates', tone: 'violet', tag: 'new', body: t('You made it, so you know it.', 'انت اللي عملته، فانت عارفه.') },
        { title: 'Any component of the object', tone: 'amber', tag: 'field: has-a', body: t('The parts you are built from.', 'الأجزاء اللي انت معمول منها.') },
      ],
    },
    {
      kind: 'code',
      title: 'The train wreck, and the fix',
      verdict: 'good',
      highlight: [2, 5],
      code: `// BAD: we call a method on what another call returned (a friend's friend)
double t1 = station.getThermometer().getTemperature();

// GOOD: the station makes the request for us
double t2 = station.getTemperature();`,
      notes: [t('We know one friend, not its friends. If the station replaces its thermometer, our code does not notice.', 'إحنا عارفين صاحب واحد، مش أصحابه. لو المحطة غيّرت الترمومتر، الكود بتاعنا مش هيحس.')],
    },

    part(t('Three wrappers, three intents', 'تلات wrappers، وتلات نيات')),
    {
      kind: 'diagram',
      id: 'w7-wrappers',
      title: t('Same wrapping, different shapes', 'نفس التغليف، وأشكال مختلفة'),
      caption: t('Read the arrows. Facade **fans out** to a subsystem. Adapter **translates** to a different interface. Decorator **implements and contains** the same interface, so wrappers can nest.', 'اقرا الأسهم. الـ Facade **بيتفرّع** على subsystem. والـ Adapter **بيترجم** لـ interface مختلفة. والـ Decorator **بينفّذ وبيحتوي** نفس الـ interface، فينفع تحط واحد جوّه التاني.'),
    },
    {
      kind: 'table',
      caption: t('How to tell them apart', 'تفرّق بينهم إزاي'),
      headers: ['', 'Facade', 'Adapter', 'Decorator'],
      rows: [
        [t('**Intent**'), t('Simplify an interface', 'تبسيط interface'), t('Convert one interface into another', 'تحويل interface لـ interface تانية'), t('Add responsibilities', 'إضافة مسؤوليات')],
        [t('**Wraps**'), t('Many objects (a subsystem)', 'objects كتير (subsystem)'), t('One object (usually)', 'object واحد (غالبًا)'), t('One object, same interface', 'object واحد بنفس الـ interface')],
        [t('**Client sees**'), t('A new, simpler interface', 'interface جديدة أبسط'), t('The interface it expects', 'الـ interface اللي متوقعها'), t('An unchanged interface', 'نفس الـ interface من غير تغيير')],
        [t('**Can stack?**'), t('No', 'لأ'), t('Rarely', 'نادرًا'), t('Yes', 'آه')],
        [t('**Home theater**'), t('`watchMovie()`'), t('Old projector → new remote API', 'projector قديم ← remote API جديد'), t('Logging around amp calls', 'logging حوالين نداءات الـ amp')],
        [t('**Classic example**'), t('`HomeTheaterFacade`'), t('`Duck` ← `TurkeyAdapter` → `Turkey`'), t('`Mocha(Whip(DarkRoast))`')],
      ],
    },
    {
      kind: 'hook',
      title: t('One verb each', 'فعل واحد لكل واحد'),
      phrase: 'Facade simplifies · Adapter converts · Decorator adds',
      body: t('When you see a wrapper, ask: did the interface get **simpler**, get **different**, or stay the **same**?', 'لما تشوف wrapper اسأل: الـ interface بقت **أبسط**، ولا **مختلفة**، ولا فضلت **زي ما هي**؟'),
    },
    {
      kind: 'cards',
      title: t('Facades in the real world', 'facades في الواقع'),
      columns: 4,
      items: [
        { icon: 'landmark', title: 'API gateway', tone: 'blue', body: t('One entry point for many microservices.', 'مدخل واحد لـ microservices كتير.') },
        { icon: 'users', title: 'BFF', tone: 'teal', tag: 'Backend for Frontend', body: t('A facade per client app.', 'facade لكل تطبيق client.') },
        { icon: 'package', title: 'SDKs', tone: 'violet', body: t('`s3.putObject()` hides signing, retries and HTTP.', '`s3.putObject()` بتخبّي الـ signing والـ retries والـ HTTP.') },
        { icon: 'database', title: 'JdbcTemplate', tone: 'amber', body: t('Spring hides the connection, the statement, closing and exceptions.', 'Spring بيخبّي الـ connection والـ statement والقفل والـ exceptions.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('The cost: a facade can grow into a god class', 'التكلفة: الـ facade ممكن يكبر ويبقى god class'),
      body: t('It adds wrapper methods, and every team wants one more. Keep it **thin**: it should forward and order calls, not hold business rules. If it starts making decisions, split it by use case.', 'بيضيف wrapper methods، وكل فريق عايز واحدة زيادة. خلّيه **خفيف**: يحوّل النداءات ويرتّبها، وميشيلش business rules. ولو بدأ ياخد قرارات، قسّمه حسب الـ use case.'),
    },
  ],
  keyTerms: [
    { term: 'Facade', definition: t('A unified, higher-level interface over a subsystem that makes it easier to use.', 'interface موحّدة وأعلى مستوى فوق subsystem بتخلّيه أسهل في الاستخدام.') },
    { term: 'Law of Demeter', definition: t('Principle of Least Knowledge: talk only to your immediate friends (this, parameters, created objects, fields).', 'مبدأ أقل معرفة: كلّم أصحابك القريبين بس (this والـ parameters واللي عملته والـ fields).') },
    { term: 'Train wreck', definition: t('A chain of calls on returned objects, like a.getB().getC(). A sign of a Demeter violation.', 'سلسلة نداءات على objects راجعة، زي a.getB().getC(). علامة على كسر الـ Demeter.') },
    { term: 'Adapter', definition: t('Wraps one object to convert its interface into the one the client expects.', 'بيغلّف object واحد عشان يحوّل الـ interface بتاعته للي الـ client متوقعها.') },
    { term: 'Decorator', definition: t('Wraps an object with the same interface to add responsibilities; decorators can be stacked.', 'بيغلّف object بنفس الـ interface عشان يضيف مسؤوليات؛ وينفع تحطهم فوق بعض.') },
    { term: 'God class', definition: t('A class that knows and does too much. The way a facade goes bad.', 'class عارف وبيعمل أكتر من اللازم. وده الشكل اللي الـ facade بيبوظ بيه.') },
  ],
  recap: [
    t('Home theater: 13 calls on 6 classes become watchMovie().', 'الـ home theater: 13 نداء على 6 classes بقوا watchMovie().'),
    t('The facade simplifies but does not lock the subsystem away.', 'الـ facade بيبسّط بس مش بيقفل الـ subsystem.'),
    t('Law of Demeter: call methods only on this, parameters, objects you create, and your fields.', 'الـ Law of Demeter: نادي methods بس على this والـ parameters واللي بتعمله والـ fields بتاعتك.'),
    t('Facade simplifies many, Adapter converts one, Decorator adds and keeps the interface.', 'الـ Facade بيبسّط كتير، والـ Adapter بيحوّل واحد، والـ Decorator بيضيف ويسيب الـ interface.'),
    t('Only Decorator stacks freely, because it is-a and has-a the same type.', 'الـ Decorator بس اللي بيتحط فوق بعضه براحته، عشان هو is-a وhas-a نفس النوع.'),
    t('Risk: a facade that grows into a god class.', 'الخطر: facade يكبر ويبقى god class.'),
  ],
}
