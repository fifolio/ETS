import { describe, expect, it } from "vitest";

import { listLanguageCodes } from "@/i18n/list-language-codes";
import { listLanguageOptions } from "@/i18n/list-language-options";
import { loadMessages } from "@/i18n/load-messages";
import { buildLanguageCookie } from "@/lib/i18n/build-language-cookie";
import { extractPlaceholders } from "@/lib/i18n/extract-placeholders";
import { makePseudoMessages, makePseudoText } from "@/lib/i18n/make-pseudo";
import { readLanguageCode } from "@/lib/i18n/read-language-code";

describe("makePseudoText", () => {
  it("wraps the text in brackets and accents the letters", () => {
    expect(makePseudoText("Page not found")).toBe("[Páĝé ñóţ ƒóúñð]");
  });

  it("keeps the placeholders intact", () => {
    expect(makePseudoText("Hello {name}, you have {count} items")).toContain("{name}");
    expect(makePseudoText("Hello {name}, you have {count} items")).toContain("{count}");
  });

  it("leaves characters it doesn't know as they are", () => {
    expect(makePseudoText("1 + 1 = 2?")).toBe("[1 + 1 = 2?]");
  });

  it("keeps every key, including plural ones", () => {
    expect(Object.keys(makePseudoMessages({ a: "x", b_one: "y", b_other: "z" }))).toEqual(["a", "b_one", "b_other"]);
  });
});

describe("readLanguageCode", () => {
  it("reads the language of the account", () => {
    expect(readLanguageCode({ language: "FR" })).toBe("fr");
  });

  it("reads it from the preferences when the account has no language field", () => {
    expect(readLanguageCode({ prefs: { language: "ar_TN" } })).toBe("ar-tn");
  });

  it("prefers the account field", () => {
    expect(readLanguageCode({ language: "fr", prefs: { language: "ar" } })).toBe("fr");
  });

  it("gives null for nothing, an invalid value, or no user", () => {
    expect(readLanguageCode({ prefs: {} })).toBeNull();
    expect(readLanguageCode({ language: 5 })).toBeNull();
    expect(readLanguageCode(null)).toBeNull();
  });
});

describe("buildLanguageCookie", () => {
  it("saves the language for a year on the whole site", () => {
    const cookie = buildLanguageCookie("fr");

    expect(cookie).toContain("ets-language=fr");
    expect(cookie).toContain("Path=/");
    expect(cookie).toContain("Max-Age=31536000");
    expect(cookie).toContain("SameSite=Lax");
  });
});

describe("language lists", () => {
  it("lists the real languages, and the pseudo language only in development", () => {
    expect(listLanguageCodes(false)).toEqual(["en", "fr"]);
    expect(listLanguageCodes(true)).toEqual(["en", "fr", "en-xa"]);
  });

  it("gives every option its own name", () => {
    expect(listLanguageOptions(false)).toEqual([
      { code: "en", nativeName: "English" },
      { code: "fr", nativeName: "Français" },
    ]);
    expect(listLanguageOptions(true).at(-1)?.code).toBe("en-xa");
  });
});

describe("loadMessages", () => {
  it("loads the dictionary of a language", async () => {
    expect((await loadMessages("fr"))["error.notFound.title"]).toBe("Page introuvable");
  });

  it("gives English for a language it doesn't have", async () => {
    expect((await loadMessages("de"))["error.notFound.title"]).toBe("Page not found");
  });

  it("builds the pseudo language from English", async () => {
    expect((await loadMessages("en-xa"))["error.notFound.title"]).toBe("[Páĝé ñóţ ƒóúñð]");
  });
});

describe("extractPlaceholders", () => {
  it("lists the names once, sorted", () => {
    expect(extractPlaceholders("{b} then {a} then {b}")).toEqual(["a", "b"]);
  });

  it("gives an empty list when there are none", () => {
    expect(extractPlaceholders("Plain text")).toEqual([]);
  });

  it("ignores braces that aren't placeholders", () => {
    expect(extractPlaceholders("{ x } {} {a-b}")).toEqual([]);
  });
});