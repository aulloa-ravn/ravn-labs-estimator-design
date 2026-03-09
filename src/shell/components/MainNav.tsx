import type { NavigationItem } from './AppShell'

interface MainNavProps {
  items: NavigationItem[]
  onNavigate?: (href: string) => void
  collapsed?: boolean
}

export function MainNav({ items, onNavigate, collapsed }: MainNavProps) {
  if (collapsed) {
    return (
      <nav className="flex flex-col items-center gap-1 px-2 py-1">
        {items.map((item) => (
          <button
            key={item.href}
            onClick={() => onNavigate?.(item.href)}
            title={item.label}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
              item.isActive
                ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-300'
            }`}
          >
            {item.icon && (
              <span className="flex h-4 w-4 items-center justify-center">
                {item.icon}
              </span>
            )}
          </button>
        ))}
      </nav>
    )
  }

  return (
    <nav className="flex flex-col gap-0.5 px-3 py-1">
      {items.map((item) => (
        <button
          key={item.href}
          onClick={() => onNavigate?.(item.href)}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            item.isActive
              ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
          }`}
        >
          {item.icon && (
            <span className="flex h-4 w-4 items-center justify-center">
              {item.icon}
            </span>
          )}
          {item.label}
        </button>
      ))}
    </nav>
  )
}
