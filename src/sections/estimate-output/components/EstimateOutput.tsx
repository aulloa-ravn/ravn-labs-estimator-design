import type { EstimateOutputProps, OutputView } from '@/../product/sections/estimate-output/types'
import { InternalView } from './InternalView'
import { ClientView } from './ClientView'
import { ArrowLeft, Download, FileText, Users2 } from 'lucide-react'

export function EstimateOutput({
  estimate,
  features,
  removedFeatures,
  risks,
  teamRecommendation,
  comparableProjects,
  assumptions,
  exclusions,
  timeline,
  activeView = 'internal',
  onToggleView,
  onExportPdf,
  onBack,
}: EstimateOutputProps) {
  return (
    <div className="h-full flex flex-col bg-white dark:bg-slate-950" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Header */}
      <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 z-10">
        <div className="px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBack}
              className="p-1.5 -ml-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {estimate.title}
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 shrink-0">
                  Finalized
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {estimate.clientName} · Reviewed by {estimate.reviewerName} · {new Date(estimate.finalizedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* View toggle */}
            <div className="flex rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
              <button
                onClick={() => onToggleView?.('internal')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeView === 'internal'
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Users2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                Internal
              </button>
              <button
                onClick={() => onToggleView?.('client')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border-l border-slate-200 dark:border-slate-700 transition-colors ${
                  activeView === 'client'
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
                Client
              </button>
            </div>

            {/* Export */}
            <button
              onClick={() => onExportPdf?.(activeView)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
              Export PDF
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-5 py-6">
          {activeView === 'internal' ? (
            <InternalView
              estimate={estimate}
              features={features}
              removedFeatures={removedFeatures}
              risks={risks}
              teamRecommendation={teamRecommendation}
              comparableProjects={comparableProjects}
            />
          ) : (
            <ClientView
              estimate={estimate}
              features={features}
              risks={risks}
              assumptions={assumptions}
              exclusions={exclusions}
              timeline={timeline}
            />
          )}
        </div>
      </div>
    </div>
  )
}
