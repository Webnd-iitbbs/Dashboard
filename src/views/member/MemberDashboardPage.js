"use client";

import { Trophy, Star, Target, Users } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import StatCard from "@/components/ui/StatCard";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import NewsRail from "@/components/members/dashboard/NewsRail";
import ProgressBar from "@/components/members/dashboard/ProgressBar";

const MemberDashboardPage = ({ user, data }) => {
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
  const mentorName = data?.studentLinks?.[0]?.mentor?.name || "Unassigned";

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
            context="+340 this week"
            icon={Star}
            accent
          />

          <StatCard
            label="Rank"
            value="#4"
            context="Up 2 positions"
            icon={Trophy}
          />

          <StatCard
            label="Pending Tasks"
            value={pendingCount}
            context={`${assignedTasks.length} total assigned`}
            icon={Target}
          />

          <StatCard
            label="Assigned Mentor"
            value={mentorName}
            context="Active mentorship"
            icon={Users}
          />
        </div>

        <Card>
          <h2 className="wd-type-heading text-[var(--wd-white)] mb-4">
            Task Progress
          </h2>
          <ProgressBar
            total={assignedTasks.length}
            completed={completedCount}
          />
        </Card>

        <NewsRail
          items={[
            "You got a new task: Landing Page Redesign",
            "Rajesh secured #3 on the leaderboard",
            "Kushal earned the React Slayer medal",
            "Competition UI Sprint begins tomorrow",
            "Mentor Toshan Bhaiya reviewed your submission",
          ]}
        />
      </div>
    </PageWrapper>
  );
};

export default MemberDashboardPage;
