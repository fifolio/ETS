import { SNAPSHOT_KEY } from "~constants/lab"
import { readLocal, removeLocal, writeLocal } from "~lib/storage/local-store"
import type { StoredSnapshot } from "~types/lab"

export async function loadSnapshot(): Promise<StoredSnapshot | null> {
  return (await readLocal<StoredSnapshot>(SNAPSHOT_KEY)) ?? null
}

export async function saveSnapshot(snapshot: StoredSnapshot): Promise<void> {
  await writeLocal(SNAPSHOT_KEY, snapshot)
}

export async function clearSnapshot(): Promise<void> {
  await removeLocal(SNAPSHOT_KEY)
}