import { beforeEach, describe, expect, it, vi } from "vitest";

const { accountGet, saveAccountPrefs } = vi.hoisted(() => ({
  accountGet: vi.fn(),
  saveAccountPrefs: vi.fn(),
}));

vi.mock("@/services/account/save-account-prefs", () => ({ saveAccountPrefs }));
vi.mock("@/lib/appwrite", () => ({ account: { get: accountGet } }));

import { saveAccountLanguage } from "@/services/language/save-account-language";

beforeEach(() => {
  saveAccountPrefs.mockReset();
  accountGet.mockReset();
});

describe("saveAccountLanguage", () => {
  it("saves the language on the account", async () => {
    accountGet.mockResolvedValue({ prefs: { theme: "dark" } });
    saveAccountPrefs.mockResolvedValue(undefined);

    await saveAccountLanguage("fr");

    expect(saveAccountPrefs).toHaveBeenCalledWith({ theme: "dark" }, { language: "fr" });
  });

  it("never throws, so a sign-up isn't stopped by it", async () => {
    accountGet.mockResolvedValue({ prefs: {} });
    saveAccountPrefs.mockRejectedValue(new Error("offline"));

    await expect(saveAccountLanguage("fr")).resolves.toBeUndefined();
  });
});