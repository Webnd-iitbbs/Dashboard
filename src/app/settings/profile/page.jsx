import { requireAuth } from "@/features/auth/lib/auth";
import { prisma } from "@/lib/prisma";
import { resolveAvatarUrl } from "@/lib/avatar";
import ProfileSettingsClient from "@/components/settings/ProfileSettingsClient";

export default async function ProfileSettingsPage() {
  const authUser = await requireAuth();

  const user = await prisma.user.findUnique({
    where: { id: authUser.id },
    select: {
      id: true,
      name: true,
      image: true,
      bio: true,
      githubUrl: true,
      linkedinUrl: true,
    },
  });

  const safeUser = {
    id: user?.id || authUser.id,
    name: user?.name || authUser.name,
    image: resolveAvatarUrl({
      image: user?.image,
      id: user?.id || authUser.id,
      name: user?.name || authUser.name,
    }),
    bio: user?.bio || "",
    githubUrl: user?.githubUrl || "",
    linkedinUrl: user?.linkedinUrl || "",
  };

  return <ProfileSettingsClient user={safeUser} />;
}
