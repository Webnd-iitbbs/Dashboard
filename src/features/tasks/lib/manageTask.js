import "server-only";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/features/auth/lib/auth";
import { formatDateTimeIST, parseIstDateTime } from "@/lib/date";
import { AppError } from "@/lib/errors";

function revalidateTaskLoopPaths() {
  revalidatePath("/tasks");
  revalidatePath("/submissions");
  revalidatePath("/leaderboard");
  revalidatePath("/dashboard");
  revalidatePath("/profile");
  revalidatePath("/mentees");
}

function validateIntRange(value, { min, max, label }) {
  if (
    value === undefined ||
    value === null ||
    (typeof value !== "number" && typeof value !== "string")
  ) {
    throw new AppError(`${label} is required`);
  }
  const str = String(value).trim();
  if (!/^\d+$/.test(str)) {
    throw new AppError(`${label} must be an integer between ${min} and ${max}`);
  }
  const num = Number(str);
  if (!Number.isInteger(num) || num < min || num > max) {
    throw new AppError(`${label} must be an integer between ${min} and ${max}`);
  }
  return num;
}

export async function createTask(data) {
  const user = await getCurrentUser();

  if (!user) {
    throw new AppError("Unauthorized");
  }

  if (user.role !== "MENTOR" && user.role !== "ADMIN") {
    throw new AppError("Access denied");
  }

  if (!data || typeof data !== "object") {
    throw new AppError("Invalid task payload");
  }

  const title = typeof data.title === "string" ? data.title.trim() : "";
  const description =
    typeof data.description === "string" ? data.description.trim() : "";

  if (!title || title.length > 200) {
    throw new AppError("Valid task title is required (max 200 characters)");
  }

  if (!description || description.length > 5000) {
    throw new AppError("Valid task description is required (max 5000 characters)");
  }

  let techStack = null;
  if (data.techStack !== undefined && data.techStack !== null) {
    if (typeof data.techStack !== "string") {
      throw new AppError("Invalid tech stack");
    }
    const trimmedStack = data.techStack.trim();
    if (trimmedStack.length > 500) {
      throw new AppError("Tech stack is too long");
    }
    techStack = trimmedStack || null;
  }

  let referenceUrl = null;
  if (data.referenceUrl !== undefined && data.referenceUrl !== null) {
    if (typeof data.referenceUrl !== "string") {
      throw new AppError("Invalid reference URL");
    }
    const trimmedUrl = data.referenceUrl.trim();
    if (trimmedUrl) {
      let parsedUrl;
      try {
        parsedUrl = new URL(trimmedUrl);
      } catch {
        throw new AppError("Invalid reference URL");
      }
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        throw new AppError("Reference URL must use http or https");
      }
      referenceUrl = parsedUrl.toString();
    }
  }

  const parsedDeadline = parseIstDateTime(data.deadline);
  if (!parsedDeadline) {
    throw new AppError("Valid deadline is required");
  }
  if (parsedDeadline.getTime() <= Date.now()) {
    throw new AppError("Deadline must be in the future");
  }

  const xpReward = validateIntRange(data.xpReward, {
    min: 1,
    max: 1000,
    label: "XP reward",
  });

  if (
    !Array.isArray(data.assignedStudents) ||
    data.assignedStudents.length === 0
  ) {
    throw new AppError("At least one student must be assigned");
  }

  const rawStudentIds = data.assignedStudents.map((id) => {
    if (typeof id !== "string" || !id.trim()) {
      throw new AppError("Invalid student ID");
    }
    return id.trim();
  });
  const studentIds = [...new Set(rawStudentIds)];

  if (user.role === "MENTOR") {
    const activeLinks = await prisma.mentorStudent.findMany({
      where: {
        mentorId: user.id,
        isActive: true,
        studentId: { in: studentIds },
        student: {
          isActive: true,
          role: "MEMBER",
        },
      },
      select: { studentId: true },
    });

    if (activeLinks.length !== studentIds.length) {
      throw new AppError("You can only assign tasks to your own active mentees");
    }
  } else {
    const validStudents = await prisma.user.findMany({
      where: {
        id: { in: studentIds },
        isActive: true,
        role: "MEMBER",
      },
      select: { id: true },
    });

    if (validStudents.length !== studentIds.length) {
      throw new AppError("One or more assigned students are invalid");
    }
  }

  const task = await prisma.$transaction(async (tx) => {
    const createdTask = await tx.task.create({
      data: {
        title,
        description,
        techStack,
        referenceUrl,
        deadline: parsedDeadline,
        xpReward,
        creatorId: user.id,
      },
      select: {
        id: true,
        title: true,
        deadline: true,
        xpReward: true,
      },
    });

    await tx.taskAssignment.createMany({
      data: studentIds.map((studentId) => ({
        taskId: createdTask.id,
        studentId,
      })),
    });

    return createdTask;
  });

  revalidateTaskLoopPaths();
  return {
    id: task.id,
    title: task.title,
    deadline: task.deadline.toISOString(),
    xpReward: task.xpReward,
  };
}

