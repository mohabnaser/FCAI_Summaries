import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 3, Lesson 5: client–server communication — sockets, RPC (+ Matchmaker/Daemon), pipes (ordinary & named), and Java RMI. */
export const clientServer: Section = {
  id: 'c3-client-server',
  chapterId: 'chapter-3',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Client–Server Communication',
  shortTitle: 'Client–Server',
  tldr: t(
    'In addition to shared memory and message passing, client–server systems use four specialized techniques: **Sockets** (`IP:port` endpoints), **RPC** (networked procedure calls via marshalling stubs & **matchmaker** port lookup), **Pipes** (ordinary one-way parent–child `fd(0)/fd(1)` vs named bidirectional FIFOs/Windows pipes), and **Java RMI** (remote object methods via **stub** & **skeleton**).',
    'بجانب الـ shared memory والـ message passing، تستخدم أنظمة الـ client–server أربع تقنيات متخصصة: **Sockets** (`IP:port`)، و**RPC** (استدعاء إجراءات عبر الشبكة باستخدام stubs و**matchmaker**)، و**Pipes** (عادية باتجاه واحد بين أب وابن `fd(0)/fd(1)` مقابل مسمّاة ثنائية الاتجاه)، و**Java RMI** (استدعاء methods على كائنات بعيدة عبر **stub** و**skeleton**).',
  ),
  summary: t(
    'The four client–server communication techniques: sockets (IP:port, well-known ports, loopback, Java TCP/UDP classes), RPC (stubs, marshalling, matchmaker & server daemon), ordinary vs named pipes (UNIX & Windows), and Java RMI.',
    'تقنيات اتصال الـ client–server الأربع: الـ Sockets، والـ RPC (الـ stubs والـ marshalling والـ matchmaker)، والقنوات العادية والمسمّاة (Pipes في UNIX وWindows)، وJava RMI ومقارنته بالـ RPC.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-c3-client-server',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Shared memory and message passing can also be used in client–server architectures, alongside **four specialized client–server communication techniques**: ==Sockets==, ==Remote Procedure Calls (RPC)==, ==Pipes==, and ==Remote Method Invocation (RMI)==.',
        'يمكن استخدام الـ shared memory والـ message passing في أنظمة الـ client–server أيضًا، لكن تضاف إليها **أربع تقنيات متخصصة**: ==Sockets==، و==Remote Procedure Calls (RPC)==، و==Pipes==، و==Remote Method Invocation (RMI)==.',
      ),
    },
    {
      kind: 'visual',
      id: 'client-server-protocols',
      title: t('Interactive client–server protocol explorer', 'مستكشف بروتوكولات Client–Server التفاعلي'),
      caption: t(
        'Switch tabs to step through Sockets (`IP:port` & loopback), RPC with Matchmaker port lookup, Ordinary vs Named Pipes (`fd(0)/fd(1)`), and Java RMI (`stub ↔ skeleton`).',
        'بدّل بين التبويبات لاستكشاف الـ Sockets، وخطوات الـ RPC مع الـ Matchmaker، والقنوات العادية والمسمّاة، و Java RMI عبر `stub` و `skeleton`.',
      ),
    },

    part(t('Sockets', 'الـ Sockets')),
    {
      kind: 'flow',
      title: t('Socket communication across a network', 'التواصل عبر الشبكة باستخدام الـ Sockets'),
      caption: t(
        'A **socket** is defined as an ==endpoint for communication== formed by concatenating an **IP address and a port**. Two processes communicating over a network employ a ==pair of sockets==.',
        'يُعرَّف الـ **socket** بأنه ==نقطة نهاية للتواصل (endpoint for communication)== تتكون من **عنوان IP متصلاً برقم port**. وأي عمليتين تتواصلان عبر الشبكة تستخدمان ==زوجًا من الـ sockets==.',
      ),
      steps: [
        { icon: 'laptop', label: 'host X · 146.86.5.20:1625', detail: t('Client process receives an arbitrary **ephemeral port (`> 1024`)** such as `1625`.', 'تأخذ عملية العميل منفذًا مؤقتًا (**`> 1024`**) مثل `1625`.'), tone: 'cyan' },
        { icon: 'globe', label: 'Network', detail: t('Packets travel between the two socket endpoints.', 'تنتقل الحزم بين نقطتَي الاتصال.'), tone: 'violet' },
        { icon: 'server', label: 'web server · 161.25.19.8:80', detail: t('Server listens on a **well-known port (`< 1024`)** such as HTTP port `80`.', 'يستمع الخادم على **منفذ معروف (`< 1024`)** مثل المنفذ `80` لـ HTTP.'), tone: 'amber' },
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: 'IP:port', label: t('Endpoint format — e.g., `161.25.19.8:1625` refers to port `1625` on host `161.25.19.8`', 'صيغة عنوان الـ socket — مثلًا `161.25.19.8:1625` تعني المنفذ `1625` على الجهاز `161.25.19.8`'), tone: 'cyan', icon: 'link' },
        { value: '< 1024', label: t('Well-known ports used for standard services; clients use arbitrary ports `> 1024`', 'المنافذ المعروفة (well-known ports) للخدمات القياسية؛ بينما يستخدم العملاء منافذ `> 1024`'), tone: 'amber', icon: 'shield' },
        { value: '127.0.0.1', label: t('Special **loopback** IP address referring to the computer system on which the process is running', 'عنوان الـ **loopback** الخاص الذي يشير إلى نفس الجهاز الذي تعمل عليه العملية'), tone: 'teal', icon: 'repeat' },
      ],
    },
    {
      kind: 'cards',
      columns: 3,
      intro: t('Java provides three socket classes:', 'توفّر لغة Java ثلاث فئات للـ sockets:'),
      items: [
        {
          icon: 'cable',
          tag: 'TCP',
          title: 'Socket',
          body: t('**Connection-oriented (TCP)**: reliable stream connection between endpoints.', '**متصل (Connection-oriented — TCP)**: اتصال موثوق ومرتب بين الطرفين.'),
          tone: 'cyan',
        },
        {
          icon: 'send',
          tag: 'UDP',
          title: 'DatagramSocket',
          body: t('**Connectionless (UDP)**: sends independent datagrams with lower overhead.', '**غير متصل (Connectionless — UDP)**: يرسل حزمًا مستقلة بتكلفة أقل.'),
          tone: 'violet',
        },
        {
          icon: 'radio',
          tag: 'group',
          title: 'MulticastSocket',
          body: t('Allows data to be sent to **multiple recipients**.', 'يتيح إرسال البيانات إلى **عدة مستقبلين** معًا.'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'code',
      title: 'Java DateServer — listening on port 6013',
      language: 'java',
      code: `ServerSocket sock = new ServerSocket(6013);          // listen on port 6013
while (true) {
    Socket client = sock.accept();                   // wait for client connection
    PrintWriter pout = new PrintWriter(client.getOutputStream(), true);
    pout.println(new java.util.Date().toString());   // write current date to socket
    client.close();                                  // close and resume listening
}`,
      caption: t(
        'Server binds port `6013`, calls `accept()`, writes the date string, closes the client socket, and loops.',
        'يستمع الخادم على المنفذ `6013`، ويقبل الاتصال بـ `accept()`، ويرسل التاريخ، ثم يغلق اتصال العميل ويعود للاستماع.',
      ),
    },

    part(t('Remote procedure calls (RPC) & matchmaker', 'استدعاء الإجراءات عن بُعد (RPC) والـ Matchmaker')),
    {
      kind: 'flow',
      title: t('Execution of an RPC via Stubs, Matchmaker & Server Daemon', 'خطوات تنفيذ الـ RPC عبر الـ Stubs والـ Matchmaker والـ Daemon'),
      caption: t(
        '==RPC== abstracts procedure calls between processes on **networked (separate) systems**, using ports for service differentiation. **Stubs** act as client-side proxies for the actual procedure on the server.',
        'الـ ==RPC== يجرّد استدعاء الإجراءات بين العمليات على **أجهزة شبكية منفصلة** (مع استخدام الـ ports لتمييز الخدمات)، ويعمل الـ **stub** كوكيل عند العميل للإجراء الفعلي على الخادم.',
      ),
      steps: [
        {
          icon: 'package',
          label: 'Client-side stub',
          detail: t('Performs **all three duties**: (1) ==locates the server port==, (2) ==marshals parameters== into a machine-independent transmittable format, and (3) ==transmits the message== to the server.', 'يؤدي **المهام الثلاث**: (1) ==تحديد منفذ الخادم==، و(2) ==عمل marshalling للـ parameters== بصيغة صالحة للنقل عبر الشبكة، و(3) ==إرسال الرسالة== للخادم.'),
          tone: 'violet',
        },
        {
          icon: 'search',
          label: 'Matchmaker port lookup',
          detail: t('The client kernel queries the server’s **matchmaker** for the port of RPC `X`; the matchmaker replies with **port `P`**.', 'يستعلم الـ client kernel من **matchmaker** على الخادم عن رقم منفذ الخدمة `X`، فيرد الـ matchmaker برقم المنفذ **`P`**.'),
          tone: 'amber',
        },
        {
          icon: 'boxes',
          label: 'Daemon (port P) & Server stub',
          detail: t('The client sends the RPC call to **port `P`**; the server’s **daemon** and **server-side stub** unpack the parameters and execute procedure `X`.', 'يُرسَل الاستدعاء إلى **المنفذ `P`**، فيفك الـ **daemon** والـ **server-side stub** المعاملات وينفّذان الإجراء `X`.'),
          tone: 'teal',
        },
        {
          icon: 'refresh',
          label: 'Return output',
          detail: t('The server sends `<output>` back to the client kernel, which delivers the result to the calling user process.', 'يرجع الخادم النتيجة `<output>` إلى الـ client kernel الذي يسلّمها للعملية المستدعية.'),
          tone: 'cyan',
        },
      ],
      trap: t(
        'RPC connects processes on ==separate (networked) systems== — not processes on the same machine — and **marshalling** packs parameters into a machine-independent format transmittable across heterogeneous architectures.',
        'يربط الـ RPC بين عمليات على ==أجهزة منفصلة عبر شبكة== (وليس على نفس الجهاز)، وتقوم عملية الـ **marshalling** بتحزيم المعاملات في صيغة محايدة قابلة للنقل بين المعماريات المختلفة.',
      ),
    },

    part(t('Pipes: ordinary vs named', 'القنوات (Pipes): العادية مقابل المسمّاة')),
    {
      kind: 'lead',
      text: t(
        'A **pipe** acts as a conduit allowing two processes to communicate. Four design issues classify pipes: (1) unidirectional or bidirectional? (2) if two-way, **half-duplex** or **full-duplex**? (3) must a **parent–child** relationship exist? (4) can pipes work **over a network** or only on the same machine?',
        'تعمل الـ **pipe** كقناة تواصل بين عمليتين، وتُصنَّف وفق أربعة أسئلة: (1) أحادية أم ثنائية الاتجاه؟ (2) إذا كانت ثنائية، هل هي **half-duplex** أم **full-duplex**؟ (3) هل تشترط علاقة **أب–ابن**؟ (4) هل تعمل **عبر الشبكة** أم على نفس الجهاز فقط؟',
      ),
    },
    {
      kind: 'versus',
      title: t('Ordinary pipes vs Named pipes', 'الـ Ordinary Pipes مقابل الـ Named Pipes'),
      left: { title: 'Ordinary pipe', icon: 'cable', tone: 'cyan', tagline: t('Write-end fd(1) → Read-end fd(0)', 'طرف الكتابة fd(1) → طرف القراءة fd(0)') },
      right: { title: 'Named pipe', icon: 'split', tone: 'amber', tagline: t('More powerful bidirectional channel', 'قناة أقوى ثنائية الاتجاه') },
      rows: [
        {
          aspect: t('Direction', 'الاتجاه'),
          left: t('==Unidirectional== (producer writes to **write-end `fd(1)`**; consumer reads from **read-end `fd(0)`**). Two-way needs **two pipes**.', '==أحادية الاتجاه== (المنتج يكتب في **`fd(1)`** والمستهلك يقرأ من **`fd(0)`**)؛ والتواصل ثنائي الاتجاه يتطلب **قناتين**.'),
          right: t('**Bidirectional**.', '**ثنائية الاتجاه (bidirectional)**.'),
        },
        {
          aspect: t('Relationship & users', 'العلاقة والمستخدمون'),
          left: t('==Requires a parent–child relationship== between the two communicating processes.', '==تشترط علاقة أب–ابن== بين العمليتين المتواصلتين.'),
          right: t('==No parent–child relationship== is necessary; **several processes** can use it.', '==لا تشترط علاقة أب–ابن==، ويمكن لـ **عدة عمليات** استخدامها.'),
        },
        {
          aspect: t('UNIX implementation', 'التنفيذ في UNIX'),
          left: t('Treated as a special file accessed using `read()` and `write()`.', 'تُعامل كملف خاص باستخدام `read()` و`write()`.'),
          right: t('Called **FIFOs**: appear as typical files manipulated with `open()`, `read()`, `write()`, and `close()` (half-duplex, same machine).', 'تُسمّى **FIFOs**: تظهر كملفات عادية تُدار بـ `open()` و`read()` و`write()` و`close()` (half-duplex وعلى نفس الجهاز).'),
        },
        {
          aspect: t('Windows named pipes', 'القنوات المسمّاة في Windows'),
          left: t('—', '—'),
          right: t('Richer mechanism: **full-duplex**, communicating processes may reside on the **same or different machines**, and data can be **byte- or message-oriented**.', 'آلية أغنى: **full-duplex**، وتعمل على **نفس الجهاز أو أجهزة مختلفة**، وتدعم بيانات **byte- أو message-oriented**.'),
        },
      ],
      trap: t(
        '**Ordinary pipes** require a ==parent–child relationship== and are strictly ==unidirectional== (`fd(1)` write → `fd(0)` read); **named pipes** remove the parent–child restriction and allow multiple processes.',
        'الـ **ordinary pipes** تشترط ==علاقة أب–ابن== وتعمل في ==اتجاه واحد فقط== (`fd(1)` للكتابة → `fd(0)` للقراءة)؛ أما الـ **named pipes** فتزيل شرط القرابة وتخدم عدة عمليات.',
      ),
    },

    part(t('Remote Method Invocation (RMI) & RPC vs RMI', 'استدعاء الدوال عن بُعد في Java (RMI) ومقارنته بالـ RPC')),
    {
      kind: 'flow',
      title: t('Marshalling parameters in Java RMI', 'تغليف المعاملات في Java RMI'),
      caption: t(
        '==RMI (Remote Method Invocation)== is a Java mechanism similar to RPC that allows a Java program on one machine to invoke a **method on a remote object** in another JVM.',
        'الـ ==RMI (Remote Method Invocation)== هو آلية في لغة Java شبيهة بالـ RPC تتيح لبرنامج Java استدعاء **method على كائن بعيد (remote object)** داخل JVM أخرى.',
      ),
      steps: [
        { icon: 'code', label: 'val = server.someMethod(A, B)', detail: t('Client JVM invokes the method on a remote object reference.', 'يستدعي عميل Java الدالة على مرجع الكائن البعيد.'), tone: 'cyan' },
        { icon: 'package', label: 'Stub (client side)', detail: t('Marshals the parcel **`A, B, someMethod`** and transmits it across the network.', 'يحزّم الـ **stub** الحزمة **`A, B, someMethod`** ويرسلها عبر الشبكة.'), tone: 'violet' },
        { icon: 'boxes', label: 'Skeleton (server side)', detail: t('Unmarshals parameters and invokes **`boolean someMethod(Object x, Object y)`** on the remote object.', 'يفك الـ **skeleton** المعاملات ويستدعي **`boolean someMethod(Object x, Object y)`** على الكائن البعيد.'), tone: 'amber' },
        { icon: 'refresh', label: 'boolean return value', detail: t('Skeleton marshals the **`boolean return value`** back to the client stub.', 'يحزّم الـ skeleton قيمة الرجوع (**`boolean return value`**) ويعيدها للـ stub عند العميل.'), tone: 'teal' },
      ],
    },
    {
      kind: 'versus',
      title: t('RPC vs Java RMI at a glance', 'مقارنة سريعة: RPC مقابل Java RMI'),
      left: { title: 'RPC', icon: 'terminal', tone: 'violet', tagline: t('Procedural remote calls', 'استدعاء إجراءات عن بُعد') },
      right: { title: 'RMI (Java)', icon: 'boxes', tone: 'cyan', tagline: t('Object-oriented remote calls', 'استدعاء دوال كائنات عن بُعد') },
      rows: [
        {
          aspect: t('Target', 'الهدف'),
          left: t('Calls a standalone **procedure** on a remote networked system.', 'يستدعي **procedure** على جهاز بعيد عبر الشبكة.'),
          right: t('Invokes a **method on a remote object** in another JVM.', 'يستدعي **method على remote object** داخل JVM أخرى.'),
        },
        {
          aspect: t('Parameters', 'المعاملات'),
          left: t('Ordinary data values marshalled into messages.', 'بيانات عادية تُحزَّم في رسائل.'),
          right: t('Can pass **Java objects** directly as parameters and return values.', 'يمكنه تمرير **كائنات Java** مباشرة كمعاملات أو قيم راجعة.'),
        },
        {
          aspect: t('Proxies', 'الوكلاء'),
          left: t('**Client-side stub** ↔ **Server-side stub** (+ matchmaker/daemon).', '**Client-side stub** يقابله **Server-side stub** (مع matchmaker وdaemon).'),
          right: t('**Stub** (client) ↔ **Skeleton** (server).', '**Stub** عند العميل يقابله **Skeleton** عند الخادم.'),
        },
      ],
      trap: t(
        'Keep the exact expansion sharp: `RMI` stands for ==Remote Method Invocation== — never "Memory" and never "Installation".',
        'ثبّت التسمية الدقيقة: `RMI` اختصار لـ ==Remote Method Invocation== — وليس "Memory" ولا "Installation".',
      ),
    },

    {
      kind: 'recap',
      items: [
        t('Four client–server techniques: **Sockets, RPC, Pipes, RMI**.', 'التقنيات الأربع للـ client–server: **Sockets** و**RPC** و**Pipes** و**RMI**.'),
        t('Socket = endpoint (`IP:port`); pair of sockets per networked connection; well-known `< 1024`, loopback `127.0.0.1`; Java `Socket` (TCP), `DatagramSocket` (UDP), `MulticastSocket`.', 'الـ Socket نقطة نهاية (`IP:port`) ويُستخدم زوج sockets للاتصال؛ المنافذ `< 1024` معروفة، و`127.0.0.1` هو الـ loopback؛ وفي Java: `Socket` و`DatagramSocket` و`MulticastSocket`.'),
        t('RPC: networked separate systems; client stub locates server port (via matchmaker) & marshals parameters; daemon/server stub unpacks and executes.', 'الـ RPC للأجهزة المنفصلة عبر الشبكة؛ الـ client stub يحدد المنفذ (عبر matchmaker) ويحزّم المعاملات، والـ daemon وserver stub يفكانها وينفّذانها.'),
        t('Ordinary pipe: one-way (`fd(1)` write → `fd(0)` read), parent–child only. Named pipe: bidirectional, no parent–child, multiple processes (UNIX FIFO half-duplex/local; Windows full-duplex, same/different machines, byte/message-oriented).', 'الـ Ordinary pipe أحادية الاتجاه ولأب–ابن فقط (`fd(1)` → `fd(0)`)؛ والـ Named pipe ثنائية الاتجاه لعدة عمليات بدون قرابة (UNIX FIFO محلي؛ Windows full-duplex وعبر الشبكة).'),
        t('RMI = Remote Method Invocation (Java): invokes methods on remote objects using client **stub** and server **skeleton**.', 'الـ RMI هو Remote Method Invocation في Java لاستدعاء methods على كائنات بعيدة عبر **stub** و**skeleton**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Socket', definition: t('An endpoint for communication identified by an IP address concatenated with a port number.', 'نقطة نهاية للتواصل تُعرَّف بعنوان IP متصلاً برقم port.') },
    { term: 'Loopback (127.0.0.1)', definition: t('Special IP address referring to the computer system on which the process is running.', 'عنوان IP خاص يشير إلى نفس الجهاز الذي تعمل عليه العملية.') },
    { term: 'Stub', definition: t('Client-side proxy that locates the server port, marshals parameters, and transmits the request.', 'وكيل عند العميل يحدد منفذ الخادم ويحزّم المعاملات ويرسل الطلب.') },
    { term: 'Matchmaker', definition: t('Server-side lookup service queried by the client kernel to obtain the port number (`P`) of an RPC.', 'خدمة على الخادم يستعلم منها العميل لمعرفة رقم المنفذ (`P`) الخاص بخدمة RPC.') },
    { term: 'Marshalling', definition: t('Packing parameters into a machine-independent format transmittable across different architectures.', 'تحزيم المعاملات في صيغة محايدة قابلة للنقل عبر الشبكة بين معماريات مختلفة.') },
    { term: 'Ordinary pipe', definition: t('Unidirectional producer–consumer channel (`fd(1)` write → `fd(0)` read) requiring a parent–child relationship.', 'قناة أحادية الاتجاه (`fd(1)` للكتابة → `fd(0)` للقراءة) تشترط علاقة أب–ابن.') },
    { term: 'Named pipe (FIFO)', definition: t('Bidirectional pipe usable by several unrelated processes (FIFO in UNIX; full-duplex & networked in Windows).', 'قناة ثنائية الاتجاه لعدة عمليات بدون قرابة (FIFO في UNIX، وتدعم full-duplex والشبكة في Windows).') },
    { term: 'RMI', definition: t('Remote Method Invocation: Java mechanism invoking methods on remote objects via stub and skeleton.', 'Remote Method Invocation: آلية في Java لاستدعاء دوال كائنات بعيدة عبر stub وskeleton.') },
  ],
}
