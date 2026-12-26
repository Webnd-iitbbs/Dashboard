"use client";

import { useState } from "react";
import { PageHeader, Card, Button, Badge } from "@/components/ui";

const NOTIFICATION_ITEMS = [
  {
    key: "taskAssigned",
    title: "Task Assigned",
    description: "Get notified when a mentor assigns a new task.",
  },
  {
    key: "mentorFeedback",
    title: "Mentor Feedback",
    description: "Receive feedback from your mentor.",
  },
  {
    key: "taskApproved",
    title: "Task Approved",
    description: "Get notified when your task is approved.",
  },
  {
    key: "xpRewards",
    title: "XP Rewards",
    description: "Receive alerts when XP is awarded.",
  },
  {
    key: "leaderboardChanges",
    title: "Leaderboard Updates",
    description: "Know when your rank changes.",
  },
  {
    key: "competitions",
    title: "Competition Announcements",
    description: "Stay updated about upcoming competitions.",
  },
  {
    key: "workshops",
    title: "Workshop Notifications",
    description: "Receive reminders about workshops.",
  },
  {
    key: "announcements",
    title: "Society Announcements",
    description: "Important updates from WebnD.",
  },
  {
    key: "emailNotifications",
    title: "Email Notifications",
    description: "Receive notifications by email.",
  },
];

function SettingToggle({ label, checked, onToggle }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={`relative shrink-0 w-12 h-7 rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wd-yellow)] ${
        checked
          ? "bg-[var(--wd-yellow)] border-[var(--wd-yellow)]"
          : "bg-[var(--wd-charcoal)] border-[var(--wd-gray)]"
      }`}
    >
      <span
        className={`block w-5 h-5 rounded-full transition-transform motion-reduce:transition-none ${
          checked
            ? "translate-x-6 bg-[var(--wd-black)]"
            : "translate-x-1 bg-[var(--wd-muted)]"
        }`}
      />
    </button>
  );
}

export default function NotificationSettingsClient() {
  const [notifications, setNotifications] = useState({
    taskAssigned: true,
    mentorFeedback: true,
    taskApproved: true,
    xpRewards: true,
    leaderboardChanges: true,
    competitions: true,
    workshops: true,
    announcements: true,
    emailNotifications: false,
  });

  const handleToggle = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notification Settings"
        subtitle="Preview notification categories. Saving preferences requires a backend API endpoint that is not wired yet."
        actions={<Badge variant="warning">Preview Only</Badge>}
      />

      <Card>
        <div className="space-y-3">
          {NOTIFICATION_ITEMS.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 bg-[var(--wd-surface)] border border-[var(--wd-gray)] rounded-lg p-4"
            >
              <div className="min-w-0">
                <h3 className="wd-type-heading text-[var(--wd-white)]">
                  {item.title}
                </h3>
                <p className="wd-type-body-sm text-[var(--wd-muted)] mt-0.5">
                  {item.description}
                </p>
              </div>

              <SettingToggle
                label={item.title}
                checked={notifications[item.key]}
                onToggle={() => handleToggle(item.key)}
              />
            </div>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-[var(--wd-gray)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="wd-type-caption text-[var(--wd-muted)]">
            Notification persistence API is not implemented yet.
          </p>
          <Button type="button" variant="primary" disabled title="Not available yet">
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  );
}
