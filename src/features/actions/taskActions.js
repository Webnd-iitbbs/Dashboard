"use server";

import {
  createTask,
  deleteTask,
  reviewSubmission,
  submitAssignment,
} from "../tasks/lib/manageTask";

export async function createTaskAction(data) {
  return await createTask(data);
}

export async function deleteTaskAction(taskId) {
  return await deleteTask(taskId);
}

export async function submitTaskAction(data) {
  return await submitAssignment(data);
}

export async function reviewSubmissionAction(data) {
  return await reviewSubmission(data);
}
