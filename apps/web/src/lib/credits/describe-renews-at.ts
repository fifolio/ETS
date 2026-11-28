import { formatDate } from "@/lib/format/format-date";

export function describeRenewsAt(renewsAt: string | null, timeZone?: string): string {
  const date = formatDate(renewsAt, "", timeZone);
  return date ? `Your monthly credits renew on ${date}.` : "";
}