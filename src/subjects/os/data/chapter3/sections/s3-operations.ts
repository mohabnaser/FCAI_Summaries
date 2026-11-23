import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Process creation (tree, PID, options, fork/exec/wait) and process termination. */
export const operations: Section = {
  id: 'c3-operations',
  chapterId: 'chapter-3',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Creating & Ending Processes',
  shortTitle: 'Process Operations',
  examWeight: 'core',
  tldr: t(
    'Parents create children into a PID-managed tree (rooted at init, pid=1). In UNIX, fork() duplicates the parent (2^n processes after n calls), exec() replaces its image, wait() collects its status, and processes end via normal exit(), fatal error, or parent abort() / cascading termination.',
    'الـ parent process بتنشئ أبناء في شجرة متعرّفة بالـ PID (جذرها init بـ pid=1). وفي UNIX بتستخدم `fork()` لإنشاء نسخة (2^n عملية بعد n استدعاء)، و`exec()` لتبديل البرنامج، و`wait()` للانتظار؛ وبتنتهي الـ process بـ `exit()` طبيعي أو fatal error أو `abort()` من الأب.',
  ),
  summary: t(
    'How operating systems create and terminate processes: the process tree and PIDs, resource-sharing/execution/address-space options, UNIX fork()/exec()/wait() semantics and 2^n rule, plus all causes of process termination including fatal errors and cascading termination.',
    'إزاي أنظمة التشغيل بتنشئ وتنهي الـ processes: شجرة الـ processes والـ PID، وخيارات مشاركة الموارد والتنفيذ ومساحة الذاكرة، وقواعد `fork()` و`exec()` و`wait()` في UNIX ومعادلة `2^n`، وكل أسباب إنهاء الـ process بما فيها الـ fatal error والـ cascading termination.',
  ),
  estimatedMinutes: 13,
  quizId: 'quiz-c3-operations',
  crossRefQuestionIds: ['c2-fork-create', 'c2-fork-create-2020', 'c2-fork-exit'],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Every OS must provide mechanisms for **process creation** and **process termination**. Everyday motivation: in Google Chrome, **each tab runs as a separate process** so one crashed tab never takes down the rest of the browser.',
        'أي نظام تشغيل لازم يوفّر آليات لـ **إنشاء الـ processes وإنهائها**. ومثال عملي واضح: في Google Chrome، **كل tab بتشتغل كـ process مستقلة** عشان لو صفحة وقعت ما توقّعش باقي المتصفح.',
      ),
    },

    part(t('Process tree & creation choices', 'شجرة الـ Processes وخيارات الإنشاء'), t('Parents create children, which in turn create other processes.', 'الـ parent بتنشئ أبناء، والأبناء بدورهم بينشئوا processes تانية.')),
    {
      kind: 'definition',
      term: 'Process tree & PID',
      definition: t(
        'Each process is identified and managed via a unique integer **process identifier (`pid`)**. Parent–child creation forms a **tree of processes** — in Linux, the root of all user processes is ==`init` (`pid = 1`)==.',
        'كل process بتتعرّف وتُدار برقم صحيح فريد اسمه **process identifier (`pid`)**. وعلاقة الأب بالأبناء بتكوّن **tree of processes** — وفي Linux الجذر الأساسي للشجرة هو ==`init` (`pid = 1`)==.',
      ),
    },
    {
      kind: 'details',
      title: t('Sample Linux process tree branches (under init pid = 1)', 'مثال فروع شجرة Linux تحت init (pid = 1)'),
      badge: 'Lecture example',
      blocks: [
        {
          kind: 'cards',
          columns: 3,
          items: [
            {
              icon: 'user',
              tag: 'pid 8415',
              title: 'login',
              body: t('Spawns `bash` (8416), which runs `ps` (9298) and `emacs` (9204).', 'بينشئ `bash` (8416)، اللي بدوره بيشغّل `ps` (9298) ومعاه `emacs` (9204).'),
              tone: 'cyan',
            },
            {
              icon: 'settings',
              tag: 'pid 2',
              title: 'kthreadd',
              body: t('Creates kernel helpers `khelper` (6) and `pdflush` (200).', 'بينشئ عمليات مساعدة للـ kernel زي `khelper` (6) ومعاه `pdflush` (200).'),
              tone: 'violet',
            },
            {
              icon: 'network',
              tag: 'pid 3028',
              title: 'sshd',
              body: t('Spawns remote-session `sshd` (3610) running `tcsch` (4005).', 'بينشئ `sshd` (3610) لجلسة اتصال عن بُعد بتشغّل `tcsch` (4005).'),
              tone: 'teal',
            },
          ],
        },
      ],
    },
    {
      kind: 'table',
      caption: t('Three design dimensions when a parent creates a child', 'التلات خيارات الأساسية عند إنشاء process ابن'),
      headers: [t('Dimension', 'البُعد'), t('Possible options', 'الخيارات الممكنة')],
      rows: [
        [
          t('Resource sharing', 'مشاركة الموارد'),
          t('Share **all** resources · child shares a **subset** of parent’s resources · share **no** resources', 'يشاركوا **كل** الموارد · الابن ياخد **جزء (subset)** من موارد الأب · **مفيش** مشاركة موارد'),
        ],
        [
          t('Execution', 'أسلوب التنفيذ'),
          t('Parent and children run **concurrently** · parent **waits** until some or all children terminate', 'الأب والأبناء يشتغلوا **في نفس الوقت (concurrently)** · الأب **يستنى** لحد ما بعض أو كل الأبناء ينتهوا'),
        ],
        [
          t('Address space', 'مساحة الذاكرة'),
          t('Child is a **duplicate** of the parent program · child has a **new program loaded** into it', 'الابن يكون **نسخة مطابقة** من برنامج الأب · الابن **يتحمّل فيه برنامج جديد**'),
        ],
      ],
    },

    part(t('UNIX fork(), exec() & wait()', 'أوامر `fork()` و`exec()` و`wait()` في UNIX')),
    {
      kind: 'flow',
      title: t('Standard UNIX creation lifecycle', 'دورة إنشاء الـ Process في UNIX'),
      steps: [
        {
          icon: 'fork',
          label: 'fork()',
          detail: t('==Creates a new child process== duplicating the parent. Both resume **right after `fork()`** (not at `main()`).', '==بتنشئ process ابن جديدة== كنسخة من الأب. والاتنين بيكمّلوا التنفيذ **من السطر اللي بعد `fork()` مباشرة** (مش من أول `main()`).'),
          tone: 'cyan',
        },
        {
          icon: 'package',
          label: 'child: exec()',
          detail: t('Replaces the child’s memory space with a **new program**. Code after a successful `exec()` **never runs**.', 'بتبدّل ذاكرة الابن بـ **برنامج جديد بالكامل**. وأي كود مكتوب بعد `exec()` ناجحة **عمره ما بيتنفّذ**.'),
          tone: 'violet',
        },
        {
          icon: 'pause',
          label: 'parent: wait()',
          detail: t('Parent moves off the CPU and pauses until the child terminates.', 'الأب بيتوقف مؤقتًا لحد ما الابن يخلص تنفيذ.'),
          tone: 'amber',
        },
        {
          icon: 'check',
          label: 'child exit() → parent resumes',
          detail: t('Child returns its exit status through `wait()`, and the parent continues.', 'الابن بيرجّع الـ exit status للأب عبر `wait()`، والأب بيكمّل شغله.'),
          tone: 'teal',
        },
      ],
      trap: t(
        'Do not swap them: ==`fork()`== creates a new process; ==`exec()`== does NOT create a process — it only loads a new program into the existing process’s address space; ==`exit()`== terminates a process.',
        'ما تبدّلش بينهم: ==`fork()`== هي اللي بتنشئ process جديدة؛ أما ==`exec()`== فمبتنشئش process جديدة، دي بس بتبدّل البرنامج داخل الـ process الحالية؛ و==`exit()`== هي اللي بتنهي الـ process.',
      ),
    },
    {
      kind: 'formula',
      title: t('fork() rules & process count formula', 'قواعد `fork()` وحساب عدد الـ Processes'),
      formulas: [
        {
          expr: 'Total processes = 2^n   (new children = 2^n - 1)',
          label: t('After `n` sequential `fork()` calls (with no conditionals)', 'بعد `n` استدعاءات متتالية لـ `fork()` بدون شروط'),
          note: t('Example: 3 consecutive `fork()` calls → `2^3 = 8` total processes (1 original parent + 7 children).', 'مثال: 3 استدعاءات متتالية لـ `fork()` بتنتج `2^3 = 8` processes (الأب الأصلي + 7 أبناء).'),
        },
        {
          expr: 'pid = fork()  =>  0 (child) | > 0 (parent gets child PID) | < 0 (error)',
          label: t('One call, two distinct return values', 'استدعاء واحد بقيمتين مختلفتين للرجوع'),
          note: t('The child receives `0`; the parent receives the child’s positive `pid`; a negative value means fork failed.', 'الابن بياخد `0`؛ والأب بياخد الـ `pid` الموجب بتاع الابن؛ والقيمة السالبة معناها فشل الإنشاء.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'fork-trace',
      title: t('Trace parent & child side by side', 'تتبّع الأب والابن خطوة بخطوة'),
      caption: t(
        'Step through `fork()`, `execlp("/bin/ls", ...)`, and `wait(NULL)`. Watch both processes branch after `fork()` and see the child’s memory image replaced on `execlp()`.',
        'امشي خطوة بخطوة مع `fork()` ثم `execlp("/bin/ls", ...)` ثم `wait(NULL)`. لاحظ انقسام المسار بعد `fork()` وتبديل برنامج الابن عند `execlp()`.',
      ),
    },
    {
      kind: 'details',
      title: t('Full UNIX C program (fork / execlp / wait)', 'كود الـ C الكامل من المحاضرة (fork / execlp / wait)'),
      badge: 'C reference',
      blocks: [
        {
          kind: 'code',
          title: 'C program forking a separate process',
          language: 'c',
          code: `#include <sys/types.h>
#include <stdio.h>
#include <unistd.h>

int main() {
    pid_t pid = fork();

    if (pid < 0) {                      /* error occurred */
        fprintf(stderr, "Fork Failed");
        return 1;
    } else if (pid == 0) {              /* child process */
        execlp("/bin/ls", "ls", NULL);  /* replaces memory image; nothing below runs on success */
    } else {                            /* parent process */
        wait(NULL);                     /* wait for child to complete */
        printf("Child Complete");
    }
    return 0;
}`,
          caption: t(
            'Parent waits on `wait(NULL)` while the child executes `/bin/ls` and exits.',
            'الأب بيستنى عند `wait(NULL)` بينما الابن بينفّذ `/bin/ls` ثم ينتهي.',
          ),
        },
      ],
    },

    part(t('Process termination', 'إنهاء الـ Process'), t('Normal exit, fatal error, or killed by another process.', 'إنهاء طبيعي، أو خطأ قاتل، أو إنهاء بواسطة process تانية.')),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'check',
          tag: 'normal exit',
          title: 'Normal termination — exit()',
          body: t(
            'The process executes its last statement and asks the OS to delete it via ==`exit()`==. It returns its status to the parent (collected by `wait()`), and the OS **deallocates all of its resources**.',
            'الـ process بتنفّذ آخر سطر وتطلب من الـ OS حذفها بـ ==`exit()`==. بترجّع الـ status للأب (عبر `wait()`)، والـ OS **بيحرر مواردها** بالكامل.',
          ),
          tone: 'teal',
        },
        {
          icon: 'alert',
          tag: 'abnormal',
          title: 'Fatal error (abnormal termination)',
          body: t(
            'If a process triggers a ==fatal error== (such as divide-by-zero, illegal memory access, or invalid instruction), the OS terminates it abnormally and reclaims its resources.',
            'لو الـ process وقعت في ==fatal error== (زي القسمة على صفر أو وصول غير قانوني للذاكرة)، الـ OS بينهيها بشكل غير طبيعي (abnormal) ويحرر مواردها.',
          ),
          tone: 'amber',
        },
        {
          icon: 'x',
          tag: 'parent kills child',
          title: 'Killed by another process — abort()',
          body: t(
            'A parent may terminate its children via `abort()` when: (1) the child **exceeded allocated resources**, (2) the **task is no longer required**, or (3) the **parent is exiting**.',
            'الأب ممكن ينهي أبناءه بأمر `abort()` في 3 حالات: (1) الابن **تجاوز الموارد المخصصة ليه**، أو (2) **المهمة مبقتش مطلوبة**، أو (3) **الأب نفسه بينتهي**.',
          ),
          tone: 'rose',
        },
        {
          icon: 'trash',
          tag: 'parent exits',
          title: 'Cascading termination',
          body: t(
            'Some operating systems do not allow a child to continue after its parent exits — the OS automatically terminates **all children and descendants**.',
            'بعض أنظمة التشغيل مبتسمحش للابن يكمّل بعد خروج الأب — فالـ OS بينهي **كل الأبناء والفروع التابعة ليه** تلقائيًا.',
          ),
          tone: 'violet',
        },
      ],
      trap: t(
        'Do NOT assume `exit()` is the only way a process ends: ==normal exit==, ==fatal error==, and ==being killed by another process (`abort()` / cascading)== are ALL valid causes of process termination.',
        'ما تفتكرش إن `exit()` هي الطريقة الوحيدة لإنهاء الـ process: ==الإنهاء الطبيعي (normal exit)==، و==الخطأ القاتل (fatal error)==، و==الإنهاء من process تانية (`abort()` أو cascading)== كلهم أسباب صحيحة لإنهاء الـ process.',
      ),
    },

    {
      kind: 'exam',
      title: t('Final exam radar: UNIX calls & termination causes', 'رادار الفاينل: أوامر UNIX وأسباب الإنهاء'),
      body: t(
        'Four final-exam questions appear here: three cross-referenced from Chapter 2 test the UNIX system calls for creating and terminating processes (`fork()` and `exit()`), and Chapter 3 tests the complete set of reasons a process may be terminated.',
        'أربع أسئلة فاينل مرتبطين بالدرس ده: تلات أسئلة مشتركة مع Chapter 2 بتختبر أوامر UNIX المسؤولة عن إنشاء وإنهاء الـ processes (`fork()` و`exit()`)، وسؤال في Chapter 3 بيختبر كل الأسباب الممكنة لإنهاء الـ process.',
      ),
      refs: ['c3-termination-reasons', 'c2-fork-create', 'c2-fork-create-2020', 'c2-fork-exit'],
    },
    {
      kind: 'recap',
      items: [
        t('Processes form a PID-managed tree; Linux root is `init` (`pid = 1`).', 'الـ processes بتكوّن شجرة متعرّفة بالـ PID، وجذرها في Linux هو `init` (`pid = 1`).'),
        t('Child choices — resources (all / subset / none), execution (concurrent / parent waits), address space (duplicate / new program).', 'خيارات الابن: الموارد (الكل / جزء / لا شيء)، التنفيذ (مع بعض / الأب يستنى)، ومساحة الذاكرة (نسخة / برنامج جديد).'),
        t('`fork()` creates a child (`0` in child, child PID in parent; `2^n` after `n` calls); `exec()` replaces the image; `wait()` collects status.', 'دالة `fork()` بتنشئ ابن (`0` في الابن والـ PID بتاع الابن في الأب؛ و`2^n` بعد `n` استدعاء)؛ و`exec()` بتبدّل البرنامج؛ و`wait()` بتستقبل الحالة.'),
        t('Termination causes: normal `exit()` (OS deallocates resources), fatal error, or killed by another process (`abort()` / cascading termination).', 'أسباب الإنهاء: `exit()` طبيعي (مع تحرير الموارد)، أو fatal error، أو قتلها بواسطة process تانية (`abort()` أو cascading termination).'),
      ],
    },
  ],
  examFocus: [
    t('UNIX process creation uses `fork()` and normal termination uses `exit()`; `exec()` replaces the program image without creating a new process.', 'في UNIX الإنشاء بيكون بـ `fork()` والإنهاء الطبيعي بـ `exit()`؛ أما `exec()` فبتبدّل البرنامج بدون إنشاء process جديدة.'),
    t('A process may terminate via normal exit, a fatal error, or being killed by another process (parent `abort()` / cascading termination).', 'الـ process ممكن تنتهي بـ normal exit، أو fatal error، أو إنها تتقتل بواسطة process تانية (`abort()` أو cascading termination).'),
  ],
  keyTerms: [
    { term: 'pid', definition: t('Unique integer process identifier used by the OS to identify and manage a process.', 'رقم صحيح فريد بيستخدمه الـ OS للتعرف على الـ process وإدارتها.') },
    { term: 'fork()', definition: t('UNIX system call that creates a new child process (returns 0 to child, child PID to parent).', 'System call في UNIX بتنشئ process ابن جديدة (بترجّع 0 للابن والـ PID بتاع الابن للأب).') },
    { term: 'exec()', definition: t('Replaces the calling process’s memory space with a new program; code after it never runs on success.', 'بتبدّل مساحة الذاكرة للـ process الحالية ببرنامج جديد؛ والكود بعدها مبيشتغلش لو نجحت.') },
    { term: 'wait()', definition: t('Causes the parent to pause until a child terminates and collects its exit status.', 'بتخلّي الأب يستنى لحد ما الابن ينتهي وياخد الـ exit status بتاعته.') },
    { term: 'abort()', definition: t('System call allowing a parent to terminate a child process.', 'أمر بيسمح للأب إنه ينهي process ابن قسرًا.') },
    { term: 'Cascading termination', definition: t('OS policy terminating all children automatically when their parent terminates.', 'سياسة في بعض الأنظمة بتنهي كل الأبناء تلقائيًا بمجرد انتهاء الأب.') },
  ],
}
