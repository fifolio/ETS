export type NotificationImportance = "info" | "success" | "warning";

export type NotificationIconKey = "payment" | "credits" | "plan" | "evaluate" | "account" | "support" | "info";

export type AccountEvent = "email_verified" | "password_changed";

export interface NotificationItem {
  id: string;
  kind: string;
  message: string;
  importance: NotificationImportance;
  is_read: boolean;
  created_at: string | null;
}

export interface NotificationPage {
  items: NotificationItem[];
  next_cursor: string | null;
}

export interface ScrollMetrics {
  scrollTop: number;
  clientHeight: number;
  scrollHeight: number;
}

export interface NotificationRowProps {
  item: NotificationItem;
  nowMs: number;
}

export interface NotificationIconProps {
  kind: string;
}