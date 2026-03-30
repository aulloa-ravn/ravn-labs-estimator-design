import { useState, useRef, useEffect } from 'react'
import type {
  Estimate,
  EstimateStatus,
  ConfidenceLevel,
  SortField,
  SortDirection,
} from '@/../product/sections/estimate-list/types'
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  UserPlus,
  Archive,
  Trash2,
  FileText,
  Sparkles,
  Eye,
  CheckCircle2,
  Archive as ArchiveIcon,
} from 'lucide-react'

interface EstimateTableProps {
  estimates: Estimate[]
  sort: { field: SortField; direction: SortDirection }
  onSort: (field: SortField) => void
  onEstimateClick?: (estimateId: string) => void
  onAssignReviewer?: (estimateId: string, reviewerId: string) => void
  onArchive?: (estimateId: string) => void
  onDelete?: (estimateId: string) => void
}

const statusConfig: Record<
  EstimateStatus,
  { label: string; icon: typeof FileText; dot: string; badge: string }
> = {
  draft: {
    label: 'Draft',
    icon: FileText,
    dot: 'bg-slate-400',
    badge:
      'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400',
  },
  ai_generated: {
    label: 'AI Generated',
    icon: Sparkles,
    dot: 'bg-blue-500',
    badge:
      'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400',
  },
  in_review: {
    label: 'In Review',
    icon: Eye,
    dot: 'bg-amber-500',
    badge:
      'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
  },
  finalized: {
    label: 'Finalized',
    icon: CheckCircle2,
    dot: 'bg-emerald-500',
    badge:
      'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
  },
  archived: {
    label: 'Archived',
    icon: ArchiveIcon,
    dot: 'bg-slate-400 dark:bg-slate-600',
    badge:
      'bg-slate-50 text-slate-500 dark:bg-slate-800/50 dark:text-slate-500',
  },
}

const confidenceConfig: Record<
  ConfidenceLevel,
  { label: string; color: string }
> = {
  high: { label: 'High', color: 'text-emerald-600 dark:text-emerald-400' },
  medium: { label: 'Med', color: 'text-amber-600 dark:text-amber-400' },
  low: { label: 'Low', color: 'text-red-500 dark:text-red-400' },
}

function SortableHeader({
  label,
  field,
  currentField,
  currentDirection,
  onSort,
  align = 'left',
}: {
  label: string
  field: SortField
  currentField: SortField
  currentDirection: SortDirection
  onSort: (field: SortField) => void
  align?: 'left' | 'right'
}) {
  const isActive = currentField === field
  const Icon = isActive
    ? currentDirection === 'asc'
      ? ArrowUp
      : ArrowDown
    : ArrowUpDown

  return (
    <button
      onClick={() => onSort(field)}
      className={`group inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
        align === 'right' ? 'flex-row-reverse' : ''
      } ${
        isActive
          ? 'text-indigo-600 dark:text-indigo-400'
          : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
      }`}
    >
      {label}
      <Icon
        className={`w-3 h-3 transition-opacity ${
          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
        }`}
        strokeWidth={2}
      />
    </button>
  )
}

