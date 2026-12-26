import { ExternalLink } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export default function ProfileCard({ user, rank }) {
  if (!user) return null;

  const isMember = user.role === "MEMBER";
  const isMentor = user.role === "MENTOR";
  const isAdmin = user.role === "ADMIN";

  const displayPosition = isAdmin ? "Admin" : isMentor ? "Mentor" : "Member";
  const displayDomain = isAdmin
    ? "Infrastructure"
    : isMentor
      ? "Web Development"
      : "Software Engineering";
  const displayExpertise = isAdmin
    ? "Security & Access"
    : isMentor
      ? "Mentoring & Dev"
      : "Full Stack Web";

  const profileImage =
    user.image && user.image !== "#"
      ? user.image
      : `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(user.name)}`;

  const profileBio = isAdmin
    ? "Managing system configurations, user access, and overall dashboard architecture."
    : isMentor
      ? "Guiding members, reviewing task submissions, and providing technical architecture insights."
      : "WebnD developer working on building projects, earning XP, and leveling up development skills.";

  const slug = user.name.toLowerCase().replace(/\s+/g, "");
  const githubUrl = `https://github.com/${slug}`;
  const linkedinUrl = `https://linkedin.com/in/${slug}`;

  return (
    <Card className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <img
            src={profileImage}
            alt={user.name}
            className="h-24 w-24 rounded-full border-2 border-[var(--wd-yellow)] object-cover shrink-0 bg-[var(--wd-surface)]"
          />

          <div className="space-y-2">
            <div>
              <h2 className="wd-type-heading text-[var(--wd-white)]">
                {user.name}
              </h2>
              <p className="wd-type-eyebrow text-[var(--wd-muted)] mt-0.5">
                {user.role}
              </p>
            </div>

            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              <Badge variant="yellow">{displayPosition}</Badge>
              <Badge variant="muted">{displayDomain}</Badge>
            </div>
          </div>
        </div>

        {isMember && (
          <div className="grid grid-cols-2 gap-3 w-full lg:w-auto">
            <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-5 py-3 text-center">
              <p className="wd-type-caption text-[var(--wd-muted)]">XP</p>
              <p className="wd-type-stat text-[var(--wd-yellow)]">
                {user.xp.toLocaleString()}
              </p>
            </div>

            <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-5 py-3 text-center">
              <p className="wd-type-caption text-[var(--wd-muted)]">Rank</p>
              <p className="wd-type-stat text-[var(--wd-yellow)]">{rank}</p>
            </div>
          </div>
        )}
      </div>

      <p className="wd-type-body-sm text-[var(--wd-muted)]">{profileBio}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4">
          <p className="wd-type-caption text-[var(--wd-muted)]">Domain</p>
          <p className="mt-1 wd-type-label text-[var(--wd-white)]">
            {displayDomain}
          </p>
        </div>

        <div className="rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4">
          <p className="wd-type-caption text-[var(--wd-muted)]">Expertise</p>
          <p className="mt-1 wd-type-label text-[var(--wd-white)]">
            {displayExpertise}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-2 wd-type-label text-[var(--wd-white)] hover:bg-[var(--wd-hover)] hover:border-[var(--wd-yellow)]/40 transition-colors duration-150"
        >
          <span>GitHub</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>

        <a
          href={linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-2 wd-type-label text-[var(--wd-white)] hover:bg-[var(--wd-hover)] hover:border-[var(--wd-yellow)]/40 transition-colors duration-150"
        >
          <span>LinkedIn</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </Card>
  );
}
