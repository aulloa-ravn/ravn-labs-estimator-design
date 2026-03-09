import type { HistoricalProject } from '@/../product/sections/historical-projects/types'

interface ProjectDetailPanelProps {
  project: HistoricalProject
  onClose?: () => void
  onEdit?: () => void
  onViewEstimate?: (estimateId: string) => void
}

function AccuracyBadge({ accuracy }: { accuracy: number }) {
  const diff = Math.abs(100 - accuracy)
  const color =
    diff <= 10
      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
      : diff <= 25
        ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400'
        : 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400'

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums ${color}`}>
      {accuracy}%
    </span>
  )
}

export function ProjectDetailPanel({ project, onClose, onEdit, onViewEstimate }: ProjectDetailPanelProps) {
  const hoursVariance = project.actualHours - project.estimatedHours
  const hoursVariancePercent = Math.round((hoursVariance / project.estimatedHours) * 100)

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/20 dark:bg-black/40 transition-opacity"
        onClick={() => onClose?.()}
      />

      {/* Panel */}
      <div className="relative ml-auto w-full max-w-lg bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200 dark:border-slate-700 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">{project.client}</p>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 truncate">{project.name}</h2>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onEdit?.()}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => onClose?.()}
                className="rounded-lg p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-5 space-y-6">
          {/* Overview */}
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.description}</p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Estimated</p>
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{project.estimatedHours.toLocaleString()}h</p>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actual</p>
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{project.actualHours.toLocaleString()}h</p>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Accuracy</p>
              <div className="mt-0.5">
                <AccuracyBadge accuracy={project.accuracy} />
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Variance</p>
              <p className={`text-lg font-semibold tabular-nums ${hoursVariance > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                {hoursVariance > 0 ? '+' : ''}{hoursVariance.toLocaleString()}h
                <span className="text-xs font-normal ml-1">({hoursVariancePercent > 0 ? '+' : ''}{hoursVariancePercent}%)</span>
              </p>
            </div>
          </div>

          {/* Timeline & Team */}
          <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
              </svg>
              {project.timelineMonths} months
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
              </svg>
              {project.teamSize} people
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              Completed {new Date(project.completedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </span>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Tech Stack</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-md bg-indigo-50 dark:bg-indigo-950/40 px-2 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300 ring-1 ring-inset ring-indigo-200 dark:ring-indigo-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Feature Breakdown */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Feature Breakdown</h3>
            <div className="space-y-1">
              {project.features.map((feature) => {
                const featureVariance = feature.actualHours - feature.estimatedHours
                const overUnder = featureVariance === 0 ? 'on-target' : featureVariance > 0 ? 'over' : 'under'
                return (
                  <div key={feature.id} className="group">
                    <div className="flex items-center justify-between py-2 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <span className="text-sm text-slate-700 dark:text-slate-300 truncate mr-3">{feature.name}</span>
                      <div className="flex items-center gap-3 shrink-0 text-xs tabular-nums">
                        <span className="text-slate-400 dark:text-slate-500">{feature.estimatedHours}h</span>
                        <svg className="w-3 h-3 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                        <span className={`font-medium ${
                          overUnder === 'over'
                            ? 'text-red-600 dark:text-red-400'
                            : overUnder === 'under'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-slate-600 dark:text-slate-300'
                        }`}>
                          {feature.actualHours}h
                        </span>
                      </div>
                    </div>
                    {feature.notes && (
                      <p className="text-xs text-slate-500 dark:text-slate-500 px-2 pb-1 -mt-1 leading-relaxed">{feature.notes}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Team Composition */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Team Composition</h3>
            <div className="space-y-2">
              {project.team.map((member, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                      {member.count}x
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">{member.role}</span>
                  </div>
                  <span className="text-xs text-slate-400 dark:text-slate-500 capitalize">{member.seniority}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Lessons Learned */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Lessons Learned</h3>
            <ul className="space-y-2">
              {project.lessonsLearned.map((lesson, i) => (
                <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  <span className="text-amber-500 dark:text-amber-400 shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 2ZM10 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 15ZM10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM15.657 5.404a.75.75 0 1 0-1.06-1.06l-1.061 1.06a.75.75 0 0 0 1.06 1.061l1.061-1.06ZM6.464 14.596a.75.75 0 1 0-1.06-1.06l-1.061 1.06a.75.75 0 0 0 1.06 1.061l1.061-1.06ZM18 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 18 10ZM5 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 5 10ZM14.596 15.657a.75.75 0 0 0 1.06-1.06l-1.06-1.061a.75.75 0 1 0-1.06 1.06l1.06 1.061ZM5.404 6.464a.75.75 0 0 0 1.06-1.06l-1.06-1.061a.75.75 0 1 0-1.06 1.06l1.06 1.061Z" />
                    </svg>
                  </span>
                  {lesson}
                </li>
              ))}
            </ul>
          </div>

          {/* View Original Estimate */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
            <button
              onClick={() => onViewEstimate?.(project.estimateId)}
              className="flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
              </svg>
              View Original Estimate
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
