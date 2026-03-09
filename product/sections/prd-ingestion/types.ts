// PRD Ingestion Types

export type PrdSourceType = 'upload' | 'paste'

export type EstimationRequestStatus = 'uploading' | 'parsing' | 'parsed' | 'error'

export type AmbiguityStatus = 'unanswered' | 'answered' | 'dismissed'

export type ImplicitRequirementStatus = 'pending' | 'accepted' | 'dismissed'

export type ConstraintCategory = 'stack' | 'integration' | 'security' | 'compliance'

export interface ProjectOverview {
  what: string
  forWhom: string
  why: string
}

export interface EstimationRequest {
  id: string
  title: string
  clientName: string
  status: EstimationRequestStatus
  prdSourceType: PrdSourceType
  prdFileName?: string
  createdAt: string
  projectOverview: ProjectOverview
}

export interface ExtractedFeature {
  id: string
  name: string
  description: string
  sortOrder: number
  inScope: boolean
}

export interface TechnicalConstraint {
  id: string
  category: ConstraintCategory
  description: string
}

export interface Ambiguity {
  id: string
  question: string
  context: string
  answer: string | null
  status: AmbiguityStatus
}

export interface ImplicitRequirement {
  id: string
  name: string
  description: string
  status: ImplicitRequirementStatus
}

export interface PrdIngestionProps {
  estimationRequest: EstimationRequest | null
  extractedFeatures: ExtractedFeature[]
  technicalConstraints: TechnicalConstraint[]
  ambiguities: Ambiguity[]
  implicitRequirements: ImplicitRequirement[]
  prdContent?: string

  /** Called when the user uploads a file (PDF or DOCX) */
  onFileUpload?: (file: File) => void
  /** Called when the user pastes raw PRD text */
  onTextPaste?: (text: string, title: string, clientName?: string) => void
  /** Called when the user edits a feature's name, description, or scope */
  onFeatureUpdate?: (featureId: string, updates: Partial<ExtractedFeature>) => void
  /** Called when the user adds a new feature manually */
  onFeatureAdd?: (name: string, description: string) => void
  /** Called when the user removes a feature */
  onFeatureRemove?: (featureId: string) => void
  /** Called when the user reorders features */
  onFeatureReorder?: (featureIds: string[]) => void
  /** Called when the user answers an ambiguity question */
  onAmbiguityAnswer?: (ambiguityId: string, answer: string) => void
  /** Called when the user dismisses an ambiguity */
  onAmbiguityDismiss?: (ambiguityId: string) => void
  /** Called when the user accepts an implicit requirement (promotes to feature) */
  onImplicitRequirementAccept?: (requirementId: string) => void
  /** Called when the user dismisses an implicit requirement */
  onImplicitRequirementDismiss?: (requirementId: string) => void
  /** Called when the user clicks "Generate Estimate" to proceed */
  onGenerateEstimate?: () => void
}
