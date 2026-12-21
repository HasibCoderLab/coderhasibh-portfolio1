import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Build-time check for the About portrait.
 * Drop the file at `public/images/hasib-professional.jpg` and rebuild (or
 * restart the dev server) to show it; otherwise About falls back to initials.
 */
export function hasProfilePhoto(): boolean {
  return existsSync(
    path.join(process.cwd(), "public", "images", "hasib-professional.jpg")
  );
}
