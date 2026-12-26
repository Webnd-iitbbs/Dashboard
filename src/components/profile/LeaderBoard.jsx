import { Trophy } from "lucide-react";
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
          <div className="order-2 sm:order-1 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 text-center">
            <p className="wd-type-eyebrow text-[var(--wd-muted)]">#2</p>
            <h3 className="mt-1 wd-type-label text-[var(--wd-white)] truncate">
              {second.name}
            </h3>
            <p className="mt-1 wd-type-body-sm text-[var(--wd-yellow)] tabular-nums">
              {second.xp.toLocaleString()} XP
            </p>
          </div>
        )}

        {first && (
          <div className="order-1 sm:order-2 rounded-[8px] border border-[var(--wd-yellow)] bg-[var(--wd-surface)] p-5 text-center">
            <p className="wd-type-eyebrow text-[var(--wd-yellow)]">#1</p>
            <h3 className="mt-1 wd-type-heading text-[var(--wd-white)] truncate">
              {first.name}
            </h3>
            <p className="mt-1 wd-type-label text-[var(--wd-yellow)] tabular-nums">
              {first.xp.toLocaleString()} XP
            </p>
          </div>
        )}

        {third && (
          <div className="order-3 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 text-center">
            <p className="wd-type-eyebrow text-[var(--wd-muted)]">#3</p>
            <h3 className="mt-1 wd-type-label text-[var(--wd-white)] truncate">
              {third.name}
            </h3>
            <p className="mt-1 wd-type-body-sm text-[var(--wd-yellow)] tabular-nums">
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
                  <span className="wd-type-body-sm text-[var(--wd-white)] truncate">
                    {user.name}
                  </span>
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
