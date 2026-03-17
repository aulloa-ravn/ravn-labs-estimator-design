import { useState } from 'react'
import { Menu, X, Zap } from 'lucide-react'
import { MainNav, type NavigationItem } from './MainNav'
import { UserMenu } from './UserMenu'

interface AppShellProps {
  children: React.ReactNode
  navigationItems: NavigationItem[]
  user?: {
    name: string
    email?: string
    role?: string
    avatarUrl?: string
  }
  onNavigate?: (href: string) => void
  onNewEstimate?: () => void
  onLogout?: () => void
}

export function AppShell({
  children,
  navigationItems,
  user,
  onNavigate,
  onNewEstimate,
  onLogout,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="h-screen flex bg-slate-50 dark:bg-slate-900" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          flex flex-col bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 shrink-0 transition-all duration-200
          ${collapsed ? 'w-16' : 'w-60'}
          max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-60
          ${mobileOpen ? 'max-md:translate-x-0' : 'max-md:-translate-x-full'}
        `}
      >
        {/* Logo / Product Name */}
        <div className={`flex items-center gap-2.5 h-14 border-b border-slate-200 dark:border-slate-800 shrink-0 ${
          collapsed ? 'justify-center px-2' : 'px-4'
        }`}>
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
            <Zap className="w-4.5 h-4.5 text-white" strokeWidth={2} />
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
                Estimator
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">
                by Ravn
              </span>
            </div>
          )}

          {/* Mobile close button */}
          <button
            onClick={() => setMobileOpen(false)}
            className="ml-auto md:hidden p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto pt-4">
          <MainNav
            items={navigationItems}
            collapsed={collapsed}
            onToggleCollapse={() => setCollapsed(!collapsed)}
            onNavigate={(href) => {
              onNavigate?.(href)
              setMobileOpen(false)
            }}
            onNewEstimate={() => {
              onNewEstimate?.()
              setMobileOpen(false)
            }}
          />
        </div>

        {/* User Menu */}
        {user && (
          <UserMenu
            user={user}
            collapsed={collapsed}
            onLogout={onLogout}
          />
        )}
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="flex items-center gap-3 h-14 px-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shrink-0 md:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1 -ml-1 text-slate-600 dark:text-slate-400"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-indigo-600 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2} />
            </div>
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Estimator
            </span>
          </div>
          {user && !user.avatarUrl && (
            <div className="ml-auto w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
              <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                {user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
              </span>
            </div>
          )}
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell
