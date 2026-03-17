/** Input method for providing PRD content */
export type PrdSourceType = 'paste' | 'upload'

/** Accepted file types for upload */
export type AcceptedFileType = 'application/pdf' | 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' | 'text/markdown'

/** Estimate status during ingestion */
export type IngestionStatus = 'draft' | 'parsing' | 'parsed' | 'ai_generated'

/** Feature category as classified by AI */
export type FeatureCategory = 'core' | 'supporting' | 'infrastructure'

/** Wizard step identifier */
export type WizardStep = 'details' | 'prd-input' | 'review'

// --- Data Interfaces ---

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
  category: FeatureCategory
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

// --- Component Props ---

export interface PrdIngestionProps {
  /** The current draft estimate being created */
  draftEstimate?: DraftEstimate
  /** Raw PRD content (text or extracted from file) */
  prdContent?: string
  /** Parsed result from AI processing */
  parsedResult?: ParsedResult
  /** Processing states for loading UI */
  processingStates?: ProcessingState[]
  /** Current wizard step */
  currentStep?: WizardStep
  /** Whether the AI is currently parsing */
  isParsing?: boolean

  // --- Callbacks ---

  /** Called when user submits project details (step 1) */
  onSubmitDetails?: (details: { title: string; clientName?: string }) => void
  /** Called when user pastes PRD text */
  onPasteText?: (text: string) => void
  /** Called when user uploads a file */
  onUploadFile?: (file: File) => void
  /** Called when user edits an extracted feature */
  onEditFeature?: (featureId: string, updates: Partial<ExtractedFeature>) => void
  /** Called when user adds a new feature */
  onAddFeature?: () => void
  /** Called when user removes a feature */
  onRemoveFeature?: (featureId: string) => void
  /** Called when user adds a new ambiguity */
  onAddAmbiguity?: () => void
  /** Called when user removes an ambiguity */
  onRemoveAmbiguity?: (ambiguityId: string) => void
  /** Called when user confirms extraction and proceeds to estimation */
  onProceedToEstimation?: () => void
  /** Called when user saves the current state as draft */
  onSaveAsDraft?: () => void
  /** Called when user navigates between wizard steps */
  onStepChange?: (step: WizardStep) => void
  /** Called when user navigates back */
  onBack?: () => void
}
