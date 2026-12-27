import { requireRole } from "@/features/auth/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminMembersPage from "@/views/admin/AdminMembersPage";

export default async function MembersPage() {
  await requireRole("ADMIN");

  const [membersRaw, mentors] = await Promise.all([
    prisma.user.findMany({
      where: { role: "MEMBER" },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        domain: true,
        xp: true,
        isActive: true,
        studentLinks: {
          where: { isActive: true },
          select: {
            mentor: {
              select: {
                id: true,
                name: true,
                isActive: true,
              },
            },
          },
          take: 1,
        },
        assignedTasks: {
          where: { status: "COMPLETED" },
          select: { id: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findMany({
      where: { role: "MENTOR", isActive: true },
      select: {
        id: true,
        name: true,
      },
      orderBy: { name: "asc" },
    }),
  ]);

  const members = membersRaw.map((m) => ({
    id: m.id,
    name: m.name,
    email: m.email,
    image: m.image,
    domain: m.domain,
    xp: m.xp,
    isActive: m.isActive,
    status: m.isActive ? "active" : "suspended",
    activeMentor: m.studentLinks[0]?.mentor
      ? {
          id: m.studentLinks[0].mentor.id,
          name: m.studentLinks[0].mentor.name,
        }
      : null,
    completedTasks: m.assignedTasks.length,
  }));

  return <AdminMembersPage members={members} mentors={mentors} />;
}
