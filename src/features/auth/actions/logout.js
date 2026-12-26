"use server";

import { getSession } from "@/features/auth/lib/session";
import { redirect } from "next/navigation";

export async function logoutUser() {
  const session = await getSession();
  session.destroy();
  redirect("/login");
}

export async function logout() {
  return logoutUser();
}
