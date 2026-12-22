import darkIcon from "data-base64:../../../assets/ets-icon-dark.svg"
import lightIcon from "data-base64:../../../assets/ets-icon-light.svg"

import { useTranslate } from "~hooks/use-translate"
import { useDialogStore } from "~stores/dialog/dialog-store"
import { usePreferencesStore } from "~stores/preferences/preferences-store"

export function DialogHeader() {
  const t = useTranslate()
  const theme = usePreferencesStore((state) => state.theme)
  const close = useDialogStore((state) => state.close)

  return (
    <header className="ets-dialog__header">
      <span className="ets-dialog__logo">
        <img src={theme === "dark" ? darkIcon : lightIcon} alt="" />
      </span>
      <h1 id="ets-dialog-title" className="ets-dialog__title">
        {t("ext.dialog.title")}
      </h1>
      <button type="button" className="ets-icon-btn" aria-label={t("ext.dialog.close")} onClick={close}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </header>
  )
}