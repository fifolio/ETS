import { beforeEach, describe, expect, it, vi } from "vitest";

const { apiFetch } = vi.hoisted(() => ({ apiFetch: vi.fn() }));

vi.mock("@/lib/api/api-fetch", () => ({ apiFetch }));

import { getNotifications } from "@/services/notifications/get-notifications";
import { getUnreadCount } from "@/services/notifications/get-unread-count";
import { markNotificationsRead } from "@/services/notifications/mark-notifications-read";
import { reportAccountEvent } from "@/services/notifications/report-account-event";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

beforeEach(() => {
  apiFetch.mockReset();
});

describe("getNotifications", () => {
  it("asks for the newest page first", async () => {
    apiFetch.mockResolvedValue(json({ items: [], next_cursor: null }));

    expect(await getNotifications(null)).toEqual({ items: [], next_cursor: null });
    expect(apiFetch).toHaveBeenCalledWith("/notifications");
  });

  it("asks for the page after a cursor", async () => {
    apiFetch.mockResolvedValue(json({ items: [], next_cursor: null }));

    await getNotifications("n9");

    expect(apiFetch).toHaveBeenCalledWith("/notifications?cursor=n9");
  });

  it("throws the API's message", async () => {
    apiFetch.mockResolvedValue(json({ detail: "Missing token." }, 401));

    await expect(getNotifications(null)).rejects.toThrow("Missing token.");
  });
});

describe("getUnreadCount", () => {
  it("returns the number", async () => {
    apiFetch.mockResolvedValue(json({ unread_count: 4 }));

    expect(await getUnreadCount()).toBe(4);
    expect(apiFetch).toHaveBeenCalledWith("/notifications/unread-count");
  });

  it("throws when the API fails", async () => {
    apiFetch.mockResolvedValue(new Response("{}", { status: 502 }));

    await expect(getUnreadCount()).rejects.toThrow("The API answered with status 502.");
  });
});

describe("markNotificationsRead", () => {
  it("posts to read-all and returns how many were marked", async () => {
    apiFetch.mockResolvedValue(json({ marked: 3 }));

    expect(await markNotificationsRead()).toBe(3);
    expect(apiFetch).toHaveBeenCalledWith("/notifications/read-all", { method: "POST" });
  });

  it("throws when the API fails", async () => {
    apiFetch.mockResolvedValue(new Response("{}", { status: 502 }));

    await expect(markNotificationsRead()).rejects.toThrow("The API answered with status 502.");
  });
});

describe("reportAccountEvent", () => {
  it("posts the event", async () => {
    apiFetch.mockResolvedValue(json({ created: true }));

    await reportAccountEvent("password_changed");

    const [path, init] = apiFetch.mock.calls[0];
    expect(path).toBe("/notifications/account-event");
    expect(JSON.parse(init.body)).toEqual({ event: "password_changed" });
  });

  it("never throws when there is no session or the network fails", async () => {
    apiFetch.mockRejectedValue(new Error("no session"));

    await expect(reportAccountEvent("email_verified")).resolves.toBeUndefined();
  });

  it("ignores a refusal from the API", async () => {
    apiFetch.mockResolvedValue(json({ detail: "No recent password change was found." }, 409));

    await expect(reportAccountEvent("password_changed")).resolves.toBeUndefined();
  });
});