import type { AccuracyDataPoint } from '@/../product/sections/calibration-dashboard/types'

interface MiniLineChartProps {
  data: AccuracyDataPoint[]
  height?: number
  color?: string
  showLabels?: boolean
}

export function MiniLineChart({ data, height = 160, color = 'indigo', showLabels = true }: MiniLineChartProps) {
  if (data.length < 2) return null

  const values = data.map(d => d.accuracy)
  const min = Math.min(...values) - 5
  const max = Math.max(...values) + 5
  const range = max - min

  const width = 100
  const padding = { top: 8, right: 4, bottom: showLabels ? 20 : 4, left: 4 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = 100 - padding.top - padding.bottom

  const points = data.map((d, i) => {
    const x = padding.left + (i / (data.length - 1)) * chartWidth
    const y = padding.top + (1 - (d.accuracy - min) / range) * chartHeight
    return { x, y, ...d }
  })

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${padding.top + chartHeight} L ${points[0].x} ${padding.top + chartHeight} Z`

  const colorMap: Record<string, { stroke: string; fill: string; dot: string }> = {
    indigo: { stroke: '#6366f1', fill: 'url(#indigo-gradient)', dot: '#4f46e5' },
    amber: { stroke: '#f59e0b', fill: 'url(#amber-gradient)', dot: '#d97706' },
    emerald: { stroke: '#10b981', fill: 'url(#emerald-gradient)', dot: '#059669' },
  }

  const colors = colorMap[color] || colorMap.indigo

  return (
    <div style={{ height }}>
      <svg viewBox={`0 0 ${width} 100`} className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="indigo-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="amber-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="emerald-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(pct => {
          const y = padding.top + pct * chartHeight
          return (
            <line
              key={pct}
              x1={padding.left}
              y1={y}
              x2={padding.left + chartWidth}
              y2={y}
              stroke="currentColor"
              strokeOpacity="0.06"
              strokeWidth="0.3"
            />
          )
        })}

        {/* Area fill */}
        <path d={areaPath} fill={colors.fill} />

        {/* Line */}
        <path d={linePath} fill="none" stroke={colors.stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* End dot */}
        <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="2" fill={colors.dot} />

        {/* X-axis labels */}
        {showLabels && points.filter((_, i) => i === 0 || i === points.length - 1 || i === Math.floor(points.length / 2)).map((p) => (
          <text
            key={p.month}
            x={p.x}
            y={98}
            textAnchor="middle"
            className="fill-slate-400 dark:fill-slate-500"
            fontSize="3.5"
          >
            {new Date(p.month + '-01').toLocaleDateString('en-US', { month: 'short' })}
          </text>
        ))}
      </svg>
    </div>
  )
}
