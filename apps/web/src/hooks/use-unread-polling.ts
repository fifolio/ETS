import { useEffect } from "react";

import { useNotificationsStore } from "@/stores/notifications/notifications-store";

const POLL_MS = 60_000;

/** Keeps the unread badge fresh while the tab is visible, and clears the store when it unmounts. */
export function useUnreadPolling() {
  const refreshUnread = useNotificationsStore((state) => state.refreshUnread);
  const reset = useNotificationsStore((state) => state.reset);

  useEffect(() => {
    void refreshUnread();
    const refreshIfVisible = () => {
      if (!document.hidden) {
        void refreshUnread();
      }
    };
    const timer = setInterval(refreshIfVisible, POLL_MS);
    document.addEventListener("visibilitychange", refreshIfVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshIfVisible);
      reset();
    };
  }, [refreshUnread, reset]);
}