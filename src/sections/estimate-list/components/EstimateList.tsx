import { useState, useMemo } from "react";
import type {
  EstimateListProps,
  EstimateStatus,
  SortField,
  SortDirection,
} from "@/../product/sections/estimate-list/types";
import { StatsBar } from "./StatsBar";
import { EstimateFilterBar } from "./EstimateFilterBar";
import { EstimateTable } from "./EstimateTable";
import { LayoutList } from "lucide-react";

export function EstimateList({
  stats,
  estimates,
  onEstimateClick,
  onAssignReviewer,
  onArchive,
  onDelete,
  onFilterChange,
  onSortChange,
}: EstimateListProps) {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<EstimateStatus | null>(
    null,
  );
  const [sort, setSort] = useState<{
    field: SortField;
    direction: SortDirection;
  }>({
    field: "createdAt",
    direction: "desc",
  });

  const hasActiveFilters = search !== "" || selectedStatus !== null;

  const filteredEstimates = useMemo(() => {
    let result = [...estimates];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          (e.clientName && e.clientName.toLowerCase().includes(q)),
      );
    }

    if (selectedStatus) {
      result = result.filter((e) => e.status === selectedStatus);
    }

    result.sort((a, b) => {
      const field = sort.field;
      let valA = a[field];
      let valB = b[field];

      if (valA == null && valB == null) return 0;
      if (valA == null) return 1;
      if (valB == null) return -1;

      if (typeof valA === "string") {
        valA = valA.toLowerCase();
        valB = (valB as string).toLowerCase();
      }

      if (valA < valB) return sort.direction === "asc" ? -1 : 1;
      if (valA > valB) return sort.direction === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [estimates, search, selectedStatus, sort]);

  const handleSearch = (value: string) => {
    setSearch(value);
    onFilterChange?.({ search: value, status: selectedStatus ?? undefined });
  };

  const handleStatusChange = (status: EstimateStatus | null) => {
    setSelectedStatus(status);
    onFilterChange?.({ search, status: status ?? undefined });
  };

  const handleClearAll = () => {
    setSearch("");
    setSelectedStatus(null);
    onFilterChange?.({});
  };

  const handleSort = (field: SortField) => {
    const newDirection: SortDirection =
      sort.field === field && sort.direction === "asc" ? "desc" : "asc";
    setSort({ field, direction: newDirection });
    onSortChange?.(field, newDirection);
  };

  return (
    <div
      className="h-full flex flex-col bg-white dark:bg-slate-950"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Header */}
      <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 z-10">
        <div className="px-5 py-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
              <LayoutList
                className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400"
                strokeWidth={1.5}
              />
            </div>
            <div>
              <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Estimates
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Project estimates across all stages
              </p>
            </div>
          </div>

          {/* Stats */}
          <StatsBar stats={stats} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-5 py-4">
          {/* Filter bar */}
          <div className="mb-4">
            <EstimateFilterBar
              search={search}
              selectedStatus={selectedStatus}
              hasActiveFilters={hasActiveFilters}
              onSearchChange={handleSearch}
              onStatusChange={handleStatusChange}
              onClearAll={handleClearAll}
            />
          </div>

          {/* Result count when filtered */}
          {hasActiveFilters && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Showing {filteredEstimates.length} of {estimates.length} estimates
            </p>
          )}

          {/* Table */}
          <EstimateTable
            estimates={filteredEstimates}
            sort={sort}
            onSort={handleSort}
            onEstimateClick={onEstimateClick}
            onAssignReviewer={onAssignReviewer}
            onArchive={onArchive}
            onDelete={onDelete}
          />
        </div>
      </div>
    </div>
  );
}
