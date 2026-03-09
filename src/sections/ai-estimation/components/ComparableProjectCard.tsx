import { TrendingUp } from 'lucide-react'
import type { EstimateComparable } from '@/../product/sections/ai-estimation/types'

interface ComparableProjectCardProps {
  comparable: EstimateComparable
}

export function ComparableProjectCard({ comparable }: ComparableProjectCardProps) {
  const accuracyRatio = comparable.actualHours / comparable.estimatedHours
  const overUnder = accuracyRatio > 1 ? 'over' : accuracyRatio < 1 ? 'under' : 'exact'
  const overUnderPct = Math.round(Math.abs(1 - accuracyRatio) * 100)

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{comparable.projectName}</h4>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {Math.round(comparable.similarityScore * 100)}% match
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{comparable.clientName}</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Estimated</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {comparable.estimatedHours.toLocaleString()}h
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Actual</p>
          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {comparable.actualHours.toLocaleString()}h
            </span>
            {overUnder !== 'exact' && (
              <span className={`flex items-center gap-0.5 text-[10px] font-semibold ${overUnder === 'over' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                <TrendingUp className={`h-3 w-3 ${overUnder === 'under' ? 'rotate-180' : ''}`} />
                {overUnderPct}% {overUnder}
              </span>
            )}
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Team</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {comparable.teamSize}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Duration</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
            {comparable.duration}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {comparable.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Key Differences</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{comparable.keyDifferences}</p>
        </div>
        <div className="rounded-lg bg-amber-50/60 p-2.5 dark:bg-amber-950/20">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Lesson Learned</p>
          <p className="mt-0.5 text-xs leading-relaxed text-amber-800 dark:text-amber-300">{comparable.lessonsLearned}</p>
        </div>
      </div>
    </div>
  )
}
