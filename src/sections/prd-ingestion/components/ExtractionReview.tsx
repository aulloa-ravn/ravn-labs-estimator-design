import { useState } from 'react'
import {
  FileText, Layers, Shield, AlertTriangle, Lightbulb,
  Plus, ChevronDown, ChevronRight, ArrowRight, Sparkles
} from 'lucide-react'
import type {
  EstimationRequest,
  ExtractedFeature,
  TechnicalConstraint,
  Ambiguity,
  ImplicitRequirement,
} from '@/../product/sections/prd-ingestion/types'
import { FeatureCard } from './FeatureCard'
import { AmbiguityCard } from './AmbiguityCard'
import { ImplicitRequirementCard } from './ImplicitRequirementCard'

interface ExtractionReviewProps {
  estimationRequest: EstimationRequest
  extractedFeatures: ExtractedFeature[]
  technicalConstraints: TechnicalConstraint[]
  ambiguities: Ambiguity[]
  implicitRequirements: ImplicitRequirement[]
  prdContent?: string
  onFeatureUpdate?: (featureId: string, updates: Partial<ExtractedFeature>) => void
  onFeatureAdd?: (name: string, description: string) => void
  onFeatureRemove?: (featureId: string) => void
  onAmbiguityAnswer?: (ambiguityId: string, answer: string) => void
  onAmbiguityDismiss?: (ambiguityId: string) => void
  onImplicitRequirementAccept?: (requirementId: string) => void
  onImplicitRequirementDismiss?: (requirementId: string) => void
  onGenerateEstimate?: () => void
}

type MobileTab = 'original' | 'extracted'

const categoryLabels: Record<string, string> = {
  stack: 'Tech Stack',
  integration: 'Integration',
  security: 'Security',
  compliance: 'Compliance',
}

const categoryColors: Record<string, string> = {
  stack: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-400',
  integration: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-400',
  security: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400',
  compliance: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400',
}

