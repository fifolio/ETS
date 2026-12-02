"use client";

import { usePaymentHistory } from "@/hooks/use-payment-history";
import { useTranslation } from "@/hooks/use-translation";
import { describePage } from "@/lib/billing/describe-page";

import { LocalizedText } from "../i18n/localized-text";
import { Pager } from "./pager";
import { PaymentHistoryFilters } from "./payment-history-filters";
import { PaymentHistoryTable } from "./payment-history-table";

export function PaymentHistorySection() {
  const { t } = useTranslation();
  const { data, error, filters, setPage, changeFilters } = usePaymentHistory();
  const summary = data ? describePage(data.page, data.total_pages, data.total) : null;

  return (
    <section>
      <h2>{t("app.settings.paymentHistory.title")}</h2>
      <PaymentHistoryFilters filters={filters} onChange={changeFilters} />
      {error && <p role="alert"><LocalizedText message={error} /></p>}
      {!data && !error && <p>{t("common.loading")}</p>}
      {data && data.items.length === 0 && <p>{t("app.settings.paymentHistory.empty")}</p>}
      {data && data.items.length > 0 && <PaymentHistoryTable entries={data.items} />}
      {data && data.total > 0 && (
        <>
          {summary && <p><LocalizedText message={summary} /></p>}
          <Pager page={data.page} totalPages={data.total_pages} onPage={setPage} />
        </>
      )}
    </section>
  );
}