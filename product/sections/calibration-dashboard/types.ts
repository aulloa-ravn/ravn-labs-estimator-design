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

/** Props for the Calibration Dashboard section */
export interface CalibrationDashboardProps {
  summary: CalibrationSummary
  aiCalibration: AICalibrationData
  humanCalibration: HumanCalibrationData
  orgInsights: OrgInsights
  aiLearnings: AILearning[]
  pendingActuals: PendingActual[]
  recentCalibrations: CalibrationEntry[]

  /** Called when the user submits actual hours for an estimate */
  onEnterActuals?: (estimateId: string, data: {
    actualHoursTotal: number
    featureActuals?: FeatureActual[]
    varianceNotes: string
  }) => void
  /** Called when the user changes the active tab */
  onTabChange?: (tab: CalibrationTab) => void
  /** Called when the user changes the date range filter */
  onDateRangeChange?: (range: { start: string; end: string }) => void
  /** Called when the user clicks export */
  onExport?: () => void
}