export function ExtractionReview({
  estimationRequest,
  extractedFeatures,
  technicalConstraints,
  ambiguities,
  implicitRequirements,
  prdContent,
  onFeatureUpdate,
  onFeatureAdd,
  onFeatureRemove,
  onAmbiguityAnswer,
  onAmbiguityDismiss,
  onImplicitRequirementAccept,
  onImplicitRequirementDismiss,
  onGenerateEstimate,
}: ExtractionReviewProps) {
  const [mobileTab, setMobileTab] = useState<MobileTab>('extracted')
  const [showAddFeature, setShowAddFeature] = useState(false)
  const [newFeatureName, setNewFeatureName] = useState('')
  const [newFeatureDesc, setNewFeatureDesc] = useState('')
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    overview: true,
    features: true,
    constraints: true,
    ambiguities: true,
    implicit: true,
  })

  const inScopeFeatures = extractedFeatures.filter(f => f.inScope)
  const unresolvedAmbiguities = ambiguities.filter(a => a.status === 'unanswered')
  const pendingImplicit = implicitRequirements.filter(r => r.status === 'pending')

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleAddFeature = () => {
    if (newFeatureName.trim()) {
      onFeatureAdd?.(newFeatureName, newFeatureDesc)
      setNewFeatureName('')
      setNewFeatureDesc('')
      setShowAddFeature(false)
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
      <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:px-6 dark:border-slate-800 dark:bg-slate-950">
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">
            {estimationRequest.title}
          </h1>
          <div className="mt-0.5 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            {estimationRequest.clientName && <span>{estimationRequest.clientName}</span>}
            {estimationRequest.prdFileName && (
              <span className="flex items-center gap-1">
                <FileText className="h-3 w-3" />
                {estimationRequest.prdFileName}
              </span>
            )}
          </div>
        </div>
        <button
          onClick={onGenerateEstimate}
          disabled={inScopeFeatures.length === 0}
          className="flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles className="h-4 w-4" />
          Generate Estimate
          {unresolvedAmbiguities.length > 0 && (
            <span
              className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-amber-950"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              title={`${unresolvedAmbiguities.length} unresolved ambiguities`}
            >
              {unresolvedAmbiguities.length}
            </span>
          )}
        </button>
      </div>

      {/* Mobile tab toggle */}
      <div className="flex shrink-0 border-b border-slate-200 lg:hidden dark:border-slate-800">
        <button
          onClick={() => setMobileTab('original')}
          className={`flex-1 py-2.5 text-center text-xs font-medium transition-colors ${
            mobileTab === 'original'
              ? 'border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Original PRD
        </button>
        <button
          onClick={() => setMobileTab('extracted')}
          className={`flex-1 py-2.5 text-center text-xs font-medium transition-colors ${
            mobileTab === 'extracted'
              ? 'border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Extracted Structure
        </button>
      </div>

      {/* Side-by-side content */}
      <div className="flex min-h-0 flex-1">
        {/* Left: Original PRD */}
        <div className={`w-full overflow-y-auto border-r border-slate-200 bg-slate-50/50 lg:block lg:w-2/5 dark:border-slate-800 dark:bg-slate-950/50 ${mobileTab === 'original' ? 'block' : 'hidden'}`}>
          <div className="p-5 lg:p-6">
            <div className="mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4 text-slate-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Original PRD</h3>
            </div>
            <div className="prose prose-sm prose-slate max-w-none dark:prose-invert">
              <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {prdContent || 'No original PRD content available.'}
              </pre>
            </div>
          </div>
        </div>

        {/* Right: Extracted structure */}
        <div className={`w-full overflow-y-auto lg:block lg:w-3/5 ${mobileTab === 'extracted' ? 'block' : 'hidden'}`}>
          <div className="p-5 lg:p-6">

            {/* Project Overview */}
            <div className="mb-2">
              <SectionHeader
                id="overview"
                icon={<FileText className="h-4 w-4" />}
                title="Project Overview"
              />
              {expandedSections.overview && (
                <div className="mb-6 ml-6 space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">What</p>
                    <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">{estimationRequest.projectOverview.what}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">For Whom</p>
                    <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">{estimationRequest.projectOverview.forWhom}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Why</p>
                    <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">{estimationRequest.projectOverview.why}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Extracted Features */}
            <div className="mb-2">
              <SectionHeader
                id="features"
                icon={<Layers className="h-4 w-4" />}
                title="Extracted Features"
                count={inScopeFeatures.length}
              />
              {expandedSections.features && (
                <div className="mb-6 ml-6 space-y-2">
                  {extractedFeatures
                    .sort((a, b) => a.sortOrder - b.sortOrder)
                    .map((feature, idx) => (
                      <FeatureCard
                        key={feature.id}
                        feature={feature}
                        index={idx + 1}
                        onUpdate={onFeatureUpdate}
                        onRemove={onFeatureRemove}
                      />
                    ))}

                  {showAddFeature ? (
                    <div className="rounded-xl border border-indigo-200 bg-indigo-50/30 p-4 dark:border-indigo-800 dark:bg-indigo-950/20">
                      <input
                        type="text"
                        value={newFeatureName}
                        onChange={(e) => setNewFeatureName(e.target.value)}
                        placeholder="Feature name"
                        className="mb-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        autoFocus
                      />
                      <textarea
                        value={newFeatureDesc}
                        onChange={(e) => setNewFeatureDesc(e.target.value)}
                        placeholder="Description (optional)"
                        rows={2}
                        className="mb-3 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleAddFeature}
                          disabled={!newFeatureName.trim()}
                          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
                        >
                          Add Feature
                        </button>
                        <button
                          onClick={() => { setShowAddFeature(false); setNewFeatureName(''); setNewFeatureDesc('') }}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowAddFeature(true)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 py-2.5 text-xs font-medium text-slate-500 transition-colors hover:border-indigo-400 hover:bg-indigo-50/30 hover:text-indigo-600 dark:border-slate-700 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/20 dark:hover:text-indigo-400"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Feature
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Technical Constraints */}
            <div className="mb-2">
              <SectionHeader
                id="constraints"
                icon={<Shield className="h-4 w-4" />}
                title="Technical Constraints"
                count={technicalConstraints.length}
              />
              {expandedSections.constraints && (
                <div className="mb-6 ml-6 space-y-2">
                  {technicalConstraints.map((constraint) => (
                    <div
                      key={constraint.id}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <span className={`mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${categoryColors[constraint.category] || 'bg-slate-100 text-slate-600'}`}>
                        {categoryLabels[constraint.category] || constraint.category}
                      </span>
                      <p className="text-sm text-slate-700 dark:text-slate-300">{constraint.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Ambiguities */}
            <div className="mb-2">
              <SectionHeader
                id="ambiguities"
                icon={<AlertTriangle className="h-4 w-4" />}
                title="Ambiguities"
                count={ambiguities.length}
                badge={
                  unresolvedAmbiguities.length > 0 ? (
                    <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {unresolvedAmbiguities.length} unresolved
                    </span>
                  ) : undefined
                }
              />
              {expandedSections.ambiguities && (
                <div className="mb-6 ml-6 space-y-2">
                  {ambiguities.map((ambiguity) => (
                    <AmbiguityCard
                      key={ambiguity.id}
                      ambiguity={ambiguity}
                      onAnswer={onAmbiguityAnswer}
                      onDismiss={onAmbiguityDismiss}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Implicit Requirements */}
            <div className="mb-2">
              <SectionHeader
                id="implicit"
                icon={<Lightbulb className="h-4 w-4" />}
                title="Implicit Requirements"
                count={implicitRequirements.length}
                badge={
                  pendingImplicit.length > 0 ? (
                    <span className="rounded-full bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {pendingImplicit.length} pending
                    </span>
                  ) : undefined
                }
              />
              {expandedSections.implicit && (
                <div className="mb-6 ml-6 space-y-2">
                  {implicitRequirements.map((req) => (
                    <ImplicitRequirementCard
                      key={req.id}
                      requirement={req}
                      onAccept={onImplicitRequirementAccept}
                      onDismiss={onImplicitRequirementDismiss}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Ready to estimate?</p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{inScopeFeatures.length}</span> features in scope
                    {unresolvedAmbiguities.length > 0 && (
                      <> · <span className="text-amber-600 dark:text-amber-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{unresolvedAmbiguities.length}</span> unresolved ambiguities</>
                    )}
                    {pendingImplicit.length > 0 && (
                      <> · <span className="text-indigo-600 dark:text-indigo-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{pendingImplicit.length}</span> pending suggestions</>
                    )}
                  </p>
                </div>
                <button
                  onClick={onGenerateEstimate}
                  disabled={inScopeFeatures.length === 0}
                  className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Generate Estimate
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
