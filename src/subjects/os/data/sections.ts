import type { ChapterMeta, Section } from '../types'
import { osIntro } from './sections/s1-os-intro'
import { startupInterrupts } from './sections/s2-startup-interrupts'
import { storageCaching } from './sections/s3-storage-caching'
import { ioStructure } from './sections/s4-io-structure'
import { systemArchitecture } from './sections/s5-system-architecture'
import { multiprogramming } from './sections/s6-multiprogramming'
import { dualMode } from './sections/s7-dual-mode'
import { resourceManagement } from './sections/s8-resource-management'
import { protectionEnvironments } from './sections/s9-protection-environments'

/**
 * Chapter 1 follows the lecture's table of contents. Each section covers one
 * coherent topic block and owns its past final-exam questions:
 *
 *  1 What an OS is ............ definition, components, views, kernel
 *  2 Startup & interrupts ..... bootstrap, bus organization, interrupts & traps
 *  3 Storage & caching ........ storage structure, hierarchy, caching & coherency
 *  4 I/O & DMA ................ device drivers, sync/async I/O, DMA, I/O subsystem
 *  5 System architecture ...... single/multiprocessors, AMP/SMP, multi-core, clusters
 *  6 Multiprogramming ......... multiprogramming, job/CPU scheduling, time-sharing
 *  7 Dual mode & timer ........ user/kernel mode, privileged instructions, timer
 *  8 Process/memory/storage ... process, memory, file-system & mass-storage duties
 *  9 Protection & environments  protection/security, networks, VMs, cloud, RTOS, OSS
 */
export const sections: Section[] = [
  osIntro,
  startupInterrupts,
  storageCaching,
  ioStructure,
  systemArchitecture,
  multiprogramming,
  dualMode,
  resourceManagement,
  protectionEnvironments,
]
  .map((section) => ({ ...section, chapterId: 'chapter-1' as const }))
  .sort((a, b) => a.order - b.order)

export const sectionsById = new Map(sections.map((section) => [section.id, section]))

/**
 * Legacy section URLs continue to resolve cleanly to the current 9-section layout.
 */
export const legacySectionAliases: Record<string, string> = {
  'what-is-an-os': 'os-intro',
  'boot-interrupts': 'startup-interrupts',
  architecture: 'system-architecture',
  'process-management': 'resource-management',
  'memory-management': 'resource-management',
  'storage-files': 'resource-management',
  'storage-caching-io': 'storage-caching',
  'protection-security': 'protection-environments',
  'computing-environments': 'protection-environments',
  'foundations-startup': 'os-intro',
  'architecture-execution': 'system-architecture',
  'processes-memory': 'resource-management',
  'storage-io': 'storage-caching',
  'protection-modern': 'protection-environments',
}

export function resolveSectionId(id: string): string {
  return legacySectionAliases[id] ?? id
}

export function getSection(id: string): Section {
  const section = sectionsById.get(resolveSectionId(id))
  if (!section) throw new Error(`Unknown section: ${id}`)
  return section
}

