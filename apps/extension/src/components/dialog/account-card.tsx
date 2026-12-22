import { PLAN_KEYS } from "~constants/plans"
import { useTranslate } from "~hooks/use-translate"
import { useAuthStore } from "~stores/auth/auth-store"
import { useSummaryStore } from "~stores/summary/summary-store"

export function AccountCard() {
  const t = useTranslate()
  const email = useAuthStore((state) => state.email)
  const summary = useSummaryStore((state) => state.summary)
  const planKey = summary ? PLAN_KEYS[summary.plan] : undefined

  return (
    <div className="ets-account">
      <span className="ets-avatar" aria-hidden="true">
        {(email || "?").charAt(0)}
      </span>
      <div className="ets-account__text">
        <span className="ets-account__email">{email}</span>
        {summary && (
          <span className="ets-badges">
            {planKey && <span className="ets-badge">{t(planKey)}</span>}
            <span className="ets-badge" data-tone={summary.verified ? "good" : "warn"}>
              {t(summary.verified ? "ext.account.verified" : "ext.account.notVerified")}
            </span>
          </span>
        )}
      </div>
    </div>
  )
}