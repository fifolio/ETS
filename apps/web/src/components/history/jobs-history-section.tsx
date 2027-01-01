"use client";

import { useState } from "react";

import { LocalizedText } from "@/components/i18n/localized-text";
import { Pager } from "@/components/settings/pager";
import { useJobsHistory } from "@/hooks/use-jobs-history";
import { useTranslation } from "@/hooks/use-translation";
import { describePage } from "@/lib/billing/describe-page";

import { JobDetail } from "./job-detail";
import { JobFilters } from "./job-filters";
import { JobsTableGuide } from "./jobs-table-guide";
import { JobsTable } from "./jobs-table";

export function JobsHistorySection() {
    const { t } = useTranslation();
    const { data, items, error, filters, setPage, changeFilters, remember } = useJobsHistory();
    const [openId, setOpenId] = useState<string | null>(null);
    const summary = data ? describePage(data.page, data.total_pages, data.total) : null;

    if (openId) {
        return <JobDetail id={openId} onBack={() => setOpenId(null)} onMarked={remember} />;
    }

    return (
        <section>
            <JobFilters filters={filters} onChange={changeFilters} />
            {error && <p role="alert"><LocalizedText message={error} /></p>}
            {!data && !error && <p>{t("common.loading")}</p>}
            {items && items.length === 0 && <p>{t("app.history.empty")}</p>}
            {items && items.length > 0 && <JobsTable entries={items} onView={setOpenId} />}
            {data && data.total > 0 && (
                <>
                    {summary && <p><LocalizedText message={summary} /></p>}
                    <Pager page={data.page} totalPages={data.total_pages} onPage={setPage} />
                </>
            )}
            {items && items.length > 0 && <JobsTableGuide />}
        </section>
    );
}
