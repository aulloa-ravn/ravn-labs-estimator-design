import { useState } from 'react'
import data from '@/../product/sections/estimate-output/data.json'
import { EstimateOutput } from './components/EstimateOutput'
import type {
  FinalizedEstimate,
  OutputFeature,
  RemovedFeature,
  OutputRisk,
  OutputTeamRecommendation,
  OutputComparable,
  OutputAssumption,
  OutputExclusion,
  OutputTimeline,
  OutputView,
} from '@/../product/sections/estimate-output/types'

export default function EstimateOutputPreview() {
  const [activeView, setActiveView] = useState<OutputView>('internal')

  return (
    <EstimateOutput
      estimate={data.estimate as FinalizedEstimate}
      features={data.features as OutputFeature[]}
      removedFeatures={data.removedFeatures as RemovedFeature[]}
      risks={data.risks as OutputRisk[]}
      teamRecommendation={data.teamRecommendation as OutputTeamRecommendation}
      comparableProjects={data.comparableProjects as OutputComparable[]}
      assumptions={data.assumptions as OutputAssumption[]}
      exclusions={data.exclusions as OutputExclusion[]}
      timeline={data.timeline as OutputTimeline[]}
      activeView={activeView}
      onToggleView={(view) => {
        console.log('Toggle view:', view)
        setActiveView(view)
      }}
      onExportPdf={(view) => console.log('Export PDF:', view)}
      onBack={() => console.log('Back')}
    />
  )
}
