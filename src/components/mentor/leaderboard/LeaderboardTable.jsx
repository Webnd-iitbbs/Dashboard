"use client";

import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import Table from "@/components/ui/Table";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const LeaderboardTable = ({ users = [] }) => {
  const showPodium = users.length >= 3;
  const startRank = showPodium ? 4 : 1;
  const sortedUsers = [...users]
    .sort((a, b) => b.xp - a.xp)
    .slice(showPodium ? 3 : 0)
    .map((u, idx) => ({
      ...u,
      rank: idx + startRank,
      progress:
        u.totalTasks > 0
          ? Math.round((u.tasksCompleted / u.totalTasks) * 100)
          : 0,
    }));

  if (sortedUsers.length === 0) return null;

  const columns = [
    {
      key: "rank",
      label: "Rank",
      render: (row) => (
        <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
          #{row.rank}
        </span>
      ),
    },
    {
      key: "name",
      label: "Member",
      render: (row) => (
        <div className="flex items-center gap-3">
          <Link
            href={`/profile/${row.id}`}
            className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
          >
            <Avatar id={row.id} name={row.name} image={row.image} size="md" />
          </Link>
          <div className="min-w-0">
            <Link
              href={`/profile/${row.id}`}
              className="block wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
            >
              {row.name}
            </Link>
            <div className="wd-type-caption text-[var(--wd-muted)] truncate">
              {row.role}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "progress",
      label: "Progress",
      render: (row) => (
        <div className="min-w-[140px] max-w-[220px] space-y-1.5">
          <div className="flex justify-between wd-type-caption">
            <span className="text-[var(--wd-white)] tabular-nums">
              {row.tasksCompleted}/{row.totalTasks}
            </span>
            <span className="text-[var(--wd-yellow)] tabular-nums">
              {row.progress}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--wd-gray)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--wd-yellow)]"
              style={{ width: `${row.progress}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      key: "badges",
      label: "Badges",
      render: (row) => (
        <div className="flex flex-wrap gap-1.5">
          {row.badges?.slice(0, 3).map((badge) => (
            <Badge key={badge} variant="yellow">
              {badge}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      key: "xp",
      label: "XP",
      align: "right",
      render: (row) => (
        <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
          {row.xp.toLocaleString()}
        </span>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={sortedUsers}
      rowKey="id"
      renderMobileCard={(row) => (
        <Card className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <span className="wd-type-heading text-[var(--wd-yellow)] tabular-nums min-w-[36px]">
              #{row.rank}
            </span>
            <Link
              href={`/profile/${row.id}`}
              className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
            >
              <Avatar id={row.id} name={row.name} image={row.image} size="md" />
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                href={`/profile/${row.id}`}
                className="block wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
              >
                {row.name}
              </Link>
              <div className="wd-type-caption text-[var(--wd-muted)] truncate">
                {row.role}
              </div>
            </div>
            <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums shrink-0">
              {row.xp.toLocaleString()} XP
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between wd-type-caption">
              <span className="text-[var(--wd-muted)]">
                Tasks ({row.tasksCompleted}/{row.totalTasks})
              </span>
              <span className="text-[var(--wd-yellow)] tabular-nums">
                {row.progress}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--wd-gray)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--wd-yellow)]"
                style={{ width: `${row.progress}%` }}
              />
            </div>
          </div>

          {row.badges?.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {row.badges.slice(0, 3).map((badge) => (
                <Badge key={badge} variant="yellow">
                  {badge}
                </Badge>
              ))}
            </div>
          )}
        </Card>
      )}
    />
  );
};

export default LeaderboardTable;
