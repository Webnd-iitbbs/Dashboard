"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/features/auth/lib/session";
import { AppError, handleAction } from "@/lib/errors";

export async function loginUser(formData) {
  return handleAction(async () => {
    const rawEmail = formData?.get("email");
    const password = formData?.get("password");

    if (typeof rawEmail !== "string" || typeof password !== "string") {
      throw new AppError("Invalid credentials");
    }

    const email = rawEmail.trim().toLowerCase();

    if (!email || !password) {
      throw new AppError("Invalid credentials");
    }

    const user = await prisma.user.findFirst({
      where: {
        email: {
          equals: email,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        password: true,
        role: true,
        isActive: true,
        passwordChangedAt: true,
      },
    });

    if (!user || !user.password || !user.isActive) {
      throw new AppError("Invalid credentials");
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      throw new AppError("Invalid credentials");
    }

    const session = await getSession();

    session.user = {
      id: user.id,
      role: user.role,
      passwordChangedAt: user.passwordChangedAt
        ? user.passwordChangedAt.toISOString()
        : null,
    };

    await session.save();
  }, "Failed to sign in. Please try again.");
}