export const chapterMeta: ChapterMeta = {
  id: 'chapter-1',
  number: '01',
  title: 'Introduction to Operating Systems',
  shortTitle: 'Introduction',
  subtitle:
    'The kernel and boot process, computer-system organization, storage and I/O, system architectures, protection, and computing environments through virtualization and cloud.',
  lede: {
    en: 'The role of the operating system, computer-system organization and architecture, multiprogramming and time-sharing, dual-mode operation, resource management, protection and security, and computing environments.',
    ar: 'دور نظام التشغيل والـ kernel، وتنظيم الكمبيوتر والـ interrupts والـ DMA، ومعماريات الـ multiprocessors والـ clusters، والـ multiprogramming والـ time-sharing، والحماية بالـ dual mode والـ timer، وإدارة الموارد، وبيئات الحوسبة الحديثة.',
  },
  checklist: [
    {
      en: '**OS & Kernel:** intermediary (convenient + efficient), resource allocator + control program; the ==kernel== is the one program running at all times and supports loadable modules.',
      ar: '**الـ OS والـ Kernel:** وسيط يجمع بين الراحة والكفاءة، ويشتغل كـ resource allocator مع control program؛ والـ ==kernel== هو البرنامج الوحيد الشغّال طول الوقت ويدعم تحميل modules أثناء التشغيل.',
    },
    {
      en: '**Boot & Interrupts:** ==bootstrap program== in ROM/EPROM (firmware) initializes hardware and loads the kernel (**system boot**); hardware interrupts come from devices while ==traps/exceptions== are software-generated (error or system call).',
      ar: '**الـ Boot والـ Interrupts:** الـ ==bootstrap program== (في ROM أو EPROM كـ firmware) بيهيّئ الـ hardware ويحمّل الـ kernel (**system boot**)؛ والـ hardware interrupt بييجي من جهاز أما الـ ==trap/exception== فبيتولّد من الـ software (بسبب خطأ أو system call).',
    },
    {
      en: '**Storage & Caching:** ==main memory== is the **only large** storage the CPU accesses directly; ==caching== temporarily copies in-use data from slower to faster storage; multiprocessors require hardware **cache coherency**.',
      ar: '**الـ Storage والـ Caching:** الـ ==main memory== هي الوسط التخزيني **الكبير الوحيد** اللي الـ CPU بيوصله مباشرة؛ والـ ==caching== بينسخ البيانات المستخدمة مؤقتًا لمستوى أسرع؛ والـ multiprocessors بتحتاج **cache coherency** في الـ hardware.',
    },
    {
      en: '**I/O & DMA:** one ==device driver== per controller behind a common kernel interface; **synchronous I/O** waits for completion while **asynchronous I/O** returns immediately; ==DMA== serves high-speed devices with **one interrupt per block**.',
      ar: '**الـ I/O والـ DMA:** كل controller ليه ==device driver== خاص بيه ورا واجهة موحّدة للـ kernel؛ والـ **synchronous I/O** بيستنى الانتهاء عكس الـ **asynchronous I/O**؛ والـ ==DMA== للأجهزة السريعة وبيعمل **interrupt واحد لكل block**.',
    },
    {
      en: '**Architecture & Multiprogramming:** multiprocessors **share** bus, clock, memory, and peripherals (AMP/SMP); ==multiprogramming== maximizes CPU utilization (**degree** = processes in memory); ==time-sharing== uses rapid timer switching for response `< 1 s`.',
      ar: '**المعمارية والـ Multiprogramming:** الـ multiprocessors **بتشارك** الـ bus والـ clock والـ memory والـ peripherals؛ والـ ==multiprogramming== هدفه أقصى استغلال للـ CPU (**degree** = عدد الـ processes في الـ memory)؛ والـ ==time-sharing== بيبدّل سريعًا بالـ timer لاستجابة أقل من ثانية.',
    },
    {
      en: '**Dual Mode & Timer:** two basic modes (**user** and **kernel**) via a hardware ==mode bit==; ==privileged instructions== run **only in kernel mode**; system calls trap to kernel and return to user; the **timer** prevents infinite loops.',
      ar: '**الـ Dual Mode والـ Timer:** وضعين أساسيين (**user** مع **kernel**) عن طريق ==mode bit== في الـ hardware؛ والـ ==privileged instructions== بتشتغل في **kernel mode بس**؛ والـ system call بتدخل الـ kernel وترجع user؛ والـ **timer** بيمنع الـ infinite loops.',
    },
    {
      en: '**Resources & Virtualization:** a ==process== is an active program in execution (one PC per thread); the OS abstracts media into ==files==; **protection** controls access while **security** defends against attacks; a ==virtual machine== abstracts **one** computer into **several** environments.',
      ar: '**الموارد والـ Virtualization:** الـ ==process== هي برنامج قيد التنفيذ (لكل thread فيها PC خاص بيه)؛ والـ OS بيجرّد وسائط التخزين لـ ==files==؛ والـ **protection** للتحكم في الصلاحيات أما الـ **security** فللدفاع ضد الهجمات؛ والـ ==virtual machine== بتجرّد **جهاز واحد** لـ **عدة بيئات تشغيل**.',
    },
  ],
  slideCount: 57,
  sourceFile: 'chapter1.md',
  sourceLabel: 'Operating System Concepts, 9th ed. · Chapter 1 · Dr. Khaled Wassif',
  theme: 'night',
}

export const totalEstimatedMinutes = sections.reduce(
  (total, section) => total + section.estimatedMinutes,
  0,
)
