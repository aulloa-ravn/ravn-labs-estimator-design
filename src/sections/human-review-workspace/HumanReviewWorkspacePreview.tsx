import { useState } from 'react'
import data from '@/../product/sections/human-review-workspace/data.json'
import { HumanReviewWorkspace } from './components/HumanReviewWorkspace'
import type {
  ReviewEstimate,
  ReviewFeature,
  ReviewRisk,
  ReviewTeamRecommendation,
} from '@/../product/sections/human-review-workspace/types'

export default function HumanReviewWorkspacePreview() {
  const [currentIndex, setCurrentIndex] = useState(data.currentFeatureIndex)
  const [reviewedCount] = useState(data.reviewedCount)

  return (
    <HumanReviewWorkspace
      estimate={data.estimate as ReviewEstimate}
      features={data.features as ReviewFeature[]}
      risks={data.risks as ReviewRisk[]}
      teamRecommendation={data.teamRecommendation as ReviewTeamRecommendation}
      currentFeatureIndex={currentIndex}
      reviewedCount={reviewedCount}
      onAcceptFeature={(id) => console.log('Accept feature:', id)}
      onAdjustFeature={(id, adj) => console.log('Adjust feature:', id, adj)}
      onSplitFeature={(id, splits, reasoning) => console.log('Split feature:', id, splits, reasoning)}
      onRemoveFeature={(id, reasoning) => console.log('Remove feature:', id, reasoning)}
      onNavigateFeature={(i) => setCurrentIndex(i)}
      onNextFeature={() => setCurrentIndex(i => Math.min(i + 1, data.features.length - 1))}
      onPrevFeature={() => setCurrentIndex(i => Math.max(i - 1, 0))}
      onEditRisk={(id, updates) => console.log('Edit risk:', id, updates)}
      onAddRisk={() => console.log('Add risk')}
      onRemoveRisk={(id) => console.log('Remove risk:', id)}
      onEditTeam={(updates) => console.log('Edit team:', updates)}
      onSetConfidence={(c) => console.log('Set confidence:', c)}
      onUpdateNotes={(notes) => console.log('Update notes:', notes)}
      onSaveProgress={() => console.log('Save progress')}
      onFinalize={() => console.log('Finalize')}
      onBack={() => console.log('Back')}
    />
  )
}