export async function deleteTask(taskId) {
  const user = await getCurrentUser();

  if (!user) {
    throw new AppError("Unauthorized");
  }

  if (user.role !== "MENTOR" && user.role !== "ADMIN") {
    throw new AppError("Access denied");
  }

  if (typeof taskId !== "string" || !taskId.trim()) {
    throw new AppError("Invalid task ID");
  }
  const cleanTaskId = taskId.trim();

  await prisma.$transaction(async (tx) => {
    const task = await tx.task.findUnique({
      where: { id: cleanTaskId },
      select: {
        id: true,
        creatorId: true,
      },
    });

    if (!task) {
      throw new AppError("Task not found");
    }

    if (task.creatorId !== user.id) {
      throw new AppError("Only the task creator can delete this task");
    }

    const submissionCount = await tx.taskSubmission.count({
      where: {
        assignment: {
          taskId: cleanTaskId,
        },
      },
    });

    if (submissionCount > 0) {
      throw new AppError("Cannot delete a task that already has submissions");
    }

    await tx.taskAssignment.deleteMany({
      where: { taskId: cleanTaskId },
    });

    await tx.task.delete({
      where: { id: cleanTaskId },
    });
  });

  revalidateTaskLoopPaths();
  return { success: true };
}

export async function submitAssignment(data) {
  const user = await getCurrentUser();

  if (!user) {
    throw new AppError("Unauthorized");
  }

  if (user.role !== "MEMBER") {
    throw new AppError("Only members can submit tasks");
  }

  if (!data || typeof data !== "object") {
    throw new AppError("Invalid submission payload");
  }

  const assignmentId =
    typeof data.assignmentId === "string" ? data.assignmentId.trim() : "";
  if (!assignmentId) {
    throw new AppError("Invalid assignment ID");
  }

  const rawGithub =
    typeof data.githubUrl === "string" ? data.githubUrl.trim() : "";
  if (!rawGithub) {
    throw new AppError("GitHub URL is required");
  }

  let parsedGithub;
  try {
    parsedGithub = new URL(rawGithub);
  } catch {
    throw new AppError("Please enter a valid GitHub URL");
  }
  if (
    parsedGithub.protocol !== "https:" ||
    (parsedGithub.hostname !== "github.com" &&
      parsedGithub.hostname !== "www.github.com") ||
    parsedGithub.pathname.length <= 1
  ) {
    throw new AppError("GitHub URL must start with https://github.com/...");
  }
  const githubUrl = parsedGithub.toString();

  let deployedLink = null;
  if (data.deployedLink !== undefined && data.deployedLink !== null) {
    if (typeof data.deployedLink !== "string") {
      throw new AppError("Invalid deployed link");
    }
    const rawDeployed = data.deployedLink.trim();
    if (rawDeployed) {
      let parsedDeployed;
      try {
        parsedDeployed = new URL(rawDeployed);
      } catch {
        throw new AppError("Please enter a valid deployed URL");
      }
      if (parsedDeployed.protocol !== "https:") {
        throw new AppError("Deployed link must use https://");
      }
      deployedLink = parsedDeployed.toString();
    }
  }

  let message = null;
  if (data.notes !== undefined && data.notes !== null) {
    if (typeof data.notes !== "string") {
      throw new AppError("Invalid notes");
    }
    const trimmedNotes = data.notes.trim();
    if (trimmedNotes.length > 5000) {
      throw new AppError("Notes cannot exceed 5000 characters");
    }
    message = trimmedNotes || null;
  }

  await prisma.$transaction(async (tx) => {
    const assignment = await tx.taskAssignment.findUnique({
      where: { id: assignmentId },
      select: {
        id: true,
        studentId: true,
        status: true,
      },
    });

    if (!assignment) {
      throw new AppError("Assignment not found");
    }

    if (assignment.studentId !== user.id) {
      throw new AppError("You can only submit your own assignments");
    }

    if (assignment.status !== "PENDING" && assignment.status !== "REJECTED") {
      throw new AppError(
        "Only pending or rejected assignments can be submitted"
      );
    }

    const updated = await tx.taskAssignment.updateMany({
      where: {
        id: assignmentId,
        studentId: user.id,
        status: { in: ["PENDING", "REJECTED"] },
      },
      data: {
        status: "SUBMITTED",
        submittedAt: new Date(),
        reviewedAt: null,
        completedAt: null,
      },
    });

    if (updated.count !== 1) {
      throw new AppError("Assignment was already submitted");
    }

    await tx.taskSubmission.upsert({
      where: { assignmentId },
      create: {
        assignmentId,
        githubUrl,
        deployedLink,
        message,
      },
      update: {
        githubUrl,
        deployedLink,
        message,
        feedback: null,
        score: null,
        reviewedById: null,
      },
      select: { id: true },
    });
  });

  revalidateTaskLoopPaths();
  return { success: true };
}

