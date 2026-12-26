import { requireAuth } from "@/features/auth/lib/auth";
import NotificationSettingsClient from "@/components/settings/NotificationSettingsClient";

export default async function NotificationSettingsPage() {
  await requireAuth();
  return <NotificationSettingsClient />;
}
