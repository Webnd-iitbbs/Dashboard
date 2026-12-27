"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCheck, Users } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Table from "@/components/ui/Table";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import {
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
          : await setUserActiveAction({ userId: mentor.id, isActive: false });
      if (!result?.ok) {
        const msg =
          result?.error ||
          (type === "demote"
            ? "Failed to demote mentor."
            : "Failed to suspend mentor.");
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(
        type === "demote"
          ? `${mentor.name} demoted to MEMBER`
          : `${mentor.name} suspended`,
        type === "demote" ? "Role Updated" : "Status Updated"
      );
      setConfirmAction(null);
      router.refresh();
    } catch {
      const msg =
        type === "demote"
          ? "Failed to demote mentor."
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
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--wd-yellow)]/10 text-[var(--wd-yellow)] wd-type-label">
            {m.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="wd-type-label text-[var(--wd-white)] truncate">
              {m.name}
            </div>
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
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              disabled={isRowPending}
              onClick={() => setViewingMentor(m)}
            >
              View Mentees
            </Button>
            <Button
              variant="ghost"
              disabled={isRowPending}
              onClick={() => setConfirmAction({ type: "demote", mentor: m })}
            >
              Demote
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

      <Table
        columns={columns}
        data={mentors}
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
                <div className="min-w-0">
                  <h3 className="wd-type-label text-[var(--wd-white)] truncate">
                    {m.name}
                  </h3>
                  <p className="wd-type-caption text-[var(--wd-muted)] truncate">
                    {m.email}
                  </p>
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

              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  variant="secondary"
                  disabled={isRowPending}
                  onClick={() => setViewingMentor(m)}
                >
                  View Mentees
                </Button>
                <Button
                  variant="ghost"
                  disabled={isRowPending}
                  onClick={() =>
                    setConfirmAction({ type: "demote", mentor: m })
                  }
                >
                  Demote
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
                <div className="min-w-0">
                  <div className="wd-type-label text-[var(--wd-white)] truncate">
                    {mentee.name}
                  </div>
                  <div className="wd-type-caption text-[var(--wd-muted)] truncate">
                    {mentee.email}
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
          confirmAction?.type === "demote" ? "Demote Mentor" : "Suspend Mentor"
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
    </PageWrapper>
  );
}

export default AdminMentorsPage;
