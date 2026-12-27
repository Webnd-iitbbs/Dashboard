"use client";

import Link from "next/link";
import {
  Users,
  UserCheck,
  UserX,
  ClipboardCheck,
  Trophy,
  ClipboardList,
} from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Avatar from "@/components/ui/Avatar";
import StatCard from "@/components/ui/StatCard";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import ProgressBar from "@/components/members/dashboard/ProgressBar";

function AdminDashboardPage({ stats }) {
  const {
    totalMembers = 0,
    activeMembers = 0,
    totalMentors = 0,
    activeMentors = 0,
    unassignedMembers = 0,
    pendingReviews = 0,
    topMember = null,
    totalAssignments = 0,
    completedAssignments = 0,
  } = stats || {};

  return (
    <PageWrapper title="Dashboard" subtitle="Society overview and activity">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Members"
          value={totalMembers}
          context={`${activeMembers} active`}
          icon={Users}
          href="/members"
          accent
        />
        <StatCard
          label="Total Mentors"
          value={totalMentors}
          context={`${activeMentors} active`}
          icon={UserCheck}
          href="/mentors"
          accent
        />
        <StatCard
          label="Unassigned Members"
          value={unassignedMembers}
          context={
            unassignedMembers === 0
              ? "All active members assigned"
              : "Need mentor assignment"
          }
          icon={UserX}
          href="/members"
          accent
        />
        <StatCard
          label="Pending Reviews"
          value={pendingReviews}
          context={
            pendingReviews === 0
              ? "No submissions waiting"
              : "Awaiting mentor review"
          }
          icon={ClipboardCheck}
          accent
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
        {topMember ? (
          <Card className="h-full space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="wd-type-heading text-[var(--wd-white)]">
                Top Member
              </h2>
              <Link
                href="/leaderboard"
                className="inline-flex items-center gap-1.5 wd-type-caption text-[var(--wd-yellow)] hover:text-[var(--wd-yellow-dark)] transition-colors duration-150"
              >
                <Trophy size={15} aria-hidden="true" />
                <span>Leaderboard</span>
              </Link>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4">
              <div className="flex items-center gap-3 min-w-0">
                <Link
                  href={`/profile/${topMember.id}`}
                  className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
                >
                  <Avatar
                    id={topMember.id}
                    name={topMember.name}
                    image={topMember.image}
                    size="lg"
                    className="border-[var(--wd-yellow)]"
                  />
                </Link>
                <div className="min-w-0">
                  <Link
                    href={`/profile/${topMember.id}`}
                    className="block wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
                  >
                    {topMember.name}
                  </Link>
                  <p className="wd-type-caption text-[var(--wd-muted)] truncate">
                    {topMember.email}
                  </p>
                </div>
              </div>

              <Badge variant="yellow" className="shrink-0">
                {topMember.xp.toLocaleString()} XP
              </Badge>
            </div>
          </Card>
        ) : (
          <Card className="space-y-4">
            <h2 className="wd-type-heading text-[var(--wd-white)]">
              Top Member
            </h2>
            <EmptyState
              icon={Trophy}
              title="No active members yet"
              description="The top member by XP will appear here once members join."
              className="border-0 bg-transparent p-4"
            />
          </Card>
        )}

        <Card className="space-y-4">
          <h2 className="wd-type-heading text-[var(--wd-white)]">
            Task Completion Rate
          </h2>
          {totalAssignments === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="No tasks assigned yet"
              description="Task completion rate will appear here once tasks are assigned."
              className="border-0 bg-transparent p-4"
            />
          ) : (
            <ProgressBar
              total={totalAssignments}
              completed={completedAssignments}
            />
          )}
        </Card>
      </div>
    </PageWrapper>
  );
}

export default AdminDashboardPage;
