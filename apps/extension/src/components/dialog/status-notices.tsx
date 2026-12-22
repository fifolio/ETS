import { DASHBOARD_URL, WEB_URL } from "~constants/env"
import { useTranslate } from "~hooks/use-translate"
import { useAuthStore } from "~stores/auth/auth-store"
import { useSummaryStore } from "~stores/summary/summary-store"

import { Notice } from "./notice"

export function StatusNotices() {
  const t = useTranslate()
  const registered = useAuthStore((state) => state.registered)
  const summary = useSummaryStore((state) => state.summary)

  return (
    <>
      {summary && !summary.verified && (
        <Notice messageKey="ext.status.notVerified" actionKey="ext.status.openWebsite" url={WEB_URL} />
      )}
      {!registered && summary?.verified !== false && (
        <p className="ets-alert ets-alert--warn" role="alert">
          {t("ext.account.notRegistered")}
        </p>
      )}
      {summary?.verified && !summary.hasCv && (
        <Notice messageKey="ext.status.noCv" actionKey="ext.status.uploadCv" url={DASHBOARD_URL} />
      )}
      {summary?.verified && summary.creditsTotal === 0 && (
        <Notice messageKey="ext.status.noCredits" actionKey="ext.status.getCredits" url={DASHBOARD_URL} />
      )}
    </>
  )
}