"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/features/auth/lib/auth";
import { getSession } from "@/features/auth/lib/session";
import { AppError, handleAction } from "@/lib/errors";
import { buildAvatarUrl, isValidAvatarUrl } from "@/lib/avatar";

function validateSocialUrl(raw, { hostname, label }) {
  if (raw === undefined || raw === null) return null;
  if (typeof raw !== "string") {
    throw new AppError(`Invalid ${label} URL`);
  }
  const trimmed = raw.trim();
  if (!trimmed) return null;

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new AppError(`Please enter a valid ${label} URL`);
  }

  if (parsed.protocol !== "https:") {
    throw new AppError(`${label} URL must use https://`);
  }

  const host = parsed.hostname.toLowerCase();
  if (host !== hostname && host !== `www.${hostname}`) {
    throw new AppError(`${label} URL must be on ${hostname}`);
  }

  return parsed.toString();
}

export async function updateProfileAction(payload) {
  return handleAction(async () => {
    const user = await getCurrentUser();
    if (!user) {
      throw new AppError("Unauthorized");
    }

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid profile payload");
    }

    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    if (!name || name.length > 100) {
      throw new AppError("Name is required (max 100 characters)");
    }

    let bio = null;
    if (payload.bio !== undefined && payload.bio !== null) {
      if (typeof payload.bio !== "string") {
        throw new AppError("Invalid bio");
      }
      const trimmedBio = payload.bio.trim();
      if (trimmedBio.length > 200) {
        throw new AppError("Bio cannot exceed 200 characters");
      }
      bio = trimmedBio || null;
    }

    const githubUrl = validateSocialUrl(payload.githubUrl, {
      hostname: "github.com",
      label: "GitHub",
    });

    const linkedinUrl = validateSocialUrl(payload.linkedinUrl, {
      hostname: "linkedin.com",
      label: "LinkedIn",
    });

    let image = buildAvatarUrl(user.id);
    if (payload.image !== undefined && payload.image !== null) {
      if (typeof payload.image !== "string") {
        throw new AppError("Invalid avatar selection");
      }
      const trimmedImage = payload.image.trim();
      if (trimmedImage) {
        if (!isValidAvatarUrl(trimmedImage)) {
          throw new AppError("Invalid avatar URL format");
        }
        image = trimmedImage;
      }
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        name,
        bio,
        githubUrl,
        linkedinUrl,
        image,
      },
      select: {
        name: true,
        bio: true,
        githubUrl: true,
        linkedinUrl: true,
        image: true,
      },
    });

    revalidatePath("/", "layout");
    revalidatePath("/settings/profile");
    revalidatePath("/profile");
    revalidatePath("/dashboard");
    revalidatePath("/leaderboard");
    revalidatePath("/mentees");
    revalidatePath("/members");
    revalidatePath("/mentors");

    return updated;
  }, "Failed to update profile. Please try again.");
}

export async function changePasswordAction(payload) {
  return handleAction(async () => {
    const user = await getCurrentUser();
    if (!user) {
      throw new AppError("Unauthorized");
    }

    if (!payload || typeof payload !== "object") {
      throw new AppError("Invalid password payload");
    }

    const currentPassword = payload.currentPassword;
    const newPassword = payload.newPassword;
    const confirmPassword = payload.confirmPassword;

    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string" ||
      typeof confirmPassword !== "string" ||
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {
      throw new AppError("All password fields are required");
    }

    if (newPassword.length < 8) {
      throw new AppError("New password must be at least 8 characters long");
    }

    if (newPassword !== confirmPassword) {
      throw new AppError("New password and confirmation do not match");
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { id: true, password: true },
    });

    if (!dbUser || !dbUser.password) {
      throw new AppError("Password login is not enabled for this account");
    }

    const isMatch = await bcrypt.compare(currentPassword, dbUser.password);
    if (!isMatch) {
      throw new AppError("Current password is incorrect");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const now = new Date();

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        passwordChangedAt: now,
      },
      select: {
        id: true,
        passwordChangedAt: true,
      },
    });

    const session = await getSession();
    if (session?.user) {
      session.user = {
        ...session.user,
        passwordChangedAt: updated.passwordChangedAt
          ? updated.passwordChangedAt.toISOString()
          : null,
      };
      await session.save();
    }

    return { success: true };
  }, "Failed to update password. Please try again.");
}
