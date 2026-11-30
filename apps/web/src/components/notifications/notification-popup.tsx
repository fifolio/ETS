"use client";

import { useEffect, useRef, useState } from "react";

import { isNearBottom } from "@/lib/notifications/is-near-bottom";
import { useNotificationsStore } from "@/stores/notifications/notifications-store";

import { NotificationRow } from "./notification-row";

export function NotificationPopup() {
  const items = useNotificationsStore((state) => state.items);
  const nextCursor = useNotificationsStore((state) => state.nextCursor);
  const loading = useNotificationsStore((state) => state.loading);
  const loadingMore = useNotificationsStore((state) => state.loadingMore);
  const error = useNotificationsStore((state) => state.error);
  const loadMore = useNotificationsStore((state) => state.loadMore);
  const listRef = useRef<HTMLDivElement>(null);
  const [nowMs, setNowMs] = useState(0);

  // When the first page doesn't fill the box there is nothing to scroll, so load the next one.
  useEffect(() => {
    const element = listRef.current;
    if (element && nextCursor && !loading && !loadingMore && element.scrollHeight <= element.clientHeight) {
      void loadMore();
    }
  }, [items, nextCursor, loading, loadingMore, loadMore]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setNowMs(Date.now()), 0);
    const interval = window.setInterval(() => setNowMs(Date.now()), 60_000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  function handleScroll() {
    const element = listRef.current;
    if (
      element &&
      isNearBottom({
        scrollTop: element.scrollTop,
        clientHeight: element.clientHeight,
        scrollHeight: element.scrollHeight,
      })
    ) {
      void loadMore();
    }
  }

  return (
    <div
      role="dialog"
      aria-label="Notifications"
      style={{ position: "absolute", right: 0, width: 320, border: "1px solid", background: "Canvas", color: "CanvasText", zIndex: 10 }}
    >
      <div ref={listRef} onScroll={handleScroll} style={{ maxHeight: 240, overflowY: "auto" }}>
        {loading && <p>Loading...</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && items.length === 0 && <p>No notifications yet.</p>}
        {items.length > 0 && (
          <ul>
            {items.map((item) => (
              <NotificationRow key={item.id} item={item} nowMs={nowMs} />
            ))}
          </ul>
        )}
        {loadingMore && <p>Loading more...</p>}
        {!loading && !nextCursor && items.length > 10 && <p>That&apos;s everything.</p>}
      </div>
    </div>
  );
}