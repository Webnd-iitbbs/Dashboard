"use server";

import { handleAction } from "@/lib/errors";
import {
  createTask,
  deleteTask,
  reviewSubmission,
  submitAssignment,
} from "../tasks/lib/manageTask";

export async function createTaskAction(data) {
  return handleAction(
    () => createTask(data),
    "Failed to assign task. Please try again."
  );
}

export async function deleteTaskAction(taskId) {
  return handleAction(
    () => deleteTask(taskId),
    "Failed to delete task. Please try again."
  );
}

export async function submitTaskAction(data) {
  return handleAction(
    () => submitAssignment(data),
    "Failed to submit task. Please try again."
  );
}

export async function reviewSubmissionAction(data) {
  return handleAction(
    () => reviewSubmission(data),
    "Failed to submit review. Please try again."
  );
}
