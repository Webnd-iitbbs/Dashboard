import Link from "next/link";
import { ClipboardList } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { getIstDaysLeft } from "@/lib/date";

export default function PendingTasks({ tasks = [] }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (assignment) => assignment.status === "COMPLETED"
  ).length;

  const pendingTasks = tasks.filter(
    (assignment) =>
      assignment.status === "PENDING" || assignment.status === "REJECTED"
  ).length;

  const availableXP = tasks
    .filter((assignment) => assignment.status !== "COMPLETED")
    .reduce((acc, assignment) => acc + (assignment.task?.xpReward || 0), 0);

  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <Card className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="wd-type-heading text-[var(--wd-white)]">Active Tasks</h2>
        <Link href="/tasks">
          <Button variant="secondary">Open Tasks</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 text-center">
          <p className="wd-type-caption text-[var(--wd-muted)]">Active</p>
          <p className="mt-1 wd-type-stat text-[var(--wd-yellow)]">
            {pendingTasks}
          </p>
        </div>

        <div className="rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 text-center">
          <p className="wd-type-caption text-[var(--wd-muted)]">
            XP Available
          </p>
          <p className="mt-1 wd-type-stat text-[var(--wd-yellow)]">
            {availableXP.toLocaleString()}
          </p>
        </div>

        <div className="rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 text-center">
          <p className="wd-type-caption text-[var(--wd-muted)]">Completed</p>
          <p className="mt-1 wd-type-stat text-[var(--wd-success)]">
            {completedTasks}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between wd-type-body-sm">
          <span className="text-[var(--wd-muted)]">Overall Progress</span>
          <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
            {completedTasks}/{totalTasks}
          </span>
        </div>

        <div className="h-2.5 rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[var(--wd-yellow)] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="wd-type-caption text-[var(--wd-muted)]">
          {progress.toFixed(0)}% Complete
        </p>
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No tasks assigned"
          description="Tasks assigned by your mentor will appear here."
        />
      ) : (
        <div className="space-y-3">
          {tasks.map((assignment) => {
            const task = assignment.task;
            if (!task) return null;

            const daysLeft = getIstDaysLeft(task.deadline);
            const isCompleted = assignment.status === "COMPLETED";
            const isRejected = assignment.status === "REJECTED";
            const canSubmit = assignment.status === "PENDING" || isRejected;

            return (
              <div
                key={assignment.id}
                className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="wd-type-label text-[var(--wd-white)]">
                      {task.title}
                    </h3>
                    <p className="mt-1 wd-type-caption text-[var(--wd-yellow)] tabular-nums">
                      +{task.xpReward} XP Reward
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge status={assignment.status} />
                    {!isCompleted && (
                      <span
                        className={`wd-type-caption ${
                          daysLeft < 0
                            ? "text-[var(--wd-danger)]"
                            : daysLeft <= 2
                              ? "text-[var(--wd-yellow)]"
                              : "text-[var(--wd-muted)]"
                        }`}
                      >
                        {daysLeft > 0
                          ? `${daysLeft} days left`
                          : daysLeft === 0
                            ? "Due today"
                            : "Overdue"}
                      </span>
                    )}
                  </div>
                </div>

                {canSubmit && (
                  <div>
                    <Link href="/tasks">
                      <Button variant="primary">
                        {isRejected ? "Resubmit Task" : "Submit Task"}
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
