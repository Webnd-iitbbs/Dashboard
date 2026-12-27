"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Paperclip,
  Clock3,
  ExternalLink,
  Award,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { submitTaskAction } from "@/features/actions/taskActions";
import { useToast } from "@/components/ui/Toast";

export default function TaskDesc({ assignment }) {
  const router = useRouter();
  const { toast } = useToast();
  const { task, submission, status } = assignment;

  const [githubUrl, setGithubUrl] = useState(submission?.githubUrl || "");
  const [deployedLink, setDeployedLink] = useState(
    submission?.deployedLink || ""
  );
  const [notes, setNotes] = useState(submission?.message || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canSubmit = status === "PENDING" || status === "REJECTED";
  const isOverdue = Boolean(assignment.isOverdue);

  const techItems = task.techStack
    ? task.techStack
        .split(/[,\n]+/)
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await submitTaskAction({
        assignmentId: assignment.id,
        githubUrl,
        deployedLink,
        notes,
      });
      if (!result?.ok) {
        const msg = result?.error || "Failed to submit task.";
        setError(msg);
        toast.error(msg, "Submission Error");
        return;
      }
      toast.success("Task submitted for review!", "Submitted");
      router.refresh();
    } catch {
      const msg = "Failed to submit task.";
      setError(msg);
      toast.error(msg, "Submission Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-0 overflow-hidden">
      {/* Header */}
      <div className="border-b border-[var(--wd-gray)] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="wd-type-heading text-[var(--wd-white)]">
              {task.title}
            </h2>
            <p className="mt-1 wd-type-body-sm text-[var(--wd-muted)]">
              Assigned by{" "}
              {task.creatorId ? (
                <Link
                  href={`/profile/${task.creatorId}`}
                  className="text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150"
                >
                  {task.creatorName}
                </Link>
              ) : (
                task.creatorName
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="yellow">
              <Award size={13} className="mr-1" aria-hidden="true" />+
              {task.xpReward} XP
            </Badge>
            {isOverdue && <Badge variant="overdue">Overdue</Badge>}
            <Badge status={status} />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 wd-type-body-sm text-[var(--wd-muted)]">
          <div className="flex items-center gap-2">
            <CalendarDays size={16} aria-hidden="true" />
            <span>Deadline: {task.deadlineLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock3 size={16} aria-hidden="true" />
            <span>Created {task.createdAtLabel}</span>
          </div>
        </div>

        {techItems.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {techItems.map((tech) => (
              <span
                key={tech}
                className="rounded-[4px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-2.5 py-0.5 wd-type-caption text-[var(--wd-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-6 space-y-6">
        <div>
          <h3 className="mb-2 wd-type-eyebrow text-[var(--wd-muted)]">
            Problem Statement
          </h3>
          <div className="rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4">
            <p className="wd-type-body-sm text-[var(--wd-white)] whitespace-pre-wrap">
              {task.description}
            </p>
          </div>
        </div>

        {task.referenceUrl && (
          <div>
            <h3 className="mb-2 wd-type-eyebrow text-[var(--wd-muted)]">
              Reference Link
            </h3>
            <a
              href={task.referenceUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-3 wd-type-body-sm text-[var(--wd-white)] hover:border-[var(--wd-yellow)]/40 transition-colors duration-150"
            >
              <span className="flex items-center gap-2.5 truncate">
                <Paperclip
                  size={16}
                  className="shrink-0 text-[var(--wd-yellow)]"
                  aria-hidden="true"
                />
                <span className="truncate">{task.referenceUrl}</span>
              </span>
              <ExternalLink
                size={15}
                className="shrink-0 text-[var(--wd-muted)]"
                aria-hidden="true"
              />
            </a>
          </div>
        )}

        {(submission?.feedback || typeof submission?.score === "number") && (
          <div>
            <h3 className="mb-2 wd-type-eyebrow text-[var(--wd-muted)]">
              Mentor Feedback
            </h3>
            <div
              className={`rounded-[6px] border p-4 ${
                status === "REJECTED"
                  ? "border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/5"
                  : "border-[var(--wd-success)]/40 bg-[var(--wd-success)]/5"
              }`}
            >
              {typeof submission.score === "number" && (
                <p className="mb-1 wd-type-label text-[var(--wd-yellow)]">
                  Score: {submission.score} / 100
                </p>
              )}
              {submission.feedback && (
                <p className="wd-type-body-sm text-[var(--wd-white)] whitespace-pre-wrap">
                  {submission.feedback}
                </p>
              )}
              {assignment.reviewedAtLabel && (
                <p className="mt-2 wd-type-caption text-[var(--wd-muted)]">
                  Reviewed {assignment.reviewedAtLabel}
                </p>
              )}
            </div>
          </div>
        )}

        <div>
          <h3 className="mb-3 wd-type-eyebrow text-[var(--wd-muted)]">
            Submission
          </h3>

          {canSubmit ? (
            <form
              onSubmit={handleSubmit}
              className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 space-y-4"
            >
              {error && (
                <div className="rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
                  {error}
                </div>
              )}

              <Input
                label="GitHub Repository URL"
                name="githubUrl"
                type="url"
                required
                disabled={loading}
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/username/repo"
              />

              <Input
                label="Deployed Link (Optional)"
                name="deployedLink"
                type="url"
                disabled={loading}
                value={deployedLink}
                onChange={(e) => setDeployedLink(e.target.value)}
                placeholder="https://your-app.vercel.app"
              />

              <Textarea
                label="Notes"
                name="notes"
                rows={4}
                disabled={loading}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Anything you'd like your mentor to know..."
              />

              <div className="flex justify-end pt-1">
                <Button type="submit" variant="primary" loading={loading}>
                  {loading
                    ? "Submitting..."
                    : status === "REJECTED"
                      ? "Resubmit Task"
                      : "Submit Task"}
                </Button>
              </div>
            </form>
          ) : (
            <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 space-y-3">
              {assignment.submittedAtLabel && (
                <p className="wd-type-caption text-[var(--wd-muted)]">
                  Submitted {assignment.submittedAtLabel}
                  {assignment.isLate ? " (Late)" : ""}
                </p>
              )}

              {submission?.githubUrl && (
                <a
                  href={submission.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] px-4 py-2.5 wd-type-body-sm text-[var(--wd-white)] hover:border-[var(--wd-yellow)]/40 transition-colors duration-150"
                >
                  <span className="truncate font-mono text-xs">
                    {submission.githubUrl}
                  </span>
                  <ExternalLink
                    size={14}
                    className="shrink-0 text-[var(--wd-yellow)]"
                    aria-hidden="true"
                  />
                </a>
              )}

              {submission?.deployedLink && (
                <a
                  href={submission.deployedLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] px-4 py-2.5 wd-type-body-sm text-[var(--wd-white)] hover:border-[var(--wd-yellow)]/40 transition-colors duration-150"
                >
                  <span className="truncate font-mono text-xs">
                    {submission.deployedLink}
                  </span>
                  <ExternalLink
                    size={14}
                    className="shrink-0 text-[var(--wd-yellow)]"
                    aria-hidden="true"
                  />
                </a>
              )}

              {submission?.message && (
                <p className="wd-type-body-sm text-[var(--wd-white)] whitespace-pre-wrap">
                  {submission.message}
                </p>
              )}

              <p className="wd-type-caption text-[var(--wd-muted)]">
                {status === "COMPLETED"
                  ? `Completed${assignment.completedAtLabel ? ` on ${assignment.completedAtLabel}` : ""}.`
                  : "Awaiting mentor review."}
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
