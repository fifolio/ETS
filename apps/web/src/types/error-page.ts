import type { MessageKey } from "@/types/i18n";

export interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export interface ErrorMessageProps {
  titleKey: MessageKey;
  messageKey: MessageKey;
  reference?: string;
  onRetry?: () => void;
}