/** Overall complexity rating for a project or feature */
export type Complexity = 'simple' | 'moderate' | 'complex' | 'very_complex'

/** Confidence in the estimate accuracy */
export type Confidence = 'high' | 'medium' | 'low'

/** Risk category */
export type RiskCategory = 'scope' | 'technical' | 'dependency' | 'team' | 'timeline'

/** Likelihood or impact level */
export type Level = 'low' | 'medium' | 'high'

/** Feature category */
export type FeatureCategory = 'core' | 'supporting' | 'infrastructure'

/** Estimate status at this stage */
export type EstimateStatus = 'ai_generated' | 'in_review'

/** Impact level for clarification questions */
export type ImpactLevel = 'high' | 'medium' | 'low'

// --- Data Interfaces ---

export interface Estimate {
  id: string
  title: string
  clientName?: string
  status: EstimateStatus
  aiModelVersion: string
  aiEstimateGeneratedAt: string
  createdAt: string
}

export interface ProjectSummary {
  totalHoursLow: number
  totalHoursLikely: number
  totalHoursHigh: number
  overallComplexity: Complexity
  suggestedDuration: string
  effortDistribution: {
    frontend: number
    backend: number
    infrastructure: number
    testing: number
  }
}

export interface EstimateFeature {
  id: string
  name: string
  description: string
  category: FeatureCategory
  complexity: Complexity
  hoursLow: number
  hoursLikely: number
  hoursHigh: number
  confidence: Confidence
  assumptions: string
  dependencies: string[]
}

export interface TeamRecommendation {
  teamSize: number
  roleMix: Record<string, number>
  seniorityNotes: string
  specialistNeeds: string
  reasoning: string
}

export interface EstimateRisk {
  id: string
  category: RiskCategory
  description: string
  likelihood: Level
  impact: Level
  mitigation: string
}

export interface ComparableProject {
  id: string
  projectName: string
  clientName: string
  similarityScore: number
  similarityReasoning: string
  estimatedHours: number
  actualHours: number
  accuracyRatio: number
  keyLearning: string
  relevantFeatures: string[]
}

export interface ClarificationQuestion {
  id: string
  question: string
  context: string
  impactLevel: ImpactLevel
}

// --- Component Props ---

export interface AIEstimationEngineProps {
  /** The estimate being generated */
  estimate: Estimate
  /** Project-level summary metrics */
  projectSummary?: ProjectSummary
  /** Feature breakdown with AI sizing */
  features?: EstimateFeature[]
  /** Team composition recommendation */
  teamRecommendation?: TeamRecommendation
  /** Identified risks */
  risks?: EstimateRisk[]
  /** Comparable historical projects */
  comparableProjects?: ComparableProject[]
  /** Clarification questions */
  clarificationQuestions?: ClarificationQuestion[]
  /** Whether the AI is still generating (for progressive reveal) */
  isGenerating?: boolean
  /** Which sections have completed generation */
  completedSections?: string[]

  // --- Callbacks ---

  /** Called when user clicks "Start Review" to begin human review */
  onStartReview?: () => void
  /** Called when user clicks "Save & Close" to return to estimates list */
  onSaveAndClose?: () => void
  /** Called when user expands a feature row to see details */
  onExpandFeature?: (featureId: string) => void
  /** Called when user clicks on a comparable project */
  onViewComparable?: (projectId: string) => void
  /** Called when user navigates back */
  onBack?: () => void
}
