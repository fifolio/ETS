/** Does a registry host entry cover this page? Entries: "site.com", "http://site.com", "site.com/path". */
export function hostMatches(entry: string, hostname: string, pathname: string): boolean {
  const rest = entry.replace(/^https?:\/\//, "")
  const slash = rest.indexOf("/")
  const host = slash === -1 ? rest : rest.slice(0, slash)
  const path = slash === -1 ? "" : rest.slice(slash)
  if (path) return hostname === host && (pathname === path || pathname.startsWith(`${path}/`))
  return hostname === host || hostname.endsWith(`.${host}`)
}
