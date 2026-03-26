export type EstimateStatus =
  | "draft"
  | "ai_generated"
  | "in_review"
  | "finalized"
  | "archived";

export type ConfidenceLevel = "high" | "medium" | "low";

export type ProjectType = "web_app" | "mobile_app" | "api" | "data_pipeline" | "integration" | "other";

export type UserRole = "partner" | "senior_engineer" | "engineer" | "viewer";

export interface UserSummary {
  id: string;
  name: string;
  role: UserRole;
}

export interface Estimate {
  id: string;
  title: string;
  clientName: string | null;
  projectType: ProjectType | null;
  status: EstimateStatus;
  totalHoursLow: number | null;
  totalHoursLikely: number | null;
  totalHoursHigh: number | null;
  overallConfidence: ConfidenceLevel | null;
  featureCount: number;
  riskCount: number;
  createdBy: UserSummary;
  reviewer: UserSummary | null;
  createdAt: string;
  updatedAt: string;
  reviewedAt: string | null;
}

export interface EstimateStatusCounts {
  draft: number;
  ai_generated: number;
  in_review: number;
  finalized: number;
  archived: number;
}

export interface EstimateStats {
  totalEstimates: number;
  byStatus: EstimateStatusCounts;
  averageAccuracy: number;
}

export type SortField = "createdAt" | "title" | "totalHoursLikely";
export type SortDirection = "asc" | "desc";

export interface EstimateListProps {
  stats: EstimateStats;
  estimates: Estimate[];

  /** Called when the user clicks an estimate row to navigate to it */
  onEstimateClick?: (estimateId: string) => void;
  /** Called when the user assigns or reassigns a reviewer */
  onAssignReviewer?: (estimateId: string, reviewerId: string) => void;
  /** Called when the user archives an estimate */
  onArchive?: (estimateId: string) => void;
  /** Called when the user deletes an estimate (after confirmation) */
  onDelete?: (estimateId: string) => void;
  /** Called when filters change */
  onFilterChange?: (filters: {
    status?: EstimateStatus;
    reviewer?: string;
    projectType?: ProjectType;
    search?: string;
    dateRange?: { from: string; to: string };
  }) => void;
  /** Called when sort changes */
  onSortChange?: (field: SortField, direction: SortDirection) => void;
}
