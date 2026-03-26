// =============================================================================
// UI Data Shapes — Combined Reference
//
// These types define the data that UI components expect to receive as props.
// They are a frontend contract, not a database schema. How you model, store,
// and fetch this data is an implementation decision.
// =============================================================================

// -----------------------------------------------------------------------------
// From: sections/user-sign-in
// -----------------------------------------------------------------------------

/** Current status of the sign-in page */
export type SignInStatus = 'idle' | 'loading' | 'error'

/** Error codes returned from SSO authentication */
export type SignInErrorCode = 'sso_failed' | 'unauthorized' | 'session_expired' | 'network_error'

export interface SignInError {
  code: SignInErrorCode
  message: string
  description: string
}

export interface SignInState {
  status: SignInStatus
  error: SignInError | null
}

export interface Branding {
  productName: string
  byLine: string
  tagline: string
  subtitle: string
}

// -----------------------------------------------------------------------------
// From: sections/estimate-list
// -----------------------------------------------------------------------------

export type ListEstimateStatus =
  | "draft"
  | "ai_generated"
  | "in_review"
  | "finalized"
  | "archived"

export type ConfidenceLevel = "high" | "medium" | "low"

/** Project type/category — shared by estimate-list and historical-project-database */
export type ProjectType =
  | "web_app"
  | "mobile_app"
  | "api"
  | "data_pipeline"
  | "integration"
  | "other"

export type UserRole = "partner" | "senior_engineer" | "engineer" | "viewer"

export interface UserSummary {
  id: string
  name: string
  role: UserRole
}

export interface ListEstimate {
  id: string
  title: string
  clientName: string | null
  projectType: ProjectType | null
  status: ListEstimateStatus
  totalHoursLow: number | null
  totalHoursLikely: number | null
  totalHoursHigh: number | null
  overallConfidence: ConfidenceLevel | null
  featureCount: number
  riskCount: number
  createdBy: UserSummary
  reviewer: UserSummary | null
  createdAt: string
  updatedAt: string
  reviewedAt: string | null
}

export interface EstimateStatusCounts {
  draft: number
  ai_generated: number
  in_review: number
  finalized: number
  archived: number
}

export interface EstimateStats {
  totalEstimates: number
  byStatus: EstimateStatusCounts
  averageAccuracy: number
}

// -----------------------------------------------------------------------------
// From: sections/prd-ingestion
// -----------------------------------------------------------------------------

/** Input method for providing PRD content */
export type PrdSourceType = 'paste' | 'upload'

/** Accepted file types for upload */
export type AcceptedFileType = 'application/pdf' | 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' | 'text/markdown'

/** Estimate status during ingestion */
export type IngestionStatus = 'draft' | 'parsing' | 'parsed' | 'ai_generated'

/** Feature category as classified by AI */
export type PrdFeatureCategory = 'core' | 'supporting' | 'infrastructure'

/** Wizard step identifier */
export type WizardStep = 'details' | 'prd-input' | 'review'

export interface DraftEstimate {
  id: string
  title: string
  clientName?: string
  status: IngestionStatus
  prdSourceType?: PrdSourceType
  createdAt: string
}

export interface ExtractedFeature {
  id: string
  name: string
  description: string
  category: PrdFeatureCategory
}

export interface TechnicalConstraint {
  id: string
  description: string
}

export interface Ambiguity {
  id: string
  question: string
  impact: string
}

export interface ImplicitRequirement {
  id: string
  name: string
  description: string
}

export interface ParsedResult {
  projectOverview: string
  features: ExtractedFeature[]
  technicalConstraints: TechnicalConstraint[]
  ambiguities: Ambiguity[]
  implicitRequirements: ImplicitRequirement[]
}

export interface ProcessingState {
  step: number
  message: string
  progress: number
}

// -----------------------------------------------------------------------------
// From: sections/ai-estimation-engine
// -----------------------------------------------------------------------------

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
}

// -----------------------------------------------------------------------------
// From: sections/human-review-workspace
// -----------------------------------------------------------------------------

/** Review action taken on a feature */
export type ReviewAction = 'accept' | 'adjust' | 'split' | 'merge' | 'add' | 'remove'

/** Estimate status during review */
export type ReviewStatus = 'in_review' | 'finalized'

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

// -----------------------------------------------------------------------------
// From: sections/estimate-output
// -----------------------------------------------------------------------------

/** Which output view is active */
export type OutputView = 'internal' | 'client'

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

// -----------------------------------------------------------------------------
// From: sections/historical-project-database
// -----------------------------------------------------------------------------

/** Sort direction for table columns */
export type SortDirection = 'asc' | 'desc'

