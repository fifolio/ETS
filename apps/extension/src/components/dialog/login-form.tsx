import type { FormEvent } from "react"

import { WEB_URL } from "~constants/env"
import { useTranslate } from "~hooks/use-translate"
import { AUTH_ERROR_KEYS } from "~lib/auth/auth-error-keys"
import { useAuthStore } from "~stores/auth/auth-store"

export function LoginForm() {
  const t = useTranslate()
  const busy = useAuthStore((state) => state.busy)
  const error = useAuthStore((state) => state.error)
  const login = useAuthStore((state) => state.login)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    void login(String(data.get("email")), String(data.get("password")))
  }

  return (
    <form className="ets-panel" onSubmit={handleSubmit}>
      <p className="ets-alert ets-alert--warn">{t("ext.login.subtitle")}</p>
      <label className="ets-field">
        {t("ext.login.email")}
        <input className="ets-input" name="email" type="email" required autoFocus autoComplete="email" />
      </label>
      <label className="ets-field">
        {t("ext.login.password")}
        <input className="ets-input" name="password" type="password" required autoComplete="current-password" />
      </label>
      {error && (
        <p className="ets-alert" role="alert">
          {t(AUTH_ERROR_KEYS[error])}
        </p>
      )}
      <button type="submit" className="ets-btn ets-btn--primary ets-btn--block" disabled={busy}>
        {busy ? t("ext.login.submitting") : t("ext.login.submit")}
      </button>
      <div className="ets-login-signup">
        <p className="ets-panel__text">{t("ext.login.noAccount")}</p>
        <button
          type="button"
          className="ets-btn ets-btn--block"
          onClick={() => window.open(new URL("/signup", WEB_URL).toString(), "_blank", "noopener")}>
          {t("ext.login.openWebsite")}
        </button>
      </div>
    </form>
  )
}