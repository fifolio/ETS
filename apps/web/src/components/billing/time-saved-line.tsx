"use client";

import { useTimeSavedConfig } from "@/hooks/use-time-saved-config";
import { describeTimeSaved } from "@/lib/time-saved/describe-time-saved";
import { useTranslation } from "@/hooks/use-translation";
import type { TimeSavedLineProps } from "@/types/time-saved";
import { LocalizedText } from "@/components/i18n/localized-text";

export function TimeSavedLine({ credits, perMonth = false, pastTense = false }: TimeSavedLineProps) {
  const { t } = useTranslation();
  const config = useTimeSavedConfig();

  if (!config) {
    return null;
  }
  return <span><LocalizedText message={describeTimeSaved(credits, config, perMonth, t, pastTense)} /></span>;
}