import { UserX } from "lucide-react";
import { requireAuth } from "@/features/auth/lib/auth";
import { prisma } from "@/lib/prisma";
import { getLeaderboard } from "@/features/leaderboard/getLeaderboard";
import { formatDateIST } from "@/lib/date";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import EmptyState from "@/components/ui/EmptyState";
import ProfileCard from "@/components/profile/ProfileCard.jsx";
import StatsGrid from "@/components/profile/StatisticsGrid.jsx";
import MentorCard from "@/components/profile/Mentor.jsx";
import Leaderboard from "@/components/profile/LeaderBoard.jsx";
import PendingTasks from "@/components/profile/PendingTask";

const MemberProfilePage = async () => {
  const authUser = await requireAuth();

  // Load the profile of the user without sensitive fields
  const user = await prisma.user.findUnique({
    where: { id: authUser.id },
    select: {
      id: true,
      name: true,
      role: true,
      xp: true,
      image: true,
      bio: true,
      githubUrl: true,
      linkedinUrl: true,
      domain: true,
      createdAt: true,
      assignedTasks: {
        select: {
          id: true,
          status: true,
          task: {
            select: {
              id: true,
              title: true,
              deadline: true,
              xpReward: true,
            },
          },
        },
      },
      studentLinks: {
        where: { isActive: true },
        select: {
          id: true,
          mentor: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          },
        },
      },
      mentorLinks: {
        where: { isActive: true },
        select: {
          id: true,
          student: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
      createdTasks: {
        select: { id: true },
      },
      reviewedSubmissions: {
        select: { id: true },
      },
      reviewedContributions: {
        select: { id: true },
      },
      contributions: {
        select: { id: true },
      },
    },
  });

  if (!user) {
    return (
      <PageWrapper title="Profile" subtitle="Account overview">
        <EmptyState
          icon={UserX}
          title="User profile not found"
          description="We could not locate your profile record."
        />
      </PageWrapper>
    );
  }

  const leaderboardData = await getLeaderboard();

  let rankValue = "N/A";
  if (user.role === "MEMBER") {
    const r = leaderboardData.findIndex((u) => u.id === user.id) + 1;
    if (r > 0) rankValue = `#${r}`;
  }

  let stats = [];
  if (user.role === "MEMBER") {
    const completedTasksCount = user.assignedTasks.filter(
      (t) => t.status === "COMPLETED"
    ).length;
    stats = [
      {
        title: "Total XP",
        value: user.xp.toLocaleString(),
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
        subtitle: `${user.assignedTasks.length - completedTasksCount} pending`,
      },
      {
        title: "Contributions",
        value: user.contributions.length.toString(),
        subtitle: "Code and resources contributed",
      },
    ];
  } else if (user.role === "MENTOR") {
    stats = [
      {
        title: "Mentees Assigned",
        value: user.mentorLinks.length.toString(),
        subtitle: "Active students",
      },
      {
        title: "Tasks Created",
        value: user.createdTasks.length.toString(),
        subtitle: "Assigned to students",
      },
      {
        title: "Submissions Reviewed",
        value: user.reviewedSubmissions.length.toString(),
        subtitle: "Reviewed student tasks",
      },
      {
        title: "Contributions Reviewed",
        value: user.reviewedContributions.length.toString(),
        subtitle: "Reviewed contributions",
      },
    ];
  } else if (user.role === "ADMIN") {
    const [
      membersCount,
      mentorsCount,
      totalTasksCount,
      totalContributionsCount,
    ] = await Promise.all([
      prisma.user.count({ where: { role: "MEMBER" } }),
      prisma.user.count({ where: { role: "MENTOR" } }),
      prisma.task.count(),
      prisma.contribution.count(),
    ]);

    stats = [
      {
        title: "Total Members",
        value: membersCount.toString(),
        subtitle: "Registered students",
      },
      {
        title: "Total Mentors",
        value: mentorsCount.toString(),
        subtitle: "Assigned mentors",
      },
      {
        title: "Total Tasks",
        value: totalTasksCount.toString(),
        subtitle: "Tasks created in system",
      },
      {
        title: "Total Contributions",
        value: totalContributionsCount.toString(),
        subtitle: "Member submissions",
      },
    ];
  }

  const mentor = user.studentLinks?.[0]?.mentor || null;
  const profileUser = {
    ...user,
    joinedAt: formatDateIST(user.createdAt),
  };

  return (
    <PageWrapper title="Profile" subtitle="Your WebnD profile and activity">
      <div className="space-y-6">
        <ProfileCard user={profileUser} rank={rankValue} />
        <StatsGrid stats={stats} />
        {user.role === "MEMBER" && mentor && <MentorCard mentor={mentor} />}
        <Leaderboard leaderboard={leaderboardData} userId={user.id} />
        {user.role === "MEMBER" && <PendingTasks tasks={user.assignedTasks} />}
      </div>
    </PageWrapper>
  );
};

export default MemberProfilePage;
