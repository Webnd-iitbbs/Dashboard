import { notFound } from "next/navigation";
import { requireAuth } from "@/features/auth/lib/auth";
import { prisma } from "@/lib/prisma";
import { getLeaderboard } from "@/features/leaderboard/getLeaderboard";
import { formatDateIST } from "@/lib/date";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import ProfileCard from "@/components/profile/ProfileCard";
import StatsGrid from "@/components/profile/StatisticsGrid";

export default async function UserProfilePage({ params }) {
  const authUser = await requireAuth();
  const { id } = await params;

  if (!id || typeof id !== "string") {
    notFound();
  }

  const targetUser = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      image: true,
      role: true,
      bio: true,
      githubUrl: true,
      linkedinUrl: true,
      domain: true,
      createdAt: true,
      isActive: true,
      xp: true,
    },
  });

  if (!targetUser || (!targetUser.isActive && authUser.role !== "ADMIN")) {
    notFound();
  }

  const isMember = targetUser.role === "MEMBER";
  let rankValue = "N/A";
  let completedTasksCount = 0;

  if (isMember) {
    const [leaderboardData, completedCount] = await Promise.all([
      getLeaderboard(),
      prisma.taskAssignment.count({
        where: {
          studentId: targetUser.id,
          status: "COMPLETED",
        },
      }),
    ]);

    completedTasksCount = completedCount;
    const rankIndex = leaderboardData.findIndex((u) => u.id === targetUser.id);
    if (rankIndex >= 0) {
      rankValue = `#${rankIndex + 1}`;
    }
  }

  const safeUser = {
    id: targetUser.id,
    name: targetUser.name,
    image: targetUser.image,
    role: targetUser.role,
    bio: targetUser.bio,
    githubUrl: targetUser.githubUrl,
    linkedinUrl: targetUser.linkedinUrl,
    domain: targetUser.domain,
    joinedAt: formatDateIST(targetUser.createdAt),
    xp: isMember ? targetUser.xp : 0,
  };

  const memberStats = isMember
    ? [
        {
          title: "Total XP",
          value: targetUser.xp.toLocaleString(),
          subtitle: "Earned from completing tasks",
        },
        {
          title: "Current Rank",
          value: rankValue,
          subtitle: "Global member ranking",
        },
        {
          title: "Tasks Completed",
          value: completedTasksCount.toString(),
          subtitle: "Approved submissions",
        },
      ]
    : [];

  return (
    <PageWrapper title="Profile" subtitle={targetUser.name}>
      <div className="space-y-6">
        <ProfileCard
          user={safeUser}
          rank={rankValue}
          isSuspended={!targetUser.isActive}
        />
        {isMember && <StatsGrid stats={memberStats} />}
      </div>
    </PageWrapper>
  );
}
