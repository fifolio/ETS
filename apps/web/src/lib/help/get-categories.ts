import type { HelpOption, HelpOptions } from "@/types/help";

export function getCategories(options: HelpOptions, type: string): HelpOption[] {
  return options.types.find((item) => item.value === type)?.categories ?? [];
}