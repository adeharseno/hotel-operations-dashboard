import { format, isValid, parseISO } from "date-fns";

export function formatDate(
  value: Date | string,
  formatPattern = "MMM d, yyyy, h:mm a",
) {
  const date = typeof value === "string" ? parseISO(value) : value;
  return isValid(date) ? format(date, formatPattern) : "—";
}
