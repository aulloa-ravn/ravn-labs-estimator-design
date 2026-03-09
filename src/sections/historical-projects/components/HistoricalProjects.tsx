import { useState, useMemo } from 'react'
import type {
  HistoricalProjectsProps,
  HistoricalProject,
  ProjectCategory,
} from '@/../product/sections/historical-projects/types'
import { ProjectDetailPanel } from './ProjectDetailPanel'

type SortField = 'name' | 'client' | 'completedDate' | 'estimatedHours' | 'actualHours' | 'accuracy' | 'teamSize'
type SortDirection = 'asc' | 'desc'

function AccuracyBadge({ accuracy }: { accuracy: number }) {
  const diff = Math.abs(100 - accuracy)
  const color =
    diff <= 10
      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
      : diff <= 25
        ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400'
        : 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400'

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${color}`}>
      {accuracy}%
    </span>
  )
}

function CategoryBadge({ category }: { category: ProjectCategory }) {
  const styles: Record<ProjectCategory, string> = {
    mobile: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300',
    web: 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300',
    'full-stack': 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
  }
  return (
    <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ${styles[category]}`}>
      {category}
    </span>
  )
}

function SortIcon({ active, direction }: { active: boolean; direction: SortDirection }) {
  if (!active) {
    return (
      <svg className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
      </svg>
    )
  }
  return (
    <svg className="w-3.5 h-3.5 text-indigo-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d={direction === 'asc' ? 'M4.5 15.75l7.5-7.5 7.5 7.5' : 'M19.5 8.25l-7.5 7.5-7.5-7.5'} />
    </svg>
  )
}

