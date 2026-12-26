import Card from "@/components/ui/Card";

export default function MentorCard({ mentor }) {
  if (!mentor) return null;

  const mentorAvatar =
    mentor.image && mentor.image !== "#"
      ? mentor.image
      : `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(mentor.name)}`;

  return (
    <Card className="flex flex-col sm:flex-row items-center sm:items-center gap-4 text-center sm:text-left">
      <img
        src={mentorAvatar}
        alt={mentor.name}
        className="h-14 w-14 rounded-full border border-[var(--wd-yellow)] object-cover shrink-0 bg-[var(--wd-surface)]"
      />
      <div className="min-w-0">
        <p className="wd-type-eyebrow text-[var(--wd-muted)]">
          Assigned Mentor
        </p>
        <h2 className="wd-type-heading text-[var(--wd-yellow)] mt-0.5 truncate">
          {mentor.name}
        </h2>
        <p className="wd-type-body-sm text-[var(--wd-muted)] truncate">
          {mentor.email}
        </p>
      </div>
    </Card>
  );
}
