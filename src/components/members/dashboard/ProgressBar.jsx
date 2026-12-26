"use client";

import { cn } from "@/lib/utils";

export default function ProgressBar({
  total = 10,
  completed = 0,
  showNumbers = true,
  className,
}) {
  const safeTotal = Math.max(total, 0);
  const safeCompleted = Math.min(Math.max(completed, 0), safeTotal);
  const percentage =
    safeTotal > 0 ? Math.min((safeCompleted / safeTotal) * 100, 100) : 0;

  return (
    <div className={cn("w-full space-y-2", className)}>
      {showNumbers && (
        <div className="flex items-center justify-between">
          <span className="wd-type-body-sm text-[var(--wd-muted)]">
            Progress
          </span>

          <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
            {safeCompleted}/{safeTotal}
          </span>
        </div>
      )}

      <div className="relative h-2.5 overflow-hidden rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)]">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-[var(--wd-yellow)] transition-all duration-200"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex justify-between wd-type-caption text-[var(--wd-muted)]">
        <span>{percentage.toFixed(0)}% Complete</span>
        <span>{safeTotal - safeCompleted} Remaining</span>
      </div>
    </div>
  );
}
