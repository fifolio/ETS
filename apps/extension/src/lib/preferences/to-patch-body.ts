import type { PreferencesPatch, PreferencesPatchBody } from "~types/preferences"

export function toPatchBody(patch: PreferencesPatch): PreferencesPatchBody {
  const body: PreferencesPatchBody = {}
  if (patch.autoEvaluate !== undefined) body.auto_evaluate = patch.autoEvaluate
  if (patch.language !== undefined) body.language = patch.language
  if (patch.theme !== undefined) body.theme = patch.theme
  return body
}