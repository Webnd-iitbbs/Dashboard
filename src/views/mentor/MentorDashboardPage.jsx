import { Users, ClipboardCheck, ClipboardList } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import StatCard from "@/components/ui/StatCard";
import TopMenteeCard from "@/components/mentor/dashboard/TopMenteeCard";
import UpcomingDeadlines from "@/components/mentor/dashboard/UpcomingDeadlines";

const MentorDashboardPage = ({ data }) => {
  const {
    activeMenteesCount = 0,
    pendingReviewsCount = 0,
    openTasksCount = 0,
    totalTasksCount = 0,
    topMentee = null,
    upcomingDeadlines = [],
  } = data || {};

  return (
    <PageWrapper
      title="Dashboard"
      subtitle="Overview of your mentorship activities"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Active Mentees"
          value={activeMenteesCount}
          context={
            activeMenteesCount === 0 ? "No active mentees" : "Currently assigned"
          }
          icon={Users}
          href="/mentees"
          accent
        />
        <StatCard
          label="Pending Reviews"
          value={pendingReviewsCount}
          context={
            pendingReviewsCount === 0 ? "All caught up" : "Need evaluation"
          }
          icon={ClipboardCheck}
          href="/submissions"
          accent
        />
        <StatCard
          label="Open Tasks"
          value={openTasksCount}
          context={`${totalTasksCount} total assignments`}
          icon={ClipboardList}
          href="/tasks"
          accent
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-6">
        <div className="xl:col-span-2">
          <UpcomingDeadlines tasks={upcomingDeadlines} />
        </div>
        <TopMenteeCard mentee={topMentee} />
      </div>
    </PageWrapper>
  );
};

export default MentorDashboardPage;
