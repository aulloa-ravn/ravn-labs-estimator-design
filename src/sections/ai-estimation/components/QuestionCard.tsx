import { useState } from 'react'
import { MessageCircleQuestion, Check, Send } from 'lucide-react'
import type { EstimateQuestion } from '@/../product/sections/ai-estimation/types'

interface QuestionCardProps {
  question: EstimateQuestion
  onAnswer?: (questionId: string, answer: string) => void
}

export function QuestionCard({ question, onAnswer }: QuestionCardProps) {
  const [isAnswering, setIsAnswering] = useState(false)
  const [draft, setDraft] = useState('')
  const isAnswered = question.status === 'answered'

  const handleSubmit = () => {
    if (draft.trim()) {
      onAnswer?.(question.id, draft.trim())
      setDraft('')
      setIsAnswering(false)
    }
  }

  return (
    <div className={`rounded-xl border bg-white dark:bg-slate-900 ${isAnswered ? 'border-slate-200 dark:border-slate-800' : 'border-amber-200 dark:border-amber-900/50'}`}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${isAnswered ? 'bg-emerald-100 dark:bg-emerald-950/50' : 'bg-amber-100 dark:bg-amber-950/50'}`}>
            {isAnswered ? (
              <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <MessageCircleQuestion className="h-3 w-3 text-amber-600 dark:text-amber-400" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{question.question}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{question.context}</p>

            {isAnswered && question.answer && (
              <div className="mt-3 rounded-lg bg-emerald-50/60 p-3 dark:bg-emerald-950/20">
                <p className="text-xs leading-relaxed text-emerald-800 dark:text-emerald-300">{question.answer}</p>
              </div>
            )}

            {!isAnswered && !isAnswering && (
              <div className="mt-3">
                <button
                  onClick={() => setIsAnswering(true)}
                  className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-100 dark:bg-amber-950/30 dark:text-amber-400 dark:hover:bg-amber-950/50"
                >
                  <Send className="h-3 w-3" />
                  Answer
                </button>
              </div>
            )}

            {!isAnswered && isAnswering && (
              <div className="mt-3">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type your answer..."
                  rows={2}
                  className="mb-2 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSubmit}
                    disabled={!draft.trim()}
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
                  >
                    Submit Answer
                  </button>
                  <button
                    onClick={() => { setIsAnswering(false); setDraft('') }}
                    className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
