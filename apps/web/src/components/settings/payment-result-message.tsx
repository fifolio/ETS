import { describePaymentResult } from "@/lib/billing/describe-payment-result";
import { LocalizedText } from "@/components/i18n/localized-text";
import type { PaymentResultMessageProps } from "@/types/billing";

export function PaymentResultMessage({ state }: PaymentResultMessageProps) {
  const message = describePaymentResult(state);
  if (!message) {
    return null;
  }
  return <p role={state === "problem" ? "alert" : "status"}><LocalizedText message={message} /></p>;
}