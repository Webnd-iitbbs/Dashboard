"use client";

import Link from "next/link";
import { ClipboardList } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Table from "@/components/ui/Table";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { formatDateTimeIST } from "@/lib/date";

const formatDisplayDate = (val) => {
  if (!val) return "-";
  if (val instanceof Date) return formatDateTimeIST(val);
  return String(val);
};

const TaskTable = ({
  tasks = [],
  onRequestDelete,
  deletingTaskId,
  hasFilters = false,
  onClearFilters,
}) => {
  const columns = [
    {
      key: "mentee",
      label: "Mentee",
      render: (task) => (
        <div className="flex items-center gap-2.5">
          <Link
            href={`/profile/${task.menteeId}`}
            className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
          >
            <Avatar
              id={task.menteeId}
              name={task.mentee}
              image={task.menteeImage}
              size="sm"
            />
          </Link>
          <Link
            href={`/profile/${task.menteeId}`}
            className="wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
          >
            {task.mentee}
          </Link>
        </div>
      ),
    },
    {
      key: "title",
      label: "Task",
      render: (task) => (
        <span className="text-[var(--wd-white)]">{task.title}</span>
      ),
    },
    {
      key: "topic",
      label: "Topic",
      render: (task) => (
        <span className="text-[var(--wd-muted)]">{task.topic}</span>
      ),
    },
    {
      key: "deadline",
      label: "Deadline",
      render: (task) => (
        <span className="text-[var(--wd-danger)]">
          {formatDisplayDate(task.deadline)}
        </span>
      ),
    },
    {
      key: "submittedAt",
      label: "Submitted At",
      render: (task) => (
        <span className="text-[var(--wd-muted)]">
          {formatDisplayDate(task.submittedAt)}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (task) => <Badge status={task.status} />,
    },
    {
      key: "action",
      label: "Action",
      render: (task) =>
        task.canDelete ? (
          <Button
            variant="danger"
            loading={deletingTaskId === task.taskId}
            onClick={() => onRequestDelete?.(task)}
          >
            Delete
          </Button>
        ) : (
          <span className="wd-type-caption text-[var(--wd-muted)]">
            Has submission
          </span>
        ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={tasks}
      rowKey="id"
      emptyState={
        <EmptyState
          icon={ClipboardList}
          title="No tasks found"
          description={
            hasFilters
              ? "No tasks match your current filters."
              : "Assign a task to your active mentees to get started."
          }
          action={
            hasFilters && onClearFilters
              ? {
                  label: "Clear filters",
                  variant: "secondary",
                  onClick: onClearFilters,
                }
              : undefined
          }
        />
      }
      renderMobileCard={(task) => (
        <Card className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="wd-type-label text-[var(--wd-white)]">
                {task.title}
              </h3>
              <p className="mt-0.5 wd-type-caption text-[var(--wd-muted)]">
                <Link
                  href={`/profile/${task.menteeId}`}
                  className="hover:text-[var(--wd-yellow)] transition-colors duration-150"
                >
                  {task.mentee}
                </Link>{" "}
                · {task.topic}
              </p>
            </div>
            <Badge status={task.status} />
          </div>

          <div className="space-y-1 wd-type-caption">
            <p className="text-[var(--wd-danger)]">
              Deadline: {formatDisplayDate(task.deadline)}
            </p>
            <p className="text-[var(--wd-muted)]">
              Submitted: {formatDisplayDate(task.submittedAt)}
            </p>
          </div>

          {task.canDelete && (
            <div className="pt-1">
              <Button
                variant="danger"
                loading={deletingTaskId === task.taskId}
                onClick={() => onRequestDelete?.(task)}
                className="w-full"
              >
                Delete
              </Button>
            </div>
          )}
        </Card>
      )}
    />
  );
};

export default TaskTable;
