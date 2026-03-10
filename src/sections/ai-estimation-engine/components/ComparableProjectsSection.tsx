import type { ComparableProject } from '@/../product/sections/ai-estimation-engine/types'
import { GitCompareArrows, TrendingUp, Archive } from 'lucide-react'

interface ComparableProjectsSectionProps {
  projects: ComparableProject[]
  onViewComparable?: (projectId: string) => void
}

export function ComparableProjectsSection({ projects, onViewComparable }: ComparableProjectsSectionProps) {
  // Empty state
  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 p-8 text-center">
        <Archive className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-3" strokeWidth={1.5} />
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">No comparable projects found</p>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          Add historical projects with actual hours to improve future estimates.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {projects.map((project) => {
        const overUnder = project.accuracyRatio > 1 ? 'under' : 'over'
        const ratioLabel = project.accuracyRatio > 1
          ? `${Math.round((project.accuracyRatio - 1) * 100)}% under-estimated`
          : `${Math.round((1 - project.accuracyRatio) * 100)}% over-estimated`
        const ratioColor = project.accuracyRatio > 1.15
          ? 'text-red-600 dark:text-red-400'
          : project.accuracyRatio > 1
            ? 'text-amber-600 dark:text-amber-400'
            : 'text-emerald-600 dark:text-emerald-400'

        return (
          <button
            key={project.id}
            onClick={() => onViewComparable?.(project.id)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5 text-left hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-sm transition-all group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {project.projectName}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{project.clientName}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <GitCompareArrows className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" strokeWidth={1.5} />
                <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 font-mono">
                  {Math.round(project.similarityScore * 100)}%
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
              {project.similarityReasoning}
            </p>

            {/* Hours comparison */}
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-3 mb-3">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate-500 dark:text-slate-400">Estimated</span>
                <span className="font-mono text-slate-700 dark:text-slate-300">{project.estimatedHours.toLocaleString()}h</span>
              </div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate-500 dark:text-slate-400">Actual</span>
                <span className="font-mono text-slate-700 dark:text-slate-300">{project.actualHours.toLocaleString()}h</span>
              </div>
              <div className="border-t border-slate-200 dark:border-slate-700 pt-2 mt-2 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <TrendingUp className={`w-3 h-3 ${ratioColor}`} strokeWidth={1.5} />
                  <span className={`text-xs font-medium ${ratioColor}`}>{ratioLabel}</span>
                </div>
              </div>
            </div>

            {/* Key learning */}
            <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <span className="font-medium text-slate-700 dark:text-slate-300">Key learning: </span>
              {project.keyLearning}
            </div>

            {/* Relevant features */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {project.relevantFeatures.map((feat) => (
                <span
                  key={feat}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                >
                  {feat}
                </span>
              ))}
            </div>
          </button>
        )
      })}
    </div>
  )
}
