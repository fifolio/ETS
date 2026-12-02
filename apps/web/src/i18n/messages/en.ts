import type { MessageDictionary } from "@/types/i18n";

export const en = {
  "common.loading": "Loading...",
  "common.tryAgain": "Try again",
  "language.label": "Language",
  "error.notFound.title": "Page not found",
  "error.notFound.message": "This page doesn't exist, or the address is wrong. Check the link and try again.",
  "error.generic.title": "Something went wrong",
  "error.generic.message": "This page hit an unexpected problem. Try again, and if it keeps happening, contact support.",
  "error.reference": "Reference: {code}",
  "error.goHome": "Go to the home page",
  "error.goDashboard": "Go to your dashboard",
} as const satisfies MessageDictionary;