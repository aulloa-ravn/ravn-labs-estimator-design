import type { PrdIngestionProps } from '@/../product/sections/prd-ingestion/types'
import { WizardProgress } from './WizardProgress'
import { StepDetails } from './StepDetails'
import { StepPrdInput } from './StepPrdInput'
import { StepReview } from './StepReview'
import { ProcessingView } from './ProcessingView'

export function PrdIngestion({
  draftEstimate,
  prdContent,
  parsedResult,
  processingStates = [],
  currentStep = 'details',
  isParsing = false,
  onSubmitDetails,
  onPasteText,
  onUploadFile,
  onEditFeature,
  onAddFeature,
  onRemoveFeature,
  onAddAmbiguity,
  onRemoveAmbiguity,
  onProceedToEstimation,
  onSaveAsDraft,
  onStepChange,
  onBack,
}: PrdIngestionProps) {
  // Show processing view when parsing
  if (isParsing) {
    return (
      <div className="h-full flex items-center justify-center bg-white dark:bg-slate-950">
        <ProcessingView states={processingStates} />
      </div>
    )
  }

  // Review step has its own full-height layout
  if (currentStep === 'review' && parsedResult && prdContent) {
    return (
      <div className="h-full flex flex-col bg-white dark:bg-slate-950" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        {/* Header with progress */}
        <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 px-5 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {draftEstimate?.title || 'New Estimate'}
            </h1>
            {draftEstimate?.clientName && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {draftEstimate.clientName}
              </p>
            )}
          </div>
          <WizardProgress currentStep={currentStep} onStepChange={onStepChange} />
        </div>

        {/* Review content fills remaining space */}
        <div className="flex-1 min-h-0">
          <StepReview
            prdContent={prdContent}
            parsedResult={parsedResult}
            onEditFeature={onEditFeature}
            onAddFeature={onAddFeature}
            onRemoveFeature={onRemoveFeature}
            onAddAmbiguity={onAddAmbiguity}
            onRemoveAmbiguity={onRemoveAmbiguity}
            onProceedToEstimation={onProceedToEstimation}
            onBack={() => onStepChange?.('prd-input')}
            onSaveAsDraft={onSaveAsDraft}
          />
        </div>
      </div>
    )
  }

  // Steps 1 and 2 — centered card layout
  return (
    <div className="h-full flex flex-col bg-white dark:bg-slate-950" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Header with progress */}
      <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 px-5 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            New Estimate
          </h1>
        </div>
        <WizardProgress currentStep={currentStep} onStepChange={onStepChange} />
      </div>

      {/* Step content — centered */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-10 lg:py-16">
          {currentStep === 'details' && (
            <StepDetails
              initialTitle={draftEstimate?.title}
              initialClientName={draftEstimate?.clientName}
              onSubmit={(details) => {
                onSubmitDetails?.(details)
                onStepChange?.('prd-input')
              }}
              onSaveAsDraft={onSaveAsDraft}
            />
          )}

          {currentStep === 'prd-input' && (
            <StepPrdInput
              onPasteText={onPasteText}
              onUploadFile={onUploadFile}
              onBack={() => onStepChange?.('details')}
              onSaveAsDraft={onSaveAsDraft}
            />
          )}
        </div>
      </div>
    </div>
  )
}
