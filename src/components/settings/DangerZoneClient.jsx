"use client";

import { logoutUser } from "@/features/auth/actions/logout";
import { PageHeader, Card, Button, Badge } from "@/components/ui";

export default function DangerZoneClient() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Danger Zone"
        subtitle="Manage session termination and irreversible account controls."
      />

      <div className="space-y-4">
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

        <Card className="border-[var(--wd-gray)] opacity-80">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="wd-type-heading text-[var(--wd-white)]">
                  Logout From All Devices
                </h2>
                <Badge variant="default">Unavailable</Badge>
              </div>
              <p className="wd-type-body-sm text-[var(--wd-muted)]">
                Multi-device session revocation is not enabled yet.
              </p>
            </div>

            <Button type="button" variant="danger" disabled title="Not available yet">
              Logout Everywhere
            </Button>
          </div>
        </Card>

        <Card className="border-[var(--wd-gray)] opacity-80">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="wd-type-heading text-[var(--wd-white)]">
                  Leave WebnD Society
                </h2>
                <Badge variant="default">Unavailable</Badge>
              </div>
              <p className="wd-type-body-sm text-[var(--wd-muted)]">
                Self-deactivation is not enabled. Contact an admin to update membership status.
              </p>
            </div>

            <Button type="button" variant="danger" disabled title="Not available yet">
              Leave Society
            </Button>
          </div>
        </Card>

        <Card className="border-[var(--wd-gray)] opacity-80">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="wd-type-heading text-[var(--wd-danger)]">
                  Delete Account
                </h2>
                <Badge variant="default">Unavailable</Badge>
              </div>
              <p className="wd-type-body-sm text-[var(--wd-muted)]">
                Account deletion is disabled in the dashboard to preserve task and XP history.
              </p>
            </div>

            <Button type="button" variant="danger" disabled title="Not available yet">
              Delete Account
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
