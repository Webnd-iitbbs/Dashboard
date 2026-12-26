"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

export default function Textarea({
  label,
  error,
  id,
  rows = 4,
  className,
  containerClassName,
  disabled = false,
  ...props
}) {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const errorId = `${textareaId}-error`;

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", containerClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="wd-type-label text-[var(--wd-white)]"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "min-h-[112px] w-full rounded-[6px] bg-[var(--wd-surface)] border px-3.5 py-2.5 text-[var(--wd-white)] placeholder:text-[var(--wd-muted)] wd-type-body-sm transition-colors duration-150 resize-y",
          error
            ? "border-[var(--wd-danger)] focus:border-[var(--wd-danger)] focus:ring-2 focus:ring-[var(--wd-danger)]/25"
            : "border-[var(--wd-gray)] focus:border-[var(--wd-yellow)] focus:ring-2 focus:ring-[var(--wd-yellow)]/25",
          "focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
          className
        )}
        {...props}
      />

      {error && (
        <p id={errorId} className="wd-type-caption text-[var(--wd-danger)]">
          {error}
        </p>
      )}
    </div>
  );
}
