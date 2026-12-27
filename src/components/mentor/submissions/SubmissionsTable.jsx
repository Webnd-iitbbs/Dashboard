"use client";

import { FileCheck } from "lucide-react";
import Table from "@/components/ui/Table";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";

const SubmissionsTable = ({
  submissions = [],
  onView,
  onReview,
  hasFilters = false,
  onClearFilters,
}) => {
  const columns = [
    {
      key: "mentee",
      label: "Mentee",
      render: (item) => (
        <span className="wd-type-label text-[var(--wd-white)]">
          {item.mentee}
        </span>
      ),
    },
    {
      key: "task",
      label: "Task",
      render: (item) => (
        <span className="text-[var(--wd-white)]">{item.task}</span>
      ),
    },
    {
      key: "submittedAt",
      label: "Submitted At",
      render: (item) => (
        <span className="text-[var(--wd-muted)]">{item.submittedAt}</span>
      ),
    },
    {
      key: "deadline",
      label: "Deadline",
      render: (item) => (
        <span className="text-[var(--wd-muted)]">{item.deadline}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (item) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant={item.overdue ? "overdue" : "yellow"}>
            {item.overdue ? "Overdue" : "On Time"}
          </Badge>
          <Badge status={item.status} />
        </div>
      ),
    },
    {
      key: "action",
      label: "Action",
      render: (item) => (
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => onView?.(item)}>
            View
          </Button>
          <Button variant="primary" onClick={() => onReview?.(item)}>
            Review
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={submissions}
      rowKey="id"
      emptyState={
        <EmptyState
          icon={FileCheck}
          title={hasFilters ? "No submissions found" : "No submissions yet"}
          description={
            hasFilters
              ? "No submissions match your current filters."
              : "Submissions from your active mentees will appear here for review."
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
      renderMobileCard={(item) => (
        <Card className="p-4 space-y-3">
          <div>
            <h3 className="wd-type-label text-[var(--wd-white)]">
              {item.task}
            </h3>
            <p className="mt-0.5 wd-type-caption text-[var(--wd-muted)]">
              {item.mentee} · Submitted {item.submittedAt}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <Badge variant={item.overdue ? "overdue" : "yellow"}>
              {item.overdue ? "Overdue" : "On Time"}
            </Badge>
            <Badge status={item.status} />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Button variant="secondary" onClick={() => onView?.(item)}>
              View
            </Button>
            <Button variant="primary" onClick={() => onReview?.(item)}>
              Review
            </Button>
          </div>
        </Card>
      )}
    />
  );
};

export default SubmissionsTable;
