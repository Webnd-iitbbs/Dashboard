import { requireAuth } from "@/features/auth/lib/auth";
import { redirect } from "next/navigation";

export default async function PrivacySettingsPage() {
  await requireAuth();
  redirect("/settings/dangerZone");
}
