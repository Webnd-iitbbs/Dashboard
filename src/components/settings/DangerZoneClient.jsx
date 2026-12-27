"use client";

import { logoutUser } from "@/features/auth/actions/logout";
import { PageHeader, Card, Button, Badge } from "@/components/ui";

export default function DangerZoneClient() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Session"
        subtitle="Manage your active authenticated session."
      />

      <Card className="border-[var(--wd-danger)]/40">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="wd-type-heading text-[var(--wd-white)]">
                Logout From This Device
              </h2>
              <Badge variant="success">Active</Badge>
            </div>
            <p className="wd-type-body-sm text-[var(--wd-muted)]">
              End your current authenticated session on this browser.
            </p>
          </div>

          <form action={logoutUser}>
            <Button type="submit" variant="danger">
              Logout
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
