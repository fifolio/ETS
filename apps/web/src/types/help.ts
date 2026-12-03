export interface HelpOption {
  value: string;
  label: string;
  label_key?: MessageKey | null;
}

export interface HelpTypeOption extends HelpOption {
  categories: HelpOption[];
}

export interface HelpLimits {
  subject_min: number;
  subject_max: number;
  message_min: number;
  message_max: number;
  screenshot_max_bytes: number;
  screenshot_types: string[];
}

export interface HelpOptions {
  types: HelpTypeOption[];
  urgencies: HelpOption[];
  limits: HelpLimits;
}

export interface TicketReceipt {
  reference: string;
  status: string;
  email: string;
}

export interface TicketItem {
  reference: string;
  help_type: string;
  category: string;
  urgency: string;
  subject: string;
  message: string;
  status: string;
  reply: string | null;
  screenshot_name: string | null;
  created_at: string | null;
}

export interface TicketFormValues {
  type: string;
  category: string;
  urgency: string;
  subject: string;
  message: string;
  contactEmail: string;
  website: string; // the hidden field: only bots fill it
}

export type TicketFormField = keyof TicketFormValues;

export interface ScreenshotInfo {
  name: string;
  type: string;
  size: number;
}

export interface FaqItem {
  question: MessageKey;
  answer: MessageKey;
}

export interface HelpSelectProps {
  label: MessageKey;
  value: string;
  options: HelpOption[];
  placeholder?: MessageKey;
  onChange: (value: string) => void;
}

export interface ScreenshotFieldProps {
  limits: HelpLimits;
  file: File | null;
  error: UserMessage;
  onPick: (file: File | null) => void;
}

export interface HoneypotFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export interface TicketFormProps {
  options: HelpOptions;
  onCreated: () => void;
}

export interface TicketReceiptViewProps {
  receipt: TicketReceipt;
  loggedIn: boolean;
  onAnother: () => void;
}

export interface MyTicketsSectionProps {
  options: HelpOptions | null;
  version: number;
}

export interface TicketCardProps {
  ticket: TicketItem;
  options: HelpOptions | null;
}
import type { MessageKey, UserMessage } from "@/types/i18n";
