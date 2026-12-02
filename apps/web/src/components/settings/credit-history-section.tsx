"use client";

import { useCreditHistory } from "@/hooks/use-credit-history";
import { useTranslation } from "@/hooks/use-translation";
import { describePage } from "@/lib/billing/describe-page";

import { LocalizedText } from "../i18n/localized-text";
import { CreditHistoryFilters } from "./credit-history-filters";
import { CreditHistoryTable } from "./credit-history-table";
import { Pager } from "./pager";

export function CreditHistorySection() {
  const { t } = useTranslation();
  const { data, error, filters, setPage, changeFilters } = useCreditHistory();
  const summary = data ? describePage(data.page, data.total_pages, data.total) : null;

  return (
    <section>
      <h2>{t("app.settings.creditHistory.title")}</h2>
      <CreditHistoryFilters filters={filters} onChange={changeFilters} />
      {error && <p role="alert"><LocalizedText message={error} /></p>}
      {!data && !error && <p>{t("common.loading")}</p>}
      {data && data.items.length === 0 && <p>{t("app.settings.creditHistory.empty")}</p>}
      {data && data.items.length > 0 && <CreditHistoryTable entries={data.items} />}
      {data && data.total > 0 && (
        <>
          {summary && <p><LocalizedText message={summary} /></p>}
          <Pager page={data.page} totalPages={data.total_pages} onPage={setPage} />
        </>
      )}
    </section>
  );
}