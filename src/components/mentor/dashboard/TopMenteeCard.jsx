import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const TopMenteeCard = () => {
  return (
    <Card className="h-full flex flex-col justify-between">
      <h2 className="wd-type-heading text-[var(--wd-white)]">Top Mentee</h2>
      <div className="mt-6 flex flex-col items-center text-center gap-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--wd-yellow)] bg-[var(--wd-surface)] wd-type-heading text-[var(--wd-yellow)]">
          X
        </div>
        <div>
          <h3 className="wd-type-label text-[var(--wd-white)]">XYZ</h3>
          <p className="mt-0.5 wd-type-caption text-[var(--wd-muted)]">
            Frontend Developer
          </p>
        </div>
        <Badge variant="yellow">5,833 XP</Badge>
      </div>
    </Card>
  );
};

export default TopMenteeCard;
