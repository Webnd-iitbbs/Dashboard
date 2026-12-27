export const DOMAIN_OPTIONS = [
  { value: "DEV", label: "Dev" },
  { value: "DESIGN", label: "Design" },
];

export function formatDomain(domain) {
  if (domain === "DEV") return "Dev";
  if (domain === "DESIGN") return "Design";
  return "Not set";
}

export function parseDomain(value) {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toUpperCase();
  if (normalized === "DEV") return "DEV";
  if (normalized === "DESIGN") return "DESIGN";
  return null;
}
