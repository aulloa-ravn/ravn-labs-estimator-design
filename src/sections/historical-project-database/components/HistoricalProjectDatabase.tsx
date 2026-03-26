import { useState, useMemo } from "react";
import type {
  HistoricalProjectDatabaseProps,
  HistoricalProject,
  SortState,
  SortColumn,
} from "@/../product/sections/historical-project-database/types";
import { FilterBar } from "./FilterBar";
import { ProjectTable } from "./ProjectTable";
import { ProjectDrawer } from "./ProjectDrawer";
import { ProjectFormModal } from "./ProjectFormModal";
import { Plus, FolderArchive } from "lucide-react";

export function HistoricalProjectDatabase({
  projects,
  availableTags,
  availableTechStack,
  onSearch,
  onFilter,
  onViewProject,
  onAddProject,
  onEditProject,
  onSort,
  onClearFilters,
}: HistoricalProjectDatabaseProps) {
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedTechStack, setSelectedTechStack] = useState<string[]>([]);
  const [accuracyRange, setAccuracyRange] = useState<{
    min: number;
    max: number;
  } | null>(null);
  const [hoursRange, setHoursRange] = useState<{
    min: number;
    max: number;
  } | null>(null);
  const [sort, setSort] = useState<SortState>({
    column: "endDate",
    direction: "desc",
  });
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editProject, setEditProject] = useState<HistoricalProject | null>(
    null,
  );

  const hasActiveFilters =
    search !== "" ||
    selectedTags.length > 0 ||
    selectedTechStack.length > 0 ||
    accuracyRange !== null ||
    hoursRange !== null;

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let result = [...projects];

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.clientName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.techStack.some((t) => t.toLowerCase().includes(q)),
      );
    }

    // Tags
    if (selectedTags.length > 0) {
      result = result.filter((p) =>
        selectedTags.every((tag) => p.tags.includes(tag)),
      );
    }

    // Tech stack
    if (selectedTechStack.length > 0) {
      result = result.filter((p) =>
        selectedTechStack.every((tech) => p.techStack.includes(tech)),
      );
    }

    // Accuracy range
    if (accuracyRange) {
      result = result.filter((p) => {
        const pct = Math.round(p.accuracyRatio * 100);
        return pct >= accuracyRange.min && pct <= accuracyRange.max;
      });
    }

    // Hours range (complexity/size)
    if (hoursRange) {
      result = result.filter(
        (p) =>
          p.estimatedHours >= hoursRange.min &&
          p.estimatedHours <= hoursRange.max,
      );
    }

    // Sort
    result.sort((a, b) => {
      const col = sort.column as SortColumn;
      const valA = a[col];
      const valB = b[col];

      // Null endDate means "Present" (most recent)
      if (valA == null && valB == null) return 0;
      if (valA == null) return sort.direction === "asc" ? 1 : -1;
      if (valB == null) return sort.direction === "asc" ? -1 : 1;

      let cmpA: string | number = valA as string | number;
      let cmpB: string | number = valB as string | number;

      if (typeof cmpA === "string") {
        cmpA = cmpA.toLowerCase();
        cmpB = (cmpB as string).toLowerCase();
      }

      if (cmpA < cmpB) return sort.direction === "asc" ? -1 : 1;
      if (cmpA > cmpB) return sort.direction === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [
    projects,
    search,
    selectedTags,
    selectedTechStack,
    accuracyRange,
    hoursRange,
    sort,
  ]);

  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) ?? null;

  // Summary stats
  const avgAccuracy =
    projects.length > 0
      ? Math.round(
          (projects.reduce((sum, p) => sum + p.accuracyRatio, 0) /
            projects.length) *
            100,
        )
      : 0;
  const totalHours = projects.reduce((sum, p) => sum + p.actualHours, 0);

  const handleSearch = (value: string) => {
    setSearch(value);
    onSearch?.(value);
  };

  const handleSort = (newSort: SortState) => {
    setSort(newSort);
    onSort?.(newSort);
  };

  const handleClearAll = () => {
    setSearch("");
    setSelectedTags([]);
    setSelectedTechStack([]);
    setAccuracyRange(null);
    setHoursRange(null);
    onClearFilters?.();
  };

  const handleViewProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setDrawerOpen(true);
    onViewProject?.(projectId);
  };

  const handleEditFromDrawer = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId);
    if (project) {
      setEditProject(project);
      setDrawerOpen(false);
      setFormOpen(true);
    }
  };

  const handleAddNew = () => {
    setEditProject(null);
    setFormOpen(true);
  };

  return (
    <div
      className="h-full flex flex-col bg-white dark:bg-slate-950"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Header */}
      <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 z-10">
        <div className="px-5 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
                <FolderArchive
                  className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400"
                  strokeWidth={1.5}
                />
              </div>
              <div>
                <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Historical Projects
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {projects.length} project{projects.length !== 1 ? "s" : ""} ·{" "}
                  {totalHours.toLocaleString()} total hours · {avgAccuracy}% avg
                  accuracy
                </p>
              </div>
            </div>
            <button
              onClick={handleAddNew}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
              Add Project
            </button>
          </div>

          {/* Filter bar */}
          <FilterBar
            search={search}
            selectedTags={selectedTags}
            selectedTechStack={selectedTechStack}
            availableTags={availableTags}
            availableTechStack={availableTechStack}
            accuracyRange={accuracyRange}
            hoursRange={hoursRange}
            hasActiveFilters={hasActiveFilters}
            onSearchChange={handleSearch}
            onTagsChange={(tags) => {
              setSelectedTags(tags);
              onFilter?.({
                search,
                tags,
                techStack: selectedTechStack,
                accuracyRange,
                hoursRange,
              });
            }}
            onTechStackChange={(ts) => {
              setSelectedTechStack(ts);
              onFilter?.({
                search,
                tags: selectedTags,
                techStack: ts,
                accuracyRange,
                hoursRange,
              });
            }}
            onAccuracyRangeChange={(range) => {
              setAccuracyRange(range);
              onFilter?.({
                search,
                tags: selectedTags,
                techStack: selectedTechStack,
                accuracyRange: range,
                hoursRange,
              });
            }}
            onHoursRangeChange={(range) => {
              setHoursRange(range);
              onFilter?.({
                search,
                tags: selectedTags,
                techStack: selectedTechStack,
                accuracyRange,
                hoursRange: range,
              });
            }}
            onClearAll={handleClearAll}
          />
        </div>
      </div>

      {/* Table content */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-5 py-4">
          {/* Result count when filtered */}
          {hasActiveFilters && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
          )}

          {projects.length === 0 ? (
            /* Empty state — no projects at all */
            <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30 p-16 text-center">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center mx-auto mb-4">
                <FolderArchive
                  className="w-7 h-7 text-indigo-600 dark:text-indigo-400"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                No historical projects yet
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-5">
                Add your first historical project to start building your
                archive. Past project data helps the AI make better estimates
                for future work.
              </p>
              <button
                onClick={handleAddNew}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                Add Your First Project
              </button>
            </div>
          ) : (
            <ProjectTable
              projects={filteredProjects}
              sort={sort}
              onSort={handleSort}
              onViewProject={handleViewProject}
            />
          )}
        </div>
      </div>

      {/* Drawer */}
      <ProjectDrawer
        project={selectedProject}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onEdit={handleEditFromDrawer}
      />

      {/* Form Modal */}
      <ProjectFormModal
        isOpen={formOpen}
        project={editProject}
        availableTags={availableTags}
        availableTechStack={availableTechStack}
        onClose={() => {
          setFormOpen(false);
          setEditProject(null);
        }}
        onSave={(data) => onAddProject?.(data)}
        onUpdate={(id, updates) => onEditProject?.(id, updates)}
      />
    </div>
  );
}
