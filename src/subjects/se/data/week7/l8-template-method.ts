import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 40–44: Coffee and Tea, the final skeleton, step kinds and hooks, Hollywood principle, vs Strategy. */
export const templateMethod: Lesson = {
  id: 'w7-template-method',
  weekId: 'week-7',
  order: 8,
  title: 'Template Method: Fix the Skeleton, Vary the Steps',
  shortTitle: 'Template Method',
  slides: [40, 41, 42, 43, 44],
  minutes: 14,
  tldr: t(
    'Coffee and Tea follow the **same recipe** with two steps that differ. **Template Method** writes the recipe once, as a `final` method in the superclass, and defers the varying steps (`brew`, `addCondiments`) to subclasses. Steps come in three kinds: **concrete, abstract, hook**. The superclass calls the subclass: “**don’t call us, we’ll call you**”. Choose it over Strategy when the **order is fixed and only steps vary**.',
    'القهوة والشاي ليهم **نفس الوصفة** بخطوتين مختلفتين. الـ **Template Method** بيكتب الوصفة مرة واحدة كـ method `final` في الـ superclass، ويسيب الخطوات اللي بتتغير (`brew` و`addCondiments`) للـ subclasses. والخطوات تلات أنواع: **concrete وabstract وhook**. والـ superclass هو اللي بينادي الـ subclass: “**don’t call us, we’ll call you**”. اختاره بدل Strategy لما **الترتيب ثابت والخطوات بس بتتغير**.',
  ),
  blocks: [
    part(t('The crisis: the same recipe, twice', 'الأزمة: نفس الوصفة مرتين')),
    {
      kind: 'code',
      title: 'Coffee.java and Tea.java',
      verdict: 'bad',
      highlight: [3, 5, 11, 13],
      code: `class Coffee {
    void prepareRecipe() {
        boilWater();
        brewCoffeeGrinds();
        pourInCup();
        addSugarAndMilk();
    }
}
class Tea {
    void prepareRecipe() {
        boilWater();
        steepTeaBag();
        pourInCup();
        addLemon();
    }
}`,
      notes: [
        t('`boilWater()` and `pourInCup()` are **copied**.', '`boilWater()` و`pourInCup()` **منسوخين**.'),
        t('Brew/steep and milk/lemon are **the same step with a different name**. Generalise them: `brew()` and `addCondiments()`.', 'brew/steep وmilk/lemon هما **نفس الخطوة باسم مختلف**. عمّمهم: `brew()` و`addCondiments()`.'),
      ],
    },
    {
      kind: 'memorize',
      label: 'Template Method',
      text: 'Template Method defines the skeleton of an algorithm in a method, deferring some steps to subclasses. It lets subclasses redefine certain steps of an algorithm without changing the algorithm’s structure.',
      source: 'Head First Design Patterns, Ch. 8',
    },

    part(t('The skeleton is final, the steps are not', 'الهيكل final، والخطوات لأ')),
    {
      kind: 'diagram',
      id: 'w7-template-method',
      title: t('A recipe with gaps', 'وصفة فيها فراغات'),
      caption: t('Blue steps are written once. Violet gaps **must** be filled by each subclass. The amber hook has a default and **may** be overridden.', 'الخطوات الزرقا مكتوبة مرة واحدة. والفراغات البنفسجي **لازم** كل subclass يملاها. والـ hook الأصفر ليه قيمة افتراضية و**ممكن** تعمله override.'),
    },
    {
      kind: 'code',
      title: 'CaffeineBeverage.java + Coffee.java',
      verdict: 'good',
      highlight: [3, 7, 11, 12, 17],
      code: `public abstract class CaffeineBeverage {
    // the template method: final, so subclasses cannot reorder the steps
    public final void prepareRecipe() {
        boilWater();
        brew();
        pourInCup();
        if (customerWantsCondiments()) {     // the hook decides
            addCondiments();
        }
    }
    protected abstract void brew();
    protected abstract void addCondiments();
    void boilWater() { System.out.println("Boiling water"); }
    void pourInCup() { System.out.println("Pouring into cup"); }

    // hook: default behaviour, subclasses MAY override
    boolean customerWantsCondiments() { return true; }
}

public class Coffee extends CaffeineBeverage {
    protected void brew()          { System.out.println("Dripping coffee"); }
    protected void addCondiments() { System.out.println("Sugar and milk"); }
    @Override boolean customerWantsCondiments() {
        return askUser().startsWith("y");
    }
}`,
    },
    {
      kind: 'table',
      caption: t('Three kinds of step', 'تلات أنواع خطوات'),
      headers: ['Kind', 'Declared as', 'Must a subclass override it?', 'Example'],
      rows: [
        [t('**Concrete**'), t('Implemented, often `final`', 'متنفذة، وغالبًا `final`'), t('No', 'لأ'), t('`boilWater()`, `pourInCup()`')],
        [t('**Abstract**'), t('`abstract`'), t('**Yes**', '**آه**'), t('`brew()`, `addCondiments()`')],
        [t('**Hook**'), t('Implemented, empty or with a default', 'متنفذة، فاضية أو بقيمة افتراضية'), t('Optional', 'اختياري'), t('`customerWantsCondiments()`')],
      ],
    },

    part(t('Who calls whom: the Hollywood Principle', 'مين بينادي مين: الـ Hollywood Principle')),
    {
      kind: 'memorize',
      label: 'The Hollywood Principle',
      text: 'Don’t call us, we’ll call you.',
      note: t('High-level components call low-level ones, **never the reverse**. This prevents *dependency rot*, where everything depends on everything.', 'الأجزاء العالية بتنادي الأجزاء الصغيرة، **وعمره ما بيبقى العكس**. وده بيمنع *dependency rot*، لما كل حاجة تبقى معتمدة على كل حاجة.'),
    },
    {
      kind: 'cards',
      title: t('Frameworks are built on it', 'الـ frameworks مبنية عليه'),
      columns: 2,
      items: [
        { icon: 'server', title: 'HttpServlet', tone: 'blue', body: t('`service()` calls **your** `doGet()` / `doPost()`.', '`service()` بتنادي `doGet()` / `doPost()` **بتوعك**.') },
        { icon: 'flask', title: 'JUnit', tone: 'teal', body: t('The runner calls setUp, the test, then tearDown, in that order.', 'الـ runner بينادي setUp وبعدين الـ test وبعدين tearDown، بالترتيب ده.') },
        { icon: 'up', title: 'Arrays.sort', tone: 'violet', body: t('`sort()` owns the algorithm; `compareTo()` is your step.', '`sort()` مالكة الخوارزمية؛ و`compareTo()` هي خطوتك.') },
        { icon: 'boxes', title: 'Android lifecycle', tone: 'amber', body: t('The framework calls `onCreate`, `onStart`, `onResume`.', 'الـ framework بينادي `onCreate` و`onStart` و`onResume`.') },
      ],
    },

    part(t('Template Method or Strategy?', 'Template Method ولا Strategy؟')),
    {
      kind: 'versus',
      title: t('Decide by what varies', 'قرر على حسب اللي بيتغير'),
      left: { title: 'Template Method', tagline: t('I keep control of the structure', 'أنا ماسك الهيكل'), icon: 'layers', tone: 'blue' },
      right: { title: 'Strategy', tagline: t('I hand over the whole algorithm', 'أنا بسلّم الخوارزمية كلها'), icon: 'puzzle', tone: 'teal' },
      rows: [
        { aspect: 'Mechanism', left: t('**Inheritance**: extend the class.', '**Inheritance**: تعمل extend للـ class.'), right: t('**Composition**: hold an object.', '**Composition**: تمسك object.') },
        { aspect: 'What varies', left: t('**Some steps** of a fixed algorithm.', '**شوية خطوات** من خوارزمية ثابتة.'), right: t('The **entire** algorithm.', 'الخوارزمية **كلها**.') },
        { aspect: 'When chosen', left: t('Compile time (the subclass).', 'وقت الـ compile (الـ subclass).'), right: t('Runtime (setter / constructor).', 'وقت التشغيل (setter / constructor).') },
        { aspect: 'Shared code', left: t('Lives in the superclass, so less duplication.', 'موجود في الـ superclass، فالتكرار أقل.'), right: t('Duplicated, or moved to helpers.', 'متكرر، أو منقول لـ helpers.') },
        { aspect: 'Weakness', left: t('Subclasses are stuck with the superclass forever.', 'الـ subclasses مربوطة بالـ superclass للأبد.'), right: t('An extra object, and the client has to pick one.', 'object زيادة، والـ client لازم يختار.') },
        { aspect: 'Pick it when', left: t('The **order must never change** and steps vary.', '**الترتيب مينفعش يتغير** والخطوات بتتغير.'), right: t('Algorithms are interchangeable and **swap at runtime**.', 'الخوارزميات بتتبدّل مع بعض **وقت التشغيل**.') },
      ],
      verdict: t('When you are asked to choose, name the **mechanism** (inheritance vs composition) **and** the **variation point** (a step vs the whole algorithm).', 'لما تتسأل تختار أنهي واحد، اذكر **الطريقة** (inheritance ولا composition) وكمان **نقطة التغيير** (خطوة ولا الخوارزمية كلها).'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Connecting the dots: Factory Method is a special Template Method', 'ربط: الـ Factory Method حالة خاصة من الـ Template Method'),
      body: t('`orderPizza()` is a template method: a fixed skeleton (prepare, bake, cut, box) with one step deferred to subclasses. That deferred step just happens to **create an object**: `createPizza()`.', '`orderPizza()` هي template method: هيكل ثابت (prepare وbake وcut وbox) وخطوة واحدة متسابة للـ subclasses. والخطوة دي بالصدفة **بتعمل object**: `createPizza()`.'),
    },
  ],
  keyTerms: [
    { term: 'Template Method', definition: t('A method that defines the skeleton of an algorithm and defers some steps to subclasses.', 'method بتعرّف هيكل الخوارزمية وبتسيب شوية خطوات للـ subclasses.') },
    { term: 'Hook', definition: t('A step with an empty or default implementation that subclasses may override.', 'خطوة ليها implementation فاضي أو افتراضي، والـ subclasses ممكن تعملها override.') },
    { term: 'Primitive (abstract) step', definition: t('A step the superclass declares but cannot implement; every subclass must fill it.', 'خطوة الـ superclass بيعلنها ومش قادر ينفّذها؛ وكل subclass لازم يملاها.') },
    { term: 'Hollywood Principle', definition: t('Don’t call us, we’ll call you: high-level components call low-level ones, never the reverse.', 'متكلمناش، إحنا هنكلمك: الأجزاء العالية بتنادي الصغيرة، وعمره ما العكس.') },
    { term: 'final template', definition: t('The skeleton is final so that no subclass can reorder or skip steps.', 'الهيكل final عشان مفيش subclass يغيّر ترتيب الخطوات أو يشيل واحدة.') },
    { term: 'Variation point', definition: t('The exact part of the design that is allowed to change: one step, or a whole algorithm.', 'الجزء اللي مسموحله يتغير في التصميم: خطوة واحدة، أو خوارزمية كاملة.') },
  ],
  recap: [
    t('Coffee and Tea: same algorithm, two varying steps. Write the algorithm once.', 'القهوة والشاي: نفس الخوارزمية وخطوتين مختلفتين. اكتب الخوارزمية مرة واحدة.'),
    t('prepareRecipe() is final; brew() and addCondiments() are abstract; customerWantsCondiments() is a hook.', 'prepareRecipe() هي final؛ وbrew() وaddCondiments() هما abstract؛ وcustomerWantsCondiments() هي hook.'),
    t('Concrete: no override. Abstract: must override. Hook: may override.', 'Concrete: من غير override. Abstract: لازم override. Hook: ممكن override.'),
    t('Hollywood Principle: the superclass (or framework) calls you.', 'الـ Hollywood Principle: الـ superclass (أو الـ framework) هو اللي بيناديك.'),
    t('Template Method: inheritance, a step, compile time. Strategy: composition, the whole algorithm, runtime.', 'الـ Template Method: inheritance وخطوة ووقت الـ compile. الـ Strategy: composition والخوارزمية كلها ووقت التشغيل.'),
    t('Factory Method is a Template Method whose deferred step creates an object.', 'الـ Factory Method هو Template Method والخطوة المتسابة فيه بتعمل object.'),
  ],
}
