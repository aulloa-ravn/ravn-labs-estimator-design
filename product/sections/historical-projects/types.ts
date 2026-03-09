// Historical Projects Types

export type ProjectCategory = 'mobile' | 'web' | 'full-stack'

export type AccuracyRating = 'excellent' | 'good' | 'fair' | 'poor'

export interface ProjectFeature {
  id: string
  name: string
  estimatedHours: number
  actualHours: number
  notes: string
}

export interface ProjectTeamMember {
  role: string
  count: number
  seniority: string
}

export interface HistoricalProject {
  id: string
  name: string
  client: string
  description: string
  category: ProjectCategory
  techStack: string[]
  completedDate: string
  timelineMonths: number
  estimatedHours: number
  actualHours: number
  accuracy: number
  teamSize: number
  keyTakeaway: string
  estimateId: string
  features: ProjectFeature[]
  team: ProjectTeamMember[]
  lessonsLearned: string[]
}

export interface SummaryStats {
  totalProjects: number
  averageAccuracy: number
  mostCommonTechStack: string
}

export interface AccuracyRange {
  label: string
  min: number
  max: number
}

export interface TeamSizeRange {
  label: string
  min: number
  max: number
}

export interface FilterOptions {
  categories: ProjectCategory[]
  techStacks: string[]
  accuracyRanges: AccuracyRange[]
  teamSizeRanges: TeamSizeRange[]
}

export interface HistoricalProjectsProps {
  projects: HistoricalProject[]
  summaryStats: SummaryStats
  filterOptions: FilterOptions

  /** Called when the user clicks a project row to view details in the side panel */
  onSelectProject?: (projectId: string) => void
  /** Called when the user closes the side panel */
  onCloseDetail?: () => void
  /** Called when the user clicks "Add Project" to create a new historical project */
  onAddProject?: () => void
  /** Called when the user edits an existing project from the side panel */
  onEditProject?: (projectId: string) => void
  /** Called when the user clicks a link to view the original estimate document */
  onViewEstimate?: (estimateId: string) => void
  /** Called when the search query changes */
  onSearch?: (query: string) => void
  /** Called when filters are applied or changed */
  onFilterChange?: (filters: {
    categories?: ProjectCategory[]
    techStacks?: string[]
    accuracyRange?: AccuracyRange
    teamSizeRange?: TeamSizeRange
    dateRange?: { start: string; end: string }
    hoursRange?: { min: number; max: number }
  }) => void
}
