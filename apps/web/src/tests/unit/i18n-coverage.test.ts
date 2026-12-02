import { describe, expect, it } from "vitest";

import { LANGUAGES } from "@/i18n/languages";
import { en } from "@/i18n/messages/en";

const translated = Object.keys(LANGUAGES).filter((code) => code !== "en");

describe.each(translated)("the %s dictionary", (code) => {
  it("has every English message", async () => {
    const messages = await LANGUAGES[code].load();
    const missing = Object.keys(en).filter((key) => !(key in messages));

    expect(missing).toEqual([]);
  });
});