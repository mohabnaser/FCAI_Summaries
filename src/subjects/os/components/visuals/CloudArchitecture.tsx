import { useState } from 'react'
import { Cloud, Globe, Layers, Server, Settings, Shield, Split } from 'lucide-react'
import type { LText } from '../../types'
import { BilingualProse } from '../ui/Text'
import { useLanguage } from '../../context/LanguageContext'
import { cn } from '../../lib/cn'
import { VisualFrame } from './VisualFrame'

type Tab = 'architecture' | 'models'
type CloudNodeId = 'firewall' | 'lb' | 'interface' | 'mgmt' | 'infra'
type ServiceModel = 'iaas' | 'paas' | 'saas'

const nodeDetails: Record<CloudNodeId, { title: string; role: LText }> = {
  firewall: {
    title: 'Firewall',
    role: {
      en: 'Protects the cloud boundary by filtering incoming and outgoing Internet traffic before it reaches internal applications and servers.',
      ar: 'بيحمي حدود السحابة عن طريق فحص وفلترة حركة الإنترنت الداخلة والخارجة قبل ما توصل للتطبيقات والسيرفرات.',
    },
  },
  lb: {
    title: 'Load Balancer',
    role: {
      en: 'Spreads incoming user traffic across multiple applications and virtual machines so no single server gets overloaded.',
      ar: 'بيوزّع ضغط المستخدمين الوارد على عدة تطبيقات وVMs بالتوازي عشان مفيش سيرفر واحد ينهار من الضغط.',
    },
  },
  interface: {
    title: 'Cloud Customer Interface',
    role: {
      en: 'Runs in parallel with the traffic path: lets customers provision new VMs, configure storage, and monitor billing over the Internet.',
      ar: 'بيشتغل في مسار موازٍ لمسار الـ traffic: بيخلّي العميل ينشئ VMs جديدة ويضبط التخزين ويراقب الاستخدام عبر الإنترنت.',
    },
  },
  mgmt: {
    title: 'Cloud Management Services',
    role: {
      en: 'Orchestrates the underlying pool of VMs, physical servers, and storage — allocating resources dynamically on demand.',
      ar: 'بتدير وتنسّق مجموعة الـ VMs والسيرفرات والتخزين وتخصّص الموارد ديناميكيًا حسب الطلب.',
    },
  },
  infra: {
    title: 'Virtual Machines, Servers & Storage',
    role: {
      en: 'The virtualized compute and storage pool (OS + VMM + cloud tools, e.g., Amazon EC2) executing customer workloads.',
      ar: 'مجموعة الحوسبة والتخزين الافتراضية (OS مع VMM وأدوات السحابة مثل Amazon EC2) اللي بتشغّل تطبيقات العملاء فعليًا.',
    },
  },
}

const modelInfo: Record<
  ServiceModel,
  {
    name: string
    example: string
    providerOwns: string[]
    customerOwns: string[]
    summary: LText
  }
> = {
  iaas: {
    name: 'IaaS (Infrastructure as a Service)',
    example: 'Servers or storage available over the Internet (e.g., backup storage, virtual servers)',
    providerOwns: ['Physical Hardware & Network', 'Virtualization / VMM', 'Virtual Servers & Raw Storage'],
    customerOwns: ['Guest OS & Runtime', 'Middleware & Databases', 'Applications & Data'],
    summary: {
      en: 'Delivers raw servers or storage over the Internet; the customer installs and manages the OS and applications.',
      ar: 'بتقدّم سيرفرات أو مساحات تخزين خام عبر الإنترنت؛ والعميل بيتولى إدارة نظام التشغيل والتطبيقات فوقها.',
    },
  },
  paas: {
    name: 'PaaS (Platform as a Service)',
    example: 'Software stack ready for application use (e.g., managed database server)',
    providerOwns: ['Physical Hardware & Network', 'Virtualization / VMM', 'OS & Runtime Software Stack'],
    customerOwns: ['Applications & Custom Code', 'Application Data'],
    summary: {
      en: 'Provides a ready-to-use software stack (such as a database server) so developers focus only on their applications.',
      ar: 'بتقدّم منصة برمجية جاهزة (software stack زي سيرفر قاعدة بيانات) عشان المطور يركّز على تطبيقه بس.',
    },
  },
  saas: {
    name: 'SaaS (Software as a Service)',
    example: 'One or more applications available via the Internet (e.g., web word processor)',
    providerOwns: ['Physical Hardware & Virtualization', 'OS & Software Stack', 'Complete Applications'],
    customerOwns: ['Using the Application & User Data'],
    summary: {
      en: 'Delivers complete applications directly over the Internet — zero server or platform management for the user.',
      ar: 'بتقدّم تطبيقات كاملة جاهزة مباشرة عبر الإنترنت (زي محرر نصوص سحابي) بدون أي إدارة سيرفرات من المستخدم.',
    },
  },
}

