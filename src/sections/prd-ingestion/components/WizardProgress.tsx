import { Check } from 'lucide-react'
import type { WizardStep } from '@/../product/sections/prd-ingestion/types'

interface WizardProgressProps {
  currentStep: WizardStep
  onStepChange?: (step: WizardStep) => void
}

const steps: { id: WizardStep; label: string; number: number }[] = [
  { id: 'details', label: 'Details', number: 1 },
  { id: 'prd-input', label: 'PRD Input', number: 2 },
  { id: 'review', label: 'Review', number: 3 },
]

function getStepIndex(step: WizardStep): number {
  return steps.findIndex((s) => s.id === step)
}

export function WizardProgress({ currentStep, onStepChange }: WizardProgressProps) {
  const currentIndex = getStepIndex(currentStep)

  return (
    <nav className="flex items-center gap-2">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex
        const isCurrent = index === currentIndex
        const isClickable = index < currentIndex

        return (
          <div key={step.id} className="flex items-center gap-2">
            <button
              onClick={() => isClickable && onStepChange?.(step.id)}
              disabled={!isClickable}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                isCurrent
                  ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-800'
                  : isCompleted
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400 cursor-pointer hover:bg-indigo-100 dark:hover:bg-indigo-950/50'
                    : 'bg-slate-100 text-slate-400 dark:bg-slate-800/50 dark:text-slate-500'
              }`}
            >
              {isCompleted ? (
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              ) : (
                <span
                  className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isCurrent
                      ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                      : 'bg-slate-300 text-slate-500 dark:bg-slate-600 dark:text-slate-400'
                  }`}
                >
                  {step.number}
                </span>
              )}
              <span className="hidden sm:inline">{step.label}</span>
            </button>
            {index < steps.length - 1 && (
              <div
                className={`w-8 h-px ${
                  index < currentIndex
                    ? 'bg-indigo-300 dark:bg-indigo-700'
                    : 'bg-slate-200 dark:bg-slate-700'
                }`}
              />
            )}
          </div>
        )
      })}
    </nav>
  )
}
