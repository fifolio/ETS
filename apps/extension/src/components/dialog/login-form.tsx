import type { FormEvent } from "react"

import { FORGOT_PASSWORD_PATH, SIGNUP_PATH } from "~constants/web-paths"
import { useTranslate } from "~hooks/use-translate"
import { AUTH_ERROR_KEYS } from "~lib/auth/auth-error-keys"
import { openWebPage } from "~lib/web/open-web-page"
import { useAuthStore } from "~stores/auth/auth-store"
import { usePreferencesStore } from "~stores/preferences/preferences-store"

import { HelpLink } from "./help-link"
import { LanguageSelect } from "./language-select"

export function LoginForm() {
  const t = useTranslate()
  const busy = useAuthStore((state) => state.busy)
  const error = useAuthStore((state) => state.error)
  const login = useAuthStore((state) => state.login)
  const setLanguageLocally = usePreferencesStore((state) => state.setLanguageLocally)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    void login(String(data.get("email")), String(data.get("password")))
  }

  return (
    <form className="ets-panel" onSubmit={handleSubmit}>
      {/* <p className="ets-alert ets-alert--warn">{t("ext.login.subtitle")}</p> */}
      <LanguageSelect disabled={busy} onChange={setLanguageLocally} />
      <label className="ets-field">
        {t("ext.login.email")}
        <input className="ets-input" name="email" type="email" required autoFocus autoComplete="email" />
      </label>
      <label className="ets-field">
        {t("ext.login.password")}
        <input className="ets-input" name="password" type="password" required autoComplete="current-password" />
      </label>
      <button type="button" className="ets-link ets-link--start" onClick={() => openWebPage(FORGOT_PASSWORD_PATH)}>
        {t("ext.login.forgotPassword")}
      </button>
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
        <button type="button" className="ets-btn ets-btn--block" onClick={() => openWebPage(SIGNUP_PATH)}>
          {t("ext.login.openWebsite")}
        </button>
      </div>
      <HelpLink />
    </form>
  )
}