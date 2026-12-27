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
            <div
              key={task.id}
              className="flex items-center justify-between gap-3 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-3"
            >
              <div className="min-w-0">
                <Link
                  href="/tasks"
                  className="block wd-type-body-sm font-bold text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
                >
                  {task.title}
                </Link>
                <div className="mt-1 flex items-center gap-2">
                  {task.menteeId ? (
                    <Link
                      href={`/profile/${task.menteeId}`}
                      className="wd-type-caption text-[var(--wd-muted)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
                    >
                      {task.mentee}
                    </Link>
                  ) : (
                    <span className="wd-type-caption text-[var(--wd-muted)] truncate">
                      {task.mentee}
                    </span>
                  )}
                  <Badge status={task.status} />
                </div>
              </div>
              <span className="wd-type-caption text-[var(--wd-danger)] shrink-0">
                {task.deadlineLabel}
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default UpcomingDeadlines;
