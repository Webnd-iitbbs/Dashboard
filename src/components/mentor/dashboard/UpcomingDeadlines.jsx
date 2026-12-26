import Card from "@/components/ui/Card";

const tasks = [
  {
    title: "Task-3",
    deadline: "Tomorrow",
  },
  {
    title: "Task-4",
    deadline: "Next week",
  },
];

const UpcomingDeadlines = () => {
  return (
    <Card className="h-full space-y-5">
      <h2 className="wd-type-heading text-[var(--wd-white)]">
        Upcoming Deadlines
      </h2>
      <div className="space-y-3">
        {tasks.map((task, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-3 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-3"
          >
            <span className="wd-type-body-sm text-[var(--wd-white)]">
              {task.title}
            </span>
            <span className="wd-type-caption text-[var(--wd-danger)]">
              {task.deadline}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default UpcomingDeadlines;
