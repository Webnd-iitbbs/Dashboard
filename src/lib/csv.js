import { parseDomain } from "@/lib/domain";

export const MAX_CSV_BYTES = 200 * 1024;
export const MAX_CSV_ROWS = 200;
export const MEMBERS_CSV_TEMPLATE = "name,email,password,domain\n";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Parse RFC-4180 CSV text supporting quoted fields, quoted commas,
 * escaped double quotes (`""`), and CRLF/LF line endings.
 */
export function parseCsvRecords(rawText) {
  if (typeof rawText !== "string") {
    throw new Error("CSV content must be a string.");
  }

  const text = rawText.replace(/^\uFEFF/, "");
  const records = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  let fieldStarted = false;
  let rowLine = 1;
  let currentLine = 1;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        if (ch === "\n") currentLine += 1;
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      if (fieldStarted && field.length > 0) {
        throw new Error(`Unexpected quote at line ${currentLine}.`);
      }
      inQuotes = true;
      fieldStarted = true;
      continue;
    }

    if (ch === ",") {
      row.push(field);
      field = "";
      fieldStarted = false;
      continue;
    }

    if (ch === "\r" || ch === "\n") {
      if (ch === "\r" && text[i + 1] === "\n") {
        i += 1;
      }
      row.push(field);
      const isBlankRow = row.length === 1 && row[0].trim() === "";
      if (!isBlankRow) {
        records.push({ line: rowLine, fields: row });
      }
      row = [];
      field = "";
      fieldStarted = false;
      currentLine += 1;
      rowLine = currentLine;
      continue;
    }

    field += ch;
    fieldStarted = true;
  }

  if (inQuotes) {
    throw new Error("CSV contains an unclosed quoted value.");
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    const isBlankRow = row.length === 1 && row[0].trim() === "";
    if (!isBlankRow) {
      records.push({ line: rowLine, fields: row });
    }
  }

  return records;
}

export function getUtf8ByteLength(str) {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(str).length;
  }
  return Buffer.byteLength(str, "utf8");
}

export function validateMemberInput({ name, email, password, domain }) {
  if (typeof name !== "string" || !name.trim()) {
    return { valid: false, reason: "Name is required" };
  }
  const cleanName = name.trim();
  if (cleanName.length > 100) {
    return { valid: false, reason: "Name cannot exceed 100 characters" };
  }

  if (typeof email !== "string" || !email.trim()) {
    return { valid: false, reason: "Email is required" };
  }
  const cleanEmail = email.trim().toLowerCase();
  if (cleanEmail.length > 254 || !EMAIL_REGEX.test(cleanEmail)) {
    return { valid: false, reason: "Invalid email address" };
  }
  if (!cleanEmail.endsWith("@iitbbs.ac.in")) {
    return { valid: false, reason: "Email must end with @iitbbs.ac.in" };
  }

  if (typeof password !== "string" || password.length < 8) {
    return {
      valid: false,
      reason: "Password must be at least 8 characters long",
    };
  }

  const parsedDomain = parseDomain(domain);
  if (!parsedDomain) {
    return {
      valid: false,
      reason: "Domain must be Dev or Design",
    };
  }

  return {
    valid: true,
    name: cleanName,
    email: cleanEmail,
    password,
    domain: parsedDomain,
  };
}

export function parseMembersCsv(csvText) {
  if (typeof csvText !== "string" || !csvText.trim()) {
    throw new Error("CSV file is empty.");
  }

  if (getUtf8ByteLength(csvText) > MAX_CSV_BYTES) {
    throw new Error("CSV file exceeds the 200 KB limit.");
  }

  const records = parseCsvRecords(csvText);
  if (records.length === 0) {
    throw new Error("CSV file is empty.");
  }

  const headerFields = records[0].fields.map((h) => h.trim().toLowerCase());
  if (
    headerFields.length !== 4 ||
    headerFields[0] !== "name" ||
    headerFields[1] !== "email" ||
    headerFields[2] !== "password" ||
    headerFields[3] !== "domain"
  ) {
    throw new Error(
      "CSV header row must be exactly: name,email,password,domain"
    );
  }

  const dataRecords = records.slice(1);
  if (dataRecords.length === 0) {
    throw new Error("CSV file has no member rows.");
  }
  if (dataRecords.length > MAX_CSV_ROWS) {
    throw new Error(`CSV file exceeds the ${MAX_CSV_ROWS} row limit.`);
  }

  return dataRecords.map((record) => ({
    row: record.line,
    fields: record.fields,
  }));
}
