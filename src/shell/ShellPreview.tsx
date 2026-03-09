import { FileText, BarChart3, FolderOpen, TrendingUp } from 'lucide-react'
import { AppShell } from './components/AppShell'
import type { NavigationItem } from './components/AppShell'

export default function ShellPreview() {
  const navigationItems: NavigationItem[] = [
    { label: 'Estimates', href: '/estimates', icon: <FileText className="h-4 w-4" />, isActive: true },
    { label: 'Projects', href: '/projects', icon: <FolderOpen className="h-4 w-4" /> },
    { label: 'Calibration', href: '/calibration', icon: <TrendingUp className="h-4 w-4" /> },
  ]

  const user = {
    name: 'Alex Morgan',
    role: 'senior_engineer',
  }

  return (
    <AppShell
      navigationItems={navigationItems}
      user={user}
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout')}
      onNewEstimate={() => console.log('New Estimate')}
      onSettings={() => console.log('Settings')}
    >
      <div className="p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'Inter', sans-serif" }}>
            Estimates
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            All project estimates across your organization.
          </p>
        </div>

        {/* Sample estimate cards */}
        <div className="space-y-3">
          {[
            { title: 'Mobile Banking App Redesign', client: 'FinTech Co', status: 'In Review', hours: '480–640', confidence: 'Medium', statusColor: 'amber' },
            { title: 'E-commerce Platform Migration', client: 'RetailCorp', status: 'Finalized', hours: '720–960', confidence: 'High', statusColor: 'emerald' },
            { title: 'Internal Analytics Dashboard', client: 'Ravn', status: 'AI Generated', hours: '200–320', confidence: 'Low', statusColor: 'indigo' },
          ].map((estimate) => (
            <div
              key={estimate.title}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                    {estimate.title}
                  </h3>
                  <span className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                    estimate.statusColor === 'amber'
                      ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400'
                      : estimate.statusColor === 'emerald'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400'
                      : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400'
                  }`}>
                    {estimate.status}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {estimate.client}
                </p>
              </div>
              <div className="ml-4 text-right">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {estimate.hours}h
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {estimate.confidence} confidence
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick stats */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'Total Estimates', value: '24', icon: <FileText className="h-4 w-4" /> },
            { label: 'Avg. Accuracy', value: '87%', icon: <BarChart3 className="h-4 w-4" /> },
            { label: 'This Month', value: '6', icon: <TrendingUp className="h-4 w-4" /> },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                {stat.icon}
                <span className="text-xs font-medium">{stat.label}</span>
              </div>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
