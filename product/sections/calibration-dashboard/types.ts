// Calibration Dashboard Types

export type TimeRangeValue = '3m' | '6m' | '1y' | 'all'

export type BiasDirection = 'optimistic' | 'pessimistic' | 'neutral'

export type CategoryRating = 'strong' | 'average' | 'weak'

export type TrendDirection = 'improving' | 'stable' | 'declining' | 'insufficient data'

export type AdjustmentDirection = 'underestimates' | 'overestimates'

export type RiskCategory = 'technical' | 'dependency' | 'scope' | 'compliance' | 'team'

export interface TimeRangeOption {
  label: string
  value: TimeRangeValue
  months: number | null
}

// AI Calibration

export interface AccuracyDataPoint {
  month: string
  accuracy: number
  estimateCount?: number
}

export interface AdjustmentDirectionBreakdown {
  increased: number
  decreased: number
  unchanged: number
}

export interface ImprovementTrend {
  direction: TrendDirection
  ratePerQuarter: number
  description: string
}

export interface AdjustmentPattern {
  id: string
  pattern: string
  direction: AdjustmentDirection
  magnitude: number
  occurrences: number
  description: string
}

export interface AICalibrationData {
  accuracyTrend: AccuracyDataPoint[]
  currentAccuracy: number
  previousPeriodAccuracy: number
  adjustmentRate: number
  avgAdjustmentMagnitude: number
  adjustmentDirection: AdjustmentDirectionBreakdown
  improvementTrend: ImprovementTrend
  adjustmentPatterns: AdjustmentPattern[]
}

// Human Calibration

export interface CategoryStrength {
  category: string
  accuracy: number
  rating: CategoryRating
}

export interface Estimator {
  id: string
  name: string
  avatar: string
  estimatesReviewed: number
  overallAccuracy: number
  biasDirection: BiasDirection
  biasMagnitude: number
  accuracyTrend: AccuracyDataPoint[]
  categoryStrengths: CategoryStrength[]
}

export interface HumanCalibrationData {
  estimators: Estimator[]
}

// Organizational Insights

export interface MissPattern {
  id: string
  pattern: string
  frequency: number
  avgOverrun: number
  description: string
}

export interface RiskCategoryMaterialization {
  category: RiskCategory
  identified: number
  materialized: number
  rate: number
}

export interface RiskMaterializationData {
  totalRisksIdentified: number
  risksMaterialized: number
  materializationRate: number
  byCategory: RiskCategoryMaterialization[]
}

export interface CategoryBenchmark {
  category: string
  projectCount: number
  avgAccuracy: number
  avgMultiplier: number
  trend: TrendDirection
}

export interface OrgInsightsData {
  overallAccuracy: number
  previousPeriodAccuracy: number
  totalEstimates: number
  totalProjectsCompleted: number
  accuracyTrend: AccuracyDataPoint[]
  commonMissPatterns: MissPattern[]
  riskMaterialization: RiskMaterializationData
  categoryBenchmarks: CategoryBenchmark[]
}

// Props

export interface CalibrationDashboardProps {
  aiCalibration: AICalibrationData
  humanCalibration: HumanCalibrationData
  orgInsights: OrgInsightsData
  timeRangeOptions: TimeRangeOption[]
  activeTimeRange: TimeRangeValue

  /** Called when the user changes the time range filter */
  onTimeRangeChange?: (range: TimeRangeValue) => void
  /** Called when the user switches between tabs */
  onTabChange?: (tab: 'ai' | 'human' | 'org') => void
  /** Called when the user clicks export to generate a report */
  onExportReport?: (tab: 'ai' | 'human' | 'org') => void
  /** Called when the user selects an estimator to view details */
  onSelectEstimator?: (estimatorId: string) => void
}
