import { INSTALL_ID_KEY } from "~constants/auth"
import { readLocal, writeLocal } from "~lib/storage/local-store"

/** A random ID created once per browser install. */
export async function getInstallId(): Promise<string> {
  const existing = await readLocal<string>(INSTALL_ID_KEY)
  if (existing) return existing
  const created = crypto.randomUUID()
  await writeLocal(INSTALL_ID_KEY, created)
  return created
}