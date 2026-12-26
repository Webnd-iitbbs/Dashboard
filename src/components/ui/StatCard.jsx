import Card from "./Card";
import { cn } from "@/lib/utils";

export default function StatCard({
  label,
  value,
  context,
  icon: Icon,
  accent = false,
  className,
}) {
  return (
    <Card className={cn("flex flex-col justify-between gap-4", className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="wd-type-caption text-[var(--wd-muted)]">{label}</span>
        {Icon && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] text-[var(--wd-yellow)]">
            <Icon size={16} aria-hidden="true" />
          </span>
        )}
      </div>

      <div>
        <div
          className={cn(
            "wd-type-stat",
            accent ? "text-[var(--wd-yellow)]" : "text-[var(--wd-white)]"
          )}
        >
          {value}
        </div>
        {context && (
          <p className="mt-1 wd-type-body-sm text-[var(--wd-muted)] truncate">
            {context}
          </p>
        )}
      </div>
    </Card>
  );
}
