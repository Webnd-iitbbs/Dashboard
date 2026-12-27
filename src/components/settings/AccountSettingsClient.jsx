"use client";

import { useState } from "react";
import { PageHeader, Card, Input, Button, Badge } from "@/components/ui";
import { useToast } from "@/components/ui/Toast";
import { changePasswordAction } from "@/features/settings/actions/settingsActions";

const ROLE_LABELS = {
  ADMIN: "Admin",
  MENTOR: "Mentor",
  MEMBER: "Member",
};

export default function AccountSettingsClient({ account }) {
  const { toast } = useToast();

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePasswordChange = (e) => {
    setPasswordData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (passwordData.newPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setLoading(true);
    try {
      const result = await changePasswordAction(passwordData);
      if (!result?.ok) {
        const msg = result?.error || "Failed to update password.";
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      toast.success("Password updated", "Saved");
    } catch {
      const msg = "Failed to update password.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Account Settings"
        subtitle="View your account details and update your password."
      />

      <Card className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="wd-type-heading text-[var(--wd-white)]">
            Account Information
          </h2>
          <Badge status={account?.isActive ? "ACTIVE" : "SUSPENDED"} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <p className="wd-type-caption text-[var(--wd-muted)] mb-1">
              Email Address
            </p>
            <p className="wd-type-body-sm text-[var(--wd-white)] font-medium break-all">
              {account?.email || "-"}
            </p>
          </div>

          <div>
            <p className="wd-type-caption text-[var(--wd-muted)] mb-1">Role</p>
            <p className="wd-type-body-sm text-[var(--wd-white)] font-medium">
              {ROLE_LABELS[account?.role] || account?.role || "-"}
            </p>
          </div>

          <div>
            <p className="wd-type-caption text-[var(--wd-muted)] mb-1">
              Member Since
            </p>
            <p className="wd-type-body-sm text-[var(--wd-white)] font-medium">
              {account?.joinedAt || "-"}
            </p>
          </div>
        </div>
      </Card>

      <Card className="space-y-4">
        <h2 className="wd-type-heading text-[var(--wd-white)]">
          Change Password
        </h2>

        {!account?.hasPassword ? (
          <p className="wd-type-body-sm text-[var(--wd-muted)]">
            Password login is not enabled for this account.
          </p>
        ) : (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            {error && (
              <div className="rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
                {error}
              </div>
            )}

            <Input
              label="Current Password"
              type="password"
              name="currentPassword"
              required
              disabled={loading}
              autoComplete="current-password"
              placeholder="Current Password"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
            />

            <Input
              label="New Password"
              type="password"
              name="newPassword"
              required
              minLength={8}
              disabled={loading}
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
            />

            <Input
              label="Confirm New Password"
              type="password"
              name="confirmPassword"
              required
              minLength={8}
              disabled={loading}
              autoComplete="new-password"
              placeholder="Re-enter new password"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
            />

            <div className="pt-2 flex justify-end">
              <Button type="submit" variant="primary" loading={loading}>
                {loading ? "Updating..." : "Update Password"}
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}
