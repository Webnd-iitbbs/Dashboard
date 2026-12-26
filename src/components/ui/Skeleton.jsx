import { cn } from "@/lib/utils";

export function Skeleton({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-[6px] bg-[var(--wd-gray)]/60",
        className
      )}
    />
  );
}

export function SkeletonCard({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] p-6 space-y-3",
        className
      )}
    >
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-8 w-1/2" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}

export function SkeletonStatGrid({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 5, columns = 4 }) {
  return (
    <div aria-hidden="true" className="w-full space-y-3">
      <div className="hidden md:block rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] overflow-hidden">
        <div className="border-b border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-3 flex gap-4">
          {Array.from({ length: columns }).map((_, c) => (
            <Skeleton key={c} className="h-3 flex-1" />
          ))}
        </div>
        <div className="divide-y divide-[var(--wd-gray)]">
          {Array.from({ length: rows }).map((_, r) => (
            <div key={r} className="h-[52px] px-4 flex items-center gap-4">
              {Array.from({ length: columns }).map((_, c) => (
                <Skeleton key={c} className="h-4 flex-1" />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="md:hidden space-y-3">
        {Array.from({ length: Math.min(rows, 3) }).map((_, i) => (
          <SkeletonCard key={i} className="p-4" />
        ))}
      </div>
    </div>
  );
}

export default Skeleton;
