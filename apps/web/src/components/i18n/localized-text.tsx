"use client";

import { useTranslation } from "@/hooks/use-translation";
import { resolveUserMessage } from "@/lib/i18n/resolve-user-message";
import type { UserMessage } from "@/types/i18n";

interface LocalizedTextProps {
  message: UserMessage;
}

export function LocalizedText({ message }: LocalizedTextProps) {
  const { t } = useTranslation();
  return <>{resolveUserMessage(message, t)}</>;
}
