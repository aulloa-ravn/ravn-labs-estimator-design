import { useState, useEffect } from "react";
import type {
  HistoricalProject,
  ProjectType,
} from "@/../product/sections/historical-project-database/types";
import { X, Plus, Trash2 } from "lucide-react";

interface ProjectFormModalProps {
  isOpen: boolean;
  project?: HistoricalProject | null;
  availableTags: string[];
  availableTechStack: string[];
  onClose: () => void;
  onSave?: (data: Omit<HistoricalProject, "id" | "accuracyRatio">) => void;
  onUpdate?: (projectId: string, updates: Partial<HistoricalProject>) => void;
}

function TagInput({
  label,
  value,
  suggestions,
  onChange,
}: {
  label: string;
  value: string[];
  suggestions: string[];
  onChange: (val: string[]) => void;
}) {
  const [inputValue, setInputValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = suggestions.filter(
    (s) =>
      s.toLowerCase().includes(inputValue.toLowerCase()) && !value.includes(s),
  );

  const addTag = (tag: string) => {
    if (!value.includes(tag)) {
      onChange([...value, tag]);
    }
    setInputValue("");
    setShowSuggestions(false);
  };

  return (
    <div>
      <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
        {label}
      </label>
      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 dark:focus-within:border-indigo-500 transition-colors">
        <div className="flex flex-wrap gap-1 mb-1.5">
          {value.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400"
            >
              {tag}
              <button
                onClick={() => onChange(value.filter((v) => v !== tag))}
                className="hover:text-indigo-900 dark:hover:text-indigo-200"
              >
                <X className="w-2.5 h-2.5" strokeWidth={2.5} />
              </button>
            </span>
          ))}
        </div>
        <div className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && inputValue.trim()) {
                e.preventDefault();
                addTag(inputValue.trim());
              }
            }}
            placeholder={`Add ${label.toLowerCase()}…`}
            className="w-full text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 bg-transparent border-0 p-0 focus:outline-none"
          />
          {showSuggestions && inputValue && filtered.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 z-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg max-h-32 overflow-y-auto">
              {filtered.slice(0, 6).map((s) => (
                <button
                  key={s}
                  onClick={() => addTag(s)}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectFormModal({
  isOpen,
  project,
  availableTags,
  availableTechStack,
  onClose,
  onSave,
  onUpdate,
}: ProjectFormModalProps) {
  const isEdit = !!project;

  const [name, setName] = useState("");
  const [clientName, setClientName] = useState("");
  const [projectType, setProjectType] = useState<ProjectType>("web_app");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState<string[]>([]);
  const [estimatedHours, setEstimatedHours] = useState("");
  const [actualHours, setActualHours] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [roleMix, setRoleMix] = useState<
    Array<{ role: string; count: string }>
  >([{ role: "", count: "" }]);
  const [features, setFeatures] = useState<string[]>([""]);
  const [challenges, setChallenges] = useState("");
  const [lessonsLearned, setLessonsLearned] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setCompletedAt] = useState("");

  useEffect(() => {
    if (project) {
      setName(project.name);
      setClientName(project.clientName);
      setProjectType(project.projectType);
      setDescription(project.description);
      setTechStack(project.techStack);
      setEstimatedHours(String(project.estimatedHours));
      setActualHours(String(project.actualHours));
      setTeamSize(String(project.teamSize));
      setRoleMix(
        Object.entries(project.roleMix).map(([role, count]) => ({
          role,
          count: String(count),
        })),
      );
      setFeatures(project.features.map((f) => f.name));
      setChallenges(project.challenges);
      setLessonsLearned(project.lessonsLearned);
      setTags(project.tags);
      setStartDate(project.startDate);
      setCompletedAt(project.endDate ?? "");
    } else {
      setName("");
      setClientName("");
      setProjectType("web_app");
      setDescription("");
      setTechStack([]);
      setEstimatedHours("");
      setActualHours("");
      setTeamSize("");
      setRoleMix([{ role: "", count: "" }]);
      setFeatures([""]);
      setChallenges("");
      setLessonsLearned("");
      setTags([]);
      setStartDate("");
      setCompletedAt("");
    }
  }, [project, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      name,
      clientName,
      projectType,
      description,
      techStack,
      estimatedHours: Number(estimatedHours),
      actualHours: Number(actualHours),
      teamSize: Number(teamSize),
      roleMix: Object.fromEntries(
        roleMix
          .filter((r) => r.role && r.count)
          .map((r) => [r.role, Number(r.count)]),
      ),
      features: features
        .filter((f) => f.trim())
        .map((f, i) => ({ id: `hf-new-${i}`, name: f.trim() })),
      challenges,
      lessonsLearned,
      tags,
      startDate,
      endDate,
      createdAt: project?.createdAt ?? new Date().toISOString().split("T")[0],
    };

    if (isEdit && project) {
      onUpdate?.(project.id, data);
    } else {
      onSave?.(data);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 dark:bg-black/50 z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto pt-8 pb-8 px-4">
        <div
          className="relative w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {isEdit ? "Edit Project" : "Add Historical Project"}
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto"
          >
            {/* Project name & client */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                  Project Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
                  placeholder="e.g., Acme E-Commerce Rebuild"
                />
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                  Client Name
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
                  placeholder="e.g., Acme Corp"
                />
              </div>
            </div>

            {/* Project Type */}
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                Project Type
              </label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value as ProjectType)}
                className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
              >
                <option value="web_app">Web App</option>
                <option value="mobile_app">Mobile App</option>
                <option value="api">API</option>
                <option value="data_pipeline">Data Pipeline</option>
                <option value="integration">Integration</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors resize-none"
                placeholder="Describe the project scope, deliverables, and key outcomes…"
              />
            </div>

            {/* Tech Stack */}
            <TagInput
              label="Tech Stack"
              value={techStack}
              suggestions={availableTechStack}
              onChange={setTechStack}
            />

            {/* Hours & Team */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                  Estimated Hours
                </label>
                <input
                  type="number"
                  value={estimatedHours}
                  onChange={(e) => setEstimatedHours(e.target.value)}
                  required
                  min={1}
                  className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono tabular-nums placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
                  placeholder="1840"
                />
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                  Actual Hours
                </label>
                <input
                  type="number"
                  value={actualHours}
                  onChange={(e) => setActualHours(e.target.value)}
                  required
                  min={1}
                  className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono tabular-nums placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
                  placeholder="2180"
                />
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                  Team Size
                </label>
                <input
                  type="number"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  required
                  min={1}
                  className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono tabular-nums placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
                  placeholder="5"
                />
              </div>
            </div>

            {/* Role Mix */}
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                Role Mix
              </label>
              <div className="space-y-2">
                {roleMix.map((rm, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={rm.role}
                      onChange={(e) => {
                        const updated = [...roleMix];
                        updated[i] = { ...updated[i], role: e.target.value };
                        setRoleMix(updated);
                      }}
                      className="flex-1 px-3 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-colors"
                      placeholder="e.g., frontend"
                    />
                    <input
                      type="number"
                      value={rm.count}
                      onChange={(e) => {
                        const updated = [...roleMix];
                        updated[i] = { ...updated[i], count: e.target.value };
                        setRoleMix(updated);
                      }}
                      min={1}
                      className="w-16 px-3 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono tabular-nums placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-colors"
                      placeholder="#"
                    />
                    {roleMix.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setRoleMix(roleMix.filter((_, j) => j !== i))
                        }
                        className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setRoleMix([...roleMix, { role: "", count: "" }])
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                >
                  <Plus className="w-3 h-3" strokeWidth={2} />
                  Add role
                </button>
              </div>
            </div>

            {/* Features */}
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                Features Built
              </label>
              <div className="space-y-2">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-400 tabular-nums w-4 text-right shrink-0">
                      {i + 1}
                    </span>
                    <input
                      type="text"
                      value={f}
                      onChange={(e) => {
                        const updated = [...features];
                        updated[i] = e.target.value;
                        setFeatures(updated);
                      }}
                      className="flex-1 px-3 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-colors"
                      placeholder="Feature name"
                    />
                    {features.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setFeatures(features.filter((_, j) => j !== i))
                        }
                        className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setFeatures([...features, ""])}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                >
                  <Plus className="w-3 h-3" strokeWidth={2} />
                  Add feature
                </button>
              </div>
            </div>

            {/* Challenges & Lessons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                  Challenges
                </label>
                <textarea
                  value={challenges}
                  onChange={(e) => setChallenges(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-colors resize-none"
                  placeholder="What were the main challenges?"
                />
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                  Lessons Learned
                </label>
                <textarea
                  value={lessonsLearned}
                  onChange={(e) => setLessonsLearned(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-colors resize-none"
                  placeholder="What would you do differently?"
                />
              </div>
            </div>

            {/* Tags */}
            <TagInput
              label="Tags"
              value={tags}
              suggestions={availableTags}
              onChange={setTags}
            />

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 block">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setCompletedAt(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
          </form>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-5 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
            >
              {isEdit ? "Save Changes" : "Add Project"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
