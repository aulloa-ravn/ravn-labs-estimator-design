import { FileText, Database, BarChart3, Plus, PanelLeftClose, PanelLeft } from 'lucide-react'

export interface NavigationItem {
  label: string
  href: string
  icon?: 'estimates' | 'projects' | 'calibration'
  isActive?: boolean
  badge?: string | number
}

interface MainNavProps {
  items: NavigationItem[]
  collapsed: boolean
  onToggleCollapse: () => void
  onNavigate?: (href: string) => void
  onNewEstimate?: () => void
}

const iconMap = {
  estimates: FileText,
  projects: Database,
  calibration: BarChart3,
}

export function MainNav({
  items,
  collapsed,
  onToggleCollapse,
  onNavigate,
  onNewEstimate,
}: MainNavProps) {
  return (
    <nav className="flex flex-col gap-1 px-3">
      {/* New Estimate CTA */}
      <button
        onClick={onNewEstimate}
        className={`flex items-center gap-2.5 rounded-lg bg-indigo-600 text-white font-medium transition-colors hover:bg-indigo-700 active:bg-indigo-800 mb-2 ${
          collapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
        }`}
      >
        <Plus className="w-4.5 h-4.5 shrink-0" strokeWidth={2} />
        {!collapsed && <span className="text-sm">New Estimate</span>}
      </button>

      {/* Nav Items */}
      {items.map((item) => {
        const Icon = (item.icon && iconMap[item.icon]) || FileText
        return (
          <button
            key={item.href}
            onClick={() => onNavigate?.(item.href)}
            className={`flex items-center gap-2.5 rounded-lg transition-colors text-left group ${
              collapsed ? 'justify-center px-2 py-2' : 'px-3 py-2'
            } ${
              item.isActive
                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Icon
              className={`w-4.5 h-4.5 shrink-0 ${
                item.isActive
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'
              }`}
              strokeWidth={1.5}
            />
            {!collapsed && (
              <>
                <span className="text-sm font-medium flex-1">{item.label}</span>
                {item.badge !== undefined && (
                  <span className="text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </button>
        )
      })}

      {/* Collapse Toggle */}
      <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={onToggleCollapse}
          className={`flex items-center gap-2.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-300 dark:hover:bg-slate-800 transition-colors w-full ${
            collapsed ? 'justify-center px-2 py-2' : 'px-3 py-2'
          }`}
        >
          {collapsed ? (
            <PanelLeft className="w-4.5 h-4.5" strokeWidth={1.5} />
          ) : (
            <>
              <PanelLeftClose className="w-4.5 h-4.5" strokeWidth={1.5} />
              <span className="text-xs">Collapse</span>
            </>
          )}
        </button>
      </div>
    </nav>
  )
}
