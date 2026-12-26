import { requireAuth } from "@/features/auth/lib/auth";
import AdminDashboardPage from "@/views/admin/AdminDashboard";
import MemberDashboardPage from "@/views/member/MemberDashboardPage";
import MentorDashboardPage from "@/views/mentor/MentorDashboardPage";
import { isAdmin, isMentor } from "@/features/auth/lib/permissions";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const user = await requireAuth();

  if(user.role === "ADMIN"){
    return <AdminDashboardPage/>
  }
  else if(user.role === "MENTOR"){
    return <MentorDashboardPage/>
  }
  else{
    const member = await prisma.user.findUnique({
  where: {
    id: user.id,
  },
  select: {
    id: true,
    studentLinks: {
      where: {
        isActive: true,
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
        submission: {
          select: {
            id: true,
          },
        },
      },
    },
  },
})
    const safeUser = {
      id: user.id,
      name: user.name,
      role: user.role,
      xp: user.xp,
    };
    return <MemberDashboardPage user={safeUser} data={member}/>
  }
}