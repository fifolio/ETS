import { HELP_PATH } from "~constants/web-paths"
import { useTranslate } from "~hooks/use-translate"
import { openWebPage } from "~lib/web/open-web-page"

export function HelpLink() {
  const t = useTranslate()
  return (
    <button type="button" className="ets-link ets-link--center" onClick={() => openWebPage(HELP_PATH)}>
      {t("ext.dialog.helpCenter")}
    </button>
  )
}