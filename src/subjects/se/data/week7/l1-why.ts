import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 1–5: why change hurts, the three inheritance traps, the four parts of a GoF pattern. */
export const why: Lesson = {
  id: 'w7-why',
  weekId: 'week-7',
  order: 1,
  title: 'Why Patterns? Making Change Cheap',
  shortTitle: 'Why patterns?',
  slides: [1, 2, 3, 4, 5],
  minutes: 10,
  tldr: t(
    'Requirements always change, and change hurts when **one edit ripples through classes that should not care**. A design pattern is a **named, proven solution to a recurring problem in a context**. Every pattern has four parts: **name, problem, solution, consequences**. Patterns are not libraries and not a goal: write the code first, and use a pattern when change demands it.',
    'المتطلبات دايمًا بتتغير، والتغيير بيوجع لما **تعديل واحد يأثر على classes مالهاش دعوة**. الـ design pattern هو **حل مجرَّب وليه اسم لمشكلة بتتكرر في سياق معيّن**. وكل pattern ليه أربع أجزاء: **الاسم، المشكلة، الحل، العواقب**. الـ patterns مش libraries ومش هدف في حد ذاتها: اكتب الكود الأول، واستخدم pattern لما التغيير يفرض ده.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'No matter how well you design a system, its requirements will change. SOLID told you what good structure looks like. Patterns are how experienced developers actually get there, so that a change costs one new class and not a week of edits.',
        'مهما كان تصميمك كويس، المتطلبات هتتغير. مبادئ SOLID قالتلك الـ structure الكويس شكله إيه. والـ patterns هي الطريقة اللي المبرمجين الخبرة بيوصلوا بيها له، بحيث التعديل يكلّفك class جديد واحد مش أسبوع تعديلات.',
      ),
    },

    part(t('Change is the only constant', 'التغيير هو الثابت الوحيد')),
    {
      kind: 'asks',
      title: t('Four questions to start with', 'أربع أسئلة نبدأ بيهم'),
      items: [
        { q: 'What changes in your project?', a: t('The **UI, vendors, rules, data formats and scale**. Rarely the core domain nouns: a bank still has accounts after ten years.', '**الـ UI والموردين والقواعد وصيغ الداتا والحجم**. ونادرًا ما بتتغير الأسماء الأساسية في المجال: البنك لسه فيه حسابات بعد عشر سنين.') },
        { q: 'Why does change hurt?', a: t('Because one edit **ripples through classes that should not care** about it.', 'عشان تعديل واحد **بينتشر في classes المفروض مالهاش دعوة بيه**.') },
        { q: 'What is a pattern, then?', a: t('A **named, proven solution to a recurring problem in a context**. It is also shared vocabulary for the team: “use an Observer here” replaces ten minutes of drawing.', '**حل مجرَّب وليه اسم لمشكلة بتتكرر في سياق معيّن**. وكمان لغة مشتركة للفريق: جملة “استخدم Observer هنا” بتوفّر عشر دقايق رسم وشرح.') },
        { q: 'What is it not?', a: t('Not a **library you import**, and not a **goal in itself**. Code first; patterns when change demands them.', 'مش **library بتعملها import**، ومش **هدف في حد ذاته**. الكود الأول، والـ patterns لما التغيير يطلبها.') },
      ],
    },
    {
      kind: 'memorize',
      label: 'Design pattern',
      text: 'A named, proven solution to a recurring problem in a context.',
      note: t('Three words carry it: **named** (vocabulary), **recurring** (not a one-off), **context** (it does not fit everywhere).', 'تلات كلمات شايلين التعريف: **named** (لغة مشتركة)، **recurring** (مش مشكلة حصلت مرة)، **context** (مش بينفع في أي مكان).'),
    },

    part(t('Three beliefs that make change expensive', 'تلات أفكار بتخلّي التغيير غالي')),
    {
      kind: 'myths',
      title: t('They feel like OOP, and each one is a trap', 'شكلهم OOP، وكل واحدة فيهم فخ'),
      items: [
        {
          myth: t('**“Inheritance = reuse.”** Put shared code in a superclass and every subclass gets it for free.', '**“الـ inheritance = reuse.”** حط الكود المشترك في superclass وكل subclass ياخده ببلاش.'),
          fact: t('Every subclass **also gets behaviour it should not have**, and one edit to the base class can break them all.', 'كل subclass **بياخد كمان سلوك مش المفروض يبقى عنده**، وتعديل واحد في الـ base class ممكن يكسرهم كلهم.'),
        },
        {
          myth: t('**“Model the nouns.”** Duck, Pizza, Remote: classes mirror the real-world things.', '**“اعمل class لكل اسم.”** Duck وPizza وRemote: الـ classes بتقلّد الحاجات الحقيقية.'),
          fact: t('What varies is **behaviour**: flying, baking, undoing. Nouns hide it, and that is exactly where change lands.', 'اللي بيتغير هو **السلوك**: الطيران، الخَبز، الـ undo. والأسماء بتخبّيه، وهو ده المكان اللي التغيير بيقع فيه.'),
        },
        {
          myth: t('**“new is just how you make objects.”** Need a pizza? `new CheesePizza()`.', '**“new هي الطريقة العادية لعمل objects.”** عايز بيتزا؟ `new CheesePizza()`.'),
          fact: t('Every `new` **ties you to a concrete class**. Add a type and you must edit every call site.', 'كل `new` **بتربطك بـ concrete class**. ضيف نوع جديد وهتعدّل كل مكان بينادي.'),
        },
      ],
    },
    {
      kind: 'table',
      caption: t('Each trap is solved later this week', 'كل فخ ليه حل الأسبوع ده'),
      headers: ['Trap', 'Patterns that answer it', 'The move'],
      rows: [
        [t('Inheritance = reuse'), t('Strategy'), t('Put the behaviour in its own object and **delegate** to it.', 'حط السلوك في object لوحده و**سلّمله الشغل**.')],
        [t('Model the nouns'), t('Strategy, Command, Iterator'), t('Turn a behaviour, a request or a traversal into a class.', 'حوّل السلوك أو الطلب أو المرور على العناصر لـ class.')],
        [t('new is harmless'), t('Factory Method, Abstract Factory'), t('Put creation in one place, behind an abstraction.', 'حط الإنشاء في مكان واحد، ورا abstraction.')],
      ],
    },

    part(t('Anatomy of a pattern', 'أجزاء أي pattern')),
    {
      kind: 'cards',
      title: t('The four parts (Gang of Four)', 'الأربع أجزاء (Gang of Four)'),
      columns: 2,
      numbered: true,
      items: [
        { title: 'Name', tone: 'violet', body: t('A handle for the idea: “Strategy”, “Observer”. **Vocabulary is half the value.**', 'اسم تمسك بيه الفكرة: “Strategy”، “Observer”. **اللغة المشتركة نص القيمة.**') },
        { title: 'Problem', tone: 'rose', body: t('The recurring situation and its forces: **when should you even consider it?**', 'الموقف اللي بيتكرر والضغوط اللي فيه: **إمتى أصلًا تفكّر فيه؟**') },
        { title: 'Solution', tone: 'teal', body: t('The roles and how they collaborate, usually shown as UML. **A template, not code to paste.**', 'الأدوار وبيتعاونوا إزاي، وغالبًا بتترسم UML. **قالب، مش كود تعمله paste.**') },
        { title: 'Consequences', tone: 'amber', body: t('The trade-offs: what you gain in **flexibility** and what you pay in **classes and indirection**.', 'الـ trade-offs: كسبت إيه في **المرونة** ودفعت إيه في **عدد الـ classes والـ indirection**.') },
      ],
    },
    {
      kind: 'hook',
      title: t('Remember the four parts', 'افتكر الأربع أجزاء'),
      phrase: 'Never Paste Solutions Carelessly',
      letters: [
        { letter: 'N', word: 'Name' },
        { letter: 'P', word: 'Problem' },
        { letter: 'S', word: 'Solution' },
        { letter: 'C', word: 'Consequences' },
      ],
      body: t('The sentence is also the warning: a pattern is a template to adapt, and its consequences are part of the deal.', 'والجملة نفسها تحذير: الـ pattern قالب بتعدّله على حالتك، وعواقبه جزء من الصفقة.'),
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('How to read the coming lessons', 'إزاي تقرا الدروس الجاية'),
      body: t(
        'Every pattern is told the same way: a **crisis** (code that hurts to change), the **principle** it breaks, the **pattern**, then **what it costs**. If you can retell the crisis, you can rebuild the pattern from it.',
        'كل pattern بيتحكي بنفس الطريقة: **أزمة** (كود بيوجع لما يتغير)، و**المبدأ** اللي بيكسره، و**الـ pattern** نفسه، وبعدين **تكلفته**. لو عرفت تحكي الأزمة، هتعرف تبني الـ pattern منها.',
      ),
    },
  ],
  keyTerms: [
    { term: 'Design pattern', definition: t('A named, proven solution to a recurring problem in a context.', 'حل مجرَّب وليه اسم لمشكلة بتتكرر في سياق معيّن.') },
    { term: 'Ripple effect', definition: t('One edit forcing edits in classes that should not care. The reason change hurts.', 'تعديل واحد بيجبرك تعدّل في classes مالهاش دعوة. وده سبب إن التغيير بيوجع.') },
    { term: 'Forces', definition: t('The pressures in the problem that push you towards (or away from) a pattern.', 'الضغوط اللي في المشكلة واللي بتزقّك ناحية pattern معيّن أو بعيد عنه.') },
    { term: 'Consequences', definition: t('The trade-offs of a pattern: flexibility gained, classes and indirection paid.', 'الـ trade-offs بتاعة الـ pattern: مرونة بتكسبها، وclasses وindirection بتدفعهم.') },
    { term: 'Shared vocabulary', definition: t('One pattern name replaces a long explanation between developers. Half the value of patterns.', 'اسم الـ pattern بيغني عن شرح طويل بين المبرمجين. وده نص قيمة الـ patterns.') },
    { term: 'GoF', definition: t('Gang of Four: Gamma, Helm, Johnson and Vlissides, authors of the original patterns catalogue.', 'الـ Gang of Four: Gamma وHelm وJohnson وVlissides، مؤلفين كتالوج الـ patterns الأصلي.') },
  ],
  recap: [
    t('Change is constant. UI, vendors, rules, formats and scale change; core domain nouns rarely do.', 'التغيير ثابت. الـ UI والموردين والقواعد والصيغ والحجم بيتغيروا؛ والأسماء الأساسية نادرًا.'),
    t('Change hurts when one edit ripples into classes that should not care.', 'التغيير بيوجع لما تعديل واحد ينتشر في classes مالهاش دعوة.'),
    t('Three traps: inheritance as reuse, modelling only nouns, calling new everywhere.', 'تلات فخاخ: inheritance للـ reuse، والتفكير في الأسماء بس، وnew في كل مكان.'),
    t('A pattern = name + problem + solution + consequences.', 'الـ pattern = اسم + مشكلة + حل + عواقب.'),
    t('Not a library, not a goal. Code first; patterns when change demands them.', 'مش library ومش هدف. الكود الأول، والـ patterns لما التغيير يطلبها.'),
  ],
}
