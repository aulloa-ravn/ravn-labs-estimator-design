import data from '@/../product/sections/historical-projects/data.json'
import { HistoricalProjects } from './components/HistoricalProjects'

export default function HistoricalProjectsPreview() {
  return (
    <HistoricalProjects
      projects={data.historicalProjects}
      summaryStats={data.summaryStats}
      filterOptions={data.filterOptions}
      onSelectProject={(id) => console.log('Select project:', id)}
      onCloseDetail={() => console.log('Close detail')}
      onAddProject={() => console.log('Add project')}
      onEditProject={(id) => console.log('Edit project:', id)}
      onViewEstimate={(id) => console.log('View estimate:', id)}
      onSearch={(query) => console.log('Search:', query)}
      onFilterChange={(filters) => console.log('Filter change:', filters)}
    />
  )
}
