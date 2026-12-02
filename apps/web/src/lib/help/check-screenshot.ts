import { formatFileSize } from "@/lib/help/format-file-size";
import type { HelpLimits, ScreenshotInfo } from "@/types/help";
import type { MessageDescriptor } from "@/types/i18n";

/** The first problem with a chosen image, or "". The server checks the real content. */
export function checkScreenshot(file: ScreenshotInfo, limits: HelpLimits): MessageDescriptor | null {
  if (!limits.screenshot_types.includes(file.type)) {
    return { key: "app.help.validation.imageType" };
  }
  if (file.size === 0) {
    return { key: "app.help.validation.imageEmpty" };
  }
  if (file.size > limits.screenshot_max_bytes) {
    return {
      key: "app.help.validation.imageTooLarge",
      params: { size: formatFileSize(limits.screenshot_max_bytes) },
    };
  }
  return null;
}