import { THEME_OPTIONS } from "~constants/themes"
import { useTranslate } from "~hooks/use-translate"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import type { PreferenceControlProps } from "~types/dialog"

export function ThemeToggle({ disabled, onSave }: PreferenceControlProps) {
  const t = useTranslate()
  const theme = usePreferencesStore((state) => state.theme)

  return (
    <div className="ets-field">
      <span id="ets-theme-label">{t("ext.prefs.theme")}</span>
      <div className="ets-segmented" role="group" aria-labelledby="ets-theme-label">
        {THEME_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className="ets-segmented__item"
            aria-pressed={theme === option.value}
            disabled={disabled}
            onClick={() => theme !== option.value && onSave({ theme: option.value })}>
            {t(option.key)}
          </button>
        ))}
      </div>
    </div>
  )
}