import { requireAuth } from "@/features/auth/lib/auth";
import AdminDashboardPage from "@/views/admin/AdminDashboard";
import MemberDashboardPage from "@/views/member/MemberDashboardPage";
import MentorDashboardPage from "@/views/mentor/MentorDashboardPage";
import { getLeaderboard } from "@/features/leaderboard/getLeaderboard";
import { getMentorDashboardData } from "@/features/mentor/getMentor";
import { formatDateTimeIST } from "@/lib/date";
import { prisma } from "@/lib/prisma";

async function getMemberDashboardData(userId) {
  const nowMs = Date.now();
  const [member, leaderboard] = await Promise.all([
    prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        studentLinks: {
          where: {
            isActive: true,
            mentor: {
              isActive: true,
            },
          },
          select: {
            id: true,
            mentor: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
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
          orderBy: {
            task: {
              deadline: "asc",
            },
          },
        },
      },
    }),
    getLeaderboard(),
  ]);

  const rankIndex = leaderboard.findIndex((entry) => entry.id === userId);
  const rank = rankIndex >= 0 ? `#${rankIndex + 1}` : "N/A";

  const upcomingDeadlines = (member?.assignedTasks || [])
    .filter(
      (a) =>
        (a.status === "PENDING" || a.status === "REJECTED") &&
        a.task.deadline &&
        a.task.deadline.getTime() >= nowMs
    )
    .slice(0, 3)
    .map((a) => ({
      id: a.id,
      title: a.task.title,
      status: a.status,
      xpReward: a.task.xpReward,
      deadlineLabel: formatDateTimeIST(a.task.deadline),
    }));

  return {
    member,
    rank,
    totalRanked: leaderboard.length,
    upcomingDeadlines,
  };
}

export default async function DashboardPage() {
  const user = await requireAuth();

  if (user.role === "ADMIN") {
    const [
      totalMembers,
      activeMembers,
      totalMentors,
      activeMentors,
      unassignedMembers,
      pendingReviews,
      topMember,
      totalAssignments,
      completedAssignments,
    ] = await Promise.all([
      prisma.user.count({ where: { role: "MEMBER" } }),
      prisma.user.count({ where: { role: "MEMBER", isActive: true } }),
      prisma.user.count({ where: { role: "MENTOR" } }),
      prisma.user.count({ where: { role: "MENTOR", isActive: true } }),
      prisma.user.count({
        where: {
          role: "MEMBER",
          isActive: true,
          studentLinks: { none: { isActive: true } },
        },
      }),
      prisma.taskAssignment.count({
        where: {
          status: { in: ["SUBMITTED", "UNDER_REVIEW"] },
          submission: { isNot: null },
        },
      }),
      prisma.user.findFirst({
        where: { role: "MEMBER", isActive: true },
        select: { id: true, name: true, email: true, xp: true, image: true },
        orderBy: [{ xp: "desc" }, { name: "asc" }],
      }),
      prisma.taskAssignment.count(),
      prisma.taskAssignment.count({ where: { status: "COMPLETED" } }),
    ]);

    return (
      <AdminDashboardPage
        stats={{
          totalMembers,
          activeMembers,
          totalMentors,
          activeMentors,
          unassignedMembers,
          pendingReviews,
          topMember,
          totalAssignments,
          completedAssignments,
        }}
      />
    );
  }

  if (user.role === "MENTOR") {
    const mentorData = await getMentorDashboardData(user.id);
    return <MentorDashboardPage data={mentorData} />;
  }

  const { member, rank, totalRanked, upcomingDeadlines } =
    await getMemberDashboardData(user.id);

  const safeUser = {
    id: user.id,
    name: user.name,
    role: user.role,
    xp: user.xp,
  };

  return (
    <MemberDashboardPage
      user={safeUser}
      data={member}
      rank={rank}
      totalRanked={totalRanked}
      upcomingDeadlines={upcomingDeadlines}
    />
  );
}