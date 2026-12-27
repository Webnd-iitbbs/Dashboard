"use client";

import { Users } from "lucide-react";
import Table from "@/components/ui/Table";
import EmptyState from "@/components/ui/EmptyState";
import MenteeCard from "@/components/mentor/mentees/MenteeCard";

function MenteeAvatar({ name, image }) {
  const hasImage = image && image !== "#";
  if (hasImage) {
    return (
      <img
        src={image}
        alt={name}
        className="h-10 w-10 rounded-full object-cover border border-[var(--wd-gray)] shrink-0"
      />
    );
  }
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] wd-type-label text-[var(--wd-yellow)]">
      {name?.charAt(0)?.toUpperCase() || "?"}
    </div>
  );
}

const MenteeTable = ({ mentees = [], onClearSearch, hasSearch = false }) => {
  const columns = [
    {
      key: "name",
      label: "Mentee",
      render: (mentee) => (
        <div className="flex items-center gap-3">
          <MenteeAvatar name={mentee.name} image={mentee.image} />
          <div className="min-w-0">
            <p className="wd-type-label text-[var(--wd-white)] truncate">
              {mentee.name}
            </p>
            <p className="wd-type-caption text-[var(--wd-muted)] truncate">
              {mentee.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "xp",
      label: "XP",
      align: "right",
      render: (mentee) => (
        <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
          {mentee.xp.toLocaleString()}
        </span>
      ),
    },
    {
      key: "completedTasks",
      label: "Completed Tasks",
      align: "right",
      render: (mentee) => (
        <span className="text-[var(--wd-white)] tabular-nums">
          {mentee.completedTasks}
        </span>
      ),
    },
    {
      key: "pendingTasks",
      label: "Pending Tasks",
      align: "right",
      render: (mentee) => (
        <span className="text-[var(--wd-white)] tabular-nums">
          {mentee.pendingTasks}
        </span>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={mentees}
      rowKey="id"
      renderMobileCard={(mentee) => <MenteeCard mentee={mentee} />}
      emptyState={
        <EmptyState
          icon={Users}
          title="No mentees found"
          description={
            hasSearch
              ? "No mentees match your search query."
              : "No mentees are assigned yet."
          }
          action={
            hasSearch && onClearSearch
              ? {
                  label: "Clear search",
                  variant: "secondary",
                  onClick: onClearSearch,
                }
              : undefined
          }
        />
      }
    />
  );
};

export default MenteeTable;
