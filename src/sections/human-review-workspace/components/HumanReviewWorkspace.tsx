import { useState } from 'react'
import type { HumanReviewWorkspaceProps } from '@/../product/sections/human-review-workspace/types'
import { ReviewProgressBar } from './ReviewProgressBar'
import { FeatureReviewCard } from './FeatureReviewCard'
import { ArrowLeft, Save, CheckCircle2, AlertTriangle, Users, MessageSquare, Shield, X } from 'lucide-react'

export function HumanReviewWorkspace({
  estimate,
  features,
  risks,
  teamRecommendation,
  currentFeatureIndex,
  reviewedCount,
  onAcceptFeature,
  onAdjustFeature,
  onSplitFeature,
  onRemoveFeature,
  onNavigateFeature,
  onNextFeature,
  onPrevFeature,
  onEditRisk,
  onAddRisk,
  onRemoveRisk,
  onEditTeam,
  onSetConfidence,
  onUpdateNotes,
  onSaveProgress,
  onFinalize,
  onBack,
}: HumanReviewWorkspaceProps) {
  const [showFinalizeModal, setShowFinalizeModal] = useState(false)
  const currentFeature = features[currentFeatureIndex]
  const allReviewed = reviewedCount >= features.length
  const totalAiLikely = features.reduce((s, f) => s + f.aiHoursLikely, 0)
  const totalHumanLikely = features.reduce((s, f) => {
    if (f.reviewAction === 'remove') return s
    if (f.reviewAction === 'split' && f.splitInto) return s + f.splitInto.reduce((ss, sf) => ss + sf.humanHoursLikely, 0)
    if (f.humanHoursLikely !== null) return s + f.humanHoursLikely
    return s + f.aiHoursLikely
  }, 0)
  const hoursDelta = totalHumanLikely - totalAiLikely

  return (
    <div className="h-full flex flex-col bg-white dark:bg-slate-950" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Sticky header */}
      <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 z-10">
        <div className="px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBack}
              className="p-1.5 -ml-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {estimate.title}
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 shrink-0">
                  In Review
                </span>
              </div>
              {estimate.clientName && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{estimate.clientName}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-400 dark:text-slate-500">
              by {estimate.reviewerName}
            </span>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-5 py-6 space-y-6">
          {/* Progress */}
          <ReviewProgressBar
            features={features}
            currentIndex={currentFeatureIndex}
            reviewedCount={reviewedCount}
            onNavigateFeature={onNavigateFeature}
          />

          {/* Current feature review */}
          {currentFeature && (
            <FeatureReviewCard
              feature={currentFeature}
              featureIndex={currentFeatureIndex}
              totalFeatures={features.length}
              allFeatures={features}
              onAccept={() => onAcceptFeature?.(currentFeature.id)}
              onAdjust={(adj) => onAdjustFeature?.(currentFeature.id, adj)}
              onSplit={(splits, reasoning) => onSplitFeature?.(currentFeature.id, splits, reasoning)}
              onRemove={(reasoning) => onRemoveFeature?.(currentFeature.id, reasoning)}
              onPrev={onPrevFeature}
              onNext={onNextFeature}
            />
          )}

          {/* Estimate-level review section (shows after feature review) */}
          {allReviewed && (
            <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" strokeWidth={1.5} />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">All Features Reviewed</h2>
              </div>

              {/* Delta summary */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 p-5">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Review Summary</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase">AI Total (Likely)</span>
                    <p className="text-lg font-semibold font-mono text-slate-900 dark:text-slate-100 mt-0.5">{totalAiLikely}h</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase">Your Total (Likely)</span>
                    <p className="text-lg font-semibold font-mono text-indigo-600 dark:text-indigo-400 mt-0.5">{totalHumanLikely}h</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase">Delta</span>
                    <p className={`text-lg font-semibold font-mono mt-0.5 ${hoursDelta > 0 ? 'text-amber-600 dark:text-amber-400' : hoursDelta < 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'}`}>
                      {hoursDelta > 0 ? '+' : ''}{hoursDelta}h
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase">Actions Taken</span>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {(() => {
                        const actions = features.reduce((acc, f) => {
                          if (f.reviewAction) acc[f.reviewAction] = (acc[f.reviewAction] || 0) + 1
                          return acc
                        }, {} as Record<string, number>)
                        return Object.entries(actions).map(([action, count]) => (
                          <span key={action} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 capitalize">
                            {action} ×{count}
                          </span>
                        ))
                      })()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Risks section */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" strokeWidth={1.5} />
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Risks ({risks.length})</h3>
                  </div>
                  <button
                    onClick={onAddRisk}
                    className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition-colors"
                  >
                    + Add Risk
                  </button>
                </div>
                <div className="space-y-2">
                  {risks.map(risk => (
                    <div key={risk.id} className={`p-3 rounded-lg text-sm ${risk.isModified ? 'bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-800/30' : 'bg-slate-50 dark:bg-slate-800/40'}`}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 capitalize">{risk.category}</span>
                          <p className="text-slate-700 dark:text-slate-300 mt-0.5">{risk.description}</p>
                          {risk.humanNotes && (
                            <p className="text-xs text-amber-600 dark:text-amber-400 mt-1 italic">{risk.humanNotes}</p>
                          )}
                        </div>
                        <button
                          onClick={() => onRemoveRisk?.(risk.id)}
                          className="text-xs text-slate-400 hover:text-red-500 transition-colors shrink-0"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Team section */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-500" strokeWidth={1.5} />
                  <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Team Recommendation</h3>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/40">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-2xl font-semibold font-mono text-slate-900 dark:text-slate-100">{teamRecommendation.aiTeamSize}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">engineers</span>
                    <div className="flex gap-2 ml-auto">
                      {Object.entries(teamRecommendation.aiRoleMix).map(([role, count]) => (
                        <span key={role} className="text-xs text-slate-500 dark:text-slate-400 capitalize">{role} ×{count}</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{teamRecommendation.aiReasoning}</p>
                </div>
                <button
                  onClick={() => onEditTeam?.({})}
                  className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition-colors"
                >
                  Edit recommendation
                </button>
              </div>

              {/* Confidence + notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-indigo-500" strokeWidth={1.5} />
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Overall Confidence</h3>
                  </div>
                  <div className="flex gap-2">
                    {(['high', 'medium', 'low'] as const).map(level => (
                      <button
                        key={level}
                        onClick={() => onSetConfidence?.(level)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                          estimate.overallConfidence === level
                            ? level === 'high' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 ring-2 ring-emerald-500/30'
                              : level === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 ring-2 ring-amber-500/30'
                              : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400 ring-2 ring-red-500/30'
                            : 'border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-indigo-500" strokeWidth={1.5} />
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Context Notes</h3>
                  </div>
                  <textarea
                    value={estimate.contextNotes}
                    onChange={e => onUpdateNotes?.(e.target.value)}
                    placeholder="Add any additional context or notes about this estimate..."
                    rows={3}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Bottom spacer */}
          <div className="h-16" />
        </div>
      </div>

      {/* Bottom action bar */}
      <div className="shrink-0 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-5 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="text-xs text-slate-400 dark:text-slate-500">
            {hoursDelta !== 0 && (
              <span className={hoursDelta > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}>
                {hoursDelta > 0 ? '+' : ''}{hoursDelta}h vs AI estimate
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onSaveProgress}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Save className="w-3.5 h-3.5" strokeWidth={1.5} />
              Save Progress
            </button>
            <button
              onClick={() => setShowFinalizeModal(true)}
              disabled={!allReviewed}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} />
              Finalize
            </button>
          </div>
        </div>
      </div>

      {/* Finalize confirmation modal */}
      {showFinalizeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFinalizeModal(false)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl max-w-md w-full mx-4 p-6">
            <button
              onClick={() => setShowFinalizeModal(false)}
              className="absolute top-4 right-4 p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Finalize Estimate
              </h3>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
              This will lock the estimate and record all your changes. Once finalized, the estimate cannot be edited.
            </p>

            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-3 mb-5">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase">AI Total</span>
                  <p className="text-sm font-semibold font-mono text-slate-900 dark:text-slate-100">{totalAiLikely}h</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase">Your Total</span>
                  <p className="text-sm font-semibold font-mono text-indigo-600 dark:text-indigo-400">{totalHumanLikely}h</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase">Delta</span>
                  <p className={`text-sm font-semibold font-mono ${hoursDelta > 0 ? 'text-amber-600 dark:text-amber-400' : hoursDelta < 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'}`}>
                    {hoursDelta > 0 ? '+' : ''}{hoursDelta}h
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowFinalizeModal(false)}
                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowFinalizeModal(false)
                  onFinalize?.()
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} />
                Confirm & Finalize
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
