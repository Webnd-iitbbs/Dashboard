"use client";

import Link from "next/link";
import { Calendar, ClipboardList, Star, Target, Trophy, Users } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import StatCard from "@/components/ui/StatCard";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import ProgressBar from "@/components/members/dashboard/ProgressBar";

const MemberDashboardPage = ({
  user,
  data,
  rank = "N/A",
  totalRanked = 0,
  upcomingDeadlines = [],
}) => {
  if (!user) {
    return (
      <PageWrapper title="Dashboard" subtitle="Member overview">
        <EmptyState
          icon={Users}
          title="Unable to load dashboard"
          description="Your member profile could not be loaded right now."
        />
      </PageWrapper>
    );
  }

  const assignedTasks = data?.assignedTasks || [];
  const pendingCount = assignedTasks.filter(
    (t) => t.status === "PENDING" || t.status === "REJECTED"
  ).length;
  const completedCount = assignedTasks.filter(
    (t) => t.status === "COMPLETED"
  ).length;
  const mentor = data?.studentLinks?.[0]?.mentor || null;
  const mentorName = mentor?.name || "Unassigned";

  return (
    <PageWrapper
      title={`Welcome, ${user.name}`}
      subtitle={`Role: ${user.role}`}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            label="Total XP"
            value={typeof user.xp === "number" ? user.xp.toLocaleString() : "0"}
            context="Earned from completed tasks"
            icon={Star}
            href="/profile"
            accent
          />

          <StatCard
            label="Rank"
            value={rank}
            context={
              totalRanked > 0
                ? `Out of ${totalRanked} active members`
                : "No ranked members yet"
            }
            icon={Trophy}
            href="/leaderboard"
          />

          <StatCard
            label="Pending Tasks"
            value={pendingCount}
            context={`${assignedTasks.length} total assigned`}
            icon={Target}
            href="/tasks"
          />

          <StatCard
            label="Assigned Mentor"
            value={mentorName}
            context={
              mentorName !== "Unassigned"
                ? "Active mentorship"
                : "Not assigned yet"
            }
            icon={Users}
            href={mentor ? `/profile/${mentor.id}` : "/profile"}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <Card>
            <h2 className="wd-type-heading text-[var(--wd-white)] mb-4">
              Task Progress
            </h2>
            {assignedTasks.length === 0 ? (
              <EmptyState
                icon={ClipboardList}
                title="No tasks assigned yet"
                description="Tasks assigned by your mentor will appear here."
                className="border-0 bg-transparent p-4"
              />
            ) : (
              <ProgressBar
                total={assignedTasks.length}
                completed={completedCount}
              />
            )}
          </Card>

          <Card className="space-y-4">
            <h2 className="wd-type-heading text-[var(--wd-white)]">
              Upcoming Deadlines
            </h2>
            {upcomingDeadlines.length === 0 ? (
              <EmptyState
                icon={Calendar}
                title="No upcoming deadlines"
                description="You have no pending or rejected tasks with upcoming deadlines."
                className="border-0 bg-transparent p-4"
              />
            ) : (
              <div className="space-y-3">
                {upcomingDeadlines.map((item) => (
                  <Link
                    key={item.id}
                    href="/tasks"
                    className="flex items-center justify-between gap-3 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-3 hover:border-[var(--wd-yellow)]/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
                  >
                    <div className="min-w-0">
                      <p className="wd-type-body-sm font-bold text-[var(--wd-white)] truncate">
                        {item.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <Badge status={item.status} />
                        <span className="wd-type-caption text-[var(--wd-yellow)]">
                          +{item.xpReward} XP
                        </span>
                      </div>
                    </div>
                    <span className="wd-type-caption text-[var(--wd-danger)] shrink-0">
                      {item.deadlineLabel}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
};

export default MemberDashboardPage;
