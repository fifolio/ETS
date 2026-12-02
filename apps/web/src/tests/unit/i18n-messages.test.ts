import { describe, expect, it } from "vitest";

import { LANGUAGES } from "@/i18n/languages";
import { en } from "@/i18n/messages/en";
import { extractPlaceholders } from "@/lib/i18n/extract-placeholders";

const PLURAL = /^(.*)_(zero|one|two|few|many|other)$/;
const ENGLISH: Record<string, string> = en;

/** The English texts a translated key must keep the placeholders of: itself, or its plural forms. */
function englishCounterparts(key: string): string[] {
  const match = key.match(PLURAL);
  if (!match) {
    return key in ENGLISH ? [ENGLISH[key]] : [];
  }
  return Object.entries(ENGLISH)
    .filter(([name]) => name === key || name.replace(PLURAL, "$1") === match[1])
    .map(([, text]) => text);
}

const translated = Object.keys(LANGUAGES).filter((code) => code !== "en");

describe("the English dictionary", () => {
  it("has no empty text", () => {
    for (const [key, text] of Object.entries(ENGLISH)) {
      expect(text.trim(), key).not.toBe("");
    }
  });

  it("names every key area.section.item, optionally with a plural suffix", () => {
    for (const key of Object.keys(ENGLISH)) {
      expect(key, key).toMatch(/^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9]+)+(_(zero|one|two|few|many|other))?$/);
    }
  });
});

describe.each(translated)("the %s dictionary", (code) => {
  it("only has keys that exist in English", async () => {
    const messages = await LANGUAGES[code].load();

    for (const key of Object.keys(messages)) {
      expect(englishCounterparts(key).length, `${code}: ${key}`).toBeGreaterThan(0);
    }
  });

  it("keeps the placeholders of the English text", async () => {
    const messages = await LANGUAGES[code].load();

    for (const [key, text] of Object.entries(messages)) {
      const allowed = new Set(englishCounterparts(key).flatMap(extractPlaceholders));
      for (const name of extractPlaceholders(text)) {
        expect(allowed.has(name), `${code}: ${key} uses {${name}}`).toBe(true);
      }
    }
  });
});