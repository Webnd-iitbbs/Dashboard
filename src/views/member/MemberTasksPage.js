"use client";

import React, { useState } from "react";
import { ClipboardList, ArrowLeft } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import TaskCard from "@/components/members/myTasks/TaskCard";
import TaskDesc from "@/components/members/myTasks/TaskDesc";

const MemberTasksPage = ({ assignments = [] }) => {
  const [selectedId, setSelectedId] = useState(assignments[0]?.id || null);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  const selectedAssignment =
    assignments.find((a) => a.id === selectedId) || assignments[0] || null;

  const handleSelect = (assignmentId) => {
    setSelectedId(assignmentId);
    setMobileDetailOpen(true);
  };

  if (assignments.length === 0) {
    return (
      <PageWrapper
        title="My Tasks"
        subtitle="View assigned tasks and submit your work"
      >
        <EmptyState
          icon={ClipboardList}
          title="No tasks assigned"
          description="Tasks assigned by your mentor will appear here."
        />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper
      title="My Tasks"
      subtitle="View assigned tasks and submit your work"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          className={`lg:col-span-5 xl:col-span-4 space-y-3 ${
            mobileDetailOpen ? "hidden lg:block" : "block"
          }`}
        >
          {assignments.map((assignment) => {
            const { task } = assignment;
            const stack = task.techStack
              ? task.techStack
                  .split(/[,\n]+/)
                  .map((t) => t.trim())
                  .filter(Boolean)
              : [];

            return (
              <TaskCard
                key={assignment.id}
                title={task.title}
                techStack={stack}
                deadline={task.deadline}
                createdAt={task.createdAt}
                xpReward={task.xpReward}
                status={assignment.status}
                selected={selectedAssignment?.id === assignment.id}
                onClick={() => handleSelect(assignment.id)}
              />
            );
          })}
        </div>

        <div
          className={`lg:col-span-7 xl:col-span-8 flex-col gap-3 ${
            mobileDetailOpen ? "flex" : "hidden lg:flex"
          }`}
        >
          {mobileDetailOpen && (
            <div className="lg:hidden">
              <Button
                variant="secondary"
                onClick={() => setMobileDetailOpen(false)}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to tasks
              </Button>
            </div>
          )}

          {selectedAssignment && (
            <TaskDesc
              key={`${selectedAssignment.id}-${selectedAssignment.status}-${selectedAssignment.submission?.githubUrl || ""}-${selectedAssignment.submission?.message || ""}`}
              assignment={selectedAssignment}
            />
          )}
        </div>
      </div>
    </PageWrapper>
  );
};

export default MemberTasksPage;
