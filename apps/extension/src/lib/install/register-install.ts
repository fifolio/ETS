import { authorizedRequest } from "~lib/auth/authorized-request"

import { buildInstallInfo } from "./build-install-info"

/** Tells the API about this install. Safe to repeat: the API refreshes a known install. */
export async function registerInstall(): Promise<boolean> {
  const result = await authorizedRequest<unknown>("/extensions", {
    method: "POST",
    body: await buildInstallInfo()
  })
  return result !== null && result.ok
}