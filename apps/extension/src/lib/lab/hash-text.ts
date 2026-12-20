import { FNV_PRIME } from "~constants/lab"

export function hashText(seed: number, text: string): number {
  let hash = seed
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, FNV_PRIME)
  }
  return hash >>> 0
}

export function mixHash(seed: number, value: number): number {
  return hashText(seed, String(value))
}