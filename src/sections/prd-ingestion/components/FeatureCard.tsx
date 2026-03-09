import { useState } from 'react'
import { GripVertical, Pencil, Trash2, X, Check, EyeOff } from 'lucide-react'
import type { ExtractedFeature } from '@/../product/sections/prd-ingestion/types'

interface FeatureCardProps {
  feature: ExtractedFeature
  index: number
  onUpdate?: (featureId: string, updates: Partial<ExtractedFeature>) => void
  onRemove?: (featureId: string) => void
}

export function FeatureCard({ feature, index, onUpdate, onRemove }: FeatureCardProps) {
  const [editing, setEditing] = useState(false)
  const [editName, setEditName] = useState(feature.name)
  const [editDescription, setEditDescription] = useState(feature.description)

  const handleSave = () => {
    onUpdate?.(feature.id, { name: editName, description: editDescription })
    setEditing(false)
  }

  const handleCancel = () => {
    setEditName(feature.name)
    setEditDescription(feature.description)
    setEditing(false)
  }

  if (editing) {
    return (
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/30 p-4 dark:border-indigo-800 dark:bg-indigo-950/20">
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="mb-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          rows={3}
          className="mb-3 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
        />
        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
          >
            <Check className="h-3 w-3" />
            Save
          </button>
          <button
            onClick={handleCancel}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-3 w-3" />
            Cancel
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => { onUpdate?.(feature.id, { inScope: !feature.inScope }); setEditing(false) }}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <EyeOff className="h-3 w-3" />
              {feature.inScope ? 'Mark Out of Scope' : 'Mark In Scope'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`group relative flex gap-3 rounded-xl border p-3.5 transition-all ${
      feature.inScope
        ? 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
        : 'border-dashed border-slate-200 bg-slate-50/50 opacity-60 dark:border-slate-800 dark:bg-slate-900/50'
    }`}>
      <div className="flex shrink-0 cursor-grab items-center text-slate-300 hover:text-slate-500 dark:text-slate-600 dark:hover:text-slate-400">
        <GripVertical className="h-4 w-4" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <span
            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {index}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h4 className={`text-sm font-medium ${feature.inScope ? 'text-slate-900 dark:text-slate-100' : 'text-slate-500 line-through dark:text-slate-400'}`}>
                {feature.name}
              </h4>
              {!feature.inScope && (
                <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  Out of scope
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {feature.description}
            </p>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-start gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          onClick={() => setEditing(true)}
          className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
          title="Edit feature"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onRemove?.(feature.id)}
          className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400"
          title="Remove feature"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
