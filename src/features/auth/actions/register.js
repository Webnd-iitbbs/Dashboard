"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { AppError, handleAction } from "@/lib/errors";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function registerUser(formData) {
  return handleAction(async () => {
    const rawName = formData?.get("name");
    const rawEmail = formData?.get("email");
    const rawPassword = formData?.get("password");

    if (
      typeof rawName !== "string" ||
      typeof rawEmail !== "string" ||
      typeof rawPassword !== "string"
    ) {
      throw new AppError("Name, email, and password are required");
    }

    const name = rawName.trim();
    const email = rawEmail.trim().toLowerCase();
    const password = rawPassword;

    if (!name || name.length > 100) {
      throw new AppError("Please enter a valid name");
    }

    if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
      throw new AppError("Please enter a valid email address");
    }

    if (password.length < 8) {
      throw new AppError("Password must be at least 8 characters long");
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        email: {
          equals: email,
          mode: "insensitive",
        },
      },
      select: { id: true },
    });

    if (existingUser) {
      throw new AppError("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "MEMBER",
        xp: 0,
      },
      select: { id: true },
    });

    return {
      success: true,
    };
  }, "Failed to create account. Please try again.");
}