"use client";

import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const MenteeCard = ({ mentee }) => {
  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link
          href={`/profile/${mentee.id}`}
          className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
        >
          <Avatar
            id={mentee.id}
            name={mentee.name}
            image={mentee.image}
            size="lg"
            className="border-[var(--wd-yellow)]"
          />
        </Link>
        <div className="min-w-0">
          <Link
            href={`/profile/${mentee.id}`}
            className="block wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
          >
            {mentee.name}
          </Link>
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
