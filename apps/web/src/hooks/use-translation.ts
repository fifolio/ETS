import { useContext } from "react";

import { I18nContext } from "@/contexts/i18n/i18n-context";
import type { I18nContextValue } from "@/types/i18n";

export function useTranslation(): I18nContextValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useTranslation must be used inside the I18nProvider");
  }
  return value;
}