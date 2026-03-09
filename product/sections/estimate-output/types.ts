// Estimate Output Types

export type DocumentFlavor = 'internal' | 'client'

export type DocumentStatus = 'draft' | 'finalized'

export type ConfidenceLevel = 'high' | 'medium' | 'low'

export type RiskSeverity = 'high' | 'medium' | 'low'

export type RiskCategory = 'scope' | 'technical' | 'dependency' | 'team' | 'compliance'

export type AssumptionType = 'assumption' | 'exclusion'

export interface EstimateDocument {
  id: string
  estimateId: string
  title: string
  clientName: string
  preparedBy: string
  preparedDate: string
  status: DocumentStatus
  totalHoursMin: number
  totalHoursMax: number
  overallConfidence: ConfidenceLevel
  timelineEstimate: string
  executiveSummary: string
  confidenceCaveats: string
}

export interface DocumentFeature {
  id: string
  name: string
  description: string
  aiHoursMin: number | null
  aiHoursMax: number | null
  humanHoursMin: number
  humanHoursMax: number
  confidence: ConfidenceLevel
  wasAdjusted: boolean
  adjustmentReasoning: string | null
}

export interface DocumentRisk {
  id: string
  title: string
  severity: RiskSeverity
  category: RiskCategory
  internalDescription: string
  clientDescription: string
  mitigation: string
  hoursImpact: number
}

export interface DocumentTeamRole {
  role: string
  count: number
  seniority: string
  rationale: string
}

export interface DocumentComparable {
  id: string
  projectName: string
  similarityScore: number
  estimatedHours: number
  actualHours: number
  keyTakeaway: string
}

export interface DocumentAssumption {
  id: string
  type: AssumptionType
  text: string
}

export interface EstimateOutputProps {
  document: EstimateDocument
  features: DocumentFeature[]
  risks: DocumentRisk[]
  teamRoles: DocumentTeamRole[]
  comparables: DocumentComparable[]
  assumptions: DocumentAssumption[]

  /** Called when the user toggles between internal and client document flavors */
  onFlavorChange?: (flavor: DocumentFlavor) => void
  /** Called when the user exports as a shareable web view link */
  onExportWebLink?: () => void
  /** Called when the user exports as Markdown download */
  onExportMarkdown?: () => void
  /** Called when the user copies the document content to clipboard */
  onCopyToClipboard?: () => void
}