export function CloudArchitectureVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<Tab>('architecture')
  const [selectedNode, setSelectedNode] = useState<CloudNodeId>('lb')
  const [serviceModel, setServiceModel] = useState<ServiceModel>('paas')

  const activeNode = nodeDetails[selectedNode]
  const activeModel = modelInfo[serviceModel]

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Inspect the two parallel cloud planes or toggle IaaS / PaaS / SaaS layers.',
          ar: 'اضغط على أي عنصر في المسارين المتوازيين أو بدّل بين نماذج IaaS وPaaS وSaaS.',
        }
      }
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Cloud view">
        <button
          type="button"
          onClick={() => setTab('architecture')}
          aria-pressed={tab === 'architecture'}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
            tab === 'architecture'
              ? 'border-cyan-neon/50 bg-cyan-neon/12 text-cyan-neon'
              : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-100',
          )}
        >
          <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
          {isArabic ? 'Architecture · المعمارية' : 'Cloud Architecture'}
        </button>
        <button
          type="button"
          onClick={() => setTab('models')}
          aria-pressed={tab === 'models'}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
            tab === 'models'
              ? 'border-cyan-neon/50 bg-cyan-neon/12 text-cyan-neon'
              : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-100',
          )}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          {isArabic ? 'SaaS / PaaS / IaaS · النماذج' : 'SaaS / PaaS / IaaS & Deploy'}
        </button>
      </div>

      {tab === 'architecture' ? (
        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-line-soft bg-ink-950/55 p-4" dir="ltr">
            <div className="grid items-center gap-3 lg:grid-cols-[7rem_1fr_11rem]">
              {/* Internet */}
              <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-ink-900/80 px-3 py-5 text-center">
                <Globe className="h-5 w-5 text-cyan-neon" aria-hidden="true" />
                <span className="mt-1.5 font-mono text-[0.74rem] font-semibold text-mist-100">
                  Internet
                </span>
              </div>

              {/* Two parallel planes */}
              <div className="space-y-2.5">
                {/* Traffic / Data Plane */}
                <div className="rounded-xl border border-cyan-neon/25 bg-cyan-neon/[0.04] p-2.5">
                  <p className="mb-2 font-mono text-[0.64rem] font-semibold uppercase tracking-wider text-cyan-neon">
                    Application Traffic Path
                  </p>
                  <div className="grid items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
                    <button
                      type="button"
                      onClick={() => setSelectedNode('firewall')}
                      aria-pressed={selectedNode === 'firewall'}
                      className={cn(
                        'viz-node flex items-center gap-2 px-3 py-2 text-left',
                        selectedNode === 'firewall' && 'border-cyan-neon bg-cyan-neon/15',
                      )}
                      data-active={selectedNode === 'firewall'}
                    >
                      <Shield className="h-4 w-4 flex-none text-rose-neon" aria-hidden="true" />
                      <span className="font-mono text-[0.78rem] font-semibold text-mist-100">Firewall</span>
                    </button>
                    <span className="text-center font-mono text-mist-500">→</span>
                    <button
                      type="button"
                      onClick={() => setSelectedNode('lb')}
                      aria-pressed={selectedNode === 'lb'}
                      className="viz-node flex items-center gap-2 px-3 py-2 text-left"
                      data-active={selectedNode === 'lb'}
                    >
                      <Split className="h-4 w-4 flex-none text-amber-neon" aria-hidden="true" />
                      <span className="font-mono text-[0.78rem] font-semibold text-mist-100">
                        Load Balancer
                      </span>
                    </button>
                  </div>
                </div>

                {/* Parallel Management Plane */}
                <div className="rounded-xl border border-violet-neon/25 bg-violet-neon/[0.04] p-2.5">
                  <p className="mb-2 font-mono text-[0.64rem] font-semibold uppercase tracking-wider text-violet-neon">
                    Parallel Management Path
                  </p>
                  <div className="grid items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
                    <button
                      type="button"
                      onClick={() => setSelectedNode('interface')}
                      aria-pressed={selectedNode === 'interface'}
                      className="viz-node flex items-center gap-2 px-3 py-2 text-left"
                      data-active={selectedNode === 'interface'}
                    >
                      <Cloud className="h-4 w-4 flex-none text-violet-neon" aria-hidden="true" />
                      <span className="font-mono text-[0.76rem] font-semibold text-mist-100">
                        Customer Interface
                      </span>
                    </button>
                    <span className="text-center font-mono text-mist-500">→</span>
                    <button
                      type="button"
                      onClick={() => setSelectedNode('mgmt')}
                      aria-pressed={selectedNode === 'mgmt'}
                      className="viz-node flex items-center gap-2 px-3 py-2 text-left"
                      data-active={selectedNode === 'mgmt'}
                    >
                      <Settings className="h-4 w-4 flex-none text-teal-neon" aria-hidden="true" />
                      <span className="font-mono text-[0.76rem] font-semibold text-mist-100">
                        Cloud Management
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Underlying VMs, Servers & Storage */}
              <button
                type="button"
                onClick={() => setSelectedNode('infra')}
                aria-pressed={selectedNode === 'infra'}
                className="viz-node flex flex-col items-center justify-center px-3 py-5 text-center"
                data-active={selectedNode === 'infra'}
              >
                <Server className="h-5 w-5 text-teal-neon" aria-hidden="true" />
                <span className="mt-1.5 font-mono text-[0.76rem] font-semibold text-mist-100">
                  VMs, Servers &amp; Storage
                </span>
                <span className="mt-1 font-mono text-[0.65rem] text-mist-400">
                  OS + VMM + Cloud
                </span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-cyan-neon/25 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
            <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-cyan-neon">
              {activeNode.title}
            </p>
            <BilingualProse text={activeNode.role} className="mt-1.5 text-[0.9rem]" />
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3.5">
          {/* Deployment badges */}
          <div className="grid gap-2 sm:grid-cols-3">
            {[
              { name: 'Public Cloud', desc: 'Available over Internet to anyone willing to pay (e.g., Amazon EC2)', ar: 'متاحة عبر الإنترنت لأي مستخدم يدفع' },
              { name: 'Private Cloud', desc: 'Run by one company exclusively for its own internal use', ar: 'تشغّلها شركة واحدة لاستخدامها الداخلي فقط' },
              { name: 'Hybrid Cloud', desc: 'Combines both public and private cloud components', ar: 'تجمع بين السحابة العامة والخاصة معًا' },
            ].map((deploy) => (
              <div key={deploy.name} className="rounded-xl border border-line-soft bg-ink-950/45 p-3">
                <p className="font-mono text-[0.74rem] font-semibold text-cyan-neon">{deploy.name}</p>
                <p className="mt-1 text-[0.82rem] leading-snug text-mist-200">{deploy.desc}</p>
                {isArabic ? (
                  <p className="bilingual-cell-ar mt-1.5" lang="ar" dir="rtl">
                    {deploy.ar}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          {/* Service model tabs */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Cloud service model">
            {(['iaas', 'paas', 'saas'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setServiceModel(m)}
                aria-pressed={serviceModel === m}
                className={cn(
                  'rounded-lg border px-3 py-1.5 font-mono text-[0.78rem] font-bold uppercase transition-colors',
                  serviceModel === m
                    ? 'border-teal-neon/60 bg-teal-neon/15 text-teal-neon'
                    : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-100',
                )}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2" dir="ltr">
            <div className="rounded-xl border border-amber-neon/30 bg-amber-neon/[0.05] p-3.5">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-amber-neon">
                Customer manages
              </p>
              <ul className="mt-2 space-y-1.5">
                {activeModel.customerOwns.map((layer) => (
                  <li key={layer} className="rounded-lg border border-amber-neon/25 bg-ink-950/55 px-3 py-1.5 font-mono text-[0.78rem] text-mist-100">
                    {layer}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-teal-neon/30 bg-teal-neon/[0.05] p-3.5">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-teal-neon">
                Cloud provider manages
              </p>
              <ul className="mt-2 space-y-1.5">
                {activeModel.providerOwns.map((layer) => (
                  <li key={layer} className="rounded-lg border border-teal-neon/25 bg-ink-950/55 px-3 py-1.5 font-mono text-[0.78rem] text-mist-100">
                    {layer}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-line-soft bg-ink-900/45 p-3.5">
            <p className="font-display text-[0.98rem] font-semibold text-mist-50">{activeModel.name}</p>
            <p className="mt-0.5 font-mono text-[0.76rem] text-mist-400">{activeModel.example}</p>
            <BilingualProse text={activeModel.summary} className="mt-2 text-[0.88rem]" />
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
