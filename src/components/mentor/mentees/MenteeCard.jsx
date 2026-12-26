"use client";

import { Eye, Phone } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const MenteeCard = ({ mentee }) => {
  const hasImage = mentee.image && mentee.image !== "#";

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        {hasImage ? (
          <img
            src={mentee.image}
            alt={mentee.name}
            className="h-12 w-12 rounded-full border border-[var(--wd-yellow)] object-cover shrink-0"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--wd-yellow)] bg-[var(--wd-surface)] wd-type-label text-[var(--wd-yellow)]">
            {mentee.name?.charAt(0)?.toUpperCase() || "?"}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="wd-type-label text-[var(--wd-white)] truncate">
            {mentee.name}
          </h3>
          <p className="wd-type-caption text-[var(--wd-muted)] truncate">
            {mentee.domain}
          </p>
        </div>
      </div>

      <div className="space-y-2 wd-type-body-sm">
        <a
          href={mentee.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-[var(--wd-yellow)] hover:underline"
        >
          <FaGithub size={15} aria-hidden="true" />
          <span>GitHub Profile</span>
        </a>
        <div className="flex items-center gap-2 text-[var(--wd-white)]">
          <Phone size={15} className="text-[var(--wd-muted)]" aria-hidden="true" />
          <span>{mentee.phone}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge variant="yellow">{mentee.xp} XP</Badge>
        <Badge variant="muted">{mentee.badges} Badges</Badge>
      </div>

      <Button
        variant="primary"
        className="w-full"
        disabled
        title="Mentee profile detail page is not available yet"
      >
        <Eye size={16} aria-hidden="true" />
        View Profile
      </Button>
    </Card>
  );
};

export default MenteeCard;
