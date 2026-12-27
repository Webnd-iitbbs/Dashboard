"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { createTaskAction } from "@/features/actions/taskActions";
import { useToast } from "@/components/ui/Toast";

const INITIAL_TASK_STATE = {
  title: "",
  description: "",
  techStack: "",
  referenceUrl: "",
  deadline: "",
  xpReward: 50,
  assignedStudents: [],
};

const AssignTaskModal = ({ open, setOpen, mentees = [] }) => {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [task, setTask] = useState(INITIAL_TASK_STATE);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]:
        type === "number" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const toggleMentee = (studentId) => {
    setTask((prev) => ({
      ...prev,
      assignedStudents: prev.assignedStudents.includes(studentId)
        ? prev.assignedStudents.filter((id) => id !== studentId)
        : [...prev.assignedStudents, studentId],
    }));
  };

  const handleClose = () => {
    if (loading) return;
    setError(null);
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      const result = await createTaskAction(task);
      if (!result?.ok) {
        const msg =
          result?.error || "Failed to assign task. Please try again.";
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success("Task assigned successfully!", "Success");
      setTask(INITIAL_TASK_STATE);
      setOpen(false);
      router.refresh();
    } catch {
      const msg = "Failed to assign task. Please try again.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      closeDisabled={loading}
      title="Assign Task"
      description="Create a new task for your active mentees"
      maxWidth="max-w-3xl"
      actions={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="assign-task-form"
            variant="primary"
            loading={loading}
            disabled={mentees.length === 0}
          >
            {loading ? "Assigning Task..." : "Assign Task"}
          </Button>
        </>
      }
    >
      {error && (
        <div className="mb-4 rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
          {error}
        </div>
      )}

      <form
        id="assign-task-form"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div className="space-y-2">
          <span className="block wd-type-label text-[var(--wd-white)]">
            Select Mentees
          </span>

          <div className="h-40 overflow-y-auto rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-3 space-y-2.5 wd-scroll">
            {mentees.length === 0 ? (
              <p className="wd-type-body-sm text-[var(--wd-muted)]">
                No active mentees assigned to you yet.
              </p>
            ) : (
              mentees.map((mentee) => (
                <label
                  key={mentee.id}
                  className="flex min-h-[32px] items-center gap-3 cursor-pointer wd-type-body-sm text-[var(--wd-white)]"
                >
                  <input
                    type="checkbox"
                    checked={task.assignedStudents.includes(mentee.id)}
                    onChange={() => toggleMentee(mentee.id)}
                    disabled={loading}
                    className="h-4 w-4 accent-[var(--wd-yellow)]"
                  />
                  <span>{mentee.name}</span>
                </label>
              ))
            )}
          </div>
        </div>

        <Input
          label="Task Title"
          name="title"
          value={task.title}
          required
          disabled={loading}
          onChange={handleChange}
        />

        <Textarea
          label="Problem Statement"
          name="description"
          value={task.description}
          required
          disabled={loading}
          rows={5}
          onChange={handleChange}
        />

        <Input
          label="Required Tech Stack"
          name="techStack"
          value={task.techStack}
          disabled={loading}
          placeholder="HTML, CSS, React..."
          onChange={handleChange}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Deadline (IST)"
            name="deadline"
            type="datetime-local"
            value={task.deadline}
            required
            disabled={loading}
            onChange={handleChange}
          />

          <Input
            label="XP Reward (1 - 1000)"
            name="xpReward"
            type="number"
            min={1}
            max={1000}
            value={task.xpReward}
            required
            disabled={loading}
            onChange={handleChange}
          />
        </div>

        <Input
          label="Attach Reference URL"
          name="referenceUrl"
          type="url"
          value={task.referenceUrl}
          disabled={loading}
          placeholder="https://..."
          onChange={handleChange}
        />
      </form>
    </Modal>
  );
};

export default AssignTaskModal;
