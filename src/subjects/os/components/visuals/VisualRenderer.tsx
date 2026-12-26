import type { LText, VisualId } from '../../types'
import { InterruptTimelineVisual } from './InterruptTimeline'
import { MultiprogrammingVisual } from './Multiprogramming'
import { DualModeVisual } from './DualMode'
import { IoMethodsVisual } from './IoMethods'
import { ProtectionVisual } from './Protection'
import { SystemLayersVisual } from './SystemLayers'
import { SystemOrganizationVisual } from './SystemOrganization'
import { StoragePyramidVisual } from './StoragePyramid'
import { CacheLookupVisual } from './CacheLookup'
import { CacheCoherencyVisual } from './CacheCoherency'
import { DeviceStatusVisual } from './DeviceStatus'
import { DmaCompareVisual } from './DmaCompare'
import { MultiprocessorVisual } from './Multiprocessor'
import { VirtualizationStackVisual } from './VirtualizationStack'
import { NetworkModelsVisual } from './NetworkModels'
import { CloudArchitectureVisual } from './CloudArchitecture'
import { OsServicesMapVisual } from './chapter2/OsServicesMap'
import { ShellDemoVisual } from './chapter2/ShellDemo'
import { FileCopySyscallsVisual } from './chapter2/FileCopySyscalls'
import { SystemCallFlowVisual } from './chapter2/SystemCallFlow'
import { ParameterPassingVisual } from './chapter2/ParameterPassing'
import { SyscallClassifierVisual } from './chapter2/SyscallClassifier'
import { PolicyMechanismLabVisual } from './chapter2/PolicyMechanismLab'
import { OsStructureExplorerVisual } from './chapter2/OsStructureExplorer'
import { BootSequenceVisual } from './chapter2/BootSequence'
import { ProcessMemoryVisual } from './chapter3/ProcessMemory'
import { ProcessStatesVisual } from './chapter3/ProcessStates'
import { QueueingContextSimVisual } from './chapter3/QueueingContextSim'
import { ForkTraceVisual } from './chapter3/ForkTrace'
import { BoundedBufferVisual } from './chapter3/BoundedBuffer'
import { MessageBufferingVisual } from './chapter3/MessageBuffering'
import { ClientServerProtocolsVisual } from './chapter3/ClientServerProtocols'
import { RaceConditionVisual } from './chapter5/RaceCondition'
import { PetersonHardwareLabVisual } from './chapter5/PetersonHardwareLab'
import { SemaphoreLabVisual } from './chapter5/SemaphoreLab'
import { BoundedBufferSyncVisual } from './chapter5/BoundedBufferSync'
import { ReadersWritersVisual } from './chapter5/ReadersWriters'
import { DiningPhilosophersVisual } from './chapter5/DiningPhilosophers'
import { CpuIoBurstsVisual } from './chapter6/BurstCycle'
import { DecisionPointsVisual } from './chapter6/DecisionPoints'
import { DispatchAndCriteriaVisual } from './chapter6/DispatchAndCriteria'
import { GanttFcfsSjfVisual, GanttPriorityRrVisual, SchedulingLabVisual } from './chapter6/SchedulingLab'
import { BurstPredictorVisual } from './chapter6/BurstPredictor'
import { PriorityAgingVisual } from './chapter6/PriorityAging'
import { QuantumExplorerVisual } from './chapter6/QuantumExplorer'
import { MlfqSimVisual } from './chapter6/MlfqSim'
import { MultiprocessorLabVisual } from './chapter6/MultiprocessorLab'
import { EvaluationWorkbenchVisual } from './chapter6/EvaluationWorkbench'
import { AddressBindingMmuVisual } from './chapter8/AddressBindingMmu'
import { ContiguousAllocatorVisual } from './chapter8/ContiguousAllocator'
import { SegmentationTranslatorVisual } from './chapter8/SegmentationTranslator'
import { PagingBitLabVisual } from './chapter8/PagingBitLab'
import { TlbEatLabVisual } from './chapter8/TlbEatLab'
import { PageTableArchitectVisual } from './chapter8/PageTableArchitect'
import { TranslationCompareStudioVisual } from './chapter8/TranslationCompareStudio'
import { DemandPagingFaultVisual } from './chapter9/DemandPagingFault'
import { DemandEatLabVisual } from './chapter9/DemandEatLab'
import { PageReplacementLabVisual } from './chapter9/PageReplacementLab'
import { ClockSecondChanceVisual } from './chapter9/ClockSecondChance'
import { FrameAllocationLabVisual } from './chapter9/FrameAllocationLab'
import { ThrashingWorkingSetVisual } from './chapter9/ThrashingWorkingSet'

