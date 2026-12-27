"use client";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const MenteeCard = ({ mentee }) => {
  const hasImage = mentee.image && mentee.image !== "#";

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        {hasImage ? (
          <img
            src={mentee.image}
            alt={mentee.name}
            className="h-12 w-12 rounded-full border border-[var(--wd-yellow)] object-cover shrink-0"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--wd-yellow)] bg-[var(--wd-surface)] wd-type-label text-[var(--wd-yellow)]">
            {mentee.name?.charAt(0)?.toUpperCase() || "?"}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="wd-type-label text-[var(--wd-white)] truncate">
            {mentee.name}
          </h3>
          <p className="wd-type-caption text-[var(--wd-muted)] truncate">
            {mentee.email}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge variant="yellow">{mentee.xp.toLocaleString()} XP</Badge>
        <Badge variant="muted">{mentee.completedTasks} Completed</Badge>
        <Badge variant="muted">{mentee.pendingTasks} Pending</Badge>
      </div>
    </Card>
  );
};

export default MenteeCard;
