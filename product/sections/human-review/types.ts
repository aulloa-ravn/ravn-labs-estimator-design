// Human Review Types

export type ReviewEstimateStatus = 'in-review' | 'finalized'

export type FeatureReviewStatus = 'pending' | 'accepted' | 'adjusted' | 'split' | 'merged' | 'removed'

export type RiskReviewStatus = 'pending' | 'accepted' | 'adjusted' | 'removed'

export type TeamReviewStatus = 'pending' | 'accepted' | 'adjusted'

export type ConfidenceLevel = 'high' | 'medium' | 'low'

export type ComplexityLevel = 'high' | 'medium' | 'low'

export type RiskCategory = 'scope' | 'technical' | 'dependency' | 'team' | 'compliance'

export type RiskSeverity = 'high' | 'medium' | 'low'

export type QuestionStatus = 'unanswered' | 'answered'

export interface Reviewer {
  id: string
  name: string
  role: string
  avatarInitials: string
}

export interface ReviewEstimate {
  id: string
  title: string
  clientName: string
  status: ReviewEstimateStatus
  createdAt: string
  reviewStartedAt: string
  aiTotalHoursMin: number
  aiTotalHoursMax: number
  aiOverallConfidence: ConfidenceLevel
  humanTotalHoursMin: number
  humanTotalHoursMax: number
  humanOverallConfidence: ConfidenceLevel
  humanConfidenceReasoning: string | null
  featuresReviewed: number
  featuresTotal: number
  contextNotes: string
}

export interface SplitFeature {
  id: string
  name: string
  description: string
  humanHoursMin: number
  humanHoursMax: number
  humanConfidence: ConfidenceLevel
}

export interface ReviewFeature {
  id: string
  name: string
  description: string
  aiHoursMin: number
  aiHoursMax: number
  aiConfidence: ConfidenceLevel
  aiComplexity: ComplexityLevel
  aiRationale: string
  reviewStatus: FeatureReviewStatus
  humanHoursMin: number | null
  humanHoursMax: number | null
  humanConfidence: ConfidenceLevel | null
  humanReasoning: string | null
  sortOrder: number
  splitInto?: SplitFeature[]
}

export interface ReviewRisk {
  id: string
  category: RiskCategory
  severity: RiskSeverity
  aiSeverity: RiskSeverity
  title: string
  description: string
  hoursImpact: number
  mitigation: string
  reviewStatus: RiskReviewStatus
  humanSeverity: RiskSeverity | null
  humanMitigation: string | null
  humanReasoning: string | null
}

export interface TeamRole {
  role: string
  count: number
  seniority: string
}

export interface ReviewTeamRecommendation {
  id: string
  aiRoles: TeamRole[]
  aiTotalTeamSize: number
  aiNotes: string
  humanRoles: TeamRole[]
  humanTotalTeamSize: number
  humanNotes: string
  humanReasoning: string
  reviewStatus: TeamReviewStatus
}

export interface ReviewQuestion {
  id: string
  question: string
  context: string
  answer: string | null
  status: QuestionStatus
  answeredBy: 'ai-estimation' | 'reviewer' | null
}

export interface ReviewNote {
  id: string
  content: string
  createdAt: string
}

export interface HumanReviewProps {
  reviewer: Reviewer
  estimate: ReviewEstimate
  features: ReviewFeature[]
  risks: ReviewRisk[]
  teamRecommendation: ReviewTeamRecommendation
  questions: ReviewQuestion[]
  notes: ReviewNote[]

  /** Called when the reviewer accepts a feature as-is */
  onFeatureAccept?: (featureId: string) => void
  /** Called when the reviewer adjusts a feature's hours/confidence with reasoning */
  onFeatureAdjust?: (featureId: string, hoursMin: number, hoursMax: number, confidence: ConfidenceLevel, reasoning: string) => void
  /** Called when the reviewer splits a feature into sub-features */
  onFeatureSplit?: (featureId: string, subFeatures: Omit<SplitFeature, 'id'>[], reasoning: string) => void
  /** Called when the reviewer merges multiple features */
  onFeatureMerge?: (featureIds: string[], mergedName: string, hoursMin: number, hoursMax: number, confidence: ConfidenceLevel, reasoning: string) => void
  /** Called when the reviewer adds a new feature */
  onFeatureAdd?: (name: string, description: string, hoursMin: number, hoursMax: number, confidence: ConfidenceLevel, reasoning: string) => void
  /** Called when the reviewer removes a feature from scope */
  onFeatureRemove?: (featureId: string, reasoning: string) => void
  /** Called when the reviewer adjusts a risk */
  onRiskAdjust?: (riskId: string, severity: RiskSeverity, mitigation: string, reasoning: string) => void
  /** Called when the reviewer adds a new risk */
  onRiskAdd?: (title: string, category: RiskCategory, severity: RiskSeverity, description: string, hoursImpact: number, mitigation: string) => void
  /** Called when the reviewer removes a risk */
  onRiskRemove?: (riskId: string, reasoning: string) => void
  /** Called when the reviewer adjusts team composition */
  onTeamAdjust?: (roles: TeamRole[], notes: string, reasoning: string) => void
  /** Called when the reviewer sets overall confidence */
  onConfidenceSet?: (confidence: ConfidenceLevel, reasoning: string) => void
  /** Called when the reviewer answers a clarification question */
  onQuestionAnswer?: (questionId: string, answer: string) => void
  /** Called when the reviewer adds a context note */
  onNoteAdd?: (content: string) => void
  /** Called when the reviewer deletes a context note */
  onNoteDelete?: (noteId: string) => void
  /** Called when the reviewer finalizes and signs off the estimate */
  onFinalize?: () => void
}
