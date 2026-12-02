import { formatDate } from "@/lib/format/format-date";
import type { MessageDescriptor } from "@/types/i18n";

export function describeRenewsAt(renewsAt: string | null, timeZone?: string): MessageDescriptor | null {
  const date = formatDate(renewsAt, "", timeZone);
  return date ? { key: "app.credits.renewal", params: { date } } : null;
}