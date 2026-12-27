import type { MessageKey } from "~types/i18n"
import type { ReadComparison } from "~types/job"

export const READ_COMPARISON_KEYS: Record<ReadComparison, MessageKey> = {
  first: "ext.dev.compareFirst",
  address: "ext.dev.compareAddress",
  content: "ext.dev.compareContent",
  reload: "ext.dev.compareReload",
  same: "ext.dev.compareSame"
}
