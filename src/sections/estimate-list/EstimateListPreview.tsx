import data from '@/../product/sections/estimate-list/data.json'
import { EstimateList } from './components/EstimateList'
import type { Estimate, EstimateStats } from '@/../product/sections/estimate-list/types'

export default function EstimateListPreview() {
  return (
    <EstimateList
      stats={data.stats as EstimateStats}
      estimates={data.estimates as Estimate[]}
      onEstimateClick={(id) => console.log('Navigate to estimate:', id)}
      onAssignReviewer={(id, reviewerId) =>
        console.log('Assign reviewer:', id, reviewerId)
      }
      onArchive={(id) => console.log('Archive estimate:', id)}
      onDelete={(id) => console.log('Delete estimate:', id)}
      onFilterChange={(filters) => console.log('Filters changed:', filters)}
      onSortChange={(field, direction) =>
        console.log('Sort changed:', field, direction)
      }
    />
  )
}
