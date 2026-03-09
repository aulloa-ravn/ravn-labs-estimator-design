import data from '@/../product/sections/ai-estimation/data.json'
import { AiEstimation } from './components/AiEstimation'

export default function AiEstimationPreview() {
  return (
    <AiEstimation
      estimate={data.estimate}
      features={data.estimateFeatures}
      risks={data.estimateRisks}
      teamRecommendation={data.estimateTeamRecommendation}
      questions={data.estimateQuestions}
      comparables={data.estimateComparables}
      onQuestionAnswer={(id, answer) => console.log('Answer question:', id, answer)}
      onRegenerate={() => console.log('Re-generate estimate')}
      onExportDraft={() => console.log('Export draft')}
      onSendToReview={() => console.log('Send to review')}
    />
  )
}
