import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 45–48: the Diner / Pancake House merger, encapsulating iteration, Iterator defined, SRP. */
export const iterator: Lesson = {
  id: 'w7-iterator',
  weekId: 'week-7',
  order: 9,
  title: 'Iterator: Walk Any Collection the Same Way',
  shortTitle: 'Iterator',
  slides: [45, 46, 47, 48],
  minutes: 12,
  tldr: t(
    'Two restaurants merge: one menu is an `ArrayList`, the other is an array, and the waitress writes **two different loops** and knows both internals. **Iterator** moves the walking into its own object with `hasNext()` and `next()`. Each menu hands out its own iterator, so one loop works for all of them. It is also **SRP**: menus manage items, iterators handle traversal.',
    'مطعمين اندمجوا: منيو فيهم `ArrayList` والتاني array، والويترس بتكتب **اتنين loops مختلفين** وعارفة تفاصيل الاتنين. الـ **Iterator** بينقل المرور على العناصر لـ object لوحده فيه `hasNext()` و`next()`. وكل منيو بيدّي الـ iterator بتاعه، فـ loop واحدة بتنفع معاهم كلهم. وده كمان **SRP**: المنيو بيدير العناصر، والـ iterator بيمشي عليها.',
  ),
  blocks: [
    part(t('The crisis: the Diner and the Pancake House merge', 'الأزمة: الـ Diner والـ Pancake House اندمجوا')),
    {
      kind: 'case',
      label: 'Breaking news from Objectville',
      title: 'Two menus, two storage choices, one waitress',
      beats: [
        { label: 'Mel · Pancake House', icon: 'notebook', tone: 'teal', text: t('“I used an **ArrayList** so I can grow my menu easily.”', '“أنا استخدمت **ArrayList** عشان أكبّر المنيو بسهولة.”') },
        { label: 'Lou · Diner', icon: 'notebook', tone: 'rose', text: t('“I used an **array** so I can cap my menu at six items and avoid casts.”', '“أنا استخدمت **array** عشان أحدد المنيو بست أصناف وأتجنب الـ casts.”') },
        { label: 'Both', icon: 'lock', tone: 'amber', text: t('“We’re not rewriting our code; too much depends on it.”', '“مش هنعيد كتابة الكود بتاعنا؛ حاجات كتير معتمدة عليه.”') },
        { label: 'Alice · the waitress', icon: 'user', tone: 'violet', text: t('She must implement `printMenu()`, `printBreakfastMenu()`, `printLunchMenu()`, `printVegetarianMenu()` and `isItemVegetarian(name)` over **both**.', 'لازم تعمل `printMenu()` و`printBreakfastMenu()` و`printLunchMenu()` و`printVegetarianMenu()` و`isItemVegetarian(name)` على **الاتنين**.') },
      ],
      lesson: t('Both menus hold the same `MenuItem`. Only the **container** differs, and `getMenuItems()` leaks it: one returns an ArrayList, the other an array.', 'الاتنين فيهم نفس الـ `MenuItem`. المختلف هو **الوعاء** بس، و`getMenuItems()` بتسرّبه: واحدة بترجّع ArrayList والتانية array.'),
    },
    {
      kind: 'code',
      title: 'Waitress.java — before',
      verdict: 'bad',
      highlight: [4, 5, 7, 8],
      code: `ArrayList<MenuItem> breakfast = pancakeHouseMenu.getMenuItems();
MenuItem[] lunch = dinerMenu.getMenuItems();

for (int i = 0; i < breakfast.size(); i++)
    print(breakfast.get(i));

for (int i = 0; i < lunch.length; i++)
    print(lunch[i]);

// a third menu (a Hashtable) means a third loop, in every print method`,
      notes: [t('`size()` and `get(i)` against `length` and `[i]`. The waitress is tied to how each menu **stores** its items.', '`size()` و`get(i)` قصاد `length` و`[i]`. الويترس مربوطة بالطريقة اللي كل منيو **بيخزّن** بيها.')],
    },

    part(t('Encapsulate what varies: the walking', 'Encapsulate what varies: المرور على العناصر')),
    {
      kind: 'memorize',
      label: 'Iterator',
      text: 'Iterator provides a way to access the elements of an aggregate object sequentially without exposing its underlying representation.',
      source: 'Head First Design Patterns, Ch. 9',
    },
    {
      kind: 'idea',
      title: 'Next, next, next',
      icon: 'route',
      tone: 'teal',
      text: t('Two questions are enough to walk anything: **is there another one?** and **give me the next one**.', 'سؤالين كفاية عشان تمشي على أي حاجة: **فيه واحد كمان؟** و**هات اللي بعده**.'),
      analogy: t('The remote’s “next channel” button. You do not know whether the channels are stored in a list, a table or a satellite stream. You only press next.', 'زرار “القناة اللي بعدها” في الريموت. انت مش عارف القنوات متخزنة في list ولا جدول ولا جاية من satellite. بتدوس next وبس.'),
    },
    {
      kind: 'code',
      title: 'DinerMenuIterator.java + Waitress.java — after',
      verdict: 'good',
      highlight: [6, 8, 13, 18],
      code: `public class DinerMenuIterator implements Iterator<MenuItem> {
    private final MenuItem[] items;
    private int position = 0;
    public DinerMenuIterator(MenuItem[] items) { this.items = items; }

    public boolean hasNext() {
        // the array is fixed at MAX_ITEMS: unused slots stay null
        return position < items.length && items[position] != null;
    }
    public MenuItem next() { return items[position++]; }
}

// DinerMenu hands out its own iterator:
public Iterator<MenuItem> createIterator() { return new DinerMenuIterator(menuItems); }

// Waitress: one loop for every menu, present and future
void printMenu(Iterator<MenuItem> it) {
    while (it.hasNext()) print(it.next());
}`,
      notes: [t('**Why check for null?** The Diner’s array always has six slots. With four dishes, slots 5 and 6 are `null`. Only the iterator needs to know that.', '**ليه بنعمل check على null؟** الـ array بتاعة الـ Diner دايمًا ست أماكن. لو فيه أربع أصناف، المكان 5 و6 فيهم `null`. والـ iterator بس هو اللي محتاج يعرف كده.')],
    },
    {
      kind: 'diagram',
      id: 'w7-iterator',
      title: t('The waitress sees two interfaces and no collection', 'الويترس شايفة اتنين interfaces ومش شايفة أي collection'),
      caption: t('Aggregate = Menu. ConcreteAggregate = DinerMenu and PancakeHouseMenu. ConcreteIterator = DinerMenuIterator and its twin. Client = Waitress.', 'الـ Aggregate = Menu. والـ ConcreteAggregate = DinerMenu وPancakeHouseMenu. والـ ConcreteIterator = DinerMenuIterator وأخوه. والـ Client = Waitress.'),
    },

    part(t('The principle: one reason to change', 'المبدأ: سبب واحد للتغيير')),
    {
      kind: 'memorize',
      label: 'Single Responsibility Principle',
      text: 'A class should have only one reason to change.',
    },
    {
      kind: 'versus',
      left: { title: 'Menu', icon: 'notebook', tone: 'blue' },
      right: { title: 'Iterator', icon: 'route', tone: 'violet' },
      rows: [
        { aspect: 'Responsibility', left: t('**Manages** the collection: add, remove, store.', '**بيدير** المجموعة: إضافة وحذف وتخزين.'), right: t('**Traverses** it: where am I, what is next.', '**بيمشي** عليها: أنا فين، وإيه اللي بعده.') },
        { aspect: 'Changes when', left: t('The storage changes.', 'طريقة التخزين تتغير.'), right: t('The way of walking changes.', 'طريقة المرور تتغير.') },
      ],
      verdict: t('This is **high cohesion**: each class does one closely related set of things. It also lets two waitresses walk the same menu at once, each with her own position.', 'ده **high cohesion**: كل class بيعمل مجموعة حاجات مترابطة. وكمان بيسمح لاتنين ويترس يمشوا على نفس المنيو في نفس الوقت، وكل واحدة ليها مكانها.'),
    },
    {
      kind: 'code',
      title: 'In Java you get for-each for free',
      verdict: 'good',
      highlight: [2, 5],
      code: `public class DinerMenu implements Iterable<MenuItem> {
    public Iterator<MenuItem> iterator() { return new DinerMenuIterator(menuItems); }
}

for (MenuItem item : dinerMenu) print(item);   // the compiler calls iterator()`,
      notes: [t('`java.util.Iterator` is the iterator; `java.lang.Iterable` is the aggregate. Implement `Iterable` and the `for-each` loop works on your class.', '`java.util.Iterator` هو الـ iterator؛ و`java.lang.Iterable` هو الـ aggregate. اعمل implement لـ `Iterable` والـ `for-each` تشتغل على الـ class بتاعك.')],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('What it costs', 'بيكلّف إيه'),
      body: t('One **extra object** per walk, and the **concurrent modification** problem: if somebody changes the collection while you are walking it, Java’s collections usually throw `ConcurrentModificationException`.', '**object زيادة** مع كل مرور، ومشكلة الـ **concurrent modification**: لو حد غيّر الـ collection وانت ماشي عليها، الـ collections بتاعة Java غالبًا بترمي `ConcurrentModificationException`.'),
    },
  ],
  keyTerms: [
    { term: 'Iterator', definition: t('An object that gives sequential access to the elements of an aggregate without exposing how they are stored.', 'object بيدّيك العناصر واحد ورا التاني من غير ما يكشف متخزنة إزاي.') },
    { term: 'Aggregate', definition: t('The collection object; it creates an iterator over itself (Menu.createIterator()).', 'الـ object اللي فيه المجموعة؛ وبيعمل iterator على نفسه (Menu.createIterator()).') },
    { term: 'Iterable', definition: t('The Java interface that makes a class usable in a for-each loop.', 'الـ interface في Java اللي بتخلّي الـ class ينفع في for-each.') },
    { term: 'High cohesion', definition: t('Each class does one closely related set of things.', 'كل class بيعمل مجموعة حاجات مترابطة واحدة.') },
    { term: 'Concurrent modification', definition: t('Changing a collection while an iterator is walking it.', 'تغيير الـ collection وفيه iterator ماشي عليها.') },
    { term: 'Underlying representation', definition: t('How the elements are really stored: array, ArrayList, Hashtable. The detail Iterator hides.', 'العناصر متخزنة فعلًا إزاي: array أو ArrayList أو Hashtable. ودي التفصيلة اللي الـ Iterator بيخبّيها.') },
  ],
  recap: [
    t('ArrayList vs array: same items, different containers, so the waitress needed two loops.', 'الـ ArrayList قصاد الـ array: نفس العناصر وأوعية مختلفة، فالويترس احتاجت اتنين loops.'),
    t('Encapsulate what varies: here it is the way we walk the collection.', 'الـ Encapsulate what varies: وهنا اللي بيتغير هو طريقة المرور.'),
    t('hasNext() + next() are enough; each menu creates its own iterator.', 'hasNext() وnext() كفاية؛ وكل منيو بيعمل الـ iterator بتاعه.'),
    t('SRP: menus manage items, iterators handle traversal.', 'الـ SRP: المنيو بيدير العناصر، والـ iterator بيمشي عليها.'),
    t('Java: implement Iterable and for-each works. Cost: extra object, concurrent modification.', 'في Java: اعمل implement لـ Iterable والـ for-each تشتغل. التكلفة: object زيادة وconcurrent modification.'),
  ],
}
