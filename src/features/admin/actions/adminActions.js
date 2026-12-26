"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/features/auth/lib/auth";

const ALLOWED_TARGET_ROLES = new Set(["MEMBER", "MENTOR"]);

function validateId(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Invalid ${label}`);
  }
  return value.trim();
}

function revalidateAdminPaths() {
  revalidatePath("/members");
  revalidatePath("/mentors");
  revalidatePath("/dashboard");
  revalidatePath("/profile");
  revalidatePath("/tasks");
  revalidatePath("/mentees");
}

export async function assignMentorAction(payload) {
  await requireRole("ADMIN");

  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid assignment payload");
  }

  const studentId = validateId(payload.studentId, "member ID");
  const mentorId = validateId(payload.mentorId, "mentor ID");

  if (studentId === mentorId) {
    throw new Error("A member cannot be assigned to themselves");
  }

  await prisma.$transaction(async (tx) => {
    const [student, mentor] = await Promise.all([
      tx.user.findUnique({
        where: { id: studentId },
        select: { id: true, role: true, isActive: true },
      }),
      tx.user.findUnique({
        where: { id: mentorId },
        select: { id: true, role: true, isActive: true },
      }),
    ]);

    if (!student) {
      throw new Error("Member not found");
    }

    if (student.role !== "MEMBER") {
      throw new Error("Only users with role MEMBER can be assigned a mentor");
    }

    if (!mentor) {
      throw new Error("Mentor not found");
    }

    if (mentor.role !== "MENTOR" || !mentor.isActive) {
      throw new Error("Selected mentor must be an active user with role MENTOR");
    }

    await tx.mentorStudent.updateMany({
      where: {
        studentId,
        isActive: true,
      },
      data: {
        isActive: false,
      },
    });

    await tx.mentorStudent.upsert({
      where: {
        mentorId_studentId: {
          mentorId,
          studentId,
        },
      },
      update: {
        isActive: true,
      },
      create: {
        mentorId,
        studentId,
        isActive: true,
      },
    });
  });

  revalidateAdminPaths();
  return { success: true };
}

export async function updateUserRoleAction(payload) {
  const admin = await requireRole("ADMIN");

  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid role update payload");
  }

  const userId = validateId(payload.userId, "user ID");
  const targetRole =
    typeof payload.role === "string" ? payload.role.trim() : "";

  if (!ALLOWED_TARGET_ROLES.has(targetRole)) {
    throw new Error("Invalid target role");
  }

  if (userId === admin.id) {
    throw new Error("You cannot change your own role");
  }

  await prisma.$transaction(async (tx) => {
    const target = await tx.user.findUnique({
      where: { id: userId },
      select: { id: true, role: true },
    });

    if (!target) {
      throw new Error("User not found");
    }

    if (target.role === "ADMIN") {
      throw new Error("Cannot modify another admin user");
    }

    if (targetRole === "MENTOR") {
      if (target.role !== "MEMBER") {
        throw new Error("Only users with role MEMBER can be promoted to MENTOR");
      }

      await tx.user.update({
        where: { id: userId },
        data: { role: "MENTOR" },
        select: { id: true },
      });

      await tx.mentorStudent.updateMany({
        where: {
          studentId: userId,
          isActive: true,
        },
        data: {
          isActive: false,
        },
      });
    } else {
      if (target.role !== "MENTOR") {
        throw new Error("Only users with role MENTOR can be demoted to MEMBER");
      }

      await tx.user.update({
        where: { id: userId },
        data: { role: "MEMBER" },
        select: { id: true },
      });

      await tx.mentorStudent.updateMany({
        where: {
          mentorId: userId,
          isActive: true,
        },
        data: {
          isActive: false,
        },
      });
    }
  });

  revalidateAdminPaths();
  return { success: true };
}

export async function setUserActiveAction(payload) {
  const admin = await requireRole("ADMIN");

  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid status update payload");
  }

  const userId = validateId(payload.userId, "user ID");
  if (typeof payload.isActive !== "boolean") {
    throw new Error("Invalid active status");
  }
  const nextActive = payload.isActive;

  if (userId === admin.id) {
    throw new Error("You cannot suspend or modify your own account");
  }

  await prisma.$transaction(async (tx) => {
    const target = await tx.user.findUnique({
      where: { id: userId },
      select: { id: true, role: true },
    });

    if (!target) {
      throw new Error("User not found");
    }

    if (target.role === "ADMIN") {
      throw new Error("Cannot suspend or activate an admin user");
    }

    await tx.user.update({
      where: { id: userId },
      data: { isActive: nextActive },
      select: { id: true },
    });

    if (!nextActive && target.role === "MENTOR") {
      await tx.mentorStudent.updateMany({
        where: {
          mentorId: userId,
          isActive: true,
        },
        data: {
          isActive: false,
        },
      });
    }
  });

  revalidateAdminPaths();
  return { success: true };
}
