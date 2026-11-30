import type { NotificationItem } from "@/types/notifications";

export interface NotificationsState {
  unread: number;
  items: NotificationItem[];
  nextCursor: string | null;
  loading: boolean;
  loadingMore: boolean;
  error: string;
}

export interface NotificationsActions {
  refreshUnread: () => Promise<void>;
  openPopup: () => Promise<void>;
  loadMore: () => Promise<void>;
  reset: () => void;
}

export type NotificationsStore = NotificationsState & NotificationsActions;