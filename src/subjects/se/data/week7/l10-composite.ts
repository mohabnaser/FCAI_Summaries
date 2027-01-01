import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 49–52: the dessert submenu, Composite defined, transparent vs safe, print() recursion, Q&A. */
export const composite: Lesson = {
  id: 'w7-composite',
  weekId: 'week-7',
  order: 10,
  title: 'Composite: Treat One and Many the Same Way',
  shortTitle: 'Composite',
  slides: [49, 50, 51, 52],
  minutes: 14,
  tldr: t(
    'A dessert menu must go **inside** the diner menu, so the flat list becomes a **tree**. **Composite** gives leaves (`MenuItem`) and containers (`Menu`) **one shared type**, `MenuComponent`, so `print()` on the root walks everything by recursion and the client never asks “menu or item?”. The trade-off is where `add()` lives: in the base class (**transparent**, errors at runtime) or only in `Menu` (**safe**, errors at compile time).',
    'منيو الحلويات لازم تدخل **جوّه** منيو الـ diner، فالليستة بقت **شجرة**. الـ **Composite** بيدّي الأوراق (`MenuItem`) والحاويات (`Menu`) **نوع مشترك واحد**، `MenuComponent`، فـ `print()` على الأصل بتمشي على كله بالـ recursion والـ client عمره ما يسأل “ده منيو ولا صنف؟”. والـ trade-off هو مكان `add()`: في الـ base class (**transparent**، والغلط بيظهر وقت التشغيل) ولا في `Menu` بس (**safe**، والغلط بيظهر وقت الـ compile).',
  ),
  blocks: [
    part(t('The crisis: a menu inside a menu', 'الأزمة: منيو جوّه منيو')),
    {
      kind: 'case',
      label: 'Just when we thought it was safe',
      title: 'Lou wants a dessert submenu',
      beats: [
        { label: 'Lou', icon: 'notebook', tone: 'rose', text: t('“We want a dessert menu **inside** the diner menu.”', '“عايزين منيو حلويات **جوّه** منيو الـ diner.”') },
        { label: 'Alice', icon: 'user', tone: 'violet', text: t('“And I need to print **all of it**, or only the **vegetarian** items, in one go.”', '“وأنا محتاجة أطبع **كله**، أو الأصناف **النباتية** بس، مرة واحدة.”') },
      ],
      lesson: t('We need a tree structure, uniform treatment of menus and items, and a flexible way to walk all of it or part of it.', 'محتاجين شكل شجرة، ومعاملة موحّدة للمنيوهات والأصناف، وطريقة مرنة نمشي بيها على كله أو جزء منه.'),
    },
    {
      kind: 'list',
      title: t('Why Iterator alone is not enough', 'ليه الـ Iterator لوحده مش كفاية'),
      ordered: true,
      items: [
        t('A `Menu` cannot be stored in a `MenuItem[]` or an `ArrayList<MenuItem>`. **The types do not match.**', 'الـ `Menu` مينفعش تتخزن في `MenuItem[]` ولا `ArrayList<MenuItem>`. **الأنواع مش متوافقة.**'),
        t('We now need a **tree**, not a flat list.', 'بقينا محتاجين **شجرة** مش ليستة مسطّحة.'),
        t('The waitress would have to ask “is this a menu or an item?” **everywhere**.', 'الويترس هتسأل “ده منيو ولا صنف؟” **في كل مكان**.'),
        t('Menus and items must be treated **uniformly**, over the whole tree.', 'المنيوهات والأصناف لازم يتعاملوا **بنفس الشكل** على الشجرة كلها.'),
      ],
    },
    {
      kind: 'diagram',
      id: 'w7-composite-tree',
      title: t('The menus as a tree', 'المنيوهات كشجرة'),
    },

    part(t('The pattern', 'الـ pattern')),
    {
      kind: 'memorize',
      label: 'Composite',
      text: 'The Composite Pattern allows you to compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly.',
      source: 'Head First Design Patterns, Ch. 9',
    },
    {
      kind: 'idea',
      title: 'Folders and files',
      icon: 'layers',
      tone: 'violet',
      text: t('A folder holds files **and other folders**. Both answer the same question, “how big are you?”. A file answers directly; a folder asks its children and adds up the answers.', 'الفولدر فيه ملفات **وفولدرات تانية**. والاتنين بيردوا على نفس السؤال “حجمك قد إيه؟”. الملف بيرد على طول؛ والفولدر بيسأل اللي جواه ويجمع.'),
      analogy: t('You drag a folder or a single file to the trash with the same gesture. You never ask which one it is.', 'بترمي فولدر أو ملف واحد في الـ trash بنفس الحركة. وعمرك ما بتسأل ده أنهي فيهم.'),
    },
    {
      kind: 'table',
      caption: t('The roles', 'الأدوار'),
      headers: ['Role', 'In the menus', 'Job'],
      rows: [
        [t('**Component**'), t('`MenuComponent` (abstract)'), t('The one type the client sees.', 'النوع الوحيد اللي الـ client شايفه.')],
        [t('**Leaf**'), t('`MenuItem`'), t('Has no children; does the work itself.', 'ملوش children؛ بيعمل الشغل بنفسه.')],
        [t('**Composite**'), t('`Menu`'), t('Holds a `List<MenuComponent>`, so it can contain items **and menus**.', 'ماسك `List<MenuComponent>`، فينفع يبقى فيه أصناف **ومنيوهات**.')],
      ],
    },
    {
      kind: 'code',
      title: 'MenuComponent.java + Menu.java — one print() walks the whole tree',
      verdict: 'good',
      highlight: [8, 12, 16],
      code: `public abstract class MenuComponent {
    public void add(MenuComponent c) { throw new UnsupportedOperationException(); }
    public String getName()          { throw new UnsupportedOperationException(); }
    public void print()              { throw new UnsupportedOperationException(); }
}

public class Menu extends MenuComponent {
    private final List<MenuComponent> menuComponents = new ArrayList<>();
    private final String name;
    public Menu(String name) { this.name = name; }
    public String getName() { return name; }
    public void add(MenuComponent c) { menuComponents.add(c); }

    public void print() {
        System.out.println("\\n" + getName());
        for (MenuComponent c : menuComponents) c.print();   // recursion
    }
}

// Waitress:
allMenus.print();`,
      notes: [
        t('**The defaults throw**, so each subclass overrides only what makes sense for it. `MenuItem` never overrides `add()`.', '**الـ defaults بترمي exception**، فكل subclass بيعمل override للي يخصه بس. والـ `MenuItem` عمره ما بيعمل override لـ `add()`.'),
        t('**Iterator inside Composite:** the `for-each` walks the children.', '**Iterator جوّه Composite:** الـ `for-each` هي اللي بتمشي على الـ children.'),
      ],
    },

    part(t('Transparent or safe?', 'Transparent ولا safe؟')),
    {
      kind: 'diagram',
      id: 'w7-composite-two-ways',
      title: t('Where do add, remove and getChild live?', 'add وremove وgetChild مكانهم فين؟'),
      caption: t('The structure is identical. Moving three methods decides **when a mistake is caught**.', 'الشكل واحد. ونقل تلات methods هو اللي بيحدد **الغلطة هتتمسك إمتى**.'),
    },
    {
      kind: 'versus',
      left: { title: 'Transparent', tagline: t('Head First: in the base class', 'Head First: في الـ base class'), icon: 'eye', tone: 'blue' },
      right: { title: 'Safe', tagline: t('GoF alternative: in Menu only', 'بديل الـ GoF: في Menu بس'), icon: 'shield', tone: 'amber' },
      rows: [
        { aspect: 'Client code', left: t('Treats **every node the same**: `node.add(x)` always compiles.', 'بيعامل **كل node بنفس الشكل**: `node.add(x)` دايمًا بتعمل compile.'), right: t('Must check first: `if (node instanceof Menu m) m.add(x);`', 'لازم يتأكد الأول: `if (node instanceof Menu m) m.add(x);`') },
        { aspect: 'Adding to a leaf', left: t('Compiles, then throws `UnsupportedOperationException` **at runtime**.', 'بتعمل compile، وبعدين بترمي `UnsupportedOperationException` **وقت التشغيل**.'), right: t('**Compile error**: no such method.', '**Compile error**: مفيش method بالاسم ده.') },
        { aspect: 'SRP', left: t('**Broken**: the base class has two jobs (menu operations and managing children).', '**مكسور**: الـ base class ليه شغلتين (عمليات المنيو وإدارة الـ children).'), right: t('**Kept**.', '**محفوظ**.') },
      ],
      verdict: t('Put the child methods in the base class to buy **uniformity**, or in `Menu` to buy **type safety**. You cannot have both.', 'حط الـ child methods في الـ base class عشان تكسب **التوحيد**، أو في `Menu` عشان تكسب **type safety**. ومينفعش الاتنين مع بعض.'),
    },
    {
      kind: 'asks',
      items: [
        { q: 'Composite manages the hierarchy AND does menu operations. Doesn’t that break SRP?', a: t('Yes, **on purpose**. The book trades SRP for transparency, so the client can treat leaves and composites the same.', 'آه، و**عن قصد**. الكتاب ضحّى بالـ SRP عشان الـ transparency، فالـ client يعامل الأوراق والـ composites بنفس الشكل.') },
        { q: 'How do I print only the vegetarian items?', a: t('Add a `CompositeIterator` that walks the tree with a **stack of iterators**. Leaves return a `NullIterator`, whose `hasNext()` is always false.', 'زوّد `CompositeIterator` بيمشي على الشجرة بـ **stack من iterators**. والأوراق بترجّع `NullIterator`، واللي `hasNext()` بتاعته دايمًا false.') },
      ],
    },
  ],
  keyTerms: [
    { term: 'Composite', definition: t('Composes objects into trees so clients treat single objects and groups uniformly.', 'بيركّب objects في شجرة بحيث الـ client يعامل الواحد والمجموعة بنفس الشكل.') },
    { term: 'Component', definition: t('The shared supertype of leaves and composites (MenuComponent).', 'الـ supertype المشترك بين الأوراق والـ composites (MenuComponent).') },
    { term: 'Leaf', definition: t('A node with no children (MenuItem).', 'node ملهاش children (MenuItem).') },
    { term: 'Part-whole hierarchy', definition: t('A structure where a whole is made of parts that may themselves be wholes.', 'تركيب فيه الكل معمول من أجزاء، والجزء نفسه ممكن يبقى كل.') },
    { term: 'Transparent composite', definition: t('Child methods live in the component: uniform, but add() on a leaf fails at runtime.', 'الـ child methods في الـ component: موحّد، بس add() على leaf بتفشل وقت التشغيل.') },
    { term: 'Safe composite', definition: t('Child methods live only in the composite: type-safe, but the client must check the type first.', 'الـ child methods في الـ composite بس: type-safe، بس الـ client لازم يتأكد من النوع الأول.') },
    { term: 'CompositeIterator', definition: t('An iterator that walks a whole tree using a stack of iterators.', 'iterator بيمشي على شجرة كاملة باستخدام stack من iterators.') },
  ],
  recap: [
    t('A submenu turns the flat list into a tree; a Menu does not fit in a list of MenuItem.', 'المنيو اللي جوّه منيو حوّلت الليستة لشجرة؛ والـ Menu مش بتدخل في ليستة MenuItem.'),
    t('Leaf and composite share one type, so a Menu can hold items and menus.', 'الـ leaf والـ composite ليهم نوع واحد، فالـ Menu بيشيل أصناف ومنيوهات.'),
    t('print() on the root recurses through the whole tree.', 'print() على الأصل بتمشي على الشجرة كلها بالـ recursion.'),
    t('Transparent: uniform, runtime errors, breaks SRP. Safe: type-checked at compile time, client must tell leaves from composites.', 'Transparent: موحّد، والغلط وقت التشغيل، وبيكسر الـ SRP. Safe: الغلط وقت الـ compile، والـ client لازم يفرّق بينهم.'),
    t('Iterator and Composite work together: for-each over the children, or a CompositeIterator over the tree.', 'الـ Iterator والـ Composite بيشتغلوا مع بعض: for-each على الـ children، أو CompositeIterator على الشجرة.'),
  ],
}