export function HistoricalProjects({
  projects,
  summaryStats,
  filterOptions,
  onSelectProject,
  onCloseDetail,
  onAddProject,
  onEditProject,
  onViewEstimate,
  onSearch,
  onFilterChange,
}: HistoricalProjectsProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [sortField, setSortField] = useState<SortField>('completedDate')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedTechStack, setSelectedTechStack] = useState<string>('all')
  const [selectedAccuracy, setSelectedAccuracy] = useState<string>('all')
  const [selectedTeamSize, setSelectedTeamSize] = useState<string>('all')

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(d => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection(field === 'name' || field === 'client' ? 'asc' : 'desc')
    }
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    onSearch?.(query)
  }

  const filteredAndSorted = useMemo(() => {
    let result = [...projects]

    // Text search
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.client.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory)
    }

    // Tech stack filter
    if (selectedTechStack !== 'all') {
      result = result.filter(p => p.techStack.includes(selectedTechStack))
    }

    // Accuracy filter
    if (selectedAccuracy !== 'all') {
      const range = filterOptions.accuracyRanges.find(r => r.label === selectedAccuracy)
      if (range) {
        result = result.filter(p => p.accuracy >= range.min && p.accuracy <= range.max)
      }
    }

    // Team size filter
    if (selectedTeamSize !== 'all') {
      const range = filterOptions.teamSizeRanges.find(r => r.label === selectedTeamSize)
      if (range) {
        result = result.filter(p => p.teamSize >= range.min && p.teamSize <= range.max)
      }
    }

    // Sort
    result.sort((a, b) => {
      let cmp = 0
      switch (sortField) {
        case 'name':
          cmp = a.name.localeCompare(b.name)
          break
        case 'client':
          cmp = a.client.localeCompare(b.client)
          break
        case 'completedDate':
          cmp = new Date(a.completedDate).getTime() - new Date(b.completedDate).getTime()
          break
        case 'estimatedHours':
          cmp = a.estimatedHours - b.estimatedHours
          break
        case 'actualHours':
          cmp = a.actualHours - b.actualHours
          break
        case 'accuracy':
          cmp = a.accuracy - b.accuracy
          break
        case 'teamSize':
          cmp = a.teamSize - b.teamSize
          break
      }
      return sortDirection === 'asc' ? cmp : -cmp
    })

    return result
  }, [projects, searchQuery, selectedCategory, selectedTechStack, selectedAccuracy, selectedTeamSize, sortField, sortDirection, filterOptions])

  const selectedProject = projects.find(p => p.id === selectedProjectId)

  const handleSelectProject = (project: HistoricalProject) => {
    setSelectedProjectId(project.id)
    onSelectProject?.(project.id)
  }

  const handleClosePanel = () => {
    setSelectedProjectId(null)
    onCloseDetail?.()
  }

  const hasActiveFilters = selectedCategory !== 'all' || selectedTechStack !== 'all' || selectedAccuracy !== 'all' || selectedTeamSize !== 'all' || searchQuery !== ''

  return (
    <div className="min-h-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Projects</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{summaryStats.totalProjects}</p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Avg. Accuracy</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{summaryStats.averageAccuracy}%</p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Top Tech Stack</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">{summaryStats.mostCommonTechStack}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <input
                type="text"
                placeholder="Search projects by name, client, or description..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value)
                  onFilterChange?.({ categories: e.target.value === 'all' ? undefined : [e.target.value as ProjectCategory] })
                }}
                className="rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
              >
                <option value="all">All Types</option>
                {filterOptions.categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={selectedTechStack}
                onChange={(e) => {
                  setSelectedTechStack(e.target.value)
                  onFilterChange?.({ techStacks: e.target.value === 'all' ? undefined : [e.target.value] })
                }}
                className="rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
              >
                <option value="all">All Tech</option>
                {filterOptions.techStacks.map(tech => (
                  <option key={tech} value={tech}>{tech}</option>
                ))}
              </select>

              <select
                value={selectedAccuracy}
                onChange={(e) => {
                  setSelectedAccuracy(e.target.value)
                  const range = filterOptions.accuracyRanges.find(r => r.label === e.target.value)
                  onFilterChange?.({ accuracyRange: range || undefined })
                }}
                className="rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
              >
                <option value="all">All Accuracy</option>
                {filterOptions.accuracyRanges.map(range => (
                  <option key={range.label} value={range.label}>{range.label}</option>
                ))}
              </select>

              <select
                value={selectedTeamSize}
                onChange={(e) => {
                  setSelectedTeamSize(e.target.value)
                  const range = filterOptions.teamSizeRanges.find(r => r.label === e.target.value)
                  onFilterChange?.({ teamSizeRange: range || undefined })
                }}
                className="rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
              >
                <option value="all">All Teams</option>
                {filterOptions.teamSizeRanges.map(range => (
                  <option key={range.label} value={range.label}>{range.label}</option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('all')
                    setSelectedTechStack('all')
                    setSelectedAccuracy('all')
                    setSelectedTeamSize('all')
                    onSearch?.('')
                    onFilterChange?.({})
                  }}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Table Header with Add Button */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {filteredAndSorted.length} project{filteredAndSorted.length !== 1 ? 's' : ''}
            {hasActiveFilters ? ' (filtered)' : ''}
          </p>
          <button
            onClick={() => onAddProject?.()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add Project
          </button>
        </div>

        {/* Data Table */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/80">
                  {[
                    { field: 'name' as SortField, label: 'Project', width: 'w-[30%] min-w-[240px]' },
                    { field: 'completedDate' as SortField, label: 'Completed', width: 'w-[10%] min-w-[100px]' },
                    { field: 'estimatedHours' as SortField, label: 'Est. Hours', width: 'w-[10%] min-w-[90px]' },
                    { field: 'actualHours' as SortField, label: 'Actual', width: 'w-[10%] min-w-[90px]' },
                    { field: 'accuracy' as SortField, label: 'Accuracy', width: 'w-[8%] min-w-[80px]' },
                    { field: 'teamSize' as SortField, label: 'Team', width: 'w-[6%] min-w-[60px]' },
                  ].map(({ field, label, width }) => (
                    <th
                      key={field}
                      className={`${width} px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-300 transition-colors`}
                      onClick={() => handleSort(field)}
                    >
                      <span className="inline-flex items-center gap-1">
                        {label}
                        <SortIcon active={sortField === field} direction={sortDirection} />
                      </span>
                    </th>
                  ))}
                  <th className="w-[26%] min-w-[180px] px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Tech Stack
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                {filteredAndSorted.map((project) => (
                  <tr
                    key={project.id}
                    onClick={() => handleSelectProject(project)}
                    className={`cursor-pointer transition-colors ${
                      selectedProjectId === project.id
                        ? 'bg-indigo-50/50 dark:bg-indigo-950/20'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/30'
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-900 dark:text-slate-100">{project.name}</span>
                          <CategoryBadge category={project.category} />
                        </div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{project.client}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5 line-clamp-1">{project.keyTakeaway}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400 tabular-nums">
                      {new Date(project.completedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400 tabular-nums font-medium">
                      {project.estimatedHours.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 tabular-nums font-medium">
                      <span className={
                        project.actualHours > project.estimatedHours
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }>
                        {project.actualHours.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <AccuracyBadge accuracy={project.accuracy} />
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400 tabular-nums text-center">
                      {project.teamSize}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-700/50 px-1.5 py-0.5 text-xs text-slate-600 dark:text-slate-400"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 3 && (
                          <span className="inline-flex items-center rounded-md px-1.5 py-0.5 text-xs text-slate-400 dark:text-slate-500">
                            +{project.techStack.length - 3}
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredAndSorted.length === 0 && (
            <div className="px-4 py-12 text-center">
              <svg className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600 mb-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <p className="text-sm text-slate-500 dark:text-slate-400">No projects match your search and filters.</p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                  setSelectedTechStack('all')
                  setSelectedAccuracy('all')
                  setSelectedTeamSize('all')
                }}
                className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Side Panel */}
      {selectedProject && (
        <ProjectDetailPanel
          project={selectedProject}
          onClose={handleClosePanel}
          onEdit={() => onEditProject?.(selectedProject.id)}
          onViewEstimate={onViewEstimate}
        />
      )}
    </div>
  )
}
