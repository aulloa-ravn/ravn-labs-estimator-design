import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Plus,
  Trash2,
  Pencil,
  Check,
  X,
  AlertTriangle,
  Lightbulb,
  Lock,
  HelpCircle,
  Layers,
} from 'lucide-react'
import type {
  ParsedResult,
  ExtractedFeature,
  FeatureCategory,
} from '@/../product/sections/prd-ingestion/types'

interface StepReviewProps {
  prdContent: string
  parsedResult: ParsedResult
  onEditFeature?: (featureId: string, updates: Partial<ExtractedFeature>) => void
  onAddFeature?: () => void
  onRemoveFeature?: (featureId: string) => void
  onAddAmbiguity?: () => void
  onRemoveAmbiguity?: (ambiguityId: string) => void
  onProceedToEstimation?: () => void
  onBack?: () => void
  onSaveAsDraft?: () => void
}

const categoryConfig: Record<FeatureCategory, { label: string; className: string }> = {
  core: {
    label: 'Core',
    className: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  },
  supporting: {
    label: 'Supporting',
    className: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  },
  infrastructure: {
    label: 'Infrastructure',
    className: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
  },
}

export function StepReview({
  prdContent,
  parsedResult,
  onEditFeature,
  onAddFeature,
  onRemoveFeature,
  onAddAmbiguity,
  onRemoveAmbiguity,
  onProceedToEstimation,
  onBack,
  onSaveAsDraft,
}: StepReviewProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['features', 'ambiguities'])
  )
  const [editingFeature, setEditingFeature] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [editDesc, setEditDesc] = useState('')

  function toggleSection(section: string) {
    setExpandedSections((prev) => {
      const next = new Set(prev)
      if (next.has(section)) next.delete(section)
      else next.add(section)
      return next
    })
  }

  function startEditing(feature: ExtractedFeature) {
    setEditingFeature(feature.id)
    setEditName(feature.name)
    setEditDesc(feature.description)
  }

  function saveEditing(featureId: string) {
    onEditFeature?.(featureId, { name: editName, description: editDesc })
    setEditingFeature(null)
  }

  const { features, technicalConstraints, ambiguities, implicitRequirements, projectOverview } =
    parsedResult

  return (
    <div className="flex flex-col h-full">
      {/* Side-by-side layout */}
      <div className="flex-1 flex flex-col lg:flex-row gap-0 min-h-0">
        {/* Left Panel — Original PRD */}
        <div className="lg:w-2/5 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col min-h-0">
          <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 shrink-0">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Original PRD
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            <div className="prose prose-sm prose-slate dark:prose-invert max-w-none">
              {prdContent.split('\n').map((line, i) => {
                if (line.startsWith('# '))
                  return (
                    <h1 key={i} className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0 mb-3">
                      {line.slice(2)}
                    </h1>
                  )
                if (line.startsWith('## '))
                  return (
                    <h2 key={i} className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-5 mb-2">
                      {line.slice(3)}
                    </h2>
                  )
                if (line.startsWith('### '))
                  return (
                    <h3 key={i} className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-4 mb-1.5">
                      {line.slice(4)}
                    </h3>
                  )
                if (line.startsWith('- '))
                  return (
                    <p key={i} className="text-xs text-slate-600 dark:text-slate-400 pl-3 border-l-2 border-slate-200 dark:border-slate-700 my-1">
                      {line.slice(2)}
                    </p>
                  )
                if (line.trim() === '') return <div key={i} className="h-2" />
                return (
                  <p key={i} className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed my-1">
                    {line}
                  </p>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Panel — Extracted Structure */}
        <div className="lg:w-3/5 flex flex-col min-h-0">
          <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 shrink-0 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Extracted Structure
            </h3>
            <div className="flex items-center gap-3 text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <span className="text-slate-400 dark:text-slate-500">
                {features.length} features
              </span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-amber-600 dark:text-amber-400">
                {ambiguities.length} ambiguities
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {/* Project Overview */}
            <div className="bg-indigo-50/50 dark:bg-indigo-950/20 rounded-xl p-4 border border-indigo-100 dark:border-indigo-900/30">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {projectOverview}
              </p>
            </div>

            {/* Features */}
            <CollapsibleSection
              title="Features"
              icon={<Layers className="w-4 h-4" strokeWidth={1.5} />}
              count={features.length}
              expanded={expandedSections.has('features')}
              onToggle={() => toggleSection('features')}
            >
              <div className="space-y-2">
                {features.map((feature) => (
                  <div
                    key={feature.id}
                    className="group rounded-lg border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-3 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                  >
                    {editingFeature === feature.id ? (
                      <div className="space-y-2">
                        <input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-sm font-medium rounded-md border border-indigo-300 dark:border-indigo-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                        />
                        <textarea
                          value={editDesc}
                          onChange={(e) => setEditDesc(e.target.value)}
                          rows={2}
                          className="w-full px-2.5 py-1.5 text-xs rounded-md border border-indigo-300 dark:border-indigo-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 resize-none"
                        />
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => saveEditing(feature.id)}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700"
                          >
                            <Check className="w-3 h-3" strokeWidth={2.5} />
                            Save
                          </button>
                          <button
                            onClick={() => setEditingFeature(null)}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-md text-slate-500 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <X className="w-3 h-3" strokeWidth={2} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="text-sm font-medium text-slate-900 dark:text-slate-100">
                                {feature.name}
                              </h4>
                              <span
                                className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${categoryConfig[feature.category].className}`}
                              >
                                {categoryConfig[feature.category].label}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                              {feature.description}
                            </p>
                          </div>
                          <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                            <button
                              onClick={() => startEditing(feature)}
                              className="p-1.5 rounded-md text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:text-indigo-400 dark:hover:bg-indigo-950/30 transition-colors"
                            >
                              <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                            <button
                              onClick={() => onRemoveFeature?.(feature.id)}
                              className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-950/30 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
                <button
                  onClick={onAddFeature}
                  className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  Add a feature the AI missed
                </button>
              </div>
            </CollapsibleSection>

            {/* Technical Constraints */}
            <CollapsibleSection
              title="Technical Constraints"
              icon={<Lock className="w-4 h-4" strokeWidth={1.5} />}
              count={technicalConstraints.length}
              expanded={expandedSections.has('constraints')}
              onToggle={() => toggleSection('constraints')}
            >
              <div className="space-y-1.5">
                {technicalConstraints.map((tc) => (
                  <div
                    key={tc.id}
                    className="flex items-start gap-2.5 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/30"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {tc.description}
                    </p>
                  </div>
                ))}
              </div>
            </CollapsibleSection>

            {/* Ambiguities */}
            <CollapsibleSection
              title="Ambiguities"
              icon={<HelpCircle className="w-4 h-4" strokeWidth={1.5} />}
              count={ambiguities.length}
              expanded={expandedSections.has('ambiguities')}
              onToggle={() => toggleSection('ambiguities')}
              accentColor="amber"
            >
              <div className="space-y-2">
                {ambiguities.map((amb) => (
                  <div
                    key={amb.id}
                    className="group rounded-lg border border-amber-200 dark:border-amber-900/40 bg-amber-50/50 dark:bg-amber-950/10 p-3"
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" strokeWidth={2} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                          {amb.question}
                        </p>
                        <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
                          Impact: {amb.impact}
                        </p>
                      </div>
                      <button
                        onClick={() => onRemoveAmbiguity?.(amb.id)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-950/30 transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  onClick={onAddAmbiguity}
                  className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg border border-dashed border-amber-300 dark:border-amber-800 text-sm text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-400 dark:hover:border-amber-700 transition-colors"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  Add an ambiguity
                </button>
              </div>
            </CollapsibleSection>

            {/* Implicit Requirements */}
            <CollapsibleSection
              title="Implicit Requirements"
              icon={<Lightbulb className="w-4 h-4" strokeWidth={1.5} />}
              count={implicitRequirements.length}
              expanded={expandedSections.has('implicit')}
              onToggle={() => toggleSection('implicit')}
            >
              <div className="space-y-2">
                {implicitRequirements.map((req) => (
                  <div
                    key={req.id}
                    className="rounded-lg bg-slate-50 dark:bg-slate-800/30 p-3"
                  >
                    <h4 className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-0.5">
                      {req.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {req.description}
                    </p>
                  </div>
                ))}
              </div>
            </CollapsibleSection>
          </div>
        </div>
      </div>

      {/* Bottom Actions Bar */}
      <div className="shrink-0 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-5 py-3 flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          Back
        </button>
        <button
          onClick={onSaveAsDraft}
          className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Save as Draft
        </button>
        <div className="flex-1" />
        <button
          onClick={onProceedToEstimation}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 active:bg-indigo-800 shadow-sm transition-all"
        >
          Proceed to Estimation
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}

// --- Collapsible Section Sub-component ---

function CollapsibleSection({
  title,
  icon,
  count,
  expanded,
  onToggle,
  accentColor,
  children,
}: {
  title: string
  icon: React.ReactNode
  count: number
  expanded: boolean
  onToggle: () => void
  accentColor?: 'amber'
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      <button
        onClick={onToggle}
        className="flex items-center gap-2.5 w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
      >
        <span className={accentColor === 'amber' ? 'text-amber-500' : 'text-slate-400 dark:text-slate-500'}>
          {icon}
        </span>
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex-1">
          {title}
        </span>
        <span
          className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${
            accentColor === 'amber'
              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
              : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
          }`}
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {count}
        </span>
        {expanded ? (
          <ChevronDown className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
        ) : (
          <ChevronRight className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
        )}
      </button>
      {expanded && <div className="px-4 pb-4">{children}</div>}
    </div>
  )
}
