import { ExternalLink } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { formatDomain } from "@/lib/domain";

function getSafeHttpsUrl(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export default function ProfileCard({ user, rank, isSuspended = false }) {
  if (!user) return null;

  const isMember = user.role === "MEMBER";
  const isMentor = user.role === "MENTOR";
  const isAdmin = user.role === "ADMIN";

  const displayPosition = isAdmin ? "Admin" : isMentor ? "Mentor" : "Member";
  const displayDomain = formatDomain(user.domain);

  const savedBio = typeof user.bio === "string" ? user.bio.trim() : "";
  const githubUrl = getSafeHttpsUrl(user.githubUrl);
  const linkedinUrl = getSafeHttpsUrl(user.linkedinUrl);

  return (
    <Card className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <Avatar
            id={user.id}
            name={user.name}
            image={user.image}
            size="2xl"
            className="border-2 border-[var(--wd-yellow)]"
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
              {isSuspended && <Badge status="SUSPENDED" />}
              {user.joinedAt && (
                <Badge variant="muted">Joined {user.joinedAt}</Badge>
              )}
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

      <p
        className={`wd-type-body-sm whitespace-pre-wrap ${
          savedBio ? "text-[var(--wd-white)]" : "text-[var(--wd-muted)]"
        }`}
      >
        {savedBio || "No bio added yet."}
      </p>

      <div className="rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4">
        <p className="wd-type-caption text-[var(--wd-muted)]">Domain</p>
        <p className="mt-1 wd-type-label text-[var(--wd-white)]">
          {displayDomain}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[40px] h-10 items-center justify-center gap-2 rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-5 wd-type-label text-[var(--wd-white)] hover:bg-[var(--wd-hover)] hover:border-[var(--wd-yellow)]/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
          >
            <span>GitHub</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : (
          <Button
            type="button"
            variant="secondary"
            disabled
            title="GitHub URL not set"
            className="w-full bg-[var(--wd-surface)]"
          >
            GitHub
          </Button>
        )}

        {linkedinUrl ? (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[40px] h-10 items-center justify-center gap-2 rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-5 wd-type-label text-[var(--wd-white)] hover:bg-[var(--wd-hover)] hover:border-[var(--wd-yellow)]/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
          >
            <span>LinkedIn</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : (
          <Button
            type="button"
            variant="secondary"
            disabled
            title="LinkedIn URL not set"
            className="w-full bg-[var(--wd-surface)]"
          >
            LinkedIn
          </Button>
        )}
      </div>
    </Card>
  );
}
