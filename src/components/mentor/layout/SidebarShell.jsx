"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import MentorSidebar from "@/components/mentor/layout/MentorSidebar";
import MobileSidebar from "@/components/mentor/layout/MobileSidebar";
import MentorLinks from "@/views/mentor/mentorLinks";
import MemberLinks from "@/views/member/MemberLinks";
import AdminLinks from "@/views/admin/AdminLinks";

const ROLE_LABELS = {
  ADMIN: "Admin",
  MENTOR: "Mentor",
  MEMBER: "Member",
};

const SidebarShell = ({ userId, name, role, image, children }) => {
  const [open, setOpen] = useState(false);

  const links =
    role === "ADMIN"
      ? AdminLinks
      : role === "MENTOR"
        ? MentorLinks
        : MemberLinks;

  const position = ROLE_LABELS[role] || "Member";

  return (
    <div className="min-h-screen bg-[var(--wd-black)] text-[var(--wd-white)]">
      <header className="lg:hidden sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--wd-gray)] bg-[var(--wd-black)]/70 backdrop-blur-md px-4">
        <div className="flex items-baseline gap-2 min-w-0">
          <h2 className="wd-type-heading text-[var(--wd-yellow)]">WebnD</h2>
          <span className="wd-type-caption text-[var(--wd-muted)] truncate">
            {position}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--wd-white)] hover:bg-[var(--wd-hover)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] cursor-pointer"
        >
          <Menu size={20} aria-hidden="true" />
        </button>
      </header>

      <MobileSidebar open={open} setOpen={setOpen}>
        <MentorSidebar
          links={links}
          position={position}
          userId={userId}
          userName={name}
          userImage={image}
          role={role}
          onNavigate={() => setOpen(false)}
        />
      </MobileSidebar>

      <div className="flex min-h-screen lg:min-h-screen">
        <aside className="hidden lg:block w-[248px] shrink-0 border-r border-[var(--wd-gray)] bg-[var(--wd-surface)] sticky top-0 h-screen">
          <MentorSidebar
            links={links}
            position={position}
            userId={userId}
            userName={name}
            userImage={image}
            role={role}
          />
        </aside>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
};

export default SidebarShell;
