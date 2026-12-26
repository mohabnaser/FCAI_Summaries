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
  tldr: t(
    'Parent processes create children into a PID-managed **tree** (Linux root: `init`, `pid = 1`). In UNIX, **`fork()`** creates a duplicate child (**`2^n`** total processes after `n` calls), **`exec()`** replaces the address space with a new program, **`wait()`** collects exit status, and processes terminate via normal **`exit()`**, **fatal error**, or parent **`abort()`** / **cascading termination**.',
    'العمليات الآباء تنشئ أبناء في **شجرة** مُدارة بالـ PID (جذرها في Linux هو `init` بـ `pid = 1`). في UNIX تنشئ **`fork()`** نسخة (`2^n` عملية بعد `n` استدعاء)، وتستبدل **`exec()`** البرنامج، وتنتظر **`wait()`** الحالة؛ وتنتهي العملية بـ **`exit()`** طبيعي أو **fatal error** أو **`abort()`** / **cascading termination**.',
  ),
  summary: t(
    'Process trees and PIDs, resource-sharing/execution/address-space creation options, UNIX fork()/exec()/wait() semantics and the 2^n rule, and all causes of process termination including cascading termination.',
    'شجرة العمليات وأرقام الـ PID، وخيارات الإنشاء الثلاثة، وقواعد `fork()` و`exec()` و`wait()` في UNIX ومعادلة `2^n`، وأسباب إنهاء العملية بما فيها الـ fatal error والـ cascading termination.',
  ),
  estimatedMinutes: 13,
  quizId: 'quiz-c3-operations',
  crossRefQuestionIds: ['c2-fork-create', 'c2-fork-create-2020', 'c2-fork-exit'],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Operating systems must provide mechanisms for **process creation** and **process termination**. Modern browsers such as Google Chrome illustrate the benefit directly: **each tab runs as a separate process** so a failure in one tab does not crash the whole browser.',
        'لا بد أن يوفّر نظام التشغيل آليات لـ **إنشاء العمليات وإنهائها**. ومثال عملي واضح: في Google Chrome **تعمل كل tab كـ process مستقلة** بحيث لا يؤدي تعطل صفحة واحدة إلى سقوط المتصفح بالكامل.',
      ),
    },

    part(
      t('Process tree & creation options', 'شجرة العمليات وخيارات الإنشاء'),
      t('Parent processes create children, which in turn create other processes, forming a tree of processes.', 'العملية الأب تنشئ أبناءً، والأبناء ينشئون عمليات أخرى، فتتكوّن شجرة عمليات.'),
    ),
    {
      kind: 'definition',
      term: 'Process tree & PID',
      definition: t(
        'Each process is identified and managed via a unique integer **process identifier (`pid`)**. Parent–child creation forms a **tree of processes** — in Linux, the root process is ==`init` (`pid = 1`)==.',
        'تُعرَّف كل عملية وتُدار برقم صحيح فريد هو **process identifier (`pid`)**، وتكوّن علاقة الآباء بالأبناء **شجرة عمليات** جذرها في Linux هو ==`init` (`pid = 1`)==.',
      ),
    },
    {
      kind: 'details',
      title: t('Sample Linux process tree branches (under init pid = 1)', 'أمثلة فروع شجرة Linux تحت init (pid = 1)'),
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
              body: t('Spawns `bash` (`8416`), which creates `ps` (`9298`) and `emacs` (`9204`).', 'ينشئ `bash` (`8416`) الذي يشغّل `ps` (`9298`) و`emacs` (`9204`).'),
              tone: 'cyan',
            },
            {
              icon: 'settings',
              tag: 'pid 2',
              title: 'kthreadd',
              body: t('Creates kernel threads/helpers `khelper` (`6`) and `pdflush` (`200`).', 'ينشئ العمليات المساعدة للـ kernel: `khelper` (`6`) و`pdflush` (`200`).'),
              tone: 'violet',
            },
            {
              icon: 'network',
              tag: 'pid 3028',
              title: 'sshd',
              body: t('Spawns remote-session `sshd` (`3610`) running `tcsch` (`4005`).', 'ينشئ `sshd` (`3610`) لجلسة الاتصال البعيدة التي تشغّل `tcsch` (`4005`).'),
              tone: 'teal',
            },
          ],
        },
      ],
    },
    {
      kind: 'table',
      caption: t('Three design choices when a parent creates a child process', 'الأبعاد الثلاثة لخيارات إنشاء عملية ابنة'),
      headers: [t('Dimension', 'البُعد'), t('Possible options', 'الخيارات الممكنة')],
      rows: [
        [
          t('Resource sharing', 'مشاركة الموارد'),
          t('Parent and children share **all** resources · children share a **subset** of parent’s resources · parent and child share **no** resources', 'مشاركة **كل** الموارد · الابن يشارك **جزءًا (subset)** من موارد الأب · **لا توجد** مشاركة موارد'),
        ],
        [
          t('Execution', 'أسلوب التنفيذ'),
          t('Parent and children execute **concurrently** · parent **waits** until some or all children terminate', 'تنفيذ **متزامن (concurrently)** للأب والأبناء · الأب **ينتظر** حتى انتهاء بعض أو كل الأبناء'),
        ],
        [
          t('Address space', 'مساحة العناوين'),
          t('Child is a **duplicate** of the parent · child has a **new program loaded** into it', 'الابن **نسخة مطابقة** من برنامج الأب · تحميل **برنامج جديد** داخل الابن'),
        ],
      ],
    },

    part(t('UNIX fork(), exec() & wait()', 'أوامر `fork()` و`exec()` و`wait()` في UNIX')),
    {
      kind: 'flow',
      title: t('Standard UNIX process-creation lifecycle', 'دورة إنشاء العمليات في UNIX'),
      steps: [
        {
          icon: 'fork',
          label: 'fork()',
          detail: t('==Creates a new child process== duplicating the parent’s address space. Both resume **right after `fork()`**.', '==تنشئ عملية ابنة جديدة== مطابقة لمساحة عناوين الأب، ويستأنف الاثنان التنفيذ **من السطر التالي لـ `fork()` مباشرة**.'),
          tone: 'cyan',
        },
        {
          icon: 'package',
          label: 'child: exec()',
          detail: t('Used after `fork()` to **replace the child’s memory space with a new program**. Code after a successful `exec()` never executes.', 'تُستدعى بعد `fork()` لـ **استبدال مساحة ذاكرة الابن ببرنامج جديد**؛ وأي كود بعدها لا يُنفَّذ عند نجاحها.'),
          tone: 'violet',
        },
        {
          icon: 'pause',
          label: 'parent: wait()',
          detail: t('Parent waits until the child process terminates.', 'يتوقف الأب مؤقتًا حتى تنهي العملية الابنة تنفيذها.'),
          tone: 'amber',
        },
        {
          icon: 'check',
          label: 'child exit() → parent resumes',
          detail: t('Child exits and returns its status via `wait()`; parent resumes execution.', 'ينتهي الابن ويرجّع حالته عبر `wait()` فيستأنف الأب عمله.'),
          tone: 'teal',
        },
      ],
      trap: t(
        'Keep the three calls distinct: ==`fork()`== creates a new process; ==`exec()`== only replaces the program inside an existing process (never creates a process); ==`exit()`== terminates a process.',
        'لا تخلط بين الدوال الثلاث: ==`fork()`== تنشئ عملية جديدة، و==`exec()`== تستبدل البرنامج داخل عملية قائمة فقط (لا تنشئ عملية)، و==`exit()`== تنهي العملية.',
      ),
    },
    {
      kind: 'formula',
      title: t('fork() return values & process count rule', 'قيم الرجوع من `fork()` وقاعدة عدد العمليات'),
      formulas: [
        {
          expr: 'Total processes = 2^n   (new children = 2^n − 1)',
          label: t('After `n` unconditional sequential `fork()` calls', 'بعد `n` استدعاءات متتالية غير مشروطة لـ `fork()`'),
          note: t('Example: 3 consecutive `fork()` calls produce `2^3 = 8` total processes (1 original parent + 7 children).', 'مثال: 3 استدعاءات متتالية لـ `fork()` تنتج `2^3 = 8` عمليات (الأب الأصلي + 7 أبناء).'),
        },
        {
          expr: 'pid = fork()  =>  0 (child) | > 0 (parent gets child PID) | < 0 (error)',
          label: t('One call returns twice with different values', 'استدعاء واحد يرجع بقيمتين مختلفتين'),
          note: t('The child receives `0`; the parent receives the child’s positive `pid`; a negative value indicates fork failure.', 'الابن يستلم `0`، والأب يستلم الـ `pid` الموجب للابن، والقيمة السالبة تعني فشل الإنشاء.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'fork-trace',
      title: t('Trace fork()/exec()/wait() & build the 2^n fork tree', 'تتبّع خطوات الإنشاء والتنفيذ وبناء شجرة التفرّع'),
      caption: t(
        'Step line by line through the C program (`fork`, `execlp`, `wait`), or switch to the interactive `2^n` Fork Tree Builder to watch processes double on every `fork()`.',
        'تتبّع كود الـ C خطوة بخطوة، أو انتقل إلى بناء شجرة `2^n` لتشاهد تضاعف العمليات مع كل استدعاء لـ `fork()`.',
      ),
    },
    {
      kind: 'details',
      title: t('Full UNIX C program (fork / execlp / wait)', 'كود الـ C الكامل (fork / execlp / wait)'),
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
          caption: t(
            'Parent pauses at `wait(NULL)` while the child replaces its address space with `/bin/ls` and exits.',
            'ينتظر الأب عند `wait(NULL)` بينما يستبدل الابن برنامجه بـ `/bin/ls` ثم ينتهي.',
          ),
        },
      ],
    },

    part(
      t('Process termination', 'إنهاء العملية (Process Termination)'),
      t('Normal completion via `exit()`, abnormal termination on fatal error, or parent `abort()`.', 'إنهاء طبيعي بـ `exit()` أو إنهاء غير طبيعي بسبب خطأ قاتل أو `abort()` من الأب.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'check',
          tag: 'normal exit',
          title: 'Normal termination — exit()',
          body: t(
            'The process executes its last statement and asks the OS to delete it using ==`exit()`==. It returns status data from child to parent (via `wait()`), and the OS **deallocates the process’s resources**.',
            'تنفّذ العملية آخر تعليمة وتطلب من الـ OS حذفها بـ ==`exit()`==، فترجّع بيانات الحالة للأب عبر `wait()` ويحرّر الـ OS **جميع مواردها**.',
          ),
          tone: 'teal',
        },
        {
          icon: 'alert',
          tag: 'abnormal',
          title: 'Fatal error (abnormal termination)',
          body: t(
            'If a process triggers a ==fatal error== (such as divide-by-zero or illegal memory access), the OS terminates it abnormally and reclaims its resources.',
            'إذا تسببت العملية في ==خطأ قاتل (fatal error)== مثل القسمة على صفر أو وصول غير قانوني للذاكرة، ينهيها الـ OS بشكل غير طبيعي ويستعيد مواردها.',
          ),
          tone: 'amber',
        },
        {
          icon: 'x',
          tag: 'parent kills child',
          title: 'Parent terminates children — abort()',
          body: t(
            'A parent may terminate execution of children processes (`abort()`) when: (1) child has **exceeded allocated resources**, (2) **task assigned to child is no longer required**, or (3) **parent is exiting**.',
            'يمكن للأب إنهاء عملياته الأبناء (`abort()`) في 3 حالات: (1) **تجاوز الابن للموارد المخصصة**، أو (2) **انتهاء الحاجة لمهمته**، أو (3) **خروج الأب نفسه**.',
          ),
          tone: 'rose',
        },
        {
          icon: 'trash',
          tag: 'parent exits',
          title: 'Cascading termination',
          body: t(
            'Some operating systems do not allow a child to continue if its parent terminates — in such systems, **all children, grandchildren, etc.** are terminated automatically by the OS.',
            'بعض أنظمة التشغيل لا تسمح للابن بالاستمرار بعد انتهاء أبيه، فينهي الـ OS تلقائيًا **كل الأبناء والأحفاد** (cascading termination).',
          ),
          tone: 'violet',
        },
      ],
      trap: t(
        'A process does not end ONLY via `exit()`: ==normal exit==, ==fatal error==, and ==killed by another process (`abort()` / cascading termination)== are ALL valid causes of process termination.',
        'لا تنتهي العملية بـ `exit()` فقط: ==الإنهاء الطبيعي==، و==الخطأ القاتل (fatal error)==، و==الإلغاء بواسطة عملية أخرى (`abort()` / cascading termination)== كلها أسباب صحيحة لإنهاء العملية.',
      ),
    },

    {
      kind: 'recap',
      items: [
        t('Processes form a PID-managed tree; Linux root is `init` (`pid = 1`).', 'تشكّل العمليات شجرة مُدارة بالـ PID، وجذرها في Linux هو `init` (`pid = 1`).'),
        t('Creation choices: resource sharing (all / subset / none), execution (concurrent / parent waits), address space (duplicate / new program).', 'خيارات الإنشاء: مشاركة الموارد (الكل / جزء / لا شيء)، والتنفيذ (متزامن / انتظار الأب)، ومساحة العناوين (نسخة / برنامج جديد).'),
        t('`fork()` creates a duplicate child (`0` to child, child PID to parent; `2^n` total after `n` calls); `exec()` replaces the memory image; `wait()` collects exit status.', 'تنشئ `fork()` نسخة (`0` للابن و PID الابن للأب؛ و`2^n` بعد `n` استدعاء)، وتستبدل `exec()` البرنامج، وتجمع `wait()` حالة الانتهاء.'),
        t('Termination causes: normal `exit()` (OS deallocates resources), fatal error, or killed by another process (`abort()` / cascading termination).', 'أسباب الإنهاء: `exit()` طبيعي (مع تحرير الموارد)، أو fatal error، أو إنهاء بعملية أخرى (`abort()` / cascading termination).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'pid', definition: t('Unique integer process identifier used by the OS to identify and manage a process.', 'رقم صحيح فريد يستخدمه الـ OS لتعريف العملية وإدارتها.') },
    { term: 'fork()', definition: t('UNIX system call creating a new child process (returns 0 to child, child PID to parent).', 'نداء نظام في UNIX ينشئ عملية ابنة جديدة (يرجّع 0 للابن و PID الابن للأب).') },
    { term: 'exec()', definition: t('Replaces the calling process’s memory space with a new program; code after it never runs on success.', 'يستبدل مساحة ذاكرة العملية الحالية ببرنامج جديد؛ وأي كود بعد نجاحها لا يُنفَّذ.') },
    { term: 'wait()', definition: t('Suspends the parent until a child terminates and collects its exit status.', 'يُوقف الأب حتى تنتهي العملية الابنة ويستلم حالة انتهائها.') },
    { term: 'abort()', definition: t('System call allowing a parent process to terminate a child process.', 'نداء نظام يتيح للأب إنهاء عملية ابنة.') },
    { term: 'Cascading termination', definition: t('OS policy that terminates all children and descendants automatically when their parent exits.', 'سياسة تنهي جميع الأبناء والأحفاد تلقائيًا عند انتهاء العملية الأب.') },
  ],
}
