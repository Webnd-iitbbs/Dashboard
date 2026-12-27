import Link from "next/link";
import { Trophy } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";

export default function Leaderboard({ leaderboard = [], userId }) {
  if (!leaderboard || leaderboard.length === 0) {
    return (
      <EmptyState
        icon={Trophy}
        title="No leaderboard data"
        description="Rankings will appear once members earn XP."
      />
    );
  }

  const sortedLeaders = [...leaderboard].sort((a, b) => b.xp - a.xp);
  const first = sortedLeaders[0];
  const second = sortedLeaders[1];
  const third = sortedLeaders[2];
  const others = sortedLeaders.slice(3, 7);

  return (
    <Card className="space-y-6">
      <div>
        <h2 className="wd-type-heading text-[var(--wd-white)]">Leaderboard</h2>
        <p className="mt-1 wd-type-body-sm text-[var(--wd-muted)]">
          Live rankings based on XP
        </p>
      </div>

      {/* Flat podium */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        {second && (
          <div className="order-2 sm:order-1 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 text-center flex flex-col items-center gap-1.5">
            <p className="wd-type-eyebrow text-[var(--wd-muted)]">#2</p>
            <Link
              href={`/profile/${second.id}`}
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
            >
              <Avatar
                id={second.id}
                name={second.name}
                image={second.image}
                size="md"
              />
            </Link>
            <Link
              href={`/profile/${second.id}`}
              className="wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate max-w-full"
            >
              {second.name}
            </Link>
            <p className="wd-type-body-sm text-[var(--wd-yellow)] tabular-nums">
              {second.xp.toLocaleString()} XP
            </p>
          </div>
        )}

        {first && (
          <div className="order-1 sm:order-2 rounded-[8px] border border-[var(--wd-yellow)] bg-[var(--wd-surface)] p-5 text-center flex flex-col items-center gap-1.5">
            <p className="wd-type-eyebrow text-[var(--wd-yellow)]">#1</p>
            <Link
              href={`/profile/${first.id}`}
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
            >
              <Avatar
                id={first.id}
                name={first.name}
                image={first.image}
                size="lg"
                className="border-[var(--wd-yellow)]"
              />
            </Link>
            <Link
              href={`/profile/${first.id}`}
              className="wd-type-heading text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate max-w-full"
            >
              {first.name}
            </Link>
            <p className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
              {first.xp.toLocaleString()} XP
            </p>
          </div>
        )}

        {third && (
          <div className="order-3 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 text-center flex flex-col items-center gap-1.5">
            <p className="wd-type-eyebrow text-[var(--wd-muted)]">#3</p>
            <Link
              href={`/profile/${third.id}`}
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
            >
              <Avatar
                id={third.id}
                name={third.name}
                image={third.image}
                size="md"
              />
            </Link>
            <Link
              href={`/profile/${third.id}`}
              className="wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate max-w-full"
            >
              {third.name}
            </Link>
            <p className="wd-type-body-sm text-[var(--wd-yellow)] tabular-nums">
              {third.xp.toLocaleString()} XP
            </p>
          </div>
        )}
      </div>

      {others.length > 0 && (
        <div className="space-y-2">
          {others.map((user, index) => {
            const rank = index + 4;
            const isCurrentUser = user.id === userId;

            return (
              <div
                key={user.id}
                className={`flex items-center justify-between gap-4 rounded-[6px] border px-4 py-3 transition-colors duration-150 ${
                  isCurrentUser
                    ? "border-[var(--wd-yellow)] bg-[var(--wd-yellow)]/10"
                    : "border-[var(--wd-gray)] bg-[var(--wd-surface)]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums w-8 shrink-0">
                    #{rank}
                  </span>
                  <Link
                    href={`/profile/${user.id}`}
                    className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
                  >
                    <Avatar
                      id={user.id}
                      name={user.name}
                      image={user.image}
                      size="sm"
                    />
                  </Link>
                  <Link
                    href={`/profile/${user.id}`}
                    className="wd-type-body-sm text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
                  >
                    {user.name}
                  </Link>
                </div>

                <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums shrink-0">
                  {user.xp.toLocaleString()} XP
                </span>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
