import type { OrgInsightsData, TrendDirection } from '@/../product/sections/calibration-dashboard/types'
import { MiniLineChart } from './MiniLineChart'

interface OrgInsightsTabProps {
  data: OrgInsightsData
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

function TrendLabel({ trend }: { trend: TrendDirection }) {
  const config: Record<TrendDirection, { label: string; color: string }> = {
    improving: { label: 'Improving', color: 'text-emerald-600 dark:text-emerald-400' },
    stable: { label: 'Stable', color: 'text-slate-500 dark:text-slate-400' },
    declining: { label: 'Declining', color: 'text-red-600 dark:text-red-400' },
    'insufficient data': { label: 'Insufficient data', color: 'text-slate-400 dark:text-slate-500' },
  }
  const c = config[trend]
  return <span className={`text-xs font-medium ${c.color}`}>{c.label}</span>
}

export function OrgInsightsTab({ data }: OrgInsightsTabProps) {
  return (
    <div className="space-y-5">
      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Ravn-Wide Accuracy</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{data.overallAccuracy}%</span>
            <TrendBadge current={data.overallAccuracy} previous={data.previousPeriodAccuracy} />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Estimates</p>
          <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{data.totalEstimates}</span>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Projects Completed</p>
          <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{data.totalProjectsCompleted}</span>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Risk Materialization</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">{data.riskMaterialization.materializationRate}%</span>
            <span className="text-xs text-slate-400 dark:text-slate-500">{data.riskMaterialization.risksMaterialized}/{data.riskMaterialization.totalRisksIdentified} risks</span>
          </div>
        </div>
      </div>

      {/* Accuracy Trend */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">Organization Accuracy Trend</h3>
        <MiniLineChart data={data.accuracyTrend} height={200} color="indigo" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Common Miss Patterns */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">Common Miss Patterns</h3>
          <div className="space-y-3">
            {data.commonMissPatterns.map((miss, i) => (
              <div key={miss.id} className="flex items-start gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{miss.pattern}</p>
                    <span className="text-xs font-bold text-red-600 dark:text-red-400 tabular-nums">{miss.avgOverrun}x</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{miss.description}</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-red-400 dark:bg-red-500 transition-all"
                        style={{ width: `${miss.frequency}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400 dark:text-slate-500 tabular-nums shrink-0">{miss.frequency}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Materialization by Category */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">Risk Materialization by Category</h3>
            <div className="space-y-3">
              {data.riskMaterialization.byCategory.map((cat) => (
                <div key={cat.category} className="flex items-center gap-3">
                  <span className="w-24 text-sm text-slate-600 dark:text-slate-400 capitalize truncate">{cat.category}</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        cat.rate > 50 ? 'bg-red-400 dark:bg-red-500' : cat.rate > 25 ? 'bg-amber-400 dark:bg-amber-500' : 'bg-emerald-400 dark:bg-emerald-500'
                      }`}
                      style={{ width: `${cat.rate}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums w-10 text-right">{cat.rate}%</span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 tabular-nums w-12 text-right">{cat.materialized}/{cat.identified}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category Benchmarks */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Category Benchmarks</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/80">
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Category</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Projects</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Avg. Accuracy</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Multiplier</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {data.categoryBenchmarks.map((bench) => {
                const multiplierColor =
                  bench.avgMultiplier <= 1.1
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : bench.avgMultiplier <= 1.25
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-red-600 dark:text-red-400'
                return (
                  <tr key={bench.category} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-3 text-slate-900 dark:text-slate-100 font-medium">{bench.category}</td>
                    <td className="px-5 py-3 text-slate-600 dark:text-slate-400 tabular-nums">{bench.projectCount}</td>
                    <td className="px-5 py-3 tabular-nums">
                      <span className={`font-semibold ${
                        bench.avgAccuracy >= 90
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : bench.avgAccuracy >= 85
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                      }`}>
                        {bench.avgAccuracy}%
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`font-bold tabular-nums ${multiplierColor}`}>
                        {bench.avgMultiplier}x
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <TrendLabel trend={bench.trend} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
