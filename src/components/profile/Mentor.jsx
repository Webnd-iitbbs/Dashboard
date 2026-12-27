import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";

export default function MentorCard({ mentor }) {
  if (!mentor) return null;

  return (
    <Card className="flex flex-col sm:flex-row items-center sm:items-center gap-4 text-center sm:text-left">
      <Link
        href={`/profile/${mentor.id}`}
        className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]"
      >
        <Avatar
          id={mentor.id}
          name={mentor.name}
          image={mentor.image}
          size="lg"
          className="h-14 w-14 border-[var(--wd-yellow)]"
        />
      </Link>
      <div className="min-w-0">
        <p className="wd-type-eyebrow text-[var(--wd-muted)]">
          Assigned Mentor
        </p>
        <Link
          href={`/profile/${mentor.id}`}
          className="block wd-type-heading text-[var(--wd-yellow)] hover:text-[var(--wd-yellow-dark)] transition-colors duration-150 mt-0.5 truncate"
        >
          {mentor.name}
        </Link>
        <p className="wd-type-body-sm text-[var(--wd-muted)] truncate">
          {mentor.email}
        </p>
      </div>
    </Card>
  );
}