export async function reviewSubmission(data) {
  const user = await getCurrentUser();

  if (!user) {
    throw new AppError("Unauthorized");
  }

  if (user.role !== "MENTOR") {
    throw new AppError("Only mentors can review submissions");
  }

  if (!data || typeof data !== "object") {
    throw new AppError("Invalid review payload");
  }

  const assignmentId =
    typeof data.assignmentId === "string" ? data.assignmentId.trim() : "";
  if (!assignmentId) {
    throw new AppError("Invalid assignment ID");
  }

  const decision =
    typeof data.decision === "string" ? data.decision.trim() : "";
  if (decision !== "APPROVE" && decision !== "REJECT") {
    throw new AppError("Invalid review decision");
  }

  let feedback = null;
  if (data.feedback !== undefined && data.feedback !== null) {
    if (typeof data.feedback !== "string") {
      throw new AppError("Invalid feedback");
    }
    const trimmedFeedback = data.feedback.trim();
    if (trimmedFeedback.length > 5000) {
      throw new AppError("Feedback cannot exceed 5000 characters");
    }
    feedback = trimmedFeedback || null;
  }

  if (decision === "REJECT" && !feedback) {
    throw new AppError("Feedback is required when rejecting a submission");
  }

  let score = null;
  if (
    data.score !== undefined &&
    data.score !== null &&
    String(data.score).trim() !== ""
  ) {
    score = validateIntRange(data.score, {
      min: 0,
      max: 100,
      label: "Score",
    });
  }

  await prisma.$transaction(async (tx) => {
    const assignment = await tx.taskAssignment.findUnique({
      where: { id: assignmentId },
      select: {
        id: true,
        status: true,
        studentId: true,
        task: {
          select: {
            id: true,
            xpReward: true,
          },
        },
        student: {
          select: {
            id: true,
            isActive: true,
            role: true,
          },
        },
        submission: {
          select: {
            id: true,
          },
        },
      },
    });

    if (!assignment || !assignment.submission) {
      throw new AppError("Submission not found");
    }

    if (!assignment.student.isActive || assignment.student.role !== "MEMBER") {
      throw new AppError("Student account is not an active member");
    }

    const activeLink = await tx.mentorStudent.findFirst({
      where: {
        mentorId: user.id,
        studentId: assignment.studentId,
        isActive: true,
      },
      select: { id: true },
    });

    if (!activeLink) {
      throw new AppError(
        "You can only review submissions from your active mentees"
      );
    }

    const now = new Date();
    const nextStatus = decision === "APPROVE" ? "COMPLETED" : "REJECTED";

    const updated = await tx.taskAssignment.updateMany({
      where: {
        id: assignmentId,
        status: { in: ["SUBMITTED", "UNDER_REVIEW"] },
      },
      data: {
        status: nextStatus,
        reviewedAt: now,
        completedAt: decision === "APPROVE" ? now : null,
      },
    });

    if (updated.count !== 1) {
      throw new AppError("This submission has already been reviewed");
    }

    await tx.taskSubmission.update({
      where: { assignmentId },
      data: {
        feedback,
        score,
        reviewedById: user.id,
      },
      select: { id: true },
    });

    if (decision === "APPROVE") {
      await tx.user.update({
        where: { id: assignment.studentId },
        data: {
          xp: {
            increment: assignment.task.xpReward,
          },
        },
        select: { id: true },
      });
    }
  });

  revalidateTaskLoopPaths();
  return { success: true };
}

