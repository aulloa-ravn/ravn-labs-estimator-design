import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'

interface ProcessingStep {
  step: number
  message: string
  progress: number
}

interface EstimationProcessingViewProps {
  steps: ProcessingStep[]
}

export function EstimationProcessingView({ steps }: EstimationProcessingViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex >= steps.length - 1) return
    const timer = setTimeout(() => setCurrentIndex((i) => i + 1), 1800)
    return () => clearTimeout(timer)
  }, [currentIndex, steps.length])

  const current = steps[currentIndex]

  return (
    <div className="h-full flex items-center justify-center bg-white dark:bg-slate-950" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="max-w-md mx-auto text-center py-20">
        {/* Animated icon */}
        <div className="relative w-16 h-16 mx-auto mb-8">
          <div className="absolute inset-0 rounded-2xl bg-indigo-100 dark:bg-indigo-950/50 animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-7 h-7 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
          </div>
        </div>

        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
          Generating estimate
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
          {current?.message || 'Processing...'}
        </p>

        {/* Progress bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${current?.progress || 0}%` }}
          />
        </div>

        {/* Step indicators */}
        <div className="mt-6 flex flex-col items-start gap-2.5 text-left max-w-xs mx-auto">
          {steps.map((step, i) => (
            <div key={step.step} className="flex items-center gap-2.5">
              <div
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  i < currentIndex
                    ? 'bg-indigo-500'
                    : i === currentIndex
                      ? 'bg-indigo-400 animate-pulse'
                      : 'bg-slate-200 dark:bg-slate-700'
                }`}
              />
              <span
                className={`text-xs transition-colors duration-300 ${
                  i <= currentIndex
                    ? 'text-slate-700 dark:text-slate-300'
                    : 'text-slate-400 dark:text-slate-600'
                }`}
              >
                {step.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
