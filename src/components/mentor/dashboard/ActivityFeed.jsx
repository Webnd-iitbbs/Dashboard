import Card from "@/components/ui/Card";

const activities = [
  {
    text: "X completed task-1",
    time: "13 mins ago",
  },
  {
    text: "Y completed task-2",
    time: "1 hour ago",
  },
];

const ActivityFeed = () => {
  return (
    <Card className="h-full space-y-5">
      <h2 className="wd-type-heading text-[var(--wd-white)]">Recent Activity</h2>
      <div className="space-y-4">
        {activities.map((item, index) => (
          <div className="flex items-start gap-3" key={index}>
            <span
              className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--wd-yellow)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="wd-type-body-sm text-[var(--wd-white)]">
                {item.text}
              </p>
              <p className="mt-0.5 wd-type-caption text-[var(--wd-muted)]">
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ActivityFeed;
