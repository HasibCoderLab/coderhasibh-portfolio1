import { existsSync } from "node:fs";
import path from "node:path";
import { youtube } from "@/lib/constants";

/**
 * Build-time check for the YouTube channel logo.
 * Drop the file referenced by `youtube.logo` and rebuild (or restart the dev
 * server) to show the About channel card.
 */
export function hasYouTubeLogo(): boolean {
  return existsSync(
    path.join(process.cwd(), "public", youtube.logo.replace(/^\//, ""))
  );
}
