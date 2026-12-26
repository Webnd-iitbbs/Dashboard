import { requireAuth } from "@/features/auth/lib/auth";
import MemberTasksPage from "@/views/member/MemberTasksPage";
import MentorTasksPage from "@/views/mentor/MentorTasksPage";
import { redirect } from "next/navigation";
import { getMentorMentees, getMentorTasks } from "@/features/mentor/getMentor";
import { fetchMemberAssignments } from "@/features/tasks/lib/manageTask";

export default async function TasksPage() {
  const user = await requireAuth();

  if (user.role === "ADMIN") {
    redirect("/dashboard");
  } else if (user.role === "MENTOR") {
    const [tasks, mentees] = await Promise.all([
      getMentorTasks(user.id),
      getMentorMentees(user.id),
    ]);
    return <MentorTasksPage mentorTasks={tasks} mentees={mentees} />;
  } else {
    const assignments = await fetchMemberAssignments(user.id);
    return <MemberTasksPage assignments={assignments} />;
  }
}
