"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/features/auth/lib/session";
import { redirect } from "next/navigation";

export async function loginUser(formData) {
  const rawEmail = formData?.get("email");
  const password = formData?.get("password");

  if (typeof rawEmail !== "string" || typeof password !== "string") {
    throw new Error("Invalid credentials");
  }

  const email = rawEmail.trim().toLowerCase();

  if (!email || !password) {
    throw new Error("Invalid credentials");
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
    },
  });

  if (!user || !user.password || !user.isActive) {
    throw new Error("Invalid credentials");
  }

  const validPassword = await bcrypt.compare(
    password,
    user.password
  );

  if (!validPassword) {
    throw new Error("Invalid credentials");
  }

  const session = await getSession();

  session.user = {
    id: user.id,
    role: user.role,
  };

  await session.save();

  redirect("/dashboard");
}