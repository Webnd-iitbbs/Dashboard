"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shuffle } from "lucide-react";
import {
  Avatar,
  PageHeader,
  Card,
  Input,
  Textarea,
  Button,
} from "@/components/ui";
import { useToast } from "@/components/ui/Toast";
import {
  buildAvatarUrl,
  getInitialAvatarChoices,
  resolveAvatarUrl,
} from "@/lib/avatar";
import { updateProfileAction } from "@/features/settings/actions/settingsActions";

function generateShuffledChoices(selectedUrl, count = 12) {
  const choices = [];
  if (selectedUrl) {
    choices.push(selectedUrl);
  }
  while (choices.length < count) {
    const seed = `av-${Math.random().toString(36).slice(2, 10)}${Math.random()
      .toString(36)
      .slice(2, 6)}`;
    const url = buildAvatarUrl(seed);
    if (url && !choices.includes(url)) {
      choices.push(url);
    }
  }
  return choices;
}

export default function ProfileSettingsClient({ user }) {
  const router = useRouter();
  const { toast } = useToast();

  const initialImage = resolveAvatarUrl({
    image: user?.image,
    id: user?.id,
    name: user?.name,
  });

  const [formData, setFormData] = useState({
    name: user?.name || "",
    bio: user?.bio || "",
    githubUrl: user?.githubUrl || "",
    linkedinUrl: user?.linkedinUrl || "",
    image: initialImage || "",
  });

  const [choices, setChoices] = useState(() =>
    getInitialAvatarChoices(user?.id, initialImage, 12)
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleShuffle = () => {
    setChoices(generateShuffledChoices(formData.image, 12));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await updateProfileAction(formData);
      if (!result?.ok) {
        const msg = result?.error || "Failed to update profile.";
        setError(msg);
        toast.error(msg, "Error");
        return;
      }
      toast.success("Profile updated", "Saved");
      router.refresh();
    } catch {
      const msg = "Failed to update profile.";
      setError(msg);
      toast.error(msg, "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile Settings"
        subtitle="Update your name, avatar, bio, and profile links."
      />

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Avatar
                  id={user?.id}
                  name={formData.name || user?.name}
                  image={formData.image}
                  size="xl"
                  className="border-2 border-[var(--wd-yellow)]"
                />
                <div>
                  <h2 className="wd-type-label text-[var(--wd-white)]">
                    Avatar
                  </h2>
                  <p className="wd-type-caption text-[var(--wd-muted)]">
                    Pick one of the avatars below or shuffle for new options.
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="secondary"
                onClick={handleShuffle}
                disabled={loading}
              >
                <Shuffle size={15} aria-hidden="true" />
                Shuffle
              </Button>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {choices.map((url) => {
                const selected = formData.image === url;
                return (
                  <button
                    key={url}
                    type="button"
                    disabled={loading}
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, image: url }))
                    }
                    aria-pressed={selected}
                    aria-label="Select avatar"
                    className={`flex items-center justify-center rounded-[8px] border p-2 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] disabled:opacity-50 ${
                      selected
                        ? "border-[var(--wd-yellow)] bg-[var(--wd-yellow)]/10"
                        : "border-[var(--wd-gray)] bg-[var(--wd-surface)] hover:border-[var(--wd-yellow)]/40"
                    }`}
                  >
                    <Avatar
                      id={user?.id}
                      name={formData.name || user?.name}
                      image={url}
                      size="lg"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <Input
                label="Full Name"
                type="text"
                name="name"
                required
                maxLength={100}
                disabled={loading}
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
              />
            </div>

            <Input
              label="GitHub URL"
              type="url"
              name="githubUrl"
              disabled={loading}
              value={formData.githubUrl}
              onChange={handleChange}
              placeholder="https://github.com/username"
            />

            <Input
              label="LinkedIn URL"
              type="url"
              name="linkedinUrl"
              disabled={loading}
              value={formData.linkedinUrl}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/username"
            />

            <div className="md:col-span-2 space-y-1.5">
              <Textarea
                label="Bio"
                rows={4}
                name="bio"
                maxLength={200}
                disabled={loading}
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell members and mentors about what you build..."
              />
              <p className="text-right wd-type-caption text-[var(--wd-muted)] tabular-nums">
                {formData.bio.length}/200
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--wd-gray)] flex justify-end">
            <Button type="submit" variant="primary" loading={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
