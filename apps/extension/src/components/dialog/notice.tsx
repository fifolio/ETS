import { useTranslate } from "~hooks/use-translate"
import type { MessageKey } from "~types/i18n"

interface Props {
  messageKey: MessageKey
  actionKey: MessageKey
  url: string
}

export function Notice({ messageKey, actionKey, url }: Props) {
  const t = useTranslate()
  return (
    <div className="ets-alert ets-alert--warn" role="status">
      <span>{t(messageKey)}</span>{" "}
      <button type="button" className="ets-link" onClick={() => window.open(url, "_blank", "noopener")}>
        {t(actionKey)}
      </button>
    </div>
  )
}