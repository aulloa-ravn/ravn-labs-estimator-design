import type { CalibrationSummary, PendingActual } from '@/../product/sections/calibration-dashboard/types'
import { TrendingUp, TrendingDown, Minus, Target, Activity, GitCompare, Sparkles, Clock } from 'lucide-react'

interface KPICardsProps {
  summary: CalibrationSummary
  pendingActualsCount: number
}

function TrendBadge({ trend, delta }: { trend: string; delta: number }) {
  const config = {
    improving: { icon: TrendingUp, text: 'Improving', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
    stable: { icon: Minus, text: 'Stable', color: 'text-slate-500 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-slate-800' },
    declining: { icon: TrendingDown, text: 'Declining', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950/30' },
  }[trend] ?? { icon: Minus, text: trend, color: 'text-slate-500', bg: 'bg-slate-100' }

  const Icon = config.icon

  return (
    <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold ${config.color} ${config.bg}`}>
      <Icon className="w-3 h-3" strokeWidth={2} />
      {config.text}
      {delta !== 0 && (
        <span className="tabular-nums">
          {delta > 0 ? '+' : ''}{Math.round(delta * 100)}%
        </span>
      )}
    </span>
  )
}

export function KPICards({ summary, pendingActualsCount }: KPICardsProps) {
  const cards = [
    {
      label: 'Total Estimates',
      value: summary.totalEstimates,
      subtext: `${summary.completedEstimates} calibrated`,
      icon: Target,
      iconColor: 'text-indigo-600 dark:text-indigo-400',
      iconBg: 'bg-indigo-50 dark:bg-indigo-950/40',
    },
    {
      label: 'Avg Accuracy',
      value: `${Math.round(summary.averageAccuracy * 100)}%`,
      subtext: `${summary.periodStart.slice(0, 4)}–${summary.periodEnd.slice(0, 4)}`,
      icon: Activity,
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/40',
    },
    {
      label: 'Adjustment Rate',
      value: `${Math.round(summary.averageAdjustmentRate * 100)}%`,
      subtext: 'AI → Human delta',
      icon: GitCompare,
      iconColor: 'text-amber-600 dark:text-amber-400',
      iconBg: 'bg-amber-50 dark:bg-amber-950/40',
    },
    {
      label: 'AI Trend',
      value: <TrendBadge trend={summary.aiTrend} delta={summary.aiTrendDelta} />,
      subtext: 'Accuracy direction',
      icon: Sparkles,
      iconColor: 'text-violet-600 dark:text-violet-400',
      iconBg: 'bg-violet-50 dark:bg-violet-950/40',
    },
  ]

  return (
    <div className="space-y-4">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-7 h-7 rounded-lg ${card.iconBg} flex items-center justify-center`}>
                  <Icon className={`w-3.5 h-3.5 ${card.iconColor}`} strokeWidth={1.5} />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {card.label}
                </span>
              </div>
              <div className="text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {card.value}
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                {card.subtext}
              </p>
            </div>
          )
        })}
      </div>

      {/* Pending Actuals Banner */}
      {pendingActualsCount > 0 && (
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-amber-200 dark:border-amber-800/50 bg-amber-50/50 dark:bg-amber-950/20">
          <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" strokeWidth={1.5} />
          <p className="text-xs text-amber-800 dark:text-amber-300">
            <span className="font-semibold">{pendingActualsCount} estimate{pendingActualsCount !== 1 ? 's' : ''}</span>{' '}
            awaiting actual hours entry. Scroll down to enter actuals.
          </p>
        </div>
      )}
    </div>
  )
}
