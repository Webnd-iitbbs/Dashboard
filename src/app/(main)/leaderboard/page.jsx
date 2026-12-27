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
import TopThreePodium from "@/components/mentor/leaderboard/TopThreePodium";
import LeaderboardTable from "@/components/mentor/leaderboard/LeaderboardTable";

const LeaderboardPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadLeaderboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await fetchLeaderboard();
      if (!result?.ok) {
        setError(result?.error || "Failed to load leaderboard.");
        return;
      }
      setMembers(Array.isArray(result.data) ? result.data : []);
    } catch {
      setError("Failed to load leaderboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let activeRequest = true;
    fetchLeaderboard()
      .then((result) => {
        if (!activeRequest) return;
        if (!result?.ok) {
          setError(result?.error || "Failed to load leaderboard.");
          return;
        }
        setMembers(Array.isArray(result.data) ? result.data : []);
        setError("");
      })
      .catch(() => {
        if (!activeRequest) return;
        setError("Failed to load leaderboard.");
      })
      .finally(() => {
        if (!activeRequest) return;
        setLoading(false);
      });
    return () => {
      activeRequest = false;
    };
  }, []);

  const filteredData = search.trim()
    ? members.filter((user) =>
        user.name.toLowerCase().includes(search.trim().toLowerCase())
      )
    : members;

  return (
    <PageWrapper title="Leaderboard" subtitle="Live rankings based on XP">
      <div className="mb-6 max-w-md">
        <Input
          variant="search"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search leaderboard"
        />
      </div>

      {loading ? (
        <div className="space-y-6">
          <SkeletonStatGrid count={3} />
          <SkeletonTable rows={5} columns={4} />
        </div>
      ) : error ? (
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
          <LeaderboardTable users={filteredData} />
        </>
      )}
    </PageWrapper>
  );
};

export default LeaderboardPage;
