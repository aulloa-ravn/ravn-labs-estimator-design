/** Complexity rating */
export type Complexity = 'simple' | 'moderate' | 'complex' | 'very_complex'

/** Confidence level */
export type Confidence = 'high' | 'medium' | 'low'

/** Feature category */
export type FeatureCategory = 'core' | 'supporting' | 'infrastructure'

/** Risk category */
export type RiskCategory = 'scope' | 'technical' | 'dependency' | 'team' | 'timeline'

/** Likelihood or impact level */
export type Level = 'low' | 'medium' | 'high'

/** Which output view is active */
export type OutputView = 'internal' | 'client'

// --- Data Interfaces ---

export interface FinalizedEstimate {
  id: string
  title: string
  clientName: string
  status: 'finalized'
  aiModelVersion: string
  finalizedAt: string
  reviewerName: string
  overallConfidence: Confidence
  contextNotes: string
  totalHoursLow: number
  totalHoursLikely: number
  totalHoursHigh: number
}

export interface OutputFeature {
  id: string
  name: string
  description: string
  category: FeatureCategory
  aiHoursLow: number | null
  aiHoursLikely: number | null
  aiHoursHigh: number | null
  aiComplexity: Complexity | null
  aiConfidence: Confidence | null
  finalHoursLow: number
  finalHoursLikely: number
  finalHoursHigh: number
  finalComplexity: Complexity
  wasAdjusted: boolean
  adjustmentReasoning: string | null
}

export interface RemovedFeature {
  id: string
  name: string
  reasoning: string
}

export interface OutputRisk {
  id: string
  category: RiskCategory
  description: string
  likelihood: Level
  impact: Level
  mitigation: string
  clientFacing: string
}

export interface OutputTeamRecommendation {
  teamSize: number
  roleMix: Record<string, number>
  seniorityNotes: string
  specialistNeeds: string
  reasoning: string
}

export interface OutputComparable {
  id: string
  projectName: string
  similarityScore: number
  estimatedHours: number
  actualHours: number
  keyLearning: string
}

export interface OutputAssumption {
  id: string
  text: string
  type: 'assumption'
}

export interface OutputExclusion {
  id: string
  text: string
}

export interface OutputTimeline {
  id: string
  phase: string
  description: string
  weeks: string
}

// --- Component Props ---

export interface EstimateOutputProps {
  /** The finalized estimate */
  estimate: FinalizedEstimate
  /** Features in the finalized estimate (after review) */
  features: OutputFeature[]
  /** Features that were removed during review */
  removedFeatures: RemovedFeature[]
  /** Risk factors */
  risks: OutputRisk[]
  /** Team recommendation */
  teamRecommendation: OutputTeamRecommendation
  /** Comparable historical projects */
  comparableProjects: OutputComparable[]
  /** Key assumptions */
  assumptions: OutputAssumption[]
  /** Explicit exclusions */
  exclusions: OutputExclusion[]
  /** Timeline phases */
  timeline: OutputTimeline[]
  /** Which view tab is currently active */
  activeView?: OutputView

  // --- Callbacks ---

  /** Called when user switches between Internal and Client tabs */
  onToggleView?: (view: OutputView) => void
  /** Called when user clicks Export PDF */
  onExportPdf?: (view: OutputView) => void
  /** Called when user navigates back */
  onBack?: () => void
}
