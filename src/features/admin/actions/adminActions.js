"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/features/auth/lib/auth";
import { AppError, handleAction } from "@/lib/errors";
import {
  MAX_CSV_BYTES,
  getUtf8ByteLength,
  parseMembersCsv,
  validateMemberInput,
} from "@/lib/csv";
import { parseDomain } from "@/lib/domain";

const ALLOWED_TARGET_ROLES = new Set(["MEMBER", "MENTOR"]);

async function requireAdmin() {
  const user = await requireRole("ADMIN");
  if (user.role !== "ADMIN") {
    throw new AppError("Access denied");
  }
  return user;
}

function validateId(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    throw new AppError(`Invalid ${label}`);
  }
  return value.trim();
}

function revalidateAdminPaths() {
  revalidatePath("/members");
  revalidatePath("/mentors");
  revalidatePath("/dashboard");
  revalidatePath("/profile");
  revalidatePath("/leaderboard");
  revalidatePath("/tasks");
  revalidatePath("/mentees");
}

export async function createMemberAction(payload) {
  return handleAction(async () => {
    await requireAdmin();

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid member payload");
    }

    const validation = validateMemberInput({
      name: payload.name,
      email: payload.email,
      password: payload.password,
      domain: payload.domain,
    });
    if (!validation.valid) {
      throw new AppError(validation.reason);
    }

    const existing = await prisma.user.findFirst({
      where: {
        email: {
          equals: validation.email,
          mode: "insensitive",
        },
      },
      select: { id: true },
    });

    if (existing) {
      throw new AppError("A user with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(validation.password, 10);

    const created = await prisma.user.create({
      data: {
        name: validation.name,
        email: validation.email,
        password: hashedPassword,
        role: "MEMBER",
        domain: validation.domain,
        xp: 0,
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        email: true,
        domain: true,
      },
    });

    revalidateAdminPaths();
    return created;
  }, "Failed to create member account. Please try again.");
}

export async function importMembersCsvAction(payload) {
  return handleAction(async () => {
    await requireAdmin();

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid CSV import payload");
    }

    const csvText = payload.csvText;
    if (typeof csvText !== "string" || !csvText.trim()) {
      throw new AppError("CSV file is empty");
    }

    if (getUtf8ByteLength(csvText) > MAX_CSV_BYTES) {
      throw new AppError("CSV file exceeds the 200 KB limit");
    }

    let parsedRows;
    try {
      parsedRows = parseMembersCsv(csvText);
    } catch (err) {
      throw new AppError(err?.message || "Invalid CSV format");
    }

    const skipped = [];
    const seenEmails = new Set();
    const candidates = [];

    for (const item of parsedRows) {
      if (item.fields.length !== 4) {
        skipped.push({
          row: item.row,
          email: (item.fields[1] || "").trim().toLowerCase(),
          reason:
            "Row must have exactly 4 columns (name, email, password, domain)",
        });
        continue;
      }

      const [rawName, rawEmail, rawPassword, rawDomain] = item.fields;
      const safeEmail =
        typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
      const validation = validateMemberInput({
        name: rawName,
        email: rawEmail,
        password: rawPassword,
        domain: rawDomain,
      });

      if (!validation.valid) {
        skipped.push({
          row: item.row,
          email: safeEmail,
          reason: validation.reason,
        });
        continue;
      }

      if (seenEmails.has(validation.email)) {
        skipped.push({
          row: item.row,
          email: validation.email,
          reason: "Duplicate email in CSV",
        });
        continue;
      }

      seenEmails.add(validation.email);
      candidates.push({
        row: item.row,
        name: validation.name,
        email: validation.email,
        password: validation.password,
        domain: validation.domain,
      });
    }

    let createdCount = 0;
    if (candidates.length > 0) {
      const existingUsers = await prisma.user.findMany({
        where: {
          email: {
            in: candidates.map((c) => c.email),
            mode: "insensitive",
          },
        },
        select: { email: true },
      });

      const existingSet = new Set(
        existingUsers.map((u) => u.email.toLowerCase())
      );

      const toCreate = [];
      for (const candidate of candidates) {
        if (existingSet.has(candidate.email)) {
          skipped.push({
            row: candidate.row,
            email: candidate.email,
            reason: "Email already exists in database",
          });
        } else {
          toCreate.push(candidate);
        }
      }

      if (toCreate.length > 0) {
        const rowsWithHashes = await Promise.all(
          toCreate.map(async (c) => ({
            name: c.name,
            email: c.email,
            password: await bcrypt.hash(c.password, 10),
            role: "MEMBER",
            domain: c.domain,
            xp: 0,
            isActive: true,
          }))
        );

        const result = await prisma.user.createMany({
          data: rowsWithHashes,
          skipDuplicates: true,
        });
        createdCount = result.count;
      }
    }

    skipped.sort((a, b) => a.row - b.row);
    if (createdCount > 0) {
      revalidateAdminPaths();
    }

    return {
      createdCount,
      skipped,
    };
  }, "Failed to import CSV. Please try again.");
}

