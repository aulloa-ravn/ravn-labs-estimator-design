import type { AILearning } from '@/../product/sections/calibration-dashboard/types'
import { Brain, BookOpen } from 'lucide-react'

interface AILearningsTabProps {
  learnings: AILearning[]
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  integration: { bg: 'bg-violet-100 dark:bg-violet-950/40', text: 'text-violet-700 dark:text-violet-400' },
  testing: { bg: 'bg-amber-100 dark:bg-amber-950/40', text: 'text-amber-700 dark:text-amber-400' },
  frontend: { bg: 'bg-sky-100 dark:bg-sky-950/40', text: 'text-sky-700 dark:text-sky-400' },
  backend: { bg: 'bg-emerald-100 dark:bg-emerald-950/40', text: 'text-emerald-700 dark:text-emerald-400' },
  complexity: { bg: 'bg-indigo-100 dark:bg-indigo-950/40', text: 'text-indigo-700 dark:text-indigo-400' },
  timeline: { bg: 'bg-rose-100 dark:bg-rose-950/40', text: 'text-rose-700 dark:text-rose-400' },
  team: { bg: 'bg-orange-100 dark:bg-orange-950/40', text: 'text-orange-700 dark:text-orange-400' },
  design: { bg: 'bg-pink-100 dark:bg-pink-950/40', text: 'text-pink-700 dark:text-pink-400' },
  devops: { bg: 'bg-teal-100 dark:bg-teal-950/40', text: 'text-teal-700 dark:text-teal-400' },
}

function ConfidenceBar({ confidence }: { confidence: number }) {
  const pct = Math.round(confidence * 100)
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div
          className={`h-full rounded-full ${
            pct >= 85
              ? 'bg-emerald-500'
              : pct >= 70
                ? 'bg-amber-500'
                : 'bg-slate-400'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-[10px] font-mono tabular-nums text-slate-400">{pct}%</span>
    </div>
  )
}

export function AILearningsTab({ learnings }: AILearningsTabProps) {
  const active = learnings.filter((l) => l.active)
  const inactive = learnings.filter((l) => !l.active)

  return (
    <div className="space-y-4">
      {/* Header info */}
      <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/50 bg-indigo-50/50 dark:bg-indigo-950/20 p-4 flex items-start gap-3">
        <Brain className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" strokeWidth={1.5} />
        <div>
          <p className="text-xs font-medium text-indigo-900 dark:text-indigo-200">
            These learnings are automatically injected into future AI estimation prompts.
          </p>
          <p className="text-[11px] text-indigo-700/70 dark:text-indigo-400/70 mt-0.5">
            {active.length} active learning{active.length !== 1 ? 's' : ''} · Derived from {learnings.reduce((sum, l) => sum + l.sourceEstimateCount, 0)} estimates
          </p>
        </div>
      </div>

      {/* Active learnings */}
      <div>
        <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          Active Learnings
        </h3>
        <div className="space-y-3">
          {active.map((learning) => {
            const colors = categoryColors[learning.category] ?? categoryColors.complexity
            return (
              <div
                key={learning.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4"
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold capitalize ${colors.bg} ${colors.text}`}>
                    {learning.category}
                  </span>
                  <ConfidenceBar confidence={learning.confidence} />
                  <span className="ml-auto text-[10px] text-slate-400 tabular-nums">
                    {learning.sourceEstimateCount} sources
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {learning.learning}
                </p>
                <p className="text-[10px] text-slate-400 mt-2">
                  Updated {new Date(learning.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Inactive learnings */}
      {inactive.length > 0 && (
        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
            Inactive Learnings
          </h3>
          <div className="space-y-3">
            {inactive.map((learning) => {
              const colors = categoryColors[learning.category] ?? categoryColors.complexity
              return (
                <div
                  key={learning.id}
                  className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 p-4 opacity-60"
                >
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold capitalize ${colors.bg} ${colors.text}`}>
                      {learning.category}
                    </span>
                    <ConfidenceBar confidence={learning.confidence} />
                    <span className="ml-auto text-[10px] text-slate-400">Inactive</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {learning.learning}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
