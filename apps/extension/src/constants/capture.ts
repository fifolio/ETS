export const MAX_CAPTURE_CHARS = 150_000
export const MAX_DEPTH = 60
export const TEXT_PREVIEW = 70
/** How many siblings with the same tag and classes are shown before "… N more". */
export const REPEAT_SHOWN = 2
export const MAX_CHAIN = 10

export const SKIPPED_TAGS = new Set([
  "SCRIPT", "STYLE", "NOSCRIPT", "SVG", "LINK", "META", "TEMPLATE", "HEAD", "PLASMO-CSUI", "IFRAME"
])

/** Cookie banners and consent popups: never part of a job. */
export const NOISE = /cookie|consent|cky-|gdpr|onetrust|didomi|truste|cc-window/i

export const STABLE_ATTRIBUTES = [
  "data-automation", "data-automation-id", "data-testid", "data-test", "data-cy", "data-qa", "data-jb-field"
]
