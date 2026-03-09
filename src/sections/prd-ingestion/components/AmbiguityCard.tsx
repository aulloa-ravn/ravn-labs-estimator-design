import { useState } from 'react'
import { AlertTriangle, Check, X, MessageSquare } from 'lucide-react'
import type { Ambiguity } from '@/../product/sections/prd-ingestion/types'

interface AmbiguityCardProps {
  ambiguity: Ambiguity
  onAnswer?: (ambiguityId: string, answer: string) => void
  onDismiss?: (ambiguityId: string) => void
}

export function AmbiguityCard({ ambiguity, onAnswer, onDismiss }: AmbiguityCardProps) {
  const [answerText, setAnswerText] = useState(ambiguity.answer || '')
  const [showInput, setShowInput] = useState(false)

  if (ambiguity.status === 'answered') {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900 dark:bg-emerald-950/20">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50">
            <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {ambiguity.question}
            </p>
            <div className="mt-2 rounded-lg bg-white/80 px-3 py-2 dark:bg-slate-900/50">
              <p className="text-sm text-slate-600 dark:text-slate-400">{ambiguity.answer}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (ambiguity.status === 'dismissed') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 opacity-50 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700">
            <X className="h-3 w-3 text-slate-500 dark:text-slate-400" />
          </div>
          <div>
            <p className="text-sm text-slate-500 line-through dark:text-slate-400">
              {ambiguity.question}
            </p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Dismissed — not applicable</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/50">
          <AlertTriangle className="h-3 w-3 text-amber-600 dark:text-amber-400" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            {ambiguity.question}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {ambiguity.context}
          </p>

          {showInput ? (
            <div className="mt-3">
              <textarea
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                rows={2}
                placeholder="Type your answer..."
                className="w-full resize-none rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-amber-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() => { if (answerText.trim()) onAnswer?.(ambiguity.id, answerText) }}
                  disabled={!answerText.trim()}
                  className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
                >
                  <Check className="h-3 w-3" />
                  Submit
                </button>
                <button
                  onClick={() => { setShowInput(false); setAnswerText('') }}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-amber-100 dark:hover:bg-amber-900/30"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => setShowInput(true)}
                className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <MessageSquare className="h-3 w-3" />
                Answer
              </button>
              <button
                onClick={() => onDismiss?.(ambiguity.id)}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-amber-100 dark:text-slate-400 dark:hover:bg-amber-900/30"
              >
                Not applicable
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
