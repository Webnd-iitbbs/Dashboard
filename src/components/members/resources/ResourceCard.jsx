"use client";

import {
  FileText,
  Video,
  Link as LinkIcon,
  BookOpen,
  GitBranch,
  ArrowUpRight,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const icons = {
  pdf: FileText,
  video: Video,
  article: BookOpen,
  link: LinkIcon,
  github: GitBranch,
};

export default function ResourceCard({
  title,
  description,
  type = "pdf",
  author,
  createdAt,
  official = false,
  href = "#",
}) {
  const Icon = icons[type.toLowerCase()] || FileText;

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] text-[var(--wd-yellow)]">
            <Icon size={18} aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate wd-type-label text-[var(--wd-white)]">
              {title}
            </h3>
            <p className="wd-type-caption text-[var(--wd-muted)] capitalize">
              {type}
            </p>
          </div>
        </div>

        <Badge variant={official ? "yellow" : "muted"}>
          {official ? "Official" : "Community"}
        </Badge>
      </div>

      <p className="line-clamp-2 wd-type-body-sm text-[var(--wd-muted)]">
        {description}
      </p>

      <div className="mt-auto flex items-end justify-between gap-4 pt-2 border-t border-[var(--wd-gray)]">
        <div className="min-w-0">
          <p className="truncate wd-type-body-sm text-[var(--wd-white)]">
            {author}
          </p>
          <p className="wd-type-caption text-[var(--wd-muted)]">{createdAt}</p>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${title}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] text-[var(--wd-muted)] hover:border-[var(--wd-yellow)]/40 hover:text-[var(--wd-yellow)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
        >
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </Card>
  );
}
