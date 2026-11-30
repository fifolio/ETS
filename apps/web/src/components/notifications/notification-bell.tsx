"use client";

import { useRef, useState } from "react";

import { useDismiss } from "@/hooks/use-dismiss";
import { useUnreadPolling } from "@/hooks/use-unread-polling";
import { formatUnreadBadge } from "@/lib/notifications/format-unread-badge";
import { useNotificationsStore } from "@/stores/notifications/notifications-store";

import { NotificationPopup } from "./notification-popup";

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const unread = useNotificationsStore((state) => state.unread);
  const openPopup = useNotificationsStore((state) => state.openPopup);
  useUnreadPolling();
  useDismiss(wrapperRef, () => setOpen(false), open);

  function toggle() {
    if (!open) {
      void openPopup();
    }
    setOpen(!open);
  }

  const badge = formatUnreadBadge(unread);
  return (
    <div ref={wrapperRef} style={{ position: "relative", display: "inline-block" }}>
      <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={toggle}>
        Notifications{badge && ` (${badge})`}
      </button>
      {open && <NotificationPopup />}
    </div>
  );
}