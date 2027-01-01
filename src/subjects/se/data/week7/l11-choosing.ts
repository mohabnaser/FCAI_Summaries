import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 53–58 and 60: the BuildRunner synthesis, selection guide, toolbox and patternitis, discussion questions, closing. */
export const choosing: Lesson = {
  id: 'w7-choosing',
  weekId: 'week-7',
  order: 11,
  title: 'Choosing a Pattern, and Knowing When Not To',
  shortTitle: 'Choosing patterns',
  slides: [53, 54, 55, 56, 57, 58, 60],
  minutes: 20,
  tldr: t(
    'A CI build runner that everyone is afraid to touch is rescued by **eight patterns, one per change request**. That is how you choose: start from **the change that hurts**, then pick the pattern that makes it cheap, then accept its **trade-off**. The opposite is **patternitis**. The litmus test: can you **name the change** this pattern makes cheaper, and has it happened (or is it certain)? If not, write the simplest code that works.',
    'CI build runner كله خايف يلمسه، بننقذه بـ **تمن patterns، واحد لكل طلب تغيير**. وهي دي طريقة الاختيار: ابدأ من **التغيير اللي بيوجع**، وبعدين اختار الـ pattern اللي بيرخّصه، وبعدين اقبل الـ **trade-off** بتاعه. والعكس اسمه **patternitis**. والاختبار: تقدر **تسمّي التغيير** اللي الـ pattern ده بيرخّصه، وحصل فعلًا (أو مؤكد)؟ لو لأ، اكتب أبسط كود شغّال.',
  ),
  blocks: [
    part(t('Synthesis: the build script that ate the team', 'تجميع: الـ build script اللي أكل الفريق')),
    {
      kind: 'case',
      label: 'The scenario',
      title: '“Nobody dares touch BuildRunner any more”',
      beats: [
        { label: 'Then', icon: 'turtle', tone: 'teal', text: t('Your team’s CI build runner started as **50 lines**.', 'الـ CI build runner بتاع فريقك بدأ **50 سطر**.') },
        { label: 'Now', icon: 'boxes', tone: 'amber', text: t('It compiles, tests, packages and deploys a **dozen services**. Every request edits the same giant class.', 'دلوقتي بيعمل compile وtest وpackage وdeploy لـ **دستة خدمات**. وكل طلب بيعدّل نفس الـ class العملاق.') },
        { label: 'The pain', icon: 'siren', tone: 'rose', text: t('“Every time someone adds a step, the **whole build breaks**.”', '“كل ما حد يزوّد خطوة، **الـ build كله بيقع**.”') },
      ],
      lesson: t('A pipeline is a list of steps; some steps contain sub-steps; and the order and the parallelism keep changing.', 'الـ pipeline ليستة خطوات؛ وشوية خطوات جواها خطوات؛ والترتيب والتوازي بيتغيروا على طول.'),
    },
    {
      kind: 'code',
      title: 'BuildRunner.java — naive version',
      verdict: 'bad',
      highlight: [4, 5, 9, 15],
      code: `public class BuildRunner {
    public void run(List<String[]> steps) {
        for (String[] s : steps) {
            System.out.println("Starting " + s[0]);   // println = the only monitoring
            switch (s[0]) {                           // new step = edit here
                case "shell":  exec(s[1]); break;
                case "docker": dockerBuild(s[1]); break;
                case "test":
                    for (String t : s[1].split(","))  // nested loop for sub-steps
                        exec("mvn test -pl " + t);
                    break;
                default: throw new IllegalArgumentException(s[0]);
            }
            System.out.println("Finished " + s[0]);
        }   // always sequential, no undo, no events
    }
}`,
    },
    {
      kind: 'practice',
      stage: 'Which pattern?',
      title: 'Match six change requests to patterns',
      task: t(
        '**1.** Add new step types without editing the runner. **2.** Steps can contain sub-steps, nested to any depth, walked without exposing the list. **3.** Run stages sequentially, in parallel, or stop at the first failure. **4.** Every task must log, time and clean up the same way. **5.** The IDE and a Slack bot want started / finished / failed events. **6.** CI just wants one call: `Pipeline.run("build.yaml")`.',
        '**1.** أنواع خطوات جديدة من غير تعديل الـ runner. **2.** خطوات جواها خطوات لأي عمق، ونمشي عليها من غير ما نكشف الليستة. **3.** المراحل تشتغل ورا بعض، أو بالتوازي، أو تقف عند أول فشل. **4.** كل task لازم يعمل log وtiming وcleanup بنفس الطريقة. **5.** الـ IDE وSlack bot عايزين events: بدأ / خلص / فشل. **6.** الـ CI عايز نداء واحد: `Pipeline.run("build.yaml")`.',
      ),
      hints: [
        t('Requests 1 and 2 need **two patterns each**.', 'الطلب 1 و2 محتاجين **اتنين patterns لكل واحد**.'),
        t('Look for the signal words: “nested”, “same way”, “want events”, “one call”.', 'دوّر على الكلمات اللي بتدل: “nested”، “same way”، “want events”، “one call”.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('Each change request maps to a pattern', 'كل طلب تغيير ليه pattern'),
          headers: ['Change request', 'Pattern', 'Role in the build pipeline'],
          rows: [
            [t('New step types without editing the runner', 'أنواع خطوات جديدة من غير تعديل الـ runner'), t('**Command + Factory**'), t('Every step is a `Task`; `TaskFactory` builds it from YAML, so the runner never switches on type.', 'كل خطوة `Task`؛ و`TaskFactory` بتبنيها من الـ YAML، فالـ runner عمره ما بيعمل switch على النوع.')],
            [t('Steps contain sub-steps (test = unit + integration)', 'خطوات جواها خطوات (test = unit + integration)'), t('**Composite + Iterator**'), t('`TaskGroup` is a `Task` holding children; `iterator()` walks them without exposing the list.', '`TaskGroup` هو `Task` وماسك children؛ و`iterator()` بيمشي عليهم من غير ما يكشف الليستة.')],
            [t('Run in parallel, or stop at the first failure', 'تشغيل بالتوازي، أو الوقوف عند أول فشل'), t('**Strategy**'), t('`TaskGroup` delegates to `Sequential`, `Parallel` or `FailFast`.', '`TaskGroup` بيسلّم لـ `Sequential` أو `Parallel` أو `FailFast`.')],
            [t('Log, time and clean up the same way', 'log وtiming وcleanup بنفس الطريقة'), t('**Template Method**'), t('`AbstractTask.execute()`: `before()` → `doRun()` → `after()`. Subclasses only write `doRun()`.', '`AbstractTask.execute()`: `before()` ← `doRun()` ← `after()`. والـ subclasses بتكتب `doRun()` بس.')],
            [t('The IDE and a Slack bot want progress events', 'الـ IDE وSlack bot عايزين events'), t('**Observer**'), t('`TaskListener`s receive started / finished / failed events.', 'الـ `TaskListener`s بتستلم events: بدأ / خلص / فشل.')],
            [t('CI just wants one call', 'الـ CI عايز نداء واحد'), t('**Facade**'), t('`Pipeline.run(file)` hides the factory, the strategy and the listeners.', '`Pipeline.run(file)` بتخبّي الـ factory والـ strategy والـ listeners.')],
          ],
        },
        {
          kind: 'diagram',
          id: 'w7-build-pipeline',
          title: t('One architecture, eight patterns', 'architecture واحدة، وتمن patterns'),
          caption: t('New step types, nesting, scheduling, shared lifecycle, monitoring, single entry point: each concern has its own place to change.', 'أنواع خطوات جديدة، وتداخل، وجدولة، وlifecycle مشترك، ومراقبة، ومدخل واحد: كل موضوع ليه مكانه اللي بيتغير فيه.'),
        },
        {
          kind: 'code',
          title: 'The heart of it: AbstractTask and TaskGroup',
          verdict: 'good',
          highlight: [4, 19, 23],
          code: `abstract class AbstractTask implements Task {
    private final List<TaskListener> listeners = new ArrayList<>();

    public final void execute() {                  // Template Method
        long start = System.nanoTime();
        listeners.forEach(l -> l.onStarted(this)); // Observer
        before();
        try {
            doRun();
            listeners.forEach(l -> l.onFinished(this, System.nanoTime() - start));
        } catch (RuntimeException e) {
            listeners.forEach(l -> l.onFailed(this, e));
            throw e;
        } finally { after(); }                     // cleanup always runs
    }
    void addListener(TaskListener l) { listeners.add(l); }
    protected void before() { }
    protected void after() { }
    protected abstract void doRun();
}

class TaskGroup extends AbstractTask implements Iterable<Task> {   // Composite + Iterator
    private final List<Task> children = new ArrayList<>();
    private final ExecutionStrategy strategy;      // Strategy
    TaskGroup(ExecutionStrategy strategy) { this.strategy = strategy; }
    void add(Task t) { children.add(t); }
    public Iterator<Task> iterator() { return children.iterator(); }
    protected void doRun() { strategy.run(iterator()); }
    public void undo() {                           // reverse order, like a macro
        for (int i = children.size() - 1; i >= 0; i--) children.get(i).undo();
    }
}`,
        },
      ],
    },

    part(t('The pattern selection guide', 'دليل اختيار الـ pattern')),
    {
      kind: 'table',
      caption: t('Start from the problem, end with the price', 'ابدأ من المشكلة وانتهي بالتكلفة'),
      headers: ['Problem (the crisis)', 'Pattern', 'Trade-off'],
      rows: [
        [t('An algorithm varies or must swap at runtime', 'خوارزمية بتتغير أو لازم تتبدّل وقت التشغيل'), t('**Strategy**'), t('More classes; the client must choose', 'classes أكتر؛ والـ client لازم يختار')],
        [t('Many objects must react to a state change', 'objects كتير لازم تتفاعل مع تغيير حالة'), t('**Observer**'), t('Leaks, ordering, threading', 'leaks وترتيب وthreading')],
        [t('Client code is tied to the concrete classes it creates', 'كود الـ client مربوط بالـ concrete classes اللي بيعملها'), t('**Factory Method / Abstract Factory**'), t('Parallel hierarchies; Abstract Factory is hard to extend with a new product', 'شجرتين متوازيتين؛ والـ Abstract Factory صعب تضيف فيه نوع منتج جديد')],
        [t('Requests must be queued, logged or undone', 'طلبات لازم تتحط في queue أو تتسجل أو يتعملها undo'), t('**Command**'), t('A class per action; undo state to keep', 'class لكل فعل؛ وحالة للـ undo لازم تتحفظ')],
        [t('A subsystem is too complex to use', 'subsystem معقد في الاستخدام'), t('**Facade**'), t('Wrapper methods; can grow into a god class', 'wrapper methods؛ وممكن يكبر ويبقى god class')],
        [t('Fixed algorithm, some steps vary', 'خوارزمية ثابتة وشوية خطوات بتتغير'), t('**Template Method**'), t('Inheritance lock-in', 'مربوط بالـ inheritance')],
        [t('Traverse without exposing internals', 'تمشي على العناصر من غير ما تكشف التفاصيل'), t('**Iterator**'), t('Extra object; concurrent modification', 'object زيادة؛ وconcurrent modification')],
        [t('Part-whole trees treated uniformly', 'شجرة جزء-كل بتتعامل بشكل موحّد'), t('**Composite**'), t('Transparency vs safety', 'transparency قصاد safety')],
      ],
    },
    {
      kind: 'cards',
      title: t('Your design toolbox: nine principles', 'عدّة التصميم: تسع مبادئ'),
      columns: 3,
      numbered: true,
      items: [
        { title: 'Encapsulate what varies', tag: 'Strategy, Iterator', body: t('Pull the changing part out.', 'طلّع الجزء اللي بيتغير برّه.') },
        { title: 'Favor composition over inheritance', tag: 'Strategy', body: t('HAS-A before IS-A.', 'HAS-A قبل IS-A.') },
        { title: 'Program to interfaces', tag: 'all of them', body: t('Not to implementations.', 'مش على implementations.') },
        { title: 'Strive for loose coupling', tag: 'Observer', body: t('Between objects that interact.', 'بين الـ objects اللي بتتعامل مع بعض.') },
        { title: 'Open for extension, closed for modification', tag: 'Factory', body: t('New behaviour = new code.', 'سلوك جديد = كود جديد.') },
        { title: 'Depend on abstractions', tag: 'DIP · Factory', body: t('Not on concrete classes.', 'مش على concrete classes.') },
        { title: 'Talk only to your friends', tag: 'Facade', body: t('Least Knowledge.', 'أقل معرفة.') },
        { title: 'Don’t call us, we’ll call you', tag: 'Template Method', body: t('The Hollywood Principle.', 'الـ Hollywood Principle.') },
        { title: 'One reason to change', tag: 'SRP · Iterator', body: t('One responsibility per class.', 'مسؤولية واحدة لكل class.') },
      ],
    },

    part(t('Patternitis: the disease of too many patterns', 'Patternitis: مرض الـ patterns الكتير')),
    {
      kind: 'cards',
      title: t('Symptoms', 'الأعراض'),
      columns: 2,
      items: [
        { icon: 'alert', title: 'A Strategy with exactly one implementation', tone: 'rose', body: t('Nothing varies, so nothing needed encapsulating.', 'مفيش حاجة بتتغير، فمكانش فيه حاجة محتاجة تتعزل.') },
        { icon: 'alert', title: 'FactoryFactoryProvider class names', tone: 'rose', body: t('The structure is now about itself, not about the domain.', 'الـ structure بقى عن نفسه مش عن المجال.') },
        { icon: 'alert', title: 'Five classes to print “Hello”', tone: 'rose', body: t('You paid the cost and bought no flexibility.', 'دفعت التكلفة ومكسبتش أي مرونة.') },
        { icon: 'alert', title: 'Patterns chosen before the problem is known', tone: 'rose', body: t('The solution went looking for a problem.', 'الحل هو اللي بيدوّر على مشكلة.') },
      ],
    },
    {
      kind: 'memorize',
      label: 'The litmus test',
      text: 'Can you name the change this pattern makes cheaper, and has that change happened (or is it certain)? If not, use the simplest code that works.',
    },
    {
      kind: 'case',
      label: 'Monday, 9:02 AM · #dev-team',
      title: '“Quick change…”',
      beats: [
        { label: 'The message', icon: 'megaphone', tone: 'amber', text: t('Somebody **will** send that message on Monday.', 'أكيد حد **هيبعت** الرسالة دي يوم الاتنين.') },
        { label: 'Your answer', icon: 'check', tone: 'teal', text: t('With these patterns it can be “**add one class**” instead of “give me a week”.', 'مع الـ patterns دي ممكن يبقى “**نزوّد class واحد**” بدل “ادّيني أسبوع”.') },
      ],
      lesson: t('Design for the change you can **see coming**, not for every change you can **imagine**.', 'صمّم للتغيير اللي **شايفه جاي**، مش لكل تغيير تقدر **تتخيله**.'),
    },

    part(t('Practice: three questions to argue about', 'تمرين: تلات أسئلة للنقاش')),
    {
      kind: 'practice',
      stage: 'Question 1 · Evaluate',
      title: 'The report exporter: Strategy or Template Method?',
      task: t('A report exporter writes **PDF, CSV and HTML**. Every format opens a file, writes a header, rows and a footer. Strategy or Template Method? **Justify with the mechanism and the variation point.**', 'report exporter بيكتب **PDF وCSV وHTML**. وكل صيغة بتفتح ملف، وتكتب header وصفوف وfooter. Strategy ولا Template Method؟ **برّر بالطريقة ونقطة التغيير.**'),
      hints: [t('Which is fixed: the order of the steps, or the way a row is written?', 'إيه الثابت: ترتيب الخطوات، ولا طريقة كتابة الصف؟')],
      answer: [
        {
          kind: 'callout',
          tone: 'key',
          title: t('Template Method is the better fit', 'الـ Template Method أنسب'),
          body: t('**Variation point:** only *some steps* differ (how a header, a row and a footer are written). The order open → header → rows → footer → close is the same for all. **Mechanism:** inheritance. A `final export()` in `ReportExporter` fixes the order and guarantees that the file is closed; `PdfExporter`, `CsvExporter` and `HtmlExporter` fill the steps.', '**نقطة التغيير:** *شوية خطوات* بس مختلفة (الـ header والصف والـ footer بيتكتبوا إزاي). والترتيب فتح ← header ← صفوف ← footer ← قفل واحد للكل. **الطريقة:** inheritance. `final export()` في `ReportExporter` بتثبّت الترتيب وبتضمن إن الملف يتقفل؛ و`PdfExporter` و`CsvExporter` و`HtmlExporter` بيملوا الخطوات.'),
        },
        {
          kind: 'callout',
          tone: 'note',
          title: t('When Strategy would win', 'إمتى الـ Strategy تكسب'),
          body: t('If one exporter object must **switch format at runtime**, or if a format does not follow the skeleton at all (an API upload with no header and footer), the whole algorithm varies. Then compose with a `ReportFormat` strategy. Naming this condition makes the answer stronger.', 'لو exporter object واحد لازم **يغيّر الصيغة وقت التشغيل**، أو لو فيه صيغة مش ماشية على الهيكل أصلًا (رفع على API من غير header وfooter)، يبقى الخوارزمية كلها بتتغير. ساعتها استخدم composition بـ `ReportFormat` strategy. وذكر الشرط ده بيقوّي الإجابة.'),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Question 2 · Design',
      title: 'A collaborative drawing app: which patterns, and where?',
      task: t('Shapes group into shapes, **every edit can be undone**, and all connected users **see changes live**.', 'الأشكال بتتجمع في أشكال، و**كل تعديل يتعمله undo**، وكل المستخدمين المتصلين **يشوفوا التغيير لحظيًا**.'),
      hints: [t('Each of the three clauses in the description points at one pattern.', 'كل جملة من التلاتة بتشاور على pattern.')],
      answer: [
        {
          kind: 'table',
          headers: ['Requirement', 'Pattern', 'Where'],
          rows: [
            [t('Shapes group into shapes', 'أشكال جوّه أشكال'), t('**Composite**'), t('`Shape` is the component; `Circle` and `Line` are leaves; `Group` holds `List<Shape>`. `move()` on a group moves every child.', '`Shape` هو الـ component؛ و`Circle` و`Line` أوراق؛ و`Group` ماسك `List<Shape>`. و`move()` على group بتحرّك كل اللي جواه.')],
            [t('Every edit can be undone', 'كل تعديل يتعمله undo'), t('**Command** + History'), t('`MoveShape`, `DeleteShape`, `GroupShapes`; each stores what its `undo()` needs.', '`MoveShape` و`DeleteShape` و`GroupShapes`؛ وكل واحد حافظ اللي `undo()` محتاجاه.')],
            [t('Connected users see changes live', 'المستخدمين يشوفوا التغيير لحظيًا'), t('**Observer**'), t('The document is the subject; each canvas is an observer. Between machines, a broker takes the place of the list.', 'المستند هو الـ subject؛ وكل canvas هو observer. وبين الأجهزة، broker بيحل محل الليستة.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('They combine in one line', 'بيتركّبوا في سطر واحد'),
          body: t('The server sends the **command objects themselves** to the other users, and each canvas executes them. One open question worth raising: with several users, should undo revert *your* last edit or *the* last edit?', 'السيرفر بيبعت **الـ command objects نفسها** لباقي المستخدمين، وكل canvas بينفّذها. وسؤال مهم تطرحه: مع كذا مستخدم، الـ undo يرجّع آخر تعديل *ليك* ولا آخر تعديل *خالص*؟'),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Question 3 · Analyze',
      title: '“Facade just hides the Law of Demeter violations inside one class.”',
      task: t('Critique this claim. And when does a facade become a **god class**?', 'انقد الجملة دي. وإمتى الـ facade بيبقى **god class**؟'),
      hints: [t('Are the facade’s subsystem parts its friends, by the four rules?', 'أجزاء الـ subsystem بالنسبة للـ facade، هل هم أصحابه حسب الأربع قواعد؟')],
      answer: [
        {
          kind: 'list',
          items: [
            t('**The claim is mostly wrong.** The facade holds the amplifier, projector and screen as **fields**. Calling a component of yourself is allowed by rule 4, so `amp.on()` inside the facade is not a violation.', '**الجملة غلط في أغلبها.** الـ facade ماسك الـ amplifier والـ projector والـ screen كـ **fields**. ونداء جزء منك مسموح بالقاعدة 4، فـ `amp.on()` جوّه الـ facade مش مخالفة.'),
            t('**What it really does is reduce knowledge:** before, *every* client knew six classes. Now each client has one friend, and one class knows the six.', '**اللي بيعمله فعلًا إنه بيقلل المعرفة:** قبل كده *كل* client كان عارف ست classes. دلوقتي كل client ليه صاحب واحد، وclass واحد بس عارف الستة.'),
            t('**Where the claim has a point:** if the facade writes `player.getScreen().getLamp().dim()`, the train wreck is still there and only moved.', '**فين معاها حق:** لو الـ facade كاتب `player.getScreen().getLamp().dim()`، يبقى الـ train wreck لسه موجود واتنقل بس.'),
            t('**It becomes a god class** when it holds **business decisions** instead of forwarding, when it covers **unrelated subsystems**, or when **every team edits it** for different reasons (SRP broken). Fix: several small facades, one per use case.', '**بيبقى god class** لما يشيل **قرارات business** بدل ما يحوّل النداءات، أو يغطّي **subsystems مالهاش علاقة ببعض**، أو **كل فريق يعدّله** لسبب مختلف (الـ SRP اتكسر). الحل: كذا facade صغير، واحد لكل use case.'),
          ],
        },
      ],
    },
    {
      kind: 'table',
      caption: t('Where to go next', 'تكمّل قراية فين'),
      headers: ['Book', 'Author', 'Read it for'],
      rows: [
        [t('Head First Design Patterns, 2nd ed.'), t('Freeman and Robson'), t('The stories in these lessons', 'القصص اللي في الدروس دي')],
        [t('Design Patterns (GoF)'), t('Gamma, Helm, Johnson, Vlissides'), t('The catalogue', 'الكتالوج')],
        [t('Refactoring to Patterns'), t('Kerievsky'), t('How to get there in small steps', 'توصل لها إزاي بخطوات صغيرة')],
        [t('Clean Architecture'), t('Martin'), t('Principles at system scale', 'المبادئ على مستوى السيستم')],
        [t('Effective Java'), t('Bloch'), t('Idiomatic Java, factories, builders', 'كتابة Java صح، وfactories وbuilders')],
      ],
    },
  ],
  keyTerms: [
    { term: 'Patternitis', definition: t('Using patterns where nothing varies: the cost of indirection with no flexibility gained.', 'استخدام patterns في مكان مفيش فيه حاجة بتتغير: تكلفة indirection من غير مرونة.') },
    { term: 'Litmus test', definition: t('Name the change the pattern makes cheaper, and check it has happened or is certain. If you cannot, use the simplest code.', 'سمّي التغيير اللي الـ pattern بيرخّصه، واتأكد إنه حصل أو مؤكد. لو مش قادر، استخدم أبسط كود.') },
    { term: 'Change request → pattern', definition: t('The way to choose: start from the change that hurts, then find the pattern that isolates it.', 'طريقة الاختيار: ابدأ من التغيير اللي بيوجع، وبعدين شوف الـ pattern اللي بيعزله.') },
    { term: 'Pattern synthesis', definition: t('Several patterns working in one design, each owning one kind of change.', 'كذا pattern شغّالين في تصميم واحد، وكل واحد مسؤول عن نوع تغيير.') },
    { term: 'Anti-pattern', definition: t('A common solution that looks right and causes harm, such as patternitis or a god class.', 'حل منتشر شكله صح وبيضر، زي الـ patternitis أو الـ god class.') },
  ],
  recap: [
    t('BuildRunner: six change requests, eight patterns. Command + Factory, Composite + Iterator, Strategy, Template Method, Observer, Facade.', 'الـ BuildRunner: ست طلبات تغيير وتمن patterns. Command + Factory، وComposite + Iterator، وStrategy، وTemplate Method، وObserver، وFacade.'),
    t('Choose by the problem: what change hurts? Then accept the trade-off.', 'اختار بالمشكلة: أنهي تغيير بيوجع؟ وبعدين اقبل الـ trade-off.'),
    t('Patternitis: one-implementation strategies, FactoryFactoryProvider, five classes for Hello.', 'الـ Patternitis: strategy بـ implementation واحد، وFactoryFactoryProvider، وخمس classes عشان Hello.'),
    t('Litmus test: name the change, and check that it is real. Otherwise write the simplest code that works.', 'الاختبار: سمّي التغيير واتأكد إنه حقيقي. غير كده اكتب أبسط كود شغّال.'),
    t('Design for the change you can see coming, not for every change you can imagine.', 'صمّم للتغيير اللي شايفه جاي، مش لكل تغيير تتخيله.'),
  ],
}
