import { LANGUAGE_NAMES } from "~constants/language-names"
import { useTranslate } from "~hooks/use-translate"
import { AVAILABLE_LANGUAGES } from "~lib/preferences/available-languages"
import { useLocaleStore } from "~stores/locale/locale-store"
import type { PreferenceControlProps } from "~types/dialog"
import type { LanguageCode } from "~types/i18n"

export function LanguageSelect({ disabled, onSave }: PreferenceControlProps) {
  const t = useTranslate()
  const language = useLocaleStore((state) => state.language)

  return (
    <label className="ets-field">
      {t("ext.prefs.language")}
      <select
        className="ets-input"
        value={language}
        disabled={disabled}
        onChange={(event) => onSave({ language: event.target.value as LanguageCode })}>
        {AVAILABLE_LANGUAGES.map((code) => (
          <option key={code} value={code}>
            {LANGUAGE_NAMES[code]}
          </option>
        ))}
      </select>
    </label>
  )
}