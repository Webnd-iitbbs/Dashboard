"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { DOMAIN_OPTIONS } from "@/lib/domain";
import { createMemberAction } from "@/features/admin/actions/adminActions";

const INITIAL_FORM = {
  name: "",
  email: "",
  password: "",
  domain: "",
};

export default function AddMemberModal({ open, onClose }) {
  const router = useRouter();
  const { toast } = useToast();
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClose = () => {
    if (loading) return;
    setError("");
    setForm(INITIAL_FORM);
    onClose?.();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await createMemberAction(form);
      if (!result?.ok) {
        const msg = result?.error || "Failed to create member account.";
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(`Created account for ${result.data.name}`, "Account Created");
      setForm(INITIAL_FORM);
      onClose?.();
      router.refresh();
    } catch {
      const msg = "Failed to create member account.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      closeDisabled={loading}
      title="Add Account"
      description="Create a new member account (@iitbbs.ac.in)"
      maxWidth="max-w-md"
      actions={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="add-member-form"
            variant="primary"
            loading={loading}
          >
            {loading ? "Creating..." : "Create Account"}
          </Button>
        </>
      }
    >
      {error && (
        <div className="mb-4 rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
          {error}
        </div>
      )}

      <form id="add-member-form" onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          name="name"
          type="text"
          required
          maxLength={100}
          disabled={loading}
          value={form.name}
          onChange={handleChange}
          placeholder="Member full name"
        />

        <Input
          label="Email"
          name="email"
          type="email"
          required
          disabled={loading}
          value={form.email}
          onChange={handleChange}
          placeholder="member@iitbbs.ac.in"
        />

        <Input
          label="Password"
          name="password"
          type="password"
          required
          minLength={8}
          disabled={loading}
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          placeholder="Minimum 8 characters"
        />

        <Select
          label="Domain"
          name="domain"
          required
          disabled={loading}
          value={form.domain}
          onChange={handleChange}
          options={[{ value: "", label: "Select domain" }, ...DOMAIN_OPTIONS]}
        />
      </form>
    </Modal>
  );
}
