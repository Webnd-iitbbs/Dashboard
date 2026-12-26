"use client";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatDateIST, getIstDaysLeft } from "@/lib/date";
import { cn } from "@/lib/utils";

export default function TaskCard({
  title,
  techStack = [],
  deadline,
  createdAt,
  xpReward,
  status = "PENDING",
  selected = false,
  onClick,
}) {
  const daysLeft = getIstDaysLeft(deadline);

  let deadlineHint = "";
  let hintColor = "text-[var(--wd-muted)]";

  if (status === "COMPLETED") {
    deadlineHint = "Completed";
    hintColor = "text-[var(--wd-success)]";
  } else if (status === "SUBMITTED" || status === "UNDER_REVIEW") {
    deadlineHint = "Submitted";
    hintColor = "text-[var(--wd-yellow)]";
  } else if (daysLeft < 0) {
    deadlineHint = "Overdue";
    hintColor = "text-[var(--wd-danger)]";
  } else if (daysLeft === 0) {
    deadlineHint = "Due today";
    hintColor = "text-[var(--wd-yellow)]";
  } else {
    deadlineHint = `${daysLeft} day${daysLeft > 1 ? "s" : ""} left`;
    hintColor =
      daysLeft <= 2 ? "text-[var(--wd-danger)]" : "text-[var(--wd-muted)]";
  }

  return (
    <Card
      clickable
      selected={selected}
      onClick={onClick}
      className="p-4 space-y-3"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="wd-type-label text-[var(--wd-white)] line-clamp-2">
          {title}
        </h3>
        <span className="shrink-0 wd-type-caption text-[var(--wd-muted)]">
          {formatDateIST(createdAt)}
        </span>
      </div>

      {techStack.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-[4px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-2 py-0.5 wd-type-caption text-[var(--wd-muted)]"
            >
              {tech}
            </span>
          ))}
          {techStack.length > 4 && (
            <span className="rounded-[4px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-2 py-0.5 wd-type-caption text-[var(--wd-muted)]">
              +{techStack.length - 4}
            </span>
          )}
        </div>
      )}

      <div className="flex items-end justify-between gap-3 pt-1">
        <div>
          <p className="wd-type-eyebrow text-[var(--wd-muted)]">Deadline</p>
          <p className="mt-0.5 wd-type-body-sm text-[var(--wd-white)]">
            {formatDateIST(deadline)}
          </p>
          <p className={cn("mt-0.5 wd-type-caption", hintColor)}>
            {deadlineHint}
          </p>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <Badge status={status} />
          {typeof xpReward === "number" && (
            <span className="wd-type-caption font-bold text-[var(--wd-yellow)] tabular-nums">
              +{xpReward} XP
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
