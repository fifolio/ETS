import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

import { JOB_BOARDS } from "~constants/job-boards"

const SCRIPTS = ["src/contents/ets-widget.tsx", "src/contents/ets-dialog.tsx"]

function expectedPatterns(): string[] {
  const patterns = JOB_BOARDS.flatMap((board) =>
    board.hosts.map((entry) => {
      const scheme = entry.startsWith("http://") ? "http" : "https"
      const [host, ...path] = entry.replace(/^https?:\/\//, "").split("/")
      return path.length > 0 ? `${scheme}://${host}/${path.join("/")}/*` : `${scheme}://*.${host}/*`
    })
  )
  return [...new Set(patterns)].sort()
}

function matchesOf(path: string): string[] {
  const source = readFileSync(resolve(process.cwd(), path), "utf8")
  const found = source.match(/matches:\s*\[([^\]]*)\]/)
  if (!found) throw new Error(`No matches found in ${path}`)
  return [...found[1].matchAll(/"([^"]+)"/g)].map((match) => match[1])
}

describe("content script sites", () => {
  it.each(SCRIPTS)("%s lists exactly the sites of the job boards (run: npm run sync:matches)", (path) => {
    expect(matchesOf(path)).toEqual(expectedPatterns())
  })
})
