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
  tldr: t('In addition to shared memory and message passing, client–server systems use four specialized techniques: **Sockets** (`IP:port` endpoints), **RPC** (networked procedure calls via marshalling stubs & **matchmaker** port lookup), **Pipes** (ordinary one-way parent–child `fd(0)/fd(1)` vs named bidirectional FIFOs/Windows pipes), and **Java RMI** (remote object methods via **stub** & **skeleton**).', 'غير الـ shared memory والـ message passing، أنظمة الـ client–server عندها 4 طرق: **Sockets** (`IP:port`)، و **RPC** (تنادي procedure على network بـ stubs و **matchmaker**)، و **Pipes** (ordinary في اتجاه واحد parent–child بـ `fd(0)/fd(1)`، و named في الاتجاهين)، و **Java RMI** (تنادي method على remote object بـ **stub** و **skeleton**).'),
  summary: t('The four client–server communication techniques: sockets (IP:port, well-known ports, loopback, Java TCP/UDP classes), RPC (stubs, marshalling, matchmaker & server daemon), ordinary vs named pipes (UNIX & Windows), and Java RMI.', '4 طرق للـ client–server: Sockets، و RPC (stubs و marshalling و matchmaker)، و ordinary و named pipes في UNIX و Windows، و Java RMI ومقارنتها بالـ RPC.'),
  estimatedMinutes: 15,
  quizId: 'quiz-c3-client-server',
  blocks: [
    {
      kind: 'lead',
      text: t('Shared memory and message passing can also be used in client–server architectures, alongside **four specialized client–server communication techniques**: ==Sockets==, ==Remote Procedure Calls (RPC)==, ==Pipes==, and ==Remote Method Invocation (RMI)==.', 'الـ shared memory والـ message passing ينفعوا في الـ client–server برضه، بس فيه **4 طرق خاصة بيه**: ==Sockets== و ==Remote Procedure Calls (RPC)== و ==Pipes== و ==Remote Method Invocation (RMI)==.'),
    },
    {
      kind: 'visual',
      id: 'client-server-protocols',
      title: t('Interactive client–server protocol explorer', 'اتفرج على الـ 4 طرق'),
      caption: t('Switch tabs to step through Sockets (`IP:port` & loopback), RPC with Matchmaker port lookup, Ordinary vs Named Pipes (`fd(0)/fd(1)`), and Java RMI (`stub ↔ skeleton`).', 'بدّل بين Sockets، و RPC مع الـ matchmaker، والـ ordinary والـ named pipes، و Java RMI بالـ `stub` والـ `skeleton`.'),
    },

    part(t('Sockets', 'الـ Sockets'),
      t('To send something to a program on another computer you need two pieces of information: which computer (the **IP address**) and which program on it (the **port** number). An IP is like a building’s address and a port is like the flat number. Together they form a **socket**.', 'عشان تبعت حاجة لبرنامج على جهاز تاني محتاج تعرف حاجتين: أنهي جهاز (الـ **IP address**) وأنهي برنامج عليه (رقم الـ **port**). الـ IP زي عنوان العمارة، والـ port زي رقم الشقة. والاتنين مع بعض هم الـ **socket**.')),
    {
      kind: 'flow',
      title: t('Socket communication across a network', 'التواصل على network بالـ sockets'),
      caption: t('A **socket** is defined as an ==endpoint for communication== formed by concatenating an **IP address and a port**. Two processes communicating over a network employ a ==pair of sockets==.', 'الـ **socket** هو ==endpoint for communication==: **IP address ومعاه port number**. وأي اتنين processes بيتكلموا على network بيستخدموا ==زوج sockets==، واحد لكل process.'),
      steps: [
        { icon: 'laptop', label: 'host X · 146.86.5.20:1625', detail: t('Client process receives an arbitrary **ephemeral port (`> 1024`)** such as `1625`.', 'الـ client بياخد port مؤقت (**`> 1024`**) زي `1625`.'), tone: 'cyan' },
        { icon: 'globe', label: 'Network', detail: t('Packets travel between the two socket endpoints.', 'الـ packets بتتنقل بين الـ endpoints.'), tone: 'violet' },
        { icon: 'server', label: 'web server · 161.25.19.8:80', detail: t('Server listens on a **well-known port (`< 1024`)** such as HTTP port `80`.', 'الـ server مستني على **well-known port (`< 1024`)** زي `80` للـ HTTP.'), tone: 'amber' },
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: 'IP:port', label: t('Endpoint format — e.g., `161.25.19.8:1625` refers to port `1625` on host `161.25.19.8`', 'شكل الـ endpoint: `161.25.19.8:1625` يعني port `1625` على الجهاز `161.25.19.8`'), tone: 'cyan', icon: 'link' },
        { value: '< 1024', label: t('Well-known ports used for standard services; clients use arbitrary ports `> 1024`', 'well-known ports للخدمات المعروفة، والـ clients بياخدوا `> 1024`'), tone: 'amber', icon: 'shield' },
        { value: '127.0.0.1', label: t('Special **loopback** IP address referring to the computer system on which the process is running', 'الـ **loopback** IP، بيشاور على نفس الجهاز اللي الـ process عليه'), tone: 'teal', icon: 'repeat' },
      ],
    },
    {
      kind: 'cards',
      columns: 3,
      intro: t('Java provides three socket classes:', 'الـ Java فيها 3 socket classes:'),
      items: [
        {
          icon: 'cable',
          tag: 'TCP',
          title: 'Socket',
          body: t('**Connection-oriented (TCP)**: reliable stream connection between endpoints.', '**Connection-oriented (TCP)**: اتصال مضمون ومترتب بين الطرفين.'),
          tone: 'cyan',
        },
        {
          icon: 'send',
          tag: 'UDP',
          title: 'DatagramSocket',
          body: t('**Connectionless (UDP)**: sends independent datagrams with lower overhead.', '**Connectionless (UDP)**: packets مستقلة وتكلفة أقل.'),
          tone: 'violet',
        },
        {
          icon: 'radio',
          tag: 'group',
          title: 'MulticastSocket',
          body: t('Allows data to be sent to **multiple recipients**.', 'بيبعت الـ data لـ **كذا receiver** مع بعض.'),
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
      caption: t('Server binds port `6013`, calls `accept()`, writes the date string, closes the client socket, and loops.', 'الـ server بيمسك port `6013`، وبينادي `accept()`، ويكتب التاريخ، ويقفل الـ client socket، ويرجع يستنى.'),
    },

    part(t('Remote procedure calls (RPC) & matchmaker', 'الـ remote procedure calls (RPC) والـ matchmaker'),
      t('With sockets you send raw bytes and arrange everything yourself. **RPC** makes it look like calling a normal function, although the function runs on another machine. A small local piece of code, the **stub**, stands in for the real function: it packs your parameters into a message (**marshalling**) and sends it. A **daemon** is a background program on the server that waits for these messages.', 'مع الـ sockets إنت بتبعت bytes وبترتّب كل حاجة بنفسك. الـ **RPC** بيخلّيها كأنك بتنادي function عادية، مع إنها بتشتغل على جهاز تاني. فيه حتة code صغيرة عندك، الـ **stub**، واقفة مكان الـ function الحقيقية: بتجهّز الـ parameters في رسالة (**marshalling**) وتبعتها. والـ **daemon** برنامج في الـ background على الـ server مستني الرسايل دي.')),
    {
      kind: 'flow',
      title: t('Execution of an RPC via Stubs, Matchmaker & Server Daemon', 'خطوات الـ RPC بالـ stubs والـ matchmaker والـ daemon'),
      caption: t('==RPC== abstracts procedure calls between processes on **networked (separate) systems**, using ports for service differentiation. **Stubs** act as client-side proxies for the actual procedure on the server.', 'الـ ==RPC== بيخلّي process تنادي procedure على **جهاز تاني على network** (والـ ports بتفرّق بين الخدمات). والـ **stub** عند الـ client واقف مكان الـ procedure الحقيقية اللي على الـ server.'),
      steps: [
        {
          icon: 'package',
          label: 'Client-side stub',
          detail: t('Performs **all three duties**: (1) ==locates the server port==, (2) ==marshals parameters== into a machine-independent transmittable format, and (3) ==transmits the message== to the server.', 'بيعمل **3 حاجات**: (1) ==يعرف الـ port بتاع الـ server==، (2) ==يعمل marshalling للـ parameters== في شكل ينفع يتبعت، (3) ==يبعت الرسالة==.'),
          tone: 'violet',
        },
        {
          icon: 'search',
          label: 'Matchmaker port lookup',
          detail: t('The client kernel queries the server’s **matchmaker** for the port of RPC `X`; the matchmaker replies with **port `P`**.', 'الـ client kernel بيسأل **matchmaker** على الـ server عن الـ port بتاع RPC `X`، والـ matchmaker بيرد بـ port **`P`**.'),
          tone: 'amber',
        },
        {
          icon: 'boxes',
          label: 'Daemon (port P) & Server stub',
          detail: t('The client sends the RPC call to **port `P`**; the server’s **daemon** and **server-side stub** unpack the parameters and execute procedure `X`.', 'الـ client بيبعت الـ call لـ **port `P`**، والـ **daemon** والـ **server-side stub** بيفكّوا الـ parameters وينفّذوا `X`.'),
          tone: 'teal',
        },
        {
          icon: 'refresh',
          label: 'Return output',
          detail: t('The server sends `<output>` back to the client kernel, which delivers the result to the calling user process.', 'الـ server بيرجّع `<output>` للـ client kernel، وهو يدّيها للـ process اللي نادت.'),
          tone: 'cyan',
        },
      ],
      trap: t('RPC connects processes on ==separate (networked) systems== — not processes on the same machine — and **marshalling** packs parameters into a machine-independent format transmittable across heterogeneous architectures.', 'الـ RPC بين processes على ==أجهزة مختلفة على network== (مش نفس الجهاز). والـ **marshalling** بيحط الـ parameters في شكل محايد عشان أجهزة بـ architectures مختلفة تفهمه.'),
    },

    part(t('Pipes: ordinary vs named', 'الـ pipes: ordinary و named'),
      t('Think of a pipe as a tube between two processes: what one writes at one end, the other reads at the other end. In UNIX every open file has a small number called a **file descriptor (`fd`)**; for a pipe, `fd(1)` is the end you write to and `fd(0)` is the end you read from. **Half-duplex** means both sides can send, but one at a time; **full-duplex** means both can send together.', 'تخيل الـ pipe ماسورة بين اتنين processes: اللي واحدة تكتبه من ناحية، التانية تقراه من الناحية التانية. في UNIX كل file مفتوح ليه رقم صغير اسمه **file descriptor (`fd`)**، وفي الـ pipe الـ `fd(1)` هي الناحية اللي بتكتب فيها والـ `fd(0)` اللي بتقرا منها. **Half-duplex** يعني الاتنين يقدروا يبعتوا بس واحد في المرة، و **full-duplex** يعني الاتنين مع بعض.')),
    {
      kind: 'lead',
      text: t(
        'A **pipe** acts as a conduit allowing two processes to communicate. Four design issues classify pipes: (1) unidirectional or bidirectional? (2) if two-way, **half-duplex** or **full-duplex**? (3) must a **parent–child** relationship exist? (4) can pipes work **over a network** or only on the same machine?',
        'الـ **pipe** بتوصّل بين اتنين processes. وفيه 4 أسئلة بتفرّق الأنواع: (1) اتجاه واحد ولا اتنين؟ (2) لو اتنين، **half-duplex** ولا **full-duplex**؟ (3) لازم **parent–child**؟ (4) بتشتغل **على network** ولا نفس الجهاز بس؟',
      ),
    },
    {
      kind: 'versus',
      title: t('Ordinary pipes vs Named pipes', 'الـ ordinary pipes والـ named pipes'),
      left: { title: 'Ordinary pipe', icon: 'cable', tone: 'cyan', tagline: t('Write-end fd(1) → Read-end fd(0)', 'تكتب في fd(1) → تقرا من fd(0)') },
      right: { title: 'Named pipe', icon: 'split', tone: 'amber', tagline: t('More powerful bidirectional channel', 'أقوى وفي الاتجاهين') },
      rows: [
        {
          aspect: t('Direction', 'الاتجاه'),
          left: t('==Unidirectional== (producer writes to **write-end `fd(1)`**; consumer reads from **read-end `fd(0)`**). Two-way needs **two pipes**.', '==اتجاه واحد (unidirectional)== (الـ producer يكتب في **`fd(1)`** والـ consumer يقرا من **`fd(0)`**). ولو عايز اتجاهين محتاج **2 pipes**.'),
          right: t('**Bidirectional**.', '**Bidirectional**.'),
        },
        {
          aspect: t('Relationship & users', 'مين يستخدمها'),
          left: t('==Requires a parent–child relationship== between the two communicating processes.', '==لازم parent–child relationship== بينهم.'),
          right: t('==No parent–child relationship== is necessary; **several processes** can use it.', '==مش لازم parent–child==، و**كذا process** يستخدموها.'),
        },
        {
          aspect: t('UNIX implementation', 'في UNIX'),
          left: t('Treated as a special file accessed using `read()` and `write()`.', 'زي file خاص، بـ `read()` و `write()` العاديين.'),
          right: t('Called **FIFOs**: appear as typical files manipulated with `open()`, `read()`, `write()`, and `close()` (half-duplex, same machine).', 'اسمها **FIFOs**: شكلها files عادية، بـ `open()` و `read()` و `write()` و `close()` (half-duplex وعلى نفس الجهاز).'),
        },
        {
          aspect: t('Windows named pipes', 'الـ named pipes في Windows'),
          left: t('—', '—'),
          right: t('Richer mechanism: **full-duplex**, communicating processes may reside on the **same or different machines**, and data can be **byte- or message-oriented**.', 'أقوى: **full-duplex**، وبتشتغل على **نفس الجهاز أو أجهزة مختلفة**، والـ data **byte- أو message-oriented**.'),
        },
      ],
      trap: t('**Ordinary pipes** require a ==parent–child relationship== and are strictly ==unidirectional== (`fd(1)` write → `fd(0)` read); **named pipes** remove the parent–child restriction and allow multiple processes.', 'الـ **ordinary pipes** لازم ==parent–child== و==اتجاه واحد== (`fd(1)` كتابة → `fd(0)` قراءة). والـ **named pipes** من غير الشرط ده ولكذا process.'),
    },

    part(t('Remote Method Invocation (RMI) & RPC vs RMI', 'الـ Remote Method Invocation (RMI) ومقارنتها بالـ RPC'),
      t('RMI is the RPC idea for Java objects. In RPC you call a **function** on another machine; in RMI you call a **method of an object** that lives in another Java program (another **JVM**). The helper on the client side is again called a **stub**, and the one on the server side is the **skeleton**.', 'الـ RMI هو نفس فكرة الـ RPC بس لـ Java objects. في الـ RPC بتنادي **function** على جهاز تاني، وفي الـ RMI بتنادي **method على object** موجود في برنامج Java تاني (**JVM** تانية). اللي بيساعد عند الـ client اسمه برضه **stub**، واللي عند الـ server اسمه **skeleton**.')),
    {
      kind: 'flow',
      title: t('Marshalling parameters in Java RMI', 'الـ marshalling في Java RMI'),
      caption: t('==RMI (Remote Method Invocation)== is a Java mechanism similar to RPC that allows a Java program on one machine to invoke a **method on a remote object** in another JVM.', 'الـ ==RMI (Remote Method Invocation)== في Java شبه الـ RPC: برنامج Java ينادي **method على remote object** في JVM تانية.'),
      steps: [
        { icon: 'code', label: 'val = server.someMethod(A, B)', detail: t('Client JVM invokes the method on a remote object reference.', 'الـ client JVM بينادي الـ method على الـ remote object reference.'), tone: 'cyan' },
        { icon: 'package', label: 'Stub (client side)', detail: t('Marshals the parcel **`A, B, someMethod`** and transmits it across the network.', 'الـ **stub** بيجهّز **`A, B, someMethod`** ويبعتهم على الـ network.'), tone: 'violet' },
        { icon: 'boxes', label: 'Skeleton (server side)', detail: t('Unmarshals parameters and invokes **`boolean someMethod(Object x, Object y)`** on the remote object.', 'الـ **skeleton** بيفكّ الـ parameters وينادي **`boolean someMethod(Object x, Object y)`** على الـ remote object.'), tone: 'amber' },
        { icon: 'refresh', label: 'boolean return value', detail: t('Skeleton marshals the **`boolean return value`** back to the client stub.', 'الـ skeleton بيجهّز الـ **`boolean return value`** ويرجّعه للـ stub.'), tone: 'teal' },
      ],
    },
    {
      kind: 'versus',
      title: t('RPC vs Java RMI at a glance', 'الـ RPC والـ Java RMI في جدول'),
      left: { title: 'RPC', icon: 'terminal', tone: 'violet', tagline: t('Procedural remote calls', 'تنادي procedure') },
      right: { title: 'RMI (Java)', icon: 'boxes', tone: 'cyan', tagline: t('Object-oriented remote calls', 'تنادي method على object') },
      rows: [
        {
          aspect: t('Target', 'بتنادي إيه'),
          left: t('Calls a standalone **procedure** on a remote networked system.', '**procedure** على جهاز تاني.'),
          right: t('Invokes a **method on a remote object** in another JVM.', '**method على remote object** في JVM تانية.'),
        },
        {
          aspect: t('Parameters', 'الـ parameters'),
          left: t('Ordinary data values marshalled into messages.', 'بيانات عادية متجهّزة في رسايل.'),
          right: t('Can pass **Java objects** directly as parameters and return values.', 'ممكن تبعت **Java objects** كـ parameters أو return values.'),
        },
        {
          aspect: t('Proxies', 'مين بيساعد'),
          left: t('**Client-side stub** ↔ **Server-side stub** (+ matchmaker/daemon).', '**Client-side stub** ↔ **Server-side stub** (ومعاهم matchmaker و daemon).'),
          right: t('**Stub** (client) ↔ **Skeleton** (server).', '**Stub** (client) ↔ **Skeleton** (server).'),
        },
      ],
      trap: t('Keep the exact expansion sharp: `RMI` stands for ==Remote Method Invocation== — never "Memory" and never "Installation".', 'احفظ الاسم صح: `RMI` = ==Remote Method Invocation==، مش "Memory" ولا "Installation".'),
    },

    {
      kind: 'recap',
      items: [
        t('Four client–server techniques: **Sockets, RPC, Pipes, RMI**.', '4 طرق للـ client–server: **Sockets** و **RPC** و **Pipes** و **RMI**.'),
        t('Socket = endpoint (`IP:port`); pair of sockets per networked connection; well-known `< 1024`, loopback `127.0.0.1`; Java `Socket` (TCP), `DatagramSocket` (UDP), `MulticastSocket`.', 'الـ socket = endpoint (`IP:port`)، وكل اتنين بيستخدموا زوج. الـ ports اللي `< 1024` معروفة، و `127.0.0.1` هو الـ loopback. وفي Java: `Socket` و `DatagramSocket` و `MulticastSocket`.'),
        t('RPC: networked separate systems; client stub locates server port (via matchmaker) & marshals parameters; daemon/server stub unpacks and executes.', 'الـ RPC بين أجهزة مختلفة على network. الـ client stub بيعرف الـ port (من الـ matchmaker) ويعمل marshalling، والـ daemon والـ server stub بيفكّوا وينفّذوا.'),
        t('Ordinary pipe: one-way (`fd(1)` write → `fd(0)` read), parent–child only. Named pipe: bidirectional, no parent–child, multiple processes (UNIX FIFO half-duplex/local; Windows full-duplex, same/different machines, byte/message-oriented).', 'الـ ordinary pipe: اتجاه واحد (`fd(1)` → `fd(0)`) و parent–child. والـ named pipe: في الاتجاهين ومن غير parent–child (UNIX FIFO على نفس الجهاز، و Windows full-duplex وعلى network).'),
        t('RMI = Remote Method Invocation (Java): invokes methods on remote objects using client **stub** and server **skeleton**.', 'الـ RMI = Remote Method Invocation، برنامج Java ينادي methods على remote objects بـ **stub** و **skeleton**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Socket', definition: t('An endpoint for communication identified by an IP address concatenated with a port number.', 'endpoint للتواصل: IP address ومعاه port number.') },
    { term: 'Loopback (127.0.0.1)', definition: t('Special IP address referring to the computer system on which the process is running.', 'IP خاص بيشاور على نفس الجهاز.') },
    { term: 'Stub', definition: t('Client-side proxy that locates the server port, marshals parameters, and transmits the request.', 'بديل عند الـ client: بيعرف الـ port، ويعمل marshalling للـ parameters، ويبعت الطلب.') },
    { term: 'Matchmaker', definition: t('Server-side lookup service queried by the client kernel to obtain the port number (`P`) of an RPC.', 'خدمة على الـ server الـ client بيسألها عن الـ port (`P`) بتاع الـ RPC.') },
    { term: 'Marshalling', definition: t('Packing parameters into a machine-independent format transmittable across different architectures.', 'تجهيز الـ parameters في شكل ينفع يتبعت على network بين أجهزة مختلفة.') },
    { term: 'Ordinary pipe', definition: t('Unidirectional producer–consumer channel (`fd(1)` write → `fd(0)` read) requiring a parent–child relationship.', 'pipe في اتجاه واحد (`fd(1)` للكتابة → `fd(0)` للقراءة)، ولازم parent–child.') },
    { term: 'Named pipe (FIFO)', definition: t('Bidirectional pipe usable by several unrelated processes (FIFO in UNIX; full-duplex & networked in Windows).', 'pipe في الاتجاهين لكذا process من غير parent–child (اسمها FIFO في UNIX، وفي Windows full-duplex وبتشتغل على network).') },
    { term: 'RMI', definition: t('Remote Method Invocation: Java mechanism invoking methods on remote objects via stub and skeleton.', 'Remote Method Invocation: برنامج Java ينادي method على object في جهاز تاني، بـ stub و skeleton.') },
  ],
}
