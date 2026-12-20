export const SNAPSHOT_KEY = "ets.lab.snapshot"
export const ROOT_PATH = "body"

export const PREVIEW_LENGTH = 80
export const MAX_TEXT_SHOWN = 80
export const MAX_ATTRIBUTE_LENGTH = 60
export const MAX_HREF_LENGTH = 50
export const MAX_SIBLINGS_SHOWN = 3
export const MAX_OUTLINE_LENGTH = 24_000
export const MAX_DEPTH = 80

export const FNV_OFFSET = 2166136261
export const FNV_PRIME = 16777619

export const ELEMENT_NODE = 1
export const TEXT_NODE = 3

export const SKIPPED_TAGS: ReadonlySet<string> = new Set([
  "script", "style", "noscript", "svg", "template", "iframe", "canvas", "link", "meta", "head"
])

export const KEPT_ATTRIBUTES: ReadonlySet<string> = new Set([
  "id", "class", "role", "itemprop", "aria-label", "name"
])