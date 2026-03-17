import { useState } from 'react'
import type { EstimateFeature, Complexity, Confidence, FeatureCategory } from '@/../product/sections/ai-estimation-engine/types'
import { ChevronRight, Link2 } from 'lucide-react'

interface FeatureTableProps {
  features: EstimateFeature[]
  onExpandFeature?: (featureId: string) => void
}

const complexityBadge: Record<Complexity, { label: string; classes: string }> = {
  simple: { label: 'Simple', classes: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' },
  moderate: { label: 'Moderate', classes: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400' },
  complex: { label: 'Complex', classes: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400' },
  very_complex: { label: 'Very Complex', classes: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400' },
}

const confidenceIndicator: Record<Confidence, { label: string; icon: React.ReactNode }> = {
  high: {
    label: 'High',
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="5.5" className="fill-emerald-500 dark:fill-emerald-400" />
      </svg>
    ),
  },
  medium: {
    label: 'Medium',
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="5.5" className="stroke-amber-500 dark:stroke-amber-400" strokeWidth="1.5" fill="none" />
        <path d="M7 1.5A5.5 5.5 0 0 1 12.5 7H7V1.5Z" className="fill-amber-500 dark:fill-amber-400" />
        <path d="M7 7v5.5A5.5 5.5 0 0 1 1.5 7H7Z" className="fill-amber-500 dark:fill-amber-400" />
      </svg>
    ),
  },
  low: {
    label: 'Low',
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="5.5" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
}

const categoryTag: Record<FeatureCategory, string> = {
  core: 'text-indigo-600 dark:text-indigo-400',
  supporting: 'text-slate-500 dark:text-slate-400',
  infrastructure: 'text-cyan-600 dark:text-cyan-400',
}

export function FeatureTable({ features, onExpandFeature }: FeatureTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    const next = expandedId === id ? null : id
    setExpandedId(next)
    if (next) onExpandFeature?.(id)
  }

  const totalLow = features.reduce((sum, f) => sum + f.hoursLow, 0)
  const totalLikely = features.reduce((sum, f) => sum + f.hoursLikely, 0)
  const totalHigh = features.reduce((sum, f) => sum + f.hoursHigh, 0)

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
      {/* Table header */}
      <div className="hidden md:grid grid-cols-[1fr_100px_160px_70px] gap-2 px-5 py-3 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Feature</span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Complexity</span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide text-right">Hours (L / M / H)</span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide text-center">Conf.</span>
      </div>

      {/* Feature rows */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
        {features.map((feature) => {
          const isExpanded = expandedId === feature.id
          const badge = complexityBadge[feature.complexity]
          const conf = confidenceIndicator[feature.confidence]
          const catColor = categoryTag[feature.category]

          return (
            <div key={feature.id}>
              {/* Row */}
              <button
                onClick={() => toggleExpand(feature.id)}
                className="w-full text-left px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group"
              >
                {/* Desktop layout */}
                <div className="hidden md:grid grid-cols-[1fr_100px_160px_70px] gap-2 items-center">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ChevronRight
                      className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                      strokeWidth={2}
                    />
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {feature.name}
                    </span>
                    <span className={`text-[10px] uppercase tracking-wider font-medium ${catColor} shrink-0`}>
                      {feature.category}
                    </span>
                  </div>
                  <div>
                    <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded ${badge.classes}`}>
                      {badge.label}
                    </span>
                  </div>
                  <div className="text-right font-mono text-sm text-slate-700 dark:text-slate-300 tabular-nums">
                    {feature.hoursLow} / {feature.hoursLikely} / {feature.hoursHigh}
                  </div>
                  <div className="flex items-center justify-center gap-1.5">
                    {conf.icon}
                    <span className="text-xs text-slate-500 dark:text-slate-400">{conf.label}</span>
                  </div>
                </div>

                {/* Mobile layout */}
                <div className="md:hidden space-y-2">
                  <div className="flex items-start gap-2">
                    <ChevronRight
                      className={`w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                      strokeWidth={2}
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {feature.name}
                      </span>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded ${badge.classes}`}>
                          {badge.label}
                        </span>
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                          {feature.hoursLow}/{feature.hoursLikely}/{feature.hoursHigh}h
                        </span>
                        <span className="flex items-center gap-1">
                          {conf.icon}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* Expanded detail */}
              {isExpanded && (
                <div className="px-5 pb-4 pt-0 ml-6 md:ml-10 space-y-3 animate-in fade-in-0 duration-200">
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-3.5 space-y-2.5">
                    <div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Assumptions</span>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{feature.assumptions}</p>
                    </div>

                    {feature.dependencies.length > 0 && (
                      <div>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Dependencies</span>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {feature.dependencies.map((dep) => {
                            const depFeature = features.find(f => f.id === dep)
                            return (
                              <span
                                key={dep}
                                className="inline-flex items-center gap-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md px-2 py-1 text-slate-600 dark:text-slate-400"
                              >
                                <Link2 className="w-3 h-3" strokeWidth={1.5} />
                                {depFeature?.name || dep}
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Totals row */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 px-5 py-3">
        <div className="hidden md:grid grid-cols-[1fr_100px_160px_70px] gap-2 items-center">
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 pl-6">
            Total ({features.length} features)
          </span>
          <div />
          <div className="text-right font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
            {totalLow} / {totalLikely} / {totalHigh}
          </div>
          <div />
        </div>
        <div className="md:hidden flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Total ({features.length} features)
          </span>
          <span className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            {totalLow}/{totalLikely}/{totalHigh}h
          </span>
        </div>
      </div>
    </div>
  )
}
