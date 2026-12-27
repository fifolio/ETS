import { readFileSync, writeFileSync } from "node:fs"

const BOARDS_PATH = "src/constants/job-boards.json"
const CONTENT_SCRIPTS = ["src/contents/ets-widget.tsx", "src/contents/ets-dialog.tsx"]
const MATCHES = /matches:\s*\[[^\]]*\]/

function toPattern(entry) {
  const scheme = entry.startsWith("http://") ? "http" : "https"
  const rest = entry.replace(/^https?:\/\//, "")
  const slash = rest.indexOf("/")
  if (slash === -1) return `${scheme}://*.${rest}/*`
  return `${scheme}://${rest.slice(0, slash)}${rest.slice(slash)}/*`
}

const boards = JSON.parse(readFileSync(BOARDS_PATH, "utf8"))
const patterns = [...new Set(boards.flatMap((board) => board.hosts.map(toPattern)))].sort()
const block = `matches: [\n${patterns.map((pattern) => `    "${pattern}"`).join(",\n")}\n  ]`

for (const path of CONTENT_SCRIPTS) {
  const source = readFileSync(path, "utf8")
  if (!MATCHES.test(source)) throw new Error(`No matches list found in ${path}`)
  writeFileSync(path, source.replace(MATCHES, block))
}
console.log(`${patterns.length} site patterns written to ${CONTENT_SCRIPTS.length} content scripts.`)
