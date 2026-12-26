import { requireAuth } from "@/features/auth/lib/auth";
import ProfileSettingsClient from "@/components/settings/ProfileSettingsClient";

export default async function ProfileSettingsPage() {
  await requireAuth();
  return <ProfileSettingsClient />;
}
