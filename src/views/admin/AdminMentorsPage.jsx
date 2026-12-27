"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserCheck, Users } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import ActionMenu from "@/components/ui/ActionMenu";
import Avatar from "@/components/ui/Avatar";
import Table from "@/components/ui/Table";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Tabs from "@/components/ui/Tabs";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";
import ChangeDomainModal from "@/components/admin/ChangeDomainModal";
import ResetPasswordModal from "@/components/admin/ResetPasswordModal";
import { useToast } from "@/components/ui/Toast";
import {
  deleteUserAction,
  setUserActiveAction,
  updateUserRoleAction,
} from "@/features/admin/actions/adminActions";

function AdminMentorsPage({ mentors = [] }) {
  const router = useRouter();
  const { toast } = useToast();

  const [pendingUserId, setPendingUserId] = useState(null);
  const [error, setError] = useState("");
  const [viewingMentor, setViewingMentor] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);
  const [activeTab, setActiveTab] = useState("DEV");
  const [domainUser, setDomainUser] = useState(null);
  const [resetPasswordUser, setResetPasswordUser] = useState(null);

  const devCount = mentors.filter((m) => m.domain === "DEV").length;
  const designCount = mentors.filter((m) => m.domain === "DESIGN").length;
  const unassignedCount = mentors.filter((m) => !m.domain).length;

  const domainTabs = [
    { value: "DEV", label: `Dev (${devCount})` },
    { value: "DESIGN", label: `Design (${designCount})` },
    ...(unassignedCount > 0
      ? [{ value: "UNASSIGNED", label: `Unassigned (${unassignedCount})` }]
      : []),
  ];

  const effectiveTab =
    activeTab === "UNASSIGNED" && unassignedCount === 0 ? "DEV" : activeTab;

  const filteredMentors = mentors.filter((m) =>
    effectiveTab === "DEV"
      ? m.domain === "DEV"
      : effectiveTab === "DESIGN"
        ? m.domain === "DESIGN"
        : !m.domain
  );

  const handleActivate = async (mentor) => {
    setError("");
    setPendingUserId(mentor.id);
    try {
      const result = await setUserActiveAction({
        userId: mentor.id,
        isActive: true,
      });
      if (!result?.ok) {
        const msg = result?.error || "Failed to activate mentor.";
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(`${mentor.name} activated`, "Status Updated");
      router.refresh();
    } catch {
      const msg = "Failed to activate mentor.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setPendingUserId(null);
    }
  };

  const handleConfirmSubmit = async () => {
    if (!confirmAction) return;
    const { type, mentor } = confirmAction;
    setError("");
    setPendingUserId(mentor.id);
    try {
      const result =
        type === "demote"
          ? await updateUserRoleAction({ userId: mentor.id, role: "MEMBER" })
          : type === "delete"
            ? await deleteUserAction({ userId: mentor.id })
            : await setUserActiveAction({
                userId: mentor.id,
                isActive: false,
              });
      if (!result?.ok) {
        const msg =
          result?.error ||
          (type === "demote"
            ? "Failed to demote mentor."
            : type === "delete"
              ? "Failed to delete mentor."
              : "Failed to suspend mentor.");
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(
        type === "demote"
          ? `${mentor.name} demoted to MEMBER`
          : type === "delete"
            ? `${mentor.name} deleted`
            : `${mentor.name} suspended`,
        type === "demote"
          ? "Role Updated"
          : type === "delete"
            ? "Mentor Deleted"
            : "Status Updated"
      );
      setConfirmAction(null);
      router.refresh();
    } catch {
      const msg =
        type === "demote"
          ? "Failed to demote mentor."
          : type === "delete"
            ? "Failed to delete mentor."
            : "Failed to suspend mentor.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setPendingUserId(null);
    }
  };

  const columns = [
    {
      key: "name",
      label: "Name",
      render: (m) => (
        <div className="flex items-center gap-3">
          <Link
            href={`/profile/${m.id}`}
            className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
          >
            <Avatar id={m.id} name={m.name} image={m.image} size="sm" />
          </Link>
          <div className="min-w-0">
            <Link
              href={`/profile/${m.id}`}
              className="block wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
            >
              {m.name}
            </Link>
            <div className="wd-type-caption text-[var(--wd-muted)] truncate">
              {m.email}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "menteesCount",
      label: "Active Mentees",
      align: "right",
      render: (m) => (
        <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
          {m.menteesCount}
        </span>
      ),
    },
    {
      key: "reviewedCount",
      label: "Tasks Reviewed",
      align: "right",
      render: (m) => (
        <span className="text-[var(--wd-white)] tabular-nums">
          {m.reviewedCount}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (m) => <Badge status={m.isActive ? "ACTIVE" : "SUSPENDED"} />,
    },
    {
      key: "actions",
      label: "Actions",
      render: (m) => {
        const isRowPending = pendingUserId === m.id;
        return (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              disabled={isRowPending}
              onClick={() => setViewingMentor(m)}
            >
              View Mentees
            </Button>
            {m.isActive ? (
              <Button
                variant="danger"
                loading={isRowPending}
                onClick={() => setConfirmAction({ type: "suspend", mentor: m })}
              >
                Suspend
              </Button>
            ) : (
              <Button
                variant="secondary"
                loading={isRowPending}
                onClick={() => handleActivate(m)}
              >
                Activate
              </Button>
            )}
            <ActionMenu
              disabled={isRowPending}
              label={`More actions for ${m.name}`}
              items={[
                {
                  label: "Change domain",
                  onClick: () => setDomainUser(m),
                },
                {
                  label: "Reset password",
                  onClick: () => setResetPasswordUser(m),
                },
                {
                  label: "Demote",
                  onClick: () =>
                    setConfirmAction({ type: "demote", mentor: m }),
                },
                {
                  label: "Delete mentor",
                  variant: "danger",
                  onClick: () =>
                    setConfirmAction({ type: "delete", mentor: m }),
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  return (
    <PageWrapper
      title="Mentors"
      subtitle="Manage mentors, mentee assignments, and access"
    >
      {error && (
        <div className="mb-4 rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
          {error}
        </div>
      )}

      <Tabs
        tabs={domainTabs}
        activeTab={effectiveTab}
        onChange={setActiveTab}
        className="mb-6"
      />

      <Table
        columns={columns}
        data={filteredMentors}
        rowKey="id"
        emptyState={
          <EmptyState
            icon={UserCheck}
            title="No mentors found"
            description="Promote a member from the Members page to add a mentor."
          />
        }
        renderMobileCard={(m) => {
          const isRowPending = pendingUserId === m.id;
          return (
            <Card className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Link
                    href={`/profile/${m.id}`}
                    className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
                  >
                    <Avatar id={m.id} name={m.name} image={m.image} size="sm" />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={`/profile/${m.id}`}
                      className="block wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
                    >
                      {m.name}
                    </Link>
                    <p className="wd-type-caption text-[var(--wd-muted)] truncate">
                      {m.email}
                    </p>
                  </div>
                </div>
                <Badge status={m.isActive ? "ACTIVE" : "SUSPENDED"} />
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-3 wd-type-caption">
                <div>
                  <span className="text-[var(--wd-muted)] block">
                    Active Mentees
                  </span>
                  <span className="text-[var(--wd-yellow)] font-bold tabular-nums">
                    {m.menteesCount}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--wd-muted)] block">
                    Tasks Reviewed
                  </span>
                  <span className="text-[var(--wd-white)] tabular-nums">
                    {m.reviewedCount}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  variant="secondary"
                  disabled={isRowPending}
                  onClick={() => setViewingMentor(m)}
                >
                  View Mentees
                </Button>
                {m.isActive ? (
                  <Button
                    variant="danger"
                    loading={isRowPending}
                    onClick={() =>
                      setConfirmAction({ type: "suspend", mentor: m })
                    }
                  >
                    Suspend
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    loading={isRowPending}
                    onClick={() => handleActivate(m)}
                  >
                    Activate
                  </Button>
                )}
                <ActionMenu
                  disabled={isRowPending}
                  label={`More actions for ${m.name}`}
                  items={[
                    {
                      label: "Change domain",
                      onClick: () => setDomainUser(m),
                    },
                    {
                      label: "Reset password",
                      onClick: () => setResetPasswordUser(m),
                    },
                    {
                      label: "Demote",
                      onClick: () =>
                        setConfirmAction({ type: "demote", mentor: m }),
                    },
                    {
                      label: "Delete mentor",
                      variant: "danger",
                      onClick: () =>
                        setConfirmAction({ type: "delete", mentor: m }),
                    },
                  ]}
                />
              </div>
            </Card>
          );
        }}
      />

      <Modal
        open={Boolean(viewingMentor)}
        onClose={() => setViewingMentor(null)}
        title={
          viewingMentor
            ? `Active Mentees — ${viewingMentor.name}`
            : "Active Mentees"
        }
        description={
          viewingMentor ? `${viewingMentor.menteesCount} assigned` : undefined
        }
        maxWidth="max-w-lg"
        actions={
          <Button variant="secondary" onClick={() => setViewingMentor(null)}>
            Close
          </Button>
        }
      >
        {viewingMentor?.mentees?.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No active mentees"
            description="No members are currently assigned to this mentor."
          />
        ) : (
          <div className="space-y-2">
            {viewingMentor?.mentees?.map((mentee) => (
              <div
                key={mentee.id}
                className="flex items-center justify-between gap-3 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Link
                    href={`/profile/${mentee.id}`}
                    className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
                  >
                    <Avatar
                      id={mentee.id}
                      name={mentee.name}
                      image={mentee.image}
                      size="sm"
                    />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={`/profile/${mentee.id}`}
                      className="block wd-type-label text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150 truncate"
                    >
                      {mentee.name}
                    </Link>
                    <div className="wd-type-caption text-[var(--wd-muted)] truncate">
                      {mentee.email}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0 space-y-1">
                  <div className="wd-type-caption font-bold text-[var(--wd-yellow)] tabular-nums">
                    {mentee.xp.toLocaleString()} XP
                  </div>
                  {!mentee.isActive && (
                    <Badge status="SUSPENDED">Suspended</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(confirmAction)}
        onClose={() => !pendingUserId && setConfirmAction(null)}
        closeDisabled={Boolean(pendingUserId)}
        title={
          confirmAction?.type === "demote"
            ? "Demote Mentor"
            : confirmAction?.type === "delete"
              ? "Delete Mentor"
              : "Suspend Mentor"
        }
        maxWidth="max-w-md"
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => setConfirmAction(null)}
              disabled={Boolean(pendingUserId)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              loading={Boolean(pendingUserId)}
              onClick={handleConfirmSubmit}
            >
              {confirmAction?.type === "demote"
                ? "Confirm Demote"
                : confirmAction?.type === "delete"
                  ? "Confirm Delete"
                  : "Confirm Suspend"}
            </Button>
          </>
        }
      >
        <p className="wd-type-body-sm text-[var(--wd-white)]">
          {confirmAction?.type === "demote" ? (
            <>
              Demote{" "}
              <span className="font-bold text-[var(--wd-danger)]">
                {confirmAction?.mentor?.name}
              </span>{" "}
              to Member? All active mentee links for this mentor will be
              deactivated.
            </>
          ) : confirmAction?.type === "delete" ? (
            <>
              Permanently delete{" "}
              <span className="font-bold text-[var(--wd-danger)]">
                {confirmAction?.mentor?.name}
              </span>
              ? This removes their account and their own assignments and
              submissions, and cannot be undone.
            </>
          ) : (
            <>
              Suspend{" "}
              <span className="font-bold text-[var(--wd-danger)]">
                {confirmAction?.mentor?.name}
              </span>
              ? They will lose access and all active mentee links will be
              deactivated.
            </>
          )}
        </p>
      </Modal>
      <ChangeDomainModal
        key={`domain-${domainUser?.id || "none"}`}
        user={domainUser}
        onClose={() => setDomainUser(null)}
      />
      <ResetPasswordModal
        key={`reset-${resetPasswordUser?.id || "none"}`}
        user={resetPasswordUser}
        onClose={() => setResetPasswordUser(null)}
      />
    </PageWrapper>
  );
}

export default AdminMentorsPage;
