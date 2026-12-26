"use client";

import {
  Users,
  UserCheck,
  Trophy,
  TrendingUp,
  CheckSquare,
  Eye,
  Star,
} from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import StatCard from "@/components/ui/StatCard";
import Card from "@/components/ui/Card";

const STATS = [
  {
    label: "Total Members",
    value: "1,284",
    sub: "+38 this week",
    icon: Users,
  },
  {
    label: "Total Mentors",
    value: "47",
    sub: "3 pending approval",
    icon: UserCheck,
  },
  {
    label: "Top Performer",
    value: "Sneha",
    sub: "7,100 XP",
    icon: Trophy,
  },
  {
    label: "Weekly XP Growth",
    value: "+8,420",
    sub: "vs last week",
    icon: TrendingUp,
  },
];

const ACTIVITY = [
  {
    who: "Arjun S.",
    action: "completed Task-12",
    when: "2 min ago",
    type: "task",
  },
  {
    who: "Priya M.",
    action: "joined under Mentor Divya",
    when: "14 min ago",
    type: "member",
  },
  {
    who: "Mentor Raj",
    action: "reviewed 4 submissions",
    when: "31 min ago",
    type: "review",
  },
  {
    who: "Sneha K.",
    action: "reached Level 5",
    when: "3 hr ago",
    type: "xp",
  },
];

const ACTIVITY_ICONS = {
  task: CheckSquare,
  member: Users,
  review: Eye,
  xp: Star,
};

function AdminDashboardPage() {
  return (
    <PageWrapper title="Dashboard" subtitle="Society overview and activity">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            context={s.sub}
            icon={s.icon}
            accent
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
        <Card className="space-y-4">
          <h2 className="wd-type-heading text-[var(--wd-white)]">
            Recent Activity
          </h2>
          <div className="divide-y divide-[var(--wd-gray)]">
            {ACTIVITY.map((a, i) => {
              const Icon = ACTIVITY_ICONS[a.type] || Star;
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] text-[var(--wd-yellow)]">
                    <Icon size={14} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0 wd-type-body-sm">
                    <span className="font-bold text-[var(--wd-white)]">
                      {a.who}{" "}
                    </span>
                    <span className="text-[var(--wd-muted)]">{a.action}</span>
                  </div>
                  <span className="wd-type-caption text-[var(--wd-muted)] shrink-0">
                    {a.when}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="wd-type-heading text-[var(--wd-white)]">
            Quick Stats
          </h2>
          <div className="space-y-4">
            {[
              { label: "Task Completion Rate", val: "74%", bar: 74 },
              { label: "Mentor Satisfaction", val: "91%", bar: 91 },
              { label: "Active Members (30d)", val: "68%", bar: 68 },
              { label: "Competition Joined", val: "43%", bar: 43 },
            ].map((q) => (
              <div key={q.label} className="space-y-1.5">
                <div className="flex justify-between wd-type-caption">
                  <span className="text-[var(--wd-muted)]">{q.label}</span>
                  <span className="font-bold text-[var(--wd-yellow)] tabular-nums">
                    {q.val}
                  </span>
                </div>
                <div className="h-2 rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--wd-yellow)]"
                    style={{ width: `${q.bar}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
}

export default AdminDashboardPage;
