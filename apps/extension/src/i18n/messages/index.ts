import type { LanguageCode, MessageDictionary } from "~types/i18n"

import { ar } from "./ar"
import { bn } from "./bn"
import { de } from "./de"
import { en } from "./en"
import { es } from "./es"
import { fa } from "./fa"
import { fr } from "./fr"
import { he } from "./he"
import { hi } from "./hi"
import { id } from "./id"
import { it } from "./it"
import { ja } from "./ja"
import { ko } from "./ko"
import { nl } from "./nl"
import { pl } from "./pl"
import { pt } from "./pt"
import { ru } from "./ru"
import { th } from "./th"
import { tr } from "./tr"
import { uk } from "./uk"
import { ur } from "./ur"
import { vi } from "./vi"
import { zh } from "./zh"

// Register each locale by importing its dictionary and adding it to MESSAGES.
export const MESSAGES: Partial<Record<LanguageCode, MessageDictionary>> = {
  ar,
  bn,
  de,
  en,
  es,
  fa,
  fr,
  he,
  hi,
  id,
  it,
  ja,
  ko,
  nl,
  pl,
  pt,
  ru,
  th,
  tr,
  uk,
  ur,
  vi,
  zh
}