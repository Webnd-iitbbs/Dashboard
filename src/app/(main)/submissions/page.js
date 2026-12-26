import { requireRole } from "@/features/auth/lib/auth";
import { getMentorSubmissions } from "@/features/mentor/getMentor";
import MentorSubmissionsPage from "@/views/mentor/MentorSubmissionsPage";

export default async function SubmissionsPage() {
  const user = await requireRole("MENTOR");
  const submissions = await getMentorSubmissions(user.id);

  return <MentorSubmissionsPage submissions={submissions} />;
}
