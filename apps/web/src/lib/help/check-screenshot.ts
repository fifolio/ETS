import { formatFileSize } from "@/lib/help/format-file-size";
import type { HelpLimits, ScreenshotInfo } from "@/types/help";

/** The first problem with a chosen image, or "". The server checks the real content. */
export function checkScreenshot(file: ScreenshotInfo, limits: HelpLimits): string {
  if (!limits.screenshot_types.includes(file.type)) {
    return "The attached image must be a PNG, JPEG, or WebP image.";
  }
  if (file.size === 0) {
    return "That file is empty.";
  }
  if (file.size > limits.screenshot_max_bytes) {
    return `The attached image is larger than ${formatFileSize(limits.screenshot_max_bytes)}.`;
  }
  return "";
}