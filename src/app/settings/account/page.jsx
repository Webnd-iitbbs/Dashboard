import { requireAuth } from "@/features/auth/lib/auth";
import AccountSettingsClient from "@/components/settings/AccountSettingsClient";

export default async function AccountSettingsPage() {
  await requireAuth();
  return <AccountSettingsClient />;
}
