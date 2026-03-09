import { AlertTriangle, Shield, Link2, Users, Scale } from 'lucide-react'
import type { EstimateRisk, RiskSeverity, RiskCategory } from '@/../product/sections/ai-estimation/types'

interface RiskCardProps {
  risk: EstimateRisk
}

const severityStyles: Record<RiskSeverity, { border: string; bg: string; dot: string; label: string }> = {
  high: {
    border: 'border-l-red-500',
    bg: 'bg-red-50 dark:bg-red-950/30',
    dot: 'bg-red-500',
    label: 'text-red-700 dark:text-red-400',
  },
  medium: {
    border: 'border-l-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    dot: 'bg-amber-500',
    label: 'text-amber-700 dark:text-amber-400',
  },
  low: {
    border: 'border-l-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    dot: 'bg-emerald-500',
    label: 'text-emerald-700 dark:text-emerald-400',
  },
}

const categoryIcons: Record<RiskCategory, React.ReactNode> = {
  technical: <Shield className="h-3.5 w-3.5" />,
  dependency: <Link2 className="h-3.5 w-3.5" />,
  scope: <AlertTriangle className="h-3.5 w-3.5" />,
  team: <Users className="h-3.5 w-3.5" />,
  compliance: <Scale className="h-3.5 w-3.5" />,
}

const categoryLabels: Record<RiskCategory, string> = {
  technical: 'Technical',
  dependency: 'Dependency',
  scope: 'Scope',
  team: 'Team',
  compliance: 'Compliance',
}

export function RiskCard({ risk }: RiskCardProps) {
  const severity = severityStyles[risk.severity]

  return (
    <div className={`rounded-xl border border-slate-200 border-l-[3px] ${severity.border} bg-white dark:border-slate-800 dark:bg-slate-900`}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="flex items-center gap-1 text-slate-400">
                {categoryIcons[risk.category]}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {categoryLabels[risk.category]}
              </span>
              <span className="mx-1 text-slate-300 dark:text-slate-700">·</span>
              <span className={`flex items-center gap-1 text-[10px] font-semibold uppercase ${severity.label}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${severity.dot}`} />
                {risk.severity}
              </span>
            </div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{risk.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{risk.description}</p>
          </div>
          {risk.hoursImpact > 0 && (
            <div className="shrink-0 text-right">
              <span className="text-[10px] text-slate-400">Impact</span>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                +{risk.hoursImpact}h
              </p>
            </div>
          )}
        </div>
        <div className={`mt-3 rounded-lg ${severity.bg} p-3`}>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Mitigation</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{risk.mitigation}</p>
        </div>
      </div>
    </div>
  )
}
