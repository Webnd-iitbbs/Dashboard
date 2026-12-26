import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const CompetitionCard = () => {
  return (
    <Card className="h-full flex flex-col justify-between gap-5">
      <div>
        <div className="flex items-center justify-between gap-3">
          <h2 className="wd-type-heading text-[var(--wd-white)]">
            UI Challenge
          </h2>
          <Badge variant="yellow">LIVE</Badge>
        </div>
        <p className="mt-2 wd-type-body-sm text-[var(--wd-muted)]">
          24 hour UI Challenge for all mentees
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between wd-type-caption">
          <span className="text-[var(--wd-muted)]">Participants</span>
          <span className="text-[var(--wd-yellow)] tabular-nums">10</span>
        </div>
        <div className="h-2 rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] overflow-hidden">
          <div className="h-full rounded-full bg-[var(--wd-yellow)] w-[72%]" />
        </div>
      </div>
    </Card>
  );
};

export default CompetitionCard;
