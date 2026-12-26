"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Select({
  label,
  error,
  options,
  id,
  className,
  containerClassName,
  disabled = false,
  children,
  ...props
}) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", containerClassName)}>
      {label && (
        <label
          htmlFor={selectId}
          className="wd-type-label text-[var(--wd-white)]"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <select
          id={selectId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-11 w-full appearance-none rounded-[6px] bg-[var(--wd-surface)] border pl-3.5 pr-10 text-[var(--wd-white)] wd-type-body-sm transition-colors duration-150 cursor-pointer",
            error
              ? "border-[var(--wd-danger)] focus:border-[var(--wd-danger)] focus:ring-2 focus:ring-[var(--wd-danger)]/25"
              : "border-[var(--wd-gray)] focus:border-[var(--wd-yellow)] focus:ring-2 focus:ring-[var(--wd-yellow)]/25",
            "focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
            className
          )}
          {...props}
        >
          {Array.isArray(options)
            ? options.map((opt) => (
                <option
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                  className="bg-[var(--wd-surface)] text-[var(--wd-white)]"
                >
                  {opt.label}
                </option>
              ))
            : children}
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3.5 text-[var(--wd-muted)]"
          aria-hidden="true"
        />
      </div>

      {error && (
        <p id={errorId} className="wd-type-caption text-[var(--wd-danger)]">
          {error}
        </p>
      )}
    </div>
  );
}
