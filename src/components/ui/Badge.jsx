import { cn } from "@/lib/utils";

const VARIANT_STYLES = {
  muted: "bg-[var(--wd-muted)]/10 text-[var(--wd-muted)] border-[var(--wd-muted)]/20",
  pending: "bg-[var(--wd-muted)]/10 text-[var(--wd-muted)] border-[var(--wd-muted)]/20",
  yellow: "bg-[var(--wd-yellow)]/10 text-[var(--wd-yellow)] border-[var(--wd-yellow)]/20",
  submitted: "bg-[var(--wd-yellow)]/10 text-[var(--wd-yellow)] border-[var(--wd-yellow)]/20",
  under_review: "bg-[var(--wd-yellow)]/10 text-[var(--wd-yellow)] border-[var(--wd-yellow)]/20",
  success: "bg-[var(--wd-success)]/10 text-[var(--wd-success)] border-[var(--wd-success)]/20",
  completed: "bg-[var(--wd-success)]/10 text-[var(--wd-success)] border-[var(--wd-success)]/20",
  approved: "bg-[var(--wd-success)]/10 text-[var(--wd-success)] border-[var(--wd-success)]/20",
  active: "bg-[var(--wd-success)]/10 text-[var(--wd-success)] border-[var(--wd-success)]/20",
  danger: "bg-[var(--wd-danger)]/10 text-[var(--wd-danger)] border-[var(--wd-danger)]/20",
  rejected: "bg-[var(--wd-danger)]/10 text-[var(--wd-danger)] border-[var(--wd-danger)]/20",
  overdue: "bg-[var(--wd-danger)]/10 text-[var(--wd-danger)] border-[var(--wd-danger)]/20",
  suspended: "bg-[var(--wd-danger)]/10 text-[var(--wd-danger)] border-[var(--wd-danger)]/20",
};

const DEFAULT_LABELS = {
  PENDING: "Pending",
  SUBMITTED: "Submitted",
  UNDER_REVIEW: "Under Review",
  COMPLETED: "Completed",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  OVERDUE: "Overdue",
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
};

export default function Badge({
  variant,
  status,
  className,
  children,
}) {
  const normalizedKey = (variant || status || "muted")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_");

  const label =
    children ||
    DEFAULT_LABELS[String(status || variant || "").toUpperCase()] ||
    String(status || variant || "Status");

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 wd-type-caption whitespace-nowrap",
        VARIANT_STYLES[normalizedKey] || VARIANT_STYLES.muted,
        className
      )}
    >
      {label}
    </span>
  );
}
