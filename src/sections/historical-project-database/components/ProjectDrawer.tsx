import type { HistoricalProject } from "@/../product/sections/historical-project-database/types";
import {
  X,
  Pencil,
  Users,
  Clock,
  BarChart3,
  BookOpen,
  AlertTriangle,
  Lightbulb,
  Tag,
} from "lucide-react";

interface ProjectDrawerProps {
  project: HistoricalProject | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (projectId: string) => void;
}

function getAccuracyColor(ratio: number) {
  const pct = Math.abs(1 - ratio) * 100;
  if (pct <= 10)
    return {
      bg: "bg-emerald-50 dark:bg-emerald-950/30",
      text: "text-emerald-700 dark:text-emerald-400",
      border: "border-emerald-200 dark:border-emerald-800",
      bar: "bg-emerald-500",
      label: "On target",
    };
  if (pct <= 25)
    return {
      bg: "bg-amber-50 dark:bg-amber-950/30",
      text: "text-amber-700 dark:text-amber-400",
      border: "border-amber-200 dark:border-amber-800",
      bar: "bg-amber-500",
      label: "Moderate variance",
    };
  return {
    bg: "bg-red-50 dark:bg-red-950/30",
    text: "text-red-700 dark:text-red-400",
    border: "border-red-200 dark:border-red-800",
    bar: "bg-red-500",
    label: "High variance",
  };
}

function SectionLabel({
  icon: Icon,
  label,
}: {
  icon: typeof Clock;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon
        className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500"
        strokeWidth={1.5}
      />
      <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </h3>
    </div>
  );
}

export function ProjectDrawer({
  project,
  isOpen,
  onClose,
  onEdit,
}: ProjectDrawerProps) {
  if (!project) return null;

  const acc = getAccuracyColor(project.accuracyRatio);
  const overUnder = project.actualHours - project.estimatedHours;
  const overUnderPct = Math.round(
    ((project.actualHours - project.estimatedHours) / project.estimatedHours) *
      100,
  );

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 dark:bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-lg flex flex-col bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {project.name}
            </h2>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {project.clientName} ·{" "}
                {new Date(project.startDate).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}{" "}
                –{" "}
                {project.endDate
                  ? new Date(project.endDate).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })
                  : "Present"}
              </p>
              {project.projectType && (
                <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 capitalize">
                  {project.projectType.replace("_", " ")}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => onEdit?.(project.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:text-indigo-400 dark:hover:bg-indigo-950/40 transition-colors"
              title="Edit project"
            >
              <Pencil className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Description */}
          <div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Metrics */}
          <div>
            <SectionLabel icon={BarChart3} label="Metrics" />
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              {/* Hours comparison */}
              <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800">
                <div className="px-4 py-3 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                    Estimated
                  </p>
                  <p className="text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100 font-mono">
                    {project.estimatedHours.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-slate-400">hours</p>
                </div>
                <div className="px-4 py-3 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                    Actual
                  </p>
                  <p className="text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100 font-mono">
                    {project.actualHours.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-slate-400">hours</p>
                </div>
                <div className="px-4 py-3 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                    Variance
                  </p>
                  <p
                    className={`text-lg font-semibold tabular-nums font-mono ${
                      overUnder > 0
                        ? "text-red-600 dark:text-red-400"
                        : overUnder < 0
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {overUnder > 0 ? "+" : ""}
                    {overUnder.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {overUnder > 0 ? "+" : ""}
                    {overUnderPct}%
                  </p>
                </div>
              </div>

              {/* Accuracy bar */}
              <div className={`px-4 py-3 border-t ${acc.border} ${acc.bg}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-semibold ${acc.text}`}>
                    {acc.label}
                  </span>
                  <span
                    className={`text-xs font-bold tabular-nums ${acc.text}`}
                  >
                    {Math.round(project.accuracyRatio * 100)}% accuracy
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-white/60 dark:bg-slate-800/60 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${acc.bar} transition-all duration-500`}
                    style={{
                      width: `${Math.min(project.accuracyRatio * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Team */}
          <div>
            <SectionLabel
              icon={Users}
              label={`Team · ${project.teamSize} members`}
            />
            <div className="flex flex-wrap gap-2">
              {Object.entries(project.roleMix).map(([role, count]) => (
                <div
                  key={role}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
                >
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300 capitalize">
                    {role}
                  </span>
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-[10px] font-bold text-indigo-700 dark:text-indigo-400">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <SectionLabel icon={Clock} label="Tech Stack" />
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Features Built */}
          <div>
            <SectionLabel
              icon={BookOpen}
              label={`Features Built · ${project.features.length}`}
            />
            <div className="space-y-1.5">
              {project.features.map((feature, i) => (
                <div
                  key={feature.id}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900/50"
                >
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 tabular-nums w-4 text-right shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm text-slate-700 dark:text-slate-300">
                    {feature.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges */}
          <div>
            <SectionLabel icon={AlertTriangle} label="Challenges" />
            <div className="rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/50 dark:bg-amber-950/20 px-4 py-3">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.challenges}
              </p>
            </div>
          </div>

          {/* Lessons Learned */}
          <div>
            <SectionLabel icon={Lightbulb} label="Lessons Learned" />
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/50 bg-indigo-50/50 dark:bg-indigo-950/20 px-4 py-3">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.lessonsLearned}
              </p>
            </div>
          </div>

          {/* Tags */}
          <div>
            <SectionLabel icon={Tag} label="Tags" />
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom spacer */}
          <div className="h-4" />
        </div>
      </div>
    </>
  );
}
