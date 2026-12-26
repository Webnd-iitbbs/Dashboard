export const IST_TIME_ZONE = "Asia/Kolkata";

const LOCAL_DATETIME_RE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?$/;
const DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Parse a date/datetime value treating naive datetime-local strings as IST (+05:30).
 */
export function parseIstDateTime(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  let normalized = trimmed;
  let expectedDateParts = null;
  if (LOCAL_DATETIME_RE.test(trimmed)) {
    const withSeconds =
      trimmed.length === 16 ? `${trimmed}:00` : trimmed;
    normalized = `${withSeconds}+05:30`;
    expectedDateParts = trimmed.slice(0, 10);
  } else if (DATE_ONLY_RE.test(trimmed)) {
    normalized = `${trimmed}T23:59:59+05:30`;
    expectedDateParts = trimmed;
  }

  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  if (expectedDateParts) {
    const formattedIstDate = new Intl.DateTimeFormat("en-CA", {
      timeZone: IST_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(parsed);
    if (formattedIstDate !== expectedDateParts) {
      return null;
    }
  }

  return parsed;
}

/**
 * Format a date/ISO string consistently in IST (e.g. "27 Dec 2026").
 */
export function formatDateIST(value, options = {}) {
  if (!value) return "-";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "-";

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST_TIME_ZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
    ...options,
  }).format(date);
}

/**
 * Format a date and time consistently in IST (e.g. "27 Dec 2026, 06:30 pm IST").
 */
export function formatDateTimeIST(value) {
  if (!value) return "-";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "-";

  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: IST_TIME_ZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  return `${formatted} IST`;
}

function getIstDayStartMs(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: IST_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;

  return new Date(`${year}-${month}-${day}T00:00:00+05:30`).getTime();
}

/**
 * Whole IST calendar days remaining until deadline (negative if past).
 */
export function getIstDaysLeft(deadline) {
  if (!deadline) return 0;
  const due = deadline instanceof Date ? deadline : new Date(deadline);
  if (Number.isNaN(due.getTime())) return 0;

  const todayStart = getIstDayStartMs(new Date());
  const dueStart = getIstDayStartMs(due);

  return Math.round((dueStart - todayStart) / (1000 * 60 * 60 * 24));
}
