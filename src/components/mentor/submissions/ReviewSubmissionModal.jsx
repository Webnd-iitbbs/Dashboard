"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { reviewSubmissionAction } from "@/features/actions/taskActions";
import { useToast } from "@/components/ui/Toast";

const ReviewSubmissionModal = ({ open, setOpen, submission }) => {
  const router = useRouter();
  const { toast } = useToast();

  const [score, setScore] = useState(
    submission?.score !== null && submission?.score !== undefined
      ? String(submission.score)
      : ""
  );
  const [feedback, setFeedback] = useState(submission?.feedback || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!submission) return null;

  const canReview =
    submission.status === "SUBMITTED" || submission.status === "UNDER_REVIEW";

  const handleClose = () => {
    if (loading) return;
    setError("");
    setOpen(false);
  };

  const handleDecision = async (decision) => {
    setError("");
    if (decision === "REJECT" && !feedback.trim()) {
      setError("Feedback is required when rejecting a submission.");
      return;
    }

    setLoading(true);
    try {
      const result = await reviewSubmissionAction({
        assignmentId: submission.assignmentId,
        decision,
        feedback,
        score: score.trim() === "" ? null : Number(score),
      });
      if (!result?.ok) {
        const msg = result?.error || "Failed to submit review.";
        setError(msg);
        toast.error(msg, "Review Error");
        return;
      }
      toast.success(
        decision === "APPROVE"
          ? `Approved submission (+${submission.xpReward} XP awarded)`
          : "Submission rejected. Mentee can resubmit.",
        "Review Saved"
      );
      setOpen(false);
      router.refresh();
    } catch {
      const msg = "Failed to submit review.";
      setError(msg);
      toast.error(msg, "Review Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      closeDisabled={loading}
      title={`Review ${submission.mentee}'s Submission`}
      description={`${submission.task} · Task Reward: +${submission.xpReward} XP on approval`}
      maxWidth="max-w-2xl"
      actions={
        canReview ? (
          <>
            <Button
              variant="danger"
              loading={loading}
              onClick={() => handleDecision("REJECT")}
            >
              Reject (Allow Resubmit)
            </Button>
            <Button
              variant="primary"
              loading={loading}
              onClick={() => handleDecision("APPROVE")}
            >
              Approve (+{submission.xpReward} XP)
            </Button>
          </>
        ) : (
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        )
      }
    >
      {error && (
        <div className="mb-4 rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
          {error}
        </div>
      )}

      {!canReview ? (
        <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4 space-y-2">
          <Badge status={submission.status} />
          {typeof submission.score === "number" && (
            <p className="wd-type-label text-[var(--wd-yellow)]">
              Score: {submission.score} / 100
            </p>
          )}
          {submission.feedback && (
            <p className="wd-type-body-sm text-[var(--wd-white)] whitespace-pre-wrap">
              Feedback: {submission.feedback}
            </p>
          )}
          {submission.reviewedAt && (
            <p className="wd-type-caption text-[var(--wd-muted)]">
              Reviewed {submission.reviewedAt}
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <Input
            label="Score (Optional, 0 - 100; does not change XP)"
            type="number"
            min={0}
            max={100}
            value={score}
            onChange={(e) => setScore(e.target.value)}
            disabled={loading}
            placeholder="e.g. 90"
          />

          <Textarea
            label="Feedback (Required when rejecting)"
            rows={5}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            disabled={loading}
            placeholder="Write feedback for the mentee..."
          />
        </div>
      )}
    </Modal>
  );
};

export default ReviewSubmissionModal;
