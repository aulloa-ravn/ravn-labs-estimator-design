interface SectionShimmerProps {
  lines?: number
  className?: string
}

export function SectionShimmer({ lines = 4, className = '' }: SectionShimmerProps) {
  return (
    <div className={`animate-pulse space-y-3 ${className}`}>
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-1/3" />
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-slate-100 dark:bg-slate-800/60 rounded-md"
          style={{ width: `${70 + Math.sin(i * 1.5) * 20}%` }}
        />
      ))}
    </div>
  )
}
