import type { MessageKey, UserMessage } from "@/types/i18n";

const LABELS: Record<string, MessageKey> = {
  completed: "app.settings.paymentStatus.paid",
  failed: "app.settings.paymentStatus.failed",
  underpaid: "app.settings.paymentStatus.underpaid",
  refunded: "app.settings.paymentStatus.refunded",
  pending: "app.settings.paymentStatus.pending",
};

export function describePaymentStatus(status: string): UserMessage {
  return LABELS[status] ?? status;
}