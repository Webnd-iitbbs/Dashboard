import "server-only";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET must be set and at least 32 characters long."
    );
  }
  return secret;
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};

export async function getSession() {
  const cookieStore = await cookies();

  return getIronSession(cookieStore, {
    password: getSessionSecret(),
    cookieName: "member-session",
    cookieOptions: sessionCookieOptions,
  });
}