import { existsSync, readFileSync } from "node:fs";

const MANIFEST_PATH = "build/chrome-mv3-prod/manifest.json";
const DEV_HOSTS = [/localhost/, /127\.0\.0\.1/, /app\.github\.dev/];
const strict = process.argv.includes("--strict");

if (!existsSync(MANIFEST_PATH)) {
  console.error(`Missing ${MANIFEST_PATH}. Run "npm run build" first.`);
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
const hosts = manifest.host_permissions ?? [];
const sites = (manifest.content_scripts ?? []).flatMap((script) => script.matches ?? []);

console.log(`${manifest.name} v${manifest.version}`);
console.log("permissions:", manifest.permissions ?? []);
console.log("host_permissions:", hosts);
console.log("content script sites:", [...new Set(sites)]);

const problems = [];
const devHosts = hosts.filter((host) => DEV_HOSTS.some((pattern) => pattern.test(host)));
if (devHosts.length > 0) problems.push(`dev hosts in the build: ${devHosts.join(", ")}`);
if (!manifest.icons || Object.keys(manifest.icons).length === 0) problems.push("no icons in the manifest");

if (problems.length === 0) {
  console.log("Build check passed.");
} else {
  for (const problem of problems) console.warn(`${strict ? "ERROR" : "Warning"}: ${problem}`);
  if (strict) process.exit(1);
}