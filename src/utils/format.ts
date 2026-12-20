/** "2023-01" → "Jan 2023" */
export function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return value;
  return new Date(year, month - 1).toLocaleString("en-US", { month: "short", year: "numeric" });
}

/** Shows a link without "https://" and "www." */
export const displayUrl = (url: string) => url.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, "");

/** Links typed as "github.com/jane" need a protocol to work as an href */
export const toHref = (url: string) => (/^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`);

/**
 * Splits a description into bullet points: one per line, with any "-", "*" or "•"
 * the user typed removed. A single line stays a paragraph.
 */
export function toBullets(text: string) {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-*•]\s*/, "").trim())
    .filter(Boolean);
}

