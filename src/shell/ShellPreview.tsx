import { useState } from 'react'
import { AppShell } from './components/AppShell'
import type { NavigationItem } from './components/MainNav'
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'

const navigationItems: NavigationItem[] = [
  { label: 'Estimates', href: '/estimates', icon: 'estimates', isActive: true, badge: 3 },
  { label: 'Projects', href: '/projects', icon: 'projects' },
  { label: 'Calibration', href: '/calibration', icon: 'calibration' },
]

const user = {
  name: 'Sarah Chen',
  email: 'sarah@ravn.co',
  role: 'senior_engineer',
}

// Sample estimates for the content area
const estimates = [
  {
    id: 1,
    title: 'E-Commerce Platform Redesign',
    client: 'Meridian Retail',
    status: 'in_review' as const,
    hours: { low: 480, likely: 640, high: 880 },
    features: 12,
    confidence: 'medium' as const,
    updatedAt: '2 hours ago',
  },
  {
    id: 2,
    title: 'Patient Portal MVP',
    client: 'HealthBridge',
    status: 'ai_generated' as const,
    hours: { low: 320, likely: 420, high: 560 },
    features: 8,
    confidence: 'high' as const,
    updatedAt: '5 hours ago',
  },
  {
    id: 3,
    title: 'Fleet Management Dashboard',
    client: 'TransitCo',
    status: 'finalized' as const,
    hours: { low: 600, likely: 800, high: 1100 },
    features: 15,
    confidence: 'medium' as const,
    updatedAt: '1 day ago',
  },
  {
    id: 4,
    title: 'Internal Analytics Tool',
    client: 'Ravn',
    status: 'draft' as const,
    hours: { low: 0, likely: 0, high: 0 },
    features: 0,
    confidence: 'low' as const,
    updatedAt: '3 days ago',
  },
]

const statusConfig = {
  draft: {
    label: 'Draft',
    className: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    icon: FileText,
  },
  ai_generated: {
    label: 'AI Generated',
    className: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400',
    icon: Zap,
  },
  in_review: {
    label: 'In Review',
    className: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400',
    icon: Clock,
  },
  finalized: {
    label: 'Finalized',
    className: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
    icon: CheckCircle2,
  },
}

const confidenceConfig = {
  high: { label: 'High', className: 'text-emerald-600 dark:text-emerald-400' },
  medium: { label: 'Medium', className: 'text-amber-600 dark:text-amber-400' },
  low: { label: 'Low', className: 'text-slate-400 dark:text-slate-500' },
}

export default function ShellPreview() {
  const [activeHref, setActiveHref] = useState('/estimates')

  const navItems = navigationItems.map((item) => ({
    ...item,
    isActive: item.href === activeHref,
  }))

  return (
    <AppShell
      navigationItems={navItems}
      user={user}
      onNavigate={(href) => setActiveHref(href)}
      onNewEstimate={() => console.log('New estimate')}
      onLogout={() => console.log('Logout')}
    >
      <div className="p-6 lg:p-8 max-w-6xl mx-auto" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            Estimates
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage your project estimates across all stages.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Estimates', value: '24', icon: FileText, change: '+3 this week' },
            { label: 'In Review', value: '3', icon: Clock, change: '2 awaiting review' },
            { label: 'Avg Accuracy', value: '87%', icon: TrendingUp, change: '+4% vs last month' },
            { label: 'Active Estimators', value: '6', icon: Users, change: '2 partners, 4 engineers' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {stat.label}
                </span>
                <stat.icon className="w-4 h-4 text-slate-400 dark:text-slate-500" strokeWidth={1.5} />
              </div>
              <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Estimates List */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Recent Estimates
            </h2>
            <button className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors flex items-center gap-1">
              View all
              <ArrowUpRight className="w-3 h-3" strokeWidth={2} />
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {estimates.map((estimate) => {
              const status = statusConfig[estimate.status]
              const confidence = estimate.status !== 'draft' ? confidenceConfig[estimate.confidence] : null
              const StatusIcon = status.icon

              return (
                <div
                  key={estimate.id}
                  className="px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    {/* Status Icon */}
                    <div className={`mt-0.5 p-1.5 rounded-lg ${status.className}`}>
                      <StatusIcon className="w-4 h-4" strokeWidth={1.5} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {estimate.title}
                        </h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${status.className}`}>
                          {status.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span>{estimate.client}</span>
                        {estimate.features > 0 && (
                          <>
                            <span className="text-slate-300 dark:text-slate-700">·</span>
                            <span>{estimate.features} features</span>
                          </>
                        )}
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span>{estimate.updatedAt}</span>
                      </div>
                    </div>

                    {/* Hours & Confidence */}
                    {estimate.hours.likely > 0 && (
                      <div className="text-right shrink-0 hidden sm:block">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                          {estimate.hours.likely}h
                        </p>
                        <div className="flex items-center gap-1.5 justify-end mt-0.5">
                          {confidence && (
                            <>
                              {confidence.label === 'Medium' && (
                                <AlertTriangle className={`w-3 h-3 ${confidence.className}`} strokeWidth={1.5} />
                              )}
                              <span className={`text-xs font-medium ${confidence.className}`}>
                                {confidence.label}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
