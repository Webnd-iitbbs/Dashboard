import { requireAuth } from "@/features/auth/lib/auth";
import { redirect } from "next/navigation";

export default async function AccountSettingsPage() {
  await requireAuth();
  redirect("/settings/dangerZone");
}
