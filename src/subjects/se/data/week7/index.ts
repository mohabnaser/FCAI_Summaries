import type { Week } from '../../types'
import { t } from '../helpers'
import { why } from './l1-why'
import { strategy } from './l2-strategy'
import { observer } from './l3-observer'
import { factoryMethod } from './l4-factory-method'
import { abstractFactory } from './l5-abstract-factory'
import { command } from './l6-command'
import { facade } from './l7-facade'
import { templateMethod } from './l8-template-method'
import { iterator } from './l9-iterator'
import { composite } from './l10-composite'
import { choosing } from './l11-choosing'
import { smartHome } from './l12-smarthome'

export const week7: Week = {
  id: 'week-7',
  number: 7,
  title: 'Design Patterns: Making Change Cheap',
  topic: 'Strategy · Observer · Factories · Command · Facade · Template Method · Iterator · Composite',
  lede: t(
    'Nine classic patterns, each told as a crisis first: flying rubber ducks, a pizza franchise, a remote with seven slots, a menu inside a menu. For every one: the code that hurts, the principle it breaks, the pattern in UML and Java, and **what it costs** — then a full SmartHome project that uses them together.',
    'تسع patterns كلاسيكية، وكل واحد بيتحكي كأزمة الأول: بط مطاطي بيطير، وسلسلة بيتزا، وريموت بسبع أماكن، ومنيو جوّه منيو. ولكل واحد: الكود اللي بيوجع، والمبدأ اللي بيكسره، والـ pattern بالـ UML والـ Java، و**بيكلّف إيه** — وبعدهم مشروع SmartHome كامل بيستخدمهم مع بعض.',
  ),
  sourceFile: 'Week_07_Design_Patterns_v02.pdf (60 slides)',
  readings: ['HFDP-2e Ch. 1, 2, 4, 6–9', 'GoF, Design Patterns', 'Kerievsky, Refactoring to Patterns'],
  bigIdeas: [
    t('A pattern = name + problem + solution + consequences. Use one only when you can name the change it makes cheaper, and that change has happened or is certain. Otherwise it is patternitis.', 'الـ pattern = اسم + مشكلة + حل + عواقب. استخدمه بس لما تقدر تسمّي التغيير اللي بيرخّصه، ويكون حصل أو مؤكد. غير كده يبقى patternitis.'),
    t('Encapsulate what varies, and favor composition: an algorithm (Strategy), a request (Command), creation (Factories), a traversal (Iterator).', 'Encapsulate what varies وفضّل الـ composition: خوارزمية (Strategy)، أو طلب (Command)، أو إنشاء (Factories)، أو مرور على عناصر (Iterator).'),
    t('Look-alikes differ by intent. Strategy = the whole algorithm by composition; Template Method = some steps by inheritance; Command = what and when. Facade simplifies, Adapter converts, Decorator adds.', 'اللي شبه بعض بيختلفوا في النية. Strategy = الخوارزمية كلها بالـ composition؛ وTemplate Method = شوية خطوات بالـ inheritance؛ وCommand = إيه وإمتى. والـ Facade بيبسّط، والـ Adapter بيحوّل، والـ Decorator بيضيف.'),
    t('Every pattern has a price: Observer leaks and has no order, Abstract Factory is hard to extend with a new product, Composite trades safety for uniformity, Facade can become a god class.', 'كل pattern ليه تمن: الـ Observer بيسرّب ذاكرة وملوش ترتيب، والـ Abstract Factory صعب تضيف فيه منتج جديد، والـ Composite بيبدّل الأمان بالتوحيد، والـ Facade ممكن يبقى god class.'),
  ],
  slides: [
    { n: 1, title: 'Cover — Design Patterns' },
    { n: 2, title: 'Module 1: Strategy and Observer', note: 'Divider' },
    { n: 3, title: 'Why Patterns?' },
    { n: 4, title: 'The Trap of Naive Inheritance' },
    { n: 5, title: 'Anatomy of a Pattern (GoF)' },
    { n: 6, title: 'SimUDuck: One Line of Reuse, One Flying Rubber Duck' },
    { n: 7, title: 'Interfaces Stop the Rubber Duck, and Kill Reuse' },
    { n: 8, title: 'Strategy: The Duck Delegates What Varies (UML)' },
    { n: 9, title: 'Strategy in Java: Swap Behaviour at Runtime' },
    { n: 10, title: 'Strategy in the Wild, and What It Costs' },
    { n: 11, title: 'Strategy: Questions You Might Be Shy to Ask' },
    { n: 12, title: 'Weather-O-Rama: The Station Knows Too Much' },
    { n: 13, title: 'Observer: Subjects Publish, Observers Subscribe (UML)' },
    { n: 14, title: 'Observer in Java' },
    { n: 15, title: 'Push or Pull, and Four Ways Observer Bites' },
    { n: 16, title: 'Observer Is Everywhere You Look' },
    { n: 17, title: 'Think-Pair-Share: The Stock Ticker Dashboard' },
    { n: 18, title: 'Solution: Two Patterns, Two Questions' },
    { n: 19, title: 'Module 2: Factory and Command', note: 'Divider' },
    { n: 20, title: 'Pizza Creation Is the Part That Varies' },
    { n: 21, title: 'Factory Method: Let the Franchise Decide (UML)' },
    { n: 22, title: 'Factory Method in Java' },
    { n: 23, title: 'Invert the Arrows: DIP and Its Three Heuristics' },
    { n: 24, title: 'Abstract Factory: One Factory, a Whole Ingredient Family (UML)' },
    { n: 25, title: 'Abstract Factory in Java' },
    { n: 26, title: 'Three Factories, Three Mechanisms' },
    { n: 27, title: 'Fireside Chat: Factory Method vs Abstract Factory' },
    { n: 28, title: 'Remote Control: Seven Slots, a Zoo of Vendor APIs' },
    { n: 29, title: 'Command: A Request Becomes an Object (UML)' },
    { n: 30, title: 'Command in Java: Execute, Undo, Null Object, Macro' },
    { n: 31, title: 'Undo, Redo, and Where Command Runs the World' },
    { n: 32, title: 'Fireside Chat: Command vs Strategy' },
    { n: 33, title: 'Hands-on: Rescue the Text Editor' },
    { n: 34, title: 'Hands-on: Solution and Rubric' },
    { n: 35, title: 'Module 3: Facade, Template Method, Iterator and Composite', note: 'Divider' },
    { n: 36, title: 'Home Theater: Thirteen Calls to Watch One Movie' },
    { n: 37, title: 'Facade Code and the Law of Demeter' },
    { n: 38, title: 'Three Wrappers, Three Intents' },
    { n: 39, title: 'Facade, Adapter, Decorator: Same Wrapping, Different Shapes' },
    { n: 40, title: 'Caffeine Beverage: Same Recipe, Two Copies' },
    { n: 41, title: 'Template Method: The Skeleton Is Final, the Steps Are Not' },
    { n: 42, title: 'Concrete, Abstract, Hook, and Who Calls Whom' },
    { n: 43, title: 'Fireside Chat: Template Method vs Strategy' },
    { n: 44, title: 'Template Method or Strategy? Decide by What Varies' },
    { n: 45, title: 'Breaking News: The Diner and the Pancake House Merge' },
    { n: 46, title: 'Iterator: Two Menus, One Waitress' },
    { n: 47, title: 'What Varies Is the Iteration, So Encapsulate It' },
    { n: 48, title: 'The Iterator Pattern Defined' },
    { n: 49, title: 'Just When We Thought It Was Safe: A Dessert Submenu' },
    { n: 50, title: 'The Composite Pattern Defined' },
    { n: 51, title: 'Two Ways to Build a Composite: Transparent vs Safe' },
    { n: 52, title: 'One print() Walks the Whole Tree' },
    { n: 53, title: 'Crisis: The Build Script That Ate the Team' },
    { n: 54, title: 'Synthesis: One Architecture, Eight Patterns' },
    { n: 55, title: 'Pattern Selection Guide' },
    { n: 56, title: 'Design Toolbox, and the Disease of Too Many Patterns' },
    { n: 57, title: 'Design Toolbox, and the Disease of Too Many Patterns (repeat)', note: 'Same content, restyled' },
    { n: 58, title: 'Three Questions to Argue About' },
    { n: 59, title: 'Mini-Project: SmartHome Hub' },
    { n: 60, title: 'The Monday Message, and Where to Go Next' },
  ],
  lessons: [why, strategy, observer, factoryMethod, abstractFactory, command, facade, templateMethod, iterator, composite, choosing, smartHome],
}
