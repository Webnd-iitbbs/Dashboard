"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Trophy } from "lucide-react";
import { fetchLeaderboard } from "@/features/actions/laederboardAction";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { SkeletonStatGrid, SkeletonTable } from "@/components/ui/Skeleton";
import LeaderboardTabs from "@/components/mentor/leaderboard/LeaderboardTabs";
import TopThreePodium from "@/components/mentor/leaderboard/TopThreePodium";
import LeaderboardTable from "@/components/mentor/leaderboard/LeaderboardTable";

const HARDCODED_MENTORS = [
  {
    id: 1,
    name: "Y",
    role: "App developer",
    xp: 13300,
    image: "#",
    totalTasks: 20,
    tasksCompleted: 18,
    badges: ["Frontend Expert", "UI Master"],
  },
  {
    id: 2,
    name: "X",
    role: "Frontend developer",
    xp: 3300,
    image: "#",
    totalTasks: 10,
    tasksCompleted: 5,
    badges: ["Frontend Expert", "UI Rookie"],
  },
  {
    id: 3,
    name: "ZZ",
    role: "Backend developer",
    xp: 8999,
    image: "#",
    totalTasks: 15,
    tasksCompleted: 14,
    badges: ["Backend Expert", "API Wizard"],
  },
  {
    id: 4,
    name: "XY",
    role: "Designer",
    xp: 10000,
    image: "#",
    totalTasks: 22,
    tasksCompleted: 18,
    badges: ["Frontend Expert", "Design Devil"],
  },
];

const LeaderboardPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [active, setActive] = useState("members");
  const [search, setSearch] = useState("");

  const loadLeaderboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchLeaderboard();
      setMembers(Array.isArray(res) ? res : []);
    } catch (err) {
      setError(err?.message || "Failed to load leaderboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let activeRequest = true;
    fetchLeaderboard()
      .then((res) => {
        if (!activeRequest) return;
        setMembers(Array.isArray(res) ? res : []);
        setError("");
      })
      .catch((err) => {
        if (!activeRequest) return;
        setError(err?.message || "Failed to load leaderboard.");
      })
      .finally(() => {
        if (!activeRequest) return;
        setLoading(false);
      });
    return () => {
      activeRequest = false;
    };
  }, []);

  const data = active === "mentors" ? HARDCODED_MENTORS : members;
  const filteredData = search.trim()
    ? data.filter((user) =>
        user.name.toLowerCase().includes(search.trim().toLowerCase())
      )
    : data;

  return (
    <PageWrapper title="Leaderboard" subtitle="Live rankings based on XP">
      <LeaderboardTabs active={active} setActive={setActive} />

      <div className="mb-6 max-w-md">
        <Input
          variant="search"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search leaderboard"
        />
      </div>

      {active === "members" && loading ? (
        <div className="space-y-6">
          <SkeletonStatGrid count={3} />
          <SkeletonTable rows={5} columns={4} />
        </div>
      ) : active === "members" && error ? (
        <Card className="flex flex-col items-center justify-center gap-3 text-center py-8">
          <AlertCircle
            size={24}
            className="text-[var(--wd-danger)]"
            aria-hidden="true"
          />
          <h3 className="wd-type-heading text-[var(--wd-white)]">
            Unable to load leaderboard
          </h3>
          <p className="wd-type-body-sm text-[var(--wd-muted)] max-w-md">
            {error}
          </p>
          <Button variant="secondary" onClick={loadLeaderboard}>
            Retry
          </Button>
        </Card>
      ) : filteredData.length === 0 ? (
        <EmptyState
          icon={Trophy}
          title="No rankings found"
          description={
            search.trim()
              ? `No entries matched "${search.trim()}".`
              : "No leaderboard entries are available yet."
          }
          action={
            search.trim()
              ? {
                  label: "Clear search",
                  variant: "secondary",
                  onClick: () => setSearch(""),
                }
              : undefined
          }
        />
      ) : (
        <>
          <TopThreePodium users={filteredData} />
          <LeaderboardTable users={filteredData} active={active} />
        </>
      )}
    </PageWrapper>
  );
};

export default LeaderboardPage;
