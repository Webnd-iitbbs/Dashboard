"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { resetUserPasswordAction } from "@/features/admin/actions/adminActions";

export default function ResetPasswordModal({ user, onClose }) {
  const router = useRouter();
  const { toast } = useToast();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClose = () => {
    if (loading) return;
    setError("");
    setNewPassword("");
    setConfirmPassword("");
    onClose?.();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    setError("");

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const result = await resetUserPasswordAction({
        userId: user.id,
        newPassword,
        confirmPassword,
      });
      if (!result?.ok) {
        const msg = result?.error || "Failed to reset password.";
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(`Password reset for ${user.name}`, "Password Reset");
      setNewPassword("");
      setConfirmPassword("");
      onClose?.();
      router.refresh();
    } catch {
      const msg = "Failed to reset password.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={Boolean(user)}
      onClose={handleClose}
      closeDisabled={loading}
      title="Reset Password"
      description={user ? `Set a new password for ${user.name}` : undefined}
      maxWidth="max-w-md"
      actions={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="reset-password-form"
            variant="primary"
            loading={loading}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </Button>
        </>
      }
    >
      {error && (
        <div className="mb-4 rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
          {error}
        </div>
      )}

      <form
        id="reset-password-form"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <Input
          label="New Password"
          name="newPassword"
          type="password"
          required
          minLength={8}
          disabled={loading}
          autoComplete="new-password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Minimum 8 characters"
        />

        <Input
          label="Confirm New Password"
          name="confirmPassword"
          type="password"
          required
          minLength={8}
          disabled={loading}
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Re-enter new password"
        />
      </form>
    </Modal>
  );
}
