import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 24–27: Abstract Factory in UML and Java, the three factories compared, the fireside chat. */
export const abstractFactory: Lesson = {
  id: 'w7-abstract-factory',
  weekId: 'week-7',
  order: 5,
  title: 'Abstract Factory: Whole Families That Match',
  shortTitle: 'Abstract Factory',
  slides: [24, 25, 26, 27],
  minutes: 12,
  tldr: t(
    'A New York pizza must never get Chicago ingredients. **Abstract Factory** is one interface with several create methods (`createDough`, `createSauce`, `createCheese`), and each concrete factory returns a **matching family**. The pizza **holds** a factory and never names a concrete ingredient: **swap the factory, swap the whole family**. Adding a family is easy; adding a new **kind** of product is expensive.',
    'بيتزا نيويورك مينفعش تاخد مكونات شيكاغو. الـ **Abstract Factory** هي interface واحدة فيها كذا create method (`createDough` و`createSauce` و`createCheese`)، وكل concrete factory بترجّع **عيلة متناسقة**. والبيتزا **ماسكة** factory ومبتسمّيش أي مكوّن concrete: **بدّل الـ factory تتبدّل العيلة كلها**. إضافة عيلة سهلة؛ وإضافة **نوع** منتج جديد مكلّفة.',
  ),
  blocks: [
    part(t('The crisis: cheap and mixed ingredients', 'الأزمة: مكونات رخيصة ومتلخبطة')),
    {
      kind: 'case',
      label: 'The ingredient crisis',
      title: 'Some franchises cut costs',
      beats: [
        { label: 'The problem', icon: 'coins', tone: 'rose', text: t('Franchises follow the process but buy **cheap ingredients**, so quality drops.', 'الفروع ماشية على الخطوات بس بتشتري **مكونات رخيصة**، فالجودة وقعت.') },
        { label: 'The constraint', icon: 'map', tone: 'amber', text: t('Each region needs **its own family** of dough, sauce and cheese.', 'كل منطقة محتاجة **عيلة خاصة بيها** من العجينة والصوص والجبنة.') },
        { label: 'The rule', icon: 'shield', tone: 'teal', text: t('A NY pizza must **never** get Chicago ingredients, not even by mistake.', 'بيتزا نيويورك **عمرها** ما تاخد مكونات شيكاغو، ولا حتى بالغلط.') },
      ],
      lesson: t('The unit that varies is no longer one product. It is a **set of products that must match**.', 'اللي بيتغير مبقاش منتج واحد. بقى **مجموعة منتجات لازم تبقى متناسقة**.'),
    },

    part(t('The pattern', 'الـ pattern')),
    {
      kind: 'memorize',
      label: 'Abstract Factory',
      text: 'Abstract Factory provides an interface for creating families of related or dependent objects without specifying their concrete classes.',
      source: 'Head First Design Patterns, Ch. 4',
    },
    {
      kind: 'diagram',
      id: 'w7-abstract-factory',
      title: t('One factory, one whole row', 'factory واحدة، صف كامل'),
      caption: t('Read it as a grid. Each concrete factory fills **one row**, so its ingredients always belong together.', 'اقراها كجدول. كل concrete factory بتملا **صف واحد**، فمكوناتها دايمًا ماشية مع بعض.'),
    },
    {
      kind: 'idea',
      title: 'Buy the set, not the pieces',
      icon: 'package',
      tone: 'teal',
      text: t('The client asks one factory for everything it needs. It cannot mix styles, because one factory only knows one style.', 'الـ client بيطلب كل اللي محتاجه من factory واحدة. ومش هيقدر يخلط الأشكال، عشان الـ factory الواحدة عارفة شكل واحد بس.'),
      analogy: t('Ordering a bedroom from one furniture collection: the bed, the wardrobe and the desk all match. You chose the **collection** once, not each piece.', 'لما تشتري أوضة نوم من collection واحدة: السرير والدولاب والمكتب كلهم لايقين. انت اخترت الـ **collection** مرة واحدة، مش كل قطعة.'),
    },
    {
      kind: 'code',
      title: 'PizzaIngredientFactory.java + CheesePizza.java',
      verdict: 'good',
      highlight: [13, 16, 17, 18, 23],
      code: `public interface PizzaIngredientFactory {
    Dough createDough();
    Sauce createSauce();
    Cheese createCheese();
}
public class NYPizzaIngredientFactory implements PizzaIngredientFactory {
    public Dough createDough()   { return new ThinCrustDough(); }
    public Sauce createSauce()   { return new MarinaraSauce(); }
    public Cheese createCheese() { return new ReggianoCheese(); }
}

public class CheesePizza extends Pizza {
    private final PizzaIngredientFactory ingredientFactory;
    public CheesePizza(PizzaIngredientFactory f) { this.ingredientFactory = f; }
    void prepare() {
        dough  = ingredientFactory.createDough();
        sauce  = ingredientFactory.createSauce();
        cheese = ingredientFactory.createCheese();
    }
}

// inside NYPizzaStore.createPizza("cheese"):
return new CheesePizza(new NYPizzaIngredientFactory());`,
      notes: [
        t('The pizza knows **what** ingredients it needs. The factory decides **which regional family** they come from.', 'البيتزا عارفة محتاجة **إيه** من المكونات. والـ factory بتقرر ييجوا من **عيلة أنهي منطقة**.'),
        t('There is now **one** `CheesePizza` class for all regions. `NYStyleCheesePizza` and `ChicagoStyleCheesePizza` are gone.', 'بقى فيه class **واحد** `CheesePizza` لكل المناطق. و`NYStyleCheesePizza` و`ChicagoStyleCheesePizza` اختفوا.'),
      ],
    },
    {
      kind: 'asks',
      items: [
        { q: 'Where is the Factory Method hiding in this design?', a: t('Twice. `createPizza()` in the store is one. And each `createDough()`, `createSauce()`, `createCheese()` is usually **implemented as a factory method**: declared in the interface, decided by the subtype.', 'في مكانين. `createPizza()` اللي في الـ store واحدة. وكل من `createDough()` و`createSauce()` و`createCheese()` غالبًا **بتتنفذ كـ factory method**: متعرّفة في الـ interface والـ subtype هو اللي بيقرر.') },
        { q: 'What does adding a new ingredient (Veggies) cost?', a: t('A lot: change the interface **and every concrete factory**. This is the big weakness of the pattern.', 'كتير: تعديل الـ interface **وكل concrete factory**. ودي أكبر نقطة ضعف في الـ pattern.') },
        { q: 'What does adding a California family cost?', a: t('One new factory class and its ingredient classes. **No existing class changes.**', 'class factory جديد والـ classes بتاعة مكوناته. **ومفيش class موجود بيتغير.**') },
      ],
    },

    part(t('Three factories, three mechanisms', 'تلات factories وتلات طرق')),
    {
      kind: 'table',
      caption: t('Tell them apart by the mechanism', 'فرّق بينهم بالطريقة'),
      headers: ['', 'Simple Factory', 'Factory Method', 'Abstract Factory'],
      rows: [
        [t('**Mechanism**'), t('One class with a create method', 'class واحد فيه create method'), t('Subclass overrides an abstract create method', 'الـ subclass بيعمل override لـ create method abstract'), t('Object with a family of create methods', 'object فيه عيلة create methods')],
        [t('**Relies on**'), t('Delegation to a helper', 'Delegation لـ class مساعد'), t('**Inheritance**'), t('**Composition**')],
        [t('**Creates**'), t('One product type', 'نوع منتج واحد'), t('One product per creator subclass', 'منتج واحد لكل creator subclass'), t('A family of related products', 'عيلة منتجات مرتبطة')],
        [t('**Extend by**'), t('Editing the factory', 'تعديل الـ factory'), t('Adding a creator subclass', 'إضافة creator subclass'), t('Adding a concrete factory', 'إضافة concrete factory')],
        [t('**PizzaStore**'), t('`SimplePizzaFactory`'), t('`NYPizzaStore.createPizza()`'), t('`NYPizzaIngredientFactory` (dough, sauce, cheese)')],
      ],
    },
    {
      kind: 'versus',
      title: t('The two that look alike argue it out', 'الاتنين اللي شبه بعض بيتناقشوا'),
      left: { title: 'Factory Method', icon: 'branch', tone: 'blue' },
      right: { title: 'Abstract Factory', icon: 'boxes', tone: 'violet' },
      rows: [
        { aspect: 'How I work', left: t('I use **inheritance**. Extend me, override one method, and you decide which product gets created.', 'أنا بستخدم **inheritance**. اعمل extend ليا وoverride لـ method واحدة، وانت اللي تقرر المنتج.'), right: t('I use **composition**. You hand me to a client and I create a whole family that belongs together.', 'أنا بستخدم **composition**. بتدّيني للـ client وأنا أعمل عيلة كاملة ماشية مع بعض.') },
        { aspect: 'Easy to add', left: t('A new **creator**.', '**creator** جديد.'), right: t('A new **family**.', '**عيلة** جديدة.') },
        { aspect: 'My weakness', left: t('I only make **one product**.', 'بعمل **منتج واحد** بس.'), right: t('A new **kind** of product changes my interface and every concrete factory.', '**نوع** منتج جديد بيغيّر الـ interface بتاعتي وكل concrete factory.') },
      ],
      verdict: t('They work well together: the create methods inside an Abstract Factory are often Factory Methods.', 'بيشتغلوا مع بعض كويس: الـ create methods اللي جوّه الـ Abstract Factory غالبًا بتبقى Factory Methods.'),
    },
    {
      kind: 'cards',
      title: t('Factories you already use', 'factories انت بتستخدمها'),
      columns: 3,
      items: [
        { icon: 'database', title: 'JDBC', tone: 'blue', body: t('`DriverManager.getConnection(url)` returns a vendor’s `Connection`. That `Connection` is itself a factory for `Statement`s.', '`DriverManager.getConnection(url)` بترجّع `Connection` بتاع المورّد. والـ `Connection` نفسه factory للـ `Statement`s.') },
        { icon: 'container', title: 'Spring BeanFactory', tone: 'teal', body: t('`getBean()` hides **which class** is created and **how it is wired**. The container is a configurable factory.', '`getBean()` بتخبّي **أنهي class** بيتعمل و**بيتوصّل إزاي**. والـ container عبارة عن factory بتتظبط.') },
        { icon: 'shapes', title: 'GUI toolkits', tone: 'violet', body: t('A look-and-feel factory creates **matching** buttons, scrollbars and menus: a textbook Abstract Factory.', 'الـ look-and-feel factory بتعمل أزرار وscrollbars وقوايم **متناسقة**: مثال كلاسيكي للـ Abstract Factory.') },
      ],
    },
  ],
  keyTerms: [
    { term: 'Abstract Factory', definition: t('An interface for creating families of related or dependent objects without specifying their concrete classes.', 'interface لإنشاء عائلات objects مرتبطة من غير ما تحدد الـ concrete classes بتاعتها.') },
    { term: 'Product family', definition: t('A set of products that must be used together, such as NY dough, sauce and cheese.', 'مجموعة منتجات لازم تتستخدم مع بعض، زي عجينة وصوص وجبنة نيويورك.') },
    { term: 'Concrete factory', definition: t('One implementation of the abstract factory; it produces exactly one family.', 'implementation واحد للـ abstract factory؛ بينتج عيلة واحدة بالظبط.') },
    { term: 'New family vs new product kind', definition: t('A new family = one new factory (cheap). A new kind of product = edit the interface and every factory (expensive).', 'عيلة جديدة = factory جديدة واحدة (رخيص). نوع منتج جديد = تعديل الـ interface وكل factory (غالي).') },
    { term: 'Factory by composition', definition: t('The client holds a factory object, so the family can be chosen by passing a different object.', 'الـ client ماسك factory object، فتختار العيلة بإنك تبعتله object تاني.') },
  ],
  recap: [
    t('Use it when several products must match: NY pizza never gets Chicago ingredients.', 'استخدمه لما كذا منتج لازم يبقوا متناسقين: بيتزا نيويورك عمرها ما تاخد مكونات شيكاغو.'),
    t('One interface with many create methods; each concrete factory returns one matching family.', 'interface واحدة فيها كذا create method؛ وكل concrete factory بترجّع عيلة متناسقة.'),
    t('The pizza says WHAT it needs; the factory decides WHICH family.', 'البيتزا بتقول محتاجة إيه؛ والـ factory بتقرر أنهي عيلة.'),
    t('New family: cheap. New kind of product: every factory changes.', 'عيلة جديدة: رخيص. نوع منتج جديد: كل الـ factories بتتغير.'),
    t('Simple Factory delegates to a helper, Factory Method inherits, Abstract Factory composes.', 'الـ Simple Factory بتسلّم لـ helper، والـ Factory Method بالـ inheritance، والـ Abstract Factory بالـ composition.'),
  ],
}
