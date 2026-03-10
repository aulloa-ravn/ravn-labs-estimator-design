import type {
  OutputFeature,
  RemovedFeature,
  OutputRisk,
  OutputTeamRecommendation,
  OutputComparable,
  Complexity,
  Confidence,
  FinalizedEstimate,
} from '@/../product/sections/estimate-output/types'
import { AlertTriangle, Users, GitCompareArrows, TrendingUp, Pencil, Trash2, Plus, MessageSquare } from 'lucide-react'

interface InternalViewProps {
  estimate: FinalizedEstimate
  features: OutputFeature[]
  removedFeatures: RemovedFeature[]
  risks: OutputRisk[]
  teamRecommendation: OutputTeamRecommendation
  comparableProjects: OutputComparable[]
}

const complexityBadge: Record<Complexity, { label: string; classes: string }> = {
  simple: { label: 'Simple', classes: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' },
  moderate: { label: 'Moderate', classes: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400' },
  complex: { label: 'Complex', classes: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400' },
  very_complex: { label: 'Very Complex', classes: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400' },
}

const confidenceDot: Record<Confidence, string> = {
  high: 'bg-emerald-400',
  medium: 'bg-amber-400',
  low: 'bg-red-400',
}

const roleColors: Record<string, string> = {
  frontend: 'bg-sky-500',
  backend: 'bg-violet-500',
  fullstack: 'bg-indigo-500',
  devops: 'bg-teal-500',
}

export function InternalView({ estimate, features, removedFeatures, risks, teamRecommendation, comparableProjects }: InternalViewProps) {
  const adjustedCount = features.filter(f => f.wasAdjusted).length

  return (
    <div className="space-y-8">
      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Hours (Likely)</span>
          <p className="text-2xl font-semibold font-mono text-slate-900 dark:text-slate-100 mt-1">{estimate.totalHoursLikely.toLocaleString()}</p>
          <p className="text-xs text-slate-400 font-mono mt-0.5">{estimate.totalHoursLow.toLocaleString()} – {estimate.totalHoursHigh.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Confidence</span>
          <div className="flex items-center gap-2 mt-2">
            <div className={`w-3 h-3 rounded-full ${confidenceDot[estimate.overallConfidence]}`} />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">{estimate.overallConfidence}</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Features</span>
          <p className="text-2xl font-semibold font-mono text-slate-900 dark:text-slate-100 mt-1">{features.length}</p>
          <p className="text-xs text-slate-400 mt-0.5">{removedFeatures.length} removed</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Adjustments</span>
          <p className="text-2xl font-semibold font-mono text-amber-600 dark:text-amber-400 mt-1">{adjustedCount}</p>
          <p className="text-xs text-slate-400 mt-0.5">features modified</p>
        </div>
      </div>

      {/* Context notes */}
      {estimate.contextNotes && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 p-4">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Reviewer Notes</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">{estimate.contextNotes}</p>
        </div>
      )}

      {/* Feature breakdown */}
      <section>
        <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Feature Breakdown</h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
          <div className="hidden lg:grid grid-cols-[1fr_90px_130px_130px_60px] gap-2 px-5 py-3 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Feature</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Complexity</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider text-right">AI Hours (L/M/H)</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider text-right">Final Hours (L/M/H)</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider text-center">Delta</span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {features.map(feature => {
              const badge = complexityBadge[feature.finalComplexity]
              const delta = feature.aiHoursLikely !== null ? feature.finalHoursLikely - feature.aiHoursLikely : null

              return (
                <div key={feature.id} className="px-5 py-3">
                  {/* Desktop */}
                  <div className="hidden lg:grid grid-cols-[1fr_90px_130px_130px_60px] gap-2 items-center">
                    <div className="flex items-center gap-2 min-w-0">
                      {feature.wasAdjusted && <Pencil className="w-3 h-3 text-amber-500 shrink-0" strokeWidth={2} />}
                      {!feature.wasAdjusted && feature.aiHoursLikely === null && <Plus className="w-3 h-3 text-cyan-500 shrink-0" strokeWidth={2} />}
                      <span className="text-sm text-slate-900 dark:text-slate-100 truncate">{feature.name}</span>
                    </div>
                    <span className={`inline-flex text-[10px] font-medium px-2 py-0.5 rounded w-fit ${badge.classes}`}>{badge.label}</span>
                    <span className="text-right font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                      {feature.aiHoursLow !== null ? `${feature.aiHoursLow} / ${feature.aiHoursLikely} / ${feature.aiHoursHigh}` : '—'}
                    </span>
                    <span className="text-right font-mono text-xs text-slate-700 dark:text-slate-300 tabular-nums">
                      {feature.finalHoursLow} / {feature.finalHoursLikely} / {feature.finalHoursHigh}
                    </span>
                    <span className={`text-center font-mono text-xs tabular-nums ${
                      delta === null ? 'text-cyan-500' : delta > 0 ? 'text-amber-500' : delta < 0 ? 'text-emerald-500' : 'text-slate-400'
                    }`}>
                      {delta === null ? 'new' : delta > 0 ? `+${delta}` : delta === 0 ? '—' : `${delta}`}
                    </span>
                  </div>

                  {/* Mobile */}
                  <div className="lg:hidden space-y-1">
                    <div className="flex items-center gap-2">
                      {feature.wasAdjusted && <Pencil className="w-3 h-3 text-amber-500 shrink-0" strokeWidth={2} />}
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{feature.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className={`inline-flex font-medium px-2 py-0.5 rounded ${badge.classes}`}>{badge.label}</span>
                      <span className="font-mono text-slate-600 dark:text-slate-400">
                        {feature.finalHoursLow}/{feature.finalHoursLikely}/{feature.finalHoursHigh}h
                      </span>
                    </div>
                  </div>

                  {/* Adjustment reasoning */}
                  {feature.wasAdjusted && feature.adjustmentReasoning && (
                    <p className="mt-2 text-xs text-amber-600 dark:text-amber-400 italic pl-5 lg:pl-0">
                      {feature.adjustmentReasoning}
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          {/* Removed features */}
          {removedFeatures.length > 0 && (
            <div className="border-t border-slate-200 dark:border-slate-800">
              <div className="px-5 py-2 bg-red-50/30 dark:bg-red-950/10">
                <span className="text-[10px] text-red-500 dark:text-red-400 uppercase tracking-wider font-semibold">Removed ({removedFeatures.length})</span>
              </div>
              {removedFeatures.map(rf => (
                <div key={rf.id} className="px-5 py-2.5 flex items-start gap-2">
                  <Trash2 className="w-3 h-3 text-red-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <span className="text-sm text-slate-500 dark:text-slate-400 line-through">{rf.name}</span>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{rf.reasoning}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Totals */}
          <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 px-5 py-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">Total</span>
              <span className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {estimate.totalHoursLow.toLocaleString()} / {estimate.totalHoursLikely.toLocaleString()} / {estimate.totalHoursHigh.toLocaleString()} hrs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Risk assessment */}
      <section>
        <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Risk Assessment</h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 divide-y divide-slate-100 dark:divide-slate-800/60 overflow-hidden">
          {risks.map(risk => (
            <div key={risk.id} className="px-5 py-4">
              <div className="flex items-center gap-2 mb-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" strokeWidth={1.5} />
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 capitalize">{risk.category}</span>
                <span className="ml-auto text-[10px] text-slate-400 capitalize">L: {risk.likelihood} · I: {risk.impact}</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">{risk.description}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">{risk.mitigation}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team recommendation */}
      <section>
        <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Team Recommendation</h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
          <div className="flex items-center gap-5 mb-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
              <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-2xl font-semibold font-mono text-slate-900 dark:text-slate-100">{teamRecommendation.teamSize}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 ml-1.5">engineers</span>
            </div>
            <div className="flex items-center gap-3 ml-auto">
              {Object.entries(teamRecommendation.roleMix).map(([role, count]) => (
                <div key={role} className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${roleColors[role] || 'bg-slate-400'}`} />
                  <span className="text-xs text-slate-600 dark:text-slate-400 capitalize">{role} ×{count}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <p>{teamRecommendation.seniorityNotes}</p>
            <p>{teamRecommendation.specialistNeeds}</p>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 italic">{teamRecommendation.reasoning}</p>
        </div>
      </section>

      {/* Comparable projects */}
      {comparableProjects.length > 0 && (
        <section>
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Comparable Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {comparableProjects.map(proj => {
              const ratio = proj.actualHours / proj.estimatedHours
              const overUnder = ratio > 1
                ? `${Math.round((ratio - 1) * 100)}% under-estimated`
                : `${Math.round((1 - ratio) * 100)}% over-estimated`

              return (
                <div key={proj.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{proj.projectName}</span>
                    <div className="flex items-center gap-1">
                      <GitCompareArrows className="w-3.5 h-3.5 text-indigo-500" strokeWidth={1.5} />
                      <span className="text-sm font-mono font-semibold text-indigo-600 dark:text-indigo-400">{Math.round(proj.similarityScore * 100)}%</span>
                    </div>
                  </div>
                  <div className="flex gap-4 text-xs mb-2">
                    <span className="text-slate-500">Est: <span className="font-mono text-slate-700 dark:text-slate-300">{proj.estimatedHours}h</span></span>
                    <span className="text-slate-500">Actual: <span className="font-mono text-slate-700 dark:text-slate-300">{proj.actualHours}h</span></span>
                    <span className={`font-medium flex items-center gap-1 ${ratio > 1 ? 'text-amber-500' : 'text-emerald-500'}`}>
                      <TrendingUp className="w-3 h-3" strokeWidth={1.5} />
                      {overUnder}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{proj.keyLearning}</p>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
