import { useSavePreference } from "~hooks/use-save-preference";
import { useTranslate } from "~hooks/use-translate";

import { LanguageSelect } from "./language-select";
import { ModeSwitch } from "./mode-switch";
import { ThemeToggle } from "./theme-toggle";

export function PreferencesSection() {
  const t = useTranslate();
  const { saving, failed, save } = useSavePreference();

  return (
    <section className="ets-section">
      <h3 className="ets-section__title">{t("ext.prefs.title")}</h3>
      <ModeSwitch disabled={saving} onSave={save} />
      {/* <LanguageSelect disabled={saving} onChange={(language) => save({ language })} /> */}
      <ThemeToggle disabled={saving} onSave={save} />
      {failed && (
        <p className="ets-alert" role="alert">
          {t("ext.prefs.saveFailed")}
        </p>
      )}
    </section>
  );
}
