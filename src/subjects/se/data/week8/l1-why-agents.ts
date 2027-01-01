import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** PDF pages 1–5: from one agent to many, why split work, the three graphs, the eight shapes. */
export const whyAgents: Lesson = {
  id: 'w8-why-agents',
  weekId: 'week-8',
  order: 1,
  title: 'From One Agent to Many: When and Why to Split',
  shortTitle: 'Why many agents?',
  slides: [1, 2, 3, 4, 5],
  minutes: 10,
  tldr: t(
    'Split work across agents for four reasons only: **specialization, isolation, parallelism, context management**. Every multi-agent architecture then answers three questions, drawn as three graphs: **control** (who coordinates?), **task** (how is work decomposed?) and **communication** (how do they talk?). Eight named shapes are just eight different sets of answers.',
    'قسّم الشغل على agents لأربع أسباب بس: **specialization وisolation وparallelism وcontext management**. وبعدها أي multi-agent architecture بتجاوب على تلات أسئلة، وكل سؤال رسمة: **control** (مين بينسّق؟) و**task** (الشغل بيتقسم إزاي؟) و**communication** (بيتكلموا إزاي؟). والتمن أشكال المعروفة هم تمن مجموعات إجابات مختلفة.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'In Week 1, one LLM inside a harness built software. This week there are several. The questions are old ones from architecture: who is in charge, how is the work divided, and how do the parts talk? Multi-agent systems have **decades of research** behind them; here we take the part you need to design one with LLMs.',
        'في الأسبوع الأول، LLM واحد جوّه harness كان بيبني سوفتوير. الأسبوع ده فيه كذا واحد. والأسئلة هي أسئلة الـ architecture القديمة: مين المسؤول، والشغل بيتقسم إزاي، والأجزاء بتتكلم إزاي؟ الـ multi-agent systems وراها **عشرات السنين من الأبحاث**؛ وإحنا هناخد الجزء اللي تحتاجه عشان تصمم واحد بالـ LLMs.',
      ),
    },
    {
      kind: 'definition',
      term: 'Agent',
      definition: t('A model that works in a loop towards a goal: it decides the next step, calls tools, reads the results and continues until it is done.', 'model شغّال في loop عشان يوصل لهدف: بيقرر الخطوة الجاية، وينادي tools، ويقرا النتايج، ويكمّل لحد ما يخلص.'),
      detail: t('A **multi-agent system** is several such loops, each with its own context, working on one larger goal.', 'والـ **multi-agent system** هو كذا loop من دول، وكل واحد ليه الـ context بتاعه، وشغّالين على هدف أكبر.'),
    },

    part(t('When and why split work across agents?', 'إمتى وليه تقسّم الشغل على agents؟')),
    {
      kind: 'cards',
      title: t('Four good reasons', 'أربع أسباب كويسة'),
      columns: 2,
      items: [
        { icon: 'puzzle', title: 'Specialization', tone: 'rose', body: t('Different agents get **different models, prompts and tools**. A coder and a reviewer should not share one prompt.', 'كل agent ياخد **model وprompt وtools مختلفة**. الـ coder والـ reviewer مينفعش يبقى ليهم نفس الـ prompt.') },
        { icon: 'shield', title: 'Isolation', tone: 'blue', body: t('Give different agents **different privileges**. The one that reads web pages should not hold the production password.', 'ادّي كل agent **صلاحيات مختلفة**. اللي بيقرا صفحات من النت مينفعش يبقى معاه باسورد الـ production.') },
        { icon: 'zap', title: 'Parallelism', tone: 'teal', body: t('**Independent** subtasks execute concurrently. If B needs the output of A, a second agent saves no time.', 'الـ subtasks **المستقلة** بتشتغل في نفس الوقت. لو B محتاجة نتيجة A، الـ agent التاني مش هيوفّر وقت.') },
        { icon: 'brain', title: 'Context management', tone: 'violet', body: t('Do **not** give every agent the entire trajectory. Each one reads only what its subtask needs.', '**متدّيش** كل agent التاريخ كله. كل واحد يقرا بس اللي الـ subtask بتاعه محتاجه.') },
      ],
    },
    {
      kind: 'hook',
      title: t('Four reasons, one word', 'أربع أسباب في كلمة'),
      phrase: 'SPIC the work apart',
      letters: [
        { letter: 'S', word: 'Specialization' },
        { letter: 'P', word: 'Parallelism' },
        { letter: 'I', word: 'Isolation' },
        { letter: 'C', word: 'Context management' },
      ],
    },
    {
      kind: 'idea',
      title: 'Hire a second person only when it helps',
      icon: 'users',
      tone: 'amber',
      text: t('A second agent is a new colleague: more hands, and also more meetings. If none of the four reasons applies, one agent is cheaper and easier to debug.', 'الـ agent التاني زي زميل جديد: إيدين أكتر، واجتماعات أكتر كمان. ولو مفيش سبب من الأربعة، agent واحد أرخص وأسهل في الـ debugging.'),
      analogy: t('A group project. Splitting it among four people helps when the parts are independent. If everyone must read everything everyone else wrote, one good student finishes first.', 'مشروع جروب. التقسيم على أربعة بيفيد لما الأجزاء تبقى مستقلة. ولو كل واحد لازم يقرا كل اللي الباقي كتبوه، طالب شاطر لوحده هيخلص الأول.'),
    },

    part(t('Three questions behind every architecture', 'تلات أسئلة ورا أي architecture')),
    {
      kind: 'table',
      caption: t('Three graphs you can draw for any system', 'تلات رسومات تقدر ترسمهم لأي سيستم'),
      headers: ['Graph', 'The question', 'Possible answers'],
      rows: [
        [t('**Control graph**'), t('Who coordinates?', 'مين بينسّق؟'), t('One supervisor, a hierarchy, or nobody at all. Does it change at runtime (a **handoff**)?', 'supervisor واحد، أو hierarchy، أو ولا حد. وهل بيتغير وقت التشغيل (**handoff**)؟')],
        [t('**Task graph**'), t('How is work decomposed?', 'الشغل بيتقسم إزاي؟'), t('Up front by a planner, by bidding, or **emergently** from local rules.', 'من الأول عن طريق planner، أو بالمزايدة، أو **بيظهر لوحده** من قواعد محلية.')],
        [t('**Communication graph**'), t('How do they communicate?', 'بيتواصلوا إزاي؟'), t('Direct messages, broadcast, or a shared workspace.', 'رسايل مباشرة، أو broadcast، أو workspace مشترك.')],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Views, again', 'الـ views تاني'),
      body: t('These are three **views of one system**, just like the architectural views of Week 4. The same agents appear in all three graphs; the arrows mean something different in each: “commands”, “depends on”, “sends to”.', 'دول تلات **views لسيستم واحد**، زي الـ architectural views بتاعة الأسبوع الرابع. نفس الـ agents موجودين في التلات رسومات؛ بس السهم معناه مختلف في كل واحدة: “بيأمر”، “معتمد على”، “بيبعت لـ”.'),
    },

    part(t('The eight shapes', 'التمن أشكال')),
    {
      kind: 'diagram',
      id: 'w8-gallery',
      title: t('Eight multi-agent architectures', 'تمن multi-agent architectures'),
      caption: t('The next three lessons walk through them. For each one, ask the same three questions: control, task, communication.', 'التلات دروس الجاية هتمشي عليهم. ومع كل واحد اسأل نفس التلات أسئلة: control وtask وcommunication.'),
    },
  ],
  keyTerms: [
    { term: 'Agent', definition: t('A model in a loop: decide, call a tool, read the result, repeat until the goal is reached.', 'model في loop: قرر، نادي tool، اقرا النتيجة، وكرر لحد ما الهدف يتحقق.') },
    { term: 'Specialization', definition: t('Giving agents different models, prompts and tools.', 'إنك تدّي الـ agents models وprompts وtools مختلفة.') },
    { term: 'Isolation', definition: t('Giving agents different privileges, so a mistake or an attack stays contained.', 'إنك تدّي الـ agents صلاحيات مختلفة، فالغلطة أو الهجوم يفضل محصور.') },
    { term: 'Context management', definition: t('Keeping each agent’s context small: only what its subtask needs, not the entire trajectory.', 'إن الـ context بتاع كل agent يفضل صغير: اللي الـ subtask محتاجاه بس، مش التاريخ كله.') },
    { term: 'Control graph', definition: t('Who coordinates whom: one supervisor, a hierarchy or nobody.', 'مين بينسّق مين: supervisor واحد أو hierarchy أو ولا حد.') },
    { term: 'Task graph', definition: t('How the work is decomposed and what depends on what.', 'الشغل متقسم إزاي وإيه معتمد على إيه.') },
    { term: 'Communication graph', definition: t('Who sends information to whom, and through what.', 'مين بيبعت معلومات لمين، وعن طريق إيه.') },
    { term: 'Handoff', definition: t('Control passes from one agent to another while the system runs.', 'الـ control بينتقل من agent لـ agent تاني والسيستم شغّال.') },
  ],
  recap: [
    t('Four reasons to split: specialization, isolation, parallelism, context management.', 'أربع أسباب للتقسيم: specialization وisolation وparallelism وcontext management.'),
    t('Parallelism only helps when the subtasks are independent.', 'الـ parallelism بيفيد بس لما الـ subtasks تبقى مستقلة.'),
    t('Control graph: who coordinates? Task graph: how is work decomposed? Communication graph: how do they talk?', 'الـ control graph: مين بينسّق؟ والـ task graph: الشغل بيتقسم إزاي؟ والـ communication graph: بيتكلموا إزاي؟'),
    t('Eight shapes: supervisor–worker, hierarchical, pipeline/DAG, blackboard, committee, market, swarm, dynamic.', 'تمن أشكال: supervisor–worker وhierarchical وpipeline/DAG وblackboard وcommittee وmarket وswarm وdynamic.'),
  ],
}
