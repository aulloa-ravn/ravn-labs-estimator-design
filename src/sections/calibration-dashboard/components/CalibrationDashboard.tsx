import { useState } from 'react'
import type {
  CalibrationDashboardProps,
  CalibrationTab,
  PendingActual,
} from '@/../product/sections/calibration-dashboard/types'
import { KPICards } from './KPICards'
import { AICalibrationTab } from './AICalibrationTab'
import { HumanCalibrationTab } from './HumanCalibrationTab'
import { OrgInsightsTab } from './OrgInsightsTab'
import { AILearningsTab } from './AILearningsTab'
import { EnterActualsModal } from './EnterActualsModal'
import { Gauge, Sparkles, Users, Building2, Brain, Download, Clock, ChevronRight } from 'lucide-react'

const tabs: Array<{ id: CalibrationTab; label: string; icon: typeof Sparkles }> = [
  { id: 'ai', label: 'AI Calibration', icon: Sparkles },
  { id: 'human', label: 'Human Calibration', icon: Users },
  { id: 'org', label: 'Org Insights', icon: Building2 },
  { id: 'learnings', label: 'AI Learnings', icon: Brain },
]

export function CalibrationDashboard({
  summary,
  aiCalibration,
  humanCalibration,
  orgInsights,
  aiLearnings,
  pendingActuals,
  recentCalibrations,
  onEnterActuals,
  onTabChange,
  onDateRangeChange,
  onExport,
}: CalibrationDashboardProps) {
  const [activeTab, setActiveTab] = useState<CalibrationTab>('ai')
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPending, setSelectedPending] = useState<PendingActual | null>(null)

  const handleTabChange = (tab: CalibrationTab) => {
    setActiveTab(tab)
    onTabChange?.(tab)
  }

  const handleEnterActuals = (pending: PendingActual) => {
    setSelectedPending(pending)
    setModalOpen(true)
  }

  return (
    <div
      className="h-full flex flex-col bg-white dark:bg-slate-950"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Header */}
      <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 z-10">
        <div className="px-5 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
                <Gauge className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Calibration Dashboard
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Estimation accuracy across AI, humans, and the organization
                </p>
              </div>
            </div>
            <button
              onClick={() => onExport?.()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-5 py-5 space-y-5">
          {/* KPI Cards */}
          <KPICards
            summary={summary}
            pendingActualsCount={pendingActuals.filter((p) => p.dueForActuals).length}
          />

          {/* Tab navigation */}
          <div className="flex gap-1 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-indigo-600 text-indigo-700 dark:border-indigo-400 dark:text-indigo-400'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Tab content */}
          {activeTab === 'ai' && <AICalibrationTab data={aiCalibration} />}
          {activeTab === 'human' && <HumanCalibrationTab data={humanCalibration} />}
          {activeTab === 'org' && <OrgInsightsTab data={orgInsights} />}
          {activeTab === 'learnings' && <AILearningsTab learnings={aiLearnings} />}

          {/* Pending Actuals Section */}
          {pendingActuals.length > 0 && (
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Pending Actuals
              </h2>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 divide-y divide-slate-100 dark:divide-slate-800">
                {pendingActuals.map((pending) => (
                  <div
                    key={pending.id}
                    className="flex items-center justify-between px-4 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        pending.dueForActuals
                          ? 'bg-amber-50 dark:bg-amber-950/40'
                          : 'bg-slate-100 dark:bg-slate-800'
                      }`}>
                        <Clock className={`w-3.5 h-3.5 ${
                          pending.dueForActuals
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-slate-400'
                        }`} strokeWidth={1.5} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                          {pending.estimateTitle}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {pending.clientName} · {pending.estimatedHours.toLocaleString()} hrs estimated · Finalized{' '}
                          {new Date(pending.finalizedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleEnterActuals(pending)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors shrink-0"
                    >
                      Enter Actuals
                      <ChevronRight className="w-3 h-3" strokeWidth={2} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Calibrations */}
          {recentCalibrations.length > 0 && (
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Recent Calibrations
              </h2>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 divide-y divide-slate-100 dark:divide-slate-800">
                {recentCalibrations.map((cal) => {
                  const variance = cal.actualHours - cal.estimatedHours
                  const pctOff = Math.abs(1 - cal.accuracyRatio) * 100
                  const isGood = pctOff <= 10
                  const isMid = pctOff > 10 && pctOff <= 25

                  return (
                    <div key={cal.id} className="px-4 py-3">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                            {cal.estimateTitle}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {cal.clientName} · Entered{' '}
                            {new Date(cal.enteredAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="text-right">
                            <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
                              {cal.estimatedHours.toLocaleString()} → {cal.actualHours.toLocaleString()}
                            </span>
                          </div>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold tabular-nums ${
                            isGood
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400'
                              : isMid
                                ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400'
                                : 'bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400'
                          }`}>
                            {Math.round(cal.accuracyRatio * 100)}%
                          </span>
                        </div>
                      </div>
                      {cal.varianceNotes && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-1 pl-0">
                          {cal.varianceNotes}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          <div className="h-4" />
        </div>
      </div>

      {/* Enter Actuals Modal */}
      <EnterActualsModal
        isOpen={modalOpen}
        pending={selectedPending}
        onClose={() => {
          setModalOpen(false)
          setSelectedPending(null)
        }}
        onSave={(estimateId, data) => {
          onEnterActuals?.(estimateId, data)
        }}
      />
    </div>
  )
}
