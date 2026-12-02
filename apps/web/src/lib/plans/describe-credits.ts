import type { MessageDescriptor } from "@/types/i18n";

export function describeCredits(monthly: number): MessageDescriptor {
  return { key: "app.plan.monthlyCredits", params: { count: monthly } };
}