import type { MessageKey, UserMessage } from "@/types/i18n";

const LABELS: Record<string, MessageKey> = {
  subscription: "app.settings.creditKind.monthlyAllowance",
  promotional: "app.settings.creditKind.welcomeBonus",
  purchased: "app.settings.creditKind.purchased",
};

export function describeCreditKind(kind: string): UserMessage {
  return LABELS[kind] ?? kind;
}