import data from '@/../product/sections/human-review/data.json'
import { HumanReview } from './components/HumanReview'

export default function HumanReviewPreview() {
  return (
    <HumanReview
      reviewer={data.reviewer}
      estimate={data.reviewEstimate}
      features={data.reviewFeatures}
      risks={data.reviewRisks}
      teamRecommendation={data.reviewTeamRecommendation}
      questions={data.reviewQuestions}
      notes={data.reviewNotes}
      onFeatureAccept={(id) => console.log('Accept feature:', id)}
      onFeatureAdjust={(id, min, max, conf, reason) => console.log('Adjust feature:', id, { min, max, conf, reason })}
      onFeatureSplit={(id, subs, reason) => console.log('Split feature:', id, { subs, reason })}
      onFeatureRemove={(id, reason) => console.log('Remove feature:', id, reason)}
      onFeatureAdd={(name, desc, min, max, conf, reason) => console.log('Add feature:', { name, desc, min, max, conf, reason })}
      onRiskAdjust={(id, sev, mit, reason) => console.log('Adjust risk:', id, { sev, mit, reason })}
      onRiskRemove={(id, reason) => console.log('Remove risk:', id, reason)}
      onTeamAdjust={(roles, notes, reason) => console.log('Adjust team:', { roles, notes, reason })}
      onConfidenceSet={(conf, reason) => console.log('Set confidence:', conf, reason)}
      onQuestionAnswer={(id, answer) => console.log('Answer question:', id, answer)}
      onNoteAdd={(content) => console.log('Add note:', content)}
      onNoteDelete={(id) => console.log('Delete note:', id)}
      onFinalize={() => console.log('Finalize estimate!')}
    />
  )
}