/** Sortable column identifiers */
export type SortColumn =
  | 'name'
  | 'clientName'
  | 'estimatedHours'
  | 'actualHours'
  | 'accuracyRatio'
  | 'endDate'

/** A feature that was built as part of a historical project */
export interface ProjectFeature {
  id: string
  name: string
}

/** A role mix mapping role names to headcount */
export interface RoleMix {
  [role: string]: number
}

/** Active sort state */
export interface SortState {
  column: SortColumn
  direction: SortDirection
}

/** Filter state for the filter bar */
export interface ProjectFilters {
  search: string
  tags: string[]
  techStack: string[]
  accuracyRange: { min: number; max: number } | null
  hoursRange: { min: number; max: number } | null
}

/** A past Ravn project record */
export interface HistoricalProject {
  id: string
  name: string
  clientName: string
  projectType: ProjectType
  description: string
  techStack: string[]
  estimatedHours: number
  actualHours: number
  accuracyRatio: number
  teamSize: number
  roleMix: RoleMix
  features: ProjectFeature[]
  challenges: string
  lessonsLearned: string
  tags: string[]
  startDate: string
  endDate: string | null
  createdAt: string
}

// -----------------------------------------------------------------------------
// From: sections/calibration-dashboard
// -----------------------------------------------------------------------------

/** Trend direction for metrics */
export type TrendDirection = 'improving' | 'stable' | 'declining'

/** Direction of estimation bias */
export type BiasDirection = 'under' | 'over'

/** Category for AI learnings and adjustment patterns */
export type LearningCategory =
  | 'complexity'
  | 'integration'
  | 'frontend'
  | 'backend'
  | 'testing'
  | 'timeline'
  | 'team'
  | 'design'
  | 'devops'

/** Active tab in the calibration dashboard */
export type CalibrationTab = 'ai' | 'human' | 'org' | 'learnings'

/** Top-level KPI summary metrics */
export interface CalibrationSummary {
  totalEstimates: number
  completedEstimates: number
  averageAccuracy: number
  averageAdjustmentRate: number
  aiTrend: TrendDirection
  aiTrendDelta: number
  periodStart: string
  periodEnd: string
}

/** A single month's AI accuracy data point */
export interface AccuracyDataPoint {
  month: string
  accuracy: number
  estimateCount: number
}

/** Adjustment rate for a specific work category */
export interface CategoryAdjustmentRate {
  category: string
  adjustmentRate: number
  avgDelta: number
}

/** A recurring AI adjustment pattern */
export interface AdjustmentPattern {
  id: string
  pattern: string
  category: string
  frequency: number
  avgMultiplier: number
  direction: BiasDirection
}

/** AI calibration tab data */
export interface AICalibrationData {
  accuracyOverTime: AccuracyDataPoint[]
  adjustmentRateByCategory: CategoryAdjustmentRate[]
  topAdjustmentPatterns: AdjustmentPattern[]
}

/** Accuracy for a specific work category */
export interface CategoryAccuracy {
  category: string
  accuracy: number
  reviewCount: number
}

/** Human calibration tab data */
export interface HumanCalibrationData {
  overallAccuracy: number
  totalReviews: number
  biasDistribution: {
    optimistic: number
    neutral: number
    pessimistic: number
  }
  categoryAccuracy: CategoryAccuracy[]
}

/** A common estimation miss pattern */
export interface MissPattern {
  id: string
  pattern: string
  multiplier: number
  occurrences: number
  category: string
}

/** A category benchmark with trend */
export interface CategoryBenchmark {
  category: string
  avgMultiplier: number
  projectCount: number
  trend: TrendDirection
}

/** Organizational insights tab data */
export interface OrgInsights {
  orgAccuracy: number
  totalProjectsCalibrated: number
  riskMaterializationRate: number
  missPatterns: MissPattern[]
  categoryBenchmarks: CategoryBenchmark[]
}

/** An AI learning derived from past corrections */
export interface AILearning {
  id: string
  category: LearningCategory
  learning: string
  confidence: number
  active: boolean
  sourceEstimateCount: number
  createdAt: string
  updatedAt: string
}

/** An estimate awaiting actual hours entry */
export interface PendingActual {
  id: string
  estimateId: string
  estimateTitle: string
  clientName: string
  estimatedHours: number
  finalizedAt: string
  dueForActuals: boolean
}

/** A completed calibration entry */
export interface CalibrationEntry {
  id: string
  estimateId: string
  estimateTitle: string
  clientName: string
  estimatedHours: number
  actualHours: number
  accuracyRatio: number
  varianceNotes: string
  enteredAt: string
}

/** Per-feature actual hours for the actuals entry modal */
export interface FeatureActual {
  featureId: string
  featureName: string
  estimatedHours: number
  actualHours: number | null
}
