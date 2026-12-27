"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { DOMAIN_OPTIONS, formatDomain } from "@/lib/domain";
import { updateUserDomainAction } from "@/features/admin/actions/adminActions";

export default function ChangeDomainModal({ user, onClose }) {
  const router = useRouter();
  const { toast } = useToast();
  const [domain, setDomain] = useState(user?.domain || "DEV");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClose = () => {
    if (loading) return;
    setError("");
    onClose?.();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    setError("");
    setLoading(true);
    try {
      const result = await updateUserDomainAction({
        userId: user.id,
        domain,
      });
      if (!result?.ok) {
        const msg = result?.error || "Failed to update domain.";
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(
        `Updated ${user.name}'s domain to ${formatDomain(result.data.domain)}`,
        "Domain Updated"
      );
      onClose?.();
      router.refresh();
    } catch {
      const msg = "Failed to update domain.";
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
      title="Change Domain"
      description={user ? `User: ${user.name}` : undefined}
      maxWidth="max-w-md"
      actions={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="change-domain-form"
            variant="primary"
            loading={loading}
          >
            {loading ? "Saving..." : "Save Domain"}
          </Button>
        </>
      }
    >
      {error && (
        <div className="mb-4 rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
          {error}
        </div>
      )}

      <form id="change-domain-form" onSubmit={handleSubmit}>
        <Select
          label="Domain"
          name="domain"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          disabled={loading}
          options={DOMAIN_OPTIONS}
        />
      </form>
    </Modal>
  );
}
