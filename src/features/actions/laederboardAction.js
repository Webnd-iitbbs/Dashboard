"use server";

import { getCurrentUser } from "@/features/auth/lib/auth";
import { getLeaderboard } from "../leaderboard/getLeaderboard";

export async function fetchLeaderboard() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return getLeaderboard();
}