"use client";

import { Eye, Users } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Table from "@/components/ui/Table";
import Button from "@/components/ui/Button";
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
              {mentee.domain}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "github",
      label: "GitHub",
      render: (mentee) => (
        <a
          href={mentee.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${mentee.name} GitHub`}
          className="inline-flex items-center text-[var(--wd-yellow)] hover:text-[var(--wd-yellow-dark)] transition-colors duration-150"
        >
          <FaGithub size={18} aria-hidden="true" />
        </a>
      ),
    },
    {
      key: "phone",
      label: "Phone",
      render: (mentee) => (
        <span className="text-[var(--wd-white)] tabular-nums">
          {mentee.phone}
        </span>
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
      key: "badges",
      label: "Badges",
      align: "right",
      render: (mentee) => (
        <span className="text-[var(--wd-white)] tabular-nums">
          {mentee.badges}
        </span>
      ),
    },
    {
      key: "action",
      label: "Action",
      render: () => (
        <Button
          variant="ghost"
          aria-label="View mentee"
          disabled
          title="Mentee profile detail page is not available yet"
        >
          <Eye size={16} aria-hidden="true" />
          View
        </Button>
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
