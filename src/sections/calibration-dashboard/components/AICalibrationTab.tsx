import type { AICalibrationData } from '@/../product/sections/calibration-dashboard/types'
import { TrendingDown, TrendingUp, ArrowDown, ArrowUp } from 'lucide-react'

interface AICalibrationTabProps {
  data: AICalibrationData
}

function AccuracyChart({ dataPoints }: { dataPoints: AICalibrationData['accuracyOverTime'] }) {
  const max = Math.max(...dataPoints.map((d) => d.accuracy))
  const min = Math.min(...dataPoints.map((d) => d.accuracy))
  const range = max - min || 0.1

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
      <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
        AI Accuracy Over Time
      </h3>
      <div className="relative h-44">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-6 w-10 flex flex-col justify-between text-right pr-2">
          <span className="text-[9px] font-mono text-slate-400 tabular-nums">{Math.round(max * 100)}%</span>
          <span className="text-[9px] font-mono text-slate-400 tabular-nums">{Math.round(((max + min) / 2) * 100)}%</span>
          <span className="text-[9px] font-mono text-slate-400 tabular-nums">{Math.round(min * 100)}%</span>
        </div>

        {/* Chart area */}
        <div className="ml-10 h-full flex items-end gap-1.5 pb-6">
          {dataPoints.map((point, i) => {
            const height = ((point.accuracy - min) / range) * 100
            const isLast = i === dataPoints.length - 1
            const monthLabel = new Date(point.month + '-01').toLocaleDateString('en-US', { month: 'short' })

            return (
              <div key={point.month} className="flex-1 flex flex-col items-center gap-1 group relative">
                {/* Tooltip */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                  <div className="px-2 py-1 rounded-md bg-slate-900 dark:bg-slate-700 text-white text-[10px] font-mono tabular-nums whitespace-nowrap shadow-lg">
                    {Math.round(point.accuracy * 100)}% · {point.estimateCount} est
                  </div>
                </div>

                {/* Bar */}
                <div className="w-full flex justify-center" style={{ height: '138px' }}>
                  <div className="w-full flex items-end h-full">
                    <div
                      className={`w-full rounded-t-md transition-colors ${
                        isLast
                          ? 'bg-indigo-500 dark:bg-indigo-400'
                          : 'bg-indigo-200 dark:bg-indigo-900/60 group-hover:bg-indigo-300 dark:group-hover:bg-indigo-800/60'
                      }`}
                      style={{ height: `${Math.max(height, 8)}%` }}
                    />
                  </div>
                </div>

                {/* X-axis label */}
                <span className="text-[9px] text-slate-400 font-mono">{monthLabel}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function AdjustmentRateChart({ data }: { data: AICalibrationData['adjustmentRateByCategory'] }) {
  const maxRate = Math.max(...data.map((d) => d.adjustmentRate))

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
      <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
        Adjustment Rate by Category
      </h3>
      <div className="space-y-3">
        {data
          .sort((a, b) => b.adjustmentRate - a.adjustmentRate)
          .map((item) => (
            <div key={item.category} className="group">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 capitalize">
                  {item.category}
                </span>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono tabular-nums ${
                    item.avgDelta < 0
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}>
                    {item.avgDelta > 0 ? '+' : ''}{Math.round(item.avgDelta * 100)}%
                  </span>
                  <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums w-10 text-right">
                    {Math.round(item.adjustmentRate * 100)}%
                  </span>
                </div>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-500 dark:bg-indigo-400 transition-all duration-500"
                  style={{ width: `${(item.adjustmentRate / maxRate) * 100}%` }}
                />
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}

function AdjustmentPatterns({ patterns }: { patterns: AICalibrationData['topAdjustmentPatterns'] }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
      <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
        Top Adjustment Patterns
      </h3>
      <div className="space-y-3">
        {patterns.map((pattern) => (
          <div
            key={pattern.id}
            className="flex items-start gap-3 px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50"
          >
            <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
              pattern.direction === 'under'
                ? 'bg-red-100 dark:bg-red-950/40'
                : 'bg-emerald-100 dark:bg-emerald-950/40'
            }`}>
              {pattern.direction === 'under' ? (
                <ArrowDown className="w-3 h-3 text-red-600 dark:text-red-400" strokeWidth={2} />
              ) : (
                <ArrowUp className="w-3 h-3 text-emerald-600 dark:text-emerald-400" strokeWidth={2} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {pattern.pattern}
              </p>
              <div className="flex items-center gap-3 mt-1.5">
                <span className="inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 capitalize">
                  {pattern.category}
                </span>
                <span className={`text-[10px] font-bold tabular-nums ${
                  pattern.direction === 'under'
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}>
                  {pattern.avgMultiplier}x
                </span>
                <span className="text-[10px] text-slate-400 tabular-nums">
                  {pattern.frequency} occurrences
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AICalibrationTab({ data }: AICalibrationTabProps) {
  return (
    <div className="space-y-4">
      <AccuracyChart dataPoints={data.accuracyOverTime} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AdjustmentRateChart data={data.adjustmentRateByCategory} />
        <AdjustmentPatterns patterns={data.topAdjustmentPatterns} />
      </div>
    </div>
  )
}
