import { useState } from 'react'
import type { HumanCalibrationData, Estimator, CategoryRating } from '@/../product/sections/calibration-dashboard/types'
import { MiniLineChart } from './MiniLineChart'

interface HumanCalibrationTabProps {
  data: HumanCalibrationData
  onSelectEstimator?: (estimatorId: string) => void
}

function BiasIndicator({ direction, magnitude }: { direction: string; magnitude: number }) {
  const config = {
    optimistic: { label: 'Optimistic', color: 'text-amber-600 dark:text-amber-400', icon: '↑', bg: 'bg-amber-50 dark:bg-amber-950/40' },
    pessimistic: { label: 'Pessimistic', color: 'text-indigo-600 dark:text-indigo-400', icon: '↓', bg: 'bg-indigo-50 dark:bg-indigo-950/40' },
    neutral: { label: 'Neutral', color: 'text-slate-600 dark:text-slate-400', icon: '→', bg: 'bg-slate-50 dark:bg-slate-800' },
  }
  const c = config[direction as keyof typeof config] || config.neutral
  return (
    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${c.color} ${c.bg}`}>
      <span>{c.icon}</span>
      {c.label} ({magnitude}%)
    </span>
  )
}

function RatingBadge({ rating }: { rating: CategoryRating }) {
  const styles: Record<CategoryRating, string> = {
    strong: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
    average: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
    weak: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400',
  }
  return (
    <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ${styles[rating]}`}>
      {rating}
    </span>
  )
}

function EstimatorCard({ estimator, isSelected, onClick }: { estimator: Estimator; isSelected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-xl border p-4 transition-all ${
        isSelected
          ? 'border-indigo-300 dark:border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 ring-1 ring-indigo-200 dark:ring-indigo-800'
          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-slate-300 dark:hover:border-slate-600'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-sm font-semibold text-indigo-700 dark:text-indigo-300">
          {estimator.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{estimator.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{estimator.estimatesReviewed} estimates reviewed</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">{estimator.overallAccuracy}%</p>
          <BiasIndicator direction={estimator.biasDirection} magnitude={estimator.biasMagnitude} />
        </div>
      </div>
    </button>
  )
}

export function HumanCalibrationTab({ data, onSelectEstimator }: HumanCalibrationTabProps) {
  const [selectedId, setSelectedId] = useState(data.estimators[0]?.id || '')
  const selected = data.estimators.find(e => e.id === selectedId)

  const handleSelect = (id: string) => {
    setSelectedId(id)
    onSelectEstimator?.(id)
  }

  return (
    <div className="space-y-5">
      {/* Estimator List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {data.estimators.map((estimator) => (
          <EstimatorCard
            key={estimator.id}
            estimator={estimator}
            isSelected={selectedId === estimator.id}
            onClick={() => handleSelect(estimator.id)}
          />
        ))}
      </div>

      {/* Selected Estimator Detail */}
      {selected && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Accuracy Trend */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {selected.name}&apos;s Accuracy Trend
              </h3>
              <span className="text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                {selected.accuracyTrend.length} months
              </span>
            </div>
            <MiniLineChart data={selected.accuracyTrend} height={180} color="indigo" />
          </div>

          {/* Category Strengths */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              Category Strengths
            </h3>
            <div className="space-y-3">
              {selected.categoryStrengths.map((cs) => (
                <div key={cs.category} className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-700 dark:text-slate-300 truncate">{cs.category}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{cs.accuracy}%</span>
                        <RatingBadge rating={cs.rating} />
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          cs.rating === 'strong'
                            ? 'bg-emerald-500'
                            : cs.rating === 'average'
                              ? 'bg-slate-400 dark:bg-slate-500'
                              : 'bg-red-400'
                        }`}
                        style={{ width: `${cs.accuracy}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
