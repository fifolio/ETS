import type { NotificationIconKey } from "@/types/notifications";

/** One character per icon group, until real icons replace them (see notification-icon.tsx). */
export const ICON_PLACEHOLDERS: Record<NotificationIconKey, string> = {
  payment: "$",
  credits: "C",
  plan: "P",
  evaluate: "E",
  account: "A",
  support: "?",
  info: "i",
};