"use client";

import { useTranslation } from "@/hooks/use-translation";

/** For visitors. Logged-in users change their language in Settings, so it is saved on their account. */
export function LanguageSwitcher() {
  const { language, languages, setLanguage, t } = useTranslation();

  if (languages.length < 2) {
    return null;
  }
  return (
    <label>
      {t("language.label")}{" "}
      <select value={language} onChange={(event) => void setLanguage(event.target.value)}>
        {languages.map((option) => (
          <option key={option.code} value={option.code}>
            {option.nativeName}
          </option>
        ))}
      </select>
    </label>
  );
}