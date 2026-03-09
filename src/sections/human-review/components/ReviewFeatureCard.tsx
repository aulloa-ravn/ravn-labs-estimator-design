import { useState } from 'react'
import {
  Check, Pencil, GitBranch, Merge, Trash2, ChevronDown, ChevronRight,
  Clock, ArrowRight
} from 'lucide-react'
import type {
  ReviewFeature, FeatureReviewStatus, ConfidenceLevel
} from '@/../product/sections/human-review/types'

interface ReviewFeatureCardProps {
  feature: ReviewFeature
  index: number
  expanded: boolean
  onToggle: () => void
  onAccept?: () => void
  onAdjust?: (hoursMin: number, hoursMax: number, confidence: ConfidenceLevel, reasoning: string) => void
  onSplit?: (reasoning: string) => void
  onRemove?: (reasoning: string) => void
}

const statusStyles: Record<FeatureReviewStatus, { bg: string; text: string; label: string }> = {
  pending: { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-500 dark:text-slate-400', label: 'Pending' },
  accepted: { bg: 'bg-emerald-50 dark:bg-emerald-950/50', text: 'text-emerald-700 dark:text-emerald-400', label: 'Accepted' },
  adjusted: { bg: 'bg-amber-50 dark:bg-amber-950/50', text: 'text-amber-700 dark:text-amber-400', label: 'Adjusted' },
  split: { bg: 'bg-violet-50 dark:bg-violet-950/50', text: 'text-violet-700 dark:text-violet-400', label: 'Split' },
  merged: { bg: 'bg-sky-50 dark:bg-sky-950/50', text: 'text-sky-700 dark:text-sky-400', label: 'Merged' },
  removed: { bg: 'bg-rose-50 dark:bg-rose-950/50', text: 'text-rose-700 dark:text-rose-400', label: 'Removed' },
}

const confidenceColors: Record<ConfidenceLevel, string> = {
  high: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
  medium: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400',
  low: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400',
}

export function ReviewFeatureCard({
  feature,
  index,
  expanded,
  onToggle,
  onAccept,
  onAdjust,
  onSplit,
  onRemove,
}: ReviewFeatureCardProps) {
  const [activeAction, setActiveAction] = useState<'adjust' | 'split' | 'remove' | null>(null)
  const [adjustMin, setAdjustMin] = useState(String(feature.humanHoursMin ?? feature.aiHoursMin))
  const [adjustMax, setAdjustMax] = useState(String(feature.humanHoursMax ?? feature.aiHoursMax))
  const [adjustConfidence, setAdjustConfidence] = useState<ConfidenceLevel>(feature.humanConfidence ?? feature.aiConfidence)
  const [reasoning, setReasoning] = useState('')

  const status = statusStyles[feature.reviewStatus]
  const isOutOfScope = feature.aiHoursMin === 0 && feature.aiHoursMax === 0
  const isReviewed = feature.reviewStatus !== 'pending'
  const hasHumanChanges = feature.reviewStatus === 'adjusted' || feature.reviewStatus === 'split'
  const hoursChanged = feature.humanHoursMin !== null && feature.humanHoursMax !== null &&
    (feature.humanHoursMin !== feature.aiHoursMin || feature.humanHoursMax !== feature.aiHoursMax)

  const handleSubmitAdjust = () => {
    if (reasoning.trim()) {
      onAdjust?.(Number(adjustMin), Number(adjustMax), adjustConfidence, reasoning)
      setActiveAction(null)
      setReasoning('')
    }
  }

  const handleSubmitSplit = () => {
    if (reasoning.trim()) {
      onSplit?.(reasoning)
      setActiveAction(null)
      setReasoning('')
    }
  }

  const handleSubmitRemove = () => {
    if (reasoning.trim()) {
      onRemove?.(reasoning)
      setActiveAction(null)
      setReasoning('')
    }
  }

  return (
    <div className={`rounded-xl border bg-white transition-colors dark:bg-slate-900 ${isReviewed ? 'border-slate-200 dark:border-slate-800' : 'border-indigo-200 dark:border-indigo-900/50'} ${feature.reviewStatus === 'removed' ? 'opacity-50' : ''}`}>
      {/* Header row */}
      <button
        onClick={onToggle}
        className="flex w-full items-start gap-3 p-4 text-left"
      >
        <span
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${isReviewed ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400'}`}
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {isReviewed ? <Check className="h-3.5 w-3.5" /> : index}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{feature.name}</h4>
            <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${status.bg} ${status.text}`}>
              {status.label}
            </span>
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{feature.description}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {!isOutOfScope && (
            <div className="text-right">
              {hoursChanged ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400 line-through" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {feature.aiHoursMin}–{feature.aiHoursMax}
                  </span>
                  <ArrowRight className="h-3 w-3 text-amber-500" />
                  <span className="text-sm font-semibold text-amber-700 dark:text-amber-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {feature.humanHoursMin}–{feature.humanHoursMax}
                  </span>
                  <span className="text-[10px] text-slate-400">hrs</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {feature.aiHoursMin}–{feature.aiHoursMax}
                  </span>
                  <span className="text-[10px] text-slate-400">hrs</span>
                </div>
              )}
            </div>
          )}
          {expanded ? <ChevronDown className="h-4 w-4 text-slate-400" /> : <ChevronRight className="h-4 w-4 text-slate-400" />}
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-slate-100 px-4 pb-4 pt-3 dark:border-slate-800">
          <div className="ml-9 space-y-3">
            {/* AI rationale */}
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">AI Rationale</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{feature.aiRationale}</p>
            </div>

            {/* Confidence badges */}
            <div className="flex flex-wrap gap-2">
              <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${confidenceColors[feature.aiConfidence]}`}>
                {feature.aiConfidence} confidence
              </span>
              {feature.humanConfidence && feature.humanConfidence !== feature.aiConfidence && (
                <>
                  <ArrowRight className="h-4 w-4 text-amber-500" />
                  <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${confidenceColors[feature.humanConfidence]}`}>
                    {feature.humanConfidence} confidence
                  </span>
                </>
              )}
            </div>

            {/* Human reasoning (if already reviewed) */}
            {feature.humanReasoning && (
              <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-800/50 dark:bg-amber-950/20">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Reviewer Reasoning</p>
                <p className="mt-1 text-xs leading-relaxed text-amber-800 dark:text-amber-300">{feature.humanReasoning}</p>
              </div>
            )}

            {/* Split sub-features */}
            {feature.reviewStatus === 'split' && feature.splitInto && (
              <div className="space-y-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-violet-500">Split Into</p>
                {feature.splitInto.map((sub) => (
                  <div key={sub.id} className="flex items-center justify-between rounded-lg border border-violet-200 bg-violet-50/50 px-3 py-2 dark:border-violet-800/50 dark:bg-violet-950/20">
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{sub.name}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">{sub.description}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-violet-700 dark:text-violet-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        {sub.humanHoursMin}–{sub.humanHoursMax}h
                      </span>
                      <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${confidenceColors[sub.humanConfidence]}`}>
                        {sub.humanConfidence}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Action buttons (only for non-finalized) */}
            {feature.reviewStatus === 'pending' && activeAction === null && (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={(e) => { e.stopPropagation(); onAccept?.() }}
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                >
                  <Check className="h-3 w-3" /> Accept
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setActiveAction('adjust') }}
                  className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-100 dark:bg-amber-950/30 dark:text-amber-400 dark:hover:bg-amber-950/50"
                >
                  <Pencil className="h-3 w-3" /> Adjust
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setActiveAction('split') }}
                  className="flex items-center gap-1.5 rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700 transition-colors hover:bg-violet-100 dark:bg-violet-950/30 dark:text-violet-400 dark:hover:bg-violet-950/50"
                >
                  <GitBranch className="h-3 w-3" /> Split
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setActiveAction('remove') }}
                  className="flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100 dark:bg-rose-950/30 dark:text-rose-400 dark:hover:bg-rose-950/50"
                >
                  <Trash2 className="h-3 w-3" /> Remove
                </button>
              </div>
            )}

            {/* Adjust form */}
            {activeAction === 'adjust' && (
              <div className="space-y-3 rounded-lg border border-amber-200 bg-amber-50/30 p-3 dark:border-amber-800/50 dark:bg-amber-950/10">
                <div className="flex gap-3">
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Min Hours</label>
                    <input type="number" value={adjustMin} onChange={e => setAdjustMin(e.target.value)} className="mt-1 w-24 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }} />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Max Hours</label>
                    <input type="number" value={adjustMax} onChange={e => setAdjustMax(e.target.value)} className="mt-1 w-24 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }} />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Confidence</label>
                    <select value={adjustConfidence} onChange={e => setAdjustConfidence(e.target.value as ConfidenceLevel)} className="mt-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Reasoning (required)</label>
                  <textarea value={reasoning} onChange={e => setReasoning(e.target.value)} placeholder="Why are you adjusting this estimate?" rows={2} className="mt-1 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300" autoFocus />
                </div>
                <div className="flex gap-2">
                  <button onClick={handleSubmitAdjust} disabled={!reasoning.trim()} className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-700 disabled:opacity-40">Save Adjustment</button>
                  <button onClick={() => { setActiveAction(null); setReasoning('') }} className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">Cancel</button>
                </div>
              </div>
            )}

            {/* Split form */}
            {activeAction === 'split' && (
              <div className="space-y-3 rounded-lg border border-violet-200 bg-violet-50/30 p-3 dark:border-violet-800/50 dark:bg-violet-950/10">
                <p className="text-xs text-slate-500">Describe how this feature should be split. The sub-features will be created after submission.</p>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Reasoning (required)</label>
                  <textarea value={reasoning} onChange={e => setReasoning(e.target.value)} placeholder="Why are you splitting this feature and into what sub-features?" rows={3} className="mt-1 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300" autoFocus />
                </div>
                <div className="flex gap-2">
                  <button onClick={handleSubmitSplit} disabled={!reasoning.trim()} className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-violet-700 disabled:opacity-40">Split Feature</button>
                  <button onClick={() => { setActiveAction(null); setReasoning('') }} className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">Cancel</button>
                </div>
              </div>
            )}

            {/* Remove form */}
            {activeAction === 'remove' && (
              <div className="space-y-3 rounded-lg border border-rose-200 bg-rose-50/30 p-3 dark:border-rose-800/50 dark:bg-rose-950/10">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Reasoning (required)</label>
                  <textarea value={reasoning} onChange={e => setReasoning(e.target.value)} placeholder="Why are you removing this feature from scope?" rows={2} className="mt-1 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300" autoFocus />
                </div>
                <div className="flex gap-2">
                  <button onClick={handleSubmitRemove} disabled={!reasoning.trim()} className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700 disabled:opacity-40">Remove Feature</button>
                  <button onClick={() => { setActiveAction(null); setReasoning('') }} className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
