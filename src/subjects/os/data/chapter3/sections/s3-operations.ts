import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 3, Lesson 3: process creation (tree, PID, options, fork/exec/wait) and process termination. */
export const operations: Section = {
  id: 'c3-operations',
  chapterId: 'chapter-3',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Creating & Ending Processes',
  shortTitle: 'Process Operations',
  tldr: t('Parent processes create children into a PID-managed **tree** (Linux root: `init`, `pid = 1`). In UNIX, **`fork()`** creates a duplicate child (**`2^n`** total processes after `n` calls), **`exec()`** replaces the address space with a new program, **`wait()`** collects exit status, and processes terminate via normal **`exit()`**, **fatal error**, or parent **`abort()`** / **cascading termination**.', 'الـ parents بيعملوا children في **tree** كل واحد فيها ليه pid (وأولها في Linux هو `init` بـ `pid = 1`). في UNIX: **`fork()`** بتعمل نسخة (`2^n` processes بعد `n` calls)، و **`exec()`** بتغيّر البرنامج، و **`wait()`** بتستنى الـ status. والـ process بتنتهي بـ **`exit()`** عادي، أو **fatal error**، أو **`abort()`** / **cascading termination**.'),
  summary: t('Process trees and PIDs, resource-sharing/execution/address-space creation options, UNIX fork()/exec()/wait() semantics and the 2^n rule, and all causes of process termination including cascading termination.', 'الـ process tree والـ PIDs، والـ 3 اختيارات وقت الإنشاء، و `fork()` و `exec()` و `wait()` وقاعدة `2^n`، والـ process بتنتهي إزاي.'),
  estimatedMinutes: 13,
  quizId: 'quiz-c3-operations',
  crossRefQuestionIds: ['c2-fork-create', 'c2-fork-create-2020', 'c2-fork-exit'],
  blocks: [
    {
      kind: 'lead',
      text: t('Operating systems must provide mechanisms for **process creation** and **process termination**. Modern browsers such as Google Chrome illustrate the benefit directly: **each tab runs as a separate process** so a failure in one tab does not crash the whole browser.', 'الـ OS لازم يوفّر طريقة **ينشئ بيها processes وينهيها**. مثال: في Google Chrome **كل tab هي process لوحدها**، فلو صفحة وقعت المتصفح كله مبيقعش.'),
    },

    part(
      t('Process tree & creation options', 'الـ process tree واختيارات الإنشاء'),
      t('The first process starts when the system boots, and every other process is created by an existing one. The creator is the **parent** and the new one is the **child**. Children can create their own children, so the result looks like a family tree. Each process has a number, its **pid**, so the OS can tell them apart.', 'أول process بتبدأ مع الـ boot، وأي process بعدها فيه process موجودة هي اللي عملتها. اللي عملت اسمها **parent**، والجديدة اسمها **child**. والـ children ممكن يعملوا children تانيين، فالشكل بيبقى زي شجرة العيلة. وكل process ليها رقم، الـ **pid**، عشان الـ OS يفرّق بينهم.'),
    ),
    {
      kind: 'definition',
      term: 'Process tree & PID',
      definition: t('Each process is identified and managed via a unique integer **process identifier (`pid`)**. Parent–child creation forms a **tree of processes** — in Linux, the root process is ==`init` (`pid = 1`)==.', 'كل process ليها رقم فريد، الـ **process identifier (`pid`)**. والـ parents والـ children بيكوّنوا **tree** أولها في Linux هو ==`init` (`pid = 1`)==.'),
    },
    {
      kind: 'details',
      title: t('Sample Linux process tree branches (under init pid = 1)', 'أمثلة من شجرة Linux تحت init (pid = 1)'),
      badge: 'Linux tree',
      blocks: [
        {
          kind: 'cards',
          columns: 3,
          items: [
            {
              icon: 'user',
              tag: 'pid 8415',
              title: 'login',
              body: t('Spawns `bash` (`8416`), which creates `ps` (`9298`) and `emacs` (`9204`).', 'بيشغّل `bash` (`8416`)، وده بيشغّل `ps` (`9298`) و `emacs` (`9204`).'),
              tone: 'cyan',
            },
            {
              icon: 'settings',
              tag: 'pid 2',
              title: 'kthreadd',
              body: t('Creates kernel threads/helpers `khelper` (`6`) and `pdflush` (`200`).', 'بيعمل kernel threads/helpers: `khelper` (`6`) و `pdflush` (`200`).'),
              tone: 'violet',
            },
            {
              icon: 'network',
              tag: 'pid 3028',
              title: 'sshd',
              body: t('Spawns remote-session `sshd` (`3610`) running `tcsch` (`4005`).', 'بيعمل `sshd` (`3610`) للـ remote session، وده بيشغّل `tcsch` (`4005`).'),
              tone: 'teal',
            },
          ],
        },
      ],
    },
    {
      kind: 'table',
      caption: t('Three design choices when a parent creates a child process', '3 اختيارات لما process تعمل child'),
      headers: [t('Dimension', 'السؤال'), t('Possible options', 'الاختيارات')],
      rows: [
        [
          t('Resource sharing', 'مشاركة الموارد'),
          t('Parent and children share **all** resources · children share a **subset** of parent’s resources · parent and child share **no** resources', 'يشتركوا في **كل** الموارد · الـ child ياخد **جزء** من موارد الـ parent · **ميشتركوش** في حاجة'),
        ],
        [
          t('Execution', 'التنفيذ'),
          t('Parent and children execute **concurrently** · parent **waits** until some or all children terminate', 'الـ parent والـ children يشتغلوا **concurrently** · الـ parent **يستنى** لحد ما بعض أو كل الـ children يخلصوا'),
        ],
        [
          t('Address space', 'الـ address space'),
          t('Child is a **duplicate** of the parent · child has a **new program loaded** into it', 'الـ child **نسخة** من الـ parent · الـ child **بيحمّل برنامج جديد**'),
        ],
      ],
    },

    part(t('UNIX fork(), exec() & wait()', 'الـ fork() والـ exec() والـ wait() في UNIX'),
      t('UNIX splits the job into small steps. `fork()` makes a copy of the running process, so after it there are **two** processes with the same code. Both continue at the **return from** `fork()`, and the only way to know who you are is the returned value: `0` in the child, the child’s pid in the parent. Usually the child then calls `exec()` to run a different program while the parent calls `wait()`.', 'UNIX بيقسم الموضوع خطوات صغيرة. `fork()` بتعمل نسخة من الـ process، فبعدها بيبقى عندنا **اتنين** بنفس الـ code. والاتنين بيكمّلوا من **الـ return بتاع** `fork()`، والطريقة الوحيدة تعرف إنت مين هي القيمة اللي رجعت: `0` عند الـ child، والـ pid بتاع الـ child عند الـ parent. وفي العادي الـ child بينادي `exec()` عشان يشغّل برنامج تاني، والـ parent بينادي `wait()`.')),
    {
      kind: 'flow',
      title: t('Standard UNIX process-creation lifecycle', 'دورة إنشاء process في UNIX'),
      steps: [
        {
          icon: 'fork',
          label: 'fork()',
          detail: t('==Creates a new child process== duplicating the parent’s address space. Both continue at the **return from `fork()`**, so in `pid = fork();` each one gets its own value in `pid`.', '==بتعمل child process جديدة== نسخة من الـ parent. والاتنين بيكمّلوا من **الـ return بتاع `fork()`**، فالمتغير `pid` بيبقى فيه قيمة مختلفة عند كل واحد.'),
          tone: 'cyan',
        },
        {
          icon: 'package',
          label: 'child: exec()',
          detail: t('Used after `fork()` to **replace the child’s memory space with a new program**. Code after a successful `exec()` never executes.', 'بعد `fork()` عشان **نغيّر الـ memory بتاعة الـ process ببرنامج جديد**. وأي code بعدها مبيتنفّذش لو نجحت.'),
          tone: 'violet',
        },
        {
          icon: 'pause',
          label: 'parent: wait()',
          detail: t('Parent waits until the child process terminates.', 'الـ parent بيقف يستنى الـ child لحد ما يخلص.'),
          tone: 'amber',
        },
        {
          icon: 'check',
          label: 'child exit() → parent resumes',
          detail: t('Child exits and returns its status via `wait()`; parent resumes execution.', 'الـ child بيخلص ويرجّع الـ status للـ `wait()`، والـ parent بيكمّل.'),
          tone: 'teal',
        },
      ],
      trap: t('Keep the three calls distinct: ==`fork()`== creates a new process; ==`exec()`== only replaces the program inside an existing process (never creates a process); ==`exit()`== terminates a process.', 'متلخبطش بينهم: ==`fork()`== بتعمل process جديدة. ==`exec()`== بتغيّر البرنامج جوه process موجودة (مبتعملش process). ==`exit()`== بتنهي الـ process.'),
    },
    {
      kind: 'formula',
      title: t('fork() return values & process count rule', 'الـ fork() بترجّع إيه، وعدد الـ processes'),
      formulas: [
        {
          expr: 'Total processes = 2^n   (new children = 2^n − 1)',
          label: t('After `n` unconditional sequential `fork()` calls', 'بعد `n` مرات `fork()` ورا بعض من غير شروط'),
          note: t('Example: 3 consecutive `fork()` calls produce `2^3 = 8` total processes (1 original parent + 7 children).', 'مثال: 3 مرات `fork()` ورا بعض → `2^3 = 8` processes (الـ parent الأصلي + 7 children).'),
        },
        {
          expr: 'pid = fork()  =>  0 (child) | > 0 (parent gets child PID) | < 0 (error)',
          label: t('One call returns twice with different values', 'call واحدة بترجع بقيمتين'),
          note: t('The child receives `0`; the parent receives the child’s positive `pid`; a negative value indicates fork failure.', 'الـ child بياخد `0`، والـ parent بياخد الـ `pid` بتاع الـ child، ولو رقم سالب يبقى مفيش child اتعمل.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'fork-trace',
      title: t('Trace fork()/exec()/wait() & build the 2^n fork tree', 'امشي مع fork() و exec() و wait() وابني الـ fork tree'),
      caption: t('Step line by line through the C program (`fork`, `execlp`, `wait`), or switch to the interactive `2^n` Fork Tree Builder to watch processes double on every `fork()`.', 'امشي مع الـ C code سطر سطر، أو بدّل على الـ `2^n` tree وشوف العدد بيتضاعف مع كل `fork()`.'),
    },
    {
      kind: 'details',
      title: t('Full UNIX C program (fork / execlp / wait)', 'الـ C program كامل (fork / execlp / wait)'),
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
    pid_t pid;

    /* fork a child process */
    pid = fork();

    if (pid < 0) {                      /* error occurred */
        fprintf(stderr, "Fork Failed");
        return 1;
    } else if (pid == 0) {              /* child process */
        execlp("/bin/ls", "ls", NULL);
    } else {                            /* parent process */
        /* parent will wait for the child to complete */
        wait(NULL);
        printf("Child Complete");
    }
    return 0;
}`,
          caption: t('Parent pauses at `wait(NULL)` while the child replaces its address space with `/bin/ls` and exits.', 'الـ parent واقف عند `wait(NULL)`، والـ child بيشغّل `/bin/ls` وبعدين يخلص.'),
        },
      ],
    },

    part(
      t('Process termination', 'الـ process termination'),
      t('A process can end in three ways: it finishes and calls `exit()`, it makes a serious mistake (**fatal error**) and the OS stops it, or another process stops it, usually its parent (`abort()`). In all cases the OS takes back its memory, files and devices.', 'الـ process بتنتهي بـ 3 طرق: تخلص شغلها وتنادي `exit()`، أو تعمل غلطة كبيرة (**fatal error**) والـ OS يوقفها، أو process تانية توقفها، وغالبًا الـ parent (`abort()`). وفي كل الحالات الـ OS بياخد منها الـ memory والـ files والـ devices.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'check',
          tag: 'normal exit',
          title: 'Normal termination — exit()',
          body: t('The process executes its last statement and asks the OS to delete it using ==`exit()`==. It returns status data from child to parent (via `wait()`), and the OS **deallocates the process’s resources**.', 'الـ process بتنفّذ آخر instruction وتطلب من الـ OS يمسحها بـ ==`exit()`==. الـ status بيروح للـ parent بـ `wait()`، والـ OS بياخد **كل الموارد**.'),
          tone: 'teal',
        },
        {
          icon: 'alert',
          tag: 'abnormal',
          title: 'Fatal error (abnormal termination)',
          body: t('If a process triggers a ==fatal error== (such as divide-by-zero or illegal memory access), the OS terminates it abnormally and reclaims its resources.', 'لو الـ process عملت ==fatal error== زي القسمة على صفر أو memory مش مسموحة، الـ OS بينهيها وياخد مواردها.'),
          tone: 'amber',
        },
        {
          icon: 'x',
          tag: 'parent kills child',
          title: 'Parent terminates children — abort()',
          body: t('A parent may terminate execution of children processes (`abort()`) when: (1) child has **exceeded allocated resources**, (2) **task assigned to child is no longer required**, or (3) **parent is exiting**.', 'الـ parent ممكن ينهي child (`abort()`) في 3 حالات: (1) **الـ child استهلك موارد أكتر من المسموح**، (2) **الشغل بتاعه مبقاش مطلوب**، (3) **الـ parent نفسه بيخرج**.'),
          tone: 'rose',
        },
        {
          icon: 'trash',
          tag: 'parent exits',
          title: 'Cascading termination',
          body: t('Some operating systems do not allow a child to continue if its parent terminates — in such systems, **all children, grandchildren, etc.** are terminated automatically by the OS.', 'فيه أنظمة مبتسمحش للـ child يكمّل لو الـ parent خلص، فالـ OS بينهي **كل الـ children والـ grandchildren** (cascading termination).'),
          tone: 'violet',
        },
      ],
      trap: t('A process does not end ONLY via `exit()`: ==normal exit==, ==fatal error==, and ==killed by another process (`abort()` / cascading termination)== are ALL valid causes of process termination.', 'الـ process مش بتنتهي بـ `exit()` بس: ==خلصت عادي==، أو ==fatal error==، أو ==process تانية نهتها (`abort()` / cascading termination)==، كلهم أسباب صح.'),
    },

    {
      kind: 'recap',
      items: [
        t('Processes form a PID-managed tree; Linux root is `init` (`pid = 1`).', 'الـ processes شجرة وكل واحدة ليها pid. في Linux أولها `init` (`pid = 1`).'),
        t('Creation choices: resource sharing (all / subset / none), execution (concurrent / parent waits), address space (duplicate / new program).', 'اختيارات الإنشاء: الموارد (كل / جزء / ولا حاجة)، والتنفيذ (concurrent / الـ parent يستنى)، والـ address space (نسخة / برنامج جديد).'),
        t('`fork()` creates a duplicate child (`0` to child, child PID to parent; `2^n` total after `n` calls); `exec()` replaces the memory image; `wait()` collects exit status.', 'الـ `fork()` بتعمل نسخة (`0` للـ child والـ child PID للـ parent، و `2^n` بعد `n` calls)، والـ `exec()` بتغيّر البرنامج، والـ `wait()` بتاخد الـ exit status.'),
        t('Termination causes: normal `exit()` (OS deallocates resources), fatal error, or killed by another process (`abort()` / cascading termination).', 'أسباب الانتهاء: `exit()` عادي (والموارد بترجع)، أو fatal error، أو process تانية (`abort()` / cascading termination).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'pid', definition: t('Unique integer process identifier used by the OS to identify and manage a process.', 'رقم فريد الـ OS بيعرف بيه كل process.') },
    { term: 'fork()', definition: t('UNIX system call creating a new child process (returns 0 to child, child PID to parent).', 'UNIX system call بينشئ child process (بيرجّع 0 للـ child، والـ PID بتاع الـ child للـ parent).') },
    { term: 'exec()', definition: t('Replaces the calling process’s memory space with a new program; code after it never runs on success.', 'بيستبدل برنامج الـ process الحالية ببرنامج جديد؛ والـ code اللي بعده مبيتنفّذش لو نجح.') },
    { term: 'wait()', definition: t('Suspends the parent until a child terminates and collects its exit status.', 'بيوقف الـ parent لحد ما الـ child يخلص وياخد الـ status بتاعه.') },
    { term: 'abort()', definition: t('System call allowing a parent process to terminate a child process.', 'system call الـ parent بينهي بيه child.') },
    { term: 'Cascading termination', definition: t('OS policy that terminates all children and descendants automatically when their parent exits.', 'لو الـ parent خلص، كل الـ children والـ grandchildren بيتقفلوا.') },
  ],
}
