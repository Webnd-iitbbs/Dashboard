import { Crown, Medal, Trophy } from "lucide-react";
import Card from "@/components/ui/Card";

function PodiumAvatar({ name, image, sizeClass = "h-16 w-16" }) {
  const hasImage = image && image !== "#";
  if (hasImage) {
    return (
      <img
        src={image}
        alt={name}
        className={`${sizeClass} rounded-full object-cover border-2 border-[var(--wd-yellow)] shrink-0`}
      />
    );
  }
  return (
    <div
      className={`${sizeClass} rounded-full border-2 border-[var(--wd-yellow)] bg-[var(--wd-surface)] flex items-center justify-center wd-type-heading text-[var(--wd-yellow)] shrink-0`}
    >
      {name?.charAt(0)?.toUpperCase() || "?"}
    </div>
  );
}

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
        <PodiumAvatar name={second.name} image={second.image} sizeClass="h-16 w-16" />
        <div>
          <h3 className="wd-type-heading text-[var(--wd-white)]">{second.name}</h3>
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
        <PodiumAvatar name={first.name} image={first.image} sizeClass="h-20 w-20" />
        <div>
          <h3 className="wd-type-heading text-[var(--wd-white)]">{first.name}</h3>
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
        <PodiumAvatar name={third.name} image={third.image} sizeClass="h-16 w-16" />
        <div>
          <h3 className="wd-type-heading text-[var(--wd-white)]">{third.name}</h3>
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
