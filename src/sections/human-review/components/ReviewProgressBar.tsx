interface ReviewProgressBarProps {
  reviewed: number
  total: number
}

export function ReviewProgressBar({ reviewed, total }: ReviewProgressBarProps) {
  const pct = total > 0 ? Math.round((reviewed / total) * 100) : 0

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1">
        <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <span className="shrink-0 text-xs font-semibold text-slate-500 dark:text-slate-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        {reviewed}/{total}
      </span>
      <span className="text-[10px] text-slate-400">reviewed</span>
    </div>
  )
}
