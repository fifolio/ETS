import type { ExtensionPreferences } from "~types/preferences"
import type { MessageKey } from "~types/i18n"

export const THEME_OPTIONS: { value: ExtensionPreferences["theme"]; key: MessageKey }[] = [
  { value: "light", key: "ext.prefs.themeLight" },
  { value: "dark", key: "ext.prefs.themeDark" }
]