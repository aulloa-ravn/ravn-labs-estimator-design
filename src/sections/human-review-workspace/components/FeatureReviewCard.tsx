import { useState } from 'react'
import type { ReviewFeature, ReviewAction, Complexity, FeatureCategory } from '@/../product/sections/human-review-workspace/types'
import { Check, Pencil, Scissors, Merge, Plus, Trash2, ChevronDown, ChevronUp, Link2, ArrowLeft, ArrowRight } from 'lucide-react'

interface FeatureReviewCardProps {
  feature: ReviewFeature
  featureIndex: number
  totalFeatures: number
  allFeatures: ReviewFeature[]
  onAccept?: () => void
  onAdjust?: (adjustments: {
    complexity?: Complexity
    hoursLow: number
    hoursLikely: number
    hoursHigh: number
    reasoning: string
  }) => void
  onSplit?: (splits: { name: string; description: string; category: FeatureCategory; humanComplexity: Complexity; humanHoursLow: number; humanHoursLikely: number; humanHoursHigh: number }[], reasoning: string) => void
  onRemove?: (reasoning: string) => void
  onPrev?: () => void
  onNext?: () => void
}

const complexityOptions: { value: Complexity; label: string; color: string }[] = [
  { value: 'simple', label: 'Simple', color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' },
  { value: 'moderate', label: 'Moderate', color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200 dark:border-amber-800' },
  { value: 'complex', label: 'Complex', color: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400 border-orange-200 dark:border-orange-800' },
  { value: 'very_complex', label: 'Very Complex', color: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400 border-red-200 dark:border-red-800' },
]

const confidenceBadge: Record<string, string> = {
  high: 'text-emerald-600 dark:text-emerald-400',
  medium: 'text-amber-600 dark:text-amber-400',
  low: 'text-red-600 dark:text-red-400',
}

const categoryColor: Record<FeatureCategory, string> = {
  core: 'text-indigo-600 dark:text-indigo-400',
  supporting: 'text-slate-500 dark:text-slate-400',
  infrastructure: 'text-cyan-600 dark:text-cyan-400',
}

type ActiveAction = 'adjust' | 'split' | 'remove' | null

export function FeatureReviewCard({
  feature,
  featureIndex,
  totalFeatures,
  allFeatures,
  onAccept,
  onAdjust,
  onSplit,
  onRemove,
  onPrev,
  onNext,
}: FeatureReviewCardProps) {
  const [activeAction, setActiveAction] = useState<ActiveAction>(null)
  const [showContext, setShowContext] = useState(false)

  // Adjust form state
  const [adjComplexity, setAdjComplexity] = useState<Complexity>(feature.aiComplexity)
  const [adjLow, setAdjLow] = useState(feature.aiHoursLow)
  const [adjLikely, setAdjLikely] = useState(feature.aiHoursLikely)
  const [adjHigh, setAdjHigh] = useState(feature.aiHoursHigh)
  const [adjReasoning, setAdjReasoning] = useState('')

  // Remove form state
  const [removeReasoning, setRemoveReasoning] = useState('')

  const isReviewed = feature.reviewAction !== null
  const depFeatures = feature.aiDependencies.map(depId => allFeatures.find(f => f.id === depId)).filter(Boolean)

  const handleAccept = () => {
    onAccept?.()
    setActiveAction(null)
  }

  const handleAdjust = () => {
    if (!adjReasoning.trim()) return
    onAdjust?.({
      complexity: adjComplexity !== feature.aiComplexity ? adjComplexity : undefined,
      hoursLow: adjLow,
      hoursLikely: adjLikely,
      hoursHigh: adjHigh,
      reasoning: adjReasoning,
    })
    setActiveAction(null)
  }

  const handleRemove = () => {
    if (!removeReasoning.trim()) return
    onRemove?.(removeReasoning)
    setActiveAction(null)
  }

  return (
    <div className="space-y-4">
      {/* Feature header with navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onPrev}
            disabled={featureIndex === 0}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-300 dark:hover:bg-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
            {featureIndex + 1} / {totalFeatures}
          </span>
          <button
            onClick={onNext}
            disabled={featureIndex === totalFeatures - 1}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-300 dark:hover:bg-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {isReviewed && (
          <span className="text-xs font-medium px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 capitalize">
            {feature.reviewAction === 'accept' ? 'Accepted' : feature.reviewAction + 'ed'}
          </span>
        )}
      </div>

      {/* Feature card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
        {/* Feature title + category */}
        <div className="px-6 pt-5 pb-4 border-b border-slate-100 dark:border-slate-800/60">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {feature.name}
              </h2>
              <span className={`text-[10px] uppercase tracking-wider font-semibold ${categoryColor[feature.category]} mt-1 inline-block`}>
                {feature.category}
              </span>
            </div>
            <span className={`text-xs font-medium capitalize ${confidenceBadge[feature.aiConfidence]}`}>
              {feature.aiConfidence} confidence
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-3">
            {feature.description}
          </p>
        </div>

        {/* AI Estimate values */}
        <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/20">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">AI Estimate</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Complexity</span>
              <div className="mt-1">
                {complexityOptions.find(c => c.value === feature.aiComplexity) && (
                  <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded border ${complexityOptions.find(c => c.value === feature.aiComplexity)!.color}`}>
                    {complexityOptions.find(c => c.value === feature.aiComplexity)!.label}
                  </span>
                )}
              </div>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Low</span>
              <p className="text-lg font-semibold font-mono text-slate-900 dark:text-slate-100 mt-0.5">{feature.aiHoursLow}h</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Likely</span>
              <p className="text-lg font-semibold font-mono text-indigo-600 dark:text-indigo-400 mt-0.5">{feature.aiHoursLikely}h</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">High</span>
              <p className="text-lg font-semibold font-mono text-slate-900 dark:text-slate-100 mt-0.5">{feature.aiHoursHigh}h</p>
            </div>
          </div>
        </div>

        {/* Collapsible context: assumptions + dependencies */}
        <div className="border-t border-slate-100 dark:border-slate-800/60">
          <button
            onClick={() => setShowContext(!showContext)}
            className="w-full px-6 py-3 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
          >
            <span>Assumptions & Dependencies</span>
            {showContext ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          {showContext && (
            <div className="px-6 pb-4 space-y-3">
              <div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-medium">Assumptions</span>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-1">{feature.aiAssumptions}</p>
              </div>
              {depFeatures.length > 0 && (
                <div>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-medium">Dependencies</span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {depFeatures.map(dep => dep && (
                      <span
                        key={dep.id}
                        className="inline-flex items-center gap-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md px-2 py-1 text-slate-600 dark:text-slate-400"
                      >
                        <Link2 className="w-3 h-3" strokeWidth={1.5} />
                        {dep.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Human adjustment display (if already reviewed) */}
        {feature.reviewAction === 'adjust' && feature.humanHoursLikely !== null && (
          <div className="px-6 py-4 bg-amber-50/50 dark:bg-amber-950/10 border-t border-amber-200/50 dark:border-amber-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wide">Your Adjustment</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <span className="text-[10px] text-amber-500/70 dark:text-amber-400/50 uppercase tracking-wider">Complexity</span>
                <div className="mt-1">
                  {feature.humanComplexity && complexityOptions.find(c => c.value === feature.humanComplexity) && (
                    <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded border ${complexityOptions.find(c => c.value === feature.humanComplexity!)!.color}`}>
                      {complexityOptions.find(c => c.value === feature.humanComplexity!)!.label}
                    </span>
                  )}
                </div>
              </div>
              <div>
                <span className="text-[10px] text-amber-500/70 dark:text-amber-400/50 uppercase tracking-wider">Low</span>
                <p className="text-lg font-semibold font-mono text-slate-900 dark:text-slate-100 mt-0.5">{feature.humanHoursLow}h</p>
              </div>
              <div>
                <span className="text-[10px] text-amber-500/70 dark:text-amber-400/50 uppercase tracking-wider">Likely</span>
                <p className="text-lg font-semibold font-mono text-amber-600 dark:text-amber-400 mt-0.5">{feature.humanHoursLikely}h</p>
              </div>
              <div>
                <span className="text-[10px] text-amber-500/70 dark:text-amber-400/50 uppercase tracking-wider">High</span>
                <p className="text-lg font-semibold font-mono text-slate-900 dark:text-slate-100 mt-0.5">{feature.humanHoursHigh}h</p>
              </div>
            </div>
            {feature.humanReasoning && (
              <div className="mt-3 p-3 rounded-lg bg-white/60 dark:bg-slate-900/40">
                <span className="text-[10px] text-amber-500/70 dark:text-amber-400/50 uppercase tracking-wider font-medium">Reasoning</span>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed italic">{feature.humanReasoning}</p>
              </div>
            )}
          </div>
        )}

        {/* Split display */}
        {feature.reviewAction === 'split' && feature.splitInto && (
          <div className="px-6 py-4 bg-violet-50/50 dark:bg-violet-950/10 border-t border-violet-200/50 dark:border-violet-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              <span className="text-xs font-semibold text-violet-700 dark:text-violet-400 uppercase tracking-wide">Split Into {feature.splitInto.length} Features</span>
            </div>
            <div className="space-y-2">
              {feature.splitInto.map(sub => (
                <div key={sub.id} className="flex items-center justify-between p-2.5 rounded-lg bg-white/60 dark:bg-slate-900/40">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{sub.name}</span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {sub.humanHoursLow}/{sub.humanHoursLikely}/{sub.humanHoursHigh}h
                  </span>
                </div>
              ))}
            </div>
            {feature.humanReasoning && (
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 italic">{feature.humanReasoning}</p>
            )}
          </div>
        )}

        {/* Remove display */}
        {feature.reviewAction === 'remove' && feature.humanReasoning && (
          <div className="px-6 py-4 bg-red-50/50 dark:bg-red-950/10 border-t border-red-200/50 dark:border-red-800/30">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <span className="text-xs font-semibold text-red-700 dark:text-red-400 uppercase tracking-wide">Removed</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 italic">{feature.humanReasoning}</p>
          </div>
        )}
      </div>

      {/* Action buttons */}
      {!isReviewed && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleAccept}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
            >
              <Check className="w-3.5 h-3.5" strokeWidth={2} />
              Accept
            </button>
            <button
              onClick={() => setActiveAction(activeAction === 'adjust' ? null : 'adjust')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeAction === 'adjust'
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
              Adjust
            </button>
            <button
              onClick={() => setActiveAction(activeAction === 'split' ? null : 'split')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeAction === 'split'
                  ? 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" strokeWidth={1.5} />
              Split
            </button>
            <button
              onClick={() => setActiveAction(activeAction === 'remove' ? null : 'remove')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeAction === 'remove'
                  ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              Remove
            </button>
          </div>

          {/* Adjust form */}
          {activeAction === 'adjust' && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/30 dark:bg-amber-950/10 p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Adjust Estimate</h3>

              {/* Complexity selector */}
              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Complexity</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {complexityOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setAdjComplexity(opt.value)}
                      className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
                        adjComplexity === opt.value
                          ? `${opt.color} ring-2 ring-offset-1 ring-slate-300 dark:ring-slate-600`
                          : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hour inputs */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Low</label>
                  <div className="mt-1 relative">
                    <input
                      type="number"
                      value={adjLow}
                      onChange={e => setAdjLow(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">h</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 font-mono">AI: {feature.aiHoursLow}h</span>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Likely</label>
                  <div className="mt-1 relative">
                    <input
                      type="number"
                      value={adjLikely}
                      onChange={e => setAdjLikely(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">h</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 font-mono">AI: {feature.aiHoursLikely}h</span>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">High</label>
                  <div className="mt-1 relative">
                    <input
                      type="number"
                      value={adjHigh}
                      onChange={e => setAdjHigh(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">h</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 font-mono">AI: {feature.aiHoursHigh}h</span>
                </div>
              </div>

              {/* Reasoning */}
              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Reasoning <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={adjReasoning}
                  onChange={e => setAdjReasoning(e.target.value)}
                  placeholder="Why are you adjusting this estimate?"
                  rows={3}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setActiveAction(null)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAdjust}
                  disabled={!adjReasoning.trim()}
                  className="px-4 py-1.5 rounded-lg text-xs font-medium bg-amber-500 text-white hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Save Adjustment
                </button>
              </div>
            </div>
          )}

          {/* Remove form */}
          {activeAction === 'remove' && (
            <div className="rounded-xl border border-red-200 dark:border-red-800/50 bg-red-50/30 dark:bg-red-950/10 p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Remove Feature</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                This will mark <strong>{feature.name}</strong> as out of scope. Its hours will be excluded from the total.
              </p>
              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Reasoning <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={removeReasoning}
                  onChange={e => setRemoveReasoning(e.target.value)}
                  placeholder="Why is this feature out of scope?"
                  rows={3}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 resize-none"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setActiveAction(null)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRemove}
                  disabled={!removeReasoning.trim()}
                  className="px-4 py-1.5 rounded-lg text-xs font-medium bg-red-500 text-white hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Remove Feature
                </button>
              </div>
            </div>
          )}

          {/* Split form placeholder */}
          {activeAction === 'split' && (
            <div className="rounded-xl border border-violet-200 dark:border-violet-800/50 bg-violet-50/30 dark:bg-violet-950/10 p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Split Feature</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Break <strong>{feature.name}</strong> into smaller, independently estimable features. Each sub-feature gets its own complexity and hour estimate.
              </p>
              <div className="rounded-lg border border-dashed border-violet-300 dark:border-violet-700 p-4 text-center">
                <p className="text-sm text-violet-600 dark:text-violet-400">Split form with sub-feature fields would render here</p>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setActiveAction(null)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
