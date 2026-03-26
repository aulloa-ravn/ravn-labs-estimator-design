import { useState, useRef, useEffect } from 'react'
import { Search, X, ChevronDown, SlidersHorizontal } from 'lucide-react'

interface FilterBarProps {
  search: string
  selectedTags: string[]
  selectedTechStack: string[]
  availableTags: string[]
  availableTechStack: string[]
  accuracyRange: { min: number; max: number } | null
  hoursRange: { min: number; max: number } | null
  hasActiveFilters: boolean
  onSearchChange: (value: string) => void
  onTagsChange: (tags: string[]) => void
  onTechStackChange: (techStack: string[]) => void
  onAccuracyRangeChange: (range: { min: number; max: number } | null) => void
  onHoursRangeChange: (range: { min: number; max: number } | null) => void
  onClearAll: () => void
}

function MultiSelect({
  label,
  options,
  selected,
  onChange,
}: {
  label: string
  options: string[]
  selected: string[]
  onChange: (vals: string[]) => void
}) {
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const filtered = options.filter((o) =>
    o.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
          selected.length > 0
            ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
        }`}
      >
        {label}
        {selected.length > 0 && (
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-indigo-600 text-white text-[9px] font-bold">
            {selected.length}
          </span>
        )}
        <ChevronDown className="w-3 h-3 opacity-50" strokeWidth={2} />
      </button>

      {open && (
        <div className="absolute top-full mt-1 left-0 z-30 w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg shadow-slate-200/50 dark:shadow-slate-950/50 overflow-hidden">
          <div className="p-2 border-b border-slate-100 dark:border-slate-800">
            <input
              type="text"
              placeholder={`Filter ${label.toLowerCase()}…`}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-slate-800 border-0 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <div className="max-h-48 overflow-y-auto p-1">
            {filtered.length === 0 && (
              <p className="px-3 py-2 text-xs text-slate-400">No matches</p>
            )}
            {filtered.map((opt) => {
              const isSelected = selected.includes(opt)
              return (
                <button
                  key={opt}
                  onClick={() =>
                    onChange(
                      isSelected
                        ? selected.filter((s) => s !== opt)
                        : [...selected, opt]
                    )
                  }
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors ${
                    isSelected
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-600'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {isSelected && (
                      <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M2 6l3 3 5-5" />
                      </svg>
                    )}
                  </div>
                  <span className="truncate">{opt}</span>
                </button>
              )
            })}
          </div>
          {selected.length > 0 && (
            <div className="p-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => onChange([])}
                className="w-full text-center text-[10px] font-medium uppercase tracking-wider text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 py-1"
              >
                Clear {label}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function FilterBar({
  search,
  selectedTags,
  selectedTechStack,
  availableTags,
  availableTechStack,
  accuracyRange,
  hoursRange,
  hasActiveFilters,
  onSearchChange,
  onTagsChange,
  onTechStackChange,
  onAccuracyRangeChange,
  onHoursRangeChange,
  onClearAll,
}: FilterBarProps) {
  const [showAccuracy, setShowAccuracy] = useState(false)
  const [showHours, setShowHours] = useState(false)
  const accRef = useRef<HTMLDivElement>(null)
  const hoursRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (accRef.current && !accRef.current.contains(e.target as Node)) setShowAccuracy(false)
      if (hoursRef.current && !hoursRef.current.contains(e.target as Node)) setShowHours(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px] max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" strokeWidth={2} />
        <input
          type="text"
          placeholder="Search projects…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-8.5 pr-3 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
        />
        {search && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          >
            <X className="w-3 h-3" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Tags Filter */}
      <MultiSelect
        label="Tags"
        options={availableTags}
        selected={selectedTags}
        onChange={onTagsChange}
      />

      {/* Tech Stack Filter */}
      <MultiSelect
        label="Tech Stack"
        options={availableTechStack}
        selected={selectedTechStack}
        onChange={onTechStackChange}
      />

      {/* Accuracy Range */}
      <div className="relative" ref={accRef}>
        <button
          onClick={() => setShowAccuracy(!showAccuracy)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            accuracyRange
              ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
          }`}
        >
          <SlidersHorizontal className="w-3 h-3" strokeWidth={2} />
          Accuracy
          <ChevronDown className="w-3 h-3 opacity-50" strokeWidth={2} />
        </button>

        {showAccuracy && (
          <div className="absolute top-full mt-1 left-0 z-30 w-64 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg shadow-slate-200/50 dark:shadow-slate-950/50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Accuracy Range
            </p>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <label className="text-[10px] text-slate-400 mb-1 block">Min %</label>
                <input
                  type="number"
                  min={0}
                  max={200}
                  value={accuracyRange?.min ?? 0}
                  onChange={(e) =>
                    onAccuracyRangeChange({
                      min: Number(e.target.value),
                      max: accuracyRange?.max ?? 200,
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <span className="text-slate-300 dark:text-slate-600 mt-4">–</span>
              <div className="flex-1">
                <label className="text-[10px] text-slate-400 mb-1 block">Max %</label>
                <input
                  type="number"
                  min={0}
                  max={200}
                  value={accuracyRange?.max ?? 200}
                  onChange={(e) =>
                    onAccuracyRangeChange({
                      min: accuracyRange?.min ?? 0,
                      max: Number(e.target.value),
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>
            {accuracyRange && (
              <button
                onClick={() => {
                  onAccuracyRangeChange(null)
                  setShowAccuracy(false)
                }}
                className="mt-3 w-full text-center text-[10px] font-medium uppercase tracking-wider text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 py-1"
              >
                Clear
              </button>
            )}
          </div>
        )}
      </div>

      {/* Hours Range (Complexity/Size) */}
      <div className="relative" ref={hoursRef}>
        <button
          onClick={() => setShowHours(!showHours)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            hoursRange
              ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
          }`}
        >
          <SlidersHorizontal className="w-3 h-3" strokeWidth={2} />
          Size
          <ChevronDown className="w-3 h-3 opacity-50" strokeWidth={2} />
        </button>

        {showHours && (
          <div className="absolute top-full mt-1 right-0 z-30 w-64 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg shadow-slate-200/50 dark:shadow-slate-950/50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Estimated Hours Range
            </p>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <label className="text-[10px] text-slate-400 mb-1 block">Min hrs</label>
                <input
                  type="number"
                  min={0}
                  value={hoursRange?.min ?? 0}
                  onChange={(e) =>
                    onHoursRangeChange({
                      min: Number(e.target.value),
                      max: hoursRange?.max ?? 10000,
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <span className="text-slate-300 dark:text-slate-600 mt-4">–</span>
              <div className="flex-1">
                <label className="text-[10px] text-slate-400 mb-1 block">Max hrs</label>
                <input
                  type="number"
                  min={0}
                  value={hoursRange?.max ?? 10000}
                  onChange={(e) =>
                    onHoursRangeChange({
                      min: hoursRange?.min ?? 0,
                      max: Number(e.target.value),
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>
            {hoursRange && (
              <button
                onClick={() => {
                  onHoursRangeChange(null)
                  setShowHours(false)
                }}
                className="mt-3 w-full text-center text-[10px] font-medium uppercase tracking-wider text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 py-1"
              >
                Clear
              </button>
            )}
          </div>
        )}
      </div>

      {/* Clear All */}
      {hasActiveFilters && (
        <button
          onClick={onClearAll}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          <X className="w-3 h-3" strokeWidth={2} />
          Clear all
        </button>
      )}
    </div>
  )
}
