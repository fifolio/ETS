import type { MessageKey, UserMessage } from "@/types/i18n";

const LABELS: Record<string, MessageKey> = {
  plan_nextmove: "app.settings.paymentProduct.nextMove",
  plan_urgent: "app.settings.paymentProduct.urgent",
  topup: "app.settings.paymentProduct.topUp",
};

export function describePaymentProduct(sku: string): UserMessage {
  return LABELS[sku] ?? sku;
}