function RowActionsMenu({
  estimate,
  onAssignReviewer,
  onArchive,
  onDelete,
}: {
  estimate: Estimate
  onAssignReviewer?: (estimateId: string, reviewerId: string) => void
  onArchive?: (estimateId: string) => void
  onDelete?: (estimateId: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
        setConfirmDelete(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={(e) => {
          e.stopPropagation()
          setOpen(!open)
          setConfirmDelete(false)
        }}
        className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        <MoreHorizontal className="w-4 h-4" strokeWidth={1.5} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 z-30 w-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg shadow-slate-200/50 dark:shadow-slate-950/50 overflow-hidden py-1">
          {estimate.status !== 'archived' && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onAssignReviewer?.(estimate.id, '')
                  setOpen(false)
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
                Assign Estimator
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onArchive?.(estimate.id)
                  setOpen(false)
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Archive className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
                Archive
              </button>
            </>
          )}

          {!confirmDelete ? (
            <button
              onClick={(e) => {
                e.stopPropagation()
                setConfirmDelete(true)
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              Delete
            </button>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete?.(estimate.id)
                setOpen(false)
                setConfirmDelete(false)
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-red-700 bg-red-50 dark:text-red-300 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-950/60 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              Confirm delete
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function EstimateTable({
  estimates,
  sort,
  onSort,
  onEstimateClick,
  onAssignReviewer,
  onArchive,
  onDelete,
}: EstimateTableProps) {
  if (estimates.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30 p-16 text-center">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center mx-auto mb-4">
          <FileText className="w-7 h-7 text-indigo-600 dark:text-indigo-400" strokeWidth={1.5} />
        </div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
          No estimates yet
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Create your first estimate by clicking "New Estimate" in the sidebar. Upload a PRD and let the AI generate a structured first-pass estimate.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
      {/* Desktop table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <th className="text-left px-4 py-3">
                <SortableHeader
                  label="Project"
                  field="title"
                  currentField={sort.field}
                  currentDirection={sort.direction}
                  onSort={onSort}
                />
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Client
                </span>
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Type
                </span>
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Status
                </span>
              </th>
              <th className="text-right px-4 py-3">
                <SortableHeader
                  label="Hours"
                  field="totalHoursLikely"
                  currentField={sort.field}
                  currentDirection={sort.direction}
                  onSort={onSort}
                  align="right"
                />
              </th>
              <th className="text-center px-4 py-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Confidence
                </span>
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Estimator
                </span>
              </th>
              <th className="text-right px-4 py-3">
                <SortableHeader
                  label="Created"
                  field="createdAt"
                  currentField={sort.field}
                  currentDirection={sort.direction}
                  onSort={onSort}
                  align="right"
                />
              </th>
              <th className="w-10 px-2 py-3" />
            </tr>
          </thead>
          <tbody>
            {estimates.map((estimate, i) => {
              const sc = statusConfig[estimate.status]

              return (
                <tr
                  key={estimate.id}
                  onClick={() => onEstimateClick?.(estimate.id)}
                  className={`cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                    i < estimates.length - 1
                      ? 'border-b border-slate-50 dark:border-slate-800/50'
                      : ''
                  }`}
                >
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {estimate.title}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {estimate.clientName ?? (
                        <span className="text-slate-400 dark:text-slate-600 italic">
                          Internal
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {estimate.projectType ? (
                      <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 capitalize">
                        {estimate.projectType.replace('_', ' ')}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 dark:text-slate-600">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${sc.badge}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                      {sc.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {estimate.totalHoursLikely != null ? (
                      <span className="text-sm tabular-nums text-slate-700 dark:text-slate-300 font-mono">
                        {estimate.totalHoursLikely.toLocaleString()}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 dark:text-slate-600">
                        —
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {estimate.overallConfidence ? (
                      <span
                        className={`text-xs font-semibold ${
                          confidenceConfig[estimate.overallConfidence].color
                        }`}
                      >
                        {confidenceConfig[estimate.overallConfidence].label}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 dark:text-slate-600">
                        —
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {estimate.reviewer ? (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
                          <span className="text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">
                            {estimate.reviewer.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')
                              .toUpperCase()
                              .slice(0, 2)}
                          </span>
                        </div>
                        <span className="text-xs text-slate-600 dark:text-slate-400 truncate max-w-[100px]">
                          {estimate.reviewer.name}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 dark:text-slate-600 italic">
                        Unassigned
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {formatDate(estimate.createdAt)}
                    </span>
                  </td>
                  <td className="px-2 py-3">
                    <RowActionsMenu
                      estimate={estimate}
                      onAssignReviewer={onAssignReviewer}
                      onArchive={onArchive}
                      onDelete={onDelete}
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="lg:hidden divide-y divide-slate-100 dark:divide-slate-800">
        {estimates.map((estimate) => {
          const sc = statusConfig[estimate.status]

          return (
            <div
              key={estimate.id}
              onClick={() => onEstimateClick?.(estimate.id)}
              className="cursor-pointer px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    {estimate.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {estimate.clientName ?? (
                      <span className="italic">Internal</span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${sc.badge}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                    {sc.label}
                  </span>
                  <RowActionsMenu
                    estimate={estimate}
                    onAssignReviewer={onAssignReviewer}
                    onArchive={onArchive}
                    onDelete={onDelete}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                {estimate.totalHoursLikely != null && (
                  <>
                    <span className="font-mono tabular-nums">
                      {estimate.totalHoursLikely.toLocaleString()} hrs
                    </span>
                    <span>·</span>
                  </>
                )}
                {estimate.overallConfidence && (
                  <>
                    <span
                      className={`font-semibold ${
                        confidenceConfig[estimate.overallConfidence].color
                      }`}
                    >
                      {confidenceConfig[estimate.overallConfidence].label} confidence
                    </span>
                    <span>·</span>
                  </>
                )}
                <span>{formatDate(estimate.createdAt)}</span>
              </div>
              {estimate.reviewer && (
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
                    <span className="text-[8px] font-semibold text-indigo-700 dark:text-indigo-300">
                      {estimate.reviewer.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .slice(0, 2)}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {estimate.reviewer.name}
                  </span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
