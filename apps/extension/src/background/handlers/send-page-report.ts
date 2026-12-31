import { authorizedRequest } from "~lib/auth/authorized-request"
import { failure } from "~lib/messaging/failure"
import type { BackgroundResponse, SendPageReportRequest } from "~types/messages"
import type { PageReportReceipt, PageReportReceiptDto } from "~types/report"

const TOO_MANY_REQUESTS = 429

export async function handleSendPageReport(
  request: SendPageReportRequest
): Promise<BackgroundResponse<PageReportReceipt>> {
  try {
    const result = await authorizedRequest<PageReportReceiptDto>("/page-reports", {
      method: "POST",
      body: {
        board_id: request.boardId,
        page_url: request.pageUrl,
        error: request.error,
        extension_version: chrome.runtime.getManifest().version,
        reloaded: request.reloaded,
        opened_another_job: request.openedAnotherJob
      }
    })
    if (result === null) return failure("logged-out")
    if (result.ok && result.data) return { ok: true, data: { reference: result.data.reference } }
    return failure(result.status === TOO_MANY_REQUESTS ? "report-limit" : "failed")
  } catch {
    return failure("unreachable")
  }
}
