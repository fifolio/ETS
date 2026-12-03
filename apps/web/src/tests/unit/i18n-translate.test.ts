import { describe, expect, it, vi } from "vitest";

import { ar } from "@/i18n/messages/ar";
import { he } from "@/i18n/messages/he";
import { pl } from "@/i18n/messages/pl";
import { ru } from "@/i18n/messages/ru";
import { uk } from "@/i18n/messages/uk";
import { getPluralCategory } from "@/lib/i18n/get-plural-category";
import { interpolate } from "@/lib/i18n/interpolate";
import { translate } from "@/lib/i18n/translate";

const EN = {
  "greeting": "Hello {name}",
  "only.english": "Only in English",
  "items_one": "{count} item",
  "items_other": "{count} items",
  "plain": "Plain text",
};
const FR = { greeting: "Bonjour {name}", items_one: "{count} élément", items_other: "{count} éléments" };
const AR = { items_zero: "لا عناصر", items_one: "عنصر", items_two: "عنصران", items_few: "{count} عناصر", items_many: "{count} عنصرًا", items_other: "{count} عنصر" };

describe("interpolate", () => {
  it("fills every placeholder", () => {
    expect(interpolate("{a} and {b}, {a}", { a: "x", b: 2 })).toBe("x and 2, x");
  });

  it("leaves a placeholder without a value visible", () => {
    expect(interpolate("Hello {name}", { other: "x" })).toBe("Hello {name}");
  });

  it("returns the text unchanged without params", () => {
    expect(interpolate("Hello {name}")).toBe("Hello {name}");
  });

  it("doesn't process placeholders that come from a value", () => {
    expect(interpolate("{a}", { a: "{b}", b: "no" })).toBe("{b}");
  });

  it("ignores inherited names and braces that aren't placeholders", () => {
    expect(interpolate("{constructor} { x } {}", { x: "no" })).toBe("{constructor} { x } {}");
  });
});

describe("getPluralCategory", () => {
  it("uses English rules", () => {
    expect([getPluralCategory("en", 1), getPluralCategory("en", 2)]).toEqual(["one", "other"]);
  });

  it("uses the six Arabic categories", () => {
    expect([0, 1, 2, 3, 11, 100].map((n) => getPluralCategory("ar", n))).toEqual([
      "zero", "one", "two", "few", "many", "other",
    ]);
  });

  it("falls back to other for a language it can't read", () => {
    expect(getPluralCategory("not a language!", 1)).toBe("other");
  });
});

describe("translate", () => {
  it("uses the message of the current language", () => {
    expect(translate("greeting", { name: "Jane" }, "fr", FR, EN)).toBe("Bonjour Jane");
  });

  it("falls back to English when the language lacks the key", () => {
    expect(translate("only.english", undefined, "fr", FR, EN)).toBe("Only in English");
  });

  it("gives the key itself, and reports it, when no language has it", () => {
    const onMissing = vi.fn();

    expect(translate("nope.nothing", undefined, "fr", FR, EN, onMissing)).toBe("nope.nothing");
    expect(onMissing).toHaveBeenCalledWith("nope.nothing");
  });

  it("doesn't report a key that was found", () => {
    const onMissing = vi.fn();

    translate("greeting", { name: "x" }, "fr", FR, EN, onMissing);

    expect(onMissing).not.toHaveBeenCalled();
  });

  it("picks the plural form of the language", () => {
    expect(translate("items", { count: 1 }, "en", EN, EN)).toBe("1 item");
    expect(translate("items", { count: 5 }, "en", EN, EN)).toBe("5 items");
  });

  it("applies French rules: zero is singular", () => {
    expect(translate("items", { count: 0 }, "fr", FR, EN)).toBe("0 élément");
  });

  it("uses the extra Arabic forms", () => {
    expect(translate("items", { count: 2 }, "ar", AR, EN)).toBe("عنصران");
    expect(translate("items", { count: 3 }, "ar", AR, EN)).toBe("3 عناصر");
    expect(translate("items", { count: 11 }, "ar", AR, EN)).toBe("11 عنصرًا");
  });

  it("uses Arabic forms in app messages", () => {
    expect([1, 2, 3, 11].map((count) =>
      translate("app.notifications.timeAgo.hours", { count }, "ar", ar, EN),
    )).toEqual(["منذ ساعة واحدة", "منذ ساعتين", "منذ 3 ساعات", "منذ 11 ساعة"]);
  });

  it.each([
    ["pl", pl, ["1 godzina", "2 godziny", "5 godzin", "21 godzin"]],
    ["ru", ru, ["1 час", "2 часа", "5 часов", "21 час"]],
    ["uk", uk, ["1 година", "2 години", "5 годин", "21 година"]],
  ] as const)("uses %s plural forms for duration", (language, messages, expected) => {
    expect([1, 2, 5, 21].map((count) =>
      translate("app.duration.hours", { count }, language, messages, EN),
    )).toEqual(expected);
  });

  it("uses Hebrew dual forms", () => {
    expect(translate("app.duration.hours", { count: 2 }, "he", he, EN)).toBe("שעתיים");
    expect(translate("app.notifications.timeAgo.hours", { count: 2 }, "he", he, EN)).toBe("לפני שעתיים");
  });

  it("uses language-specific forms for job board counts", () => {
    expect(translate("app.jobBoards.many", { count: 2 }, "ar", ar, EN)).toBe("منصتا توظيف");
    expect(translate("app.jobBoards.many", { count: 2 }, "pl", pl, EN)).toBe("2 portale pracy");
    expect(translate("app.jobBoards.many", { count: 5 }, "ru", ru, EN)).toBe("5 сайтов вакансий");
    expect(translate("app.jobBoards.many", { count: 2 }, "uk", uk, EN)).toBe("2 сайти вакансій");
    expect(translate("app.jobBoards.many", { count: 2 }, "he", he, EN)).toBe("שני לוחות דרושים");
  });

  it("falls back to _other when the category has no form", () => {
    expect(translate("items", { count: 2 }, "fr", FR, EN)).toBe("2 éléments");
  });

  it("uses the plain key when a count is given but the key has no plural forms", () => {
    expect(translate("plain", { count: 3 }, "en", EN, EN)).toBe("Plain text");
  });

  it("applies English plural rules to the English fallback", () => {
    expect(translate("items", { count: 1 }, "ar", {}, EN)).toBe("1 item");
  });
});