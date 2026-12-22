import darkIcon from "data-base64:../../../assets/ets-icon-dark.svg"
import lightIcon from "data-base64:../../../assets/ets-icon-light.svg"

import { OPEN_DIALOG_EVENT } from "~constants/page-events"
import { announce } from "~lib/events/announce"
import { useTranslate } from "~hooks/use-translate"
import { usePreferencesStore } from "~stores/preferences/preferences-store"

/** The ETS logo. A light runs around its border while `busy`. */
export function InitCircle({ busy }: { busy: boolean }) {
  const t = useTranslate()
  const theme = usePreferencesStore((state) => state.theme)
  return (
    <button
      type="button"
      className="ets-init"
      data-busy={busy}
      aria-label={t("ext.init.openDialog")}
      onClick={() => announce(OPEN_DIALOG_EVENT)}>
      <span className="ets-init__light" />
      <span className="ets-init__face">
        <img src={theme === "dark" ? darkIcon : lightIcon} alt="" />
      </span>
    </button>
  )
}