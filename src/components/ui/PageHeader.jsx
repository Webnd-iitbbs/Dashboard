import { cn } from "@/lib/utils";

export default function PageHeader({
  title,
  subtitle,
  actions,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6 md:mb-8",
        className
      )}
    >
      <div className="min-w-0">
        <h1 className="wd-type-page-title text-[var(--wd-white)]">{title}</h1>
        {subtitle && (
          <p className="mt-1 wd-type-body-sm text-[var(--wd-muted)]">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
