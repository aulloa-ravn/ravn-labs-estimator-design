import type {
  HistoricalProject,
  SortColumn,
  SortState,
} from "@/../product/sections/historical-project-database/types";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

interface ProjectTableProps {
  projects: HistoricalProject[];
  sort: SortState;
  onSort: (sort: SortState) => void;
  onViewProject: (projectId: string) => void;
}

function getAccuracyColor(ratio: number): {
  bg: string;
  text: string;
  dot: string;
} {
  const pct = Math.abs(1 - ratio) * 100;
  if (pct <= 10)
    return {
      bg: "bg-emerald-50 dark:bg-emerald-950/30",
      text: "text-emerald-700 dark:text-emerald-400",
      dot: "bg-emerald-500",
    };
  if (pct <= 25)
    return {
      bg: "bg-amber-50 dark:bg-amber-950/30",
      text: "text-amber-700 dark:text-amber-400",
      dot: "bg-amber-500",
    };
  return {
    bg: "bg-red-50 dark:bg-red-950/30",
    text: "text-red-700 dark:text-red-400",
    dot: "bg-red-500",
  };
}

function SortableHeader({
  label,
  column,
  currentSort,
  onSort,
  align = "left",
}: {
  label: string;
  column: SortColumn;
  currentSort: SortState;
  onSort: (sort: SortState) => void;
  align?: "left" | "right";
}) {
  const isActive = currentSort.column === column;
  const Icon = isActive
    ? currentSort.direction === "asc"
      ? ArrowUp
      : ArrowDown
    : ArrowUpDown;

  return (
    <button
      onClick={() =>
        onSort({
          column,
          direction:
            isActive && currentSort.direction === "asc" ? "desc" : "asc",
        })
      }
      className={`group inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
        align === "right" ? "flex-row-reverse" : ""
      } ${
        isActive
          ? "text-indigo-600 dark:text-indigo-400"
          : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
      }`}
    >
      {label}
      <Icon
        className={`w-3 h-3 transition-opacity ${
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
        }`}
        strokeWidth={2}
      />
    </button>
  );
}

export function ProjectTable({
  projects,
  sort,
  onSort,
  onViewProject,
}: ProjectTableProps) {
  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3">
          <svg
            className="w-6 h-6 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
            />
          </svg>
        </div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
          No projects found
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Try adjusting your filters, or add your first historical project.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <th className="text-left px-4 py-3">
                <SortableHeader
                  label="Project"
                  column="name"
                  currentSort={sort}
                  onSort={onSort}
                />
              </th>
              <th className="text-left px-4 py-3">
                <SortableHeader
                  label="Client"
                  column="clientName"
                  currentSort={sort}
                  onSort={onSort}
                />
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Type
                </span>
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Tech Stack
                </span>
              </th>
              <th className="text-right px-4 py-3">
                <SortableHeader
                  label="Est. Hrs"
                  column="estimatedHours"
                  currentSort={sort}
                  onSort={onSort}
                  align="right"
                />
              </th>
              <th className="text-right px-4 py-3">
                <SortableHeader
                  label="Actual Hrs"
                  column="actualHours"
                  currentSort={sort}
                  onSort={onSort}
                  align="right"
                />
              </th>
              <th className="text-right px-4 py-3">
                <SortableHeader
                  label="Accuracy"
                  column="accuracyRatio"
                  currentSort={sort}
                  onSort={onSort}
                  align="right"
                />
              </th>
              <th className="text-right px-4 py-3">
                <SortableHeader
                  label="End Date"
                  column="endDate"
                  currentSort={sort}
                  onSort={onSort}
                  align="right"
                />
              </th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, i) => {
              const acc = getAccuracyColor(project.accuracyRatio);
              return (
                <tr
                  key={project.id}
                  onClick={() => onViewProject(project.id)}
                  className={`cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                    i < projects.length - 1
                      ? "border-b border-slate-50 dark:border-slate-800/50"
                      : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {project.name}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {project.clientName}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 capitalize">
                      {project.projectType?.replace("_", " ") ?? "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm tabular-nums text-slate-700 dark:text-slate-300 font-mono">
                      {project.estimatedHours.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm tabular-nums text-slate-700 dark:text-slate-300 font-mono">
                      {project.actualHours.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold tabular-nums ${acc.bg} ${acc.text}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${acc.dot}`} />
                      {Math.round(project.accuracyRatio * 100)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {project.endDate
                        ? new Date(project.endDate).toLocaleDateString(
                            "en-US",
                            { month: "short", day: "numeric", year: "numeric" },
                          )
                        : "Present"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
        {projects.map((project) => {
          const acc = getAccuracyColor(project.accuracyRatio);
          return (
            <button
              key={project.id}
              onClick={() => onViewProject(project.id)}
              className="w-full text-left px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    {project.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {project.clientName}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold tabular-nums shrink-0 ${acc.bg} ${acc.text}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${acc.dot}`} />
                  {Math.round(project.accuracyRatio * 100)}%
                </span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-mono tabular-nums">
                  {project.estimatedHours.toLocaleString()} →{" "}
                  {project.actualHours.toLocaleString()} hrs
                </span>
                <span>·</span>
                <span>
                  {project.endDate
                    ? new Date(project.endDate).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })
                    : "Present"}
                </span>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
