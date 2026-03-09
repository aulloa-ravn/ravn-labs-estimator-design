import { useState } from 'react'
import {
  Layers, AlertTriangle, Users, MessageCircleQuestion, StickyNote,
  ChevronDown, ChevronRight, CheckCircle2, Plus, Lock, Clock
} from 'lucide-react'
import type { HumanReviewProps, ConfidenceLevel } from '@/../product/sections/human-review/types'
import { ReviewProgressBar } from './ReviewProgressBar'
import { DeltaSummary } from './DeltaSummary'
import { ReviewFeatureCard } from './ReviewFeatureCard'
import { ReviewRiskCard } from './ReviewRiskCard'
import { QuestionCard } from './QuestionCard'

const confidenceColors: Record<ConfidenceLevel, string> = {
  high: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
  medium: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400',
  low: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400',
}

export function HumanReview({
  reviewer,
  estimate,
  features,
  risks,
  teamRecommendation,
  questions,
  notes,
  onFeatureAccept,
  onFeatureAdjust,
  onFeatureSplit,
  onFeatureRemove,
  onFeatureAdd,
  onRiskAdjust,
  onRiskRemove,
  onTeamAdjust,
  onConfidenceSet,
  onQuestionAnswer,
  onNoteAdd,
  onNoteDelete,
  onFinalize,
}: HumanReviewProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    features: true,
    risks: true,
    team: false,
    questions: true,
    notes: false,
    confidence: false,
  })
  const [expandedFeatures, setExpandedFeatures] = useState<Record<string, boolean>>({})
  const [newNote, setNewNote] = useState('')
  const [showAddNote, setShowAddNote] = useState(false)

  const unresolvedQuestions = questions.filter(q => q.status === 'unanswered')
  const risksChanged = risks.filter(r => r.reviewStatus === 'adjusted' || r.reviewStatus === 'removed').length
  const isFinalized = estimate.status === 'finalized'
  const allFeaturesReviewed = estimate.featuresReviewed === estimate.featuresTotal

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleFeature = (id: string) => {
    setExpandedFeatures(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handleAddNote = () => {
    if (newNote.trim()) {
      onNoteAdd?.(newNote.trim())
      setNewNote('')
      setShowAddNote(false)
    }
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
        <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{count}</span>
      )}
      {badge}
    </button>
  )

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="shrink-0 border-b border-slate-200 bg-white px-4 py-4 lg:px-6 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <h1 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">{estimate.title}</h1>
              <span className="shrink-0 rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400">
                In Review
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {estimate.clientName} · Reviewing as <span className="font-medium text-slate-700 dark:text-slate-300">{reviewer.name}</span>
            </p>
          </div>
          <button
            onClick={onFinalize}
            disabled={isFinalized}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isFinalized ? <Lock className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
            {isFinalized ? 'Finalized' : 'Finalize Estimate'}
          </button>
        </div>

        {/* Progress bar */}
        <div className="mt-3">
          <ReviewProgressBar reviewed={estimate.featuresReviewed} total={estimate.featuresTotal} />
        </div>

        {/* Hours summary */}
        <div className="mt-3 flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-indigo-500" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">AI Estimate</p>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {estimate.aiTotalHoursMin.toLocaleString()}–{estimate.aiTotalHoursMax.toLocaleString()}h
              </p>
            </div>
          </div>
          <div className="text-slate-300 dark:text-slate-600">→</div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Reviewed Estimate</p>
            <p className="text-lg font-bold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {estimate.humanTotalHoursMin.toLocaleString()}–{estimate.humanTotalHoursMax.toLocaleString()}h
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Confidence</p>
            <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${confidenceColors[estimate.humanOverallConfidence]}`}>
              {estimate.humanOverallConfidence}
            </span>
          </div>
        </div>

        {/* Delta summary */}
        <div className="mt-3">
          <DeltaSummary
            aiHoursMin={estimate.aiTotalHoursMin}
            aiHoursMax={estimate.aiTotalHoursMax}
            humanHoursMin={estimate.humanTotalHoursMin}
            humanHoursMax={estimate.humanTotalHoursMax}
            featuresReviewed={estimate.featuresReviewed}
            featuresTotal={estimate.featuresTotal}
            risksChanged={risksChanged}
            teamChanged={teamRecommendation.reviewStatus === 'adjusted'}
          />
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl p-5 lg:p-6">

          {/* Feature Breakdown */}
          <div className="mb-2">
            <SectionHeader
              id="features"
              icon={<Layers className="h-4 w-4" />}
              title="Feature Review"
              count={features.length}
              badge={
                !allFeaturesReviewed ? (
                  <span className="rounded-full bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {estimate.featuresTotal - estimate.featuresReviewed} pending
                  </span>
                ) : (
                  <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400">
                    All reviewed
                  </span>
                )
              }
            />
            {expandedSections.features && (
              <div className="mb-6 ml-6 space-y-2">
                {features
                  .sort((a, b) => a.sortOrder - b.sortOrder)
                  .map((feature, idx) => (
                    <ReviewFeatureCard
                      key={feature.id}
                      feature={feature}
                      index={idx + 1}
                      expanded={!!expandedFeatures[feature.id]}
                      onToggle={() => toggleFeature(feature.id)}
                      onAccept={() => onFeatureAccept?.(feature.id)}
                      onAdjust={(min, max, conf, reason) => onFeatureAdjust?.(feature.id, min, max, conf, reason)}
                      onSplit={(reason) => onFeatureSplit?.(feature.id, [], reason)}
                      onRemove={(reason) => onFeatureRemove?.(feature.id, reason)}
                    />
                  ))}

                {/* Add feature button */}
                <button
                  onClick={() => onFeatureAdd?.('', '', 0, 0, 'medium', '')}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 py-2.5 text-xs font-medium text-slate-500 transition-colors hover:border-indigo-400 hover:bg-indigo-50/30 hover:text-indigo-600 dark:border-slate-700 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/20 dark:hover:text-indigo-400"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Feature
                </button>

                {/* Feature totals */}
                <div className="flex items-center justify-between rounded-xl bg-indigo-50/60 px-4 py-3 dark:bg-indigo-950/20">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Reviewed Total</span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-indigo-500" />
                    <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {estimate.humanTotalHoursMin.toLocaleString()}–{estimate.humanTotalHoursMax.toLocaleString()}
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
              title="Risk Review"
              count={risks.length}
              badge={
                risksChanged > 0 ? (
                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {risksChanged} changed
                  </span>
                ) : undefined
              }
            />
            {expandedSections.risks && (
              <div className="mb-6 ml-6 space-y-2">
                {risks
                  .sort((a, b) => {
                    const order = { high: 0, medium: 1, low: 2 }
                    const aSev = a.humanSeverity ?? a.aiSeverity
                    const bSev = b.humanSeverity ?? b.aiSeverity
                    return order[aSev] - order[bSev]
                  })
                  .map((risk) => (
                    <ReviewRiskCard
                      key={risk.id}
                      risk={risk}
                      onAdjust={(sev, mit, reason) => onRiskAdjust?.(risk.id, sev, mit, reason)}
                      onRemove={(reason) => onRiskRemove?.(risk.id, reason)}
                    />
                  ))}
              </div>
            )}
          </div>

          {/* Team Composition */}
          <div className="mb-2">
            <SectionHeader
              id="team"
              icon={<Users className="h-4 w-4" />}
              title="Team Composition"
              count={teamRecommendation.humanTotalTeamSize}
              badge={
                teamRecommendation.reviewStatus === 'adjusted' ? (
                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-400">Adjusted</span>
                ) : undefined
              }
            />
            {expandedSections.team && (
              <div className="mb-6 ml-6">
                {/* AI original vs human */}
                {teamRecommendation.reviewStatus === 'adjusted' && (
                  <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-800/50 dark:bg-amber-950/20">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Reviewer Reasoning</p>
                    <p className="mt-1 text-xs leading-relaxed text-amber-800 dark:text-amber-300">{teamRecommendation.humanReasoning}</p>
                  </div>
                )}
                <div className="space-y-2">
                  {teamRecommendation.humanRoles.map((role, idx) => {
                    const aiRole = teamRecommendation.aiRoles.find(r => r.role === role.role)
                    const isNew = !aiRole
                    const countChanged = aiRole && aiRole.count !== role.count

                    return (
                      <div key={idx} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-sm font-bold text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                            {role.count}x
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{role.role}</span>
                              {isNew && <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">New</span>}
                              {countChanged && <span className="text-[10px] text-slate-400">(was {aiRole.count}x)</span>}
                            </div>
                            <span className="text-[10px] text-slate-400">{role.seniority}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  {/* Show removed AI roles */}
                  {teamRecommendation.aiRoles
                    .filter(aiRole => !teamRecommendation.humanRoles.find(h => h.role === aiRole.role))
                    .map((role, idx) => (
                      <div key={`removed-${idx}`} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 opacity-50 dark:border-slate-800 dark:bg-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-400 line-through dark:bg-slate-800" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                            {role.count}x
                          </div>
                          <div>
                            <span className="text-sm font-semibold text-slate-500 line-through">{role.role}</span>
                            <span className="ml-2 rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-950/50 dark:text-rose-400">Removed</span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
                {teamRecommendation.humanNotes && (
                  <div className="mt-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Notes</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{teamRecommendation.humanNotes}</p>
                  </div>
                )}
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
                  <QuestionCard key={q.id} question={q} onAnswer={onQuestionAnswer} />
                ))}
              </div>
            )}
          </div>

          {/* Context Notes */}
          <div className="mb-2">
            <SectionHeader
              id="notes"
              icon={<StickyNote className="h-4 w-4" />}
              title="Context Notes"
              count={notes.length}
            />
            {expandedSections.notes && (
              <div className="mb-6 ml-6 space-y-2">
                {notes.map((note) => (
                  <div key={note.id} className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{note.content}</p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {new Date(note.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                      </p>
                    </div>
                    <button
                      onClick={() => onNoteDelete?.(note.id)}
                      className="shrink-0 rounded-lg p-1 text-slate-400 opacity-0 transition-opacity hover:bg-slate-100 hover:text-slate-600 group-hover:opacity-100 dark:hover:bg-slate-800 dark:hover:text-slate-300"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                ))}
                {showAddNote ? (
                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/30 p-3 dark:border-indigo-800 dark:bg-indigo-950/20">
                    <textarea value={newNote} onChange={e => setNewNote(e.target.value)} placeholder="Add a context note..." rows={3} className="mb-2 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300" autoFocus />
                    <div className="flex gap-2">
                      <button onClick={handleAddNote} disabled={!newNote.trim()} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40">Add Note</button>
                      <button onClick={() => { setShowAddNote(false); setNewNote('') }} className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setShowAddNote(true)} className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 py-2.5 text-xs font-medium text-slate-500 transition-colors hover:border-indigo-400 hover:bg-indigo-50/30 hover:text-indigo-600 dark:border-slate-700 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/20 dark:hover:text-indigo-400">
                    <Plus className="h-3.5 w-3.5" /> Add Note
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Bottom CTA */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {allFeaturesReviewed ? 'Ready to finalize' : 'Review in progress'}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{estimate.featuresReviewed}/{estimate.featuresTotal}</span> features reviewed
                  {unresolvedQuestions.length > 0 && (
                    <> · <span className="text-amber-600 dark:text-amber-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{unresolvedQuestions.length}</span> unanswered questions</>
                  )}
                </p>
              </div>
              <button
                onClick={onFinalize}
                disabled={isFinalized}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCircle2 className="h-4 w-4" />
                Finalize Estimate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
