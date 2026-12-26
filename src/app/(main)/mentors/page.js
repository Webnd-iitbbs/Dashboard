import { requireRole } from "@/features/auth/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminMentorsPage from "@/views/admin/AdminMentorsPage";

export default async function MentorsPage() {
  await requireRole("ADMIN");

  const mentorsRaw = await prisma.user.findMany({
    where: { role: "MENTOR" },
    select: {
      id: true,
      name: true,
      email: true,
      isActive: true,
      mentorLinks: {
        where: {
          isActive: true,
          student: {
            role: "MEMBER",
          },
        },
        select: {
          student: {
            select: {
              id: true,
              name: true,
              email: true,
              xp: true,
              isActive: true,
            },
          },
        },
      },
      reviewedSubmissions: {
        select: { id: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const mentors = mentorsRaw.map((m) => ({
    id: m.id,
    name: m.name,
    email: m.email,
    isActive: m.isActive,
    status: m.isActive ? "active" : "suspended",
    menteesCount: m.mentorLinks.length,
    mentees: m.mentorLinks.map((link) => ({
      id: link.student.id,
      name: link.student.name,
      email: link.student.email,
      xp: link.student.xp,
      isActive: link.student.isActive,
    })),
    reviewedCount: m.reviewedSubmissions.length,
  }));

  return <AdminMentorsPage mentors={mentors} />;
}
