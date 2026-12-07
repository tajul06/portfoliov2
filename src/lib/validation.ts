export function parseIntOrDefault(
  raw: FormDataEntryValue | null,
  fallback = 0
): number {
  if (typeof raw !== "string" || raw.trim() === "") return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
}

export function parseOptionalInt(
  raw: FormDataEntryValue | null
): number | null {
  if (typeof raw !== "string" || raw.trim() === "") return null;
  const parsed = Number.parseInt(raw, 10);
  return Number.isNaN(parsed) ? null : parsed;
}

export function parseOptionalDate(
  raw: FormDataEntryValue | null
): Date | null {
  if (typeof raw !== "string" || raw.trim() === "") return null;
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid date: ${raw}`);
  }
  return parsed;
}

export function sanitizeHttpUrl(
  raw: FormDataEntryValue | null,
  allowRelative = true
): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (allowRelative && trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error("URL must use http or https");
    }
    return trimmed;
  } catch (err) {
    if (err instanceof Error && err.message === "URL must use http or https") {
      throw err;
    }
    throw new Error(`Invalid URL: ${trimmed}`);
  }
}
