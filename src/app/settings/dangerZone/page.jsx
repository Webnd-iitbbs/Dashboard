import { requireAuth } from "@/features/auth/lib/auth";
import DangerZoneClient from "@/components/settings/DangerZoneClient";

export default async function DangerZonePage() {
  await requireAuth();
  return <DangerZoneClient />;
}
