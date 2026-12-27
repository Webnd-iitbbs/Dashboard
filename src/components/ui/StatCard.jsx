import Link from "next/link";
import Card from "./Card";
import { cn } from "@/lib/utils";

export default function StatCard({
  label,
  value,
  context,
  icon: Icon,
  accent = false,
  href,
  className,
}) {
  const card = (
    <Card
      className={cn(
        "h-full flex flex-col justify-between gap-4",
        href && "hover:border-[var(--wd-yellow)]/40",
        className
      )}
    >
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

  if (href) {
    return (
      <Link
        href={href}
        className="block h-full rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
      >
        {card}
      </Link>
    );
  }

  return card;
}
