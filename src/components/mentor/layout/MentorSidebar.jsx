"use client";

import { LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Avatar from "@/components/ui/Avatar";
import { logoutUser } from "@/features/auth/actions/logout";
import { cn } from "@/lib/utils";

const ROLE_LABELS = {
  ADMIN: "Admin",
  MENTOR: "Mentor",
  MEMBER: "Member",
};

const MentorSidebar = ({
  links = [],
  position,
  userId,
  userName,
  userImage,
  role,
  onNavigate,
}) => {
  const pathName = usePathname();
  const roleLabel = ROLE_LABELS[role] || position || "Member";
  const settingsActive =
    pathName === "/settings" || pathName.startsWith("/settings/");

  return (
    <div className="flex h-full flex-col justify-between bg-[var(--wd-surface)]">
      <div className="min-h-0 flex-1 overflow-y-auto wd-scroll">
        <div className="border-b border-[var(--wd-gray)] px-6 py-6">
          <Link
            href="/dashboard"
            onClick={() => onNavigate?.()}
            className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] rounded-[6px]"
          >
            <h1 className="wd-type-heading text-[var(--wd-yellow)]">WebnD</h1>
          </Link>
          <p className="mt-0.5 wd-type-caption text-[var(--wd-muted)]">
            {roleLabel} Panel
          </p>
        </div>

        <nav aria-label="Primary navigation" className="p-3 space-y-1">
          {links?.map((item) => {
            const Icon = item.icon;
            const active =
              pathName === item.href ||
              (item.href !== "/dashboard" &&
                pathName.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onNavigate?.()}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-[40px] h-10 items-center gap-3 rounded-[6px] px-3 transition-colors duration-150",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]",
                  active
                    ? "bg-[var(--wd-yellow)]/8 text-[var(--wd-yellow)] wd-type-label"
                    : "text-[var(--wd-muted)] wd-type-body-sm hover:bg-[var(--wd-hover)] hover:text-[var(--wd-white)]"
                )}
              >
                <Icon size={18} className="shrink-0" aria-hidden="true" />
                <span className="truncate">{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[var(--wd-gray)] p-3 space-y-1">
        {(userName || roleLabel) && (
          <Link
            href="/profile"
            onClick={() => onNavigate?.()}
            className="mb-2 flex items-center gap-3 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] px-3 py-2.5 hover:border-[var(--wd-yellow)]/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
          >
            <Avatar
              id={userId}
              name={userName || roleLabel}
              image={userImage}
              size="sm"
            />
            <div className="min-w-0">
              <p className="truncate wd-type-label text-[var(--wd-white)]">
                {userName || "User"}
              </p>
              <p className="wd-type-caption text-[var(--wd-muted)]">
                {roleLabel}
              </p>
            </div>
          </Link>
        )}

        <Link
          href="/settings"
          onClick={() => onNavigate?.()}
          aria-current={settingsActive ? "page" : undefined}
          className={cn(
            "flex min-h-[40px] h-10 items-center gap-3 rounded-[6px] px-3 transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]",
            settingsActive
              ? "bg-[var(--wd-yellow)]/8 text-[var(--wd-yellow)] wd-type-label"
              : "text-[var(--wd-muted)] wd-type-body-sm hover:bg-[var(--wd-hover)] hover:text-[var(--wd-white)]"
          )}
        >
          <Settings size={18} className="shrink-0" aria-hidden="true" />
          <span>Settings</span>
        </Link>

        <form action={logoutUser}>
          <button
            type="submit"
            className="flex min-h-[40px] h-10 w-full items-center gap-3 rounded-[6px] px-3 wd-type-body-sm text-[var(--wd-danger)] hover:bg-[var(--wd-danger)]/10 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
          >
            <LogOut size={18} className="shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default MentorSidebar;
