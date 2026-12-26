"use client";

import { useState } from "react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import ReviewSubmissionModal from "@/components/mentor/submissions/ReviewSubmissionModal";
import SubmissionsTable from "@/components/mentor/submissions/SubmissionsTable";
import ViewSubmissionModal from "@/components/mentor/submissions/ViewSubmissionModal";

const MentorSubmissionsPage = ({ submissions = [] }) => {
  const [reviewOpen, setReviewOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState(null);

  const selectedSubmission =
    submissions.find((s) => s.assignmentId === selectedAssignmentId) || null;

  const handleView = (item) => {
    setSelectedAssignmentId(item.assignmentId);
    setViewOpen(true);
  };

  const handleReview = (item) => {
    setSelectedAssignmentId(item.assignmentId);
    setReviewOpen(true);
  };

  return (
    <PageWrapper title="Submissions" subtitle="Review Mentee Submissions">
      <SubmissionsTable
        submissions={submissions}
        onView={handleView}
        onReview={handleReview}
      />

      <ReviewSubmissionModal
        key={selectedSubmission?.assignmentId || "none"}
        open={reviewOpen}
        setOpen={setReviewOpen}
        submission={selectedSubmission}
      />
      <ViewSubmissionModal
        open={viewOpen}
        setOpen={setViewOpen}
        setReview={setReviewOpen}
        submission={selectedSubmission}
      />
    </PageWrapper>
  );
};

export default MentorSubmissionsPage;
