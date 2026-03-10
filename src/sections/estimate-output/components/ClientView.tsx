import type {
  FinalizedEstimate,
  OutputFeature,
  OutputRisk,
  OutputAssumption,
  OutputExclusion,
  OutputTimeline,
  Complexity,
} from '@/../product/sections/estimate-output/types'
import { Clock, Calendar, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react'

interface ClientViewProps {
  estimate: FinalizedEstimate
  features: OutputFeature[]
  risks: OutputRisk[]
  assumptions: OutputAssumption[]
  exclusions: OutputExclusion[]
  timeline: OutputTimeline[]
}

const complexityLabel: Record<Complexity, string> = {
  simple: 'Simple',
  moderate: 'Moderate',
  complex: 'Complex',
  very_complex: 'Very Complex',
}

export function ClientView({ estimate, features, risks, assumptions, exclusions, timeline }: ClientViewProps) {
  return (
    <div className="space-y-8">
      {/* Hero summary */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/20 dark:to-slate-900/50 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-1">{estimate.title}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Prepared for {estimate.clientName}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Estimated Hours</span>
              <p className="text-lg font-semibold font-mono text-slate-900 dark:text-slate-100">
                {estimate.totalHoursLow.toLocaleString()} – {estimate.totalHoursHigh.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Most likely: {estimate.totalHoursLikely.toLocaleString()} hours</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Timeline</span>
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {timeline.length > 0 ? `${timeline[timeline.length - 1].weeks.split('–')[1] || timeline[timeline.length - 1].weeks} weeks` : '—'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{timeline.length} phases</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Features</span>
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{features.length}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">across {new Set(features.map(f => f.category)).size} categories</p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature list */}
      <section>
        <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Scope of Work</h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800/60">
          {features.map(feature => (
            <div key={feature.id} className="px-5 py-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">{feature.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{feature.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm font-mono font-medium text-slate-700 dark:text-slate-300">
                    {feature.finalHoursLow}–{feature.finalHoursHigh}h
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5 capitalize">{complexityLabel[feature.finalComplexity]}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">Total Estimated Hours</span>
            <span className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
              {estimate.totalHoursLow.toLocaleString()} – {estimate.totalHoursHigh.toLocaleString()} hours
            </span>
          </div>
        </div>
      </section>

      {/* Timeline */}
      {timeline.length > 0 && (
        <section>
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Project Timeline</h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
            <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {timeline.map((phase, i) => (
                <div key={phase.id} className="px-5 py-4 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{i + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">{phase.phase}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{phase.description}</p>
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">Wk {phase.weeks}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Assumptions & Exclusions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section>
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Key Assumptions</h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
            <ul className="space-y-2.5">
              {assumptions.map(a => (
                <li key={a.id} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="text-sm text-slate-600 dark:text-slate-400">{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Exclusions</h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
            <ul className="space-y-2.5">
              {exclusions.map(x => (
                <li key={x.id} className="flex items-start gap-2.5">
                  <XCircle className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="text-sm text-slate-600 dark:text-slate-400">{x.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Risks (client-facing) */}
      <section>
        <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Risk Factors</h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 divide-y divide-slate-100 dark:divide-slate-800/60 overflow-hidden">
          {risks.map(risk => (
            <div key={risk.id} className="px-5 py-4 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" strokeWidth={1.5} />
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{risk.clientFacing}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