export async function assignMentorAction(payload) {
  return handleAction(async () => {
    await requireAdmin();

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid assignment payload");
    }

    const studentId = validateId(payload.studentId, "member ID");
    const mentorId = validateId(payload.mentorId, "mentor ID");

    if (studentId === mentorId) {
      throw new AppError("A member cannot be assigned to themselves");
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
        throw new AppError("Member not found");
      }

      if (student.role !== "MEMBER") {
        throw new AppError("Only users with role MEMBER can be assigned a mentor");
      }

      if (!mentor) {
        throw new AppError("Mentor not found");
      }

      if (mentor.role !== "MENTOR" || !mentor.isActive) {
        throw new AppError(
          "Selected mentor must be an active user with role MENTOR"
        );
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
  }, "Failed to assign mentor. Please try again.");
}

export async function updateUserRoleAction(payload) {
  return handleAction(async () => {
    const admin = await requireAdmin();

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid role update payload");
    }

    const userId = validateId(payload.userId, "user ID");
    const targetRole =
      typeof payload.role === "string" ? payload.role.trim() : "";

    if (!ALLOWED_TARGET_ROLES.has(targetRole)) {
      throw new AppError("Invalid target role");
    }

    if (userId === admin.id) {
      throw new AppError("You cannot change your own role");
    }

    await prisma.$transaction(async (tx) => {
      const target = await tx.user.findUnique({
        where: { id: userId },
        select: { id: true, role: true },
      });

      if (!target) {
        throw new AppError("User not found");
      }

      if (target.role === "ADMIN") {
        throw new AppError("Cannot modify another admin user");
      }

      if (targetRole === "MENTOR") {
        if (target.role !== "MEMBER") {
          throw new AppError(
            "Only users with role MEMBER can be promoted to MENTOR"
          );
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
          throw new AppError(
            "Only users with role MENTOR can be demoted to MEMBER"
          );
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
  }, "Failed to update user role. Please try again.");
}

export async function setUserActiveAction(payload) {
  return handleAction(async () => {
    const admin = await requireAdmin();

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid status update payload");
    }

    const userId = validateId(payload.userId, "user ID");
    if (typeof payload.isActive !== "boolean") {
      throw new AppError("Invalid active status");
    }
    const nextActive = payload.isActive;

    if (userId === admin.id) {
      throw new AppError("You cannot suspend or modify your own account");
    }

    await prisma.$transaction(async (tx) => {
      const target = await tx.user.findUnique({
        where: { id: userId },
        select: { id: true, role: true },
      });

      if (!target) {
        throw new AppError("User not found");
      }

      if (target.role === "ADMIN") {
        throw new AppError("Cannot suspend or activate an admin user");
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
  }, "Failed to update user status. Please try again.");
}

export async function resetUserPasswordAction(payload) {
  return handleAction(async () => {
    await requireAdmin();

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid password reset payload");
    }

    const userId = validateId(payload.userId, "user ID");
    const newPassword = payload.newPassword;
    const confirmPassword = payload.confirmPassword;

    if (
      typeof newPassword !== "string" ||
      typeof confirmPassword !== "string" ||
      !newPassword ||
      !confirmPassword
    ) {
      throw new AppError("New password and confirmation are required");
    }

    if (newPassword.length < 8) {
      throw new AppError("Password must be at least 8 characters long");
    }

    if (newPassword !== confirmPassword) {
      throw new AppError("Passwords do not match");
    }

    const target = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, role: true },
    });

    if (!target) {
      throw new AppError("User not found");
    }

    if (target.role !== "MEMBER" && target.role !== "MENTOR") {
      throw new AppError("Can only reset passwords for members and mentors");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id: userId },
      data: {
        password: hashedPassword,
        passwordChangedAt: new Date(),
      },
      select: { id: true },
    });

    return { success: true };
  }, "Failed to reset password. Please try again.");
}

