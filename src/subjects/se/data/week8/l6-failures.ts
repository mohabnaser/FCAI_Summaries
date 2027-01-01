import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** PDF pages 23–26: the lost reply, six distributed-systems problems, running many agents, black-box LLM problems. */
export const failures: Lesson = {
  id: 'w8-failures',
  weekId: 'week-8',
  order: 6,
  title: 'What Goes Wrong: Distributed Systems with Black Boxes Inside',
  shortTitle: 'What goes wrong',
  slides: [23, 24, 25, 26],
  minutes: 14,
  tldr: t(
    'Agent A asks B to buy 8 GPU instances and gets a timeout. **Did B do it?** A cannot know, and a blind retry may buy twice. The defences are an **idempotency key** on the `task_id` and a **compensation** path. Multi-agent systems inherit every classic distributed-systems problem, add **scheduling with no predetermined flow**, and then add problems that come from LLMs: lost information, polluted context, stale facts, conflicting beliefs, lost ownership and endless loops.',
    'الـ Agent A طلب من B يشتري 8 GPU instances وجاله timeout. **هل B نفّذ؟** الـ A مش هيعرف، وإعادة المحاولة على عمياني ممكن تشتري مرتين. والحماية هي **idempotency key** على الـ `task_id` ومسار **compensation**. الـ multi-agent systems بتورث كل مشاكل الـ distributed systems، وبتزوّد **scheduling من غير flow معروف**، وبعدين مشاكل جاية من الـ LLMs: معلومات بتضيع، وcontext ملوّث، ومعلومات قديمة، وقناعات متعارضة، وملكية ضايعة، وloops مبتخلصش.',
  ),
  blocks: [
    part(t('“Purchase 8 GPU instances” … timeout', '“اشتري 8 GPU instances” … timeout')),
    {
      kind: 'diagram',
      id: 'w8-lost-reply',
      title: t('Did B execute the action?', 'هل B نفّذ؟'),
      caption: t('Three different failures, and one identical symptom for A.', 'تلات أعطال مختلفة، والـ A شايف نفس العَرَض.'),
    },
    {
      kind: 'asks',
      title: t('The questions A must already have answers to', 'أسئلة الـ A لازم يبقى عنده إجابتها من قبل'),
      items: [
        { q: 'Retry, or give up?', a: t('Retry only if repeating is harmless. Reading a file is. Buying is not, unless you make it so.', 'عيد المحاولة بس لو التكرار ملوش ضرر. قراية ملف ماشي. الشرا لأ، إلا لو انت خلّيته كده.') },
        { q: 'At-most-once or at-least-once?', a: t('**At-most-once** never retries: it may do nothing. **At-least-once** retries until acknowledged: it may do it twice.', '**At-most-once** مبيعيدش: ممكن متحصلش خالص. و**At-least-once** بيعيد لحد ما ييجي ACK: ممكن تحصل مرتين.') },
        { q: 'Is exactly-once even available here?', a: t('Not from the network alone. You get its **effect** with at-least-once delivery plus an idempotent receiver.', 'مش من الشبكة لوحدها. بتوصل لنفس **الأثر** بـ at-least-once ومعاه receiver يكون idempotent.') },
        { q: 'What makes a retry safe?', a: t('An **idempotency key** on the `task_id`. B remembers the keys it has handled, and answers a repeat with the saved result instead of buying again.', '**idempotency key** على الـ `task_id`. الـ B فاكر الـ keys اللي نفّذها، وبيرد على التكرار بالنتيجة المحفوظة بدل ما يشتري تاني.') },
        { q: 'And if it did happen twice?', a: t('A **compensation / rollback path**: cancel the extra order, in the same spirit as undo in the Command pattern.', '**مسار compensation / rollback**: الغي الأوردر الزيادة، بنفس فكرة الـ undo في الـ Command pattern.') },
        { q: 'Who pays for a double purchase?', a: t('This is a design question, not a joke. Decide the **owner** and a **spending limit** before giving an agent a credit card.', 'ده سؤال تصميم مش هزار. حدد **المسؤول** و**حد للصرف** قبل ما تدّي agent كريدت كارد.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('You have met this before', 'قابلت ده قبل كده'),
      body: t('In Week 6, “a play counts once” used the same trick: at-least-once delivery, and an idempotent consumer that removes duplicates by `eventId`.', 'في الأسبوع السادس، “التشغيلة تتحسب مرة واحدة” استخدمت نفس الحيلة: at-least-once delivery، وidempotent consumer بيشيل التكرار بالـ `eventId`.'),
    },

    part(t('The problems every distributed system has', 'مشاكل أي distributed system')),
    {
      kind: 'cards',
      title: t('Six inherited problems', 'ست مشاكل موروثة'),
      columns: 3,
      items: [
        { icon: 'network', title: 'Unreliable network', tone: 'blue', body: t('Packets are delayed, dropped, **reordered or duplicated**.', 'الـ packets بتتأخر أو تضيع أو **تتلخبط في الترتيب أو تتكرر**.') },
        { icon: 'clock', title: 'No global clock', tone: 'teal', body: t('Clocks on different machines **disagree**, so “who was first?” has no easy answer.', 'الساعات على الأجهزة **مختلفة**، فسؤال “مين الأول؟” ملوش إجابة سهلة.') },
        { icon: 'dice', title: 'Concurrency and non-determinism', tone: 'amber', body: t('Many machines modify state **simultaneously**.', 'أجهزة كتير بتغيّر الـ state **في نفس الوقت**.') },
        { icon: 'skull', title: 'Partial failure', tone: 'rose', body: t('You cannot tell a **slow** agent from a **dead** one.', 'مش هتعرف تفرّق بين agent **بطيء** وagent **واقع**.') },
        { icon: 'scale', title: 'Consistency among replicas', tone: 'violet', body: t('A trade-off between consistency, availability, partition tolerance and latency.', 'trade-off بين الـ consistency والـ availability والـ partition tolerance والـ latency.') },
        { icon: 'search', title: 'Debugging and observability', tone: 'lime', body: t('Many requests, and logs spread over machines with **clock drift**.', 'طلبات كتير، وlogs متوزّعة على أجهزة و**ساعاتها مش مظبوطة**.') },
      ],
    },
    {
      kind: 'memorize',
      label: 'Key message',
      text: 'Multi-agent systems inherit the common distributed systems problems.',
    },

    part(t('More trouble: nobody knows the request flow', 'مشكلة كمان: محدش عارف مسار الطلب')),
    {
      kind: 'table',
      caption: t('Three things the system must manage for many agents', 'تلات حاجات السيستم لازم يديرها لـ agents كتير'),
      headers: ['Concern', 'The question'],
      rows: [
        [t('**Scheduling**'), t('Who runs next, and for how long?', 'مين يشتغل بعد كده، ولقد إيه؟')],
        [t('**Resource allocation**'), t('Who gets the models, the CPU and other shared resources?', 'مين ياخد الـ models والـ CPU والموارد المشتركة؟')],
        [t('**State management**'), t('Checkpoints, memory, provenance and versioning.', 'checkpoints وmemory وprovenance وversioning.')],
      ],
    },
    {
      kind: 'versus',
      title: t('Why ordinary capacity planning fails', 'ليه حسابات الـ capacity العادية مش بتنفع'),
      left: { title: 'A normal web request', icon: 'route', tone: 'teal' },
      right: { title: 'An agent request', icon: 'dice', tone: 'rose' },
      rows: [
        { aspect: 'Path', left: t('Known: gateway → service → database.', 'معروف: gateway ← service ← database.'), right: t('**No predetermined request flow**: the model decides at each step.', '**مفيش flow محدد**: الـ model بيقرر في كل خطوة.') },
        { aspect: 'Planning', left: t('You can measure an average and plan for it.', 'تقيس المتوسط وتخطط على أساسه.'), right: t('The system cannot know **who** needs to run, for **how long**, or **how many resources** each agent will consume.', 'السيستم مش عارف **مين** هيشتغل، ولا **قد إيه**، ولا كل agent هياخد **موارد قد إيه**.') },
      ],
      verdict: t('So set limits instead of forecasts: a maximum number of steps, a time budget and a token budget per task.', 'فحط حدود بدل التوقعات: أقصى عدد خطوات، وميزانية وقت، وميزانية tokens لكل task.'),
    },

    part(t('Harder still: the parts are black-box LLMs', 'أصعب كمان: الأجزاء LLMs زي الصندوق الأسود')),
    {
      kind: 'table',
      caption: t('Four context problems', 'أربع مشاكل في الـ context'),
      headers: ['Problem', 'What it looks like', 'A first defence'],
      rows: [
        [t('**Information loss**'), t('Summaries drop what the worker knew.', 'الملخصات بتضيّع اللي الـ worker كان عارفه.'), t('Pass a link to the full artifact with the summary.', 'ابعت لينك الـ artifact الكامل مع الملخص.')],
        [t('**Context pollution**'), t('What matters gets buried.', 'المهم بيتدفن وسط الزحمة.'), t('Send only what the subtask needs.', 'ابعت بس اللي الـ subtask محتاجه.')],
        [t('**Stale information**'), t('B still acts on X=3 after X became 5.', 'الـ B لسه شغّال على X=3 بعد ما X بقت 5.'), t('Version the facts, and re-read before acting.', 'اعمل version للمعلومات، واقراها تاني قبل ما تنفّذ.')],
        [t('**Conflicting beliefs**'), t('A says “safe”, B says “vulnerable”.', 'الـ A بيقول “آمن” والـ B بيقول “فيه ثغرة”.'), t('Require evidence, and name who decides.', 'اطلب evidence، وحدد مين بيحسم.')],
      ],
    },
    {
      kind: 'table',
      caption: t('Three coordination problems', 'تلات مشاكل في التنسيق'),
      headers: ['Problem', 'What it looks like', 'A first defence'],
      rows: [
        [t('**Observability and failure diagnosis**'), t('“Why did it fail?” has no stack trace.', 'سؤال “فشل ليه؟” ملوش stack trace.'), t('Log every message with its `task_id`.', 'سجّل كل رسالة بالـ `task_id` بتاعها.')],
        [t('**Lost ownership**'), t('Each agent thinks another one owns it.', 'كل agent فاكر إن التاني مسؤول.'), t('Exactly one owner per task; `HANDOFF` must be acknowledged.', 'مسؤول واحد بس لكل task؛ والـ `HANDOFF` لازم ييجيله ACK.')],
        [t('**Communication loops**'), t('A asks B, B asks C, C asks A.', 'الـ A يسأل B، والـ B يسأل C، والـ C يسأل A.'), t('A hop limit, and a cycle check on the `task_id`.', 'حد لعدد الـ hops، وcheck على الدواير بالـ `task_id`.')],
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('About the last column', 'بخصوص العمود الأخير'),
      body: t('The lecture names the problems. The “first defence” ideas are ours, to make each problem concrete; they are common engineering practice, not a list to memorize.', 'المحاضرة بتسمّي المشاكل. أما عمود “first defence” فأفكار مننا عشان كل مشكلة تبقى ملموسة؛ وهي ممارسات هندسية معروفة، مش ليستة للحفظ.'),
    },
  ],
  keyTerms: [
    { term: 'Partial failure', definition: t('One part fails while others continue, and a slow part cannot be told from a dead one.', 'جزء بيقع والباقي شغّال، ومش هتعرف تفرّق بين البطيء والواقع.') },
    { term: 'At-most-once', definition: t('Never retry. The action happens zero or one time.', 'من غير إعادة. الفعل بيحصل صفر أو مرة.') },
    { term: 'At-least-once', definition: t('Retry until acknowledged. The action happens one or more times.', 'عيد لحد ما ييجي ACK. الفعل بيحصل مرة أو أكتر.') },
    { term: 'Idempotency key', definition: t('An identifier (such as task_id) that lets the receiver recognise a repeat and not perform it again.', 'رقم مميز (زي task_id) بيخلّي المستلم يعرف إن ده تكرار ومينفّذوش تاني.') },
    { term: 'Compensation', definition: t('An action that reverses the effect of one already done, such as cancelling a duplicate order.', 'فعل بيعكس أثر فعل حصل خلاص، زي إلغاء أوردر متكرر.') },
    { term: 'Context pollution', definition: t('So much irrelevant text in the context that what matters is buried.', 'كلام كتير ملوش لازمة في الـ context لدرجة إن المهم بيتدفن.') },
    { term: 'Lost ownership', definition: t('A task nobody works on, because each agent thinks another owns it.', 'task محدش شغّال عليها عشان كل agent فاكر إن التاني مسؤول.') },
    { term: 'No predetermined request flow', definition: t('The system cannot know who will run, for how long, or with how many resources.', 'السيستم مش عارف مين هيشتغل، ولقد إيه، وبموارد قد إيه.') },
  ],
  recap: [
    t('A timeout does not tell you whether the action happened: lost request, crash and lost reply look the same.', 'الـ timeout مش بيقولك الفعل حصل ولا لأ: طلب ضايع وcrash ورد ضايع شكلهم واحد.'),
    t('Safe retries need an idempotency key on task_id, and a compensation path for what slips through.', 'إعادة المحاولة بأمان محتاجة idempotency key على الـ task_id، ومسار compensation للي يفلت.'),
    t('Six inherited problems: network, clocks, concurrency, partial failure, consistency, observability.', 'ست مشاكل موروثة: الشبكة، والساعات، والـ concurrency، والـ partial failure، والـ consistency، والـ observability.'),
    t('Running many agents adds scheduling, resource allocation and state management, with no predetermined flow.', 'تشغيل agents كتير بيزوّد scheduling وresource allocation وstate management، ومن غير flow معروف.'),
    t('LLM context problems: information loss, pollution, stale information, conflicting beliefs.', 'مشاكل الـ context مع الـ LLM: information loss وpollution وstale information وconflicting beliefs.'),
    t('Coordination problems: failure diagnosis, lost ownership, communication loops.', 'مشاكل التنسيق: تشخيص الأعطال وlost ownership وcommunication loops.'),
  ],
}
