import { useState } from 'react'
import {
  Link2, FileDown, Copy, Check, ArrowRight, Clock,
  AlertTriangle, Users, GitCompare, ListChecks, TrendingUp
} from 'lucide-react'
import type {
  EstimateOutputProps, DocumentFlavor, DocumentFeature,
  DocumentRisk, ConfidenceLevel, RiskSeverity
} from '@/../product/sections/estimate-output/types'

const confidenceColors: Record<ConfidenceLevel, string> = {
  high: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
  medium: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400',
  low: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400',
}

const severityStyles: Record<RiskSeverity, { dot: string; text: string }> = {
  high: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  medium: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  low: { dot: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-400' },
}

export function EstimateOutput({
  document: doc,
  features,
  risks,
  teamRoles,
  comparables,
  assumptions,
  onFlavorChange,
  onExportWebLink,
  onExportMarkdown,
  onCopyToClipboard,
}: EstimateOutputProps) {
  const [flavor, setFlavor] = useState<DocumentFlavor>('internal')
  const [copied, setCopied] = useState(false)
  const [expandedReasons, setExpandedReasons] = useState<Record<string, boolean>>({})

  const handleFlavorChange = (f: DocumentFlavor) => {
    setFlavor(f)
    onFlavorChange?.(f)
  }

  const handleCopy = () => {
    onCopyToClipboard?.()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const toggleReason = (id: string) => {
    setExpandedReasons(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const isInternal = flavor === 'internal'
  const assumptionItems = assumptions.filter(a => a.type === 'assumption')
  const exclusionItems = assumptions.filter(a => a.type === 'exclusion')

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="shrink-0 border-b border-slate-200 bg-white px-4 py-3 lg:px-6 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Estimate Document</h1>
            {/* Flavor toggle */}
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-900">
              <button
                onClick={() => handleFlavorChange('internal')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${isInternal ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-slate-100' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'}`}
              >
                Internal
              </button>
              <button
                onClick={() => handleFlavorChange('client')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${!isInternal ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-slate-100' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'}`}
              >
                Client
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onExportWebLink}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Link2 className="h-3.5 w-3.5" /> Web Link
            </button>
            <button
              onClick={onExportMarkdown}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <FileDown className="h-3.5 w-3.5" /> Markdown
            </button>
            <button
              onClick={handleCopy}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${copied ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
            >
              {copied ? <><Check className="h-3.5 w-3.5" /> Copied</> : <><Copy className="h-3.5 w-3.5" /> Copy</>}
            </button>
          </div>
        </div>
      </div>

      {/* Document preview */}
      <div className="flex-1 overflow-y-auto bg-slate-100 dark:bg-slate-900">
        <div className="mx-auto max-w-3xl px-4 py-8 lg:px-0">
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">

            {/* Document header */}
            <div className="border-b border-slate-200 px-8 py-8 dark:border-slate-800">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                {isInternal ? 'Internal Estimate' : 'Project Estimate'}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">{doc.title}</h2>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                <span>Client: <span className="font-medium text-slate-700 dark:text-slate-300">{doc.clientName}</span></span>
                <span>Prepared by: <span className="font-medium text-slate-700 dark:text-slate-300">{doc.preparedBy}</span></span>
                <span>Date: <span className="font-medium text-slate-700 dark:text-slate-300">{new Date(doc.preparedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span></span>
              </div>

              {/* Key metrics */}
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Total Hours</p>
                  <p className="mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {doc.totalHoursMin.toLocaleString()}–{doc.totalHoursMax.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Timeline</p>
                  <p className="mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100">{doc.timelineEstimate}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Confidence</p>
                  <p className="mt-1">
                    <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${confidenceColors[doc.overallConfidence]}`}>
                      {doc.overallConfidence}
                    </span>
                  </p>
                </div>
                {isInternal && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Team Size</p>
                    <p className="mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {teamRoles.reduce((sum, r) => sum + r.count, 0)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {/* Executive Summary */}
              <div className="px-8 py-6">
                <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Executive Summary
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{doc.executiveSummary}</p>
              </div>

              {/* Feature Breakdown */}
              <div className="px-8 py-6">
                <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <ListChecks className="h-4 w-4" />
                  {isInternal ? 'Feature Breakdown' : 'Scope of Work'}
                </h3>

                {isInternal ? (
                  /* Internal: table with deltas */
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-left dark:border-slate-800">
                          <th className="pb-2 pr-4 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Feature</th>
                          <th className="pb-2 pr-4 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-400">AI Est.</th>
                          <th className="pb-2 pr-4 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-400">Reviewed</th>
                          <th className="pb-2 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-400">Conf.</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                        {features.map((f) => (
                          <tr key={f.id} className="group">
                            <td className="py-2.5 pr-4">
                              <p className="font-medium text-slate-900 dark:text-slate-100">{f.name}</p>
                              {f.wasAdjusted && (
                                <button
                                  onClick={() => toggleReason(f.id)}
                                  className="mt-0.5 text-[10px] font-medium text-amber-600 hover:underline dark:text-amber-400"
                                >
                                  {expandedReasons[f.id] ? 'Hide' : 'Show'} adjustment reasoning
                                </button>
                              )}
                              {f.wasAdjusted && expandedReasons[f.id] && f.adjustmentReasoning && (
                                <p className="mt-1 rounded-md bg-amber-50 p-2 text-xs leading-relaxed text-amber-800 dark:bg-amber-950/20 dark:text-amber-300">
                                  {f.adjustmentReasoning}
                                </p>
                              )}
                            </td>
                            <td className="py-2.5 pr-4 text-right align-top" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                              {f.aiHoursMin !== null ? (
                                <span className={`text-xs ${f.wasAdjusted ? 'text-slate-400 line-through' : 'text-slate-600 dark:text-slate-400'}`}>
                                  {f.aiHoursMin}–{f.aiHoursMax}
                                </span>
                              ) : (
                                <span className="text-[10px] text-slate-400">—</span>
                              )}
                            </td>
                            <td className="py-2.5 pr-4 text-right align-top" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                              <span className={`text-xs font-semibold ${f.wasAdjusted ? 'text-amber-700 dark:text-amber-400' : 'text-slate-900 dark:text-slate-100'}`}>
                                {f.humanHoursMin}–{f.humanHoursMax}
                              </span>
                            </td>
                            <td className="py-2.5 text-right align-top">
                              <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${confidenceColors[f.confidence]}`}>
                                {f.confidence}
                              </span>
                            </td>
                          </tr>
                        ))}
                        {/* Total row */}
                        <tr className="border-t-2 border-slate-200 font-semibold dark:border-slate-700">
                          <td className="py-3 pr-4 text-slate-900 dark:text-slate-100">Total</td>
                          <td className="py-3 pr-4 text-right text-xs text-slate-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                            {features.reduce((s, f) => s + (f.aiHoursMin ?? 0), 0).toLocaleString()}–{features.reduce((s, f) => s + (f.aiHoursMax ?? 0), 0).toLocaleString()}
                          </td>
                          <td className="py-3 pr-4 text-right text-xs text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                            {doc.totalHoursMin.toLocaleString()}–{doc.totalHoursMax.toLocaleString()}
                          </td>
                          <td />
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : (
                  /* Client: clean feature list */
                  <div className="space-y-3">
                    {features.map((f, idx) => (
                      <div key={f.id} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-50 text-[10px] font-bold text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                          {idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{f.name}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{f.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Risk Assessment */}
              <div className="px-8 py-6">
                <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <AlertTriangle className="h-4 w-4" />
                  {isInternal ? 'Risk Assessment' : 'Risk Factors'}
                </h3>
                <div className="space-y-3">
                  {risks.map((r) => {
                    const sev = severityStyles[r.severity]
                    return (
                      <div key={r.id} className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="mb-1 flex items-center gap-2">
                              <span className={`flex items-center gap-1 text-[10px] font-semibold uppercase ${sev.text}`}>
                                <span className={`h-1.5 w-1.5 rounded-full ${sev.dot}`} />
                                {r.severity}
                              </span>
                              {isInternal && (
                                <span className="text-[10px] font-medium uppercase text-slate-400">{r.category}</span>
                              )}
                            </div>
                            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{r.title}</p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {isInternal ? r.internalDescription : r.clientDescription}
                            </p>
                          </div>
                          {isInternal && r.hoursImpact > 0 && (
                            <span className="shrink-0 text-xs font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                              +{r.hoursImpact}h
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-slate-600 dark:text-slate-300">Mitigation:</span> {r.mitigation}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Team Recommendation (internal only) */}
              {isInternal && (
                <div className="px-8 py-6">
                  <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Users className="h-4 w-4" />
                    Team Recommendation
                  </h3>
                  <div className="space-y-2">
                    {teamRoles.map((role, idx) => (
                      <div key={idx} className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 dark:border-slate-800">
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-50 text-xs font-bold text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                            {role.count}x
                          </span>
                          <div>
                            <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{role.role}</span>
                            <span className="ml-2 text-[10px] text-slate-400">{role.seniority}</span>
                          </div>
                        </div>
                        <p className="max-w-xs text-right text-xs text-slate-500 dark:text-slate-400">{role.rationale}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Comparable Projects (internal only) */}
              {isInternal && (
                <div className="px-8 py-6">
                  <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <GitCompare className="h-4 w-4" />
                    Comparable Projects
                  </h3>
                  <div className="space-y-2">
                    {comparables.map((c) => {
                      const ratio = c.actualHours / c.estimatedHours
                      const overPct = Math.round((ratio - 1) * 100)
                      return (
                        <div key={c.id} className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{c.projectName}</span>
                              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                                {Math.round(c.similarityScore * 100)}% match
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                              <span className="text-slate-400">{c.estimatedHours.toLocaleString()}h est.</span>
                              <ArrowRight className="h-3 w-3 text-slate-300" />
                              <span className="text-slate-900 dark:text-slate-100">{c.actualHours.toLocaleString()}h actual</span>
                              <span className="flex items-center gap-0.5 text-rose-600 dark:text-rose-400">
                                <TrendingUp className="h-3 w-3" /> +{overPct}%
                              </span>
                            </div>
                          </div>
                          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{c.keyTakeaway}</p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Confidence & Caveats (internal only) */}
              {isInternal && (
                <div className="px-8 py-6">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Confidence & Caveats</h3>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{doc.confidenceCaveats}</p>
                </div>
              )}

              {/* Timeline (client only) */}
              {!isInternal && (
                <div className="px-8 py-6">
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Clock className="h-4 w-4" />
                    Timeline
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    Based on a team of {teamRoles.reduce((sum, r) => sum + r.count, 0)} specialists, the estimated timeline for this project is <span className="font-semibold">{doc.timelineEstimate}</span>. This includes development, testing, and compliance validation.
                  </p>
                </div>
              )}

              {/* Assumptions & Exclusions (client) */}
              {!isInternal && (
                <div className="px-8 py-6">
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Key Assumptions</h3>
                  <ul className="mb-6 space-y-2">
                    {assumptionItems.map((a) => (
                      <li key={a.id} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                        {a.text}
                      </li>
                    ))}
                  </ul>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Exclusions</h3>
                  <ul className="space-y-2">
                    {exclusionItems.map((a) => (
                      <li key={a.id} className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300 dark:bg-slate-600" />
                        {a.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Footer */}
              <div className="border-t border-slate-200 px-8 py-4 dark:border-slate-800">
                <p className="text-center text-[10px] text-slate-400">
                  {isInternal ? 'Internal document — not for distribution' : `Prepared for ${doc.clientName} by Ravn`} · {new Date(doc.preparedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
