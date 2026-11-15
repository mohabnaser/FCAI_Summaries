import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Training case 2 — assignment option (b): a collaborative document editor, worked through the four stages. */
export const docs: Lesson = {
  id: 'w6-case-docs',
  weekId: 'week-6',
  order: 11,
  title: 'Collaborative Document Editor: Many Cursors, One Document',
  shortTitle: 'Collaborative editor',
  slides: [],
  track: 'training',
  minutes: 35,
  tldr: t(
    '**CoWrite** is a Google Docs-style editor: many people type in the same document at once, offline edits must merge, and every change is kept as history. The answer: **Client-Server with server push** and **one authoritative session per document** (ordering operations with OT), an **event-sourced operation log**, **Messaging** to feed search, export and notifications as **Pipe-and-Filter** pipelines, and **Layered** code inside the editor. Pure P2P is rejected.',
    '**CoWrite** محرر زي Google Docs: ناس كتير بتكتب في نفس الـ document في نفس الوقت، والتعديلات اللي اتعملت offline لازم تتدمج، وكل تغيير بيتحفظ كـ history. والحل: **Client-Server مع server push** و**session واحدة صاحبة القرار لكل document** (بترتب الـ operations بـ OT)، و**operation log بـ event sourcing**، و**Messaging** بيغذّي البحث والـ export والـ notifications كـ pipelines **Pipe-and-Filter**، وكود **Layered** جوّه المحرر. والـ P2P الصافي مرفوض.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'This is take-home option **(b), a collaborative document editor**, worked as a full model answer with the four stages. Try the assignment alone first. The interesting part here is that the hot path is **writing shared, mutable state** — the opposite of Streamify’s immutable audio.',
        'دي الـ option **(b) بتاعة الـ assignment، محرر documents تشاركي**، محلولة كـ model answer كامل بالأربع مراحل. جرّب الـ assignment لوحدك الأول. والحتة الحلوة هنا إن المسار السخن هو **كتابة state مشترك وبيتغير** — عكس الصوت الثابت في Streamify.',
      ),
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('How to use this case', 'تستخدم الـ case دي إزاي'),
      body: t(
        'Each **Your turn** card is one step. Write your answer first, use a hint only when stuck, then reveal and compare. Judge your answer by its reasons: which requirement does each choice serve, and what does it cost?',
        'كل كارت **Your turn** خطوة. اكتب إجابتك الأول، واستخدم hint بس لو وقفت، وبعدين اكشف وقارن. احكم على إجابتك بأسبابها: كل اختيار بيخدم أنهي متطلب، وتمنه إيه؟',
      ),
    },

    part(t('The brief', 'المعطيات')),
    {
      kind: 'cards',
      title: t('What you are given', 'اللي معاك'),
      columns: 3,
      items: [
        { icon: 'notebook', title: 'The product', tone: 'blue', body: t('Rich-text documents in the browser and on phones. Several people edit at once and see each other’s **cursors**; comments, suggestions, sharing links and full **version history**.', 'Documents فيها تنسيق على الـ browser والموبايل. كذا حد بيعدّل في نفس الوقت وبيشوفوا **الـ cursors** بتاعة بعض؛ وفيه comments وsuggestions ولينكات مشاركة و**version history** كامل.') },
        { icon: 'users', title: 'Scale', tone: 'teal', tag: 'GIVEN', body: t('**30 M daily users** · **2 B documents**, average 50 KB · peak **3 M documents open for editing**, 1.5 editors each on average.', '**30 مليون مستخدم في اليوم** · **2 مليار document**، متوسط 50 KB · وقت الذروة **3 مليون document مفتوحين للتعديل**، و1.5 محرر لكل واحد في المتوسط.') },
        { icon: 'activity', title: 'Typing rate', tone: 'violet', tag: 'GIVEN', body: t('A connected editor produces **0.5 operations/s** on average (many are reading). An operation is about **100 bytes**. Average rate over the day ≈ **0.8 M ops/s**.', 'المحرر المتوصل بيعمل **0.5 operation في الثانية** في المتوسط (ناس كتير بتقرا). والـ operation حوالي **100 byte**. والمتوسط على اليوم ≈ **0.8 مليون op/ثانية**.') },
        { icon: 'timer', title: 'Product promise', tone: 'amber', body: t('"Type and your co-author sees it almost instantly. Never lose a word, even offline."', '"اكتب وشريكك يشوفه تقريبًا في نفس اللحظة. ومتضيّعش ولا كلمة، حتى لو offline."') },
        { icon: 'lock', title: 'Enterprise', tone: 'rose', body: t('Companies need **access revocation**, audit logs, legal hold and data kept in their region (e.g. EU).', 'الشركات محتاجة **سحب الصلاحيات**، و audit logs، و legal hold، والداتا تفضل في منطقتها (زي الـ EU).') },
        { icon: 'package', title: 'Formats', tone: 'lime', body: t('Import and export .docx and PDF; full-text search across a user’s documents.', 'Import و export لـ .docx و PDF؛ وبحث في النص الكامل في كل documents المستخدم.') },
      ],
    },

    part(t('Stage 1 · Requirements', 'المرحلة 1 · المتطلبات')),
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Business drivers and stakeholders',
      task: t(
        'Write 4 business drivers and at least 5 stakeholders with their concerns. Find two concerns that conflict.',
        'اكتب 4 business drivers و 5 stakeholders على الأقل ومعاهم اهتماماتهم. ودوّر على اتنين concerns بيتعارضوا.',
      ),
      hints: [t('Think about the person who shares a document and later wants to take access back.', 'فكّر في الشخص اللي شارك document وبعدين عايز يسحب الصلاحية.')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Driver', 'Why it matters'],
          rows: [
            [t('BD1'), t('Real-time collaboration', 'تعاون لحظي'), t('The reason teams pick CoWrite over emailing files', 'ده السبب إن الفرق تختار CoWrite بدل ما تبعت ملفات على الإيميل')],
            [t('BD2'), t('Never lose work', 'متضيّعش شغل أبدًا'), t('One lost paragraph destroys trust', 'فقرة واحدة ضاعت بتهد الثقة')],
            [t('BD3'), t('Enterprise adoption', 'دخول الشركات'), t('Paid plans need security, audit, residency', 'الخطط المدفوعة محتاجة أمان و audit ومكان للداتا')],
            [t('BD4'), t('Works everywhere', 'يشتغل في كل حتة'), t('Browser, phone, offline on a plane', 'Browser، موبايل، و offline في الطيارة')],
          ],
        },
        {
          kind: 'table',
          headers: ['Stakeholder', 'Primary concerns'],
          rows: [
            [t('Writers / students'), t('Instant typing, no lost edits, offline', 'كتابة فورية، مفيش تعديلات بتضيع، offline')],
            [t('Document owners'), t('Who can see and edit; revoke access', 'مين يشوف ومين يعدّل؛ وسحب الصلاحية')],
            [t('Enterprise IT / legal'), t('Audit, legal hold, EU residency', 'Audit، و legal hold، ومكان الداتا في الـ EU')],
            [t('SRE'), t('Millions of open connections, failover, cost', 'ملايين الـ connections المفتوحة، الـ failover، التكلفة')],
            [t('Feature squads'), t('Add export formats or smart features without touching the editing core', 'يزوّدوا صيغ export أو features ذكية من غير ما يلمسوا قلب التحرير')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('Conflicts', 'التعارضات'),
          body: t(
            'Writers want to **edit offline for hours**; owners want **revocation to take effect at once** — an offline user cannot be told. Writers want **every keystroke shown instantly**; SRE wants **fewer messages** (batching).',
            'الكتّاب عايزين **يعدّلوا offline لساعات**؛ والملّاك عايزين **سحب الصلاحية يتنفذ فورًا** — وانت مش هتقدر تبلّغ واحد offline. والكتّاب عايزين **كل حرف يظهر في ساعتها**؛ والـ SRE عايزين **رسايل أقل** (batching).',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Functional requirements (MoSCoW)',
      task: t('Write 8–10 functional requirements with Must / Should / Could.', 'اكتب 8–10 functional requirements بـ Must / Should / Could.'),
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Requirement', 'Priority'],
          rows: [
            [t('FR1'), t('Users create, open and edit rich-text documents', 'المستخدم يعمل ويفتح ويعدّل documents فيها تنسيق'), t('Must')],
            [t('FR2'), t('Several users edit the same document at the same time and see each other’s changes', 'كذا مستخدم يعدّلوا نفس الـ document في نفس الوقت ويشوفوا تغييرات بعض'), t('Must')],
            [t('FR3'), t('Users see collaborators’ cursors and selections (presence)', 'المستخدم يشوف الـ cursors والتحديد بتوع اللي معاه (presence)'), t('Should')],
            [t('FR4'), t('Owners share by user or link with view / comment / edit roles, and revoke', 'المالك يشارك بالمستخدم أو بلينك بأدوار view / comment / edit، ويسحبها'), t('Must')],
            [t('FR5'), t('Users edit offline; changes merge on reconnect', 'المستخدم يعدّل offline؛ والتغييرات تتدمج لما يرجع'), t('Must')],
            [t('FR6'), t('Users browse and restore any earlier version', 'المستخدم يتصفح ويرجّع أي نسخة قديمة'), t('Must')],
            [t('FR7'), t('Comments, @mentions and suggestions with notifications', 'Comments و @mentions و suggestions ومعاهم notifications'), t('Should')],
            [t('FR8'), t('Full-text search across the user’s documents', 'بحث في النص الكامل في كل documents المستخدم'), t('Should')],
            [t('FR9'), t('Import / export .docx and PDF', 'Import / export لـ .docx و PDF'), t('Should')],
            [t('FR10'), t('Templates and smart suggestions', 'Templates واقتراحات ذكية'), t('Could')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Watch FR2, FR5 and FR6', 'خلّي بالك من FR2 وFR5 وFR6'),
          body: t(
            'FR2 asks for **convergence under concurrency**, FR5 for **merging after a long disconnection**, FR6 for **keeping every change**. Together they point at one idea: store the document as an **ordered log of operations**, not as a file you overwrite.',
            'FR2 بيطلب **إن الكل يوصل لنفس النتيجة مع التزامن**، وFR5 **دمج بعد انقطاع طويل**، وFR6 **الاحتفاظ بكل تغيير**. والتلاتة مع بعض بيشاوروا على فكرة واحدة: خزّن الـ document كـ **log مترتب من الـ operations**، مش كملف بتكتب عليه.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Six-part quality-attribute scenarios',
      task: t(
        'Write at least five six-part scenarios: edit latency, convergence, offline merge, durability and revocation. Give each a measurable response.',
        'اكتب خمس scenarios على الأقل بالست أجزاء: latency التعديل، والـ convergence، ودمج الـ offline، والـ durability، وسحب الصلاحية. وادّي كل واحد response يتقاس.',
      ),
      hints: [
        t('There are two latencies: how fast *your own* typing appears, and how fast *others* see it. They get different numbers.', 'فيه نوعين latency: كتابتك *انت* بتظهر بسرعة قد إيه، و*التانيين* بيشوفوها بسرعة قد إيه. وكل واحد ليه رقم مختلف.'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Quality', 'Scenario (source · stimulus · artifact · environment)', 'Response · measure'],
          rows: [
            [t('QA1'), t('Performance (local)'), t('A writer types a character · editor client · any network, even offline', 'كاتب بيكتب حرف · المحرر · أي شبكة، حتى offline'), t('Shown on own screen ≤ 16 ms (one frame)', 'يظهر على شاشته في ≤ 16 ms (frame واحد)')],
            [t('QA2'), t('Performance (remote)'), t('Same keystroke · collaboration path · normal load, same region', 'نفس الحرف · مسار التعاون · حمل عادي، نفس المنطقة'), t('Visible to co-editors ≤ 200 ms median, ≤ 500 ms p99', 'يظهر للي معاه في ≤ 200 ms median، و ≤ 500 ms p99')],
            [t('QA3'), t('Correctness (convergence)'), t('Two users edit the same sentence concurrently · document state · normal', 'اتنين بيعدّلوا نفس الجملة في نفس الوقت · حالة الـ document · عادي'), t('All copies converge to the same text; 0 lost edits', 'كل النسخ توصل لنفس النص؛ و 0 تعديلات ضايعة')],
            [t('QA4'), t('Reliability (offline)'), t('A user edits offline 2 h, then reconnects · client + sync · flight', 'مستخدم عدّل offline ساعتين وبعدين رجع · الـ client + الـ sync · طيارة'), t('Merged within 10 s of reconnecting; no data loss', 'يتدمج في خلال 10 ثواني من الرجوع؛ من غير فقد داتا')],
            [t('QA5'), t('Durability'), t('Server crashes right after acknowledging an edit · op log · peak', 'السيرفر وقع بعد ما أكّد تعديل على طول · الـ op log · ذروة'), t('Acknowledged edits never lost (RPO = 0)', 'التعديلات المؤكدة عمرها ما تضيع (RPO = 0)')],
            [t('QA6'), t('Security'), t('Owner removes an editor · sharing + live session · editor still connected', 'المالك شال محرر · المشاركة + الـ session المباشرة · المحرر لسه متوصل'), t('Further edits rejected and new content stops flowing ≤ 5 s', 'التعديلات بعد كده تترفض والمحتوى الجديد يبطّل يوصله في ≤ 5 ثواني')],
            [t('QA7'), t('Modifiability'), t('Export squad adds EPUB · export pipeline · normal work', 'فريق الـ export بيضيف EPUB · pipeline الـ export · شغل عادي'), t('No change to the editing core; deployed < 1 day', 'من غير تغيير في قلب التحرير؛ و deploy في أقل من يوم')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('QA1 decides the client design', 'QA1 بيحدد تصميم الـ client'),
          body: t(
            '16 ms is less than one network round trip. So typing **must never wait for the server**: the client applies the edit locally first (optimistic) and syncs in the background. That is the "local cache first" tactic of Streamify, applied to writes.',
            '16 ms أقل من round trip واحد على الشبكة. يبقى الكتابة **عمرها ما تستنى السيرفر**: الـ client بيطبّق التعديل عنده الأول (optimistic) ويعمل sync في الخلفية. ده نفس tactic الـ "local cache first" بتاع Streamify، بس على الكتابة.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Constraints and their consequences',
      task: t('List 4–5 constraints and the architectural consequence of each.', 'اكتب 4–5 constraints والنتيجة على الـ architecture لكل واحد.'),
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Constraint', 'Architectural consequence'],
          rows: [
            [t('C1'), t('Clients run in a web browser (and phones)', 'الـ clients بتشتغل في browser (وموبايلات)'), t('WebSocket for push; peer links (WebRTC) are unreliable behind NAT and firewalls', 'WebSocket للـ push؛ والوصلات بين الأجهزة (WebRTC) مش مضمونة ورا الـ NAT والـ firewalls')],
            [t('C2'), t('Enterprise data residency (EU stays in EU)', 'مكان داتا الشركات (الـ EU تفضل في الـ EU)'), t('Documents homed in a region; session owner lives where the document lives', 'كل document ليه منطقة؛ والـ session owner بيعيش مكان الـ document')],
            [t('C3'), t('Audit and legal hold', 'Audit و legal hold'), t('History cannot be silently deleted → append-only operation log', 'الـ history مينفعش يتمسح في السر ← operation log بيتزود بس')],
            [t('C4'), t('Existing file formats (.docx, PDF)', 'صيغ ملفات موجودة (.docx و PDF)'), t('Conversion as separate, replaceable filters', 'التحويل كـ filters منفصلة وتتبدل')],
            [t('C5'), t('Limited offline storage on devices', 'مساحة offline محدودة على الأجهزة'), t('Cache recent documents only; compact local op buffers', 'خزّن الـ documents الأخيرة بس؛ واضغط الـ op buffers المحلية')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Back-of-the-envelope estimation',
      task: t(
        'Estimate: connected editors at peak, operations per second at peak, ingress bandwidth, operation-log growth per day, total document storage, and servers needed just to hold connections (assume 50 K connections per server). Say what kind of problem each number is.',
        'قدّر: عدد المحررين المتوصلين وقت الذروة، والـ operations في الثانية وقت الذروة، والـ bandwidth الداخل، ونمو الـ operation log في اليوم، والتخزين الكلي للـ documents، وعدد السيرفرات اللي محتاجينها بس عشان نمسك الـ connections (افترض 50 ألف connection لكل سيرفر). وقول كل رقم نوع مشكلة إيه.',
      ),
      hints: [t('The total ops/s is big, but ordering only matters *inside one document*. How many ops/s does one document see?', 'إجمالي الـ ops/s كبير، بس الترتيب مهم *جوّه document واحد* بس. document واحد بيشوف كام op/s؟')],
      answer: [
        {
          kind: 'table',
          headers: ['Quantity', 'Calculation', 'Result'],
          rows: [
            [t('Connected editors (peak)'), t('3 M docs × 1.5'), t('**4.5 M** WebSockets')],
            [t('Operations (peak)'), t('4.5 M × 0.5 ops/s'), t('≈ **2.25 M ops/s**')],
            [t('Ingress (peak)'), t('2.25 M × 100 B = 225 MB/s'), t('≈ **1.8 Gbps**')],
            [t('Op log growth'), t('0.8 M × 86 400 × 100 B'), t('≈ **6.9 TB/day** before compaction')],
            [t('Document storage'), t('2 B × 50 KB'), t('≈ **100 TB** of snapshots')],
            [t('Connection servers'), t('4.5 M ÷ 50 K'), t('≈ **90 servers**, plus headroom')],
            [t('Ops per document'), t('2.25 M ÷ 3 M docs'), t('< **1 op/s** on average')],
          ],
        },
        {
          kind: 'table',
          caption: t('From numbers to decisions', 'من الأرقام للقرارات'),
          headers: ['Number', 'What kind of problem?', 'Architectural response', 'Style'],
          rows: [
            [t('4.5 M open sockets'), t('A **connection-holding and fan-out** problem', 'مشكلة **مسك connections وتوزيع الرسايل**'), t('A dedicated push tier, separate from the logic', 'Tier مخصوص للـ push، منفصل عن الـ logic'), t('Client-Server with server push')],
            [t('< 1 op/s per doc'), t('An **ordering** problem, not a throughput one — tiny per document, but must be in one order', 'مشكلة **ترتيب** مش throughput — صغير لكل document، بس لازم يبقى بترتيب واحد'), t('Partition by document ID; one session owner orders each document', 'التقسيم بالـ document ID؛ و session owner واحد بيرتب كل document'), t('Client-Server (central authority per doc)')],
            [t('6.9 TB/day of ops'), t('A **storage-growth** problem', 'مشكلة **نمو التخزين**'), t('Event-sourced log + periodic snapshots + compaction of old ops', 'Log بـ event sourcing + snapshots كل فترة + ضغط الـ ops القديمة'), t('Event log (Messaging-like)')],
            [t('Search, export, mentions'), t('**Bulk, delay-tolerant** work', 'شغل **كبير ويستحمل التأخير**'), t('Consume change events; run as pipelines', 'استهلك events التغيير؛ وشغّلها كـ pipelines'), t('Messaging + Pipe-and-Filter')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Utility tree: the ASRs',
      task: t('Rate each QA (importance, difficulty) and pick the ASRs.', 'قيّم كل QA (الأهمية، الصعوبة) واختار الـ ASRs.'),
      answer: [
        {
          kind: 'table',
          headers: ['Scenario', 'Importance', 'Difficulty', 'Verdict'],
          rows: [
            [t('QA3 convergence'), t('H'), t('H'), t('**ASR** — the heart of the product', '**ASR** — قلب المنتج')],
            [t('QA2 remote ≤ 200 ms'), t('H'), t('H'), t('**ASR**')],
            [t('QA5 RPO = 0'), t('H'), t('M'), t('**ASR**')],
            [t('QA4 offline merge'), t('H'), t('H'), t('**ASR**')],
            [t('QA6 revocation ≤ 5 s'), t('H'), t('M'), t('**ASR** (enterprise, C2/C3)', '**ASR** (الشركات، C2/C3)')],
            [t('QA1 local ≤ 16 ms'), t('H'), t('L'), t('Known tactic: optimistic local apply', 'Tactic معروف: التطبيق المحلي المتفائل')],
            [t('QA7 export formats'), t('M'), t('L'), t('Shapes decomposition only', 'بيأثر على التقسيم بس')],
          ],
        },
      ],
    },

    part(t('Stage 2 · Decomposition', 'المرحلة 2 · التقسيم')),
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Subsystems and the criterion behind each split',
      task: t(
        'Split CoWrite into 10–12 subsystems with responsibility, dominant QA and the decomposition criterion.',
        'قسّم CoWrite لـ 10–12 subsystem ومعاهم المسؤولية والـ QA الغالب ومعيار التقسيم.',
      ),
      hints: [
        t('Presence (cursors) and edits both travel on the same socket. Do they need the same guarantees?', 'الـ presence (الـ cursors) والتعديلات الاتنين ماشيين على نفس الـ socket. هل محتاجين نفس الضمانات؟'),
        t('Which design decision is most likely to change: OT or CRDT? Hide it.', 'أنهي قرار تصميم أكتر حاجة ممكن تتغير: OT ولا CRDT؟ خبّيه.'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['#', 'Subsystem', 'Responsibility', 'Dominant QA', 'Criterion'],
          rows: [
            [t('S1'), t('Editor client'), t('Local document model, pending-op buffer, offline store', 'موديل الـ document المحلي، buffer للـ ops المستنية، تخزين offline'), t('Latency, offline'), t('Different QA profile', 'QA profile مختلف')],
            [t('S2'), t('Connection tier'), t('WebSocket termination, auth, routing by document ID', 'إنهاء الـ WebSocket، auth، routing بالـ document ID'), t('Scalability'), t('Different QA profile (4.5 M sockets)', 'QA profile مختلف (4.5 مليون socket)')],
            [t('S3'), t('Identity'), t('Accounts, sign-in, organisations', 'الحسابات، الدخول، المؤسسات'), t('Security'), t('Bounded context')],
            [t('S4'), t('Sharing & ACL'), t('Roles, links, revocation', 'الأدوار، اللينكات، سحب الصلاحية'), t('Security'), t('Bounded context')],
            [t('S5'), t('Document session'), t('Orders and transforms ops for one document; one owner at a time', 'بيرتب ويحوّل الـ ops لـ document واحد؛ و owner واحد في الوقت الواحد'), t('Correctness, latency'), t('Information hiding (OT/CRDT algorithm)', 'Information hiding (خوارزمية OT/CRDT)')],
            [t('S6'), t('Op log & snapshots'), t('Durable history, snapshots, compaction', 'History متخزن، snapshots، ضغط'), t('Durability'), t('Data gravity', 'Data gravity')],
            [t('S7'), t('Presence'), t('Cursors and who is here; ephemeral', 'الـ cursors ومين موجود؛ مؤقت'), t('Low latency, loss-tolerant'), t('Different QA profile', 'QA profile مختلف')],
            [t('S8'), t('Docs metadata'), t('Titles, folders, owners', 'العناوين، الفولدرات، الملّاك'), t('Availability'), t('Bounded context')],
            [t('S9'), t('Comments & suggestions'), t('Threads anchored to text ranges', 'Threads مربوطة بأجزاء من النص'), t('Consistency'), t('Rate of change (own squad)', 'معدل التغيير (فريق لوحده)')],
            [t('S10'), t('Event bus'), t('DocChanged, CommentAdded, DocShared topics', 'Topics لـ DocChanged و CommentAdded و DocShared'), t('Decoupling'), t('Different QA profile', 'QA profile مختلف')],
            [t('S11'), t('Search & export pipelines'), t('Indexing, .docx / PDF conversion', 'الـ Indexing، وتحويل .docx / PDF'), t('Throughput, extensibility'), t('Rate of change (QA7)', 'معدل التغيير (QA7)')],
            [t('S12'), t('Notifications'), t('Mentions, share emails, digests', 'الـ Mentions، إيميلات المشاركة، الملخصات'), t('Reliability'), t('Information hiding of channels', 'Information hiding للقنوات')],
          ],
        },
        {
          kind: 'diagram',
          id: 'case-docs',
          title: t('CoWrite containers and connectors', 'الـ containers والـ connectors في CoWrite'),
          caption: t(
            'Edits flow over a **persistent two-way connection** to the one session that owns the document, which **appends before it acknowledges**. Everything that can wait — search, export, notifications — hangs off the **event bus**.',
            'التعديلات ماشية على **connection دايم في الاتجاهين** للـ session الوحيدة اللي مالكة الـ document، واللي **بتكتب في الـ log قبل ما تأكد**. وكل حاجة تقدر تستنى — البحث والـ export والـ notifications — متعلقة على الـ **event bus**.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Traceability check',
      task: t('Trace FR2, FR5, FR6, QA2, QA3 and QA6 to subsystems. Any gaps?', 'اربط FR2 وFR5 وFR6 وQA2 وQA3 وQA6 بالـ subsystems. فيه فجوات؟'),
      answer: [
        {
          kind: 'table',
          caption: t('● = primary · ○ = contributes', '● = مسؤول أساسي · ○ = بيساهم'),
          headers: ['Req', 'S1', 'S2', 'S4', 'S5', 'S6', 'S7', 'S10'],
          rows: [
            [t('FR2 co-edit'), t('●'), t('●'), t('○'), t('●'), t('●'), t('○'), t('')],
            [t('FR5 offline'), t('●'), t(''), t(''), t('●'), t('○'), t(''), t('')],
            [t('FR6 history'), t('○'), t(''), t(''), t('○'), t('●'), t(''), t('○')],
            [t('QA2 ≤ 200 ms'), t('○'), t('●'), t(''), t('●'), t('○'), t(''), t('')],
            [t('QA3 converge'), t('●'), t(''), t(''), t('●'), t('○'), t(''), t('')],
            [t('QA6 revoke'), t(''), t('●'), t('●'), t('●'), t(''), t(''), t('○')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('What it shows', 'بتوري إيه'),
          body: t(
            '**S5 Document session** is in every row: it is the architecturally critical piece, so it gets the most careful design (leases, failover, hidden algorithm). QA6 needs **S2 and S4 together** — revocation must also cut the live socket, not just change a database row.',
            '**S5 Document session** موجود في كل صف: ده الجزء الحرج في الـ architecture، فبياخد أدق تصميم (leases، failover، خوارزمية مستخبية). وQA6 محتاج **S2 وS4 مع بعض** — سحب الصلاحية لازم يقطع الـ socket الشغال كمان، مش بس يغيّر صف في الـ database.',
          ),
        },
      ],
    },

    part(t('Stage 3 · Architectural elements', 'المرحلة 3 · العناصر')),
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Component and connector catalog',
      task: t(
        'List the main components with provided/required interfaces and the connectors with their properties.',
        'اكتب أهم الـ components بالـ provided/required interfaces والـ connectors بخصايصها.',
      ),
      answer: [
        {
          kind: 'table',
          caption: t('Components', 'الـ Components'),
          headers: ['Element', 'Responsibility', 'Provided', 'Required'],
          rows: [
            [t('Local Model (client)'), t('Applies ops instantly, keeps pending buffer, rebases on server ops', 'بيطبّق الـ ops فورًا، ويحتفظ بالـ buffer، ويعمل rebase على ops السيرفر'), t('apply(op), undo()'), t('Sync Engine, local store')],
            [t('Sync Engine (client)'), t('Batches ops every ~50 ms, resends after reconnect', 'بيجمّع الـ ops كل ~50 ms، ويعيد الإرسال بعد الرجوع'), t('flush()'), t('Connection tier')],
            [t('Session Owner'), t('Transforms concurrent ops, assigns revision numbers', 'بيحوّل الـ ops المتزامنة، ويدّي أرقام revisions'), t('submit(docId, baseRev, ops)'), t('Op log, ACL cache')],
            [t('Op Log'), t('Durable, replicated append per document', 'إضافة متخزنة ومتكررة لكل document'), t('append(docId, rev, ops), read(from)'), t('Replicated storage')],
            [t('Snapshotter'), t('Builds a snapshot every N ops', 'بيعمل snapshot كل N ops'), t('snapshot(docId)'), t('Op log, blob store')],
            [t('ACL Service'), t('Who can view / comment / edit', 'مين يشوف / يعلّق / يعدّل'), t('check(user, doc, role)'), t('ACL DB')],
            [t('Presence Hub'), t('Fans out cursor positions; drops stale ones', 'بيوزّع أماكن الـ cursors؛ ويرمي القديم'), t('publishCursor(), subscribe(docId)'), t('Connection tier')],
          ],
        },
        {
          kind: 'table',
          caption: t('Connectors', 'الـ Connectors'),
          headers: ['Connector', 'Between', 'Properties', 'Points to'],
          rows: [
            [t('WebSocket'), t('Client ↔ connection tier'), t('Persistent, two-way, ordered per connection', 'دايم، في الاتجاهين، مترتب لكل connection'), t('Server push')],
            [t('RPC by document ID'), t('Connection tier ↔ session owner'), t('Sync, routed by consistent hashing; owner holds a lease', 'متزامن، متوجّه بـ consistent hashing؛ والـ owner ماسك lease'), t('Client-Server')],
            [t('Replicated append'), t('Session owner → op log'), t('Durable before ack (quorum write)', 'متخزن قبل الـ ack (quorum write)'), t('Event sourcing')],
            [t('Presence fan-out'), t('Presence hub → clients'), t('Lossy, latest-wins, no storage', 'ممكن يضيع، الأحدث يكسب، من غير تخزين'), t('Pub/sub (ephemeral)')],
            [t('Change topics'), t('Session → search, export, notifications'), t('Async, durable, debounced per document', 'Async، متخزن، و debounced لكل document'), t('Messaging')],
            [t('HTTPS REST'), t('Client → metadata, sharing, export'), t('Sync, cacheable reads', 'متزامن، والقراءة تتعمل cache'), t('Client-Server')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Data stores',
      task: t('Choose stores for operations, snapshots, metadata, ACLs, presence and the search index, and justify each.', 'اختار stores للـ operations، والـ snapshots، والـ metadata، والـ ACLs، والـ presence، والـ search index، وبرّر كل واحد.'),
      answer: [
        {
          kind: 'table',
          headers: ['Data', 'Characteristics', 'Store', 'Rationale'],
          rows: [
            [t('Operations'), t('Append-only, ordered per document, must survive crashes', 'بيتزود بس، مترتب لكل document، ولازم يعيش بعد الأعطال'), t('Replicated log partitioned by document ID', 'Log متكرر ومتقسم بالـ document ID'), t('Event sourcing: history and audit for free (C3)', 'Event sourcing: الـ history والـ audit ببلاش (C3)')],
            [t('Snapshots'), t('Large blobs, rewritten every N ops', 'Blobs كبيرة، بتتكتب تاني كل N ops'), t('Object storage', 'Object storage'), t('Cheap; fast open = snapshot + recent ops', 'رخيص؛ والفتح السريع = snapshot + آخر ops')],
            [t('Metadata'), t('Small, queried by owner/folder', 'صغيرة، والـ queries بالمالك/الفولدر'), t('Partitioned NoSQL or relational', 'NoSQL متقسم أو relational'), t('Simple queries, high availability', 'Queries بسيطة، و availability عالية')],
            [t('ACLs'), t('Read on every connection, must be correct on revoke', 'بتتقري مع كل connection، ولازم تبقى صح وقت السحب'), t('Relational DB + short-TTL cache with revoke events', 'Relational DB + cache بـ TTL قصير و events للسحب'), t('Strong consistency where security needs it (QA6)', 'Consistency قوية في الحتة اللي الأمان محتاجها (QA6)')],
            [t('Presence'), t('Changes many times a second, worthless after seconds', 'بتتغير كذا مرة في الثانية، وملهاش لازمة بعد ثواني'), t('In memory only', 'في الـ memory بس'), t('Never persisted — no cost for durability it does not need', 'عمره ما يتخزن — من غير تمن durability مش محتاجها')],
            [t('Search index'), t('Rebuilt from changes, eventually consistent', 'بيتبني من التغييرات، و eventually consistent'), t('Inverted index', 'Inverted index'), t('Full-text ranking (FR8)', 'ترتيب البحث في النص الكامل (FR8)')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Key interaction: "a user types while a co-author edits"',
      task: t(
        'Trace a keystroke from the writer’s screen to the co-author’s screen. Mark sync/async, fit it in the 200 ms budget and write the derived constraints.',
        'تتبّع حرف من شاشة الكاتب لحد شاشة شريكه. علّم sync/async، ودخّله في ميزانية الـ 200 ms، واكتب الـ derived constraints.',
      ),
      hints: [t('When exactly is it safe to tell the writer "saved"?', 'إمتى بالظبط يبقى آمن تقول للكاتب "اتحفظ"؟')],
      answer: [
        {
          kind: 'flow',
          steps: [
            { icon: 'zap', label: '① Apply locally', tone: 'blue', detail: t('The client applies the op at once (≤ 16 ms) and adds it to the pending buffer.', 'الـ client بيطبّق الـ op على طول (≤ 16 ms) ويضيفه للـ buffer المستني.') },
            { icon: 'package', label: '② Batch and send', tone: 'teal', detail: t('Every ~50 ms the sync engine sends pending ops with their base revision over the WebSocket.', 'كل ~50 ms الـ sync engine بيبعت الـ ops المستنية ومعاها الـ base revision على الـ WebSocket.') },
            { icon: 'route', label: '③ Route by docId', tone: 'teal', detail: t('The connection tier forwards to the document’s session owner (~5 ms).', 'الـ connection tier بيوصّلها للـ session owner بتاع الـ document (~5 ms).') },
            { icon: 'shapes', label: '④ Check and transform', tone: 'violet', detail: t('Cached ACL check; transform against ops accepted since the base revision; assign revision n+1.', 'فحص الـ ACL من الـ cache؛ والتحويل على الـ ops اللي اتقبلت من بعد الـ base revision؛ وإدّيله revision رقم n+1.') },
            { icon: 'database', label: '⑤ Append, then ack', tone: 'lime', detail: t('Quorum write to the op log (~10 ms); only then ack the writer, who drops the op from the buffer.', 'Quorum write على الـ op log (~10 ms)؛ وبعدها بس يأكد للكاتب، اللي بيشيل الـ op من الـ buffer.') },
            { icon: 'megaphone', label: '⑥ Push to co-authors', tone: 'amber', detail: t('Transformed op pushed to every other editor; their clients rebase pending ops and apply. Total ≈ 50 + network ≈ 150 ms.', 'الـ op بعد التحويل بيتبعت لكل المحررين التانيين؛ والـ clients بتاعتهم بتعمل rebase للـ ops المستنية وتطبّق. المجموع ≈ 50 + الشبكة ≈ 150 ms.') },
            { icon: 'activity', label: '⑦ DocChanged (async)', tone: 'rose', detail: t('Debounced event (e.g. every 5 s per document) to search, notifications and activity feeds.', 'Event بعد debounce (مثلًا كل 5 ثواني لكل document) للبحث والـ notifications والـ activity.') },
          ],
        },
        {
          kind: 'list',
          title: t('Derived constraints', 'الـ Derived constraints'),
          ordered: true,
          items: [
            t('Typing never waits for the network: local apply first.', 'الكتابة عمرها ما تستنى الشبكة: التطبيق المحلي الأول.'),
            t('**Exactly one** session owner orders a document at a time (lease with fencing token).', 'session owner **واحد بس** بيرتب الـ document في الوقت الواحد (lease ومعاه fencing token).'),
            t('An op is acknowledged **only after a durable append** (RPO = 0).', 'الـ op بيتأكد **بس بعد ما يتكتب ويتخزن** (RPO = 0).'),
            t('Indexing, export and notifications never sit on the edit path.', 'الـ Indexing والـ export والـ notifications عمرهم ما يبقوا في مسار التعديل.'),
          ],
        },
      ],
    },

    part(t('Stage 4 · Style selection', 'المرحلة 4 · اختيار الـ styles')),
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'Style fit matrix',
      task: t('Rate the five styles for each subsystem group and choose.', 'قيّم الخمس styles لكل مجموعة subsystems واختار.'),
      hints: [t('CRDTs can merge without a server. So why not make the whole editor P2P? Check QA5 and QA6.', 'الـ CRDTs تقدر تدمج من غير سيرفر. طب ليه منخليش المحرر كله P2P؟ بص على QA5 وQA6.')],
      answer: [
        {
          kind: 'table',
          caption: t('●●● strong · ●● good · ● possible · ○ supporting · ✕ poor', '●●● قوي · ●● كويس · ● ممكن · ○ مساعد · ✕ ضعيف'),
          headers: ['Subsystem', 'Dominant QAs', 'C-S', 'Layered', 'P2P', 'P&F', 'Msg', 'Chosen'],
          rows: [
            [t('S1 editor (inside)'), t('Modifiability, testability'), t('–'), t('●●●'), t('–'), t('○'), t('–'), t('Layered')],
            [t('S2, S5 live editing'), t('Convergence, latency, security'), t('●●● (push)'), t('●●'), t('●'), t('✕'), t('○'), t('Client-Server + server push')],
            [t('S6 history'), t('Durability, audit'), t('○'), t('–'), t('✕'), t('–'), t('●●'), t('Event-sourced log')],
            [t('S7 presence'), t('Latency, loss-tolerant'), t('●●'), t('–'), t('●'), t('–'), t('●●●'), t('Ephemeral pub/sub')],
            [t('S11 search, export'), t('Throughput, extensibility'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Pipe-and-Filter fed by events')],
            [t('S12 notifications'), t('Decoupling'), t('✕'), t('–'), t('–'), t('○'), t('●●●'), t('Messaging')],
          ],
        },
        {
          kind: 'versus',
          title: t('Why not pure P2P editing?', 'ليه مش تحرير P2P صافي؟'),
          left: { title: 'Pure P2P (CRDT over WebRTC)', tone: 'rose', icon: 'network' },
          right: { title: 'Central session per document', tone: 'teal', icon: 'server' },
          rows: [
            { aspect: 'Revocation (QA6)', left: t('A removed peer still holds a full copy and keeps syncing with friends.', 'الـ peer اللي اتشال لسه معاه نسخة كاملة وبيكمّل sync مع صحابه.'), right: t('The owner rejects its ops and the tier closes its socket.', 'الـ owner بيرفض الـ ops بتاعته والـ tier بيقفل الـ socket.') },
            { aspect: 'Durability (QA5)', left: t('If all peers close their laptops, the latest edits may exist nowhere.', 'لو كل الـ peers قفلوا اللابتوب، آخر تعديلات ممكن متبقاش موجودة في أي حتة.'), right: t('Ack only after a replicated append.', 'الـ Ack بس بعد إضافة متكررة.') },
            { aspect: 'Browsers (C1)', left: t('NAT and firewalls break direct links often.', 'الـ NAT والـ firewalls بيقطعوا الوصلات المباشرة كتير.'), right: t('One outgoing WebSocket works almost everywhere.', 'WebSocket واحد طالع بيشتغل تقريبًا في كل حتة.') },
          ],
          verdict: t(
            'Keep CRDT/P2P ideas **inside the client** for offline merging if you like — but the authority, history and access control stay central.',
            'ممكن تخلي أفكار الـ CRDT/P2P **جوّه الـ client** عشان دمج الـ offline لو حابب — بس السلطة والـ history والتحكم في الصلاحيات يفضلوا مركزيين.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'Write the ADRs',
      task: t(
        'Write three ADRs: the **conflict-resolution approach** (OT vs CRDT), **how the document is stored**, and **how clients connect**.',
        'اكتب تلات ADRs: **طريقة حل التعارضات** (OT ولا CRDT)، و**الـ document بيتخزن إزاي**، و**الـ clients بتتوصل إزاي**.',
      ),
      answer: [
        {
          kind: 'code',
          language: 'text',
          title: 'ADR-01 · One session owner per document, ordering ops with OT',
          code: `Status:   Accepted (revisit if offline-first becomes the main use)
Context:  Convergence (QA3) · <= 200 ms remote (QA2) · revocation (QA6)
          · browser clients (C1) · < 1 op/s per document
Decision: Each document has exactly one session owner at a time (lease
          + fencing token). It orders ops and transforms concurrent
          ones (Operational Transformation). The algorithm sits behind
          submit(docId, baseRev, ops), so it can be replaced.
Rejected: x Pure CRDT peer-to-peer, no server
            (no revocation, no durable authority, NAT in browsers)
          x Locking a paragraph per writer
            (kills real-time collaboration)
          x Last-writer-wins on the whole document (loses edits)
Consequences:
  + Simple reasoning: one order per document, central ACL checks
  - The owner is a hot spot for very popular documents
  - Owner failover pauses editing for a few seconds
  - Long offline edits need a heavy rebase (CRDT would merge easier)`,
          notes: [
            t('Information hiding at work: OT vs CRDT is the decision most likely to change, so it hides behind a stable interface.', 'الـ Information hiding شغال: OT ولا CRDT هو أكتر قرار ممكن يتغير، فمستخبي ورا interface ثابت.'),
          ],
        },
        {
          kind: 'code',
          language: 'text',
          title: 'ADR-02 · Event-sourced operation log with periodic snapshots',
          code: `Status:   Accepted
Context:  Version history (FR6) · RPO = 0 (QA5) · audit and legal hold
          (C3) · 6.9 TB/day of ops
Decision: The source of truth is the ordered op log per document.
          A snapshot is written every N ops; opening a document reads
          the latest snapshot plus later ops. Old ops are compacted
          into named versions.
Rejected: x Overwrite one document file on every save
            (no history, concurrent saves lose edits)
          x Keep every op forever and replay from zero
            (open time grows with the document's age)
Consequences:
  + History, restore and audit come for free; replay rebuilds indexes
  - Storage growth needs compaction policies
  - Op format is now a long-lived contract: version it`,
        },
        {
          kind: 'code',
          language: 'text',
          title: 'ADR-03 · A separate push tier of persistent WebSockets',
          code: `Status:   Accepted
Context:  4.5 M connected editors · server push needed (QA2) · session
          owners move during failover
Decision: Clients keep one WebSocket to a stateless connection tier,
          which routes by document ID to the current owner and pushes
          ops and presence back.
Rejected: x HTTP polling every second (4.5 M requests/s, slow)
          x Clients connecting straight to session owners
            (every failover drops millions of sockets)
Consequences:
  + Owners can move without clients noticing; ~90 servers hold sockets
  - One more hop (a few ms)
  - Revocation must also close the socket (QA6), not just the ACL row`,
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'ATAM-lite evaluation',
      task: t('Name sensitivity points, trade-off points, risks with mitigations and a non-risk.', 'سمّي الـ sensitivity points والـ trade-off points والمخاطر ومعاها الحلول و non-risk.'),
      hints: [t('A lecturer shares lecture notes with 300 students during an exam. What breaks first?', 'دكتور شارك ملاحظات المحاضرة مع 300 طالب وقت امتحان. إيه أول حاجة هتبوظ؟')],
      answer: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            { icon: 'timer', title: 'Sensitivity: batching interval', tone: 'blue', body: t('50 ms → 500 ms cuts messages ~10× but pushes remote latency past QA2.', '50 ms ← 500 ms بيقلل الرسايل ~10 مرات بس بيعدّي الـ latency بتاع QA2.') },
            { icon: 'layers', title: 'Sensitivity: snapshot frequency', tone: 'teal', body: t('Frequent snapshots → fast opening, more storage writes; rare snapshots → long replays on open.', 'Snapshots كتير ← فتح سريع وكتابات تخزين أكتر؛ و snapshots قليلة ← replay طويل وقت الفتح.') },
            { icon: 'scale', title: 'Trade-off: one owner per document', tone: 'violet', body: t('Improves convergence and security; degrades availability for that document during failover and limits hot documents.', 'بيحسّن الـ convergence والأمان؛ وبيقلل الـ availability للـ document ده وقت الـ failover وبيحدّ الـ documents السخنة.') },
            { icon: 'eye', title: 'Trade-off: lossy presence', tone: 'amber', body: t('Improves cost and latency; degrades smoothness — cursors may jump. Acceptable: presence is not content.', 'بيحسّن التكلفة والـ latency؛ وبيقلل النعومة — الـ cursors ممكن تنط. مقبول: الـ presence مش محتوى.') },
          ],
        },
        {
          kind: 'table',
          headers: ['Finding', 'What’s at stake', 'Mitigation'],
          rows: [
            [t('Risk: a hot document with 300 editors', 'Risk: document سخن فيه 300 محرر'), t('QA2 for everyone in it', 'QA2 لكل اللي فيه'), t('Cap editors, others view-only via a broadcast fan-out; coarser presence', 'حد أقصى للمحررين، والباقي view-only عن طريق broadcast؛ و presence أقل تفصيلًا')],
            [t('Risk: split brain — two owners after failover', 'Risk: split brain — اتنين owners بعد الـ failover'), t('QA3, QA5'), t('Leases with fencing tokens; the log rejects writes from an old owner', 'Leases بـ fencing tokens؛ والـ log بيرفض كتابات الـ owner القديم')],
            [t('Risk: op format change breaks old offline clients', 'Risk: تغيير شكل الـ op بيبوّظ الـ clients القديمة اللي كانت offline'), t('QA4'), t('Versioned ops, server-side upgrade of old ops', 'Ops بـ versions، وترقية الـ ops القديمة على السيرفر')],
            [t('Non-risk: exporting a 300-page PDF takes 30 s', 'Non-risk: export لـ PDF من 300 صفحة بياخد 30 ثانية'), t('None — async job', 'ولا حاجة — job غير متزامن'), t('Notify when ready', 'بلّغ لما يخلص')],
          ],
        },
      ],
    },

    part(t('Check yourself', 'راجع نفسك')),
    {
      kind: 'myths',
      title: t('Traps students fall into on this case', 'فخاخ الطلبة بيقعوا فيها في الـ case دي'),
      items: [
        { myth: t('"Save the whole document to the database on every keystroke."', '"احفظ الـ document كله في الـ database مع كل حرف."'), fact: t('Store **operations** in an ordered log and snapshot occasionally. Whole-file saves lose concurrent edits and history.', 'خزّن **الـ operations** في log مترتب واعمل snapshot كل فترة. حفظ الملف كله بيضيّع التعديلات المتزامنة والـ history.') },
        { myth: t('"Lock the paragraph while someone types in it."', '"اقفل الفقرة وحد بيكتب فيها."'), fact: t('Locks break the promise of real-time collaboration. Concurrency is solved by **transforming or merging operations**, not by waiting.', 'الأقفال بتكسر وعد التعاون اللحظي. التزامن بيتحل بـ **تحويل أو دمج الـ operations**، مش بالانتظار.') },
        { myth: t('"Real time means peer-to-peer."', '"لحظي يعني peer-to-peer."'), fact: t('Real time is about **latency**, and a nearby server with push gives 200 ms. P2P fails revocation, durability and browser networking.', 'اللحظي ليه علاقة بالـ **latency**، وسيرفر قريب مع push بيدّي 200 ms. والـ P2P بيفشل في سحب الصلاحية والـ durability وشبكات الـ browser.') },
        { myth: t('"Cursors deserve the same guarantees as text."', '"الـ cursors تستاهل نفس ضمانات النص."'), fact: t('Presence is ephemeral: lose it, the next update fixes it. Paying for durability there wastes money — **different QA profile, different subsystem**.', 'الـ Presence مؤقت: لو ضاع، التحديث اللي بعده بيصلّحه. ودفع تمن durability هناك تضييع فلوس — **QA profile مختلف، subsystem مختلف**.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('What is different from Streamify, and why', 'إيه المختلف عن Streamify، وليه'),
      body: t(
        'Streamify’s content is **immutable**, so it can be cached anywhere and served by a CDN (or peers). CoWrite’s content is **mutable and shared**, so the hard problem is **ordering writes**, and that needs one authority per document. Caching helps reads, but the write path is central, durable and pushed.',
        'محتوى Streamify **ثابت**، فممكن يتعمله cache في أي حتة ويتقدّم من CDN (أو peers). لكن محتوى CoWrite **بيتغير ومشترك**، فالمشكلة الصعبة هي **ترتيب الكتابات**، ودي محتاجة سلطة واحدة لكل document. الـ caching بيساعد في القراءة، بس مسار الكتابة مركزي ومتخزن ومعمول بالـ push.',
      ),
    },
  ],
  keyTerms: [
    { term: 'Operational Transformation (OT)', definition: t('A technique where a central server adjusts concurrent operations against each other so all copies converge to the same text.', 'تقنية فيها سيرفر مركزي بيعدّل الـ operations المتزامنة على بعض عشان كل النسخ توصل لنفس النص.') },
    { term: 'CRDT', definition: t('A data type whose concurrent updates always merge to the same result without a central server — good for offline and peer merging.', 'نوع داتا التحديثات المتزامنة عليه دايمًا بتتدمج لنفس النتيجة من غير سيرفر مركزي — كويس للـ offline والدمج بين الأجهزة.') },
    { term: 'Event sourcing', definition: t('Storing the ordered list of changes as the source of truth and rebuilding state (and history) by replaying it.', 'تخزين قايمة التغييرات المترتبة كمصدر الحقيقة، وإعادة بناء الحالة (والـ history) بإعادة تشغيلها.') },
    { term: 'Snapshot + compaction', definition: t('Periodically saving the full state so replays start from it, and folding old operations into versions to limit growth.', 'حفظ الحالة الكاملة كل فترة عشان الـ replay يبدأ منها، ودمج الـ operations القديمة في versions عشان النمو يتحدد.') },
    { term: 'Optimistic local apply', definition: t('Applying the user’s edit on their own screen immediately and reconciling with the server later.', 'تطبيق تعديل المستخدم على شاشته فورًا والتوفيق مع السيرفر بعدين.') },
    { term: 'Lease with fencing token', definition: t('Time-limited ownership plus an increasing number that lets storage reject writes from an owner that lost its lease.', 'ملكية لوقت محدد ومعاها رقم بيزيد، بيخلي التخزين يرفض كتابات owner خسر الـ lease بتاعه.') },
  ],
  recap: [
    t('The hot path writes shared, mutable state: the hard problem is ordering per document, not total throughput (< 1 op/s per document).', 'المسار السخن بيكتب state مشترك وبيتغير: المشكلة الصعبة هي الترتيب لكل document، مش الـ throughput الكلي (< 1 op/s لكل document).'),
    t('Typing applies locally first; ops go over a WebSocket to one session owner per document, which transforms (OT), appends durably, then acks and pushes.', 'الكتابة بتتطبق محليًا الأول؛ والـ ops بتروح على WebSocket لـ session owner واحد لكل document، بيعمل transform (OT)، ويكتب ويخزن، وبعدين يأكد ويعمل push.'),
    t('The document is an event-sourced op log with snapshots — history, restore and audit for free.', 'الـ document هو op log بـ event sourcing ومعاه snapshots — الـ history والاسترجاع والـ audit ببلاش.'),
    t('Presence is ephemeral pub/sub; search, export and notifications are Messaging-fed Pipe-and-Filter work off the edit path.', 'الـ Presence هو pub/sub مؤقت؛ والبحث والـ export والـ notifications شغل Pipe-and-Filter بياكل من الـ Messaging بعيد عن مسار التعديل.'),
    t('Pure P2P is rejected: revocation, durability and browser networking need a central authority.', 'الـ P2P الصافي مرفوض: سحب الصلاحية والـ durability وشبكات الـ browser محتاجين سلطة مركزية.'),
  ],
}
