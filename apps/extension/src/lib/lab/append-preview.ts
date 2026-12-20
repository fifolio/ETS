import { PREVIEW_LENGTH } from "~constants/lab"

export function appendPreview(preview: string, text: string): string {
  if (preview.length >= PREVIEW_LENGTH) return preview
  return (preview ? `${preview} ${text}` : text).slice(0, PREVIEW_LENGTH)
}