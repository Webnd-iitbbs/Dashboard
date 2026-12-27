import Link from "next/link";
import { Crown, Medal, Trophy } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";

const TopThreePodium = ({ users = [] }) => {
  const sortedUsers = [...users].sort((a, b) => b.xp - a.xp);
  const [first, second, third] = sortedUsers.slice(0, 3);
  if (!first || !second || !third) return null;

  return (
    <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
      {/* #2 */}
      <Card className="order-2 md:order-1 flex flex-col items-center text-center gap-3">
        <Trophy size={24} className="text-[var(--wd-muted)]" aria-hidden="true" />
        <span className="wd-type-eyebrow text-[var(--wd-muted)]">Rank #2</span>
        <Link
          href={`/profile/${second.id}`}
          className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
        >
          <Avatar
            id={second.id}
            name={second.name}
            image={second.image}
            size="xl"
            className="border-2 border-[var(--wd-yellow)]"
          />
        </Link>
        <div>
          <Link
            href={`/profile/${second.id}`}
            className="block wd-type-heading text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150"
          >
            {second.name}
          </Link>
          <p className="wd-type-caption text-[var(--wd-muted)]">{second.role}</p>
        </div>
        <div className="wd-type-stat text-[var(--wd-yellow)]">
          {second.xp.toLocaleString()} XP
        </div>
        <p className="wd-type-caption text-[var(--wd-muted)]">
          {second.tasksCompleted} Tasks · {second.badges?.length || 0} Badges
        </p>
      </Card>

      {/* #1 (flat podium with yellow border) */}
      <Card
        selected
        className="order-1 md:order-2 flex flex-col items-center text-center gap-3 md:py-8"
      >
        <Crown size={28} className="text-[var(--wd-yellow)]" aria-hidden="true" />
        <span className="wd-type-eyebrow text-[var(--wd-yellow)]">Rank #1</span>
        <Link
          href={`/profile/${first.id}`}
          className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
        >
          <Avatar
            id={first.id}
            name={first.name}
            image={first.image}
            size="xl"
            className="h-20 w-20 border-2 border-[var(--wd-yellow)]"
          />
        </Link>
        <div>
          <Link
            href={`/profile/${first.id}`}
            className="block wd-type-heading text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150"
          >
            {first.name}
          </Link>
          <p className="wd-type-caption text-[var(--wd-muted)]">{first.role}</p>
        </div>
        <div className="wd-type-stat text-[var(--wd-yellow)]">
          {first.xp.toLocaleString()} XP
        </div>
        <p className="wd-type-caption text-[var(--wd-muted)]">
          {first.tasksCompleted} Tasks · {first.badges?.length || 0} Badges
        </p>
      </Card>

      {/* #3 */}
      <Card className="order-3 flex flex-col items-center text-center gap-3">
        <Medal size={24} className="text-[var(--wd-yellow-dark)]" aria-hidden="true" />
        <span className="wd-type-eyebrow text-[var(--wd-muted)]">Rank #3</span>
        <Link
          href={`/profile/${third.id}`}
          className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
        >
          <Avatar
            id={third.id}
            name={third.name}
            image={third.image}
            size="xl"
            className="border-2 border-[var(--wd-yellow)]"
          />
        </Link>
        <div>
          <Link
            href={`/profile/${third.id}`}
            className="block wd-type-heading text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150"
          >
            {third.name}
          </Link>
          <p className="wd-type-caption text-[var(--wd-muted)]">{third.role}</p>
        </div>
        <div className="wd-type-stat text-[var(--wd-yellow)]">
          {third.xp.toLocaleString()} XP
        </div>
        <p className="wd-type-caption text-[var(--wd-muted)]">
          {third.tasksCompleted} Tasks · {third.badges?.length || 0} Badges
        </p>
      </Card>
    </div>
  );
};

export default TopThreePodium;
