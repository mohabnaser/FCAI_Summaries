import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** PDF pages 13–15: dynamic topology, real systems are hybrids, the table of eight architectures. */
export const hybrid: Lesson = {
  id: 'w8-hybrid',
  weekId: 'week-8',
  order: 4,
  title: 'Dynamic and Hybrid Systems, and All Eight Compared',
  shortTitle: 'Hybrids & comparison',
  slides: [13, 14, 15],
  minutes: 12,
  tldr: t(
    'In a **dynamic topology**, agents are added, removed or rewired **while the task is running**, so capacity follows difficulty, and failures become hard to reproduce. **Real systems are hybrids**: a hierarchy on top, a DAG of tasks in the middle, shared memory underneath, and a loop back to re-plan. One table compares all eight shapes by core idea, best use and weakness.',
    'في الـ **dynamic topology**، الـ agents بتتضاف وتتشال وتتوصّل من جديد **والـ task شغّالة**، فالإمكانيات بتمشي مع الصعوبة، بس الأخطاء بيبقى صعب تكررها. و**الأنظمة الحقيقية hybrids**: hierarchy فوق، وDAG من tasks في النص، وshared memory تحت، وloop راجعة لإعادة التخطيط. وجدول واحد بيقارن التمن أشكال بالفكرة والاستخدام الأنسب ونقطة الضعف.',
  ),
  blocks: [
    part(t('Dynamic topology', 'الـ Dynamic topology')),
    {
      kind: 'definition',
      term: 'Dynamic topology',
      definition: t('Agents are added, removed or rewired while the task is running.', 'الـ agents بتتضاف أو تتشال أو تتوصّل من جديد والـ task شغّالة.'),
      detail: t('**Task:** re-split as the work gets hard · **Control:** shifts as agents join · **Comms:** dynamic at runtime.', '**Task:** بيتقسم تاني لما الشغل يصعب · **Control:** بيتغير مع دخول agents · **Comms:** بيتحدد وقت التشغيل.'),
    },
    {
      kind: 'diagram',
      id: 'w8-dynamic',
      title: t('A support bot that calls for help only when it needs it', 'support bot بيطلب مساعدة لما يحتاجها بس'),
    },
    {
      kind: 'versus',
      left: { title: 'Strength', icon: 'up', tone: 'teal' },
      right: { title: 'Weakness', icon: 'down', tone: 'rose' },
      rows: [
        { aspect: 'Cost', left: t('Capacity **scales with difficulty**; simple tickets stay cheap.', 'الإمكانيات **بتكبر مع الصعوبة**؛ والـ tickets البسيطة بتفضل رخيصة.'), right: t('The cost of one ticket is hard to predict.', 'صعب تتوقع تكلفة الـ ticket الواحدة.') },
        { aspect: 'Debugging', left: t('The team fits the problem.', 'الفريق على قد المشكلة.'), right: t('**Every run takes a different shape**, so failures are hard to reproduce.', '**كل run ليها شكل مختلف**، فصعب تكرر الغلط.') },
      ],
      verdict: t('If you choose it, **log the shape of every run**: who joined, when and why. Without that, there is nothing to replay.', 'لو اخترته، **سجّل شكل كل run**: مين دخل، وإمتى، وليه. من غير كده مفيش حاجة تعيد تشغيلها.'),
    },

    part(t('Real systems are hybrids', 'الأنظمة الحقيقية hybrids')),
    {
      kind: 'diagram',
      id: 'w8-hybrid',
      title: t('Hierarchy + pipeline + shared memory', 'hierarchy + pipeline + shared memory'),
      caption: t('Each architecture is used for the part it does well, like the heterogeneous architecture of Streamify in Week 6.', 'كل architecture مستخدمة في الجزء اللي شاطرة فيه، زي الـ heterogeneous architecture بتاعة Streamify في الأسبوع السادس.'),
    },
    {
      kind: 'flow',
      title: t('One feature going through it', 'feature واحدة ماشية فيه'),
      steps: [
        { icon: 'crown', label: 'Supervisor', detail: t('Accepts the goal and owns the outcome.', 'بيستلم الهدف ومسؤول عن النتيجة.') },
        { icon: 'map', label: 'Planner agent', detail: t('Turns the goal into tasks.', 'بيحوّل الهدف لـ tasks.') },
        { icon: 'branch', label: 'Dynamic task DAG', detail: t('Records what depends on what; grows as new work is found.', 'بيسجّل إيه معتمد على إيه؛ وبيكبر لما يظهر شغل جديد.') },
        { icon: 'users', label: 'Coder, Researcher, Tester', detail: t('Run the tasks that are ready, in parallel.', 'بيشتغلوا على الـ tasks الجاهزة بالتوازي.') },
        { icon: 'commit', label: 'Shared Git', detail: t('The blackboard: work meets here, not in messages.', 'الـ blackboard: الشغل بيتقابل هنا مش في الرسايل.') },
        { icon: 'search', label: 'Reviewer', detail: t('Accepts the work, or sends it back to **re-plan**.', 'بيقبل الشغل، أو يرجّعه لـ **re-plan**.') },
      ],
    },

    part(t('The eight on one page', 'التمنية في صفحة واحدة')),
    {
      kind: 'table',
      caption: t('Eight architectures compared', 'مقارنة التمن architectures'),
      headers: ['Category', 'Architecture', 'Core idea', 'Best for', 'Weakness'],
      rows: [
        [t('Centralized'), t('**Supervisor–worker**'), t('One planner, many workers', 'planner واحد وworkers كتير'), t('Separable subtasks', 'subtasks بتتفصل عن بعض'), t('Planner bottleneck', 'الـ planner بيبقى bottleneck')],
        [t('Centralized'), t('**Hierarchical**'), t('Supervisors of supervisors', 'supervisors على supervisors'), t('Recursive splits', 'تقسيم جوّه تقسيم'), t('Errors amplify', 'الأخطاء بتكبر')],
        [t('Centralized'), t('**Pipeline / DAG**'), t('Each stage feeds the next', 'كل مرحلة بتغذّي اللي بعدها'), t('Clear ordered stages', 'مراحل واضحة ومترتبة'), t('Errors propagate', 'الأخطاء بتنتقل')],
        [t('Centralized'), t('**Market / auction**'), t('Agents bid for tasks', 'الـ agents بتزايد على الـ tasks'), t('Dynamic allocation', 'توزيع ديناميكي'), t('Bad bids', 'عروض غير صادقة')],
        [t('Decentralized'), t('**Blackboard**'), t('Shared workspace', 'workspace مشترك'), t('One shared artifact', 'ناتج واحد مشترك'), t('Stale state', 'حالة قديمة')],
        [t('Decentralized'), t('**Committee / debate**'), t('Answer, then reconcile', 'جاوبوا وبعدين اتفقوا'), t('Judgment calls', 'قرارات محتاجة تقدير'), t('Groupthink')],
        [t('Decentralized'), t('**Swarm**'), t('Direct talk, no controller', 'كلام مباشر من غير controller'), t('Local negotiation', 'تفاوض محلي'), t('O(n²) messages', 'رسايل O(n²)')],
        [t('Hybrid'), t('**Dynamic topology**'), t('Rewires as work proceeds', 'بيعيد التوصيل والشغل ماشي'), t('Unknown structure', 'شغل شكله مش معروف'), t('Hard to debug', 'صعب في الـ debugging')],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Amplify or propagate?', 'amplify ولا propagate؟'),
      body: t('Both tables say “errors”, with different verbs. In a **hierarchy** one bad decision at the top fans out to **many** agents (amplify). In a **pipeline** one bad output travels along **one line** to the end (propagate).', 'الاتنين “أخطاء” بس بفعلين مختلفين. في الـ **hierarchy** قرار غلط واحد فوق بيتوزّع على agents **كتير** (amplify). وفي الـ **pipeline** ناتج غلط واحد بيمشي في **خط واحد** للآخر (propagate).'),
    },
    {
      kind: 'practice',
      stage: 'Apply it',
      title: 'Pick a shape for four systems',
      task: t('Name the best-fitting architecture and its main risk. **(a)** Translate 200 independent product pages. **(b)** Decide whether a loan application looks fraudulent. **(c)** Scan → extract → validate → file medical forms. **(d)** Several agents improving one codebase overnight, where agents come and go.', 'اختار الـ architecture الأنسب وأهم خطر فيها. **(a)** ترجمة 200 صفحة منتج مستقلة. **(b)** تقرير هل طلب قرض شكله احتيال. **(c)** Scan ← extract ← validate ← file لاستمارات طبية. **(d)** كذا agent بيحسّنوا codebase واحد طول الليل، وبيدخلوا ويخرجوا.'),
      hints: [t('Look for the words in the “Best for” column: separable, judgment, ordered stages, one shared artifact.', 'دوّر على كلمات عمود “Best for”: separable، judgment، ordered stages، one shared artifact.')],
      answer: [
        {
          kind: 'table',
          headers: ['System', 'Shape', 'Main risk, and what to do'],
          rows: [
            [t('(a) 200 pages'), t('**Supervisor–worker**'), t('The supervisor re-reads every page. Let workers write files and report only a status.', 'الـ supervisor بيقرا كل صفحة تاني. خلّي الـ workers يكتبوا ملفات ويبلّغوا status بس.')],
            [t('(b) Fraud decision'), t('**Committee**'), t('Groupthink. Use different models or evidence, and collect the answers before any discussion.', 'groupthink. استخدم models أو أدلة مختلفة، واجمع الإجابات قبل أي نقاش.')],
            [t('(c) Medical forms'), t('**Pipeline**'), t('A scan error travels to the end. Use typed contracts and one retry edge from validate to scan.', 'غلطة الـ scan بتمشي للآخر. استخدم typed contracts وretry edge من validate لـ scan.')],
            [t('(d) One codebase'), t('**Blackboard** (Git)'), t('Stale state and conflicting edits. Use branches, small commits and tests before merging.', 'حالة قديمة وتعديلات متعارضة. استخدم branches وcommits صغيرة وtests قبل الـ merge.')],
          ],
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'Dynamic topology', definition: t('Agents are added, removed or rewired during the run; capacity scales with difficulty.', 'الـ agents بتتضاف أو تتشال أو تتوصّل من جديد أثناء التشغيل؛ والإمكانيات بتكبر مع الصعوبة.') },
    { term: 'Hybrid architecture', definition: t('A system that combines several shapes, such as hierarchy, pipeline and shared memory.', 'سيستم بيجمع كذا شكل، زي hierarchy وpipeline وshared memory.') },
    { term: 'Dynamic task DAG', definition: t('A graph of tasks and dependencies that changes as new work is discovered.', 'رسمة tasks واعتماديات بتتغير لما يظهر شغل جديد.') },
    { term: 'Re-planning', definition: t('Sending reviewed work back to the planner when the plan no longer fits.', 'ترجيع الشغل للـ planner بعد المراجعة لما الخطة متبقاش مناسبة.') },
    { term: 'Centralized vs decentralized', definition: t('Centralized: one place decides (supervisor, order, auctioneer). Decentralized: no central planner.', 'Centralized: مكان واحد بيقرر (supervisor أو الترتيب أو auctioneer). Decentralized: مفيش central planner.') },
  ],
  recap: [
    t('Dynamic topology: simple work stays cheap, but every run has a different shape and is hard to reproduce.', 'الـ dynamic topology: الشغل البسيط رخيص، بس كل run ليها شكل مختلف وصعب تكررها.'),
    t('Real systems are hybrids: supervisor → planner → task DAG → workers → shared Git → reviewer → re-plan.', 'الأنظمة الحقيقية hybrids: supervisor ← planner ← task DAG ← workers ← shared Git ← reviewer ← re-plan.'),
    t('Centralized: supervisor–worker, hierarchical, pipeline, market. Decentralized: blackboard, committee, swarm. Hybrid: dynamic.', 'الـ Centralized: supervisor–worker وhierarchical وpipeline وmarket. والـ Decentralized: blackboard وcommittee وswarm. والـ Hybrid: dynamic.'),
    t('Weaknesses in order: bottleneck, amplify, propagate, bad bids, stale state, groupthink, O(n²), hard to debug.', 'نقاط الضعف بالترتيب: bottleneck وamplify وpropagate وbad bids وstale state وgroupthink وO(n²) وhard to debug.'),
  ],
}
