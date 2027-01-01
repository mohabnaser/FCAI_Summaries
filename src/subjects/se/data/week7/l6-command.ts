import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 28–34: the remote control, Command in UML and Java, undo/redo, Command vs Strategy, the text-editor exercise. */
export const command: Lesson = {
  id: 'w7-command',
  weekId: 'week-7',
  order: 6,
  title: 'Command: Turn a Request into an Object',
  shortTitle: 'Command',
  slides: [28, 29, 30, 31, 32, 33, 34],
  minutes: 22,
  tldr: t(
    'A remote with seven slots must drive a dozen vendor classes that share no interface. **Command** wraps each request in an object with `execute()` and `undo()`, so the remote (**invoker**) never meets the device (**receiver**). And once a request is an object, you can **store it, queue it, log it, group it into a macro, and undo it** with two stacks.',
    'ريموت فيه سبع أماكن لازم يشغّل كتير من classes الموردين اللي مفيش بينهم interface مشتركة. الـ **Command** بيحط كل طلب في object فيه `execute()` و`undo()`، فالريموت (**invoker**) عمره ما بيقابل الجهاز (**receiver**). ولما الطلب يبقى object تقدر **تخزّنه، وتحطه في queue، وتسجّله، وتجمّعه في macro، وتعمله undo** باتنين stacks.',
  ),
  blocks: [
    part(t('The crisis: seven slots, a zoo of vendor APIs', 'الأزمة: سبع أماكن وكل مورّد بـ API شكل')),
    {
      kind: 'code',
      title: 'The vendor classes',
      verdict: 'bad',
      highlight: [9, 10],
      code: `class Light      { void on(); void off(); }
class GarageDoor { void up(); void down(); void stop(); void lightOn(); }
class Stereo     { void on(); void setCd(); void setVolume(int v); }
class CeilingFan { void high(); void medium(); void low(); void off(); }
// ...and a dozen more vendor classes

// The naive remote:
void onButtonWasPushed(int slot) {
    if (slot == garageDoor) door.up();
    else if (slot == stereoSlot) { stereo.on(); stereo.setCd(); stereo.setVolume(11); }
    // every new vendor class edits the remote
}`,
      notes: [t('Seven slots, on/off buttons and an undo button, with **no common interface**. Look at the methods: `on()`, `up()`, `high()`.', 'سبع أماكن، وأزرار on/off، وزرار undo، و**مفيش interface مشتركة**. بص على الـ methods: `on()` و`up()` و`high()`.')],
    },
    {
      kind: 'idea',
      title: 'The waitress cannot cook',
      icon: 'scroll',
      tone: 'amber',
      text: t('She takes the order slip and calls `orderUp()`. She never learns how to make a burger. **That decoupling is the whole pattern.**', 'بتاخد ورقة الأوردر وتنادي `orderUp()`. وعمرها ما بتعرف البرجر بيتعمل إزاي. **الفصل ده هو الـ pattern كله.**'),
      analogy: t('The slip can wait on the counter, be one of twenty, or be thrown away. A spoken request can do none of that. Writing it down turned the request into a *thing*.', 'الورقة ممكن تستنى على الرخامة، أو تبقى واحدة من عشرين، أو تترمي. الطلب بالكلام ميعملش كده. لما اتكتب، الطلب بقى *حاجة* تتمسك.'),
    },
    {
      kind: 'table',
      caption: t('The diner, mapped to the pattern', 'المطعم والـ pattern'),
      headers: ['Diner', 'Role', 'Command pattern'],
      rows: [
        [t('Customer'), t('Creates the order', 'بيعمل الأوردر'), t('**Client**')],
        [t('Order slip'), t('Encapsulates the request', 'شايلة الطلب جواها'), t('**Command**')],
        [t('Waitress'), t('Takes the order, calls `orderUp()`', 'بتاخد الأوردر وتنادي `orderUp()`'), t('**Invoker**')],
        [t('Cook'), t('Knows how to make the meal', 'عارف الأكل بيتعمل إزاي'), t('**Receiver**')],
        [t('`orderUp()`'), t('The one method she calls', 'الـ method الوحيدة اللي بتناديها'), t('`execute()`')],
      ],
    },

    part(t('The pattern', 'الـ pattern')),
    {
      kind: 'memorize',
      label: 'Command',
      text: 'Command encapsulates a request as an object, thereby letting you parameterize other objects with different requests, queue or log requests, and support undoable operations.',
      source: 'Head First Design Patterns, Ch. 6',
    },
    {
      kind: 'diagram',
      id: 'w7-command',
      title: t('The requester never meets the performer', 'اللي بيطلب عمره ما بيقابل اللي بينفّذ'),
      caption: t('The client creates the command, binds the receiver and loads it into the invoker. After that, the invoker only calls `execute()`.', 'الـ client بيعمل الـ command، ويربطه بالـ receiver، ويحطه في الـ invoker. وبعد كده الـ invoker بينادي `execute()` بس.'),
    },
    {
      kind: 'code',
      title: 'Command, LightOnCommand and the Null Object',
      verdict: 'good',
      highlight: [9, 10, 14],
      code: `public interface Command {
    void execute();
    void undo();
}

public class LightOnCommand implements Command {
    private final Light light;                        // the receiver
    public LightOnCommand(Light light) { this.light = light; }
    public void execute() { light.on(); }
    public void undo()    { light.off(); }
}

// Null Object: no null checks in the remote
public class NoCommand implements Command {
    public void execute() { }
    public void undo() { }
}`,
      notes: [t('**Null Object:** an empty slot holds a `NoCommand`, so the remote never writes `if (command != null)`.', '**Null Object:** المكان الفاضي فيه `NoCommand`، فالريموت عمره ما بيكتب `if (command != null)`.')],
    },
    {
      kind: 'code',
      title: 'MacroCommand.java — many commands, one button',
      verdict: 'good',
      highlight: [10],
      code: `public class MacroCommand implements Command {
    private final Command[] commands;
    public MacroCommand(Command[] commands) { this.commands = commands; }

    public void execute() {
        for (Command c : commands) c.execute();
    }
    public void undo() {                     // reverse order!
        for (int i = commands.length - 1; i >= 0; i--)
            commands[i].undo();
    }
}`,
      notes: [t('**Why reverse?** “Party mode” turns on the lights, then the stereo, then sets the volume. Undo must restore the volume **before** switching the stereo off. Unwind like a stack.', '**ليه بالعكس؟** “Party mode” بيشغّل النور، وبعدين الـ stereo، وبعدين يظبط الصوت. والـ undo لازم يرجّع الصوت **قبل** ما يقفل الـ stereo. فُك زي الـ stack.')],
    },

    part(t('Undo and redo with two stacks', 'Undo وredo باتنين stacks')),
    {
      kind: 'diagram',
      id: 'w7-undo-redo',
      title: t('Commands move between two stacks', 'الـ commands بتتنقل بين اتنين stacks'),
    },
    {
      kind: 'table',
      caption: t('Three operations, one rule each', 'تلات عمليات، ولكل واحدة قاعدة'),
      headers: ['Operation', 'What happens'],
      rows: [
        [t('`execute(c)`'), t('`c.execute(); undo.push(c); redo.clear();`')],
        [t('`undo()`'), t('`c = undo.pop(); c.undo(); redo.push(c);`')],
        [t('`redo()`'), t('`c = redo.pop(); c.execute(); undo.push(c);`')],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('Why does a new command clear redo?', 'ليه الـ command الجديد بيمسح الـ redo؟'),
      body: t('Because **history forked**. The commands waiting in redo were recorded against a document that no longer exists.', 'عشان **التاريخ اتفرّع**. الـ commands اللي مستنية في الـ redo اتسجلت على نسخة من المستند مبقتش موجودة.'),
    },
    {
      kind: 'cards',
      title: t('Where Command runs the world', 'الـ Command شغّال فين'),
      columns: 3,
      items: [
        { icon: 'notebook', title: 'Editor undo', tone: 'blue', body: t('Every edit is a command on the history stack.', 'كل تعديل command على الـ history stack.') },
        { icon: 'refresh', title: 'Saga / transaction rollback', tone: 'rose', body: t('Each step has a **compensating action**, run in reverse on failure.', 'كل خطوة ليها **compensating action** بتتنفذ بالعكس لو حصل فشل.') },
        { icon: 'cpu', title: 'Thread pools', tone: 'teal', body: t('`Runnable` is a command; the executor is the invoker.', 'الـ `Runnable` هو command؛ والـ executor هو الـ invoker.') },
        { icon: 'hourglass', title: 'Job queues', tone: 'amber', body: t('Serialised commands wait for workers.', 'commands متحوّلة لداتا ومستنية workers.') },
        { icon: 'scroll', title: 'Event sourcing', tone: 'violet', body: t('Store the commands/events, and **replay** them to rebuild the state.', 'خزّن الـ commands/events، و**شغّلهم تاني** عشان ترجّع الحالة.') },
      ],
    },

    part(t('Command vs Strategy', 'الـ Command ضد الـ Strategy')),
    {
      kind: 'versus',
      title: t('Same skeleton, different intent', 'نفس الهيكل، ونية مختلفة'),
      left: { title: 'Command', tagline: t('WHAT should be done, and when', 'إيه اللي يتعمل، وإمتى'), icon: 'scroll', tone: 'violet' },
      right: { title: 'Strategy', tagline: t('HOW something is done', 'الحاجة بتتعمل إزاي'), icon: 'route', tone: 'teal' },
      rows: [
        { aspect: 'Contains', left: t('A **receiver** bundled with an action.', '**receiver** ومعاه الفعل.'), right: t('An algorithm.', 'خوارزمية.') },
        { aspect: 'When it runs', left: t('Maybe **later**: it can be queued, logged or undone.', 'ممكن **بعدين**: يتحط في queue أو يتسجل أو يتعمله undo.'), right: t('**Right away**; the context wants a result back.', '**على طول**؛ والـ context عايز نتيجة ترجعله.') },
        { aspect: 'Memory', left: t('Remembers enough to **reverse itself**.', 'فاكر كفاية عشان **يعكس نفسه**.'), right: t('Does not need to remember.', 'مش محتاج يفتكر.') },
      ],
      verdict: t('Name a pattern by its **intent, not its shape**. On a UML diagram these two look the same.', 'سمّي الـ pattern على حسب **نيته مش شكله**. في رسمة UML الاتنين شبه بعض.'),
    },

    part(t('Practice: rescue the text editor', 'تمرين: أنقذ الـ text editor')),
    {
      kind: 'code',
      title: 'TextEditor.java — the starter monolith',
      verdict: 'bad',
      highlight: [5, 15],
      code: `public class TextEditor {
    private StringBuilder text = new StringBuilder();

    public void handle(String cmd, String arg) {
        switch (cmd) {
            case "insert":
                text.append(arg);
                break;
            case "delete":
                text.setLength(text.length() - Integer.parseInt(arg));
                break;
            case "upper":
                text = new StringBuilder(text.toString().toUpperCase());
                break;
            case "undo":   // ??? no history at all
                break;
            default:
                throw new IllegalArgumentException();
        }
    }
}`,
    },
    {
      kind: 'practice',
      stage: 'Refactoring exercise',
      title: 'Refactor to Command with a History',
      task: t(
        '**1.** Extract `EditorCommand` with `execute()` and `undo()`. **2.** One class per case: Insert, Delete, Upper. **3.** A `History` with undo and redo stacks. **4.** `handle()` only builds and runs commands. **Stretch:** a `switch(cmd)` still builds the commands. Move it into a `CommandFactory` so that adding “replace” touches **one registration line**.',
        '**1.** طلّع `EditorCommand` فيه `execute()` و`undo()`. **2.** class لكل case: Insert وDelete وUpper. **3.** `History` فيه undo stack وredo stack. **4.** `handle()` تبني الـ commands وتشغّلها بس. **زيادة:** لسه فيه `switch(cmd)` بيبني الـ commands. انقله لـ `CommandFactory` بحيث إضافة “replace” تلمس **سطر تسجيل واحد**.',
      ),
      hints: [
        t('After `delete 3`, which three characters must `undo()` put back? Who knows them, and at what moment?', 'بعد `delete 3`، أنهي تلات حروف `undo()` لازم ترجّعهم؟ ومين عارفهم، وفي أنهي لحظة؟'),
        t('`upper` loses information: “Hi” and “HI” both become “HI”. Save the old text before changing it.', '`upper` بتضيّع معلومات: “Hi” و“HI” الاتنين بيبقوا “HI”. احفظ النص القديم قبل ما تغيّره.'),
        t('For the stretch task, think of a `Map` from the command’s name to a function that builds it.', 'للجزء الزيادة، فكّر في `Map` من اسم الـ command لـ function بتبنيه.'),
      ],
      answer: [
        {
          kind: 'code',
          title: 'The commands',
          verdict: 'good',
          highlight: [22, 23, 29, 30],
          code: `class Document {                         // the receiver
    private StringBuilder text = new StringBuilder();
    void append(String s) { text.append(s); }
    String removeLast(int n) {
        int from = Math.max(0, text.length() - n);
        String removed = text.substring(from);
        text.setLength(from);
        return removed;
    }
    String text() { return text.toString(); }
    void replaceAll(String s) { text = new StringBuilder(s); }
}

interface EditorCommand { void execute(); void undo(); }

record InsertCommand(Document doc, String s) implements EditorCommand {
    public void execute() { doc.append(s); }
    public void undo()    { doc.removeLast(s.length()); }
}
class DeleteCommand implements EditorCommand {
    private final Document doc; private final int n;
    private String removed;                                  // state for undo
    public void execute() { removed = doc.removeLast(n); }   // captured here
    public void undo()    { doc.append(removed); }
    DeleteCommand(Document doc, int n) { this.doc = doc; this.n = n; }
}
class UpperCommand implements EditorCommand {
    private final Document doc;
    private String before;
    public void execute() { before = doc.text(); doc.replaceAll(before.toUpperCase()); }
    public void undo()    { doc.replaceAll(before); }
    UpperCommand(Document doc) { this.doc = doc; }
}`,
        },
        {
          kind: 'code',
          title: 'History, factory and the thin editor',
          verdict: 'good',
          highlight: [4, 12, 24],
          code: `class History {
    private final Deque<EditorCommand> undo = new ArrayDeque<>();
    private final Deque<EditorCommand> redo = new ArrayDeque<>();
    void run(EditorCommand c) { c.execute(); undo.push(c); redo.clear(); }
    void undo() { if (!undo.isEmpty()) { var c = undo.pop(); c.undo(); redo.push(c); } }
    void redo() { if (!redo.isEmpty()) { var c = redo.pop(); c.execute(); undo.push(c); } }
}

class CommandFactory {                                       // stretch task
    private final Map<String, Function<String, EditorCommand>> registry = new HashMap<>();
    CommandFactory(Document doc) {
        registry.put("insert", a -> new InsertCommand(doc, a));   // one line each
        registry.put("delete", a -> new DeleteCommand(doc, Integer.parseInt(a)));
        registry.put("upper",  a -> new UpperCommand(doc));
    }
    EditorCommand create(String cmd, String arg) {
        var builder = registry.get(cmd);
        if (builder == null) throw new IllegalArgumentException(cmd);
        return builder.apply(arg);
    }
}

class TextEditor {
    private final Document doc = new Document();
    private final History history = new History();
    private final CommandFactory factory = new CommandFactory(doc);
    void handle(String cmd, String arg) { history.run(factory.create(cmd, arg)); }
    void undo() { history.undo(); }
    void redo() { history.redo(); }
    String text() { return doc.text(); }
}`,
        },
        {
          kind: 'list',
          title: t('Check your solution against the rubric', 'راجع حلك على الـ rubric'),
          items: [
            t('A command interface with `execute` and `undo`.', 'interface للـ command فيها `execute` و`undo`.'),
            t('One class per operation, with the **state captured for undo**.', 'class لكل عملية، و**الحالة محفوظة عشان الـ undo**.'),
            t('History handles undo and redo, and **redo is cleared on a new command**.', 'الـ History بيعمل undo وredo، و**الـ redo بيتمسح مع command جديد**.'),
            t('The editor has **no switch** on operations.', 'الـ editor **مفيهوش switch** على العمليات.'),
            t('Stretch: a factory registry.', 'الزيادة: factory registry.'),
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('The common mistake', 'الغلطة المشهورة'),
          body: t('A `Delete.undo()` that cannot restore the text, because `execute()` did not store it. **Undo needs the state captured at execute time.**', '`Delete.undo()` مش قادرة ترجّع النص عشان `execute()` محفظتوش. **الـ undo محتاج الحالة اللي اتحفظت وقت الـ execute.**'),
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'Command', definition: t('A request encapsulated as an object, so it can be stored, queued, logged and undone.', 'طلب محطوط في object، فيتخزن ويتحط في queue ويتسجل ويتعمله undo.') },
    { term: 'Invoker', definition: t('Holds commands and calls execute(), without knowing what they do (the remote, the waitress).', 'ماسك الـ commands وبينادي execute() من غير ما يعرف بتعمل إيه (الريموت، الويترس).') },
    { term: 'Receiver', definition: t('The object that knows how to do the real work (the light, the cook).', 'الـ object اللي عارف يعمل الشغل الحقيقي (اللمبة، الشيف).') },
    { term: 'Null Object', definition: t('An object that does nothing, used instead of null so callers need no null checks (NoCommand).', 'object مبيعملش حاجة، بيتستخدم بدل null عشان اللي بينادي ميعملش null checks (NoCommand).') },
    { term: 'Macro command', definition: t('A command made of commands: execute in order, undo in reverse order.', 'command معمول من commands: execute بالترتيب، وundo بالعكس.') },
    { term: 'History (two stacks)', definition: t('An undo stack and a redo stack; a new command clears redo.', 'undo stack وredo stack؛ وأي command جديد بيمسح الـ redo.') },
    { term: 'Compensating action', definition: t('The step that reverses an earlier step, run in reverse order when a saga fails.', 'الخطوة اللي بتعكس خطوة قبلها، وبتتنفذ بالترتيب العكسي لما الـ saga تفشل.') },
    { term: 'Event sourcing', definition: t('Storing the commands/events and replaying them to rebuild state.', 'تخزين الـ commands/events وتشغيلهم تاني عشان ترجّع الحالة.') },
  ],
  recap: [
    t('Command turns a request into an object with execute() and undo().', 'الـ Command بيحوّل الطلب لـ object فيه execute() وundo().'),
    t('Client builds it, invoker triggers it, receiver does the work. Invoker and receiver never meet.', 'الـ client بيبنيه، والـ invoker بيشغّله، والـ receiver بينفّذ. والـ invoker والـ receiver مبيتقابلوش.'),
    t('NoCommand is a Null Object; MacroCommand executes in order and undoes in reverse.', 'الـ NoCommand هو Null Object؛ والـ MacroCommand بينفّذ بالترتيب ويعمل undo بالعكس.'),
    t('Undo/redo = two stacks. A new command clears redo.', 'الـ undo/redo = اتنين stacks. والـ command الجديد بيمسح الـ redo.'),
    t('Undo only works if execute() captured the state it will need.', 'الـ undo بيشتغل بس لو execute() حفظت الحالة اللي هيحتاجها.'),
    t('Command = WHAT and when. Strategy = HOW, right now.', 'الـ Command = إيه وإمتى. والـ Strategy = إزاي، ودلوقتي.'),
  ],
}
