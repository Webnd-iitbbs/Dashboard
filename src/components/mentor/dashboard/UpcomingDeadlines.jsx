import Link from "next/link";
import { Calendar } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";

const UpcomingDeadlines = ({ tasks = [] }) => {
  return (
    <Card className="h-full space-y-5">
      <h2 className="wd-type-heading text-[var(--wd-white)]">
        Upcoming Deadlines
      </h2>
      {tasks.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No upcoming deadlines"
          description="Open tasks with upcoming deadlines will appear here."
          className="border-0 bg-transparent p-4"
        />
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <Link
              key={task.id}
              href="/tasks"
              className="flex items-center justify-between gap-3 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-3 hover:border-[var(--wd-yellow)]/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
            >
              <div className="min-w-0">
                <p className="wd-type-body-sm font-bold text-[var(--wd-white)] truncate">
                  {task.title}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="wd-type-caption text-[var(--wd-muted)] truncate">
                    {task.mentee}
                  </span>
                  <Badge status={task.status} />
                </div>
              </div>
              <span className="wd-type-caption text-[var(--wd-danger)] shrink-0">
                {task.deadlineLabel}
              </span>
            </Link>
          ))}
        </div>
      )}
    </Card>
  );
};

export default UpcomingDeadlines;
