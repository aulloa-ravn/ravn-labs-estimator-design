import type { ReviewFeature, ReviewAction } from '@/../product/sections/human-review-workspace/types'
import { Check, Pencil, Split, Merge, Plus, X } from 'lucide-react'

interface ReviewProgressBarProps {
  features: ReviewFeature[]
  currentIndex: number
  reviewedCount: number
  onNavigateFeature?: (index: number) => void
}

const actionIcons: Record<ReviewAction, typeof Check> = {
  accept: Check,
  adjust: Pencil,
  split: Split,
  merge: Merge,
  add: Plus,
  remove: X,
}

const actionColors: Record<ReviewAction, string> = {
  accept: 'bg-emerald-500',
  adjust: 'bg-amber-500',
  split: 'bg-violet-500',
  merge: 'bg-indigo-500',
  add: 'bg-cyan-500',
  remove: 'bg-red-500',
}

export function ReviewProgressBar({ features, currentIndex, reviewedCount, onNavigateFeature }: ReviewProgressBarProps) {
  const total = features.length
  const pct = total > 0 ? (reviewedCount / total) * 100 : 0

  return (
    <div className="space-y-3">
      {/* Progress text + bar */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
          {reviewedCount} of {total} reviewed
        </span>
        <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 dark:bg-indigo-400 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-xs font-mono text-slate-400 dark:text-slate-500 shrink-0">
          {Math.round(pct)}%
        </span>
      </div>

      {/* Feature dots */}
      <div className="flex gap-1 flex-wrap">
        {features.map((feature, i) => {
          const isCurrent = i === currentIndex
          const action = feature.reviewAction
          const Icon = action ? actionIcons[action] : null
          const bgColor = action ? actionColors[action] : 'bg-slate-200 dark:bg-slate-700'

          return (
            <button
              key={feature.id}
              onClick={() => onNavigateFeature?.(i)}
              title={feature.name}
              className={`relative w-7 h-7 rounded-md flex items-center justify-center transition-all ${bgColor} ${
                isCurrent
                  ? 'ring-2 ring-indigo-500 dark:ring-indigo-400 ring-offset-2 ring-offset-white dark:ring-offset-slate-950 scale-110'
                  : 'hover:scale-105'
              } ${!action && !isCurrent ? 'opacity-50' : ''}`}
            >
              {Icon ? (
                <Icon className="w-3 h-3 text-white" strokeWidth={2.5} />
              ) : (
                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">{i + 1}</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
