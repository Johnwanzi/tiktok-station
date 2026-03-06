/**
 * Format a date string or Date object to a human-readable date.
 * Example: formatDate("2026-03-06T10:00:00Z") => "March 6, 2026"
 */
export function formatDate(
  date: string | Date,
  locale = "en-US",
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  }
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, options).format(d);
}

/**
 * Format a date to a short form.
 * Example: "Mar 6, 2026"
 */
export function formatDateShort(date: string | Date, locale = "en-US"): string {
  return formatDate(date, locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
