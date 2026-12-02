import { useTranslation } from "@/hooks/use-translation";
import { describePaymentProduct } from "@/lib/billing/describe-payment-product";
import { describePaymentStatus } from "@/lib/billing/describe-payment-status";
import { formatPaymentAmount } from "@/lib/billing/format-payment-amount";
import { formatDateTime } from "@/lib/format/format-date-time";
import type { PaymentHistoryTableProps } from "@/types/billing";

import { LocalizedText } from "../i18n/localized-text";

export function PaymentHistoryTable({ entries }: PaymentHistoryTableProps) {
  const { t } = useTranslation();
  return (
    <table>
      <thead>
        <tr>
          <th>{t("app.settings.paymentHistory.date")}</th>
          <th>{t("app.settings.paymentHistory.what")}</th>
          <th>{t("app.settings.paymentHistory.amountUsd")}</th>
          <th>{t("app.settings.paymentHistory.credits")}</th>
          <th>{t("app.settings.paymentHistory.status")}</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry, index) => (
          <tr key={`${entry.paid_at}-${index}`}>
            <td>{formatDateTime(entry.paid_at) ?? ""}</td>
            <td><LocalizedText message={describePaymentProduct(entry.sku)} /></td>
            <td>{formatPaymentAmount(entry.amount_cents)}</td>
            <td>{entry.credits > 0 ? entry.credits : "-"}</td>
            <td><LocalizedText message={describePaymentStatus(entry.status)} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
