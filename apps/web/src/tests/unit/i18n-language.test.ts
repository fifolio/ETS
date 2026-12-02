import { describe, expect, it } from "vitest";

import { getDirection } from "@/lib/i18n/get-direction";
import { normalizeLanguage } from "@/lib/i18n/normalize-language";
import { pickLanguageFromHeader } from "@/lib/i18n/pick-language-from-header";
import { resolveLanguage } from "@/lib/i18n/resolve-language";

const SUPPORTED = ["en", "fr", "pt-br"];

describe("normalizeLanguage", () => {
  it.each([
    ["FR", "fr"],
    ["fr_CA", "fr-ca"],
    ["pt-BR", "pt-br"],
    [" en ", "en"],
  ])("%j becomes %j", (value, expected) => {
    expect(normalizeLanguage(value)).toBe(expected);
  });

  it.each(["", "english", "f", "fr-", 123, null, undefined])("rejects %j", (value) => {
    expect(normalizeLanguage(value)).toBeNull();
  });
});

describe("resolveLanguage", () => {
  it("matches a supported language exactly", () => {
    expect(resolveLanguage("pt-BR", SUPPORTED)).toBe("pt-br");
  });

  it("falls back to the main part of a regional language", () => {
    expect(resolveLanguage("fr-CA", SUPPORTED)).toBe("fr");
  });

  it("gives null for a language that isn't supported", () => {
    expect(resolveLanguage("de", SUPPORTED)).toBeNull();
    expect(resolveLanguage("pt-PT", SUPPORTED)).toBeNull();
  });

  it("gives null for anything that isn't a language code", () => {
    expect(resolveLanguage(undefined, SUPPORTED)).toBeNull();
    expect(resolveLanguage("nonsense!", SUPPORTED)).toBeNull();
  });
});

describe("pickLanguageFromHeader", () => {
  it("picks the most preferred supported language", () => {
    expect(pickLanguageFromHeader("de,fr;q=0.8,en;q=0.5", SUPPORTED)).toBe("fr");
  });

  it("uses the quality, not the order", () => {
    expect(pickLanguageFromHeader("en;q=0.4,fr;q=0.9", SUPPORTED)).toBe("fr");
  });

  it("matches a regional language by its main part", () => {
    expect(pickLanguageFromHeader("fr-CA,en;q=0.5", SUPPORTED)).toBe("fr");
  });

  it("skips languages that aren't supported and ones with quality zero", () => {
    expect(pickLanguageFromHeader("de,fr;q=0,en;q=0.1", SUPPORTED)).toBe("en");
  });

  it("gives null for a wildcard, an empty header, or nothing supported", () => {
    expect(pickLanguageFromHeader("*", SUPPORTED)).toBeNull();
    expect(pickLanguageFromHeader("", SUPPORTED)).toBeNull();
    expect(pickLanguageFromHeader(null, SUPPORTED)).toBeNull();
    expect(pickLanguageFromHeader("de,es", SUPPORTED)).toBeNull();
  });

  it("ignores a quality that isn't a number", () => {
    expect(pickLanguageFromHeader("fr;q=abc,en", SUPPORTED)).toBe("en");
  });
});

describe("getDirection", () => {
  it.each([
    ["en", "ltr"],
    ["fr-CA", "ltr"],
    ["ar", "rtl"],
    ["ar-TN", "rtl"],
    ["HE", "rtl"],
  ])("%s is %s", (language, direction) => {
    expect(getDirection(language)).toBe(direction);
  });
});