import { useState } from 'react'
import { ArrowRight, Briefcase, FileText } from 'lucide-react'

interface StepDetailsProps {
  initialTitle?: string
  initialClientName?: string
  onSubmit?: (details: { title: string; clientName?: string }) => void
  onSaveAsDraft?: () => void
}

export function StepDetails({
  initialTitle = '',
  initialClientName = '',
  onSubmit,
  onSaveAsDraft,
}: StepDetailsProps) {
  const [title, setTitle] = useState(initialTitle)
  const [clientName, setClientName] = useState(initialClientName)

  const canProceed = title.trim().length > 0

  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/50 flex items-center justify-center mb-4">
          <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
          Project Details
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Give this estimate a name so you can find it later.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-5">
        <div>
          <label
            htmlFor="project-title"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Project Name <span className="text-red-500">*</span>
          </label>
          <input
            id="project-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., E-Commerce Platform Redesign"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="client-name"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Client Name
            <span className="ml-1.5 text-xs font-normal text-slate-400 dark:text-slate-500">
              Optional
            </span>
          </label>
          <div className="relative">
            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" strokeWidth={1.5} />
            <input
              id="client-name"
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g., Meridian Retail"
              className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex items-center gap-3">
        <button
          onClick={() =>
            canProceed &&
            onSubmit?.({ title: title.trim(), clientName: clientName.trim() || undefined })
          }
          disabled={!canProceed}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            canProceed
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 shadow-sm'
              : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed'
          }`}
        >
          Continue
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </button>
        <button
          onClick={onSaveAsDraft}
          className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Save as Draft
        </button>
      </div>
    </div>
  )
}
