import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

const manifest = JSON.parse(read("package.json")).manifest as {
  permissions: string[];
  host_permissions: string[];
};

const WIDGET = "src/contents/ets-widget.tsx";
const DIALOG = "src/contents/ets-dialog.tsx";
const BROAD_MATCHES = ["<all_urls>", "*://*/*", "http://*/*", "https://*/*"];

function matchesOf(path: string): string[] {
  const found = read(path).match(/matches:\s*\[([^\]]*)\]/);
  if (!found) throw new Error(`No matches found in ${path}`);
  return [...found[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
}

describe("extension permissions", () => {
  it("asks only for the storage permission", () => {
    expect(manifest.permissions).toEqual(["storage"]);
  });

  it("never asks for access to every site", () => {
    const requested = [...manifest.host_permissions, ...matchesOf(WIDGET), ...matchesOf(DIALOG)];
    for (const pattern of requested) {
      expect(BROAD_MATCHES).not.toContain(pattern);
    }
  });

  it("talks only to https hosts, plus localhost for development", () => {
    for (const host of manifest.host_permissions) {
      expect(host.startsWith("https://") || host.startsWith("http://localhost")).toBe(true);
    }
  });

  it("keeps the widget and the dialog on the same sites", () => {
    expect(matchesOf(WIDGET)).toEqual(matchesOf(DIALOG));
  });
});