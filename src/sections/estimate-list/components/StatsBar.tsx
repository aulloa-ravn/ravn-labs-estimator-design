import type { EstimateStats } from "@/../product/sections/estimate-list/types";
import { FileText, Clock, TrendingUp } from "lucide-react";

interface StatsBarProps {
  stats: EstimateStats;
}

export function StatsBar({ stats }: StatsBarProps) {
  const quickStats = [
    {
      label: "Total Estimates",
      value: String(
        stats.totalEstimates - stats.byStatus.draft - stats.byStatus.archived,
      ),
      icon: FileText,
      change: `+${stats.byStatus.draft + stats.byStatus.archived} draft/archived`,
    },
    {
      label: "In Review",
      value: String(stats.byStatus.in_review),
      icon: Clock,
      change: `${stats.byStatus.ai_generated} awaiting review`,
    },
    {
      label: "Avg Accuracy",
      value: `${Math.round(stats.averageAccuracy * 100)}%`,
      icon: TrendingUp,
      change: `${stats.byStatus.finalized} finalized`,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {quickStats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {stat.label}
            </span>
            <stat.icon
              className="w-4 h-4 text-slate-400 dark:text-slate-500"
              strokeWidth={1.5}
            />
          </div>
          <p
            className="text-2xl font-semibold text-slate-900 dark:text-slate-100"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {stat.value}
          </p>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            {stat.change}
          </p>
        </div>
      ))}
    </div>
  );
}
