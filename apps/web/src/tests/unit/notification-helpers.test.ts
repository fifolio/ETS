import { describe, expect, it } from "vitest";

import { buildNotificationsQuery } from "@/lib/notifications/build-notifications-query";
import { formatUnreadBadge } from "@/lib/notifications/format-unread-badge";
import { isNearBottom } from "@/lib/notifications/is-near-bottom";
import { mergeNotifications } from "@/lib/notifications/merge-notifications";
import type { NotificationItem } from "@/types/notifications";

const item = (id: string): NotificationItem => ({
  id,
  kind: "cv_uploaded",
  message: `m${id}`,
  importance: "success",
  is_read: true,
  created_at: null,
});

describe("buildNotificationsQuery", () => {
  it("is empty for the first page", () => {
    expect(buildNotificationsQuery(null)).toBe("");
  });

  it("carries the cursor, encoded", () => {
    expect(buildNotificationsQuery("n9")).toBe("?cursor=n9");
    expect(buildNotificationsQuery("a b")).toBe("?cursor=a%20b");
  });
});

describe("mergeNotifications", () => {
  it("puts the older notifications after the ones shown", () => {
    expect(mergeNotifications([item("1"), item("2")], [item("3")]).map((n) => n.id)).toEqual(["1", "2", "3"]);
  });

  it("never shows one twice", () => {
    expect(mergeNotifications([item("1"), item("2")], [item("2"), item("3")]).map((n) => n.id)).toEqual(["1", "2", "3"]);
  });

  it("works with nothing to add or nothing shown yet", () => {
    expect(mergeNotifications([item("1")], [])).toHaveLength(1);
    expect(mergeNotifications([], [item("1")])).toHaveLength(1);
  });
});

describe("isNearBottom", () => {
  it("is false at the top of a long list", () => {
    expect(isNearBottom({ scrollTop: 0, clientHeight: 240, scrollHeight: 800 })).toBe(false);
  });

  it("is true within the threshold of the end", () => {
    expect(isNearBottom({ scrollTop: 520, clientHeight: 240, scrollHeight: 800 })).toBe(true);
  });

  it("is true when the content doesn't fill the box", () => {
    expect(isNearBottom({ scrollTop: 0, clientHeight: 240, scrollHeight: 200 })).toBe(true);
  });
});

describe("formatUnreadBadge", () => {
  it.each([
    [0, ""],
    [-1, ""],
    [3, "3"],
    [9, "9"],
    [10, "9+"],
    [250, "9+"],
  ])("%i shows %j", (count, text) => {
    expect(formatUnreadBadge(count)).toBe(text);
  });
});