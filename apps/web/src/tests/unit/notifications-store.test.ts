import { beforeEach, describe, expect, it, vi } from "vitest";

const { getNotifications, getUnreadCount, markNotificationsRead } = vi.hoisted(() => ({
  getNotifications: vi.fn(),
  getUnreadCount: vi.fn(),
  markNotificationsRead: vi.fn(),
}));

vi.mock("@/services/notifications/get-notifications", () => ({ getNotifications }));
vi.mock("@/services/notifications/get-unread-count", () => ({ getUnreadCount }));
vi.mock("@/services/notifications/mark-notifications-read", () => ({ markNotificationsRead }));

import { useNotificationsStore } from "@/stores/notifications/notifications-store";
import type { NotificationItem, NotificationPage } from "@/types/notifications";

const item = (id: string, is_read = false): NotificationItem => ({
  id,
  kind: "cv_uploaded",
  message: `m${id}`,
  importance: "success",
  is_read,
  created_at: null,
});
const page = (items: NotificationItem[], next: string | null = null): NotificationPage => ({
  items,
  next_cursor: next,
});
const state = () => useNotificationsStore.getState();

beforeEach(() => {
  vi.resetAllMocks();
  state().reset();
});

describe("refreshUnread", () => {
  it("shows the unread count", async () => {
    getUnreadCount.mockResolvedValue(4);

    await state().refreshUnread();

    expect(state().unread).toBe(4);
  });

  it("keeps the old number when the request fails", async () => {
    getUnreadCount.mockResolvedValueOnce(4).mockRejectedValueOnce(new Error("offline"));

    await state().refreshUnread();
    await state().refreshUnread();

    expect(state().unread).toBe(4);
  });
});

describe("openPopup", () => {
  it("loads the newest page, marks everything read, and keeps the New flags to show", async () => {
    getUnreadCount.mockResolvedValue(2);
    await state().refreshUnread();
    getNotifications.mockResolvedValue(page([item("2"), item("1")], "1"));
    markNotificationsRead.mockResolvedValue(2);

    await state().openPopup();

    expect(getNotifications).toHaveBeenCalledWith(null);
    expect(markNotificationsRead).toHaveBeenCalledTimes(1);
    expect(state().unread).toBe(0);
    expect(state().items.map((n) => n.is_read)).toEqual([false, false]);
    expect(state().nextCursor).toBe("1");
    expect(state().loading).toBe(false);
  });

  it("doesn't call the API to mark anything when everything was already read", async () => {
    getNotifications.mockResolvedValue(page([item("1", true)]));

    await state().openPopup();

    expect(markNotificationsRead).not.toHaveBeenCalled();
  });

  it("doesn't show an error when marking read fails", async () => {
    getNotifications.mockResolvedValue(page([item("1")]));
    markNotificationsRead.mockRejectedValue(new Error("down"));

    await state().openPopup();

    expect(state().error).toBe("");
    expect(state().items).toHaveLength(1);
  });

  it("shows an error when the notifications can't be loaded", async () => {
    getNotifications.mockRejectedValue(new Error("The API answered with status 502."));

    await state().openPopup();

    expect(state().error).toBe("The API answered with status 502.");
    expect(state().loading).toBe(false);
  });
});

describe("loadMore", () => {
  it("adds the older notifications and moves the cursor", async () => {
    getNotifications.mockResolvedValueOnce(page([item("3")], "3")).mockResolvedValueOnce(page([item("2"), item("1")]));
    await state().openPopup();

    await state().loadMore();

    expect(getNotifications).toHaveBeenLastCalledWith("3");
    expect(state().items.map((n) => n.id)).toEqual(["3", "2", "1"]);
    expect(state().nextCursor).toBeNull();
  });

  it("does nothing when there is nothing older", async () => {
    getNotifications.mockResolvedValue(page([item("1", true)]));
    await state().openPopup();
    getNotifications.mockClear();

    await state().loadMore();

    expect(getNotifications).not.toHaveBeenCalled();
  });

  it("never shows a notification twice", async () => {
    getNotifications.mockResolvedValueOnce(page([item("2", true)], "2")).mockResolvedValueOnce(page([item("2", true), item("1", true)]));
    await state().openPopup();

    await state().loadMore();

    expect(state().items.map((n) => n.id)).toEqual(["2", "1"]);
  });
});

describe("reset", () => {
  it("forgets everything", async () => {
    getNotifications.mockResolvedValue(page([item("1")], "1"));
    await state().openPopup();

    state().reset();

    expect(state().items).toEqual([]);
    expect(state().unread).toBe(0);
    expect(state().nextCursor).toBeNull();
  });
});