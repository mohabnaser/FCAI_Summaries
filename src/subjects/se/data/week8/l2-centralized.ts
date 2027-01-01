import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** PDF pages 6–8 and 11: supervisor–worker, hierarchical, pipeline/DAG, market and auction. */
export const centralized: Lesson = {
  id: 'w8-centralized',
  weekId: 'week-8',
  order: 2,
  title: 'Centralized Shapes: Supervisor, Hierarchy, Pipeline, Market',
  shortTitle: 'Centralized shapes',
  slides: [6, 7, 8, 11],
  minutes: 14,
  tldr: t(
    'In four shapes, one place decides. **Supervisor–worker**: one agent plans, delegates and integrates, and becomes the bottleneck. **Hierarchical**: the same idea applied recursively, losing context at each boundary. **Pipeline / DAG**: fixed stages with typed contracts, cheapest to debug, with no way back. **Market**: agents bid for announced tasks, and bids can lie.',
    'في أربع أشكال، فيه مكان واحد بيقرر. **Supervisor–worker**: agent واحد بيخطط ويوزّع ويجمّع، وبيبقى هو الـ bottleneck. **Hierarchical**: نفس الفكرة بالـ recursion، وبتضيع context عند كل حد. **Pipeline / DAG**: مراحل ثابتة بعقود typed، أرخص حاجة في الـ debugging، ومفيش رجوع. **Market**: الـ agents بتزايد على الـ tasks المعلنة، والعروض ممكن تكدب.',
  ),
  blocks: [
    part(t('1 · Supervisor–worker', '1 · الـ Supervisor–worker')),
    {
      kind: 'definition',
      term: 'Supervisor–worker',
      definition: t('One agent plans, delegates and integrates; workers see only their own subtask.', 'agent واحد بيخطط ويوزّع ويجمّع؛ والـ workers كل واحد شايف الـ subtask بتاعه بس.'),
    },
    {
      kind: 'diagram',
      id: 'w8-supervisor',
      title: t('One manager, or managers of managers', 'مدير واحد، أو مديرين على مديرين'),
      caption: t('Left: flat. Right: the same rule applied again at each level, for a feature build.', 'على الشمال: مستوى واحد. وعلى اليمين: نفس القاعدة متكررة في كل مستوى، لبناء feature.'),
    },
    {
      kind: 'table',
      caption: t('Supervisor–worker card', 'كارت الـ Supervisor–worker'),
      headers: ['Aspect', 'Answer'],
      rows: [
        [t('**Task**'), t('The supervisor splits up front.', 'الـ supervisor بيقسّم من الأول.')],
        [t('**Control**'), t('One supervisor.', 'supervisor واحد.')],
        [t('**Comms**'), t('A star: everything goes through the supervisor.', 'star: كل حاجة بتعدّي على الـ supervisor.')],
        [t('**Best when**'), t('Subtasks are **independent** and can run in parallel.', 'الـ subtasks **مستقلة** وممكن تشتغل بالتوازي.')],
        [t('**Weakness**'), t('The supervisor **bottlenecks**: it re-reads every result, and its context grows fastest.', 'الـ supervisor هو الـ **bottleneck**: بيقرا كل نتيجة تاني، والـ context بتاعه بيكبر أسرع واحد.')],
      ],
    },

    part(t('2 · Hierarchical agents', '2 · الـ Hierarchical agents')),
    {
      kind: 'idea',
      title: 'Supervisor–worker, applied recursively',
      icon: 'layers',
      tone: 'violet',
      text: t('Supervisors manage sub-supervisors. It fits tasks that **already decompose hierarchically**: a database splits into storage, query engine and testing, and each of those splits again.', 'الـ supervisors بيديروا sub-supervisors. ومناسب للـ tasks اللي **أصلًا بتتقسم كـ hierarchy**: database بتتقسم لـ storage وquery engine وtesting، وكل واحد فيهم بيتقسم تاني.'),
      analogy: t('A company. The CEO does not read every pull request; the team leads summarise. That saves the CEO’s attention, and it is also how important details get lost on the way up.', 'شركة. الـ CEO مش بيقرا كل pull request؛ الـ team leads بيلخّصوا. وده بيوفّر انتباه الـ CEO، وهو نفس السبب إن تفاصيل مهمة بتضيع في الطريق لفوق.'),
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('The design challenge', 'التحدي في التصميم'),
      body: t('**Where does decomposition happen, and how much context crosses each boundary?** Too little, and the API agent builds the wrong thing. Too much, and you lose the reason for splitting. A wrong split near the top is repeated by everyone below it: **errors amplify**.', '**التقسيم بيحصل فين، وقد إيه context بيعدّي عند كل حد؟** لو قليل، الـ API agent هيبني حاجة غلط. ولو كتير، ضاع سبب التقسيم. والتقسيم الغلط اللي فوق بيتكرر عند كل اللي تحته: **الأخطاء بتكبر**.'),
    },
    {
      kind: 'table',
      caption: t('Hierarchical card', 'كارت الـ Hierarchical'),
      headers: ['Aspect', 'Answer'],
      rows: [
        [t('**Task**'), t('Split again at each level.', 'بيتقسم تاني في كل مستوى.')],
        [t('**Control**'), t('Nested supervisors.', 'supervisors جوّه بعض.')],
        [t('**Comms**'), t('A tree: parent–child only.', 'شجرة: parent–child بس.')],
      ],
    },

    part(t('3 · Pipeline / DAG', '3 · الـ Pipeline / DAG')),
    {
      kind: 'definition',
      term: 'Agent pipeline / DAG',
      definition: t('Fixed stages with a typed contract at each boundary. The order itself is the control.', 'مراحل ثابتة وعند كل حد فيه typed contract. والترتيب نفسه هو الـ control.'),
      detail: t('DAG = directed acyclic graph: stages may branch and join, but never loop back.', 'الـ DAG = directed acyclic graph: المراحل ممكن تتفرّع وتتجمع، بس مبترجعش لورا.'),
    },
    {
      kind: 'diagram',
      id: 'w8-pipeline',
      title: t('Invoice processing, with one way back', 'معالجة الفواتير، ومعاها طريق رجوع واحد'),
      caption: t('It is the Pipe-and-Filter style from Week 5, with agents as the filters.', 'ده هو الـ Pipe-and-Filter style بتاع الأسبوع الخامس، والـ filters هنا agents.'),
    },
    {
      kind: 'versus',
      left: { title: 'Strength', icon: 'up', tone: 'teal' },
      right: { title: 'Weakness', icon: 'down', tone: 'rose' },
      rows: [
        { aspect: 'Errors', left: t('**Cheapest topology to debug:** an error localizes to one stage.', '**أرخص topology في الـ debugging:** الغلط بيتحدد في مرحلة واحدة.'), right: t('An early mistake **propagates** through all later stages.', 'الغلطة البدري **بتنتقل** لكل المراحل اللي بعدها.') },
        { aspect: 'Direction', left: t('Simple, one-way flow.', 'اتجاه واحد بسيط.'), right: t('**No path backwards:** stage four cannot ask stage one for a better source.', '**مفيش رجوع:** المرحلة الرابعة متقدرش تطلب من الأولى مصدر أحسن.') },
      ],
      verdict: t('**One retry edge beats one more agent.** Before adding a “checker” agent, let Approve send the document back to OCR.', '**retry edge واحد أحسن من agent زيادة.** قبل ما تزوّد “checker” agent، خلّي Approve ترجّع المستند للـ OCR.'),
    },

    part(t('4 · Market and auction', '4 · الـ Market والـ auction')),
    {
      kind: 'definition',
      term: 'Market / auction',
      definition: t('Tasks are announced, and agents bid for them based on capability, cost and latency. An auctioneer clears the auction.', 'الـ tasks بتتعلن، والـ agents بتقدّم عروض حسب القدرة والتكلفة والـ latency. وفيه auctioneer بيحسم المزاد.'),
      detail: t('It suits **heterogeneous** agents that differ in models, tools, machines, cost and expertise.', 'مناسب لـ agents **مختلفة** في الـ models والـ tools والأجهزة والتكلفة والخبرة.'),
    },
    {
      kind: 'diagram',
      id: 'w8-auction',
      title: t('A GPU job router: cheapest bid under 5 seconds', 'GPU job router: أرخص عرض تحت 5 ثواني'),
      caption: t('The rule has two parts. First the **constraint** (under 5 s) removes the T4, then the **objective** (cheapest) picks the A100.', 'القاعدة جزئين. الأول **الشرط** (تحت 5 ثواني) بيستبعد الـ T4، وبعدين **الهدف** (الأرخص) بيختار الـ A100.'),
    },
    {
      kind: 'table',
      caption: t('Market card', 'كارت الـ Market'),
      headers: ['Aspect', 'Answer'],
      rows: [
        [t('**Task**'), t('Announced, then claimed by bid.', 'بتتعلن، وبعدين حد ياخدها بالمزايدة.')],
        [t('**Control**'), t('The auctioneer clears.', 'الـ auctioneer بيحسم.')],
        [t('**Comms**'), t('Broadcast out, bids back.', 'broadcast رايح، وعروض راجعة.')],
        [t('**Strength**'), t('Work lands on the **cheapest capable agent** with no central planner.', 'الشغل بيروح **لأرخص agent قادر** من غير central planner.')],
        [t('**Weakness**'), t('Bids are **self-reported**: an agent can win by overstating what it can do.', 'العروض **كل agent كاتبها عن نفسه**: ممكن يكسب لو بالغ في قدراته.')],
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('“No central planner”, yet centralized?', '“مفيش central planner”، ومع ذلك centralized؟'),
      body: t('Nobody plans who should do what, but **one auctioneer decides who wins**. That single deciding point is why the market is grouped with the centralized shapes.', 'محدش بيخطط مين يعمل إيه، بس **auctioneer واحد بيقرر مين يكسب**. ونقطة القرار الواحدة دي هي السبب إن الـ market محطوط مع الـ centralized.'),
    },
  ],
  keyTerms: [
    { term: 'Supervisor–worker', definition: t('One agent plans, delegates and integrates; workers see only their subtask. Star communication.', 'agent واحد بيخطط ويوزّع ويجمّع؛ والـ workers شايفين الـ subtask بس. والتواصل star.') },
    { term: 'Hierarchical agents', definition: t('Supervisor–worker applied recursively; messages travel parent–child only.', 'الـ supervisor–worker بالـ recursion؛ والرسايل parent–child بس.') },
    { term: 'Agent pipeline / DAG', definition: t('Fixed stages with typed contracts; the order is the control. Cheapest to debug.', 'مراحل ثابتة بعقود typed؛ والترتيب هو الـ control. أرخص حاجة في الـ debugging.') },
    { term: 'Typed contract', definition: t('The agreed structure of the data passed between two stages, so a bad output is caught at the boundary.', 'الشكل المتفق عليه للداتا بين مرحلتين، فالناتج الغلط بيتمسك عند الحد.') },
    { term: 'Retry edge', definition: t('One arrow back to an earlier stage; often better than adding another agent.', 'سهم واحد راجع لمرحلة قبلها؛ وغالبًا أحسن من إضافة agent.') },
    { term: 'Market / auction', definition: t('Agents bid on announced tasks by capability, cost and latency; an auctioneer picks the winner.', 'الـ agents بتزايد على tasks معلنة حسب القدرة والتكلفة والـ latency؛ والـ auctioneer بيختار.') },
    { term: 'Self-reported bid', definition: t('A bid written by the bidder about itself, so it may be exaggerated. The weak point of markets.', 'عرض الـ agent كاتبه عن نفسه، فممكن يبالغ. ودي نقطة ضعف الـ market.') },
  ],
  recap: [
    t('Supervisor–worker: best for independent parallel subtasks; the supervisor’s context is the bottleneck.', 'الـ supervisor–worker: الأحسن للـ subtasks المستقلة؛ والـ context بتاع الـ supervisor هو الـ bottleneck.'),
    t('Hierarchical: recursive supervisors; decide how much context crosses each boundary; errors amplify.', 'الـ hierarchical: supervisors جوّه بعض؛ قرر قد إيه context بيعدّي؛ والأخطاء بتكبر.'),
    t('Pipeline: typed contracts, easy to debug, no path back. One retry edge beats one more agent.', 'الـ pipeline: عقود typed وdebugging سهل ومفيش رجوع. retry edge واحد أحسن من agent زيادة.'),
    t('Market: the cheapest capable bid wins; bids are self-reported and can be overstated.', 'الـ market: أرخص عرض قادر بيكسب؛ والعروض كل واحد كاتبها عن نفسه وممكن يبالغ.'),
    t('GPU example: T4 is cheapest but misses 5 s, so the A100 wins over the H100.', 'مثال الـ GPU: الـ T4 أرخص بس مش بيلحق 5 ثواني، فالـ A100 بيكسب الـ H100.'),
  ],
}
