import Link from "next/link";
import { Users } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";

const TopMenteeCard = ({ mentee }) => {
  if (!mentee) {
    return (
      <Card className="h-full flex flex-col justify-between">
        <h2 className="wd-type-heading text-[var(--wd-white)]">Top Mentee</h2>
        <EmptyState
          icon={Users}
          title="No active mentees"
          description="Your top mentee by XP will appear here once mentees are assigned."
          className="border-0 bg-transparent p-4 mt-2"
        />
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2">
        <h2 className="wd-type-heading text-[var(--wd-white)]">Top Mentee</h2>
        <Link
          href="/mentees"
          className="wd-type-caption text-[var(--wd-yellow)] hover:text-[var(--wd-yellow-dark)] transition-colors duration-150"
        >
          View all
        </Link>
      </div>
      <div className="mt-6 flex flex-col items-center text-center gap-3">
        <Link
          href={`/profile/${mentee.id}`}
          className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
        >
          <Avatar
            id={mentee.id}
            name={mentee.name}
            image={mentee.image}
            size="xl"
            className="border-2 border-[var(--wd-yellow)]"
          />
        </Link>
        <div className="min-w-0 w-full">
          <Link
            href={`/profile/${mentee.id}`}
            className="block wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
          >
            {mentee.name}
          </Link>
          <p className="mt-0.5 wd-type-caption text-[var(--wd-muted)] truncate">
            {mentee.email}
          </p>
        </div>
        <Badge variant="yellow">{mentee.xp.toLocaleString()} XP</Badge>
      </div>
    </Card>
  );
};

export default TopMenteeCard;
