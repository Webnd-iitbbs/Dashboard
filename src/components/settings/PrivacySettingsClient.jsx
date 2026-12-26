"use client";

import { useState } from "react";
import { PageHeader, Card, Select, Button, Badge } from "@/components/ui";

const VISIBILITY_OPTIONS = [
  { value: "everyone", label: "Everyone in WebnD" },
  { value: "mentors", label: "Mentors Only" },
  { value: "private", label: "Only Me" },
];

const PRIVACY_ITEMS = [
  {
    key: "showRank",
    title: "Show Leaderboard Rank",
    description: "Display your rank publicly.",
  },
  {
    key: "showXP",
    title: "Show XP Publicly",
    description: "Allow others to view your XP.",
  },
  {
    key: "showProgress",
    title: "Show Task Progress",
    description: "Display your task completion progress.",
  },
  {
    key: "showMentor",
    title: "Show Assigned Mentor",
    description: "Display your mentor on your profile.",
  },
  {
    key: "showGithub",
    title: "Show GitHub",
    description: "Allow members to view your GitHub.",
  },
  {
    key: "showLinkedin",
    title: "Show LinkedIn",
    description: "Allow members to view your LinkedIn.",
  },
  {
    key: "allowMemberMessages",
    title: "Allow Messages From Members",
    description: "Members can send you direct messages.",
  },
  {
    key: "allowMentorMessages",
    title: "Allow Messages From Mentors",
    description: "Mentors can contact you directly.",
  },
];

function PrivacyToggle({ label, checked, onClick }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onClick}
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

export default function PrivacySettingsClient() {
  const [privacy, setPrivacy] = useState({
    profileVisibility: "everyone",
    showRank: true,
    showXP: true,
    showProgress: true,
    showMentor: true,
    showGithub: true,
    showLinkedin: true,
    allowMemberMessages: true,
    allowMentorMessages: true,
  });

  const handleToggle = (key) => {
    setPrivacy((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Privacy Settings"
        subtitle="Preview visibility controls. Saving privacy rules requires a backend API endpoint that is not wired yet."
        actions={<Badge variant="warning">Preview Only</Badge>}
      />

      <Card className="space-y-6">
        <Select
          label="Profile Visibility"
          value={privacy.profileVisibility}
          onChange={(e) =>
            setPrivacy((prev) => ({
              ...prev,
              profileVisibility: e.target.value,
            }))
          }
          options={VISIBILITY_OPTIONS}
        />

        <div className="space-y-3">
          {PRIVACY_ITEMS.map((item) => (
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

              <PrivacyToggle
                label={item.title}
                checked={privacy[item.key]}
                onClick={() => handleToggle(item.key)}
              />
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[var(--wd-gray)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="wd-type-caption text-[var(--wd-muted)]">
            Privacy persistence API is not implemented yet.
          </p>
          <Button type="button" variant="primary" disabled title="Not available yet">
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  );
}
