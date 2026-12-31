import { describe, expect, it } from "vitest";

import { LANGUAGES } from "@/i18n/languages";
import { en } from "@/i18n/messages/en";

const translated = Object.keys(LANGUAGES).filter((code) => code !== "en");
const englishFallbackKeys = [
  "app.help.type.problem",
  "app.help.type.request",
  "app.help.category.login",
  "app.help.category.signup",
  "app.help.category.evaluate",
  "app.help.category.billing",
  "app.help.category.credits",
  "app.help.category.question",
  "app.help.category.feature",
  "app.help.category.data",
  "app.help.category.feedback",
  "app.timeSaved.today",
];

describe.each(translated)("the %s dictionary", (code) => {
  it("has every English message", async () => {
    const messages = await LANGUAGES[code].load();
    const missing = Object.keys(en).filter(
      (key) => !(key in messages) && !englishFallbackKeys.includes(key),
    );

    expect(missing).toEqual([]);
  });
});