import { describe, expect, it } from "vitest";

import { formatTimeAgo } from "@/lib/notifications/format-time-ago";

const NOW = Date.parse("2026-12-10T12:00:00Z");

describe("formatTimeAgo", () => {
  it.each([
    ["2026-12-10T11:59:40Z", "app.notifications.timeAgo.justNow"],
    ["2026-12-10T11:55:00Z", { key: "app.notifications.timeAgo.minutes", params: { count: 5 } }],
    ["2026-12-10T09:00:00Z", { key: "app.notifications.timeAgo.hours", params: { count: 3 } }],
    ["2026-12-08T12:00:00Z", { key: "app.notifications.timeAgo.days", params: { count: 2 } }],
  ])("%s is %s", (createdAt, text) => {
    expect(formatTimeAgo(createdAt, NOW)).toEqual(text);
  });

  it("shows the date after a week", () => {
    expect(formatTimeAgo("2026-11-20T12:00:00Z", NOW, "UTC")).toBe("Nov 20, 2026");
  });

  it("treats a time slightly in the future as just now, and says nothing without a date", () => {
    expect(formatTimeAgo("2026-12-10T12:00:30Z", NOW)).toBe("app.notifications.timeAgo.justNow");
    expect(formatTimeAgo(null, NOW)).toBe("");
    expect(formatTimeAgo("nonsense", NOW)).toBe("");
  });
});