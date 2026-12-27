"use client";

import Link from "next/link";
import { Users } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Table from "@/components/ui/Table";
import EmptyState from "@/components/ui/EmptyState";
import MenteeCard from "@/components/mentor/mentees/MenteeCard";

const MenteeTable = ({ mentees = [], onClearSearch, hasSearch = false }) => {
  const columns = [
    {
      key: "name",
      label: "Mentee",
      render: (mentee) => (
        <div className="flex items-center gap-3">
          <Link
            href={`/profile/${mentee.id}`}
            className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
          >
            <Avatar
              id={mentee.id}
              name={mentee.name}
              image={mentee.image}
              size="md"
            />
          </Link>
          <div className="min-w-0">
            <Link
              href={`/profile/${mentee.id}`}
              className="block wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
            >
              {mentee.name}
            </Link>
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
