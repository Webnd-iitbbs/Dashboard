import { requireAuth } from "@/features/auth/lib/auth";
import { getMentorMentees } from "@/features/mentor/getMentor";
import MentorMenteesPage from "@/views/mentor/MentorMenteesPage";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await requireAuth();

  if (user.role === "ADMIN") {
    redirect("/dashboard");
  } else if (user.role === "MENTOR") {
    const mentees = await getMentorMentees(user.id);
    return <MentorMenteesPage mentees={mentees} />;
  } else {
    redirect("/dashboard");
  }
}