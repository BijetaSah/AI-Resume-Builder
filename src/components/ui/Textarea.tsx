import { useId, type ComponentProps, type ReactNode } from "react";
import { AlertCircle } from "lucide-react";

export interface TextareaProps extends ComponentProps<"textarea"> {
  label: string;
  error?: string;
  hint?: string;
  /** Current length, shown as a counter next to the label */
  count?: number;
  /** Extra control shown at the end of the label row, e.g. a "Write with AI" button */
  action?: ReactNode;
}

export default function Textarea({
  label,
  error,
  hint,
  count,
  action,
  maxLength,
  required,
  className = "",
  id,
  rows = 4,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={inputId} className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
        <div className="flex items-center gap-3">
          {count !== undefined && (
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {count}
              {maxLength ? ` / ${maxLength}` : ""}
            </span>
          )}
          {action}
        </div>
      </div>
      <textarea
        id={inputId}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={`mt-1.5 block w-full resize-y rounded-lg border bg-white dark:bg-slate-900 px-3 py-2.5 text-sm text-slate-900 dark:text-white shadow-sm transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:outline-none ${
          error
            ? "border-rose-400 dark:border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20"
            : "border-slate-300 dark:border-slate-700 focus:border-violet-500 focus:ring-violet-500/20"
        }`}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${inputId}-hint`} className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
