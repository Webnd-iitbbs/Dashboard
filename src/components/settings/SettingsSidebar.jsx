"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  User,
  Bell,
  Shield,
  KeyRound,
  AlertTriangle,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";

const SETTINGS_LINKS = [
  { name: "Profile Settings", href: "/settings/profile", icon: User },
  { name: "Notifications", href: "/settings/notifications", icon: Bell },
  { name: "Privacy", href: "/settings/privacy", icon: Shield },
  { name: "Account", href: "/settings/account", icon: KeyRound },
  { name: "Danger Zone", href: "/settings/dangerZone", icon: AlertTriangle },
];

export default function SettingsSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[var(--wd-surface)] border-b border-[var(--wd-gray)]">
        <span className="text-lg font-bold tracking-tight text-[var(--wd-yellow)]">
          Settings
        </span>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open settings menu"
          aria-expanded={isOpen}
          className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] text-[var(--wd-white)] hover:bg-[var(--wd-hover)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wd-yellow)]"
        >
          <Menu size={18} aria-hidden="true" />
        </button>
      </header>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Settings navigation"
        className={`
          fixed lg:sticky top-0 left-0 h-screen w-[248px] shrink-0 bg-[var(--wd-surface)] border-r border-[var(--wd-gray)] p-5 flex flex-col z-50 transition-transform duration-200 motion-reduce:transition-none
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--wd-gray)]">
          <div>
            <p className="wd-type-eyebrow text-[var(--wd-muted)]">Preferences</p>
            <h2 className="text-xl font-bold text-[var(--wd-yellow)]">
              Settings
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close settings menu"
            className="lg:hidden min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[var(--wd-muted)] hover:text-[var(--wd-white)] hover:bg-[var(--wd-hover)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wd-yellow)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <nav className="space-y-1 flex-1 overflow-y-auto wd-scroll">
          {SETTINGS_LINKS.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            const isDanger = link.href === "/settings/dangerZone";
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`min-h-[40px] flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wd-yellow)] ${
                  active
                    ? isDanger
                      ? "bg-[var(--wd-danger)]/10 text-[var(--wd-danger)] border-l-2 border-[var(--wd-danger)] font-semibold"
                      : "bg-[var(--wd-yellow)]/8 text-[var(--wd-yellow)] border-l-2 border-[var(--wd-yellow)] font-semibold"
                    : isDanger
                    ? "text-[var(--wd-danger)] hover:bg-[var(--wd-danger)]/10"
                    : "text-[var(--wd-white)] hover:bg-[var(--wd-hover)]"
                }`}
              >
                <Icon size={16} aria-hidden="true" className="shrink-0" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-4 mt-4 border-t border-[var(--wd-gray)]">
          <Link
            href="/dashboard"
            onClick={() => setIsOpen(false)}
            className="min-h-[40px] flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm text-[var(--wd-muted)] hover:text-[var(--wd-white)] hover:bg-[var(--wd-hover)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wd-yellow)]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
