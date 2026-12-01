// Date conversions between the site's strings and Payload's date fields.
// KCU is in East Africa Time (UTC+3, no daylight saving).

const EAT_OFFSET_MS = 3 * 60 * 60 * 1000;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-11-14" -> midday UTC that day, so the date is the same in every timezone near Uganda. */
export const toDateValue = (iso: string) => `${iso}T12:00:00.000Z`;

/** Payload date value -> "YYYY-MM-DD" (the calendar day in Kampala). */
export const fromDateValue = (value: string | null | undefined) =>
  value ? new Date(new Date(value).getTime() + EAT_OFFSET_MS).toISOString().slice(0, 10) : "";

/** "31-Jul-2026 5:00pm" (Kampala time) -> Date */
export function parseDeadline(text: string) {
  const m = text.match(/(\d{1,2})-([A-Za-z]{3})-(\d{4})(?:\s+(\d{1,2}):(\d{2})\s*(am|pm))?/i);
  if (!m) throw new Error(`Unrecognised deadline: ${text}`);
  const [, day, mon, year, h = "11", min = "59", ampm = "pm"] = m;
  const month = MONTHS.findIndex((x) => x.toLowerCase() === mon.toLowerCase());
  let hour = Number(h) % 12;
  if (ampm.toLowerCase() === "pm") hour += 12;
  return new Date(Date.UTC(Number(year), month, Number(day), hour, Number(min)) - EAT_OFFSET_MS);
}

/** Date -> "31-Jul-2026 5:00pm" in Kampala time. */
export function formatDeadline(value: string | null | undefined) {
  if (!value) return "";
  const d = new Date(new Date(value).getTime() + EAT_OFFSET_MS);
  const h = d.getUTCHours();
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${d.getUTCDate()}-${MONTHS[d.getUTCMonth()]}-${d.getUTCFullYear()} ${hour12}:${String(d.getUTCMinutes()).padStart(2, "0")}${h < 12 ? "am" : "pm"}`;
}

/** Payload date value -> "September 2026" */
export function formatMonth(value: string | null | undefined) {
  if (!value) return "";
  const d = new Date(new Date(value).getTime() + EAT_OFFSET_MS);
  return `${d.toLocaleString("en-GB", { month: "long", timeZone: "UTC" })} ${d.getUTCFullYear()}`;
}
