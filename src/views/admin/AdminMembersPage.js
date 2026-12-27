"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Upload, UserPlus, Users } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import ActionMenu from "@/components/ui/ActionMenu";
import Avatar from "@/components/ui/Avatar";
import Table from "@/components/ui/Table";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Tabs from "@/components/ui/Tabs";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";
import AddMemberModal from "@/components/admin/AddMemberModal";
import ImportMembersCsvModal from "@/components/admin/ImportMembersCsvModal";
import ChangeDomainModal from "@/components/admin/ChangeDomainModal";
import ResetPasswordModal from "@/components/admin/ResetPasswordModal";
import { useToast } from "@/components/ui/Toast";
import {
  assignMentorAction,
  deleteUserAction,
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
  const [activeTab, setActiveTab] = useState("DEV");
  const [addOpen, setAddOpen] = useState(false);
  const [csvOpen, setCsvOpen] = useState(false);
  const [domainUser, setDomainUser] = useState(null);
  const [resetPasswordUser, setResetPasswordUser] = useState(null);

  const devCount = members.filter((m) => m.domain === "DEV").length;
  const designCount = members.filter((m) => m.domain === "DESIGN").length;
  const unassignedCount = members.filter((m) => !m.domain).length;

  const domainTabs = [
    { value: "DEV", label: `Dev (${devCount})` },
    { value: "DESIGN", label: `Design (${designCount})` },
    ...(unassignedCount > 0
      ? [{ value: "UNASSIGNED", label: `Unassigned (${unassignedCount})` }]
      : []),
  ];

  const effectiveTab =
    activeTab === "UNASSIGNED" && unassignedCount === 0 ? "DEV" : activeTab;

  const query = search.trim().toLowerCase();
  const hasFilters =
    Boolean(query) || statusFilter !== "ALL" || mentorFilter !== "ALL";

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
    setMentorFilter("ALL");
  };

  const filteredMembers = members.filter((m) => {
    const matchesTab =
      effectiveTab === "DEV"
        ? m.domain === "DEV"
        : effectiveTab === "DESIGN"
          ? m.domain === "DESIGN"
          : !m.domain;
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
    return matchesTab && matchesSearch && matchesStatus && matchesMentor;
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
          : type === "delete"
            ? await deleteUserAction({ userId: member.id })
            : await setUserActiveAction({
                userId: member.id,
                isActive: false,
              });
      if (!result?.ok) {
        const msg =
          result?.error ||
          (type === "promote"
            ? "Failed to promote member."
            : type === "delete"
              ? "Failed to delete member."
              : "Failed to suspend member.");
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success(
        type === "promote"
          ? `${member.name} promoted to MENTOR`
          : type === "delete"
            ? `${member.name} deleted`
            : `${member.name} suspended`,
        type === "promote"
          ? "Role Updated"
          : type === "delete"
            ? "Member Deleted"
            : "Status Updated"
      );
      setConfirmAction(null);
      router.refresh();
    } catch {
      const msg =
        type === "promote"
          ? "Failed to promote member."
          : type === "delete"
            ? "Failed to delete member."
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
      key: "mentor",
      label: "Mentor",
      render: (m) =>
        m.activeMentor ? (
          <Link
            href={`/profile/${m.activeMentor.id}`}
            className="text-[var(--wd-white)] hover:text-[var(--wd-yellow)] transition-colors duration-150"
          >
            {m.activeMentor.name}
          </Link>
        ) : (
          <span className="text-[var(--wd-muted)]">Unassigned</span>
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
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              disabled={isRowPending || assignPending}
              onClick={() => openAssignModal(m)}
            >
              {m.activeMentor ? "Change Mentor" : "Assign Mentor"}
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
                  label: "Promote",
                  onClick: () =>
                    setConfirmAction({ type: "promote", member: m }),
                },
                {
                  label: "Delete member",
                  variant: "danger",
                  onClick: () =>
                    setConfirmAction({ type: "delete", member: m }),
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
      title="Members"
      subtitle="Manage member mentorship, roles, and access"
      actions={
        <>
          <Button variant="secondary" onClick={() => setCsvOpen(true)}>
            <Upload size={15} aria-hidden="true" />
            Import CSV
          </Button>
          <Button variant="primary" onClick={() => setAddOpen(true)}>
            <UserPlus size={15} aria-hidden="true" />
            Add account
          </Button>
        </>
      }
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

              <div className="grid grid-cols-3 gap-2 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-3 wd-type-caption">
                <div>
                  <span className="text-[var(--wd-muted)] block">Mentor</span>
                  {m.activeMentor ? (
                    <Link
                      href={`/profile/${m.activeMentor.id}`}
                      className="text-[var(--wd-white)] hover:text-[var(--wd-yellow)] truncate block"
                    >
                      {m.activeMentor.name}
                    </Link>
                  ) : (
                    <span className="text-[var(--wd-muted)] truncate block">
                      Unassigned
                    </span>
                  )}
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

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  variant="secondary"
                  disabled={isRowPending || assignPending}
                  onClick={() => openAssignModal(m)}
                >
                  {m.activeMentor ? "Change Mentor" : "Assign Mentor"}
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
                      label: "Promote",
                      onClick: () =>
                        setConfirmAction({ type: "promote", member: m }),
                    },
                    {
                      label: "Delete member",
                      variant: "danger",
                      onClick: () =>
                        setConfirmAction({ type: "delete", member: m }),
                    },
                  ]}
                />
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
            : confirmAction?.type === "delete"
              ? "Delete Member"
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
                confirmAction?.type === "promote" ? "primary" : "danger"
              }
              loading={Boolean(pendingUserId)}
              onClick={handleConfirmSubmit}
            >
              {confirmAction?.type === "promote"
                ? "Confirm Promote"
                : confirmAction?.type === "delete"
                  ? "Confirm Delete"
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
          ) : confirmAction?.type === "delete" ? (
            <>
              Permanently delete{" "}
              <span className="font-bold text-[var(--wd-danger)]">
                {confirmAction?.member?.name}
              </span>
              ? This removes their account and their own assignments and
              submissions, and cannot be undone.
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
      <AddMemberModal open={addOpen} onClose={() => setAddOpen(false)} />
      <ImportMembersCsvModal open={csvOpen} onClose={() => setCsvOpen(false)} />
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

export default AdminMembersPage;
