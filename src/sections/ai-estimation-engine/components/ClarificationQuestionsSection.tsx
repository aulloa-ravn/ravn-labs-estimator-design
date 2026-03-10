import type { ClarificationQuestion, ImpactLevel } from '@/../product/sections/ai-estimation-engine/types'
import { MessageCircleQuestion } from 'lucide-react'

interface ClarificationQuestionsSectionProps {
  questions: ClarificationQuestion[]
}

const impactStyles: Record<ImpactLevel, { label: string; dot: string }> = {
  high: { label: 'High impact', dot: 'bg-red-400 dark:bg-red-500' },
  medium: { label: 'Medium impact', dot: 'bg-amber-400 dark:bg-amber-500' },
  low: { label: 'Low impact', dot: 'bg-slate-300 dark:bg-slate-600' },
}

export function ClarificationQuestionsSection({ questions }: ClarificationQuestionsSectionProps) {
  if (questions.length === 0) return null

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800/60">
      {questions.map((q, index) => {
        const impact = impactStyles[q.impactLevel]

        return (
          <div key={q.id} className="px-5 py-4">
            <div className="flex items-start gap-3.5">
              {/* Number */}
              <div className="w-6 h-6 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{index + 1}</span>
              </div>

              <div className="flex-1 min-w-0">
                {/* Question */}
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                    {q.question}
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                    <div className={`w-2 h-2 rounded-full ${impact.dot}`} />
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-medium">{impact.label}</span>
                  </div>
                </div>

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
        )
      })}
    </div>
  )
}
