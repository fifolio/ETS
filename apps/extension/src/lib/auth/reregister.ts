import { ensureRegistered } from "./ensure-registered"
import { getSession, saveSession } from "./session-store"

export async function reregister(): Promise<boolean> {
  const session = await getSession()
  if (!session) return false
  await saveSession({ ...session, registered: false })
  return ensureRegistered()
}