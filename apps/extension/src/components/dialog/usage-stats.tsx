import { useTranslate } from "~hooks/use-translate"
import { buildTiles } from "~lib/summary/build-tiles"
import { formatRenewalDate } from "~lib/summary/format-renewal-date"
import { useLocaleStore } from "~stores/locale/locale-store"
import { useSummaryStore } from "~stores/summary/summary-store"

import { StatTile } from "./stat-tile"

export function UsageStats() {
  const t = useTranslate()
  const language = useLocaleStore((state) => state.language)
  const status = useSummaryStore((state) => state.status)
  const summary = useSummaryStore((state) => state.summary)
  const load = useSummaryStore((state) => state.load)

  if (summary && !summary.verified) return null // the notice above says what to do
  if (status === "failed" && !summary) {
    return (
      <div className="ets-alert" role="alert">
        <span>{t("ext.stats.unavailable")}</span>{" "}
        <button type="button" className="ets-link" onClick={() => void load()}>
          {t("ext.stats.retry")}
        </button>
      </div>
    )
  }

  const renews = summary?.renewsAt ? formatRenewalDate(summary.renewsAt, language) : ""

  return (
    <section className="ets-section">
      <h3 className="ets-section__title">{t("ext.stats.title")}</h3>
      <div className="ets-stats">
        {buildTiles(summary).map((tile) => (
          <StatTile key={tile.id} {...tile} />
        ))}
      </div>
      {summary && (
        <p className="ets-hint">
          {t("ext.stats.allowance", { count: summary.creditsAllowance })}
          {renews && ` · ${t("ext.stats.renews", { date: renews })}`}
        </p>
      )}
    </section>
  )
}