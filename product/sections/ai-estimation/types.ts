// AI Estimation Types

export type EstimateStatus = 'generating' | 'complete' | 'stale' | 'error'

export type ConfidenceLevel = 'high' | 'medium' | 'low'

export type ComplexityLevel = 'high' | 'medium' | 'low'

export type RiskCategory = 'scope' | 'technical' | 'dependency' | 'team' | 'compliance'

export type RiskSeverity = 'high' | 'medium' | 'low'

export type QuestionStatus = 'unanswered' | 'answered'

export interface Estimate {
  id: string
  title: string
  clientName: string
  status: EstimateStatus
  createdAt: string
  totalHoursMin: number
  totalHoursMax: number
  overallConfidence: ConfidenceLevel
  summary: string
  generatedFrom: string
}

export interface EstimateFeature {
  id: string
  name: string
  description: string
  hoursMin: number
  hoursMax: number
  confidence: ConfidenceLevel
  complexity: ComplexityLevel
  rationale: string
  sortOrder: number
}

export interface EstimateRisk {
  id: string
  category: RiskCategory
  severity: RiskSeverity
  title: string
  description: string
  hoursImpact: number
  mitigation: string
}

export interface TeamRole {
  role: string
  count: number
  seniority: string
  rationale: string
}

export interface EstimateTeamRecommendation {
  id: string
  roles: TeamRole[]
  totalTeamSize: number
  notes: string
}

export interface EstimateQuestion {
  id: string
  question: string
  context: string
  answer: string | null
  status: QuestionStatus
}

export interface EstimateComparable {
  id: string
  projectName: string
  clientName: string
  similarityScore: number
  estimatedHours: number
  actualHours: number
  techStack: string[]
  teamSize: number
  duration: string
  keyDifferences: string
  lessonsLearned: string
}

export interface AiEstimationProps {
  estimate: Estimate
  features: EstimateFeature[]
  risks: EstimateRisk[]
  teamRecommendation: EstimateTeamRecommendation
  questions: EstimateQuestion[]
  comparables: EstimateComparable[]

  /** Called when the user answers a clarification question */
  onQuestionAnswer?: (questionId: string, answer: string) => void
  /** Called when the user requests a re-generation of the estimate */
  onRegenerate?: () => void
  /** Called when the user exports the estimate as a draft */
  onExportDraft?: () => void
  /** Called when the user sends the estimate to Human Review */
  onSendToReview?: () => void
}
