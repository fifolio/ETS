import { useTranslate } from "~hooks/use-translate"

export default function Popup() {
  const t = useTranslate()
  return (
    <div style={{ width: 280, padding: 16 }}>
      <h1>{t("ext.popup.title")}</h1>
      <p>{t("ext.popup.comingSoon")}</p>
    </div>
  )
}