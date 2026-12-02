import { useTranslation } from "@/hooks/use-translation";
import { describeCreditKind } from "@/lib/billing/describe-credit-kind";
import { formatCreditChange } from "@/lib/billing/format-credit-change";
import { formatDateTime } from "@/lib/format/format-date-time";
import type { CreditHistoryTableProps } from "@/types/billing";

import { LocalizedText } from "../i18n/localized-text";

export function CreditHistoryTable({ entries }: CreditHistoryTableProps) {
  const { t } = useTranslation();
  return (
    <table>
      <thead>
        <tr>
          <th>{t("app.settings.creditHistory.date")}</th>
          <th>{t("app.settings.creditHistory.change")}</th>
          <th>{t("app.settings.creditHistory.type")}</th>
          <th>{t("app.settings.creditHistory.details")}</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry, index) => (
          <tr key={`${entry.created_at}-${index}`}>
            <td>{formatDateTime(entry.created_at) ?? ""}</td>
            <td>{formatCreditChange(entry.amount)}</td>
            <td><LocalizedText message={describeCreditKind(entry.kind)} /></td>
            <td>{entry.reason}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}