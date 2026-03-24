import type { ClarificationQuestion } from '@/../product/sections/ai-estimation-engine/types'
import { MessageCircleQuestion } from 'lucide-react'

interface ClarificationQuestionsSectionProps {
  questions: ClarificationQuestion[]
}

export function ClarificationQuestionsSection({ questions }: ClarificationQuestionsSectionProps) {
  if (questions.length === 0) return null

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800/60">
      {questions.map((q, index) => (
        <div key={q.id} className="px-5 py-4">
          <div className="flex items-start gap-3.5">
            {/* Number */}
            <div className="w-6 h-6 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{index + 1}</span>
            </div>

            <div className="flex-1 min-w-0">
              {/* Question */}
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {q.question}
              </p>

              {/* Context */}
              <div className="mt-2 flex items-start gap-2">
                <MessageCircleQuestion className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {q.context}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
