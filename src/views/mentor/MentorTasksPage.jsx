"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import AssignTaskModal from "@/components/mentor/tasks/AssignTaskModal";
import TaskTable from "@/components/mentor/tasks/TaskTable";
import { deleteTaskAction } from "@/features/actions/taskActions";
import { useToast } from "@/components/ui/Toast";

const MentorTasksPage = ({ mentorTasks = [], mentees = [] }) => {
  const router = useRouter();
  const { toast } = useToast();
  const [taskModal, setTaskModal] = useState(false);
  const [confirmDeleteTask, setConfirmDeleteTask] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const [error, setError] = useState("");

  const handleConfirmDelete = async () => {
    if (!confirmDeleteTask) return;
    setError("");
    setDeletingTaskId(confirmDeleteTask.taskId);
    try {
      await deleteTaskAction(confirmDeleteTask.taskId);
      toast.success("Task deleted.", "Deleted");
      setConfirmDeleteTask(null);
      router.refresh();
    } catch (err) {
      const msg = err?.message || "Failed to delete task.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setDeletingTaskId(null);
    }
  };

  return (
    <PageWrapper
      title="Tasks"
      subtitle="Manage mentee assignments"
      actions={
        <>
          <Button
            variant="secondary"
            disabled
            title="Competitions API is not available yet"
          >
            Create Competition
          </Button>
          <Button variant="primary" onClick={() => setTaskModal(true)}>
            Assign Task
          </Button>
        </>
      }
    >
      {error && (
        <div className="mb-4 rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
          {error}
        </div>
      )}

      <TaskTable
        tasks={mentorTasks}
        onRequestDelete={setConfirmDeleteTask}
        deletingTaskId={deletingTaskId}
      />

      <AssignTaskModal
        open={taskModal}
        setOpen={setTaskModal}
        mentees={mentees}
      />

      <Modal
        open={Boolean(confirmDeleteTask)}
        onClose={() => !deletingTaskId && setConfirmDeleteTask(null)}
        closeDisabled={Boolean(deletingTaskId)}
        title="Delete Task"
        description="This removes the task and all of its assignments."
        maxWidth="max-w-md"
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => setConfirmDeleteTask(null)}
              disabled={Boolean(deletingTaskId)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              loading={Boolean(deletingTaskId)}
              onClick={handleConfirmDelete}
            >
              {deletingTaskId ? "Deleting..." : "Delete Task"}
            </Button>
          </>
        }
      >
        <p className="wd-type-body-sm text-[var(--wd-white)]">
          Are you sure you want to delete{" "}
          <span className="font-bold text-[var(--wd-yellow)]">
            {confirmDeleteTask?.title}
          </span>
          ? This action cannot be undone.
        </p>
      </Modal>
    </PageWrapper>
  );
};

export default MentorTasksPage;
