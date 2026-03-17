import type { AIEstimationEngineProps } from '@/../product/sections/ai-estimation-engine/types'
import { ProjectSummaryCard } from './ProjectSummaryCard'
import { FeatureTable } from './FeatureTable'
import { TeamRecommendationCard } from './TeamRecommendationCard'
import { RiskTable } from './RiskTable'
import { ComparableProjectsSection } from './ComparableProjectsSection'
import { ClarificationQuestionsSection } from './ClarificationQuestionsSection'
import { SectionShimmer } from './SectionShimmer'
import { Sparkles, ArrowLeft, Save } from 'lucide-react'

type SectionKey = 'summary' | 'features' | 'team' | 'risks' | 'comparables' | 'questions'

const sectionLabels: Record<SectionKey, string> = {
  summary: 'Project Summary',
  features: 'Feature Breakdown',
  team: 'Team Recommendation',
  risks: 'Risk Assessment',
  comparables: 'Comparable Projects',
  questions: 'Clarification Questions',
}

function isSectionReady(key: SectionKey, completedSections?: string[], isGenerating?: boolean): boolean {
  if (!isGenerating) return true
  return completedSections?.includes(key) ?? false
}

export function AIEstimationEngine({
  estimate,
  projectSummary,
  features,
  teamRecommendation,
  risks,
  comparableProjects,
  clarificationQuestions,
  isGenerating = false,
  completedSections = [],
  onStartReview,
  onSaveAndClose,
  onExpandFeature,
  onViewComparable,
  onBack,
}: AIEstimationEngineProps) {
  const statusLabel = estimate.status === 'ai_generated' ? 'AI Generated' : 'In Review'

  return (
    <div className="h-full flex flex-col bg-white dark:bg-slate-950" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Sticky header */}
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
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 shrink-0">
                  <Sparkles className="w-3 h-3" strokeWidth={2} />
                  {statusLabel}
                </span>
              </div>
              {estimate.clientName && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{estimate.clientName}</p>
              )}
            </div>
          </div>

          {/* Generation indicator */}
          {isGenerating && (
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Generating…</span>
            </div>
          )}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-5 py-6 space-y-8">
          {/* 1. Project Summary */}
          <section>
            <SectionHeading label={sectionLabels.summary} />
            {isSectionReady('summary', completedSections, isGenerating) && projectSummary ? (
              <ProjectSummaryCard summary={projectSummary} />
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
                <SectionShimmer lines={3} />
              </div>
            )}
          </section>

          {/* 2. Feature Breakdown */}
          <section>
            <SectionHeading label={sectionLabels.features} />
            {isSectionReady('features', completedSections, isGenerating) && features ? (
              <FeatureTable features={features} onExpandFeature={onExpandFeature} />
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
                <SectionShimmer lines={8} />
              </div>
            )}
          </section>

          {/* 3. Team Recommendation */}
          <section>
            <SectionHeading label={sectionLabels.team} />
            {isSectionReady('team', completedSections, isGenerating) && teamRecommendation ? (
              <TeamRecommendationCard recommendation={teamRecommendation} />
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
                <SectionShimmer lines={4} />
              </div>
            )}
          </section>

          {/* 4. Risk Assessment */}
          <section>
            <SectionHeading label={sectionLabels.risks} />
            {isSectionReady('risks', completedSections, isGenerating) && risks ? (
              <RiskTable risks={risks} />
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
                <SectionShimmer lines={5} />
              </div>
            )}
          </section>

          {/* 5. Comparable Projects */}
          <section>
            <SectionHeading label={sectionLabels.comparables} />
            {isSectionReady('comparables', completedSections, isGenerating) && comparableProjects ? (
              <ComparableProjectsSection projects={comparableProjects} onViewComparable={onViewComparable} />
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
                <SectionShimmer lines={4} />
              </div>
            )}
          </section>

          {/* 6. Clarification Questions */}
          <section>
            <SectionHeading label={sectionLabels.questions} />
            {isSectionReady('questions', completedSections, isGenerating) && clarificationQuestions ? (
              <ClarificationQuestionsSection questions={clarificationQuestions} />
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
                <SectionShimmer lines={4} />
              </div>
            )}
          </section>

          {/* Bottom spacer for action bar */}
          <div className="h-16" />
        </div>
      </div>

      {/* Bottom action bar */}
      <div className="shrink-0 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-5 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="text-xs text-slate-400 dark:text-slate-500">
            Generated by <span className="font-mono">{estimate.aiModelVersion}</span>
            {' · '}
            {new Date(estimate.aiEstimateGeneratedAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
            })}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onSaveAndClose}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Save className="w-3.5 h-3.5" strokeWidth={1.5} />
              Save & Close
            </button>
            <button
              onClick={onStartReview}
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Start Review
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionHeading({ label }: { label: string }) {
  return (
    <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
      {label}
    </h2>
  )
}
