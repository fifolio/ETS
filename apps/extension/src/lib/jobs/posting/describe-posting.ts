import type { RawPosting } from "~types/job-posting"

function textOf(value: unknown): string {
  if (typeof value === "string") return value.trim()
  if (typeof value === "object" && value !== null && "name" in value) return textOf(value.name)
  return ""
}

function placeOf(location: unknown): string {
  if (Array.isArray(location)) return [...new Set(location.map(placeOf).filter(Boolean))].join("; ")
  if (typeof location !== "object" || location === null) return ""
  const address = "address" in location ? location.address : location
  if (typeof address === "string") return address.trim()
  if (typeof address !== "object" || address === null) return ""
  const record = address as RawPosting
  return [record.addressLocality, record.addressRegion, record.addressCountry]
    .map(textOf)
    .filter(Boolean)
    .join(", ")
}

export function companyOf(posting: RawPosting): string {
  return textOf(posting.hiringOrganization)
}

/** The facts a fit check needs: where, how, remote or not. */
export function describePosting(posting: RawPosting): string[] {
  const lines: string[] = []
  const place = placeOf(posting.jobLocation)
  if (place) lines.push(`Location: ${place}`)
  if (textOf(posting.jobLocationType).toUpperCase() === "TELECOMMUTE") lines.push("Remote: yes")
  const types = (Array.isArray(posting.employmentType) ? posting.employmentType : [posting.employmentType])
    .map(textOf)
    .filter(Boolean)
    .map((type) => type.replace(/_/g, " ").toLowerCase())
  if (types.length > 0) lines.push(`Employment type: ${types.join(", ")}`)
  return lines
}

export function titleOf(posting: RawPosting): string {
  return textOf(posting.title) || textOf(posting.name)
}
