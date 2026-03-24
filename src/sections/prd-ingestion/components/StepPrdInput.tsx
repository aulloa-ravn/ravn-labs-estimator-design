import { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Upload,
  FileText,
  ClipboardPaste,
  X,
  FileCheck,
} from "lucide-react";
import type { PrdSourceType } from "@/../product/sections/prd-ingestion/types";

interface StepPrdInputProps {
  onPasteText?: (text: string) => void;
  onUploadFile?: (file: File) => void;
  onBack?: () => void;
  onSaveAsDraft?: () => void;
}

const ACCEPTED_EXTENSIONS = [".pdf", ".docx", ".md"];
const ACCEPTED_MIME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/markdown",
];

export function StepPrdInput({
  onPasteText,
  onUploadFile,
  onBack,
  onSaveAsDraft,
}: StepPrdInputProps) {
  const [inputMethod, setInputMethod] = useState<PrdSourceType>("paste");
  const [pastedText, setPastedText] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canProceed =
    (inputMethod === "paste" && pastedText.trim().length > 50) ||
    (inputMethod === "upload" && selectedFile !== null);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && isValidFile(file)) {
      setSelectedFile(file);
    }
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file && isValidFile(file)) {
      setSelectedFile(file);
    }
  }

  function isValidFile(file: File): boolean {
    return (
      ACCEPTED_MIME_TYPES.includes(file.type) ||
      ACCEPTED_EXTENSIONS.some((ext) => file.name.toLowerCase().endsWith(ext))
    );
  }

  function handleSubmit() {
    if (inputMethod === "paste" && pastedText.trim()) {
      onPasteText?.(pastedText.trim());
    } else if (inputMethod === "upload" && selectedFile) {
      onUploadFile?.(selectedFile);
    }
  }

  function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/50 flex items-center justify-center mb-4">
          <ClipboardPaste
            className="w-5 h-5 text-indigo-600 dark:text-indigo-400"
            strokeWidth={1.5}
          />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
          Provide your PRD
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Paste the document content or upload a file. Claude will extract
          features, constraints, and ambiguities.
        </p>
      </div>

      {/* Input Method Toggle */}
      <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800/50 rounded-lg w-fit mb-6">
        {[
          {
            id: "paste" as PrdSourceType,
            label: "Paste Text",
            icon: ClipboardPaste,
          },
          { id: "upload" as PrdSourceType, label: "Upload File", icon: Upload },
        ].map((method) => (
          <button
            key={method.id}
            onClick={() => setInputMethod(method.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              inputMethod === method.id
                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            <method.icon className="w-4 h-4" strokeWidth={1.5} />
            {method.label}
          </button>
        ))}
      </div>

      {/* Paste Input */}
      {inputMethod === "paste" && (
        <div>
          <textarea
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste your PRD, feature spec, or project requirements here...&#10;&#10;Include as much detail as possible — project goals, feature descriptions, technical constraints, and timeline expectations. Claude will parse and structure it for estimation."
            rows={14}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm leading-relaxed placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors resize-none"
          />
          <div className="mt-2 flex items-center justify-between">
            <p className="text-xs text-slate-400 dark:text-slate-500">
              {pastedText.length > 0 ? (
                <>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {pastedText.trim().split(/\s+/).filter(Boolean).length}
                  </span>{" "}
                  words
                </>
              ) : (
                "Minimum ~50 characters for meaningful extraction"
              )}
            </p>
            {pastedText.length > 50 && (
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                Ready to parse
              </span>
            )}
          </div>
        </div>
      )}

      {/* Upload Input */}
      {inputMethod === "upload" && (
        <div>
          {!selectedFile ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`flex flex-col items-center justify-center py-16 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
                dragOver
                  ? "border-indigo-400 bg-indigo-50/50 dark:border-indigo-500 dark:bg-indigo-950/20"
                  : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/30"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                  dragOver
                    ? "bg-indigo-100 dark:bg-indigo-900/50"
                    : "bg-slate-100 dark:bg-slate-800"
                }`}
              >
                <Upload
                  className={`w-6 h-6 transition-colors ${
                    dragOver
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                  strokeWidth={1.5}
                />
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                {dragOver ? "Drop your file here" : "Drag and drop your PRD"}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                or click to browse · PDF, DOCX, or Markdown
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/markdown"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          ) : (
            <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                <FileCheck
                  className="w-5 h-5 text-emerald-600 dark:text-emerald-400"
                  strokeWidth={1.5}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                  {selectedFile.name}
                </p>
                <p
                  className="text-xs text-slate-400 dark:text-slate-500"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
              <button
                onClick={() => setSelectedFile(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-300 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="mt-8 flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={!canProceed}
          className={`flex items-center gap-2 px-5 py-2.5 ml-auto rounded-lg text-sm font-medium transition-all ${
            canProceed
              ? "bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 shadow-sm"
              : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed"
          }`}
        >
          Parse with Claude
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
