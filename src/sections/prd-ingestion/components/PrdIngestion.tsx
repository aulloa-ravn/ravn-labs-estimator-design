import type { PrdIngestionProps } from '@/../product/sections/prd-ingestion/types'
import { PrdUpload } from './PrdUpload'
import { ExtractionReview } from './ExtractionReview'

export function PrdIngestion({
  estimationRequest,
  extractedFeatures,
  technicalConstraints,
  ambiguities,
  implicitRequirements,
  prdContent,
  onFileUpload,
  onTextPaste,
  onFeatureUpdate,
  onFeatureAdd,
  onFeatureRemove,
  onFeatureReorder,
  onAmbiguityAnswer,
  onAmbiguityDismiss,
  onImplicitRequirementAccept,
  onImplicitRequirementDismiss,
  onGenerateEstimate,
}: PrdIngestionProps) {
  // Show upload screen when no estimation request exists yet
  if (!estimationRequest || estimationRequest.status === 'uploading') {
    return (
      <div className="flex h-full items-center justify-center">
        <PrdUpload
          onFileUpload={onFileUpload}
          onTextPaste={onTextPaste}
        />
      </div>
    )
  }

  // Show parsing loading state
  if (estimationRequest.status === 'parsing') {
    return (
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-950">
          <div>
            <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100">{estimationRequest.title}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Parsing PRD...</p>
          </div>
        </div>
        <div className="flex flex-1">
          <div className="w-2/5 border-r border-slate-200 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-950/50">
            <div className="h-4 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
            <div className="mt-4 space-y-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-3 animate-pulse rounded bg-slate-200 dark:bg-slate-700" style={{ width: `${60 + Math.random() * 40}%`, animationDelay: `${i * 100}ms` }} />
              ))}
            </div>
          </div>
          <div className="w-3/5 p-6">
            <div className="space-y-6">
              {/* Skeleton overview */}
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="mb-3 h-3 w-28 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
                <div className="space-y-2">
                  <div className="h-3 animate-pulse rounded bg-slate-200 dark:bg-slate-700" style={{ width: '90%' }} />
                  <div className="h-3 animate-pulse rounded bg-slate-200 dark:bg-slate-700" style={{ width: '75%' }} />
                </div>
              </div>
              {/* Skeleton features */}
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800" style={{ animationDelay: `${(i + 3) * 150}ms` }}>
                  <div className="mb-2 h-4 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
                  <div className="h-3 animate-pulse rounded bg-slate-200 dark:bg-slate-700" style={{ width: '85%' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Show error state
  if (estimationRequest.status === 'error') {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 dark:bg-red-950/50">
            <svg className="h-6 w-6 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
          </div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Failed to parse PRD</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Something went wrong while parsing the document. Please try again or paste the content directly.
          </p>
          <button
            onClick={() => onTextPaste?.('', '', '')}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  // Show review screen
  return (
    <ExtractionReview
      estimationRequest={estimationRequest}
      extractedFeatures={extractedFeatures}
      technicalConstraints={technicalConstraints}
      ambiguities={ambiguities}
      implicitRequirements={implicitRequirements}
      prdContent={prdContent}
      onFeatureUpdate={onFeatureUpdate}
      onFeatureAdd={onFeatureAdd}
      onFeatureRemove={onFeatureRemove}
      onAmbiguityAnswer={onAmbiguityAnswer}
      onAmbiguityDismiss={onAmbiguityDismiss}
      onImplicitRequirementAccept={onImplicitRequirementAccept}
      onImplicitRequirementDismiss={onImplicitRequirementDismiss}
      onGenerateEstimate={onGenerateEstimate}
    />
  )
}
