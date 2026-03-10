import type { TeamRecommendation } from '@/../product/sections/ai-estimation-engine/types'
import { Users, UserCheck, Star, Lightbulb } from 'lucide-react'

interface TeamRecommendationCardProps {
  recommendation: TeamRecommendation
}

const roleColors: Record<string, string> = {
  frontend: 'bg-sky-500 dark:bg-sky-400',
  backend: 'bg-violet-500 dark:bg-violet-400',
  fullstack: 'bg-indigo-500 dark:bg-indigo-400',
  devops: 'bg-teal-500 dark:bg-teal-400',
  design: 'bg-pink-500 dark:bg-pink-400',
  qa: 'bg-amber-500 dark:bg-amber-400',
}

export function TeamRecommendationCard({ recommendation }: TeamRecommendationCardProps) {
  const totalPeople = Object.values(recommendation.roleMix).reduce((sum, n) => sum + n, 0)

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
      <div className="p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Team Size Highlight */}
          <div className="flex items-center gap-5 lg:w-48 shrink-0">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
              <Users className="w-7 h-7 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-3xl font-semibold text-slate-900 dark:text-slate-100 font-mono">
                {recommendation.teamSize}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide font-medium">Engineers</div>
            </div>
          </div>

          {/* Role Mix Visualization */}
          <div className="flex-1 space-y-4">
            {/* Role bar */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <UserCheck className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Role Mix</span>
              </div>
              <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
                {Object.entries(recommendation.roleMix).map(([role, count]) => (
                  <div
                    key={role}
                    className={`${roleColors[role] || 'bg-slate-400'} transition-all duration-500`}
                    style={{ flex: count / totalPeople }}
                    title={`${role}: ${count}`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-2">
                {Object.entries(recommendation.roleMix).map(([role, count]) => (
                  <div key={role} className="flex items-center gap-1.5">
                    <div className={`w-2.5 h-2.5 rounded-full ${roleColors[role] || 'bg-slate-400'}`} />
                    <span className="text-xs text-slate-600 dark:text-slate-400 capitalize">{role}</span>
                    <span className="text-xs font-mono text-slate-400 dark:text-slate-500">×{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-500" strokeWidth={1.5} />
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Seniority</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {recommendation.seniorityNotes}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" strokeWidth={1.5} />
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Specialists</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {recommendation.specialistNeeds}
                </p>
              </div>
            </div>

            {/* Reasoning */}
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed italic">
              {recommendation.reasoning}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
