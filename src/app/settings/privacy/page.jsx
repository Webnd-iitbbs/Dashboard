import { requireAuth } from "@/features/auth/lib/auth";
import PrivacySettingsClient from "@/components/settings/PrivacySettingsClient";

export default async function PrivacySettingsPage() {
  await requireAuth();
  return <PrivacySettingsClient />;
}
