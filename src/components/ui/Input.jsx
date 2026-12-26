"use client";

import { useId } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Input({
  label,
  error,
  variant = "default",
  id,
  className,
  containerClassName,
  disabled = false,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const isSearch = variant === "search";

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="wd-type-label text-[var(--wd-white)]"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {isSearch && (
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 text-[var(--wd-muted)]"
            aria-hidden="true"
          />
        )}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-11 w-full bg-[var(--wd-surface)] border text-[var(--wd-white)] placeholder:text-[var(--wd-muted)] wd-type-body-sm transition-colors duration-150",
            isSearch ? "rounded-full pl-10 pr-4" : "rounded-[6px] px-3.5",
            error
              ? "border-[var(--wd-danger)] focus:border-[var(--wd-danger)] focus:ring-2 focus:ring-[var(--wd-danger)]/25"
              : "border-[var(--wd-gray)] focus:border-[var(--wd-yellow)] focus:ring-2 focus:ring-[var(--wd-yellow)]/25",
            "focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
            className
          )}
          {...props}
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
