"use server";

import { getCurrentUser } from "@/features/auth/lib/auth";
import { AppError, handleAction } from "@/lib/errors";
import { getLeaderboard } from "../leaderboard/getLeaderboard";

export async function fetchLeaderboard() {
  return handleAction(async () => {
    const user = await getCurrentUser();
    if (!user) {
      throw new AppError("Unauthorized");
    }
    return getLeaderboard();
  }, "Failed to load leaderboard.");
}