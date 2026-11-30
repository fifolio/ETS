import { create } from "zustand";

import { mergeNotifications } from "@/lib/notifications/merge-notifications";
import { getNotifications } from "@/services/notifications/get-notifications";
import { getUnreadCount } from "@/services/notifications/get-unread-count";
import { markNotificationsRead } from "@/services/notifications/mark-notifications-read";
import type { NotificationsState, NotificationsStore } from "@/types/notifications-store";

const INITIAL: NotificationsState = {
  unread: 0,
  items: [],
  nextCursor: null,
  loading: false,
  loadingMore: false,
  error: "",
};

const failureText = (error: unknown) =>
  error instanceof Error ? error.message : "Could not load your notifications.";

export const useNotificationsStore = create<NotificationsStore>()((set, get) => ({
  ...INITIAL,

  async refreshUnread() {
    try {
      set({ unread: await getUnreadCount() });
    } catch {
      // the badge just stays as it was
    }
  },

  /** Loads the newest page, then marks everything read. The items keep their New flags while open. */
  async openPopup() {
    set({ loading: true, error: "" });
    try {
      const page = await getNotifications(null);
      set({ items: page.items, nextCursor: page.next_cursor, loading: false });
      if (get().unread > 0 || page.items.some((item) => !item.is_read)) {
        try {
          await markNotificationsRead();
          set({ unread: 0 });
        } catch {
          // not being able to mark them read isn't worth an error message
        }
      }
    } catch (error) {
      set({ loading: false, error: failureText(error) });
    }
  },

  async loadMore() {
    const { nextCursor, loading, loadingMore } = get();
    if (!nextCursor || loading || loadingMore) {
      return;
    }
    set({ loadingMore: true });
    try {
      const page = await getNotifications(nextCursor);
      set((state) => ({
        items: mergeNotifications(state.items, page.items),
        nextCursor: page.next_cursor,
        loadingMore: false,
      }));
    } catch (error) {
      set({ loadingMore: false, error: failureText(error) });
    }
  },

  reset() {
    set(INITIAL);
  },
}));