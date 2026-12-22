import { useTranslate } from "~hooks/use-translate"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import type { PreferenceControlProps } from "~types/dialog"

export function ModeSwitch({ disabled, onSave }: PreferenceControlProps) {
  const t = useTranslate()
  const autoEvaluate = usePreferencesStore((state) => state.autoEvaluate)

  return (
    <div className="ets-row">
      <div className="ets-row__text">
        <strong id="ets-mode-label">{t("ext.prefs.autoEvaluate")}</strong>
        <span className="ets-hint">{t("ext.prefs.autoEvaluateHint")}</span>
      </div>
      <button
        type="button"
        role="switch"
        className="ets-switch"
        aria-checked={autoEvaluate}
        aria-labelledby="ets-mode-label"
        disabled={disabled}
        onClick={() => onSave({ autoEvaluate: !autoEvaluate })}
      />
    </div>
  )
}