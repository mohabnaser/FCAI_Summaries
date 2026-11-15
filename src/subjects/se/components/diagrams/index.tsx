import type { ComponentType } from 'react'
import { FloatDigitsDiagram, FloatSequenceDiagram, HarnessDiagram, PidLoopDiagram } from './week1'
import {
  ArchitectDeveloperDiagram,
  CircleOfLifeDiagram,
  ComplexityDiagram,
  CostCurveDiagram,
  DesignOvalsDiagram,
  EisenhowerDiagram,
  KnowledgePyramidDiagram,
  MlInversionDiagram,
  ScopeShapeDiagram,
} from './week2'
import {
  DipInversionDiagram,
  IspSplitDiagram,
  LspHeightDiagram,
  OcpPluginDiagram,
  SolidTempleDiagram,
  SrpActorsDiagram,
} from './week3'
import {
  AllocationStylesDiagram,
  ClimateViewsDiagram,
  DecompositionDiagram,
  DeploymentDiagram,
  ModuleVsComponentDiagram,
  ThreeStructuresDiagram,
  UmlComponentDiagram,
  UsesDiagram,
  ViewsEquationDiagram,
} from './week4'
import {
  ArchProcessDiagram,
  ClientServerDiagram,
  MessagingDiagram,
  NTierDiagram,
  P2PDiagram,
  PipeFilterDiagram,
  TopologiesDiagram,
} from './week5'
import { C4ContainersDiagram, C4ContextDiagram, StreamifyProcessDiagram, UtilityTreeDiagram } from './week6a'
import { ClientRuntimeDiagram, LayeredClientDiagram, LayeredServiceDiagram, PressPlayDiagram } from './week6b'
import { EventBusDiagram, HybridP2PDiagram, IngestionPipelineDiagram, IntegratedArchitectureDiagram, RecsDataflowDiagram } from './week6c'
import { DocsDiagram, RideHailingDiagram } from './cases1'
import { OtaDiagram, VideoDiagram, VideoTopologiesDiagram } from './cases2'
import { ExamDiagram, FoodDiagram } from './cases3'
import { LiveDiagram } from './cases4'

/** Every diagram a lesson can embed with `{ kind: 'diagram', id }`. */
export const diagrams = {
  harness: HarnessDiagram,
  'pid-loop': PidLoopDiagram,
  'float-sequence': FloatSequenceDiagram,
  'float-digits': FloatDigitsDiagram,
  complexity: ComplexityDiagram,
  'design-ovals': DesignOvalsDiagram,
  'architect-developer': ArchitectDeveloperDiagram,
  'cost-curve': CostCurveDiagram,
  eisenhower: EisenhowerDiagram,
  'scope-shape': ScopeShapeDiagram,
  'knowledge-pyramid': KnowledgePyramidDiagram,
  'ml-inversion': MlInversionDiagram,
  'circle-of-life': CircleOfLifeDiagram,
  'solid-temple': SolidTempleDiagram,
  'srp-actors': SrpActorsDiagram,
  'ocp-plugin': OcpPluginDiagram,
  'lsp-height': LspHeightDiagram,
  'isp-split': IspSplitDiagram,
  'dip-inversion': DipInversionDiagram,
  'views-equation': ViewsEquationDiagram,
  'three-structures': ThreeStructuresDiagram,
  'module-vs-component': ModuleVsComponentDiagram,
  decomposition: DecompositionDiagram,
  uses: UsesDiagram,
  'uml-component': UmlComponentDiagram,
  'climate-views': ClimateViewsDiagram,
  'allocation-styles': AllocationStylesDiagram,
  deployment: DeploymentDiagram,
  topologies: TopologiesDiagram,
  'arch-process': ArchProcessDiagram,
  ntier: NTierDiagram,
  'client-server': ClientServerDiagram,
  p2p: P2PDiagram,
  'pipe-filter': PipeFilterDiagram,
  messaging: MessagingDiagram,
  'w6-process': StreamifyProcessDiagram,
  'w6-utility-tree': UtilityTreeDiagram,
  'w6-c4-context': C4ContextDiagram,
  'w6-c4-containers': C4ContainersDiagram,
  'w6-client-runtime': ClientRuntimeDiagram,
  'w6-press-play': PressPlayDiagram,
  'w6-layered-client': LayeredClientDiagram,
  'w6-layered-service': LayeredServiceDiagram,
  'w6-p2p-hybrid': HybridP2PDiagram,
  'w6-ingestion': IngestionPipelineDiagram,
  'w6-recs-dataflow': RecsDataflowDiagram,
  'w6-event-bus': EventBusDiagram,
  'w6-integrated': IntegratedArchitectureDiagram,
  'case-ridehailing': RideHailingDiagram,
  'case-docs': DocsDiagram,
  'case-video': VideoDiagram,
  'case-video-topologies': VideoTopologiesDiagram,
  'case-ota': OtaDiagram,
  'case-food': FoodDiagram,
  'case-exam': ExamDiagram,
  'case-live': LiveDiagram,
} satisfies Record<string, ComponentType>

export type DiagramId = keyof typeof diagrams
