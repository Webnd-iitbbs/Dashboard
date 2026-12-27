"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Users } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Table from "@/components/ui/Table";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import {
  assignMentorAction,
  setUserActiveAction,
  updateUserRoleAction,
} from "@/features/admin/actions/adminActions";

function AdminMembersPage({ members = [], mentors = [] }) {
  const router = useRouter();
  const { toast } = useToast();

  const [pendingUserId, setPendingUserId] = useState(null);
  const [error, setError] = useState("");
  const [assigningMember, setAssigningMember] = useState(null);
  const [selectedMentorId, setSelectedMentorId] = useState("");
  const [assignPending, setAssignPending] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [mentorFilter, setMentorFilter] = useState("ALL");

  const query = search.trim().toLowerCase();
  const hasFilters =
    Boolean(query) || statusFilter !== "ALL" || mentorFilter !== "ALL";

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
    setMentorFilter("ALL");
  };

  const filteredMembers = members.filter((m) => {
    const matchesSearch =
      !query ||
      m.name.toLowerCase().includes(query) ||
      m.email.toLowerCase().includes(query);
    const matchesStatus =
      statusFilter === "ALL" ||
      (statusFilter === "ACTIVE" && m.isActive) ||
      (statusFilter === "SUSPENDED" && !m.isActive);
    const matchesMentor =
      mentorFilter === "ALL" ||
      (mentorFilter === "UNASSIGNED" && !m.activeMentor) ||
      m.activeMentor?.id === mentorFilter;
    return matchesSearch && matchesStatus && matchesMentor;
  });

  const openAssignModal = (member) => {
    setError("");
    setAssigningMember(member);
    setSelectedMentorId(member.activeMentor?.id || mentors[0]?.id || "");
  };

  const closeAssignModal = () => {
    if (assignPending) return;
    setAssigningMember(null);
    setSelectedMentorId("");
  };

  const handleAssignSubmit = async (e) => {
    e.preventDefault();
    if (!assigningMember) return;
    if (!selectedMentorId) {
      setError("Please select an active mentor.");
      return;
    }

    setError("");
    setAssignPending(true);
    try {
      const result = await assignMentorAction({
        studentId: assigningMember.id,
        mentorId: selectedMentorId,
      });
      if (!result?.ok) {
        const msg = result?.error || "Failed to assign mentor.";
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(
        `Updated mentor for ${assigningMember.name}`,
        "Mentor Assigned"
      );
      setAssigningMember(null);
      setSelectedMentorId("");
      router.refresh();
    } catch {
      const msg = "Failed to assign mentor.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setAssignPending(false);
    }
  };

  const handleActivate = async (member) => {
    setError("");
    setPendingUserId(member.id);
    try {
      const result = await setUserActiveAction({
        userId: member.id,
        isActive: true,
      });
      if (!result?.ok) {
        const msg = result?.error || "Failed to activate member.";
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(`${member.name} activated`, "Status Updated");
      router.refresh();
    } catch {
      const msg = "Failed to activate member.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setPendingUserId(null);
    }
  };

  const handleConfirmSubmit = async () => {
    if (!confirmAction) return;
    const { type, member } = confirmAction;
    setError("");
    setPendingUserId(member.id);
    try {
      const result =
        type === "promote"
          ? await updateUserRoleAction({ userId: member.id, role: "MENTOR" })
          : await setUserActiveAction({ userId: member.id, isActive: false });
      if (!result?.ok) {
        const msg =
          result?.error ||
          (type === "promote"
            ? "Failed to promote member."
            : "Failed to suspend member.");
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(
        type === "promote"
          ? `${member.name} promoted to MENTOR`
          : `${member.name} suspended`,
        type === "promote" ? "Role Updated" : "Status Updated"
      );
      setConfirmAction(null);
      router.refresh();
    } catch {
      const msg =
        type === "promote"
          ? "Failed to promote member."
          : "Failed to suspend member.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setPendingUserId(null);
    }
  };

  const columns = [
    {
      key: "name",
      label: "Member",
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
      key: "mentor",
      label: "Mentor",
      render: (m) => (
        <span
          className={
            m.activeMentor
              ? "text-[var(--wd-white)]"
              : "text-[var(--wd-muted)]"
          }
        >
          {m.activeMentor ? m.activeMentor.name : "Unassigned"}
        </span>
      ),
    },
    {
      key: "xp",
      label: "XP",
      align: "right",
      render: (m) => (
        <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
          {m.xp.toLocaleString()}
        </span>
      ),
    },
    {
      key: "completedTasks",
      label: "Tasks Done",
      align: "right",
      render: (m) => (
        <span className="text-[var(--wd-white)] tabular-nums">
          {m.completedTasks}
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
              disabled={isRowPending || assignPending}
              onClick={() => openAssignModal(m)}
            >
              {m.activeMentor ? "Change Mentor" : "Assign Mentor"}
            </Button>
            <Button
              variant="ghost"
              disabled={isRowPending}
              onClick={() => setConfirmAction({ type: "promote", member: m })}
            >
              Promote
            </Button>
            {m.isActive ? (
              <Button
                variant="danger"
                loading={isRowPending}
                onClick={() => setConfirmAction({ type: "suspend", member: m })}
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
      title="Members"
      subtitle="Manage member mentorship, roles, and access"
    >
      {error && (
        <div className="mb-4 rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
          {error}
        </div>
      )}

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="md:col-span-2">
          <Input
            variant="search"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search members"
          />
        </div>
        <Select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={[
            { value: "ALL", label: "All Statuses" },
            { value: "ACTIVE", label: "Active" },
            { value: "SUSPENDED", label: "Suspended" },
          ]}
        />
        <Select
          aria-label="Filter by mentor"
          value={mentorFilter}
          onChange={(e) => setMentorFilter(e.target.value)}
          options={[
            { value: "ALL", label: "All Mentors" },
            { value: "UNASSIGNED", label: "Unassigned" },
            ...mentors.map((mentor) => ({
              value: mentor.id,
              label: mentor.name,
            })),
          ]}
        />
      </div>

      <Table
        columns={columns}
        data={filteredMembers}
        rowKey="id"
        emptyState={
          <EmptyState
            icon={Users}
            title="No members found"
            description={
              hasFilters
                ? "No members match your current filters."
                : "Registered members will appear here."
            }
            action={
              hasFilters
                ? {
                    label: "Clear filters",
                    variant: "secondary",
                    onClick: clearFilters,
                  }
                : undefined
            }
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

              <div className="grid grid-cols-3 gap-2 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-3 wd-type-caption">
                <div>
                  <span className="text-[var(--wd-muted)] block">Mentor</span>
                  <span className="text-[var(--wd-white)] truncate block">
                    {m.activeMentor ? m.activeMentor.name : "Unassigned"}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--wd-muted)] block">XP</span>
                  <span className="text-[var(--wd-yellow)] font-bold tabular-nums">
                    {m.xp.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--wd-muted)] block">Tasks</span>
                  <span className="text-[var(--wd-white)] tabular-nums">
                    {m.completedTasks}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  variant="secondary"
                  disabled={isRowPending || assignPending}
                  onClick={() => openAssignModal(m)}
                >
                  {m.activeMentor ? "Change Mentor" : "Assign Mentor"}
                </Button>
                <Button
                  variant="ghost"
                  disabled={isRowPending}
                  onClick={() =>
                    setConfirmAction({ type: "promote", member: m })
                  }
                >
                  Promote
                </Button>
                {m.isActive ? (
                  <Button
                    variant="danger"
                    loading={isRowPending}
                    onClick={() =>
                      setConfirmAction({ type: "suspend", member: m })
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
        open={Boolean(assigningMember)}
        onClose={closeAssignModal}
        closeDisabled={assignPending}
        title={assigningMember?.activeMentor ? "Change Mentor" : "Assign Mentor"}
        description={
          assigningMember ? `Member: ${assigningMember.name}` : undefined
        }
        maxWidth="max-w-md"
        actions={
          mentors.length === 0 ? (
            <Button variant="secondary" onClick={closeAssignModal}>
              Close
            </Button>
          ) : (
            <>
              <Button
                variant="secondary"
                onClick={closeAssignModal}
                disabled={assignPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                form="assign-mentor-form"
                variant="primary"
                loading={assignPending}
              >
                {assignPending ? "Saving..." : "Save Mentor"}
              </Button>
            </>
          )
        }
      >
        {mentors.length === 0 ? (
          <p className="wd-type-body-sm text-[var(--wd-danger)]">
            No active mentors available. Promote a member to MENTOR first.
          </p>
        ) : (
          <form id="assign-mentor-form" onSubmit={handleAssignSubmit}>
            <Select
              label="Select Active Mentor"
              value={selectedMentorId}
              onChange={(e) => setSelectedMentorId(e.target.value)}
              disabled={assignPending}
              options={mentors.map((mentor) => ({
                value: mentor.id,
                label: mentor.name,
              }))}
            />
          </form>
        )}
      </Modal>

      <Modal
        open={Boolean(confirmAction)}
        onClose={() => !pendingUserId && setConfirmAction(null)}
        closeDisabled={Boolean(pendingUserId)}
        title={
          confirmAction?.type === "promote"
            ? "Promote to Mentor"
            : "Suspend Member"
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
              variant={
                confirmAction?.type === "suspend" ? "danger" : "primary"
              }
              loading={Boolean(pendingUserId)}
              onClick={handleConfirmSubmit}
            >
              {confirmAction?.type === "promote"
                ? "Confirm Promote"
                : "Confirm Suspend"}
            </Button>
          </>
        }
      >
        <p className="wd-type-body-sm text-[var(--wd-white)]">
          {confirmAction?.type === "promote" ? (
            <>
              Promote{" "}
              <span className="font-bold text-[var(--wd-yellow)]">
                {confirmAction?.member?.name}
              </span>{" "}
              to Mentor? Their current mentor link will be deactivated.
            </>
          ) : (
            <>
              Suspend{" "}
              <span className="font-bold text-[var(--wd-danger)]">
                {confirmAction?.member?.name}
              </span>
              ? They will lose dashboard access until reactivated.
            </>
          )}
        </p>
      </Modal>
    </PageWrapper>
  );
}

export default AdminMembersPage;
