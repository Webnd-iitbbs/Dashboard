import { requireAuth } from "@/features/auth/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDateIST } from "@/lib/date";
import AccountSettingsClient from "@/components/settings/AccountSettingsClient";

export default async function AccountSettingsPage() {
  const authUser = await requireAuth();

  const user = await prisma.user.findUnique({
    where: { id: authUser.id },
    select: {
      id: true,
      email: true,
      role: true,
      createdAt: true,
      isActive: true,
      password: true,
    },
  });

  const account = {
    email: user?.email || authUser.email,
    role: user?.role || authUser.role,
    joinedAt: user?.createdAt ? formatDateIST(user.createdAt) : "-",
    isActive: user?.isActive ?? true,
    hasPassword: Boolean(user?.password),
  };

  return <AccountSettingsClient account={account} />;
}
