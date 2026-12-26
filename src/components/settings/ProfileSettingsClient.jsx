"use client";

import { useState } from "react";
import Image from "next/image";
import { PageHeader, Card, Input, Textarea, Select, Button, Badge } from "@/components/ui";

const POSITION_OPTIONS = [
  { value: "", label: "Select Position" },
  { value: "Mentee", label: "Mentee" },
  { value: "Mentor", label: "Mentor" },
  { value: "Core Member", label: "Core Member" },
  { value: "Development Lead", label: "Development Lead" },
  { value: "Design Lead", label: "Design Lead" },
  { value: "Management Lead", label: "Management Lead" },
];

const DOMAIN_OPTIONS = [
  { value: "", label: "Select Domain" },
  { value: "Web Development", label: "Web Development" },
  { value: "UI/UX Design", label: "UI/UX Design" },
  { value: "Graphic Design", label: "Graphic Design" },
  { value: "AI/ML", label: "AI/ML" },
  { value: "Competitive Programming", label: "Competitive Programming" },
];

const EXPERTISE_OPTIONS = [
  { value: "", label: "Select Expertise" },
  { value: "Frontend Development", label: "Frontend Development" },
  { value: "Backend Development", label: "Backend Development" },
  { value: "UI/UX Design", label: "UI/UX Design" },
  { value: "Graphic Design", label: "Graphic Design" },
  { value: "AI/ML", label: "AI/ML" },
  { value: "Content Writing", label: "Content Writing" },
  { value: "Video Editing", label: "Video Editing" },
];

export default function ProfileSettingsClient() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    position: "",
    bio: "",
    domain: "",
    expertise: "",
    github: "",
    linkedin: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const fields = [
    formData.name,
    formData.role,
    formData.position,
    formData.bio,
    formData.domain,
    formData.expertise,
    formData.github,
    formData.linkedin,
  ];
  const completedFields = fields.filter(Boolean).length;
  const completion = (completedFields / fields.length) * 100;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile Settings"
        subtitle="Preview profile settings. Profile editing requires a backend API endpoint that is not wired yet."
        actions={<Badge variant="warning">Preview Only</Badge>}
      />

      <Card className="space-y-6">
        <div className="bg-[var(--wd-surface)] border border-[var(--wd-gray)] rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="wd-type-label text-[var(--wd-muted)]">
              Profile Completion
            </span>
            <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
              {completion.toFixed(0)}%
            </span>
          </div>

          <div className="h-2.5 bg-[var(--wd-gray)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--wd-yellow)] transition-all duration-300 motion-reduce:transition-none"
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Image
            src="/default.svg"
            alt="Profile avatar"
            className="rounded-full object-cover border-2 border-[var(--wd-yellow)] bg-[var(--wd-surface)]"
            width={72}
            height={72}
          />

          <div className="space-y-1.5">
            <Button
              type="button"
              variant="secondary"
              disabled
              title="Avatar upload API is not available yet"
            >
              Change Photo
            </Button>
            <p className="wd-type-caption text-[var(--wd-muted)]">
              Avatar upload is currently unavailable.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input
            label="Full Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
          />

          <Input
            label="Role"
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="Member / Mentor"
          />

          <Select
            label="Society Position"
            name="position"
            value={formData.position}
            onChange={handleChange}
            options={POSITION_OPTIONS}
          />

          <Select
            label="Domain"
            name="domain"
            value={formData.domain}
            onChange={handleChange}
            options={DOMAIN_OPTIONS}
          />

          <Select
            label="Expertise"
            name="expertise"
            value={formData.expertise}
            onChange={handleChange}
            options={EXPERTISE_OPTIONS}
          />

          <Input
            label="GitHub"
            type="url"
            name="github"
            value={formData.github}
            onChange={handleChange}
            placeholder="https://github.com/username"
          />

          <div className="md:col-span-2">
            <Input
              label="LinkedIn"
              type="url"
              name="linkedin"
              value={formData.linkedin}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/username"
            />
          </div>

          <div className="md:col-span-2">
            <Textarea
              label="Bio"
              rows={4}
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Tell members and mentors about what you build..."
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--wd-gray)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="wd-type-caption text-[var(--wd-muted)]">
            Profile persistence API is not implemented yet.
          </p>
          <Button type="button" variant="primary" disabled title="Not available yet">
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  );
}
