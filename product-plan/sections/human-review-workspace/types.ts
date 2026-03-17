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

/** Review action taken on a feature */
export type ReviewAction = 'accept' | 'adjust' | 'split' | 'merge' | 'add' | 'remove'

/** Estimate status during review */
export type ReviewStatus = 'in_review' | 'finalized'

// --- Data Interfaces ---

export interface ReviewEstimate {
  id: string
  title: string
  clientName?: string
  status: ReviewStatus
  aiModelVersion: string
  aiEstimateGeneratedAt: string
  reviewStartedAt: string
  reviewerName: string
  overallConfidence: Confidence | null
  contextNotes: string
}

export interface SplitFeature {
  id: string
  name: string
  description: string
  category: FeatureCategory
  humanComplexity: Complexity
  humanHoursLow: number
  humanHoursLikely: number
  humanHoursHigh: number
}

export interface ReviewFeature {
  id: string
  name: string
  description: string
  category: FeatureCategory
  aiComplexity: Complexity
  aiHoursLow: number
  aiHoursLikely: number
  aiHoursHigh: number
  aiConfidence: Confidence
  aiAssumptions: string
  aiDependencies: string[]
  reviewAction: ReviewAction | null
  humanComplexity: Complexity | null
  humanHoursLow: number | null
  humanHoursLikely: number | null
  humanHoursHigh: number | null
  humanReasoning: string | null
  splitInto?: SplitFeature[]
}

export interface ReviewRisk {
  id: string
  category: RiskCategory
  description: string
  likelihood: Level
  impact: Level
  mitigation: string
  isModified: boolean
  humanNotes: string | null
}

export interface ReviewTeamRecommendation {
  aiTeamSize: number
  aiRoleMix: Record<string, number>
  aiSeniorityNotes: string
  aiSpecialistNeeds: string
  aiReasoning: string
  humanTeamSize: number | null
  humanRoleMix: Record<string, number> | null
  humanSeniorityNotes: string | null
  humanSpecialistNeeds: string | null
  humanReasoning: string | null
  isModified: boolean
}

// --- Component Props ---

export interface HumanReviewWorkspaceProps {
  /** The estimate being reviewed */
  estimate: ReviewEstimate
  /** Features to review (with AI values and optional human adjustments) */
  features: ReviewFeature[]
  /** Risk factors (editable) */
  risks: ReviewRisk[]
  /** Team recommendation (editable) */
  teamRecommendation: ReviewTeamRecommendation
  /** Index of the currently focused feature (0-based) */
  currentFeatureIndex: number
  /** Number of features that have been reviewed so far */
  reviewedCount: number

  // --- Feature Actions ---

  /** Called when reviewer accepts the AI estimate as-is */
  onAcceptFeature?: (featureId: string) => void
  /** Called when reviewer adjusts hours/complexity with reasoning */
  onAdjustFeature?: (featureId: string, adjustments: {
    complexity?: Complexity
    hoursLow: number
    hoursLikely: number
    hoursHigh: number
    reasoning: string
  }) => void
  /** Called when reviewer splits a feature into sub-features */
  onSplitFeature?: (featureId: string, splits: Omit<SplitFeature, 'id'>[], reasoning: string) => void
  /** Called when reviewer merges two features */
  onMergeFeature?: (featureId: string, mergeWithId: string, merged: {
    name: string
    hoursLow: number
    hoursLikely: number
    hoursHigh: number
    reasoning: string
  }) => void
  /** Called when reviewer adds a new feature the AI missed */
  onAddFeature?: (feature: {
    name: string
    description: string
    category: FeatureCategory
    complexity: Complexity
    hoursLow: number
    hoursLikely: number
    hoursHigh: number
    reasoning: string
  }) => void
  /** Called when reviewer removes a feature as out of scope */
  onRemoveFeature?: (featureId: string, reasoning: string) => void

  // --- Navigation ---

  /** Called to navigate to a specific feature by index */
  onNavigateFeature?: (index: number) => void
  /** Called to go to the next feature */
  onNextFeature?: () => void
  /** Called to go to the previous feature */
  onPrevFeature?: () => void

  // --- Estimate-Level ---

  /** Called when reviewer edits a risk */
  onEditRisk?: (riskId: string, updates: Partial<ReviewRisk>) => void
  /** Called when reviewer adds a new risk */
  onAddRisk?: () => void
  /** Called when reviewer removes a risk */
  onRemoveRisk?: (riskId: string) => void
  /** Called when reviewer edits the team recommendation */
  onEditTeam?: (updates: Partial<ReviewTeamRecommendation>) => void
  /** Called when reviewer sets overall confidence */
  onSetConfidence?: (confidence: Confidence) => void
  /** Called when reviewer updates context notes */
  onUpdateNotes?: (notes: string) => void

  // --- Lifecycle ---

  /** Called to save progress and continue later */
  onSaveProgress?: () => void
  /** Called to finalize the review */
  onFinalize?: () => void
  /** Called when user navigates back */
  onBack?: () => void
}
