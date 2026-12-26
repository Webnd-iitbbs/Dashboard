"use client";

import Tabs from "@/components/ui/Tabs";

const LEADERBOARD_TABS = [
  { value: "members", label: "Member Leaderboard" },
  { value: "mentors", label: "Mentor Leaderboard" },
];

const LeaderboardTabs = ({ active, setActive }) => {
  return (
    <Tabs
      tabs={LEADERBOARD_TABS}
      activeTab={active}
      onChange={setActive}
      className="mb-6"
    />
  );
};

export default LeaderboardTabs;
