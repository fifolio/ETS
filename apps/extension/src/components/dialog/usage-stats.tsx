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

  const tiles = buildTiles(summary)
  const legendTile = tiles.find((tile) => tile.legendKey && tile.unitKey)
  const renews = summary?.renewsAt ? formatRenewalDate(summary.renewsAt, language) : ""

  return (
    <section className="ets-section">
      {summary && (
        <p className="ets-hint">
          <span>{t("ext.stats.allowance", { count: summary.creditsAllowance })}</span>
          {renews && <span className="ets-hint__renewal">{t("ext.stats.renews", { date: renews })}</span>}
        </p>
      )}
      <h3 className="ets-section__title">{t("ext.stats.title")}</h3>
      <div className="ets-stats">
        {tiles.map((tile) => (
          <StatTile key={tile.id} {...tile} />
        ))}
      </div>
      {legendTile?.legendKey && legendTile.unitKey && (
        <p className="ets-legend">{t(legendTile.legendKey, { unit: t(legendTile.unitKey) })}</p>
      )}
    </section>
  )
}