import type { HumanCalibrationData } from '@/../product/sections/calibration-dashboard/types'

interface HumanCalibrationTabProps {
  data: HumanCalibrationData
}

function BiasDistribution({ distribution }: { distribution: HumanCalibrationData['biasDistribution'] }) {
  const segments = [
    { key: 'optimistic', label: 'Optimistic', pct: distribution.optimistic, color: 'bg-amber-400 dark:bg-amber-500', textColor: 'text-amber-700 dark:text-amber-400' },
    { key: 'neutral', label: 'Neutral', pct: distribution.neutral, color: 'bg-emerald-400 dark:bg-emerald-500', textColor: 'text-emerald-700 dark:text-emerald-400' },
    { key: 'pessimistic', label: 'Pessimistic', pct: distribution.pessimistic, color: 'bg-indigo-400 dark:bg-indigo-500', textColor: 'text-indigo-700 dark:text-indigo-400' },
  ]

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
      <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
        Bias Distribution
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
        How reviewers tend to adjust AI estimates — underestimating (optimistic), on-target (neutral), or overestimating (pessimistic).
      </p>

      {/* Stacked bar */}
      <div className="h-6 rounded-full overflow-hidden flex mb-4">
        {segments.map((seg) => (
          <div
            key={seg.key}
            className={`${seg.color} transition-all duration-500`}
            style={{ width: `${seg.pct * 100}%` }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-3 gap-3">
        {segments.map((seg) => (
          <div key={seg.key} className="text-center">
            <div className={`text-lg font-bold tabular-nums ${seg.textColor}`}>
              {Math.round(seg.pct * 100)}%
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-0.5">
              <div className={`w-2 h-2 rounded-full ${seg.color}`} />
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">{seg.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CategoryBreakdown({ categories }: { categories: HumanCalibrationData['categoryAccuracy'] }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
      <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
        Accuracy by Category
      </h3>
      <div className="space-y-3">
        {categories
          .sort((a, b) => b.accuracy - a.accuracy)
          .map((cat) => {
            const pct = Math.round(cat.accuracy * 100)
            const isHigh = pct >= 92
            const isMid = pct >= 85 && pct < 92

            return (
              <div key={cat.category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300 capitalize">
                    {cat.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400 tabular-nums">
                      {cat.reviewCount} reviews
                    </span>
                    <span className={`text-xs font-bold tabular-nums ${
                      isHigh
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : isMid
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-red-600 dark:text-red-400'
                    }`}>
                      {pct}%
                    </span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isHigh
                        ? 'bg-emerald-500 dark:bg-emerald-400'
                        : isMid
                          ? 'bg-amber-500 dark:bg-amber-400'
                          : 'bg-red-500 dark:bg-red-400'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
      </div>
    </div>
  )
}

export function HumanCalibrationTab({ data }: HumanCalibrationTabProps) {
  return (
    <div className="space-y-4">
      {/* Summary row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Overall Human Accuracy
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {Math.round(data.overallAccuracy * 100)}%
            </span>
            <span className="text-xs text-slate-400">
              across {data.totalReviews} reviews
            </span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 dark:bg-emerald-400"
              style={{ width: `${data.overallAccuracy * 100}%` }}
            />
          </div>
        </div>
        <BiasDistribution distribution={data.biasDistribution} />
      </div>

      <CategoryBreakdown categories={data.categoryAccuracy} />
    </div>
  )
}
