import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Training case 6: a university online-exam platform ("ExamHall") worked through the four stages. */
export const exam: Lesson = {
  id: 'w6-case-exam',
  weekId: 'week-6',
  order: 15,
  track: 'training',
  title: 'Online Exams: 25,000 Students Press Start at 10:00:00',
  shortTitle: 'Online exams',
  slides: [],
  minutes: 30,
  tldr: t(
    '**ExamHall** runs a faculty’s midterms online: a whole course starts in the same second, no answer may ever be lost, and time must be fair. The answer **pre-loads an encrypted exam** to each browser (like Streamify’s local cache), keeps a **local answer journal** synced through **Messaging** with idempotent saves, uses **Client-Server + Layered** for sessions and results, and grades with a **Pipe-and-Filter** pipeline. **P2P** is rejected because it would literally help cheating.',
    '**ExamHall** بيشغّل امتحانات الميدترم بتاعة كلية أونلاين: كورس كامل بيبدأ في نفس الثانية، وممنوع أي إجابة تضيع، والوقت لازم يبقى عادل. والحل بيعمل **pre-load لامتحان متشفّر** على كل browser (زي الـ local cache في Streamify)، وبيحتفظ بـ **journal محلي للإجابات** بيتزامن عن طريق **Messaging** بحفظ idempotent، وبيستخدم **Client-Server + Layered** للـ sessions والنتايج، وبيصحح بـ **Pipe-and-Filter** pipeline. والـ **P2P** مرفوض لأنه حرفيًا هيساعد على الغش.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'This is extra practice on a system that is **not** one of the assignment options, and one you know from the student side. The interesting part: the load is not spread over a day. It arrives in **one second**, and the most important data (your answers) is created on a laptop on unreliable Wi-Fi.',
        'ده تدريب زيادة على سيستم **مش** من اختيارات الـ assignment، وانت عارفه من ناحية الطالب. الحلو فيه: الحمل مش متوزع على اليوم. بييجي في **ثانية واحدة**، وأهم داتا (إجاباتك) بتتعمل على لابتوب على واي فاي مش مضمون.',
      ),
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('How to use this case', 'تستخدم الكيس دي إزاي'),
      body: t(
        'Each **Your turn** box is one step. Do it on paper first, open hints only if needed, then reveal the model answer and compare. Judge your answer by one test: does every decision trace back to a requirement or constraint?',
        'كل صندوق **Your turn** خطوة. اعملها على ورقة الأول، وافتح الـ hints بس لو احتجت، وبعدين اكشف الإجابة النموذجية وقارن. واحكم على إجابتك باختبار واحد: كل قرار راجع لمتطلب أو constraint؟',
      ),
    },

    part(t('The brief', 'وصف السيستم')),
    {
      kind: 'cards',
      title: t('ExamHall in one screen', 'ExamHall في شاشة واحدة'),
      columns: 3,
      items: [
        { icon: 'users', title: '60 k students', tag: 'SCALE', tone: 'blue', body: t('The largest course exam: **25,000 students start at exactly 10:00:00**, from home and from campus labs.', 'أكبر امتحان كورس: **25,000 طالب بيبدأوا الساعة 10:00:00 بالظبط**، من البيت ومن معامل الكلية.') },
        { icon: 'notebook', title: 'The paper', tag: 'CONTENT', tone: 'teal', body: t('90 minutes, 40 questions (30 MCQ + 10 short answers). With images, one student’s version is **~2 MB**.', '90 دقيقة، 40 سؤال (30 MCQ + 10 إجابات قصيرة). وبالصور، نسخة الطالب الواحد **حوالي 2 MB**.') },
        { icon: 'refresh', title: 'Auto-save', tag: 'ANSWERS', tone: 'violet', body: t('An answer is saved about **every 20 s** per student (changes are debounced). Each save is ~2 KB.', 'الإجابة بتتحفظ تقريبًا **كل 20 ثانية** لكل طالب (التغييرات متجمّعة). وكل حفظة حوالي 2 KB.') },
        { icon: 'eye', title: 'Integrity signals', tag: 'PROCTORING', tone: 'rose', body: t('A heartbeat every 30 s with tab switches, focus loss, IP changes. **No continuous webcam video.**', 'heartbeat كل 30 ثانية فيه تغيير التاب، وفقدان التركيز، وتغيير الـ IP. **مفيش فيديو كاميرا مستمر.**') },
        { icon: 'network', title: 'Campus network', tag: 'LIMIT', tone: 'amber', body: t('A shared 10 Gbps uplink; Wi-Fi in big halls drops for minutes at a time.', 'uplink مشترك 10 Gbps؛ والواي فاي في القاعات الكبيرة بيقطع دقايق.') },
        { icon: 'gavel', title: 'Grading', tag: 'WORKFLOW', tone: 'lime', body: t('100 TAs. A short answer takes ~1 min to grade by hand. Written answers are checked for similarity.', '100 معيد. الإجابة القصيرة بتاخد حوالي دقيقة تتصحح يدوي. والإجابات المكتوبة بتتشيّك على التشابه.') },
      ],
    },

    part(t('Stage 1 · Requirements', 'المرحلة 1 · المتطلبات')),
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Business drivers and stakeholders',
      task: t(
        'Write 4–5 business drivers, then the stakeholders and their concerns. Find at least **two conflicts**, one of them involving integrity.',
        'اكتب 4–5 business drivers، وبعدين الـ stakeholders واهتماماتهم. ولاقي على الأقل **تعارضين**، واحد منهم فيه الـ integrity.',
      ),
      hints: [t('Who suffers if proctoring is very strict? Think of privacy and of students with accommodations.', 'مين بيتضر لو المراقبة صارمة جدًا؟ فكّر في الخصوصية وفي الطلاب اللي ليهم تسهيلات.')],
      answer: [
        {
          kind: 'table',
          caption: t('Business drivers', 'الـ Business drivers'),
          headers: ['ID', 'Driver', 'Why it matters'],
          rows: [
            [t('BD1'), t('Large exams without paper logistics'), t('No printing, halls or paper transport for 25 k students.', 'من غير طباعة وقاعات ونقل ورق لـ 25 k طالب.')],
            [t('BD2'), t('Trusted, fair results'), t('A result that can be doubted is worthless; appeals must be answerable.', 'النتيجة اللي ممكن يتشك فيها ملهاش قيمة؛ والتظلمات لازم يترد عليها.')],
            [t('BD3'), t('Faster grading and publishing'), t('Results in days, not weeks.', 'النتايج في أيام مش أسابيع.')],
            [t('BD4'), t('Low cost'), t('The university pays for heavy capacity only in exam weeks.', 'الجامعة بتدفع للسعة الكبيرة في أسابيع الامتحانات بس.')],
            [t('BD5'), t('Accessibility'), t('Extra time and screen-reader support for students who need it.', 'وقت إضافي ودعم للـ screen readers للطلاب اللي محتاجينه.')],
          ],
        },
        {
          kind: 'table',
          caption: t('Stakeholders', 'الـ Stakeholders'),
          headers: ['Stakeholder', 'Primary concerns'],
          rows: [
            [t('Students'), t('Start on time, never lose an answer, a fair clock, clear status.', 'يبدأوا في الميعاد، ومتضيعش إجابة، وساعة عادلة، وحالة واضحة.')],
            [t('Lecturers'), t('Easy authoring, integrity, a grading workflow.', 'كتابة أسئلة سهلة، ونزاهة، وworkflow للتصحيح.')],
            [t('TAs'), t('A manageable grading load, a clear queue.', 'حمل تصحيح معقول، وqueue واضحة.')],
            [t('Exam control office'), t('Schedules, extensions, audit trail for appeals.', 'المواعيد، والتمديدات، وسجل مراجعة للتظلمات.')],
            [t('IT operations'), t('Survive 10:00:00; low cost the rest of the year.', 'يعدّوا 10:00:00 بسلام؛ وتكلفة قليلة باقي السنة.')],
            [t('Legal / quality assurance'), t('Regulations, privacy of students’ data.', 'اللوايح، وخصوصية بيانات الطلاب.')],
          ],
        },
        {
          kind: 'myths',
          title: t('Conflicts', 'تعارضات'),
          items: [
            { myth: t('Integrity: “record webcam and screen for the whole exam”.', 'النزاهة: “سجّل الكاميرا والشاشة طول الامتحان”.'), fact: t('Privacy law and C3 (bandwidth) say no. → Collect **signals**, not video.', 'قانون الخصوصية وC3 (الـ bandwidth) بيقولوا لأ. ← اجمع **signals** مش فيديو.') },
            { myth: t('Lecturers: “rich questions with images and video”.', 'الدكاترة: “أسئلة غنية فيها صور وفيديو”.'), fact: t('IT: “25 k downloads in the same second”. → Content is **pre-loaded** before the start.', 'الـ IT: “25 k download في نفس الثانية”. ← المحتوى بيتعمله **pre-load** قبل البداية.') },
            { myth: t('Students: “show my grade the moment I submit”.', 'الطلاب: “ورّيني درجتي أول ما أسلّم”.'), fact: t('Regulations: manual review and moderation first. → Publish is a deliberate, audited step.', 'اللوايح: مراجعة يدوية وmoderation الأول. ← النشر خطوة مقصودة ومتسجلة.') },
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Functional requirements, MoSCoW',
      task: t(
        'Write 8–10 functional requirements with MoSCoW priorities. Include at least one deliberate **Won’t** and say why.',
        'اكتب 8–10 functional requirements بأولويات MoSCoW. وحط على الأقل **Won’t** واحد مقصود وقول ليه.',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Requirement', 'MoSCoW'],
          rows: [
            [t('FR1'), t('Lecturers author question banks with versions.', 'الدكاترة يكتبوا بنوك أسئلة بإصدارات.'), t('Must')],
            [t('FR2'), t('Exam control schedules exams and enrols students, with accommodations.', 'شؤون الامتحانات تحدد المواعيد وتسجّل الطلاب، ومعاها التسهيلات.'), t('Must')],
            [t('FR3'), t('A student starts the exam and gets a personal shuffled version.', 'الطالب يبدأ الامتحان وياخد نسخة متلخبطة خاصة بيه.'), t('Must')],
            [t('FR4'), t('Answers are auto-saved; the student submits or is auto-submitted at the deadline.', 'الإجابات بتتحفظ أوتوماتيك؛ والطالب يسلّم أو يتسلّم أوتوماتيك عند النهاية.'), t('Must')],
            [t('FR5'), t('A server-controlled timer with approved extensions.', 'تايمر السيرفر هو اللي بيتحكم فيه، ومعاه تمديدات معتمدة.'), t('Must')],
            [t('FR6'), t('MCQs are graded automatically.', 'الـ MCQ بيتصحح أوتوماتيك.'), t('Must')],
            [t('FR7'), t('TAs grade written answers in a review queue.', 'المعيدين يصححوا الإجابات المكتوبة في review queue.'), t('Must')],
            [t('FR8'), t('Results are published per course and can be appealed.', 'النتايج تتنشر لكل كورس وينفع يتعمل عليها تظلم.'), t('Must')],
            [t('FR9'), t('Proctors see integrity signals live.', 'المراقبين يشوفوا signals النزاهة لايف.'), t('Should')],
            [t('FR10'), t('Written answers are checked for similarity.', 'الإجابات المكتوبة تتشيّك على التشابه.'), t('Should')],
            [t('FR11'), t('Live chat between a student and a proctor.', 'شات لايف بين الطالب والمراقب.'), t('Could')],
            [t('FR12'), t('Continuous webcam recording.', 'تسجيل كاميرا مستمر.'), t('Won’t: privacy + bandwidth')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Six-part quality-attribute scenarios',
      task: t(
        'Write at least **five** six-part scenarios: the start burst, answer durability, timing fairness, availability during the exam, integrity of content, and correctness of results.',
        'اكتب على الأقل **خمس** سيناريوهات من ست أجزاء: ذروة البداية، وبقاء الإجابات، وعدالة الوقت، والـ availability أثناء الامتحان، ونزاهة المحتوى، وصحة النتايج.',
      ),
      hints: [
        t('For durability, choose the environment carefully: what is the worst realistic moment for Wi-Fi to drop?', 'للـ durability، اختار الـ environment كويس: إيه أسوأ لحظة واقعية الواي فاي يقطع فيها؟'),
        t('For fairness, the stimulus could be a wrong laptop clock.', 'للعدالة، الـ stimulus ممكن تبقى ساعة لابتوب غلط.'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'QA', 'Source → stimulus', 'Artifact · environment', 'Response · measure'],
          rows: [
            [t('QA1'), t('Performance (start)'), t('25 k students press Start at 10:00:00', '25 k طالب داسوا Start الساعة 10:00:00'), t('Start path · exam-day peak', 'مسار البداية · ذروة يوم الامتحان'), t('First question visible **≤ 3 s p99**; all students start within 5 s of each other.', 'أول سؤال يظهر في **≤ 3 ثواني p99**؛ وكل الطلاب يبدأوا في حدود 5 ثواني من بعض.')],
            [t('QA2'), t('Reliability (durability)'), t('A student answers, then Wi-Fi drops for 4 min', 'طالب جاوب وبعدين الواي فاي قطع 4 دقايق'), t('Answer capture · last 10 minutes', 'حفظ الإجابات · آخر 10 دقايق'), t('**Zero** answers lost; all synced within 10 s of reconnecting.', '**صفر** إجابات ضايعة؛ وكلها تتزامن في 10 ثواني من رجوع النت.')],
            [t('QA3'), t('Fairness (time)'), t('The laptop clock is 7 min fast, or the tab was suspended', 'ساعة اللابتوب مقدمة 7 دقايق، أو التاب اتعلّق'), t('Timer · any time', 'التايمر · أي وقت'), t('Remaining time computed from server time, **≤ 2 s** deviation.', 'الوقت الباقي محسوب من وقت السيرفر، بفرق **≤ 2 ثانية**.')],
            [t('QA4'), t('Availability'), t('One app server fails at minute 40', 'سيرفر وقع في الدقيقة 40'), t('Session and answer services · exam running', 'الـ session والـ answer services · الامتحان شغال'), t('Students continue; interruption **≤ 10 s**; **99.99 %** during exam windows.', 'الطلاب يكمّلوا؛ والتوقف **≤ 10 ثواني**؛ و**99.99 %** في فترات الامتحانات.')],
            [t('QA5'), t('Security (integrity)'), t('A student opens the pre-loaded files before 10:00', 'طالب فتح الملفات المحمّلة قبل 10:00'), t('Exam bundle on the device', 'نسخة الامتحان على الجهاز'), t('Content unreadable: **encrypted**; key released only at start to an enrolled student.', 'المحتوى مش مقروء: **متشفّر**؛ والمفتاح بيتسلّم بس عند البداية لطالب مسجّل.')],
            [t('QA6'), t('Correctness'), t('Exam control publishes grades', 'شؤون الامتحانات نشرت الدرجات'), t('Results · after moderation', 'النتايج · بعد الـ moderation'), t('Publish is **atomic per course**; every grade change audited; no one sees another student’s grade.', 'النشر **ذرّي لكل كورس**؛ وكل تغيير درجة متسجّل؛ ومحدش يشوف درجة حد تاني.')],
            [t('QA7'), t('Modifiability'), t('Lecturers want a new “code with tests” question type', 'الدكاترة عايزين نوع سؤال جديد “كود بـ tests”'), t('Client renderer + grading · development', 'الـ renderer في الـ client + التصحيح · تطوير'), t('Added as a new renderer and a new grading filter, **no change to the session core**, < 1 week.', 'يتضاف كـ renderer جديد وgrading filter جديد، **من غير تغيير في الـ session core**، في أقل من أسبوع.')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Constraints and their consequences',
      task: t(
        'List 4–5 constraints and the consequence each one forces on the design.',
        'اكتب 4–5 constraints والنتيجة اللي كل واحد بيفرضها على التصميم.',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Constraint', 'Architectural consequence'],
          rows: [
            [t('C1'), t('Faculty regulations: fixed times, approved extensions only, appeals need an audit trail', 'لوايح الكلية: مواعيد ثابتة، وتمديدات معتمدة بس، والتظلمات محتاجة سجل'), t('Server-authoritative time; every grade change is an audited event.', 'الوقت بتاع السيرفر هو المرجع؛ وكل تغيير درجة event متسجّل.')],
            [t('C2'), t('Students’ own laptops and mixed browsers; no installation', 'لابتوبات الطلاب نفسهم وbrowsers مختلفة؛ ومفيش تسطيب'), t('A browser app; local storage in the browser; feature checks in the waiting room.', 'app على الـ browser؛ وتخزين محلي في الـ browser؛ وفحص الإمكانيات في غرفة الانتظار.')],
            [t('C3'), t('Shared 10 Gbps campus uplink; Wi-Fi drops', 'uplink مشترك 10 Gbps؛ والواي فاي بيقطع'), t('No big download at 10:00; the client keeps working offline.', 'مفيش download كبير الساعة 10:00؛ والـ client يكمّل يشتغل offline.')],
            [t('C4'), t('Data protection: minimise proctoring data', 'حماية البيانات: أقل بيانات مراقبة ممكنة'), t('Signals only, short retention, access limited to the exam’s proctors.', 'signals بس، واحتفاظ لمدة قصيرة، والوصول لمراقبي الامتحان بس.')],
            [t('C5'), t('University budget: no large capacity all year', 'ميزانية الجامعة: مفيش سعة كبيرة طول السنة'), t('Elastic cloud capacity booked for exam weeks; CDN for the heavy bytes.', 'سعة cloud مرنة بتتحجز لأسابيع الامتحانات؛ وCDN للبيانات التقيلة.')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Back-of-the-envelope estimation',
      task: t(
        'Estimate: the bandwidth if every student downloads the paper at 10:00, the same if it is pre-loaded over 30 minutes, start requests per second, answer writes per second normally and in the last two minutes, the size of the answer journal, and the grading workload. Say what kind of problem each number is.',
        'احسب تقريبًا: الـ bandwidth لو كل طالب نزّل الامتحان الساعة 10:00، ونفس الحسبة لو اتعمله pre-load على 30 دقيقة، وطلبات البداية في الثانية، وكتابات الإجابات في الثانية عادي وفي آخر دقيقتين، وحجم الـ journal بتاع الإجابات، وحمل التصحيح. وقول كل رقم نوع مشكلته إيه.',
      ),
      hints: [
        t('8 bits in a byte. 50 GB in one minute is a lot more than 50 GB in thirty.', '8 bits في الـ byte. 50 GB في دقيقة حاجة أكبر بكتير من 50 GB في نص ساعة.'),
        t('For similarity: how many pairs of answers exist among 25,000 students?', 'للتشابه: كام زوج إجابات موجود بين 25,000 طالب؟'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('ExamHall by the numbers', 'ExamHall بالأرقام'),
          headers: ['Quantity', 'Calculation', 'Result'],
          rows: [
            [t('Paper download at 10:00'), t('25 k × 2 MB = 50 GB in ~60 s → 833 MB/s × 8'), t('≈ 6.7 Gbps (most of the campus uplink)')],
            [t('Pre-loaded over 30 min'), t('50 GB ÷ 1,800 s ≈ 28 MB/s × 8'), t('≈ 220 Mbps')],
            [t('Start requests'), t('25 k starts within ~10 s'), t('≈ 2,500 req/s burst')],
            [t('Answer saves (normal)'), t('25 k ÷ one save per 20 s'), t('≈ 1,250 writes/s')],
            [t('Last two minutes'), t('25 k submits ÷ 120 s ≈ 210/s, plus saves at 3× ≈ 3,750/s'), t('≈ 4 k writes/s, zero loss allowed')],
            [t('Integrity heartbeats'), t('25 k ÷ 30 s'), t('≈ 830 events/s')],
            [t('Answer journal'), t('90 min ÷ 20 s = 270 saves × 2 KB ≈ 0.5 MB per student × 25 k'), t('≈ 13.5 GB per exam (small)')],
            [t('Manual grading'), t('25 k × 10 answers × 1 min = 250 k min ÷ 60 ÷ 100 TAs'), t('≈ 42 hours per TA')],
            [t('Similarity check'), t('25,000 × 24,999 ÷ 2 ≈ 312 M pairs per question × 10'), t('≈ 3.1 B comparisons')],
          ],
        },
        {
          kind: 'table',
          caption: t('From numbers to decisions', 'من الأرقام للقرارات'),
          headers: ['Number', 'Kind of problem', 'Architectural response', 'Style'],
          rows: [
            [t('6.7 Gbps vs 220 Mbps'), t('A **timing** problem, not a capacity one', 'مشكلة **توقيت**، مش مشكلة سعة'), t('Pre-load encrypted bundles; release only a tiny key at the start.', 'pre-load لنسخ متشفّرة؛ ووقت البداية يتبعت مفتاح صغير بس.'), t('Client-Server via CDN + client cache')],
            [t('2,500 starts/s in 10 s'), t('A **thundering herd**', '**Thundering herd** (كله في نفس اللحظة)'), t('A waiting room with open connections; push the start signal instead of 25 k requests.', 'غرفة انتظار باتصالات مفتوحة؛ وpush لإشارة البداية بدل 25 k طلب.'), t('Server push')],
            [t('4 k writes/s, zero loss'), t('A **durability** problem on unreliable links', 'مشكلة **durability** على اتصالات مش مضمونة'), t('Local journal first, at-least-once sync, idempotent append-only store.', 'journal محلي الأول، وتزامن at-least-once، وstore append-only idempotent.'), t('Messaging (store-and-forward)')],
            [t('3.1 B comparisons, 42 h per TA'), t('A **batch throughput and workflow** problem', 'مشكلة **throughput batch وworkflow**', ), t('Stages: auto-grade → similarity (hash-based candidates) → review queue → publish.', 'مراحل: تصحيح أوتوماتيك ← تشابه (مرشحين بالـ hashing) ← review queue ← نشر.'), t('Pipe-and-Filter')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('Common mistake', 'غلطة شائعة'),
          body: t(
            '“Add more servers for 10:00.” The servers are not the bottleneck: the **uplink and the single second** are. Moving the bytes earlier (pre-load) solves what no number of servers can.',
            '“زوّد سيرفرات الساعة 10:00.” السيرفرات مش هي الـ bottleneck: **الـ uplink والثانية الواحدة** هما المشكلة. إنك تنقل الـ bytes بدري (pre-load) بيحل حاجة مفيش عدد سيرفرات يحلها.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Utility tree: which ones are ASRs?',
      task: t(
        'Rate each scenario (importance, difficulty) and choose the ASRs.',
        'قيّم كل سيناريو (الأهمية، الصعوبة) واختار الـ ASRs.',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['Scenario', '(Importance, Difficulty)', 'Why'],
          rows: [
            [t('QA2 zero lost answers'), t('(H, H)'), t('One lost answer = an appeal and broken trust; Wi-Fi drops are normal.', 'إجابة واحدة ضايعة = تظلم وثقة مكسورة؛ وقطع الواي فاي حاجة عادية.')],
            [t('QA1 start burst'), t('(H, H)'), t('Everyone in one second, over a shared uplink.', 'الكل في ثانية واحدة، على uplink مشترك.')],
            [t('QA3 fair time'), t('(H, M)'), t('Clocks and suspended tabs are tricky, but the server clock solves most of it.', 'الساعات والتابات المتعلقة صعبة، بس ساعة السيرفر بتحل معظمها.')],
            [t('QA5 integrity'), t('(H, M)'), t('Encryption is known; key timing and shuffling need care.', 'التشفير معروف؛ بس توقيت المفتاح والتلخبط محتاجين حرص.')],
            [t('QA4 availability'), t('(H, M)'), t('Standard replication, plus the client survives alone.', 'replication عادي، والـ client بيعرف يكمّل لوحده.')],
            [t('QA6 correct results'), t('(H, L)'), t('Transactions and audit tables are well-known techniques.', 'الـ transactions وجداول المراجعة حلول معروفة.')],
            [t('QA7 new question type'), t('(M, M)'), t('Matters for lecturers, not for exam day.', 'مهمة للدكاترة، مش ليوم الامتحان.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('ASRs for ExamHall', 'الـ ASRs بتاعة ExamHall'),
          body: t('**QA2 · QA1 · QA3 · QA5 + C1 (regulations) + C3 (network)**.', '**QA2 · QA1 · QA3 · QA5 + C1 (اللوايح) + C3 (الشبكة)**.'),
        },
      ],
    },

    part(t('Stage 2 · Decomposition', 'المرحلة 2 · التقسيم')),
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'First-level subsystems, each with its criterion',
      task: t(
        'Split ExamHall into 10–12 subsystems with responsibility, dominant QA and the criterion that justifies each split.',
        'قسّم ExamHall لـ 10–12 subsystem بالمسؤولية والـ QA الغالبة والمعيار اللي بيبرر كل تقسيمة.',
      ),
      hints: [t('The thing that happens at 10:00 and the thing that happens over the next two days (grading) have very different QA profiles.', 'اللي بيحصل الساعة 10:00 واللي بيحصل في اليومين اللي بعدها (التصحيح) ليهم QA profiles مختلفة جدًا.')],
      answer: [
        {
          kind: 'table',
          headers: ['#', 'Subsystem', 'Responsibility', 'Dominant QA', 'Criterion'],
          rows: [
            [t('S1'), t('Student exam app'), t('Render, local journal, encrypted bundle, timer display', 'العرض، والـ journal المحلي، والنسخة المتشفّرة، وعرض التايمر'), t('Performance, offline'), t('Different QA profile', 'QA profile مختلف')],
            [t('S2'), t('Staff portal'), t('Authoring, monitoring, grading UI', 'كتابة الأسئلة، والمراقبة، وواجهة التصحيح'), t('Usability'), t('Different users', 'مستخدمين مختلفين')],
            [t('S3'), t('Gateway + admission'), t('SSO, waiting room, rate limits', 'SSO، وغرفة الانتظار، وrate limits'), t('Security, burst'), t('Different QA profile', 'QA profile مختلف')],
            [t('S4'), t('Identity & Enrolment'), t('Who may sit which exam; accommodations', 'مين يدخل أنهي امتحان؛ والتسهيلات'), t('Correctness'), t('Bounded context', 'Bounded context')],
            [t('S5'), t('Question Bank'), t('Questions, versions, question types', 'الأسئلة، والإصدارات، وأنواع الأسئلة'), t('Modifiability'), t('Bounded context + information hiding of question types', 'Bounded context + إخفاء أنواع الأسئلة')],
            [t('S6'), t('Exam Delivery'), t('Build per-student versions, encrypt, push to CDN, release keys', 'بناء نسخة لكل طالب، والتشفير، والرفع على الـ CDN، وتسليم المفاتيح'), t('Burst, integrity'), t('Different QA profile', 'QA profile مختلف')],
            [t('S7'), t('Exam Session'), t('Start, server deadline, extensions, submit', 'البداية، ونهاية السيرفر، والتمديدات، والتسليم'), t('Consistency of time'), t('Bounded context', 'Bounded context')],
            [t('S8'), t('Answer Capture'), t('Idempotent save, append-only answer log, events', 'حفظ idempotent، وlog إجابات append-only، وevents'), t('Durability'), t('Different QA profile', 'QA profile مختلف')],
            [t('S9'), t('Integrity'), t('Signals, rules, proctor alerts', 'الـ signals، والقواعد، وتنبيهات المراقبين'), t('Throughput, privacy'), t('Information hiding (rules change every term)', 'Information hiding (القواعد بتتغير كل ترم)')],
            [t('S10'), t('Grading pipeline'), t('Auto-grade, similarity, review queue', 'تصحيح أوتوماتيك، وتشابه، وreview queue'), t('Throughput'), t('Different QA profile + rate of change', 'QA profile مختلف + سرعة تغيير')],
            [t('S11'), t('Results & Appeals'), t('Gradebook, publish, audit', 'الـ gradebook، والنشر، والمراجعة'), t('Correctness, auditability'), t('Bounded context', 'Bounded context')],
            [t('S12'), t('Event delivery'), t('Durable bus for answers, submissions, signals', 'bus دايم للإجابات والتسليمات والـ signals'), t('Reliability, decoupling'), t('Middleware', 'Middleware')],
          ],
        },
        {
          kind: 'diagram',
          id: 'case-exam',
          title: t('ExamHall containers (C4 Level 2)', 'الـ containers بتاعة ExamHall (C4 Level 2)'),
          caption: t(
            'The heavy bytes leave **before** the exam (CDN pre-load). During the exam only tiny messages travel: start signal, answer saves, signals. After the exam the grading pipeline takes over.',
            'الـ bytes التقيلة بتتحرك **قبل** الامتحان (pre-load من الـ CDN). وأثناء الامتحان رسايل صغيرة بس هي اللي بتتحرك: إشارة البداية، وحفظ الإجابات، والـ signals. وبعد الامتحان الـ grading pipeline بتستلم.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Check the decomposition: traceability',
      task: t(
        'Trace FR3 (start), FR4 (auto-save), FR5 (timer), FR7 (manual grading), QA2 and QA5 to the subsystems. Which subsystem appears most, and is that a problem?',
        'تتبّع FR3 (البداية) وFR4 (الحفظ الأوتوماتيك) وFR5 (التايمر) وFR7 (التصحيح اليدوي) وQA2 وQA5 على الـ subsystems. أنهي subsystem ظاهر أكتر، وده مشكلة ولا لأ؟',
      ),
      answer: [
        {
          kind: 'table',
          caption: t('● primary · ○ contributes', '● أساسي · ○ مساهم'),
          headers: ['Req.', 'S1', 'S3', 'S4', 'S6', 'S7', 'S8', 'S10', 'S11', 'S12'],
          rows: [
            [t('FR3 Start'), t('●'), t('●'), t('○'), t('●'), t('●'), t(''), t(''), t(''), t('')],
            [t('FR4 Auto-save'), t('●'), t('○'), t(''), t(''), t('○'), t('●'), t(''), t(''), t('●')],
            [t('FR5 Timer'), t('○'), t(''), t('○'), t(''), t('●'), t(''), t(''), t(''), t('')],
            [t('FR7 Manual grading'), t(''), t(''), t(''), t(''), t(''), t('○'), t('●'), t('○'), t('○')],
            [t('QA2 Zero loss'), t('●'), t(''), t(''), t(''), t(''), t('●'), t(''), t(''), t('●')],
            [t('QA5 Integrity'), t('○'), t('●'), t('●'), t('●'), t(''), t(''), t(''), t(''), t('')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('A heavy client, again', 'client تقيل تاني'),
          body: t(
            'S1 appears in five rows, just as Streamify’s client did. That is intentional: the most valuable data is born on the device, so the device must **keep it safe on its own** until the server confirms it.',
            'الـ S1 ظاهر في خمس صفوف، زي الـ client في Streamify بالظبط. وده مقصود: أغلى داتا بتتولد على الجهاز، فالجهاز لازم **يحافظ عليها لوحده** لحد ما السيرفر يأكّد.',
          ),
        },
      ],
    },

    part(t('Stage 3 · Elements', 'المرحلة 3 · العناصر')),
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Component and connector catalog',
      task: t(
        'List the key client-side and backend components with provided and required interfaces, then the connectors and their properties.',
        'اكتب الـ components الأساسية في الـ client والـ backend بالـ provided والـ required interfaces، وبعدين الـ connectors وخصائصهم.',
      ),
      hints: [t('The answer save looks synchronous (it gets an acknowledgement), but what really protects the answer?', 'حفظ الإجابة شكله متزامن (بياخد تأكيد)، بس إيه اللي بيحمي الإجابة فعلًا؟')],
      answer: [
        {
          kind: 'table',
          caption: t('Components', 'الـ Components'),
          headers: ['Element', 'Responsibility', 'Provided', 'Required'],
          rows: [
            [t('Bundle Loader (client)'), t('Downloads and stores the encrypted version before the start', 'بينزّل النسخة المتشفّرة ويخزّنها قبل البداية'), t('`prefetch(examId)`'), t('CDN')],
            [t('Answer Journal (client)'), t('Appends every answer change locally with a sequence number', 'بيسجّل كل تغيير إجابة محليًا ومعاه رقم تسلسل'), t('`record(qId, answer)` → seq'), t('Browser storage')],
            [t('Sync Agent (client)'), t('Sends unacknowledged entries, retries with back-off', 'بيبعت اللي متأكدش، وبيعيد مع back-off'), t('–'), t('Answer API')],
            [t('Start Service'), t('Checks enrolment, sends key + absolute server deadline', 'بيتأكد من التسجيل، وبيبعت المفتاح + نهاية الامتحان بوقت السيرفر'), t('start signal over the waiting-room push'), t('Enrolment, key store')],
            [t('Answer Service'), t('Idempotent append on (session, question, seq); outbox event', 'إضافة idempotent على (session, question, seq)؛ وevent عن طريق outbox'), t('`save(sessionId, qId, seq, answer)`'), t('Answer log, bus')],
            [t('Results Service'), t('Gradebook, atomic publish, audited changes', 'الـ gradebook، والنشر الذرّي، والتغييرات المتسجلة'), t('`publish(courseId)` · `appeal(gradeId)`'), t('Results DB')],
          ],
        },
        {
          kind: 'table',
          caption: t('Connectors', 'الـ Connectors'),
          headers: ['Connector', 'Between', 'Properties', 'Points to style'],
          rows: [
            [t('CDN HTTPS download'), t('Client ← CDN'), t('Cacheable, resumable, **before** the exam', 'قابل للكاش، ينفع يكمّل، **قبل** الامتحان'), t('Client-Server (+ CDN)')],
            [t('Waiting-room push'), t('Server → 25 k clients'), t('Persistent connections, one broadcast at 10:00', 'اتصالات دايمة، وbroadcast واحد الساعة 10:00'), t('Server push')],
            [t('Answer save + ack'), t('Sync Agent → Answer Service'), t('Backed by the local journal: store-and-forward, at-least-once', 'وراه الـ journal المحلي: store-and-forward، at-least-once'), t('Messaging (client-side queue)')],
            [t('Event bus'), t('Answer/Session → Integrity, Grading'), t('Async, durable, ordered per session', 'غير متزامن، دايم، مترتب لكل session'), t('Messaging')],
            [t('Dataset handoff'), t('Grading stage → next stage'), t('Durable queues, re-runnable', 'queues دايمة، ينفع تتعاد'), t('Pipe-and-Filter')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Data stores',
      task: t(
        'Pick a store for question banks, exam bundles, the client journal, the server answer log, sessions and timers, integrity signals and grades. Justify each from the data’s characteristics.',
        'اختار store لبنوك الأسئلة، ونسخ الامتحان، والـ journal بتاع الـ client، والـ answer log على السيرفر، والـ sessions والتايمرات، والـ signals، والدرجات. وبرّر كل واحد من خصائص الداتا.',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['Data', 'Characteristics', 'Store', 'Rationale'],
          rows: [
            [t('Question banks'), t('Versioned, edited by lecturers', 'بإصدارات، والدكاترة بيعدّلوها'), t('Document store with versions'), t('Each question type has its own shape.', 'كل نوع سؤال ليه شكل مختلف.')],
            [t('Exam bundles'), t('Immutable once built, encrypted, read once per student', 'مبيتغيرش بعد ما يتبني، ومتشفّر، وبيتقري مرة لكل طالب'), t('Object store + CDN'), t('Cheap, cacheable, spreads the download.', 'رخيص، وينفع يتكيّش، وبيوزّع الـ download.')],
            [t('Client journal'), t('Must survive a reload or Wi-Fi loss', 'لازم يعيش بعد reload أو قطع واي فاي'), t('Browser storage (IndexedDB)'), t('The first durable copy of every answer.', 'أول نسخة دايمة من كل إجابة.')],
            [t('Server answer log'), t('Append-only, keyed by (session, question, seq)', 'Append-only، بمفتاح (session, question, seq)'), t('Partitioned wide-column / log store'), t('Dedupe and “highest seq wins” are natural.', 'شيل المكرر و“أعلى seq تكسب” بيبقوا طبيعيين.')],
            [t('Sessions & deadlines'), t('Strongly consistent, small', 'consistency قوية، وصغيرة'), t('Relational'), t('Extensions are transactions with an audit row.', 'التمديدات transactions ومعاها صف مراجعة.')],
            [t('Integrity signals'), t('Time series, short retention (C4)', 'time series، واحتفاظ قصير (C4)'), t('Log / time-series store with TTL'), t('Deleted after the appeal period.', 'بتتمسح بعد فترة التظلمات.')],
            [t('Grades'), t('Money-like: must be exact, audited', 'زي الفلوس: لازم تبقى مظبوطة ومتسجلة'), t('Relational + audit table'), t('Atomic publish per course; appeals.', 'نشر ذرّي لكل كورس؛ وتظلمات.')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Key interaction: “10:00:00 — everyone presses Start”',
      task: t(
        'Trace the start of the exam and the first saved answer. Mark sync and async steps and fit the start into QA1’s 3 s budget. Then write 3–4 derived constraints.',
        'تتبّع بداية الامتحان وأول إجابة بتتحفظ. علّم الخطوات الـ sync والـ async وخلي البداية تدخل في الـ 3 ثواني بتوع QA1. وبعدين اكتب 3–4 derived constraints.',
      ),
      hints: [
        t('What if the server tells the clients “go” instead of the clients asking “can I go?”', 'إيه رأيك لو السيرفر قال للـ clients “ابدأوا” بدل ما الـ clients يسألوا “أبدأ؟”'),
        t('Where is the first durable copy of an answer?', 'فين أول نسخة دايمة من الإجابة؟'),
      ],
      answer: [
        {
          kind: 'flow',
          title: t('From waiting room to the first saved answer', 'من غرفة الانتظار لأول إجابة اتحفظت'),
          caption: t('⓪ happens before the exam. ① – ② fit the 3 s budget. ③ is instant for the student; ④ – ⑥ happen in the background.', '⓪ بتحصل قبل الامتحان. و① – ② بيدخلوا في الـ 3 ثواني. و③ لحظية للطالب؛ و④ – ⑥ بيحصلوا في الخلفية.'),
          steps: [
            { icon: 'package', label: '⓪ Pre-load (09:30–09:58)', tone: 'teal', detail: t('Encrypted personal version from the CDN; enrolment checked; clock offset to server measured.', 'النسخة الشخصية المتشفّرة من الـ CDN؛ والتسجيل اتشيّك؛ وفرق الساعة مع السيرفر اتقاس.') },
            { icon: 'megaphone', label: '① Start push (10:00:00)', tone: 'blue', detail: t('Over the open waiting-room connections: key + absolute server deadline. ~1.5 s to reach 25 k clients.', 'على اتصالات غرفة الانتظار المفتوحة: المفتاح + النهاية بوقت السيرفر. حوالي 1.5 ثانية توصل لـ 25 k client.') },
            { icon: 'lock', label: '② Decrypt + render', tone: 'blue', detail: t('Local, no network. ~0.5 s.', 'محلي، من غير نت. حوالي 0.5 ثانية.') },
            { icon: 'notebook', label: '③ Journal the answer', tone: 'violet', detail: t('Written locally with seq = 1. The student never waits for the network.', 'بتتكتب محليًا بـ seq = 1. والطالب عمره ما يستنى النت.') },
            { icon: 'refresh', label: '④ Sync + ack', tone: 'amber', detail: t('Sync Agent sends it; the server appends idempotently and acknowledges; retries are harmless.', 'الـ Sync Agent بيبعتها؛ والسيرفر بيضيفها idempotent وبيأكّد؛ والإعادة مفيهاش ضرر.') },
            { icon: 'megaphone', label: '⑤ answer.saved event', tone: 'amber', detail: t('Through the outbox to the bus.', 'عن طريق الـ outbox للـ bus.') },
            { icon: 'eye', label: '⑥ Integrity consumes', tone: 'rose', detail: t('Signals and saves are analysed without slowing the exam.', 'الـ signals والحفظات بتتحلل من غير ما تبطّأ الامتحان.') },
          ],
        },
        {
          kind: 'table',
          caption: t('Derived architectural constraints', 'الـ Derived architectural constraints'),
          headers: ['#', 'Derived constraint', 'Protects'],
          rows: [
            [t('1'), t('The UI never waits for the network to record an answer: local journal first.', 'الواجهة عمرها ما تستنى النت علشان تسجّل إجابة: الـ journal المحلي الأول.'), t('QA2, QA4')],
            [t('2'), t('Sync is at-least-once; the server dedupes on (session, question, seq), highest seq wins.', 'التزامن at-least-once؛ والسيرفر بيشيل المكرر على (session, question, seq)، وأعلى seq تكسب.'), t('QA2')],
            [t('3'), t('Time is decided by the server: an absolute deadline; the client only displays it.', 'الوقت السيرفر هو اللي بيقرره: نهاية بوقت مطلق؛ والـ client بيعرضها بس.'), t('QA3, C1')],
            [t('4'), t('No question is readable before the start: encrypted bundles, keys only at the start.', 'مفيش سؤال يتقري قبل البداية: نسخ متشفّرة، والمفاتيح عند البداية بس.'), t('QA5')],
          ],
        },
      ],
    },

    part(t('Stage 4 · Styles', 'المرحلة 4 · الـ Styles')),
    {
      kind: 'practice',
      stage: 'Stage 4 · Style selection',
      title: 'Style fit matrix',
      task: t(
        'Rate the five styles for each subsystem group (●●● · ●● · ● · ○ · ✕) and choose, naming the ASR or constraint behind every choice.',
        'قيّم الخمس styles لكل مجموعة subsystems (●●● · ●● · ● · ○ · ✕) واختار، واذكر الـ ASR أو الـ constraint ورا كل اختيار.',
      ),
      hints: [t('In a campus lab, 200 students sit next to each other. Would P2P sharing of the exam bundle between their machines be a good idea?', 'في معمل الكلية 200 طالب قاعدين جنب بعض. هل مشاركة نسخة الامتحان P2P بين أجهزتهم فكرة كويسة؟')],
      answer: [
        {
          kind: 'table',
          caption: t('●●● strong · ●● good · ● possible · ○ supporting · ✕ poor', '●●● قوي · ●● كويس · ● ممكن · ○ مساعد · ✕ ضعيف'),
          headers: ['Subsystem', 'C-S', 'Layered', 'P2P', 'P&F', 'Msg', 'Chosen · because'],
          rows: [
            [t('S1 student app (internal)'), t('–'), t('●●●'), t('–'), t('○'), t('○'), t('Layered: UI / exam engine / journal + crypto / browser storage', 'Layered: UI / exam engine / journal + crypto / تخزين الـ browser')],
            [t('S6 content delivery'), t('●●● (CDN)'), t('–'), t('✕'), t('–'), t('–'), t('Client-Server via CDN + pre-load (QA1, C3)', 'Client-Server عن طريق CDN + pre-load (QA1 وC3)')],
            [t('S4, S7, S11 sessions, enrolment, results'), t('●●●'), t('●●'), t('✕'), t('✕'), t('○'), t('Client-Server: one authority for time and grades (QA3, QA6, C1)', 'Client-Server: سلطة واحدة للوقت والدرجات (QA3 وQA6 وC1)')],
            [t('S8 answer capture'), t('●'), t('–'), t('✕'), t('–'), t('●●●'), t('Messaging / store-and-forward (QA2)', 'Messaging / store-and-forward (QA2)')],
            [t('S9 integrity signals'), t('–'), t('–'), t('✕'), t('●'), t('●●●'), t('Messaging pub/sub (decoupled analysis)', 'Messaging pub/sub (تحليل منفصل)')],
            [t('S10 grading'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Pipe-and-Filter (throughput, QA7)', 'Pipe-and-Filter (throughput وQA7)')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('Why P2P is rejected here', 'ليه الـ P2P مرفوض هنا'),
          body: t(
            'In Streamify P2P was rejected for metadata because peers can’t be trusted with **authority**. Here it is worse: a channel between students’ machines during an exam **is** the attack. It breaks QA5 by design, and there is no bandwidth problem left once bundles are pre-loaded.',
            'في Streamify الـ P2P اترفض للـ metadata لأن الـ peers مينفعش نأمّنهم على **السلطة**. هنا الوضع أسوأ: قناة بين أجهزة الطلاب أثناء الامتحان **هي** الهجوم نفسه. بتكسر QA5 من التصميم، ومفيش مشكلة bandwidth أصلًا بعد الـ pre-load.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Decisions',
      title: 'Write three ADRs',
      task: t(
        'Write ADRs for (1) how the exam content reaches students, (2) how answers are captured, (3) how grading is organised. Each with at least two rejected alternatives.',
        'اكتب ADRs لـ (1) محتوى الامتحان بيوصل للطلاب إزاي، و(2) الإجابات بتتحفظ إزاي، و(3) التصحيح متنظّم إزاي. وكل واحد فيه على الأقل بديلين مرفوضين.',
      ),
      answer: [
        {
          kind: 'cards',
          columns: 3,
          items: [
            {
              icon: 'package',
              title: 'ADR-01 · Pre-load encrypted bundles, push the key at start',
              tag: 'ACCEPTED',
              tone: 'teal',
              body: t(
                '**Context:** QA1, QA5, C3 (6.7 Gbps at 10:00). **Decision:** build one encrypted version per student, pre-load from 09:30 via CDN, push key + deadline over the waiting-room connections at 10:00. **Rejected:** ✕ download at start (saturates the uplink) · ✕ fetch questions one by one (every click needs the network; an outage stops the exam) · ✕ unencrypted pre-load (leaks the paper). **Consequences:** fast, outage-tolerant start; but the key push is now critical, and question edits lock 1 h before the exam.',
                '**Context:** QA1 وQA5 وC3 (6.7 Gbps الساعة 10:00). **Decision:** نبني نسخة متشفّرة لكل طالب، وpre-load من 09:30 عن طريق الـ CDN، وpush للمفتاح + النهاية على اتصالات غرفة الانتظار الساعة 10:00. **Rejected:** ✕ download عند البداية (بيملّى الـ uplink) · ✕ سؤال سؤال من السيرفر (كل click محتاج نت؛ والقطع يوقّف الامتحان) · ✕ pre-load من غير تشفير (الامتحان يتسرّب). **Consequences:** بداية سريعة وبتستحمل القطع؛ بس الـ push بتاع المفتاح بقى نقطة حرجة، وتعديل الأسئلة يتقفل قبل الامتحان بساعة.',
              ),
            },
            {
              icon: 'notebook',
              title: 'ADR-02 · Local journal + at-least-once sync + idempotent log',
              tag: 'ACCEPTED',
              tone: 'violet',
              body: t(
                '**Context:** QA2 zero loss, Wi-Fi drops, 4 k writes/s at the end. **Decision:** every change journaled locally with a seq; Sync Agent retries until acknowledged; server appends on (session, question, seq), highest seq wins; outbox → bus. **Rejected:** ✕ save only on submit (one failure loses 90 min) · ✕ blocking synchronous save (Wi-Fi drop freezes the student) · ✕ last-write-wins without seq (a late retry overwrites a newer answer). **Consequences:** offline tolerance, zero loss; but duplicates to dedupe and a grace-window policy for answers journaled before the deadline but synced after it.',
                '**Context:** QA2 صفر فقد، وقطع واي فاي، و4 k كتابة في الثانية في الآخر. **Decision:** كل تغيير يتسجّل محليًا بـ seq؛ والـ Sync Agent يعيد لحد التأكيد؛ والسيرفر يضيف على (session, question, seq) وأعلى seq تكسب؛ outbox ← bus. **Rejected:** ✕ الحفظ عند التسليم بس (فشل واحد يضيّع 90 دقيقة) · ✕ حفظ متزامن بيوقّف الواجهة (قطع الواي فاي يجمّد الطالب) · ✕ آخر كتابة تكسب من غير seq (إعادة متأخرة تكتب فوق إجابة أحدث). **Consequences:** بيستحمل الـ offline، وصفر فقد؛ بس فيه تكرار لازم يتشال، وpolicy لفترة سماح للإجابات اللي اتسجلت قبل النهاية واتزامنت بعدها.',
              ),
            },
            {
              icon: 'workflow',
              title: 'ADR-03 · Grading as Pipe-and-Filter',
              tag: 'ACCEPTED',
              tone: 'lime',
              body: t(
                '**Context:** 3.1 B comparisons, 250 k manual items, new question types (QA7). **Decision:** auto-grade → similarity (hash-based candidate pairs) → manual review queue → moderation → publish, linked by durable queues. **Rejected:** ✕ one grading service doing everything (a new type means redeploying all of it) · ✕ grading inside the session service (loads the exam path during the exam). **Consequences:** add a grader as a new filter; re-run after fixing a wrong answer key; latency of hours to days, which the regulations accept.',
                '**Context:** 3.1 B مقارنة، و250 k إجابة يدوي، وأنواع أسئلة جديدة (QA7). **Decision:** تصحيح أوتوماتيك ← تشابه (أزواج مرشحة بالـ hashing) ← review queue يدوي ← moderation ← نشر، ومربوطين بـ queues دايمة. **Rejected:** ✕ service واحدة بتعمل كل حاجة (نوع جديد يعني تنشرها كلها تاني) · ✕ التصحيح جوّه الـ session service (بيحمّل مسار الامتحان أثناء الامتحان). **Consequences:** تضيف مصحح كـ filter جديد؛ وتعيد التشغيل بعد تصليح نموذج إجابة غلط؛ والتأخير ساعات لأيام، واللوايح بتقبل ده.',
              ),
            },
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Evaluation',
      title: 'ATAM-lite: sensitivity, trade-offs, risks',
      task: t(
        'Name two sensitivity points, two trade-off points, three risks with mitigations and one non-risk.',
        'اكتب اتنين sensitivity points، واتنين trade-off points، وتلات مخاطر وحلولهم، وnon-risk واحد.',
      ),
      hints: [t('Look for the numbers you picked: the save interval, the grace window, the pre-load start time.', 'دوّر على الأرقام اللي انت اخترتها: فترة الحفظ، وفترة السماح، وميعاد بداية الـ pre-load.')],
      answer: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            { icon: 'gauge', title: 'Sensitivity: save interval (20 s)', tone: 'blue', body: t('Shorter → less at risk on a crashed laptop (QA2) but more writes per second at the end.', 'أقصر ← أقل خطر لو اللابتوب وقع (QA2) بس كتابات أكتر في الثانية في الآخر.') },
            { icon: 'gauge', title: 'Sensitivity: grace window after the deadline', tone: 'blue', body: t('Longer → fairer for students who lost Wi-Fi (QA3); shorter → less room for abuse (QA5).', 'أطول ← أعدل للطلاب اللي النت قطع عندهم (QA3)؛ وأقصر ← مساحة أقل للتلاعب (QA5).') },
            { icon: 'scale', title: 'Trade-off: encrypted pre-load', tone: 'violet', body: t('+ fast start, outage tolerance (QA1, QA4) · − the paper sits on 25 k devices; a key leak would expose it.', '+ بداية سريعة وتحمّل للقطع (QA1 وQA4) · − الامتحان موجود على 25 k جهاز؛ وتسريب المفتاح يكشفه.') },
            { icon: 'scale', title: 'Trade-off: similarity checking', tone: 'violet', body: t('+ integrity (BD2) · − privacy and false positives, so every flag goes to a human.', '+ نزاهة (BD2) · − خصوصية وإنذارات غلط، فكل flag لازم يروح لإنسان.') },
            { icon: 'alert', title: 'Risk: the key push fails at 10:00', tone: 'rose', body: t('Nobody can start. → Push over existing connections, a fallback pull with jitter, a full rehearsal load test.', 'محدش يقدر يبدأ. ← push على الاتصالات الموجودة، وpull احتياطي بـ jitter، وload test تجريبي كامل.') },
            { icon: 'alert', title: 'Risk: browser storage cleared or private mode', tone: 'rose', body: t('The local journal disappears. → Detect it in the waiting room and block private mode; the server copy covers the rest.', 'الـ journal المحلي يختفي. ← اكتشفه في غرفة الانتظار وامنع الـ private mode؛ ونسخة السيرفر بتغطي الباقي.') },
            { icon: 'alert', title: 'Risk: wrong MCQ answer key', tone: 'rose', body: t('Wrong grades for everyone. → Publish only after moderation; re-run the auto-grade filter after the fix.', 'درجات غلط للكل. ← النشر بعد الـ moderation بس؛ وإعادة تشغيل filter التصحيح بعد التصليح.') },
            { icon: 'check', title: 'Non-risk: grading takes two days', tone: 'lime', body: t('The regulations allow a week; nobody needs grades during the exam.', 'اللوايح بتسمح بأسبوع؛ ومحدش محتاج الدرجات أثناء الامتحان.') },
          ],
        },
      ],
    },

    part(t('Check yourself', 'راجع نفسك')),
    {
      kind: 'myths',
      title: t('Traps in this case', 'فخاخ في الكيس دي'),
      items: [
        { myth: t('“Trust the laptop clock for the timer.”', '“اعتمد على ساعة اللابتوب في التايمر.”'), fact: t('Clocks are wrong and tabs get suspended. The server sends an **absolute deadline**; the client only counts down to it.', 'الساعات بتغلط والتابات بتتعلق. السيرفر بيبعت **نهاية بوقت مطلق**؛ والـ client بيعدّ لها بس.') },
        { myth: t('“Save synchronously on every keystroke.”', '“احفظ بشكل متزامن مع كل حرف.”'), fact: t('That freezes the UI on bad Wi-Fi and multiplies the load. Journal locally, sync in the background.', 'ده بيجمّد الواجهة على واي فاي وحش وبيضاعف الحمل. سجّل محليًا وزامن في الخلفية.') },
        { myth: t('“Retries can’t hurt answers.”', '“الإعادة مش هتضر الإجابات.”'), fact: t('A late retry of an old answer can overwrite a newer one, unless saves carry a **sequence number**.', 'إعادة متأخرة لإجابة قديمة ممكن تكتب فوق إجابة أحدث، إلا لو الحفظ معاه **رقم تسلسل**.') },
        { myth: t('“Grade at submit time so results are instant.”', '“صحح وقت التسليم علشان النتيجة تطلع على طول.”'), fact: t('It loads the exam path at its busiest moment and skips moderation. Grading is a separate pipeline after the exam.', 'ده بيحمّل مسار الامتحان في أزحم لحظة وبيتخطى الـ moderation. التصحيح pipeline منفصلة بعد الامتحان.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('What’s different from Streamify, and why', 'إيه المختلف عن Streamify وليه'),
      body: t(
        'Both systems push heavy, immutable content close to the user before it is needed (Streamify’s cache and prefetch, ExamHall’s pre-load). But Streamify’s load is spread over the day and a lost play event is a small problem. ExamHall’s load lands in **one second**, the **user creates the critical data**, and **time itself is a requirement**. So the client journal and server-owned time become first-class elements, and P2P is rejected for integrity rather than cost.',
        'الاتنين بيقرّبوا المحتوى التقيل اللي مبيتغيرش من المستخدم قبل ما يحتاجه (الكاش والـ prefetch في Streamify، والـ pre-load في ExamHall). بس حمل Streamify متوزع على اليوم، وevent تشغيل ضايع مشكلة صغيرة. أما حمل ExamHall فبينزل في **ثانية واحدة**، و**المستخدم هو اللي بيعمل الداتا المهمة**، و**الوقت نفسه متطلب**. فالـ journal في الـ client والوقت اللي ملك السيرفر بقوا عناصر أساسية، والـ P2P اترفض علشان النزاهة مش التكلفة.',
      ),
    },
  ],
  keyTerms: [
    { term: 'Thundering herd', definition: t('Many clients hitting the same resource at the same instant, e.g. 25 k students pressing Start at 10:00:00.', 'clients كتير بيضربوا نفس المورد في نفس اللحظة، زي 25 k طالب بيدوسوا Start الساعة 10:00:00.') },
    { term: 'Pre-loading', definition: t('Moving heavy content to the client before it is needed, so the critical moment only moves a tiny key.', 'نقل المحتوى التقيل للـ client قبل ما يتحتاج، علشان اللحظة الحرجة ميتنقلش فيها غير مفتاح صغير.') },
    { term: 'Local answer journal', definition: t('An append-only log on the device that holds every answer change until the server acknowledges it.', 'log append-only على الجهاز بيشيل كل تغيير إجابة لحد ما السيرفر يأكّده.') },
    { term: 'Server-authoritative time', definition: t('The server decides the deadline as an absolute time; client clocks are only used for display.', 'السيرفر هو اللي بيحدد النهاية بوقت مطلق؛ وساعات الـ clients للعرض بس.') },
    { term: 'Grace window', definition: t('A short period after the deadline in which answers journaled before the deadline may still be synced.', 'فترة قصيرة بعد النهاية ينفع فيها الإجابات اللي اتسجلت قبل النهاية تتزامن.') },
    { term: 'Sequence number (seq)', definition: t('A per-answer counter so the server can drop duplicates and let the newest version win.', 'عدّاد لكل إجابة علشان السيرفر يقدر يرمي المكرر ويخلي أحدث نسخة تكسب.') },
  ],
  recap: [
    t('ExamHall’s defining facts: 25 k starts in one second, zero lost answers on bad Wi-Fi, and fair, server-owned time.', 'الحقايق اللي بتعرّف ExamHall: 25 k بداية في ثانية واحدة، وصفر إجابات ضايعة على واي فاي وحش، ووقت عادل ملك السيرفر.'),
    t('Pre-load encrypted bundles via a CDN; at 10:00 push only the key and the deadline.', 'pre-load لنسخ متشفّرة عن طريق CDN؛ والساعة 10:00 push للمفتاح والنهاية بس.'),
    t('Answers: local journal first, at-least-once sync, idempotent append keyed by (session, question, seq).', 'الإجابات: journal محلي الأول، وتزامن at-least-once، وإضافة idempotent بمفتاح (session, question, seq).'),
    t('Client-Server + Layered for sessions and results; Messaging for answers and signals; Pipe-and-Filter for grading.', 'Client-Server + Layered للـ sessions والنتايج؛ وMessaging للإجابات والـ signals؛ وPipe-and-Filter للتصحيح.'),
    t('P2P is rejected because a channel between students’ machines is exactly what integrity forbids.', 'الـ P2P مرفوض لأن قناة بين أجهزة الطلاب هي بالظبط اللي النزاهة بتمنعه.'),
  ],
}
