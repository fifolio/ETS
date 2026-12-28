import { useTranslate } from "~hooks/use-translate"

import { PageDiagnostic } from "./page-diagnostic"
import { PageCapture } from "./page-capture"
import { SelectorLab } from "./selector-lab"

/** Development builds only: collapsed by default so it stays out of the way. */
export function DevTools() {
  const t = useTranslate()
  return (
    <details className="ets-dev">
      <summary>{t("ext.dev.title")}</summary>
      <PageDiagnostic />
      <PageCapture />
      <SelectorLab />
    </details>
  )
}