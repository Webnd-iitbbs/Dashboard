import { requireAuth } from "@/features/auth/lib/auth";
import { redirect } from "next/navigation";

export default async function NotificationSettingsPage() {
  await requireAuth();
  redirect("/settings/dangerZone");
}