export async function fetchMemberAssignments(memberId) {
  if (!memberId) {
    throw new Error("Member ID is required");
  }

  const assignments = await prisma.taskAssignment.findMany({
    where: {
      studentId: memberId,
    },
    select: {
      id: true,
      status: true,
      assignedAt: true,
      submittedAt: true,
      reviewedAt: true,
      completedAt: true,
      task: {
        select: {
          id: true,
          title: true,
          description: true,
          techStack: true,
          referenceUrl: true,
          deadline: true,
          createdAt: true,
          xpReward: true,
          creator: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
      submission: {
        select: {
          id: true,
          githubUrl: true,
          deployedLink: true,
          message: true,
          feedback: true,
          score: true,
        },
      },
    },
    orderBy: {
      task: {
        deadline: "asc",
      },
    },
  });

  const nowMs = Date.now();

  return assignments.map((a) => {
    const isLate = Boolean(
      a.submittedAt &&
        a.task.deadline &&
        a.submittedAt.getTime() > a.task.deadline.getTime()
    );
    const isOverdue =
      isLate ||
      (a.status !== "COMPLETED" &&
        a.status !== "SUBMITTED" &&
        a.status !== "UNDER_REVIEW" &&
        a.task.deadline.getTime() < nowMs);

    return {
      id: a.id,
      status: a.status,
      assignedAt: a.assignedAt.toISOString(),
      submittedAt: a.submittedAt ? a.submittedAt.toISOString() : null,
      submittedAtLabel: a.submittedAt ? formatDateTimeIST(a.submittedAt) : null,
      reviewedAtLabel: a.reviewedAt ? formatDateTimeIST(a.reviewedAt) : null,
      completedAtLabel: a.completedAt ? formatDateTimeIST(a.completedAt) : null,
      isLate,
      isOverdue,
      task: {
        id: a.task.id,
        title: a.task.title,
        description: a.task.description,
        techStack: a.task.techStack,
        referenceUrl: a.task.referenceUrl,
        deadline: a.task.deadline.toISOString(),
        deadlineLabel: formatDateTimeIST(a.task.deadline),
        createdAt: a.task.createdAt.toISOString(),
        createdAtLabel: formatDateTimeIST(a.task.createdAt),
        xpReward: a.task.xpReward,
        creatorId: a.task.creator?.id || null,
        creatorName: a.task.creator?.name || "Mentor",
      },
      submission: a.submission
        ? {
            id: a.submission.id,
            githubUrl: a.submission.githubUrl,
            deployedLink: a.submission.deployedLink,
            message: a.submission.message,
            feedback: a.submission.feedback,
            score: a.submission.score,
          }
        : null,
    };
  });
}
