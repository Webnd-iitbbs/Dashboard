import { unstable_rethrow } from "next/navigation";

/**
 * Expected application error whose message is safe to display to users.
 */
export class AppError extends Error {
  constructor(message) {
    super(message);
    this.name = "AppError";
  }
}

/**
 * Executes a server action callback and normalizes the result to
 * `{ ok: true, data? }` or `{ ok: false, error }`.
 */
export async function handleAction(
  fn,
  fallbackMessage = "Something went wrong. Please try again."
) {
  try {
    const data = await fn();
    return data === undefined ? { ok: true } : { ok: true, data };
  } catch (err) {
    unstable_rethrow(err);
    if (err instanceof AppError) {
      return { ok: false, error: err.message };
    }
    console.error("Unexpected server action error:", err);
    return { ok: false, error: fallbackMessage };
  }
}
