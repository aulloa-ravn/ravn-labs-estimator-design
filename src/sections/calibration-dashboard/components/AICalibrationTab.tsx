import type { AICalibrationData } from '@/../product/sections/calibration-dashboard/types'
import { MiniLineChart } from './MiniLineChart'

interface AICalibrationTabProps {
  data: AICalibrationData
}

function TrendBadge({ current, previous }: { current: number; previous: number }) {
  const diff = current - previous
  const isPositive = diff > 0
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d={isPositive ? 'M4.5 15.75l7.5-7.5 7.5 7.5' : 'M19.5 8.25l-7.5 7.5-7.5-7.5'} />
      </svg>
      {Math.abs(diff)}pts
    </span>
  )
}

export function AICalibrationTab({ data }: AICalibrationTabProps) {
  const totalAdjustments = data.adjustmentDirection.increased + data.adjustmentDirection.decreased + data.adjustmentDirection.unchanged
  const increasedPct = Math.round((data.adjustmentDirection.increased / totalAdjustments) * 100)
  const decreasedPct = Math.round((data.adjustmentDirection.decreased / totalAdjustments) * 100)
  const unchangedPct = 100 - increasedPct - decreasedPct

  return (
    <div className="space-y-5">
      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Current Accuracy</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{data.currentAccuracy}%</span>
            <TrendBadge current={data.currentAccuracy} previous={data.previousPeriodAccuracy} />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Adjustment Rate</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{data.adjustmentRate}%</span>
            <span className="text-xs text-slate-400 dark:text-slate-500">of estimates adjusted</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Avg. Adjustment</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{data.avgAdjustmentMagnitude}%</span>
            <span className="text-xs text-slate-400 dark:text-slate-500">magnitude</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Improvement</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">+{data.improvementTrend.ratePerQuarter}</span>
            <span className="text-xs text-slate-400 dark:text-slate-500">pts/quarter</span>
          </div>
        </div>
      </div>

      {/* Accuracy Trend Chart */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Accuracy Over Time</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{data.improvementTrend.description}</p>
          </div>
        </div>
        <MiniLineChart data={data.accuracyTrend} height={200} color="indigo" />
      </div>

      {/* Adjustment Direction Breakdown */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">Adjustment Direction</h3>
        <div className="flex items-center gap-1 h-6 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-red-400 dark:bg-red-500 rounded-l-full transition-all"
            style={{ width: `${increasedPct}%` }}
          />
          <div
            className="h-full bg-slate-200 dark:bg-slate-600 transition-all"
            style={{ width: `${unchangedPct}%` }}
          />
          <div
            className="h-full bg-emerald-400 dark:bg-emerald-500 rounded-r-full transition-all"
            style={{ width: `${decreasedPct}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 dark:bg-red-500" />
            <span className="text-slate-600 dark:text-slate-400">Increased ({increasedPct}%)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-600" />
            <span className="text-slate-600 dark:text-slate-400">Unchanged ({unchangedPct}%)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 dark:bg-emerald-500" />
            <span className="text-slate-600 dark:text-slate-400">Decreased ({decreasedPct}%)</span>
          </span>
        </div>
      </div>

      {/* Adjustment Patterns */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">Adjustment Patterns</h3>
        <div className="space-y-3">
          {data.adjustmentPatterns.map((pattern) => {
            const isUnder = pattern.direction === 'underestimates'
            return (
              <div key={pattern.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/80">
                <div className={`shrink-0 mt-0.5 rounded-md px-2 py-1 text-xs font-bold tabular-nums ${
                  isUnder
                    ? 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400'
                    : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                }`}>
                  {pattern.magnitude}x
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{pattern.pattern}</p>
                    <span className={`text-xs ${isUnder ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                      {isUnder ? 'underestimates' : 'overestimates'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{pattern.description}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 tabular-nums">{pattern.occurrences} occurrences</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
