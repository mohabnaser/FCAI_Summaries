import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 6–11: SimUDuck, the three principles, Strategy in UML and Java, real uses, costs, Q&A. */
export const strategy: Lesson = {
  id: 'w7-strategy',
  weekId: 'week-7',
  order: 2,
  title: 'Strategy: Swap the Algorithm, Keep the Class',
  shortTitle: 'Strategy',
  slides: [6, 7, 8, 9, 10, 11],
  minutes: 16,
  tldr: t(
    'Joe adds `fly()` to `Duck` and rubber ducks start flying: **inheritance gave behaviour to a subclass that must never have it**. Interfaces fix that but copy `fly()` into every duck. **Strategy** moves each varying behaviour into its own class behind an interface, and the duck **delegates** to it. Result: one copy of each behaviour, and you can swap it **at runtime**.',
    'Joe زوّد `fly()` في `Duck` فالبط المطاطي بدأ يطير: **الـ inheritance ادّى سلوك لـ subclass المفروض ميبقاش عنده أبدًا**. الـ interfaces بتحل دي بس بتنسخ `fly()` في كل بطة. الـ **Strategy** بينقل كل سلوك بيتغير لـ class لوحده ورا interface، والبطة **بتسلّمله الشغل (delegation)**. النتيجة: نسخة واحدة من كل سلوك، وتقدر تبدّله **وقت التشغيل**.',
  ),
  blocks: [
    part(t('The crisis: flying rubber ducks', 'الأزمة: بط مطاطي بيطير')),
    {
      kind: 'case',
      label: 'SimUDuck',
      title: 'One line of reuse, one flying rubber duck',
      beats: [
        { label: 'The design', icon: 'boxes', tone: 'blue', text: t('`Duck` has `quack()`, `swim()` and an abstract `display()`. MallardDuck, RedheadDuck and RubberDuck extend it.', 'الـ `Duck` فيه `quack()` و`swim()` و`display()` abstract. وMallardDuck وRedheadDuck وRubberDuck بيعملوا extend ليه.') },
        { label: 'The change', icon: 'sparkles', tone: 'amber', text: t('Ducks must fly. Joe adds **one line** to the superclass: `fly()`. Every duck gets it for free.', 'البط لازم يطير. Joe زوّد **سطر واحد** في الـ superclass: `fly()`. وكل البط خده ببلاش.') },
        { label: 'The demo', icon: 'siren', tone: 'rose', text: t('In front of the shareholders, a squeaky **rubber duck flies across the screen**.', 'قدام المساهمين، **بطة مطاطية بتزمّر طارت على الشاشة**.') },
      ],
      lesson: t('Inheritance gave behaviour to a subclass that must never have it. The edit was local; the effect was global.', 'الـ inheritance ادّى سلوك لـ subclass المفروض ميبقاش عنده أبدًا. التعديل كان في مكان واحد، والأثر في كل مكان.'),
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('The 30-second fix, and why it rots', 'الحل السريع، وليه بيعفّن'),
      body: t(
        'Override `fly()` in `RubberDuck` to do nothing. It works today. Tomorrow comes a wooden decoy duck, which neither flies nor quacks, and you override again. Every new duck means checking every inherited method.',
        'اعمل override لـ `fly()` في `RubberDuck` وخلّيها متعملش حاجة. هتشتغل النهارده. بكرة تيجي بطة خشب لا بتطير ولا بتصوّت، فتعمل override تاني. وكل بطة جديدة معناها تراجع كل method ورثتها.',
      ),
    },

    part(t('Attempt 2: interfaces stop the bug and kill reuse', 'المحاولة التانية: الـ interfaces حلّت المشكلة وموّتت الـ reuse')),
    {
      kind: 'code',
      title: 'Flyable and Quackable',
      verdict: 'bad',
      highlight: [6, 9],
      code: `interface Flyable { void fly(); }
interface Quackable { void quack(); }

class MallardDuck extends Duck
        implements Flyable, Quackable {
    public void fly() { /* flap wings */ }
}
class RedheadDuck extends Duck implements Flyable, Quackable {
    public void fly() { /* flap wings */ }   // copy!
}
// 48 duck classes = 48 copies of fly()`,
      notes: [
        t('An interface like this carries **no implementation**, so the same behaviour is duplicated in every class.', 'الـ interface دي **مفيهاش implementation**، فنفس السلوك متكرر في كل class.'),
        t('Changing how flying works means editing **every flying duck**. We fixed the rubber duck and destroyed code reuse.', 'لو عايز تغيّر طريقة الطيران هتعدّل **كل البط اللي بيطير**. صلّحنا البطة المطاطية ودمّرنا الـ reuse.'),
      ],
    },

    part(t('The three principles that solve it', 'التلات مبادئ اللي بتحلها')),
    {
      kind: 'cards',
      numbered: true,
      columns: 3,
      items: [
        { title: 'Encapsulate what varies', tone: 'teal', body: t('Identify what changes (flying, quacking) and **pull it out** of what stays the same.', 'حدد اللي بيتغير (الطيران والصوت) و**طلّعه برّه** اللي ثابت.') },
        { title: 'Favor composition over inheritance', tone: 'violet', body: t('A duck **HAS-A** `FlyBehavior` instead of **IS-A** flyer. Behaviour can change at runtime.', 'البطة **عندها** `FlyBehavior` (HAS-A) بدل ما **تبقى** طيّارة (IS-A). والسلوك ممكن يتغير وقت التشغيل.') },
        { title: 'Program to an interface', tone: 'blue', body: t('Program to a **supertype** (`FlyBehavior`), not an implementation (`FlyWithWings`).', 'اكتب الكود على **supertype** (`FlyBehavior`) مش على implementation (`FlyWithWings`).') },
      ],
    },
    {
      kind: 'diagram',
      id: 'w7-strategy',
      title: t('The duck delegates what varies', 'البطة بتسلّم الشغل اللي بيتغير'),
      caption: t(
        'Flying and quacking left the `Duck` hierarchy and became two small families of their own. `Duck` keeps one reference to each.',
        'الطيران والصوت خرجوا من شجرة `Duck` وبقوا عيلتين صغيرين لوحدهم. والـ `Duck` محتفظ بـ reference لكل واحدة.',
      ),
    },
    {
      kind: 'definition',
      term: 'Strategy pattern',
      definition: t('Define a family of algorithms, put each one in its own class behind a common interface, and let the client swap them without changing the class that uses them.', 'عرّف عيلة خوارزميات، وحط كل واحدة في class لوحدها ورا interface مشتركة، وخلّي الـ client يبدّل بينهم من غير ما يغيّر الـ class اللي بيستخدمهم.'),
      detail: t('Three roles: **context** (`Duck`), **strategy interface** (`FlyBehavior`), **concrete strategies** (`FlyWithWings`, `FlyNoWay`, `FlyRocketPowered`).', 'تلات أدوار: **context** (`Duck`)، و**strategy interface** (`FlyBehavior`)، و**concrete strategies** (`FlyWithWings` و`FlyNoWay` و`FlyRocketPowered`).'),
    },

    part(t('Strategy in Java', 'الـ Strategy بالـ Java')),
    {
      kind: 'code',
      title: 'Duck.java + FlyBehavior.java',
      verdict: 'good',
      highlight: [14, 16, 23],
      code: `public interface FlyBehavior { void fly(); }

public class FlyWithWings implements FlyBehavior {
    public void fly() { System.out.println("I'm flying!"); }
}
public class FlyRocketPowered implements FlyBehavior {
    public void fly() { System.out.println("Rocket!"); }
}

public abstract class Duck {
    protected FlyBehavior flyBehavior;
    protected QuackBehavior quackBehavior;

    public void performFly() { flyBehavior.fly(); }        // delegation
    public void performQuack() { quackBehavior.quack(); }
    public void setFlyBehavior(FlyBehavior fb) { this.flyBehavior = fb; }
    public abstract void display();
}

// Client
Duck model = new ModelDuck();                   // starts with FlyNoWay
model.performFly();                             // "I can't fly"
model.setFlyBehavior(new FlyRocketPowered());   // runtime swap
model.performFly();                             // "Rocket!"`,
      notes: [
        t('**Delegation:** `performFly()` forwards to the behaviour object. `Duck` owns no flying code.', '**Delegation:** `performFly()` بتحوّل الشغل لـ object السلوك. والـ `Duck` مفيهوش أي كود طيران.'),
        t('**Setter injection:** `setFlyBehavior()` lets a ModelDuck strap on a rocket in the middle of the simulation.', '**Setter injection:** `setFlyBehavior()` بتخلّي ModelDuck يركّب صاروخ في نص الـ simulation.'),
        t('**Reuse is back:** `FlyWithWings` is written once and shared by every flying duck.', '**الـ reuse رجع:** `FlyWithWings` مكتوبة مرة واحدة وكل البط اللي بيطير بيستخدمها.'),
      ],
    },

    part(t('In the wild, and what it costs', 'في الواقع، وبتكلّف إيه')),
    {
      kind: 'table',
      caption: t('You have already used Strategy', 'انت استخدمت Strategy قبل كده'),
      headers: ['Domain', 'The varying algorithm', 'Strategy interface'],
      rows: [
        [t('Sorting'), t('Ordering rule', 'قاعدة الترتيب'), t('`java.util.Comparator`')],
        [t('Compression'), t('ZIP, GZIP, LZ4, Brotli'), t('`Compressor`')],
        [t('Routing'), t('Fastest, shortest, no tolls', 'الأسرع، الأقصر، من غير رسوم'), t('`RouteStrategy`')],
        [t('Payments'), t('Card, PayPal, wallet, bank', 'كارت، PayPal، محفظة، بنك'), t('`PaymentMethod`')],
        [t('Load balancing'), t('Round robin, least connections, hash'), t('`LoadBalancingPolicy`')],
      ],
    },
    {
      kind: 'versus',
      left: { title: 'Gains', icon: 'up', tone: 'teal' },
      right: { title: 'Costs', icon: 'down', tone: 'rose' },
      rows: [
        { aspect: 'Adding an algorithm', left: t('**Open/Closed:** add a class, edit nothing.', '**Open/Closed:** ضيف class، ومتعدّلش حاجة.'), right: t('**More classes** and one more level of indirection.', '**classes أكتر** ومستوى indirection زيادة.') },
        { aspect: 'Choosing', left: t('Runtime swap, and each strategy is easy to unit test.', 'تبديل وقت التشغيل، وكل strategy سهل تعملها unit test.'), right: t('The **client must know** which strategy to pick.', 'الـ **client لازم يعرف** يختار أنهي strategy.') },
        { aspect: 'Conditionals', left: t('Kills `if/else` and `switch` on type.', 'بيشيل الـ `if/else` والـ `switch` على النوع.'), right: t('**Overkill** for one stable algorithm; a lambda may do.', '**زيادة عن اللزوم** لخوارزمية واحدة ثابتة؛ وممكن lambda تكفي.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Java 8+: when a strategy has one method, a lambda IS the strategy', 'من Java 8: لو الـ strategy فيها method واحدة، الـ lambda هي الـ strategy'),
      body: t('`list.sort(Comparator.comparing(Student::gpa));` passes an ordering algorithm to `sort()`. No extra class is needed.', '`list.sort(Comparator.comparing(Student::gpa));` بتبعت خوارزمية ترتيب لـ `sort()`. ومش محتاج class زيادة.'),
    },
    {
      kind: 'asks',
      title: t('Questions you might be shy to ask', 'أسئلة ممكن تتكسف تسألها'),
      items: [
        { q: 'Do I always have to find what varies first?', a: t('No. You usually discover it when change arrives. Refactor to Strategy the **second time** the same code changes, not on day one.', 'لأ. غالبًا بتكتشفه لما التغيير ييجي. اعمل refactor لـ Strategy **تاني مرة** نفس الكود يتغير، مش من أول يوم.') },
        { q: 'Isn’t a behaviour class weird? Classes are things.', a: t('Classes model **responsibilities** too. A `FlyBehavior` can have state and identity like any object.', 'الـ classes بتمثّل **مسؤوليات** كمان. والـ `FlyBehavior` ممكن يبقى ليه state وidentity زي أي object.') },
        { q: 'Should Duck be an interface instead?', a: t('No. Duck has shared state (the behaviours) and shared code (`swim()`), so an **abstract class** fits. The behaviours are interfaces.', 'لأ. الـ Duck عنده state مشترك (السلوكيات) وكود مشترك (`swim()`)، فـ **abstract class** مناسب. والسلوكيات هي اللي interfaces.') },
        { q: 'Strategy vs just passing a lambda?', a: t('Same idea. A lambda is a **lightweight Strategy** for single-method behaviours.', 'نفس الفكرة. الـ lambda **Strategy خفيفة** للسلوك اللي فيه method واحدة.') },
      ],
    },
  ],
  keyTerms: [
    { term: 'Strategy', definition: t('A family of interchangeable algorithms, each in its own class behind one interface; the context delegates to the current one.', 'عيلة خوارزميات قابلة للتبديل، كل واحدة في class ورا interface واحدة؛ والـ context بيسلّم الشغل للحالية.') },
    { term: 'Context', definition: t('The class that holds and uses a strategy, such as Duck.', 'الـ class اللي ماسك الـ strategy وبيستخدمها، زي Duck.') },
    { term: 'Encapsulate what varies', definition: t('Separate the parts that change from the parts that stay the same.', 'افصل الأجزاء اللي بتتغير عن الأجزاء الثابتة.') },
    { term: 'Composition over inheritance', definition: t('Prefer HAS-A to IS-A: hold a behaviour object instead of inheriting the behaviour.', 'فضّل HAS-A على IS-A: امسك object فيه السلوك بدل ما تورثه.') },
    { term: 'Program to an interface', definition: t('Depend on a supertype, not on a concrete implementation.', 'اعتمد على supertype مش على concrete implementation.') },
    { term: 'Delegation', definition: t('An object forwards a request to another object it holds: performFly() calls flyBehavior.fly().', 'object بيحوّل الطلب لـ object تاني ماسكه: performFly() بتنادي flyBehavior.fly().') },
    { term: 'Setter injection', definition: t('Supplying a dependency through a setter, which also allows changing it at runtime.', 'إنك تدّي الـ dependency عن طريق setter، وده بيسمح تغيّرها وقت التشغيل.') },
  ],
  recap: [
    t('SimUDuck: fly() in the superclass made rubber ducks fly. Inheritance spreads behaviour to classes that must not have it.', 'SimUDuck: حطينا fly() في الـ superclass فالبط المطاطي طار. الـ inheritance بينشر سلوك لـ classes مش المفروض يبقى عندها.'),
    t('Interfaces alone fix the bug but duplicate the code: 48 ducks, 48 copies of fly().', 'الـ interfaces لوحدها بتحل الـ bug بس بتكرر الكود: 48 بطة يعني 48 نسخة من fly().'),
    t('Encapsulate what varies, favor composition over inheritance, program to an interface.', 'Encapsulate what varies، وfavor composition over inheritance، وprogram to an interface.'),
    t('Duck HAS-A FlyBehavior and delegates to it; setFlyBehavior() swaps it at runtime.', 'الـ Duck عنده FlyBehavior وبيسلّمله الشغل؛ وsetFlyBehavior() بتبدّله وقت التشغيل.'),
    t('Gains: Open/Closed, runtime swap, easy tests, no switch on type. Costs: more classes, client must choose, overkill for one stable algorithm.', 'المكسب: Open/Closed وتبديل وقت التشغيل وtests أسهل ومن غير switch على النوع. التكلفة: classes أكتر، والـ client لازم يختار، وزيادة عن اللزوم لخوارزمية واحدة ثابتة.'),
    t('Comparator is a Strategy, and a lambda is a lightweight one.', 'الـ Comparator هو Strategy، والـ lambda نسخة خفيفة منه.'),
  ],
}