export async function updateUserDomainAction(payload) {
  return handleAction(async () => {
    await requireAdmin();

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid domain update payload");
    }

    const userId = validateId(payload.userId, "user ID");
    const domain = parseDomain(payload.domain);

    if (!domain) {
      throw new AppError("Domain must be Dev or Design");
    }

    const target = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, role: true },
    });

    if (!target) {
      throw new AppError("User not found");
    }

    if (target.role !== "MEMBER" && target.role !== "MENTOR") {
      throw new AppError("Can only set domain for members and mentors");
    }

    await prisma.user.update({
      where: { id: userId },
      data: { domain },
      select: { id: true },
    });

    revalidateAdminPaths();
    revalidatePath(`/profile/${userId}`);
    return { domain };
  }, "Failed to update domain. Please try again.");
}

export async function deleteUserAction(payload) {
  return handleAction(async () => {
    const admin = await requireAdmin();

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid delete payload");
    }

    const userId = validateId(payload.userId, "user ID");
    if (userId === admin.id) {
      throw new AppError("You cannot delete your own account");
    }

    await prisma.$transaction(async (tx) => {
      const target = await tx.user.findUnique({
        where: { id: userId },
        select: { id: true, role: true },
      });

      if (!target) {
        throw new AppError("User not found");
      }

      const createdTask = await tx.task.findFirst({
        where: { creatorId: userId },
        select: { id: true },
      });

      if (createdTask) {
        throw new AppError(
          "This user has created tasks, so deleting them would erase member history. Suspend them instead."
        );
      }

      if (target.role !== "MEMBER" && target.role !== "MENTOR") {
        throw new AppError("Can only delete members and mentors");
      }

      await tx.mentorStudent.deleteMany({
        where: {
          OR: [{ mentorId: userId }, { studentId: userId }],
        },
      });

      await tx.taskSubmission.updateMany({
        where: { reviewedById: userId },
        data: { reviewedById: null },
      });

      await tx.mentorRequest.updateMany({
        where: { reviewedById: userId },
        data: { reviewedById: null },
      });

      await tx.contribution.updateMany({
        where: { reviewedById: userId },
        data: { reviewedById: null },
      });

      await tx.mentorRequest.deleteMany({
        where: { userId },
      });

      await tx.contribution.deleteMany({
        where: { contributorId: userId },
      });

      await tx.taskSubmission.deleteMany({
        where: {
          assignment: { studentId: userId },
        },
      });

      await tx.taskAssignment.deleteMany({
        where: { studentId: userId },
      });

      await tx.user.delete({
        where: { id: userId },
        select: { id: true },
      });
    });

    revalidateAdminPaths();
    revalidatePath(`/profile/${userId}`);
    return { success: true };
  }, "Failed to delete user. Please try again.");
}
