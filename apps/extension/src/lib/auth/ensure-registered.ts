import { registerInstall } from "~lib/install/register-install"

import { getSession, saveSession } from "./session-store"

export async function ensureRegistered(): Promise<boolean> {
  const session = await getSession()
  if (!session) return false
  if (session.registered) return true
  try {
    if (!(await registerInstall())) return false
  } catch {
    return false
  }
  const current = await getSession() // it may have ended in the meantime
  if (!current) return false
  await saveSession({ ...current, registered: true })
  return true
}