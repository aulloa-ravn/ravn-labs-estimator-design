import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface DeltaSummaryProps {
  aiHoursMin: number
  aiHoursMax: number
  humanHoursMin: number
  humanHoursMax: number
  featuresReviewed: number
  featuresTotal: number
  risksChanged: number
  teamChanged: boolean
}

export function DeltaSummary({
  aiHoursMin,
  aiHoursMax,
  humanHoursMin,
  humanHoursMax,
  featuresReviewed,
  featuresTotal,
  risksChanged,
  teamChanged,
}: DeltaSummaryProps) {
  const minDelta = humanHoursMin - aiHoursMin
  const maxDelta = humanHoursMax - aiHoursMax

  const DeltaIndicator = ({ value }: { value: number }) => {
    if (value === 0) return <span className="flex items-center gap-0.5 text-slate-400"><Minus className="h-3 w-3" /> 0h</span>
    if (value > 0) return <span className="flex items-center gap-0.5 text-rose-600 dark:text-rose-400"><TrendingUp className="h-3 w-3" /> +{value}h</span>
    return <span className="flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400"><TrendingDown className="h-3 w-3" /> {value}h</span>
  }

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-xl border border-amber-200 bg-amber-50/50 px-4 py-3 dark:border-amber-900/50 dark:bg-amber-950/20">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </svg>
        Review Delta
      </div>
      <div className="h-5 w-px bg-amber-200 dark:bg-amber-800" />
      <div>
        <p className="text-[10px] text-slate-400">Min Hours</p>
        <p className="text-xs font-semibold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <DeltaIndicator value={minDelta} />
        </p>
      </div>
      <div>
        <p className="text-[10px] text-slate-400">Max Hours</p>
        <p className="text-xs font-semibold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <DeltaIndicator value={maxDelta} />
        </p>
      </div>
      <div className="h-5 w-px bg-amber-200 dark:bg-amber-800" />
      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span><span className="font-semibold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{featuresReviewed}</span>/{featuresTotal} features</span>
        {risksChanged > 0 && <span><span className="font-semibold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{risksChanged}</span> risks changed</span>}
        {teamChanged && <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-400">Team adjusted</span>}
      </div>
    </div>
  )
}
