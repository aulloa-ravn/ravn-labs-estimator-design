import { useState } from 'react'
import {
  Layers, AlertTriangle, Users, GitCompare, MessageCircleQuestion,
  ChevronDown, ChevronRight, ArrowRight, RefreshCw, Download,
  Sparkles, Clock, TrendingUp
} from 'lucide-react'
import type { AiEstimationProps, ConfidenceLevel } from '@/../product/sections/ai-estimation/types'
import { FeatureEstimateCard } from './FeatureEstimateCard'
import { RiskCard } from './RiskCard'
import { ComparableProjectCard } from './ComparableProjectCard'
import { QuestionCard } from './QuestionCard'

const confidenceBadge: Record<ConfidenceLevel, { bg: string; text: string }> = {
  high: { bg: 'bg-emerald-50 dark:bg-emerald-950/50', text: 'text-emerald-700 dark:text-emerald-400' },
  medium: { bg: 'bg-amber-50 dark:bg-amber-950/50', text: 'text-amber-700 dark:text-amber-400' },
  low: { bg: 'bg-rose-50 dark:bg-rose-950/50', text: 'text-rose-700 dark:text-rose-400' },
}

export function AiEstimation({
  estimate,
  features,
  risks,
  teamRecommendation,
  questions,
  comparables,
  onQuestionAnswer,
  onRegenerate,
  onExportDraft,
  onSendToReview,
}: AiEstimationProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    features: true,
    risks: true,
    team: false,
    comparables: false,
    questions: true,
  })
  const [expandedFeatures, setExpandedFeatures] = useState<Record<string, boolean>>({})

  const inScopeFeatures = features.filter(f => f.hoursMin > 0 || f.hoursMax > 0)
  const outOfScopeFeatures = features.filter(f => f.hoursMin === 0 && f.hoursMax === 0)
  const unresolvedQuestions = questions.filter(q => q.status === 'unanswered')
  const highRisks = risks.filter(r => r.severity === 'high')
  const totalRiskHours = risks.reduce((sum, r) => sum + r.hoursImpact, 0)
  const confidence = confidenceBadge[estimate.overallConfidence]

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleFeature = (id: string) => {
    setExpandedFeatures(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const SectionHeader = ({ id, icon, title, count, badge }: { id: string; icon: React.ReactNode; title: string; count?: number; badge?: React.ReactNode }) => (
    <button
      onClick={() => toggleSection(id)}
      className="flex w-full items-center gap-2.5 py-3 text-left"
    >
      {expandedSections[id] ? <ChevronDown className="h-3.5 w-3.5 text-slate-400" /> : <ChevronRight className="h-3.5 w-3.5 text-slate-400" />}
      <span className="flex h-5 w-5 items-center justify-center text-slate-500 dark:text-slate-400">{icon}</span>
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{title}</span>
      {count !== undefined && (
        <span
          className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {count}
        </span>
      )}
      {badge}
    </button>
  )

  return (
    <div className="flex h-full flex-col">
      {/* Header bar */}
      <div className="shrink-0 border-b border-slate-200 bg-white px-4 py-4 lg:px-6 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <h1 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">
                {estimate.title}
              </h1>
              <span className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ${confidence.bg} ${confidence.text}`}>
                {estimate.overallConfidence} confidence
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {estimate.clientName} · Generated {new Date(estimate.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={onRegenerate}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Re-generate</span>
            </button>
            <button
              onClick={onExportDraft}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Export Draft</span>
            </button>
            <button
              onClick={onSendToReview}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-700"
            >
              <span>Send to Review</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Summary stats bar */}
        <div className="mt-3 flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-indigo-500" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Total Hours</p>
              <p className="text-lg font-bold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {estimate.totalHoursMin.toLocaleString()}–{estimate.totalHoursMax.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Features</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {inScopeFeatures.length} <span className="text-xs font-normal text-slate-400">in scope</span>
              {outOfScopeFeatures.length > 0 && (
                <span className="text-xs font-normal text-slate-400"> · {outOfScopeFeatures.length} excluded</span>
              )}
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Risk Exposure</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{highRisks.length}</span>
              <span className="text-xs font-normal text-rose-500"> high</span>
              {totalRiskHours > 0 && (
                <span className="ml-1.5 text-xs font-normal text-slate-400">
                  (+<span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{totalRiskHours}</span>h potential)
                </span>
              )}
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Team</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {teamRecommendation.totalTeamSize} <span className="text-xs font-normal text-slate-400">people</span>
            </p>
          </div>
          {unresolvedQuestions.length > 0 && (
            <>
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Questions</p>
                <p className="text-sm font-semibold text-amber-600 dark:text-amber-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {unresolvedQuestions.length} <span className="text-xs font-normal">unanswered</span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl p-5 lg:p-6">
          {/* AI Summary */}
          <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">AI Summary</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{estimate.summary}</p>
          </div>

          {/* Feature Breakdown */}
          <div className="mb-2">
            <SectionHeader
              id="features"
              icon={<Layers className="h-4 w-4" />}
              title="Feature Breakdown"
              count={features.length}
            />
            {expandedSections.features && (
              <div className="mb-6 ml-6 space-y-2">
                {features
                  .sort((a, b) => a.sortOrder - b.sortOrder)
                  .map((feature, idx) => (
                    <FeatureEstimateCard
                      key={feature.id}
                      feature={feature}
                      index={idx + 1}
                      expanded={!!expandedFeatures[feature.id]}
                      onToggle={() => toggleFeature(feature.id)}
                    />
                  ))}

                {/* Feature totals bar */}
                <div className="flex items-center justify-between rounded-xl bg-indigo-50/60 px-4 py-3 dark:bg-indigo-950/20">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total (in-scope features)</span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-indigo-500" />
                    <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {estimate.totalHoursMin.toLocaleString()}–{estimate.totalHoursMax.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-indigo-500">hrs</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Risk Assessment */}
          <div className="mb-2">
            <SectionHeader
              id="risks"
              icon={<AlertTriangle className="h-4 w-4" />}
              title="Risk Assessment"
              count={risks.length}
              badge={
                highRisks.length > 0 ? (
                  <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-900/50 dark:text-rose-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {highRisks.length} high
                  </span>
                ) : undefined
              }
            />
            {expandedSections.risks && (
              <div className="mb-6 ml-6 space-y-2">
                {risks
                  .sort((a, b) => {
                    const order = { high: 0, medium: 1, low: 2 }
                    return order[a.severity] - order[b.severity]
                  })
                  .map((risk) => (
                    <RiskCard key={risk.id} risk={risk} />
                  ))}
              </div>
            )}
          </div>

          {/* Team Composition */}
          <div className="mb-2">
            <SectionHeader
              id="team"
              icon={<Users className="h-4 w-4" />}
              title="Recommended Team"
              count={teamRecommendation.totalTeamSize}
            />
            {expandedSections.team && (
              <div className="mb-6 ml-6">
                <div className="space-y-2">
                  {teamRecommendation.roles.map((role, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-sm font-bold text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        {role.count}x
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{role.role}</h4>
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                            {role.seniority}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{role.rationale}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {teamRecommendation.notes && (
                  <div className="mt-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Notes</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{teamRecommendation.notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Comparable Projects */}
          <div className="mb-2">
            <SectionHeader
              id="comparables"
              icon={<GitCompare className="h-4 w-4" />}
              title="Comparable Projects"
              count={comparables.length}
            />
            {expandedSections.comparables && (
              <div className="mb-6 ml-6 space-y-2">
                {comparables
                  .sort((a, b) => b.similarityScore - a.similarityScore)
                  .map((comp) => (
                    <ComparableProjectCard key={comp.id} comparable={comp} />
                  ))}
              </div>
            )}
          </div>

          {/* Clarification Questions */}
          <div className="mb-2">
            <SectionHeader
              id="questions"
              icon={<MessageCircleQuestion className="h-4 w-4" />}
              title="Clarification Questions"
              count={questions.length}
              badge={
                unresolvedQuestions.length > 0 ? (
                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {unresolvedQuestions.length} unanswered
                  </span>
                ) : undefined
              }
            />
            {expandedSections.questions && (
              <div className="mb-6 ml-6 space-y-2">
                {questions.map((q) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    onAnswer={onQuestionAnswer}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Bottom CTA */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Ready for human review?</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{estimate.totalHoursMin.toLocaleString()}–{estimate.totalHoursMax.toLocaleString()}</span> total hours
                  {unresolvedQuestions.length > 0 && (
                    <> · <span className="text-amber-600 dark:text-amber-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{unresolvedQuestions.length}</span> unanswered questions</>
                  )}
                  {highRisks.length > 0 && (
                    <> · <span className="text-rose-600 dark:text-rose-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{highRisks.length}</span> high risks</>
                  )}
                </p>
              </div>
              <button
                onClick={onSendToReview}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
              >
                Send to Review
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
