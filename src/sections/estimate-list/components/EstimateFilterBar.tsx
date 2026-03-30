import { useState, useRef, useEffect } from "react";
import type {
  EstimateStatus,
  ProjectType,
  UserSummary,
} from "@/../product/sections/estimate-list/types";
import { Search, X, ChevronDown, Calendar } from "lucide-react";

interface EstimateFilterBarProps {
  search: string;
  selectedStatus: EstimateStatus | null;
  selectedReviewer: string | null;
  selectedProjectType: ProjectType | null;
  dateFrom: string;
  dateTo: string;
  availableReviewers: UserSummary[];
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (status: EstimateStatus | null) => void;
  onReviewerChange: (reviewerId: string | null) => void;
  onProjectTypeChange: (projectType: ProjectType | null) => void;
  onDateFromChange: (date: string) => void;
  onDateToChange: (date: string) => void;
  onClearAll: () => void;
}

const statusOptions: { value: EstimateStatus; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "ai_generated", label: "AI Generated" },
  { value: "in_review", label: "In Review" },
  { value: "finalized", label: "Finalized" },
  { value: "archived", label: "Archived" },
];

function Dropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string | null;
  options: { value: string; label: string }[];
  onChange: (value: string | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const selectedLabel = options.find((o) => o.value === value)?.label;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
          value
            ? "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400"
            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
        }`}
      >
        {selectedLabel ?? label}
        <ChevronDown className="w-3 h-3 opacity-50" strokeWidth={2} />
      </button>

      {open && (
        <div className="absolute top-full mt-1 left-0 z-30 w-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg shadow-slate-200/50 dark:shadow-slate-950/50 overflow-hidden py-1">
          {value && (
            <button
              onClick={() => {
                onChange(null);
                setOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-xs text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              All {label.toLowerCase()}s
            </button>
          )}
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-xs transition-colors ${
                value === opt.value
                  ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function DateRangeFilter({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
}: {
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (date: string) => void;
  onDateToChange: (date: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hasValue = dateFrom !== "" || dateTo !== "";

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
          hasValue
            ? "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400"
            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
        }`}
      >
        <Calendar className="w-3 h-3" strokeWidth={2} />
        {hasValue ? "Date filtered" : "Date Range"}
        <ChevronDown className="w-3 h-3 opacity-50" strokeWidth={2} />
      </button>

      {open && (
        <div className="absolute top-full mt-1 right-0 z-30 w-[330px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg shadow-slate-200/50 dark:shadow-slate-950/50 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Date Range
          </p>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="text-[10px] text-slate-400 mb-1 block">
                From
              </label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => onDateFromChange(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <span className="text-slate-300 dark:text-slate-600 mt-4">–</span>
            <div className="flex-1">
              <label className="text-[10px] text-slate-400 mb-1 block">
                To
              </label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => onDateToChange(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
          {hasValue && (
            <button
              onClick={() => {
                onDateFromChange("");
                onDateToChange("");
                setOpen(false);
              }}
              className="mt-3 w-full text-center text-[10px] font-medium uppercase tracking-wider text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 py-1"
            >
              Clear
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function EstimateFilterBar({
  search,
  selectedStatus,
  selectedReviewer,
  selectedProjectType,
  dateFrom,
  dateTo,
  availableReviewers,
  hasActiveFilters,
  onSearchChange,
  onStatusChange,
  onReviewerChange,
  onProjectTypeChange,
  onDateFromChange,
  onDateToChange,
  onClearAll,
}: EstimateFilterBarProps) {
  const reviewerOptions = availableReviewers.map((r) => ({
    value: r.id,
    label: r.name,
  }));

  const projectTypeOptions: { value: string; label: string }[] = [
    { value: "web_app", label: "Web App" },
    { value: "mobile_app", label: "Mobile App" },
    { value: "api", label: "API" },
    { value: "data_pipeline", label: "Data Pipeline" },
    { value: "integration", label: "Integration" },
    { value: "other", label: "Other" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px] max-w-xs">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400"
          strokeWidth={2}
        />
        <input
          type="text"
          placeholder="Search estimates..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-8.5 pr-3 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
        />
        {search && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          >
            <X className="w-3 h-3" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Status Filter */}
      <Dropdown
        label="Status"
        value={selectedStatus}
        options={statusOptions}
        onChange={(v) => onStatusChange(v as EstimateStatus | null)}
      />

      {/* Estimator Filter */}
      <Dropdown
        label="Estimator"
        value={selectedReviewer}
        options={reviewerOptions}
        onChange={onReviewerChange}
      />

      {/* Project Type Filter */}
      <Dropdown
        label="Type"
        value={selectedProjectType}
        options={projectTypeOptions}
        onChange={(v) => onProjectTypeChange(v as ProjectType | null)}
      />

      {/* Date Range Filter */}
      <DateRangeFilter
        dateFrom={dateFrom}
        dateTo={dateTo}
        onDateFromChange={onDateFromChange}
        onDateToChange={onDateToChange}
      />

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
  );
}
