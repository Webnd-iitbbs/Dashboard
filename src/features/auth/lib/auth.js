import "server-only";

import { getSession } from "./session";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function getCurrentUser() {
  const session = await getSession();

  if (!session?.user?.id) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      xp: true,
      image: true,
      isActive: true,
      passwordChangedAt: true,
    },
  });

  if (!user || !user.isActive) {
    return null;
  }

  const dbPasswordChangedAt = user.passwordChangedAt
    ? user.passwordChangedAt.toISOString()
    : null;
  const sessionPasswordChangedAt = session.user.passwordChangedAt ?? null;

  if (sessionPasswordChangedAt !== dbPasswordChangedAt) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    xp: user.xp,
    image: user.image,
  };
}

export async function requireAuth() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requireRole(...roles) {
  const user = await requireAuth();

  if (!roles.includes(user.role)) {
    redirect("/dashboard");
  }

  return user;
}