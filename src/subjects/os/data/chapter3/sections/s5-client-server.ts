import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Client–server communication: sockets, RPC, pipes (ordinary & named), and Java RMI. */
export const clientServer: Section = {
  id: 'c3-client-server',
  chapterId: 'chapter-3',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Client–Server Communication',
  shortTitle: 'Client–Server',
  examWeight: 'high',
  tldr: t(
    'Beyond shared memory and message passing, client–server systems rely on four mechanisms: Sockets (IP:port endpoints), RPC (networked procedure calls via marshalling stubs), Pipes (ordinary one-way parent–child vs named bidirectional FIFOs), and Java RMI (remote object method calls via stub & skeleton).',
    'بالإضافة إلى الـ shared memory والـ message passing، أنظمة الـ client–server بتعتمد على 4 تقنيات: الـ Sockets (عنوان IP:port)، والـ RPC (استدعاء دوال عبر الشبكة بـ stubs والـ marshalling)، والـ Pipes (عادية باتجاه واحد بين أب وابن مقابل named pipes باتجاهين)، والـ RMI في Java (استدعاء methods على remote objects عبر stub مع skeleton).',
  ),
  summary: t(
    'The four client–server communication techniques: sockets (IP + port, well-known vs ephemeral ports, loopback, TCP vs UDP in Java), RPC (stubs and why marshalling is needed), pipes (half- vs full-duplex, ordinary vs named in UNIX & Windows), and Java RMI compared directly against RPC.',
    'التقنيات الأربعة للتواصل في أنظمة الـ client–server: الـ sockets (الـ IP والـ port، والـ TCP مقابل الـ UDP في Java)، والـ RPC (الـ stubs وأهمية الـ marshalling)، والـ pipes (الفرق بين half-duplex و full-duplex، والـ ordinary مقابل الـ named في UNIX والـ Windows)، والـ Java RMI ومقارنته بالـ RPC.',
  ),
  estimatedMinutes: 14,
  quizId: 'quiz-c3-client-server',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'While shared memory and message passing also work in client–server architectures, operating systems add **four specialized client–server techniques**: ==Sockets==, ==Remote Procedure Calls (RPC)==, ==Pipes==, and ==Remote Method Invocation (RMI)==.',
        'رغم إن الـ shared memory والـ message passing شغالين في أنظمة الـ client–server، أنظمة التشغيل بتضيف **4 تقنيات متخصصة**: ==الـ Sockets==، و==الـ Remote Procedure Calls (RPC)==، و==الـ Pipes==، و==الـ Remote Method Invocation (RMI)==.',
      ),
    },

    part(t('Sockets', 'الـ Sockets')),
    {
      kind: 'flow',
      title: t('Socket communication across a network', 'التواصل عبر الشبكة باستخدام الـ Sockets'),
      caption: t(
        'A **socket** is an ==endpoint for communication== identified by an **IP address concatenated with a port number**. Two communicating processes over a network always employ a **pair of sockets**.',
        'الـ **socket** هو ==نقطة نهاية للتواصل (endpoint for communication)== بيتعرّف بـ **IP address متصل بـ port number**. وأي عمليتين بيتواصلوا عبر الشبكة بيستخدموا **زوج من الـ sockets**.',
      ),
      steps: [
        { icon: 'laptop', label: 'Client · 146.86.5.20:1625', detail: t('Assigned an arbitrary **ephemeral port (> 1024)** such as `1625`.', 'بياخد **port مؤقت أكبر من 1024** (ephemeral port) زي `1625`.'), tone: 'cyan' },
        { icon: 'globe', label: 'Network', detail: t('Packets flow between the two socket endpoints.', 'البيانات بتتنقل بين نقطتَي الاتصال.'), tone: 'violet' },
        { icon: 'server', label: 'Server · 161.25.19.8:80', detail: t('Listens on a **well-known port (< 1024)** such as HTTP port `80`.', 'بيسمع على **well-known port أقل من 1024** زي port `80` لخدمة HTTP.'), tone: 'amber' },
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: 'IP:port', label: t('Endpoint format — e.g. `161.25.19.8:1625` = port 1625 on host 161.25.19.8', 'صيغة عنوان الـ socket — مثلًا `161.25.19.8:1625` يعني port 1625 على الجهاز 161.25.19.8'), tone: 'cyan', icon: 'link' },
        { value: '< 1024', label: t('Well-known ports for standard services (HTTP `80`, SSH `22`, FTP `21`); clients use ephemeral ports `> 1024`', 'الـ well-known ports للخدمات القياسية (HTTP `80`، والـ SSH `22`، والـ FTP `21`)؛ والـ clients بتستخدم ports مؤقتة أكبر من `1024`'), tone: 'amber', icon: 'shield' },
        { value: '127.0.0.1', label: t('Loopback address: lets a client and server on the same host communicate locally', 'عنوان الـ loopback: بيسمح لـ client مع server على نفس الجهاز يتواصلوا محليًا كعنوان للجهاز نفسه'), tone: 'teal', icon: 'repeat' },
      ],
    },
    {
      kind: 'cards',
      columns: 3,
      intro: t('Java provides three socket classes:', 'لغة Java بتوفّر 3 أنواع من الـ sockets:'),
      items: [
        {
          icon: 'cable',
          tag: 'TCP',
          title: 'Socket',
          body: t('**Connection-oriented (TCP)**: establishes a reliable, ordered stream connection before exchanging bytes.', '**متصل (Connection-oriented — TCP)**: بيعمل اتصال موثوق ومرتّب الأول قبل إرسال البيانات.'),
          tone: 'cyan',
        },
        {
          icon: 'send',
          tag: 'UDP',
          title: 'DatagramSocket',
          body: t('**Connectionless (UDP)**: sends standalone datagram packets with lower overhead and no handshake.', '**غير متصل (Connectionless — UDP)**: بيبعت حزم مستقلة بتكلفة أقل وبدون إنشاء اتصال مسبق.'),
          tone: 'violet',
        },
        {
          icon: 'radio',
          tag: 'group',
          title: 'MulticastSocket',
          body: t('Subclass of `DatagramSocket` that sends data to **multiple recipients** simultaneously.', 'نسخة من `DatagramSocket` بتبعت البيانات لـ **أكتر من مستقبل** في نفس الوقت.'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'code',
      title: 'Java DateServer — core socket loop',
      language: 'java',
      code: `ServerSocket sock = new ServerSocket(6013);          // listen on port 6013
while (true) {
    Socket client = sock.accept();                   // block until a client connects
    PrintWriter pout = new PrintWriter(client.getOutputStream(), true);
    pout.println(new java.util.Date().toString());   // send current date
    client.close();                                  // close & resume listening
}`,
      caption: t(
        'Core pattern: bind to port `6013`, `accept()` a client, write the date to its output stream, close the client socket, and loop.',
        'النمط الأساسي: استماع على port `6013`، استقبال اتصال بـ `accept()`، كتابة التاريخ، قفل الـ socket، والرجوع للاستماع تاني.',
      ),
    },

    part(t('Remote procedure calls (RPC)', 'استدعاء الإجراءات عن بُعد — RPC')),
    {
      kind: 'flow',
      title: t('Execution of an RPC across networked systems', 'خطوات تنفيذ الـ RPC عبر الشبكة'),
      caption: t(
        '==RPC== abstracts procedure calls between processes on **separate networked systems** (using ports to distinguish services). A **stub** acts as the client-side proxy hiding the network details.',
        'الـ ==RPC== بيخلّي استدعاء الدوال بين processes على **أجهزة منفصلة عبر شبكة** يبان كأنه استدعاء محلي عادي (مع استخدام الـ ports للتمييز بين الخدمات). والـ **stub** هو الوكيل (proxy) اللي بيخفي تفاصيل الشبكة.',
      ),
      steps: [
        { icon: 'code', label: 'Client calls procedure', detail: t('Looks identical to a normal local function call.', 'بتظهر في الكود زي أي استدعاء محلي عادي.'), tone: 'cyan' },
        {
          icon: 'package',
          label: 'Client-side stub',
          detail: t('Does **all three jobs**: (1) ==locates the port on the server==, (2) ==marshals (packs) parameters== into network-transmittable form, and (3) ==transmits the message== to the server-side stub.', 'بيقوم بـ **تلات مهام أساسية**: (1) ==تحديد الـ port على الـ server==، و(2) ==عمل marshalling (تحزيم) للـ parameters== في صورة صالحة للنقل عبر الشبكة، و(3) ==إرسال الرسالة== للـ server-side stub.'),
          tone: 'violet',
        },
        {
          icon: 'boxes',
          label: 'Server-side stub',
          detail: t('Receives the message, **unpacks (unmarshals)** the parameters, and executes the real procedure on the server.', 'بيستقبل الرسالة، **ويفك الـ marshalling للـ parameters**، وينفّذ الـ procedure الحقيقية على الـ server.'),
          tone: 'teal',
        },
        { icon: 'refresh', label: 'Return result', detail: t('Result is packed and sent back to the client stub, then returned to the caller.', 'النتيجة بتتحزّم وترجع للـ client stub ومنها للبرنامج اللي نادى الدالة.'), tone: 'amber' },
      ],
      trap: t(
        'Two RPC traps: (1) RPC connects processes on ==separate (networked) systems== — not processes on the same machine. (2) **Why marshalling?** Different machines may represent numbers differently (**endianness** — big-endian vs little-endian — and CPU architectures), so parameters must be packed into a machine-independent format.',
        'فخّين في الـ RPC: (1) الـ RPC للتواصل بين processes على ==أجهزة منفصلة عبر شبكة== (مش على نفس الجهاز). (2) **ليه بنعمل marshalling؟** لأن الأجهزة المختلفة ممكن تمثّل البيانات بترتيب بايتات مختلف (**endianness** واختلاف الـ architectures)، فلازم نحزّم الـ parameters في صيغة محايدة قبل إرسالها.',
      ),
    },

    part(t('Pipes', 'القنوات — Pipes')),
    {
      kind: 'lead',
      text: t(
        'A **pipe** is a simpler communication channel between processes, governed by four design questions: (1) unidirectional vs bidirectional? (2) if bidirectional, **half-duplex** (one direction at a time) or **full-duplex** (both directions simultaneously)? (3) **parent–child** relationship required? (4) **same machine** only or over a network?',
        'الـ **pipe** قناة بسيطة للتواصل بين عمليتين، وبتتحكم فيها 4 أسئلة تصميم: (1) اتجاه واحد ولا اتجاهين؟ (2) لو اتجاهين: **half-duplex** (اتجاه واحد في اللحظة) ولا **full-duplex** (الاتجاهين مع بعض في نفس الوقت)؟ (3) هل لازم علاقة **أب–ابن**؟ (4) على **نفس الجهاز** بس ولا عبر الشبكة؟',
      ),
    },
    {
      kind: 'versus',
      title: t('Ordinary pipes vs Named pipes', 'الـ Ordinary Pipes مقابل الـ Named Pipes'),
      left: { title: 'Ordinary pipe', icon: 'cable', tone: 'cyan', tagline: t('Producer writes write-end; consumer reads read-end', 'الـ producer يكتب في طرف الكتابة والـ consumer يقرأ من طرف القراءة') },
      right: { title: 'Named pipe', icon: 'split', tone: 'amber', tagline: t('More powerful, persistent channel', 'أقوى وأوسع استخدامًا وتفضل موجودة') },
      rows: [
        {
          aspect: t('Direction', 'الاتجاه'),
          left: t('==Unidirectional== only (producer–consumer style); two-way communication requires **two ordinary pipes**.', '==اتجاه واحد فقط== (بأسلوب producer–consumer)؛ ولو عايز تواصل في اتجاهين بتحتاج **اتنين ordinary pipes**.'),
          right: t('Can be **bidirectional**.', 'تقدر تشتغل في **اتجاهين (bidirectional)**.'),
        },
        {
          aspect: t('Relationship & users', 'العلاقة والمستخدمين'),
          left: t('==Requires a parent–child relationship==; connects only those two related processes and vanishes when they finish.', '==تشترط علاقة أب–ابن==؛ وتربط العمليتين دول بس وبتختفي لما ينتهوا.'),
          right: t('==No parent–child relationship== required; **several processes** can share it.', '==لا تشترط علاقة أب–ابن==؛ وممكن **أكتر من process** يستخدموها.'),
        },
        {
          aspect: t('UNIX implementation', 'التنفيذ في UNIX'),
          left: t('Treated as a special file accessed with `read()` and `write()`.', 'تُعامل كملف خاص يتم الوصول ليه بـ `read()` ثم `write()`.'),
          right: t('Called **FIFOs**: appear as ordinary files (`open`, `read`, `write`, `close`), **half-duplex**, and **same machine only**.', 'اسمها **FIFOs**: بتظهر كملفات عادية (`open` و`read` و`write` و`close`)، وبتكون **half-duplex** وعلى **نفس الجهاز فقط**.'),
        },
        {
          aspect: t('Windows implementation', 'التنفيذ في Windows'),
          left: t('Called **anonymous pipes**: unidirectional and require parent–child relationship.', 'اسمها **anonymous pipes**: اتجاه واحد وتشترط علاقة أب–ابن.'),
          right: t('Richer mechanism: **full-duplex**, works on **same or different machines**, supports byte- or message-oriented data.', 'أغنى في الإمكانيات: **full-duplex**، وتشتغل على **نفس الجهاز أو أجهزة مختلفة**، وتدعم byte- أو message-oriented data.'),
        },
      ],
      trap: t(
        'Do not confuse them: **ordinary pipes** need a ==parent–child relationship== and are strictly ==unidirectional== (need 2 pipes for two-way); **named pipes (FIFOs)** remove the parent–child requirement and support multiple processes.',
        'فرّق بينهم كويس: الـ **ordinary pipes** تشترط ==علاقة أب–ابن== وبتكون ==اتجاه واحد فقط== (محتاج 2 للاتجاهين)؛ أما الـ **named pipes (FIFOs)** فمش محتاجة علاقة أب–ابن وبتخدم أكتر من process.',
      ),
    },

    part(t('Remote method invocation (RMI) & RPC vs RMI', 'الـ RMI في Java ومقارنته بالـ RPC')),
    {
      kind: 'flow',
      title: t('Marshalling parameters in Java RMI', 'تغليف الـ Parameters في Java RMI'),
      caption: t(
        '==RMI (Remote Method Invocation)== is Java’s object-oriented counterpart to RPC: a Java program in one JVM invokes a **method on a remote object** in another JVM.',
        'الـ ==RMI (Remote Method Invocation)== هو المقابل الكائني للـ RPC في Java: برنامج Java داخل JVM بينادي **method على remote object** في JVM تاني.',
      ),
      steps: [
        { icon: 'code', label: 'val = server.someMethod(A, B)', detail: t('Client invokes the method on a remote-object reference.', 'الـ client بينادي الـ method على المرجع الخاص بالـ remote object.'), tone: 'cyan' },
        { icon: 'package', label: 'Stub (client side)', detail: t('Marshals the **method name and parameters `A`, `B`** into a parcel and sends it.', 'بيعمل marshalling لـ **اسم الـ method والـ parameters `A` مع `B`** ويبعتهم.'), tone: 'violet' },
        { icon: 'boxes', label: 'Skeleton (server side)', detail: t('Unmarshals the parcel and invokes `someMethod(X, Y)` on the actual remote object.', 'بيفك الحزمة وينادي `someMethod(X, Y)` على الـ remote object الحقيقي.'), tone: 'amber' },
        { icon: 'refresh', label: 'Return value', detail: t('Skeleton marshals the return value back to the stub, which returns it to the client.', 'الـ skeleton بيحزّم القيمة الراجعة ويبعتها للـ stub اللي بيسلمها للـ client.'), tone: 'teal' },
      ],
    },
    {
      kind: 'versus',
      title: t('RPC vs RMI at a glance', 'مقارنة سريعة: RPC مقابل RMI'),
      left: { title: 'RPC', icon: 'terminal', tone: 'violet', tagline: t('Procedural remote calls', 'استدعاء دوال إجرائي عن بُعد') },
      right: { title: 'RMI (Java)', icon: 'boxes', tone: 'cyan', tagline: t('Object-oriented remote calls', 'استدعاء methods على كائنات عن بُعد') },
      rows: [
        {
          aspect: t('Target', 'الهدف'),
          left: t('Calls a standalone **procedure / function** on a remote host.', 'بينادي **procedure أو function** على جهاز بعيد.'),
          right: t('Invokes a **method on a remote object** inside another JVM.', 'بينادي **method على remote object** داخل JVM تاني.'),
        },
        {
          aspect: t('Parameters', 'نوع الـ Parameters'),
          left: t('Ordinary data values (primitives / structs) marshalled into messages.', 'بيانات عادية (primitives أو structs) بتتحزّم في رسائل.'),
          right: t('Can pass **Java objects** directly as parameters and return values.', 'يقدر يمرر **Java objects** كاملة كـ parameters أو قيم راجعة.'),
        },
        {
          aspect: t('Client / Server proxies', 'الوكلاء في الطرفين'),
          left: t('**Client-side stub** ↔ **Server-side stub**.', '**Client-side stub** يقابله **Server-side stub**.'),
          right: t('**Stub** (client) ↔ **Skeleton** (server).', '**Stub** عند الـ client يقابله **Skeleton** عند الـ server.'),
        },
      ],
      trap: t(
        'Watch the acronym options carefully: `RMI` = ==Remote Method Invocation== — NEVER "Memory" and NEVER "Installation"!',
        'اقرأ الاختيارات حرف حرف: `RMI` اختصار لـ ==Remote Method Invocation== — مش "Memory" أبدًا ومش "Installation" أبدًا!',
      ),
    },

    {
      kind: 'exam',
      title: t('Final exam radar: stubs, RPC, RMI & the 4-technique essay', 'رادار الفاينل: الـ Stubs، والـ RPC، والـ RMI، وسؤال المقال'),
      body: t(
        'Five final-exam items appear here: MCQs on the complete responsibilities of the **client-side stub**, the networked scope of **RPC**, and the full expansion of **RMI** (asked twice with reordered options), plus a full written essay asking you to briefly describe all **four client–server techniques** (sockets, RPC, pipes, and RMI).',
        'خمس أسئلة فاينل على الدرس ده: أسئلة MCQ عن المهام الكاملة للـ **client-side stub**، ونطاق عمل الـ **RPC** عبر الأجهزة، والاسم الكامل لـ **RMI** (جه مرتين بترتيب اختيارات مختلف)، بالإضافة لسؤال مقالي بيطلب شرح مختصر لـ **التقنيات الأربعة** (الـ sockets، والـ RPC، والـ pipes، والـ RMI).',
      ),
      refs: ['c3-client-stub', 'c3-rpc-separate-systems', 'c3-rmi-2024', 'c3-rmi-2020', 'c3-client-server-essay'],
    },
    {
      kind: 'recap',
      items: [
        t('Four client–server techniques: **Sockets, RPC, Pipes, RMI**.', 'التقنيات الأربعة للـ client–server: **الـ Sockets، والـ RPC، والـ Pipes، والـ RMI**.'),
        t('Socket = endpoint (`IP:port`); well-known `< 1024` (`80, 22, 21`), ephemeral `> 1024`, loopback `127.0.0.1`; Java `Socket` (TCP), `DatagramSocket` (UDP), `MulticastSocket`.', 'الـ Socket نقطة اتصال (`IP:port`)؛ الـ well-known أقل من `1024` (`80, 22, 21`)، والـ ephemeral أكبر من `1024`، والـ loopback هو `127.0.0.1`؛ وفي Java عندنا `Socket` (TCP) و`DatagramSocket` (UDP) و`MulticastSocket`.'),
        t('RPC: networked systems; client stub locates server port, marshals parameters (solving endianness/architecture differences), and transmits to server stub.', 'الـ RPC للأجهزة المنفصلة؛ والـ client stub بيحدد الـ port ويعمل marshalling (لحل اختلاف الـ architecture والـ endianness) ويبعت للـ server stub.'),
        t('Ordinary pipe: one-way, parent–child (2 pipes for two-way; Windows anonymous). Named pipe: bidirectional, no parent–child, many users (UNIX FIFO half-duplex/local; Windows full-duplex/network).', 'الـ Ordinary pipe اتجاه واحد وأب–ابن (تحتاج 2 للاتجاهين). والـ Named pipe اتجاهين ومن غير أب–ابن لكذا process (الـ UNIX FIFO محلي ويعمل half-duplex؛ والـ Windows يدعم full-duplex وعبر الشبكة).'),
        t('RMI = Remote Method Invocation (Java): invokes methods on remote objects using client **stub** and server **skeleton**.', 'الـ RMI هو Remote Method Invocation في Java لاستدعاء methods على remote objects عبر **stub** عند الـ client و**skeleton** عند الـ server.'),
      ],
    },
  ],
  examFocus: [
    t('Client-side stub locates the server port, marshals parameters into network form, and transmits the message to the server-side stub.', 'الـ client-side stub بيحدد port الـ server، وبيعمل marshalling للـ parameters، وبيبعت الرسالة للـ server-side stub.'),
    t('RPC connects processes on separate networked systems; RMI stands for Remote Method Invocation (Java).', 'الـ RPC بيربط processes على أجهزة منفصلة عبر شبكة؛ والـ RMI معناها Remote Method Invocation في Java.'),
    t('Written essay template: define Sockets (IP:port), RPC (stubs/marshalling), Pipes (ordinary vs named), and RMI (Java remote objects).', 'قالب سؤال المقال: عرّف كل من الـ Sockets (`IP:port`)، والـ RPC (الـ stubs والـ marshalling)، والـ Pipes (الـ ordinary والـ named)، والـ RMI (الـ remote objects في Java).'),
  ],
  keyTerms: [
    { term: 'Socket', definition: t('An endpoint for communication identified by an IP address concatenated with a port number.', 'نقطة نهاية للتواصل بتتعرّف بعنوان IP متصل برقم port.') },
    { term: 'Loopback (127.0.0.1)', definition: t('Special IP address used when client and server communicate on the same host.', 'عنوان IP خاص بيُستخدم لما الـ client والـ server يتواصلوا على نفس الجهاز.') },
    { term: 'Stub', definition: t('Client-side proxy that locates the server port, marshals parameters, and transmits the request.', 'وكيل عند الـ client بيحدد port الـ server ويعمل marshalling للـ parameters ويبعت الطلب.') },
    { term: 'Marshalling', definition: t('Packing parameters into a machine-independent format transmittable across different architectures.', 'تحزيم الـ parameters في صيغة محايدة تصلح للنقل عبر الشبكة بين أجهزة مختلفة المعمارية.') },
    { term: 'Ordinary pipe', definition: t('Unidirectional producer–consumer channel requiring a parent–child relationship.', 'قناة باتجاه واحد بأسلوب producer–consumer تشترط علاقة أب–ابن.') },
    { term: 'Named pipe (FIFO)', definition: t('Bidirectional pipe usable by several unrelated processes (FIFO in UNIX).', 'قناة باتجاهين يقدر يستخدمها أكتر من process بدون علاقة أب–ابن (تُسمى FIFO في UNIX).') },
    { term: 'RMI', definition: t('Remote Method Invocation: Java mechanism invoking methods on remote objects via stub and skeleton.', 'Remote Method Invocation: آلية في Java لاستدعاء methods على remote objects عبر stub مع skeleton.') },
  ],
}
