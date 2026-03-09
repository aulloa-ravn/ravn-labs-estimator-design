import { Lightbulb, Check, X } from 'lucide-react'
import type { ImplicitRequirement } from '@/../product/sections/prd-ingestion/types'

interface ImplicitRequirementCardProps {
  requirement: ImplicitRequirement
  onAccept?: (requirementId: string) => void
  onDismiss?: (requirementId: string) => void
}

export function ImplicitRequirementCard({ requirement, onAccept, onDismiss }: ImplicitRequirementCardProps) {
  if (requirement.status === 'accepted') {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/30 p-4 dark:border-emerald-900 dark:bg-emerald-950/20">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50">
            <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {requirement.name}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{requirement.description}</p>
            <p className="mt-1.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
              Accepted — will be added as a feature
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (requirement.status === 'dismissed') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 opacity-50 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700">
            <X className="h-3 w-3 text-slate-500 dark:text-slate-400" />
          </div>
          <div>
            <p className="text-sm text-slate-500 line-through dark:text-slate-400">{requirement.name}</p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Dismissed</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50/30 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/20">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/50">
          <Lightbulb className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            {requirement.name}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {requirement.description}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => onAccept?.(requirement.id)}
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
            >
              <Check className="h-3 w-3" />
              Accept as Feature
            </button>
            <button
              onClick={() => onDismiss?.(requirement.id)}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-indigo-100 dark:text-slate-400 dark:hover:bg-indigo-900/30"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
