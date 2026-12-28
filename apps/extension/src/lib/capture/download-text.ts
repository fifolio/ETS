export function captureFileName(hostname: string, now = new Date()): string {
  const stamp = now.toISOString().replace(/[:.]/g, "-")
  return `ets-capture-${hostname}-${stamp}.md`
}

export function downloadText(text: string, fileName: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: "text/markdown" }))
  const link = document.createElement("a")
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}
