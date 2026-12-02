import type { MessageKey } from "@/types/i18n";
import type { PaymentResultState } from "@/types/billing";

export function describePaymentResult(state: PaymentResultState): MessageKey | null {
  switch (state) {
    case "waiting":
      return "app.settings.paymentResult.waiting";
    case "done":
      return "app.settings.paymentResult.done";
    case "problem":
      return "app.settings.paymentResult.problem";
    case "slow":
      return "app.settings.paymentResult.slow";
    default:
      return null;
  }
}