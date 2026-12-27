"use client";

import { useState } from "react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import ReviewSubmissionModal from "@/components/mentor/submissions/ReviewSubmissionModal";
import SubmissionsTable from "@/components/mentor/submissions/SubmissionsTable";
import ViewSubmissionModal from "@/components/mentor/submissions/ViewSubmissionModal";

const MentorSubmissionsPage = ({ submissions = [] }) => {
  const [reviewOpen, setReviewOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const query = search.trim().toLowerCase();
  const hasFilters = Boolean(query) || statusFilter !== "ALL";

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
  };

  const filteredSubmissions = submissions.filter((item) => {
    const matchesSearch =
      !query ||
      item.task.toLowerCase().includes(query) ||
      item.mentee.toLowerCase().includes(query);
    const matchesStatus =
      statusFilter === "ALL" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <Input
            variant="search"
            placeholder="Search by task or mentee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search submissions"
          />
        </div>
        <Select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={[
            { value: "ALL", label: "All Statuses" },
            { value: "SUBMITTED", label: "Submitted" },
            { value: "UNDER_REVIEW", label: "Under Review" },
            { value: "COMPLETED", label: "Completed" },
            { value: "REJECTED", label: "Rejected" },
          ]}
        />
      </div>

      <SubmissionsTable
        submissions={filteredSubmissions}
        onView={handleView}
        onReview={handleReview}
        hasFilters={hasFilters}
        onClearFilters={clearFilters}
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
