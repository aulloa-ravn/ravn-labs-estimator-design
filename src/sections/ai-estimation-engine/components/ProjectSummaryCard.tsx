import type { ProjectSummary, Complexity } from '@/../product/sections/ai-estimation-engine/types'
import { Clock, Gauge, Calendar, BarChart3 } from 'lucide-react'

interface ProjectSummaryCardProps {
  summary: ProjectSummary
}

const complexityConfig: Record<Complexity, { label: string; color: string; bg: string }> = {
  simple: { label: 'Simple', color: 'text-emerald-700 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/40' },
  moderate: { label: 'Moderate', color: 'text-amber-700 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/40' },
  complex: { label: 'Complex', color: 'text-orange-700 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-950/40' },
  very_complex: { label: 'Very Complex', color: 'text-red-700 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950/40' },
}

export function ProjectSummaryCard({ summary }: ProjectSummaryCardProps) {
  const complexity = complexityConfig[summary.overallComplexity]
  const distribution = summary.effortDistribution

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
      {/* Main metrics grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
        {/* Total Hours */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
              <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Total Hours</span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-semibold text-slate-900 dark:text-slate-100 font-mono tracking-tight">
              {summary.totalHoursLikely.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500">hrs</span>
          </div>
          <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
            {summary.totalHoursLow.toLocaleString()} – {summary.totalHoursHigh.toLocaleString()}
          </div>
        </div>

        {/* Complexity */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
              <Gauge className="w-4 h-4 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Complexity</span>
          </div>
          <div className={`inline-flex items-center px-2.5 py-1 rounded-md text-sm font-medium ${complexity.color} ${complexity.bg}`}>
            {complexity.label}
          </div>
        </div>

        {/* Duration */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Duration</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {summary.suggestedDuration}
          </p>
        </div>

        {/* Effort Distribution */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Effort Split</span>
          </div>
          <div className="space-y-1.5">
            {Object.entries(distribution).map(([area, pct]) => (
              <div key={area} className="flex items-center gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400 w-20 capitalize">{area}</span>
                <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 dark:bg-indigo-400 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 w-8 text-right">{pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
