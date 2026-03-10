import { useState } from 'react'
import data from '@/../product/sections/prd-ingestion/data.json'
import { PrdIngestion } from './components/PrdIngestion'
import type { WizardStep } from '@/../product/sections/prd-ingestion/types'

export default function PrdIngestionPreview() {
  const [currentStep, setCurrentStep] = useState<WizardStep>('review')
  const [isParsing, setIsParsing] = useState(false)

  return (
    <PrdIngestion
      draftEstimate={data.draftEstimate as typeof data.draftEstimate}
      prdContent={data.prdContent}
      parsedResult={data.parsedResult}
      processingStates={data.processingStates}
      currentStep={currentStep}
      isParsing={isParsing}
      onSubmitDetails={(details) => {
        console.log('Submit details:', details)
        setCurrentStep('prd-input')
      }}
      onPasteText={(text) => {
        console.log('Paste text:', text.slice(0, 100) + '...')
        setIsParsing(true)
        setTimeout(() => {
          setIsParsing(false)
          setCurrentStep('review')
        }, 8000)
      }}
      onUploadFile={(file) => {
        console.log('Upload file:', file.name)
        setIsParsing(true)
        setTimeout(() => {
          setIsParsing(false)
          setCurrentStep('review')
        }, 8000)
      }}
      onEditFeature={(id, updates) => console.log('Edit feature:', id, updates)}
      onAddFeature={() => console.log('Add feature')}
      onRemoveFeature={(id) => console.log('Remove feature:', id)}
      onAddAmbiguity={() => console.log('Add ambiguity')}
      onRemoveAmbiguity={(id) => console.log('Remove ambiguity:', id)}
      onProceedToEstimation={() => console.log('Proceed to estimation')}
      onSaveAsDraft={() => console.log('Save as draft')}
      onStepChange={(step) => {
        console.log('Step change:', step)
        setCurrentStep(step)
      }}
      onBack={() => console.log('Back')}
    />
  )
}
