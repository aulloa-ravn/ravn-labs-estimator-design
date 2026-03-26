/** A feature that was built as part of a historical project */
export interface ProjectFeature {
  id: string;
  name: string;
}

/** A role mix mapping role names to headcount */
export interface RoleMix {
  [role: string]: number;
}

/** Project type/category */
export type ProjectType =
  | "web_app"
  | "mobile_app"
  | "api"
  | "data_pipeline"
  | "integration"
  | "other";

/** A past Ravn project record with estimated-vs-actual hours, tech stack, team composition, features built, lessons learned, and searchable tags */
export interface HistoricalProject {
  id: string;
  name: string;
  clientName: string;
  projectType: ProjectType;
  description: string;
  techStack: string[];
  estimatedHours: number;
  actualHours: number;
  accuracyRatio: number;
  teamSize: number;
  roleMix: RoleMix;
  features: ProjectFeature[];
  challenges: string;
  lessonsLearned: string;
  tags: string[];
  startDate: string;
  endDate: string | null;
  createdAt: string;
}

/** Sort direction for table columns */
export type SortDirection = "asc" | "desc";

/** Sortable column identifiers */
export type SortColumn =
  | "name"
  | "clientName"
  | "estimatedHours"
  | "actualHours"
  | "accuracyRatio"
  | "endDate";

/** Active sort state */
export interface SortState {
  column: SortColumn;
  direction: SortDirection;
}

/** Filter state for the filter bar */
export interface ProjectFilters {
  search: string;
  tags: string[];
  techStack: string[];
  accuracyRange: { min: number; max: number } | null;
  hoursRange: { min: number; max: number } | null;
}

/** Props for the Historical Project Database section */
export interface HistoricalProjectDatabaseProps {
  projects: HistoricalProject[];
  availableTags: string[];
  availableTechStack: string[];

  /** Called when the user types in the search input */
  onSearch?: (query: string) => void;
  /** Called when the user changes any filter */
  onFilter?: (filters: ProjectFilters) => void;
  /** Called when the user clicks a project row to view details */
  onViewProject?: (projectId: string) => void;
  /** Called when the user clicks "Add Project" */
  onAddProject?: (
    project: Omit<HistoricalProject, "id" | "accuracyRatio">,
  ) => void;
  /** Called when the user clicks "Edit" on a project in the drawer */
  onEditProject?: (
    projectId: string,
    updates: Partial<HistoricalProject>,
  ) => void;
  /** Called when the user clicks a sortable column header */
  onSort?: (sort: SortState) => void;
  /** Called when the user clicks "Clear All Filters" */
  onClearFilters?: () => void;
}
