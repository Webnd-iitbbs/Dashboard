import Link from "next/link";
import { Users } from "lucide-react";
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

  const hasImage = mentee.image && mentee.image !== "#";

  return (
    <Link
      href="/mentees"
      className="block h-full rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
    >
      <Card className="h-full flex flex-col justify-between hover:border-[var(--wd-yellow)]/40">
        <h2 className="wd-type-heading text-[var(--wd-white)]">Top Mentee</h2>
        <div className="mt-6 flex flex-col items-center text-center gap-3">
          {hasImage ? (
            <img
              src={mentee.image}
              alt={mentee.name}
              className="h-16 w-16 rounded-full border-2 border-[var(--wd-yellow)] object-cover shrink-0"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--wd-yellow)] bg-[var(--wd-surface)] wd-type-heading text-[var(--wd-yellow)]">
              {mentee.name?.charAt(0)?.toUpperCase() || "?"}
            </div>
          )}
          <div className="min-w-0 w-full">
            <h3 className="wd-type-label text-[var(--wd-white)] truncate">
              {mentee.name}
            </h3>
            <p className="mt-0.5 wd-type-caption text-[var(--wd-muted)] truncate">
              {mentee.email}
            </p>
          </div>
          <Badge variant="yellow">{mentee.xp.toLocaleString()} XP</Badge>
        </div>
      </Card>
    </Link>
  );
};

export default TopMenteeCard;
