import data from '@/../product/sections/ai-estimation-engine/data.json'
import { AIEstimationEngine } from './components/AIEstimationEngine'
import type {
  Estimate,
  ProjectSummary,
  EstimateFeature,
  TeamRecommendation,
  EstimateRisk,
  ComparableProject,
  ClarificationQuestion,
} from '@/../product/sections/ai-estimation-engine/types'

export default function AIEstimationEnginePreview() {
  return (
    <AIEstimationEngine
      estimate={data.estimate as Estimate}
      projectSummary={data.projectSummary as ProjectSummary}
      features={data.features as EstimateFeature[]}
      teamRecommendation={data.teamRecommendation as TeamRecommendation}
      risks={data.risks as EstimateRisk[]}
      comparableProjects={data.comparableProjects as ComparableProject[]}
      clarificationQuestions={data.clarificationQuestions as ClarificationQuestion[]}
      isGenerating={false}
      completedSections={['summary', 'features', 'team', 'risks', 'comparables', 'questions']}
      onStartReview={() => console.log('Start review')}
      onSaveAndClose={() => console.log('Save and close')}
      onExpandFeature={(id) => console.log('Expand feature:', id)}
      onViewComparable={(id) => console.log('View comparable:', id)}
      onBack={() => console.log('Back')}
    />
  )
}
