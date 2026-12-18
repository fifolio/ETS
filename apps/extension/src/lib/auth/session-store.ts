import { SESSION_KEY } from "~constants/auth"
import { readLocal, removeLocal, writeLocal } from "~lib/storage/local-store"
import type { StoredSession } from "~types/auth"
import { PREFERENCES_KEY } from "~constants/preferences"

import { tokenCache } from "./token-cache"

export function getSession(): Promise<StoredSession | null> {
  return readLocal<StoredSession>(SESSION_KEY)
}

export function saveSession(session: StoredSession): Promise<void> {
  return writeLocal(SESSION_KEY, session)
}

export async function clearSession(): Promise<void> {
  tokenCache.current = null
  await removeLocal(SESSION_KEY)
  await removeLocal(PREFERENCES_KEY)
}