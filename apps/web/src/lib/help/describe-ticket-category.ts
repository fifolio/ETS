import type { HelpOptions } from "@/types/help";

export function describeTicketCategory(options: HelpOptions | null, type: string, category: string): string {
  const found = options?.types.find((item) => item.value === type)?.categories.find((item) => item.value === category);
  return found?.label ?? category;
}