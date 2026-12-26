"use client";

import { useState } from "react";
import { PageHeader, Card, Input, Button, Badge } from "@/components/ui";

export default function AccountSettingsClient() {
  const [accountData] = useState({
    email: "xyz@gmail.com",
    memberSince: "12 Sep 2025",
    webndId: "WEB-2025-004",
    role: "Mentor",
    status: "Active",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handlePasswordChange = (e) => {
    setPasswordData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Account Settings"
        subtitle="Account metadata and credential controls."
        actions={<Badge variant="warning">Read Only Preview</Badge>}
      />

      <Card>
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="wd-type-heading text-[var(--wd-yellow)]">
            Account Information
          </h2>
          <Badge variant="default">Placeholder Data</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <p className="wd-type-label text-[var(--wd-muted)] mb-1">
              Email Address
            </p>
            <p className="wd-type-body text-[var(--wd-white)] font-medium">
              {accountData.email}
            </p>
          </div>

          <div>
            <p className="wd-type-label text-[var(--wd-muted)] mb-1">
              Member Since
            </p>
            <p className="wd-type-body text-[var(--wd-white)] font-medium">
              {accountData.memberSince}
            </p>
          </div>

          <div>
            <p className="wd-type-label text-[var(--wd-muted)] mb-1">
              WebnD ID
            </p>
            <p className="wd-type-body text-[var(--wd-white)] font-medium tabular-nums">
              {accountData.webndId}
            </p>
          </div>

          <div>
            <p className="wd-type-label text-[var(--wd-muted)] mb-1">
              Account Type
            </p>
            <p className="wd-type-body text-[var(--wd-white)] font-medium">
              {accountData.role}
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="wd-type-heading text-[var(--wd-yellow)] mb-4">
          Change Password
        </h2>

        <div className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            name="currentPassword"
            placeholder="Current Password"
            value={passwordData.currentPassword}
            onChange={handlePasswordChange}
            disabled
          />

          <Input
            label="New Password"
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={passwordData.newPassword}
            onChange={handlePasswordChange}
            disabled
          />

          <Input
            label="Confirm New Password"
            type="password"
            name="confirmPassword"
            placeholder="Confirm New Password"
            value={passwordData.confirmPassword}
            onChange={handlePasswordChange}
            disabled
          />

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="wd-type-caption text-[var(--wd-muted)]">
              Password updates require a backend endpoint that is not available yet.
            </p>
            <Button type="button" variant="primary" disabled title="Not available yet">
              Update Password
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="wd-type-heading text-[var(--wd-yellow)] mb-4">
          Active Sessions
        </h2>

        <div className="space-y-3">
          <div className="bg-[var(--wd-surface)] border border-[var(--wd-gray)] rounded-lg p-4">
            <p className="wd-type-body-sm font-medium text-[var(--wd-white)]">
              Current Browser Session
            </p>
            <p className="wd-type-caption text-[var(--wd-muted)] mt-0.5">
              Use Danger Zone to sign out from this device.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="wd-type-caption text-[var(--wd-muted)]">
              Global session revocation is not implemented yet.
            </p>
            <Button type="button" variant="danger" disabled title="Not available yet">
              Logout All Devices
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="wd-type-heading text-[var(--wd-yellow)]">
              Account Status
            </h2>
            <p className="wd-type-body-sm text-[var(--wd-muted)] mt-1">
              Current standing in the society dashboard
            </p>
          </div>
          <Badge variant="success">{accountData.status}</Badge>
        </div>
      </Card>
    </div>
  );
}
