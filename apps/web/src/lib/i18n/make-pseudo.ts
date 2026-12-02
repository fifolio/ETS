import type { MessageDictionary } from "@/types/i18n";

const ACCENTS: Record<string, string> = {
  a: "á", b: "ƀ", c: "ç", d: "ð", e: "é", f: "ƒ", g: "ĝ", h: "ĥ", i: "í", k: "ķ", l: "ļ", n: "ñ",
  o: "ó", p: "þ", r: "ŕ", s: "š", t: "ţ", u: "ú", w: "ŵ", y: "ý", z: "ž",
  A: "Á", C: "Ç", E: "É", I: "Í", N: "Ñ", O: "Ó", S: "Š", U: "Ú", Y: "Ý",
};

/** "Page not found" becomes "[Páĝé ñóţ ƒóúñð]": readable, but unmistakably not plain English. */
export function makePseudoText(text: string): string {
  const converted = text
    .split(/(\{\w+\})/)
    .map((part) => (/^\{\w+\}$/.test(part) ? part : [...part].map((char) => ACCENTS[char] ?? char).join("")))
    .join("");
  return `[${converted}]`;
}

export function makePseudoMessages(source: MessageDictionary): MessageDictionary {
  return Object.fromEntries(Object.entries(source).map(([key, value]) => [key, makePseudoText(value)]));
}