type VisualComponent = (props: { title: LText; hint?: LText }) => React.ReactElement

/**
 * Registered visuals for every chapter. The map is typed as partial so a chapter can
 * reserve an ID before its component exists; `hasVisual` lets tests assert that every
 * visual a section actually uses is registered.
 */
export const visuals: Partial<Record<VisualId, VisualComponent>> = {
  'system-layers': SystemLayersVisual,
  'system-organization': SystemOrganizationVisual,
  'interrupt-timeline': InterruptTimelineVisual,
  'storage-pyramid': StoragePyramidVisual,
  'cache-lookup': CacheLookupVisual,
  'cache-coherency': CacheCoherencyVisual,
  'io-methods': IoMethodsVisual,
  'device-status': DeviceStatusVisual,
  'dma-compare': DmaCompareVisual,
  multiprocessor: MultiprocessorVisual,
  multiprogramming: MultiprogrammingVisual,
  'dual-mode': DualModeVisual,
  protection: ProtectionVisual,
  'network-models': NetworkModelsVisual,
  'virtualization-stack': VirtualizationStackVisual,
  'cloud-architecture': CloudArchitectureVisual,
  // Chapter 2
  'os-services-map': OsServicesMapVisual,
  'shell-demo': ShellDemoVisual,
  'file-copy-syscalls': FileCopySyscallsVisual,
  'system-call-flow': SystemCallFlowVisual,
  'parameter-passing': ParameterPassingVisual,
  'syscall-classifier': SyscallClassifierVisual,
  'policy-mechanism-lab': PolicyMechanismLabVisual,
  'os-structure-explorer': OsStructureExplorerVisual,
  'boot-sequence': BootSequenceVisual,
  // Chapter 3
  'process-memory': ProcessMemoryVisual,
  'process-states': ProcessStatesVisual,
  'queueing-context-sim': QueueingContextSimVisual,
  'fork-trace': ForkTraceVisual,
  'bounded-buffer': BoundedBufferVisual,
  'message-buffering': MessageBufferingVisual,
  'client-server-protocols': ClientServerProtocolsVisual,
  // Chapter 5
  'race-condition': RaceConditionVisual,
  'peterson-hardware-lab': PetersonHardwareLabVisual,
  'semaphore-lab': SemaphoreLabVisual,
  'bounded-buffer-sync': BoundedBufferSyncVisual,
  'readers-writers': ReadersWritersVisual,
  'dining-philosophers': DiningPhilosophersVisual,
  // Chapter 6
  'cpu-io-bursts': CpuIoBurstsVisual,
  'decision-points': DecisionPointsVisual,
  'dispatch-criteria': DispatchAndCriteriaVisual,
  'gantt-fcfs-sjf': GanttFcfsSjfVisual,
  'burst-predictor': BurstPredictorVisual,
  'priority-aging': PriorityAgingVisual,
  'gantt-priority-rr': GanttPriorityRrVisual,
  'quantum-explorer': QuantumExplorerVisual,
  'mlfq-sim': MlfqSimVisual,
  'multiprocessor-lab': MultiprocessorLabVisual,
  'evaluation-workbench': EvaluationWorkbenchVisual,
  'scheduling-lab': SchedulingLabVisual,
  // Chapter 8
  'address-binding-mmu': AddressBindingMmuVisual,
  'contiguous-allocator': ContiguousAllocatorVisual,
  'segmentation-translator': SegmentationTranslatorVisual,
  'paging-bit-lab': PagingBitLabVisual,
  'tlb-eat-lab': TlbEatLabVisual,
  'page-table-architect': PageTableArchitectVisual,
  'translation-compare-studio': TranslationCompareStudioVisual,
  // Chapter 9
  'demand-paging-fault': DemandPagingFaultVisual,
  'demand-eat-lab': DemandEatLabVisual,
  'page-replacement-lab': PageReplacementLabVisual,
  'clock-second-chance': ClockSecondChanceVisual,
  'frame-allocation-lab': FrameAllocationLabVisual,
  'thrashing-working-set': ThrashingWorkingSetVisual,
}

export function hasVisual(id: VisualId): boolean {
  return Boolean(visuals[id])
}

export function VisualRenderer({ id, title, hint }: { id: VisualId; title: LText; hint?: LText }) {
  const Visual = visuals[id]
  if (!Visual) return null
  return <Visual title={title} hint={hint} />
}
