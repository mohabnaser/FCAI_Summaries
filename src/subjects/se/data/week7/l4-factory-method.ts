import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 19–23: the orderPizza crisis, Simple Factory, Factory Method in UML and Java, DIP and its heuristics. */
export const factoryMethod: Lesson = {
  id: 'w7-factory-method',
  weekId: 'week-7',
  order: 4,
  title: 'Factory Method: Let the Subclass Decide What to Create',
  shortTitle: 'Factory Method',
  slides: [19, 20, 21, 22, 23],
  minutes: 16,
  tldr: t(
    'Every `new` names a concrete class, so `orderPizza()` full of `new` is **never closed for modification**. A **Simple Factory** moves creation to one helper class. **Factory Method** goes further: the superclass **owns the process** (`orderPizza`) and an abstract `createPizza()` lets each **subclass decide** which product to make. The idea behind both is **Dependency Inversion**: depend on abstractions, not on concrete classes.',
    'كل `new` بتسمّي concrete class، فـ `orderPizza()` المليانة `new` **عمرها ما هتبقى مقفولة للتعديل**. الـ **Simple Factory** بتنقل الإنشاء لـ class مساعد واحد. والـ **Factory Method** بتكمّل: الـ superclass **بيملك العملية** (`orderPizza`)، و`createPizza()` الـ abstract بتخلّي كل **subclass يقرر** يعمل أنهي منتج. والفكرة ورا الاتنين هي **Dependency Inversion**: اعتمد على abstractions مش على concrete classes.',
  ),
  blocks: [
    part(t('The crisis: the menu changes every season', 'الأزمة: المنيو بيتغير كل موسم')),
    {
      kind: 'code',
      title: 'orderPizza() — naive version',
      verdict: 'bad',
      highlight: [4, 6, 8, 10],
      code: `Pizza orderPizza(String type) {
    Pizza pizza;
    if (type.equals("cheese")) {
        pizza = new CheesePizza();
    } else if (type.equals("greek")) {
        pizza = new GreekPizza();       // dropped from the menu!
    } else if (type.equals("pepperoni")) {
        pizza = new PepperoniPizza();
    } else if (type.equals("clam")) {
        pizza = new ClamPizza();        // new this season!
    } else {
        throw new IllegalArgumentException(type);
    }
    pizza.prepare();
    pizza.bake();
    pizza.cut();
    pizza.box();
    return pizza;
}`,
      notes: [
        t('**Which lines change?** The `if` chain: one edit for every pizza added or dropped.', '**أنهي سطور بتتغير؟** سلسلة الـ `if`: تعديل مع كل بيتزا بتتضاف أو بتتشال.'),
        t('**Which never do?** `prepare, bake, cut, box`. So the two parts belong in different places.', '**وأنهي سطور ثابتة؟** `prepare, bake, cut, box`. يبقى الجزئين مكانهم مختلف.'),
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('“new” considered harmful?', '“new” مضرة؟'),
      body: t('`new` is not evil, but **every “new” names a concrete class**. Where the set of classes keeps changing, that name becomes a line you must come back and edit.', '`new` مش شر، بس **كل “new” بتسمّي concrete class**. ولما مجموعة الـ classes بتتغير كتير، الاسم ده بيبقى سطر لازم ترجع تعدّله.'),
    },

    part(t('First step: Simple Factory', 'أول خطوة: Simple Factory')),
    {
      kind: 'code',
      title: 'SimplePizzaFactory.java',
      verdict: 'good',
      highlight: [2],
      code: `public class SimplePizzaFactory {
    public Pizza createPizza(String type) {
        if (type.equals("cheese")) return new CheesePizza();
        if (type.equals("clam"))   return new ClamPizza();
        throw new IllegalArgumentException(type);
    }
}

// PizzaStore now says:  Pizza pizza = factory.createPizza(type);`,
      notes: [
        t('Object creation is **encapsulated in one place**. `orderPizza()` no longer changes with the menu.', 'إنشاء الـ objects بقى **في مكان واحد**. و`orderPizza()` مبقتش تتغير مع المنيو.'),
        t('Simple Factory is **not a GoF pattern**. It is a programming idiom, and a good first step. You still edit the factory for each new type.', 'الـ Simple Factory **مش GoF pattern**. ده أسلوب برمجة، وأول خطوة كويسة. ولسه بتعدّل الـ factory مع كل نوع جديد.'),
      ],
    },

    part(t('Factory Method: let the franchise decide', 'الـ Factory Method: خلّي الفرع يقرر')),
    {
      kind: 'case',
      label: 'The franchise crisis',
      title: 'New York and Chicago want different pizza',
      beats: [
        { label: 'The demand', icon: 'building', tone: 'blue', text: t('New York wants **thin crust and marinara**. Chicago wants **deep dish and plum tomatoes**.', 'نيويورك عايزة **عجينة رفيعة وmarinara**. وشيكاغو عايزة **عجينة سميكة وplum tomatoes**.') },
        { label: 'The mess', icon: 'alert', tone: 'rose', text: t('Franchises start **improvising their own processes**: different baking, different boxes.', 'الفروع بدأت **تألّف خطوات من عندها**: خَبز مختلف وعلب مختلفة.') },
        { label: 'The need', icon: 'target', tone: 'teal', text: t('One **fixed process** for everyone, and freedom only over **which pizza** is made.', '**عملية ثابتة** للكل، وحرية بس في **أنهي بيتزا** بتتعمل.') },
      ],
      lesson: t('Fix the steps in the superclass, and leave one step, creation, open for subclasses.', 'ثبّت الخطوات في الـ superclass، وسيب خطوة واحدة، الإنشاء، مفتوحة للـ subclasses.'),
    },
    {
      kind: 'memorize',
      label: 'Factory Method',
      text: 'Factory Method defines an interface for creating an object, but lets subclasses decide which class to instantiate. It lets a class defer instantiation to subclasses.',
      source: 'Head First Design Patterns, Ch. 4',
    },
    {
      kind: 'diagram',
      id: 'w7-factory-method',
      title: t('Parallel hierarchies: creators and products', 'شجرتين متوازيتين: اللي بيعمل والمنتج'),
      caption: t('Each concrete creator knows how to make its own regional products. `orderPizza()` never learns which concrete `Pizza` it is holding.', 'كل concrete creator عارف يعمل منتجات منطقته. و`orderPizza()` عمرها ما بتعرف هي ماسكة أنهي `Pizza`.'),
    },
    {
      kind: 'code',
      title: 'PizzaStore.java + NYPizzaStore.java',
      verdict: 'good',
      highlight: [3, 10, 14],
      code: `public abstract class PizzaStore {
    public final Pizza orderPizza(String type) {
        Pizza pizza = createPizza(type);   // factory method
        pizza.prepare();
        pizza.bake();
        pizza.cut();
        pizza.box();
        return pizza;
    }
    protected abstract Pizza createPizza(String type);
}

public class NYPizzaStore extends PizzaStore {
    protected Pizza createPizza(String type) {
        switch (type) {
            case "cheese": return new NYStyleCheesePizza();
            case "clam":   return new NYStyleClamPizza();
            default: throw new IllegalArgumentException(type);
        }
    }
}

PizzaStore nyStore = new NYPizzaStore();
Pizza p = nyStore.orderPizza("cheese");    // thin crust`,
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('Read it like this', 'اقراها كده'),
      body: t('**The superclass owns the process. The subclass owns the decision** of which concrete product to make.', '**الـ superclass بيملك العملية. والـ subclass بيملك قرار** أنهي concrete product يتعمل.'),
    },
    {
      kind: 'asks',
      items: [
        { q: 'Why is orderPizza() final?', a: t('So that no franchise can skip baking or reorder the steps. Only `createPizza()` is theirs to change.', 'عشان مفيش فرع يقدر يشيل خطوة الخَبز أو يغيّر الترتيب. المسموحلهم يغيّروه هو `createPizza()` بس.') },
        { q: 'Where is the switch now, and is that OK?', a: t('In the concrete creator. That is fine: it is in **one place per region**, and the class that holds it has exactly that one job. The process code never sees it.', 'في الـ concrete creator. وده مقبول: هو في **مكان واحد لكل منطقة**، والـ class اللي فيه شغلته كده وبس. وكود العملية مش شايفه.') },
        { q: 'What does adding a California store cost?', a: t('A `CaliforniaPizzaStore` class and its pizza classes. **Zero edits** to `PizzaStore` or to the other stores.', 'class اسمه `CaliforniaPizzaStore` والـ classes بتاعة البيتزا بتاعته. و**صفر تعديل** في `PizzaStore` أو الفروع التانية.') },
      ],
    },

    part(t('The principle underneath: invert the arrows', 'المبدأ اللي تحت ده: اقلب الأسهم')),
    {
      kind: 'memorize',
      label: 'Dependency Inversion Principle',
      text: 'Depend upon abstractions. Do not depend upon concrete classes.',
    },
    {
      kind: 'versus',
      left: { title: 'Before', tagline: t('Arrows point down to details', 'الأسهم نازلة على التفاصيل'), icon: 'down', tone: 'rose' },
      right: { title: 'After', tagline: t('Arrows meet at the abstraction', 'الأسهم بتتقابل عند الـ abstraction'), icon: 'up', tone: 'teal' },
      rows: [
        { aspect: 'Dependencies', left: t('`PizzaStore` → `NYStyleCheesePizza`, `ChicagoClamPizza`… **8 arrows** to concrete classes.', '`PizzaStore` ← `NYStyleCheesePizza` و`ChicagoClamPizza`… **8 أسهم** على concrete classes.'), right: t('`PizzaStore` → `Pizza` ← every concrete pizza.', '`PizzaStore` ← `Pizza`، وكل concrete pizza بتشاور على `Pizza`.') },
        { aspect: 'Effect', left: t('Every new pizza reaches the store.', 'كل بيتزا جديدة بتأثر على الـ store.'), right: t('The arrows into the low-level classes are **inverted**: details now depend on the abstraction.', 'الأسهم اللي رايحة للـ classes الصغيرة **اتقلبت**: التفاصيل بقت هي اللي معتمدة على الـ abstraction.') },
      ],
    },
    {
      kind: 'cards',
      title: t('Three heuristics that keep you close to DIP', 'تلات قواعد بتقرّبك من الـ DIP'),
      numbered: true,
      columns: 3,
      items: [
        { title: 'No variable should hold a reference to a concrete class', tone: 'blue', body: t('Use a factory instead of `new` for things that vary.', 'استخدم factory بدل `new` للحاجات اللي بتتغير.') },
        { title: 'No class should derive from a concrete class', tone: 'teal', body: t('Derive from an abstraction: an interface or an abstract class.', 'اعمل extend من abstraction: interface أو abstract class.') },
        { title: 'No method should override an implemented method of its base class', tone: 'violet', body: t('If you must, the base was not really an abstraction.', 'لو مضطر، يبقى الـ base مكانش abstraction حقيقي.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('Heuristics are guidelines, not laws', 'دي إرشادات مش قوانين'),
      body: t('`String` is concrete and nobody wraps it in a factory. Apply these rules to the things that **vary**. Done well, they give you Open/Closed: a new store or pizza extends the system without editing `PizzaStore`.', '`String` هي concrete ومحدش بيعملها factory. طبّق القواعد دي على الحاجات اللي **بتتغير**. ولو اتطبقت صح بتدّيك Open/Closed: فرع أو بيتزا جديدة بتوسّع السيستم من غير تعديل `PizzaStore`.'),
    },
  ],
  keyTerms: [
    { term: 'Simple Factory', definition: t('One helper class with a create method that holds all the new calls. An idiom, not a GoF pattern.', 'class مساعد واحد فيه create method وفيه كل الـ new. أسلوب برمجة مش GoF pattern.') },
    { term: 'Factory Method', definition: t('An overridable create method: the superclass defines the interface for creation, subclasses decide which class to instantiate.', 'create method بتتعمل override: الـ superclass بيعرّف واجهة الإنشاء، والـ subclasses بتقرر أنهي class.') },
    { term: 'Creator', definition: t('The class that declares the factory method and uses its product (PizzaStore).', 'الـ class اللي بيعلن الـ factory method وبيستخدم المنتج بتاعها (PizzaStore).') },
    { term: 'Product', definition: t('The abstraction the factory method returns (Pizza).', 'الـ abstraction اللي الـ factory method بترجّعها (Pizza).') },
    { term: 'Parallel hierarchies', definition: t('Each concrete creator has its matching concrete products, so the two trees grow together. Also the pattern’s main cost.', 'كل concrete creator ليه منتجات مقابلة، فالشجرتين بيكبروا مع بعض. ودي كمان التكلفة الأساسية للـ pattern.') },
    { term: 'Dependency Inversion (DIP)', definition: t('Depend upon abstractions. Do not depend upon concrete classes.', 'اعتمد على abstractions، ومتعتمدش على concrete classes.') },
  ],
  recap: [
    t('Every new names a concrete class; an if-chain of news is never closed for modification.', 'كل new بتسمّي concrete class؛ وسلسلة if مليانة new عمرها ما بتبقى مقفولة للتعديل.'),
    t('Simple Factory: creation in one helper class. An idiom, not GoF.', 'الـ Simple Factory: الإنشاء في class مساعد واحد. أسلوب مش GoF.'),
    t('Factory Method: final orderPizza() in the superclass, abstract createPizza() in subclasses.', 'الـ Factory Method: orderPizza() final في الـ superclass، وcreatePizza() abstract بتتنفذ في الـ subclasses.'),
    t('The superclass owns the process; the subclass owns the decision.', 'الـ superclass بيملك العملية؛ والـ subclass بيملك القرار.'),
    t('DIP heuristics: no variable of a concrete type, no deriving from a concrete class, no overriding implemented methods. Guidelines, not laws.', 'قواعد الـ DIP: مفيش variable نوعه concrete، ومفيش extend من concrete class، ومفيش override لـ method متنفذة. إرشادات مش قوانين.'),
  ],
}
