import type { OrgInsights } from '@/../product/sections/calibration-dashboard/types'
import { TrendingUp, TrendingDown, Minus, AlertTriangle, BarChart3 } from 'lucide-react'

interface OrgInsightsTabProps {
  data: OrgInsights
}

function TrendIcon({ trend }: { trend: string }) {
  if (trend === 'improving') return <TrendingUp className="w-3 h-3 text-emerald-500" strokeWidth={2} />
  if (trend === 'declining') return <TrendingDown className="w-3 h-3 text-red-500" strokeWidth={2} />
  return <Minus className="w-3 h-3 text-slate-400" strokeWidth={2} />
}

export function OrgInsightsTab({ data }: OrgInsightsTabProps) {
  return (
    <div className="space-y-4">
      {/* Top summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Ravn-wide Accuracy
          </h3>
          <div className="text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {Math.round(data.orgAccuracy * 100)}%
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {data.totalProjectsCalibrated} projects calibrated
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Risk Materialization
          </h3>
          <div className="text-3xl font-bold tabular-nums text-amber-600 dark:text-amber-400">
            {Math.round(data.riskMaterializationRate * 100)}%
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            of flagged risks occurred
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Miss Patterns
          </h3>
          <div className="text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {data.missPatterns.length}
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            recurring estimation misses
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Common Miss Patterns */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" strokeWidth={1.5} />
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Common Miss Patterns
            </h3>
          </div>
          <div className="space-y-3">
            {data.missPatterns
              .sort((a, b) => b.multiplier - a.multiplier)
              .map((mp) => (
                <div
                  key={mp.id}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50"
                >
                  <div className="w-12 h-12 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold tabular-nums text-red-600 dark:text-red-400">
                      {mp.multiplier}x
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {mp.pattern}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 capitalize">
                        {mp.category}
                      </span>
                      <span className="text-[10px] text-slate-400 tabular-nums">
                        {mp.occurrences} occurrences
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Category Benchmarks */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-3.5 h-3.5 text-indigo-500" strokeWidth={1.5} />
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Category Benchmarks
            </h3>
          </div>

          {/* Table header */}
          <div className="grid grid-cols-[1fr,auto,auto,auto] gap-2 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800">
            <span>Category</span>
            <span className="text-right">Multiplier</span>
            <span className="text-right">Projects</span>
            <span className="text-right">Trend</span>
          </div>

          <div className="divide-y divide-slate-50 dark:divide-slate-800/50">
            {data.categoryBenchmarks
              .sort((a, b) => b.avgMultiplier - a.avgMultiplier)
              .map((bench) => {
                const isOver = bench.avgMultiplier > 1.05
                const isUnder = bench.avgMultiplier < 0.95
                const isOnTarget = !isOver && !isUnder

                return (
                  <div
                    key={bench.category}
                    className="grid grid-cols-[1fr,auto,auto,auto] gap-2 items-center px-3 py-2.5"
                  >
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {bench.category}
                    </span>
                    <span className={`text-xs font-bold tabular-nums text-right ${
                      isOver
                        ? 'text-red-600 dark:text-red-400'
                        : isUnder
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-600 dark:text-slate-300'
                    }`}>
                      {bench.avgMultiplier}x
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums text-right">
                      {bench.projectCount}
                    </span>
                    <span className="flex justify-end">
                      <TrendIcon trend={bench.trend} />
                    </span>
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    </div>
  )
}
