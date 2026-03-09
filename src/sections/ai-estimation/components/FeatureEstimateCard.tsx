import { Clock, ChevronDown, ChevronRight } from 'lucide-react'
import type { EstimateFeature, ConfidenceLevel, ComplexityLevel } from '@/../product/sections/ai-estimation/types'

interface FeatureEstimateCardProps {
  feature: EstimateFeature
  index: number
  expanded: boolean
  onToggle: () => void
}

const confidenceColors: Record<ConfidenceLevel, string> = {
  high: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
  medium: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400',
  low: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400',
}

const complexityColors: Record<ComplexityLevel, string> = {
  high: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-400',
  medium: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-400',
  low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
}

export function FeatureEstimateCard({ feature, index, expanded, onToggle }: FeatureEstimateCardProps) {
  const isOutOfScope = feature.hoursMin === 0 && feature.hoursMax === 0

  return (
    <div className={`rounded-xl border bg-white transition-colors dark:bg-slate-900 ${isOutOfScope ? 'border-slate-200/60 opacity-60 dark:border-slate-800/60' : 'border-slate-200 dark:border-slate-800'}`}>
      <button
        onClick={onToggle}
        className="flex w-full items-start gap-3 p-4 text-left"
      >
        <span
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${isOutOfScope ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400'}`}
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {index}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{feature.name}</h4>
            {isOutOfScope && (
              <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-500">
                Out of scope
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{feature.description}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {!isOutOfScope && (
            <div className="flex items-center gap-1.5 text-right">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {feature.hoursMin}–{feature.hoursMax}
              </span>
              <span className="text-[10px] text-slate-400">hrs</span>
            </div>
          )}
          {expanded ? (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronRight className="h-4 w-4 text-slate-400" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="border-t border-slate-100 px-4 pb-4 pt-3 dark:border-slate-800">
          <div className="ml-9 space-y-3">
            {!isOutOfScope && (
              <div className="flex flex-wrap gap-2">
                <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${confidenceColors[feature.confidence]}`}>
                  {feature.confidence} confidence
                </span>
                <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${complexityColors[feature.complexity]}`}>
                  {feature.complexity} complexity
                </span>
              </div>
            )}
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">AI Rationale</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{feature.rationale}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
