"use client";

import Link from "next/link";
import { Calendar, ExternalLink, User } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Modal from "@/components/ui/Modal";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const ViewSubmissionModal = ({ open, setOpen, submission, setReview }) => {
  if (!submission) return null;

  const canReview =
    submission.status === "SUBMITTED" || submission.status === "UNDER_REVIEW";

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title="Submission Details"
      description="Review mentee submission"
      maxWidth="max-w-4xl"
      actions={
        <>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              setOpen(false);
              setReview(true);
            }}
          >
            {canReview ? "Review Submission" : "View Review Status"}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="wd-type-heading text-[var(--wd-white)]">
              {submission.task}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={submission.overdue ? "overdue" : "yellow"}>
                {submission.overdue ? "Overdue" : "On Time"}
              </Badge>
              <Badge status={submission.status} />
            </div>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:gap-6 wd-type-body-sm text-[var(--wd-muted)]">
            <div className="flex items-center gap-2">
              <User size={16} aria-hidden="true" />
              {submission.menteeId ? (
                <Link
                  href={`/profile/${submission.menteeId}`}
                  className="hover:text-[var(--wd-yellow)] transition-colors duration-150"
                >
                  {submission.mentee}
                </Link>
              ) : (
                <span>{submission.mentee}</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} aria-hidden="true" />
              <span>Submitted: {submission.submittedAt}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href={submission.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 hover:border-[var(--wd-yellow)]/40 transition-colors duration-150"
          >
            <FaGithub
              size={22}
              className="shrink-0 text-[var(--wd-yellow)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h4 className="wd-type-label text-[var(--wd-white)]">
                GitHub Repository
              </h4>
              <p className="wd-type-caption text-[var(--wd-muted)] truncate font-mono">
                {submission.github}
              </p>
            </div>
          </a>

          {submission.live ? (
            <a
              href={submission.live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 hover:border-[var(--wd-yellow)]/40 transition-colors duration-150"
            >
              <ExternalLink
                size={22}
                className="shrink-0 text-[var(--wd-yellow)]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <h4 className="wd-type-label text-[var(--wd-white)]">
                  Live Deployment
                </h4>
                <p className="wd-type-caption text-[var(--wd-muted)] truncate font-mono">
                  {submission.live}
                </p>
              </div>
            </a>
          ) : (
            <div className="flex items-center gap-4 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 opacity-60">
              <ExternalLink
                size={22}
                className="shrink-0 text-[var(--wd-muted)]"
                aria-hidden="true"
              />
              <div>
                <h4 className="wd-type-label text-[var(--wd-white)]">
                  Live Deployment
                </h4>
                <p className="wd-type-caption text-[var(--wd-muted)]">
                  Not provided
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4">
          <h4 className="wd-type-eyebrow text-[var(--wd-muted)] mb-2">
            Mentee Notes
          </h4>
          <p className="wd-type-body-sm text-[var(--wd-white)] whitespace-pre-wrap">
            {submission.notes || "No notes provided."}
          </p>
        </div>

        {(submission.feedback || typeof submission.score === "number") && (
          <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4">
            <h4 className="wd-type-eyebrow text-[var(--wd-yellow)] mb-2">
              Previous Review
            </h4>
            {typeof submission.score === "number" && (
              <p className="wd-type-label text-[var(--wd-yellow)] mb-1">
                Score: {submission.score} / 100
              </p>
            )}
            {submission.feedback && (
              <p className="wd-type-body-sm text-[var(--wd-white)] whitespace-pre-wrap">
                {submission.feedback}
              </p>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ViewSubmissionModal;
