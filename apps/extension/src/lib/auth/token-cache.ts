import type { CachedToken } from "~types/auth"

export const tokenCache: { current: CachedToken | null } = { current: null }