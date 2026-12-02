import { formatDate } from "@/lib/format/format-date";
import type { SubscriptionStatus } from "@/types/billing";
import type { MessageDescriptor } from "@/types/i18n";

export function describeRenewal(status: SubscriptionStatus, timeZone?: string): MessageDescriptor {
  if (!status.is_paid) {
    return { key: "app.renewal.free" };
  }
  const date = formatDate(status.current_period_end, "", timeZone);
  if (status.cancel_at_period_end) {
    return date
      ? { key: "app.renewal.cancelledOn", params: { date } }
      : { key: "app.renewal.cancelledEnd" };
  }
  return date ? { key: "app.renewal.date", params: { date } } : { key: "app.renewal.active" };
}