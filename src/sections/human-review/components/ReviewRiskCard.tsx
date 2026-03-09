import { useState } from 'react'
import { Shield, Link2, AlertTriangle, Users, Scale, ArrowRight, Check, Pencil, Trash2 } from 'lucide-react'
import type { ReviewRisk, RiskCategory, RiskSeverity } from '@/../product/sections/human-review/types'

interface ReviewRiskCardProps {
  risk: ReviewRisk
  onAdjust?: (severity: RiskSeverity, mitigation: string, reasoning: string) => void
  onRemove?: (reasoning: string) => void
}

const severityStyles: Record<RiskSeverity, { border: string; dot: string; label: string }> = {
  high: { border: 'border-l-red-500', dot: 'bg-red-500', label: 'text-red-700 dark:text-red-400' },
  medium: { border: 'border-l-amber-500', dot: 'bg-amber-500', label: 'text-amber-700 dark:text-amber-400' },
  low: { border: 'border-l-emerald-500', dot: 'bg-emerald-500', label: 'text-emerald-700 dark:text-emerald-400' },
}

const categoryIcons: Record<RiskCategory, React.ReactNode> = {
  technical: <Shield className="h-3.5 w-3.5" />,
  dependency: <Link2 className="h-3.5 w-3.5" />,
  scope: <AlertTriangle className="h-3.5 w-3.5" />,
  team: <Users className="h-3.5 w-3.5" />,
  compliance: <Scale className="h-3.5 w-3.5" />,
}

const categoryLabels: Record<RiskCategory, string> = {
  technical: 'Technical', dependency: 'Dependency', scope: 'Scope', team: 'Team', compliance: 'Compliance',
}

const reviewStatusBadge: Record<string, { bg: string; text: string; label: string }> = {
  pending: { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-500 dark:text-slate-400', label: 'Pending' },
  accepted: { bg: 'bg-emerald-50 dark:bg-emerald-950/50', text: 'text-emerald-700 dark:text-emerald-400', label: 'Accepted' },
  adjusted: { bg: 'bg-amber-50 dark:bg-amber-950/50', text: 'text-amber-700 dark:text-amber-400', label: 'Adjusted' },
  removed: { bg: 'bg-rose-50 dark:bg-rose-950/50', text: 'text-rose-700 dark:text-rose-400', label: 'Removed' },
}

export function ReviewRiskCard({ risk, onAdjust, onRemove }: ReviewRiskCardProps) {
  const [editing, setEditing] = useState(false)
  const [removingReasoning, setRemovingReasoning] = useState('')
  const [showRemove, setShowRemove] = useState(false)

  const currentSeverity = risk.humanSeverity ?? risk.aiSeverity
  const severity = severityStyles[currentSeverity]
  const statusBadge = reviewStatusBadge[risk.reviewStatus]
  const severityChanged = risk.humanSeverity !== null && risk.humanSeverity !== risk.aiSeverity

  return (
    <div className={`rounded-xl border border-slate-200 border-l-[3px] ${severity.border} bg-white dark:border-slate-800 dark:bg-slate-900 ${risk.reviewStatus === 'removed' ? 'opacity-50' : ''}`}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="flex items-center gap-1 text-slate-400">{categoryIcons[risk.category]}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{categoryLabels[risk.category]}</span>
              <span className="mx-0.5 text-slate-300 dark:text-slate-700">·</span>
              <span className={`flex items-center gap-1 text-[10px] font-semibold uppercase ${severity.label}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${severity.dot}`} />
                {currentSeverity}
              </span>
              {severityChanged && (
                <span className="flex items-center gap-1 text-[10px] text-slate-400">
                  (was <span className="line-through">{risk.aiSeverity}</span>)
                </span>
              )}
              <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${statusBadge.bg} ${statusBadge.text}`}>{statusBadge.label}</span>
            </div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{risk.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{risk.description}</p>
          </div>
          {risk.hoursImpact > 0 && (
            <div className="shrink-0 text-right">
              <span className="text-[10px] text-slate-400">Impact</span>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>+{risk.hoursImpact}h</p>
            </div>
          )}
        </div>

        {/* Mitigation */}
        <div className="mt-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Mitigation</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {risk.humanMitigation ?? risk.mitigation}
          </p>
        </div>

        {/* Reviewer reasoning */}
        {risk.humanReasoning && (
          <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-800/50 dark:bg-amber-950/20">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Reviewer Reasoning</p>
            <p className="mt-1 text-xs leading-relaxed text-amber-800 dark:text-amber-300">{risk.humanReasoning}</p>
          </div>
        )}

        {/* Remove form */}
        {showRemove && (
          <div className="mt-3 space-y-2 rounded-lg border border-rose-200 bg-rose-50/30 p-3 dark:border-rose-800/50 dark:bg-rose-950/10">
            <textarea value={removingReasoning} onChange={e => setRemovingReasoning(e.target.value)} placeholder="Why are you removing this risk?" rows={2} className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300" autoFocus />
            <div className="flex gap-2">
              <button onClick={() => { onRemove?.(removingReasoning); setShowRemove(false); setRemovingReasoning('') }} disabled={!removingReasoning.trim()} className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700 disabled:opacity-40">Remove Risk</button>
              <button onClick={() => { setShowRemove(false); setRemovingReasoning('') }} className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">Cancel</button>
            </div>
          </div>
        )}

        {/* Action buttons */}
        {risk.reviewStatus !== 'removed' && !showRemove && (
          <div className="mt-3 flex gap-2">
            <button onClick={() => setShowRemove(true)} className="flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30">
              <Trash2 className="h-3 w-3" /> Remove
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
