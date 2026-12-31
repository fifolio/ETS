// Pushes the job boards of apps/extension/src/constants/job-boards.json to the Appwrite table.
// Safe to run again: a board whose url is already in the table is skipped.
//
//   node --env-file=.env scripts/seed-job-boards.mjs --dry   (print what would be created)
//   node --env-file=.env scripts/seed-job-boards.mjs         (create the missing rows)
//   node --env-file=.env scripts/seed-job-boards.mjs --prune (also delete the removed boards)
import { readFileSync } from "node:fs"

const BOARDS_PATH = "apps/extension/src/constants/job-boards.json"
const FREE_BOARDS = new Set(["linkedin", "indeed", "glassdoor"])
const FREE_PLAN = "students"
const PREMIUM_PLAN = "urgent"

const URLS = {
  linkedin: "https://www.linkedin.com",
  indeed: "https://www.indeed.com",
  glassdoor: "https://www.glassdoor.com",
  tanitjobs: "https://www.tanitjobs.com",
  keejob: "https://www.keejob.com",
  tunisietravail: "https://www.tunisietravail.net",
  optioncarriere: "https://www.optioncarriere.tn",
  emploitunisie: "https://www.emploitunisie.com",
  rekrute: "https://www.rekrute.com",
  farojob: "https://www.farojob.net",
  jobiclub: "https://jobiclub.com",
  "offre-emploi": "https://www.offre-emploi.tn",
  monster: "https://www.monster.com",
  ziprecruiter: "https://www.ziprecruiter.com",
  careerbuilder: "https://www.careerbuilder.com",
  wellfound: "https://wellfound.com",
  dice: "https://www.dice.com",
  eures: "https://europa.eu/eures",
  reed: "https://www.reed.co.uk",
  seek: "https://www.seek.com.au",
  jobstreet: "https://www.jobstreet.com",
  bayt: "https://www.bayt.com",
  gulftalent: "https://www.gulftalent.com",
  naukri: "https://www.naukri.com",
  weworkremotely: "https://weworkremotely.com",
  remoteok: "https://remoteok.com",
  remotive: "https://remotive.com",
  flexjobs: "https://www.flexjobs.com",
  workingnomads: "https://www.workingnomads.com",
  himalayas: "https://himalayas.app",
  remoteco: "https://remote.co",
  justremote: "https://justremote.co",
  arc: "https://arc.dev/remote-jobs",
  naukrigulf: "https://www.naukrigulf.com",
  "hi-talents": "https://hi-talents.com",
  jobright: "https://jobright.ai"
}

// Boards removed after the audit. "--prune" deletes their rows.
const REMOVED_URLS = [
  "https://www.tayara.tn",
  "http://www.tunisie-annonce.com",
  "https://www.stepstone.de",
  "https://www.totaljobs.com"
]

const dry = process.argv.includes("--dry")
const prune = process.argv.includes("--prune")

function loadRows() {
  const boards = JSON.parse(readFileSync(BOARDS_PATH, "utf8"))
  return boards.map((board) => {
    const url = URLS[board.id]
    if (!url) throw new Error(`No url for the board "${board.id}". Add it to URLS in this script.`)
    return {
      id: board.id,
      name: board.name,
      url,
      isActive: true,
      minPlan: FREE_BOARDS.has(board.id) ? FREE_PLAN : PREMIUM_PLAN,
      hosts: board.hosts
    }
  })
}

function requireEnv(name) {
  const value = process.env[name]
  if (!value) throw new Error(`Missing ${name}. Set it in .env or the shell.`)
  return value
}

async function connect() {
  const { Client, Query, TablesDB } = await import("node-appwrite")
  const client = new Client()
    .setEndpoint(requireEnv("APPWRITE_ENDPOINT"))
    .setProject(requireEnv("APPWRITE_PROJECT_ID"))
    .setKey(requireEnv("APPWRITE_API_KEY"))
  return {
    tables: new TablesDB(client),
    Query,
    databaseId: requireEnv("APPWRITE_DATABASE_ID"),
    tableId: requireEnv("APPWRITE_JOB_BOARDS_TABLE_ID")
  }
}

const sameHosts = (a, b) => JSON.stringify([...(a ?? [])].sort()) === JSON.stringify([...b].sort())

async function main() {
  const rows = loadRows()
  if (dry) {
    console.table(rows.map(({ id, hosts, ...rest }) => ({ rowId: id, ...rest, hosts: hosts.length })))
    if (prune) console.log("Would delete the rows with these urls:", REMOVED_URLS)
    console.log(`${rows.length} boards. Dry run: nothing was written.`)
    return
  }

  const { tables, Query, databaseId, tableId } = await connect()
  let created = 0
  let updated = 0
  let unchanged = 0
  for (const { id, ...data } of rows) {
    // The row id is the board's slug, as the API expects. A row is found by its id or its url.
    const found = await tables.listRows({
      databaseId,
      tableId,
      queries: [Query.or([Query.equal("$id", [id]), Query.equal("url", [data.url])]), Query.limit(1)]
    })
    if (found.total === 0) {
      await tables.createRow({ databaseId, tableId, rowId: id, data })
      created += 1
      console.log(`created ${data.name} (${data.minPlan})`)
      continue
    }
    // An existing row keeps its name, plan and address. Only its domains are kept up to date.
    const row = found.rows[0]
    if (sameHosts(row.hosts, data.hosts)) {
      unchanged += 1
      continue
    }
    await tables.updateRow({ databaseId, tableId, rowId: row.$id, data: { hosts: data.hosts } })
    updated += 1
    console.log(`hosts   ${data.name}`)
  }
  console.log(`Done: ${created} created, ${updated} updated, ${unchanged} unchanged.`)

  if (prune) {
    for (const url of REMOVED_URLS) {
      const found = await tables.listRows({ databaseId, tableId, queries: [Query.equal("url", [url])] })
      for (const row of found.rows) {
        await tables.deleteRow({ databaseId, tableId, rowId: row.$id })
        console.log(`deleted ${row.name}`)
      }
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
