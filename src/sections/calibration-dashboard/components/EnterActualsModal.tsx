import { useState } from 'react'
import type { PendingActual } from '@/../product/sections/calibration-dashboard/types'
import { X } from 'lucide-react'

interface EnterActualsModalProps {
  isOpen: boolean
  pending: PendingActual | null
  onClose: () => void
  onSave?: (estimateId: string, data: {
    actualHoursTotal: number
    varianceNotes: string
  }) => void
}

export function EnterActualsModal({ isOpen, pending, onClose, onSave }: EnterActualsModalProps) {
  const [actualHours, setActualHours] = useState('')
  const [varianceNotes, setVarianceNotes] = useState('')

  if (!isOpen || !pending) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave?.(pending.estimateId, {
      actualHoursTotal: Number(actualHours),
      varianceNotes,
    })
    setActualHours('')
    setVarianceNotes('')
    onClose()
  }

  const estimatedHours = pending.estimatedHours
  const actualNum = Number(actualHours) || 0
  const variance = actualNum ? actualNum - estimatedHours : 0
  const variancePct = actualNum ? Math.round((variance / estimatedHours) * 100) : 0
  const accuracy = actualNum ? Math.round((Math.min(estimatedHours, actualNum) / Math.max(estimatedHours, actualNum)) * 100) : null

  return (
    <>
      <div className="fixed inset-0 bg-black/30 dark:bg-black/50 z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto pt-16 pb-8 px-4">
        <div
          className="relative w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Enter Actual Hours
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {pending.estimateTitle} · {pending.clientName}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
            {/* Estimated reference */}
            <div className="rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Estimated Hours
                </span>
                <span className="text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100 font-mono">
                  {estimatedHours.toLocaleString()}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Finalized {new Date(pending.finalizedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>

            {/* Actual hours */}
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                Actual Hours Spent
              </label>
              <input
                type="number"
                value={actualHours}
                onChange={(e) => setActualHours(e.target.value)}
                required
                min={1}
                className="w-full px-3 py-2.5 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono tabular-nums placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
                placeholder="e.g., 2180"
              />

              {/* Live variance preview */}
              {actualNum > 0 && (
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <div className="rounded-md bg-slate-50 dark:bg-slate-900/50 px-2.5 py-1.5 text-center">
                    <p className="text-[9px] font-medium uppercase text-slate-400">Variance</p>
                    <p className={`text-xs font-bold tabular-nums ${
                      variance > 0 ? 'text-red-600 dark:text-red-400' : variance < 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600'
                    }`}>
                      {variance > 0 ? '+' : ''}{variance.toLocaleString()} hrs
                    </p>
                  </div>
                  <div className="rounded-md bg-slate-50 dark:bg-slate-900/50 px-2.5 py-1.5 text-center">
                    <p className="text-[9px] font-medium uppercase text-slate-400">Delta</p>
                    <p className={`text-xs font-bold tabular-nums ${
                      variancePct > 0 ? 'text-red-600 dark:text-red-400' : variancePct < 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600'
                    }`}>
                      {variancePct > 0 ? '+' : ''}{variancePct}%
                    </p>
                  </div>
                  <div className="rounded-md bg-slate-50 dark:bg-slate-900/50 px-2.5 py-1.5 text-center">
                    <p className="text-[9px] font-medium uppercase text-slate-400">Accuracy</p>
                    <p className={`text-xs font-bold tabular-nums ${
                      accuracy !== null && accuracy >= 90
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : accuracy !== null && accuracy >= 75
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-red-600 dark:text-red-400'
                    }`}>
                      {accuracy}%
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Variance notes */}
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                Variance Notes
              </label>
              <textarea
                value={varianceNotes}
                onChange={(e) => setVarianceNotes(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors resize-none"
                placeholder="Explain what was over or underestimated and why…"
              />
            </div>
          </form>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-5 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
            >
              Save Actuals
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
