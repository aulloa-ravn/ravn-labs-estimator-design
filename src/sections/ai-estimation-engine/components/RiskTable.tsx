import type { EstimateRisk, RiskCategory, Level } from '@/../product/sections/ai-estimation-engine/types'
import { AlertTriangle, Shield } from 'lucide-react'

interface RiskTableProps {
  risks: EstimateRisk[]
}

const categoryStyles: Record<RiskCategory, { label: string; classes: string }> = {
  scope: { label: 'Scope', classes: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400' },
  technical: { label: 'Technical', classes: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400' },
  dependency: { label: 'Dependency', classes: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-400' },
  team: { label: 'Team', classes: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400' },
  timeline: { label: 'Timeline', classes: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400' },
}

const levelDot: Record<Level, string> = {
  low: 'bg-emerald-400 dark:bg-emerald-500',
  medium: 'bg-amber-400 dark:bg-amber-500',
  high: 'bg-red-400 dark:bg-red-500',
}

export function RiskTable({ risks }: RiskTableProps) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
      {/* Header */}
      <div className="hidden lg:grid grid-cols-[120px_1fr_80px_80px_1fr] gap-3 px-5 py-3 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Category</span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Description</span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide text-center">Likelihood</span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide text-center">Impact</span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Mitigation</span>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
        {risks.map((risk) => {
          const cat = categoryStyles[risk.category]

          return (
            <div key={risk.id} className="px-5 py-4">
              {/* Desktop */}
              <div className="hidden lg:grid grid-cols-[120px_1fr_80px_80px_1fr] gap-3 items-start">
                <span className={`inline-flex text-xs font-medium px-2.5 py-1 rounded ${cat.classes} w-fit`}>
                  {cat.label}
                </span>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {risk.description}
                </p>
                <div className="flex items-center justify-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${levelDot[risk.likelihood]}`} />
                  <span className="text-xs text-slate-600 dark:text-slate-400 capitalize">{risk.likelihood}</span>
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${levelDot[risk.impact]}`} />
                  <span className="text-xs text-slate-600 dark:text-slate-400 capitalize">{risk.impact}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {risk.mitigation}
                  </p>
                </div>
              </div>

              {/* Mobile */}
              <div className="lg:hidden space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded ${cat.classes}`}>
                    {cat.label}
                  </span>
                  <div className="flex items-center gap-3 ml-auto">
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-400 uppercase">L</span>
                      <div className={`w-2 h-2 rounded-full ${levelDot[risk.likelihood]}`} />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-400 uppercase">I</span>
                      <div className={`w-2 h-2 rounded-full ${levelDot[risk.impact]}`} />
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {risk.description}
                </p>
                <div className="flex items-start gap-2 pl-1">
                  <Shield className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {risk.mitigation}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-amber-50/50 dark:bg-amber-950/20 px-5 py-3 flex items-center gap-2">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" strokeWidth={1.5} />
        <span className="text-xs text-amber-700 dark:text-amber-400 font-medium">
          {risks.filter(r => r.impact === 'high').length} high-impact risks identified
        </span>
      </div>
    </div>
  )
}
