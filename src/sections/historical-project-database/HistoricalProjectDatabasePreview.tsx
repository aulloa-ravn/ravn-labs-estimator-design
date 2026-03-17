import data from '@/../product/sections/historical-project-database/data.json'
import { HistoricalProjectDatabase } from './components/HistoricalProjectDatabase'
import type { HistoricalProject } from '@/../product/sections/historical-project-database/types'

export default function HistoricalProjectDatabasePreview() {
  return (
    <HistoricalProjectDatabase
      projects={data.projects as HistoricalProject[]}
      availableTags={data.availableTags}
      availableTechStack={data.availableTechStack}
      onSearch={(query) => console.log('Search:', query)}
      onFilter={(filters) => console.log('Filter:', filters)}
      onViewProject={(id) => console.log('View project:', id)}
      onAddProject={(project) => console.log('Add project:', project)}
      onEditProject={(id, updates) => console.log('Edit project:', id, updates)}
      onSort={(sort) => console.log('Sort:', sort)}
      onClearFilters={() => console.log('Clear filters')}
    />
  )
}
